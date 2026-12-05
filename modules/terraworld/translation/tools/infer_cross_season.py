#!/usr/bin/env python3
"""Generate one target-season image with a matching seasonal training checkpoint.

--help uses only the Python standard library. --check-only additionally needs
PyYAML and Pillow, but does not import PyTorch or load model weights. CLI paths
are relative to the calling directory; saved relative model paths require an
explicit --flux-model or --transformer override.
"""

from __future__ import annotations

import argparse
import copy
import hashlib
import json
import math
from pathlib import Path
import re
import struct
import sys
import time

PROJECT_ROOT = Path(__file__).resolve().parents[1]
TOOLS_DIR = Path(__file__).resolve().parent


def positive_int(value):
    number = int(value)
    if number < 1:
        raise argparse.ArgumentTypeError("must be a positive integer")
    return number


def finite_float(value):
    number = float(value)
    if not math.isfinite(number):
        raise argparse.ArgumentTypeError("must be finite")
    return number


def parse_args(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--config", required=True, type=Path, help="The actual seasonal training run's config.yaml.")
    parser.add_argument("--checkpoint", required=True, type=Path, help="Seasonal LoRA directory, or the season/ export from joint training.")
    parser.add_argument("--flux-model", type=Path, help="Relocate flux_path to a complete local FLUX Diffusers pipeline.")
    parser.add_argument("--transformer", type=Path, help="Relocate transformer_path, if the training run used a separate Transformer.")
    parser.add_argument("--glor-checkpoint", type=Path, help="Relocate GLoR weights; otherwise find them beside the LoRA weights.")
    parser.add_argument("--reference", required=True, type=Path, help="Source-season RGB image; center-cropped exactly as in the training dataset.")
    seasons = ("spring", "summer", "autumn", "winter")
    parser.add_argument("--source-season", required=True, type=str.lower, choices=seasons)
    parser.add_argument("--target-season", required=True, type=str.lower, choices=seasons)
    parser.add_argument("--latitude", required=True, type=finite_float, help="Actual latitude of the reference image center.")
    parser.add_argument("--longitude", required=True, type=finite_float, help="Actual longitude of the reference image center.")
    parser.add_argument("--output", required=True, type=Path, help="Output PNG; a sibling .json records the run settings.")
    parser.add_argument("--steps", type=positive_int, default=28)
    parser.add_argument("--guidance-scale", type=finite_float, default=3.5)
    parser.add_argument("--image-guidance-scale", type=finite_float, default=1.0)
    parser.add_argument("--seed", type=int, default=42)
    parser.add_argument("--device", default="cuda", help="cuda, cuda:N, or cpu; inference uses the dtype in the training config.")
    parser.add_argument("--check-only", action="store_true", help="Check local resources, configuration and reference crop without loading weights or generating an image.")
    parser.add_argument("--overwrite", action="store_true", help="Replace an existing output PNG and its JSON manifest.")
    args = parser.parse_args(argv)
    if args.source_season == args.target_season:
        parser.error("--source-season and --target-season must differ")
    if not -90 <= args.latitude <= 90 or not -180 <= args.longitude <= 180:
        parser.error("latitude must be in [-90, 90] and longitude in [-180, 180]")
    if not 0 <= args.seed < 2**32:
        parser.error("--seed must be in [0, 2**32 - 1]")
    if args.guidance_scale < 0 or args.image_guidance_scale < 0:
        parser.error("guidance scales must be non-negative")
    if not re.fullmatch(r"cpu|cuda(?::\d+)?", args.device):
        parser.error("--device must be cpu, cuda, or cuda:N")
    if args.output.suffix.lower() != ".png":
        parser.error("--output must have a .png extension")
    return args


def require_file(path, label):
    path = Path(path).expanduser().resolve()
    if not path.is_file() or path.stat().st_size == 0:
        raise ValueError(f"Missing or empty {label}: {path}")
    return path


def mapping(value, label):
    if not isinstance(value, dict):
        raise ValueError(f"{label} must be a mapping in the training config")
    return value


def boolean(config, key, default, label):
    value = config.get(key, default)
    if not isinstance(value, bool):
        raise ValueError(f"{label}.{key} must be a YAML boolean")
    return value


def local_model_path(value, override, key, flag):
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"The training config must record {key}")
    if override is not None:
        path = override.expanduser().resolve()
    else:
        path = Path(value).expanduser()
        if not path.is_absolute():
            raise ValueError(f"{key} is relative in the saved config; pass {flag} with its actual local directory")
    if not path.is_dir():
        raise ValueError(f"Missing {key} directory: {path}")
    return path.resolve()


def check_component_weights(directory):
    """Check file presence and shard references, without deserializing tensors."""
    require_file(directory / "config.json", "model component configuration")
    indices = sorted(directory.glob("*.safetensors.index.json")) or sorted(directory.glob("*.bin.index.json"))
    if indices:
        for index in indices:
            payload = json.loads(index.read_text(encoding="utf-8"))
            weights = payload.get("weight_map")
            if not isinstance(weights, dict) or not weights:
                raise ValueError(f"Missing weight_map in {index}")
            for filename in set(weights.values()):
                if not isinstance(filename, str):
                    raise ValueError(f"Invalid shard filename in {index}")
                require_file(directory / filename, "model shard")
    else:
        weights = list(directory.glob("*.safetensors")) + list(directory.glob("*.bin"))
        if not weights:
            raise ValueError(f"No local model weights in {directory}")
        for weight in weights:
            require_file(weight, "model weights")


def matches_lora_target(name, targets):
    if isinstance(targets, str):
        return re.fullmatch(targets, name) is not None
    return any(name == target or name.endswith("." + target) for target in targets)


def check_lora_header(path, lora_config):
    """Inspect the exported LoRA tensor schema without importing ML libraries."""
    with path.open("rb") as stream:
        prefix = stream.read(8)
        if len(prefix) != 8:
            raise ValueError(f"Invalid safetensors header: {path}")
        length = struct.unpack("<Q", prefix)[0]
        if length < 2 or length > min(16 * 1024 * 1024, path.stat().st_size - 8):
            raise ValueError(f"Invalid safetensors header length: {path}")
        schema = json.loads(stream.read(length))
    if not isinstance(schema, dict):
        raise ValueError(f"Invalid safetensors tensor map: {path}")
    data_length = path.stat().st_size - 8 - length
    modules = {}
    for key, entry in schema.items():
        if key == "__metadata__":
            continue
        match = re.fullmatch(r"transformer\.(.+)\.lora_([AB])\.weight", key)
        if not match or not isinstance(entry, dict):
            raise ValueError(f"Unsupported tensor {key!r} in {path}; use the seasonal trainer's plain LoRA export")
        module, branch = match.groups()
        shape, offsets = entry.get("shape"), entry.get("data_offsets")
        dtype_bytes = {"F16": 2, "BF16": 2, "F32": 4}.get(entry.get("dtype"))
        if not isinstance(shape, list) or len(shape) != 2 or any(type(n) is not int or n < 1 for n in shape):
            raise ValueError(f"Invalid LoRA shape for {key} in {path}")
        if not dtype_bytes or not isinstance(offsets, list) or len(offsets) != 2 or any(type(n) is not int for n in offsets) or not 0 <= offsets[0] <= offsets[1] <= data_length or offsets[1] - offsets[0] != shape[0] * shape[1] * dtype_bytes:
            raise ValueError(f"Invalid LoRA tensor storage for {key} in {path}")
        if shape[0 if branch == "A" else 1] != lora_config["r"]:
            raise ValueError(f"LoRA rank disagrees with the training config: {key} in {path}")
        if not matches_lora_target(module, lora_config["target_modules"]):
            raise ValueError(f"LoRA target {module!r} is absent from train.lora_config.target_modules")
        modules.setdefault(module, set()).add(branch)
    if not modules or any(branches != {"A", "B"} for branches in modules.values()):
        raise ValueError(f"Incomplete LoRA A/B tensor pairs in {path}")
    return sorted(modules)


def verify_loaded_adapters(pipe, config, report):
    """Reject incomplete or silently ignored adapters before generating an image."""
    import torch
    from peft import get_peft_model_state_dict
    from safetensors.torch import load_file

    targets = config["train"]["lora_config"]["target_modules"]
    # Inspect the actual backbone so a file missing an entire target layer is
    # rejected even if the generic loader inferred a smaller adapter from it.
    expected_modules = {
        name for name, _ in pipe.transformer.named_modules()
        if name and not any(part == "base_layer" or part.startswith("lora_") for part in name.split("."))
        and matches_lora_target(name, targets)
    }
    if not expected_modules:
        raise ValueError("The training LoRA targets match no modules in the loaded Transformer")
    for name, filename in zip(report["active_adapters"], report["adapter_files"]):
        path = Path(filename)
        saved_modules = set(check_lora_header(path, config["train"]["lora_config"]))
        if saved_modules != expected_modules:
            raise ValueError(f"Incomplete or incompatible {name} LoRA targets: missing={sorted(expected_modules - saved_modules)}, unexpected={sorted(saved_modules - expected_modules)}")
        saved = {key.removeprefix("transformer."): value for key, value in load_file(str(path), device="cpu").items()}
        if name not in getattr(pipe.transformer, "peft_config", {}):
            raise ValueError(f"LoRA adapter {name!r} was not installed in the Transformer")
        loaded = get_peft_model_state_dict(pipe.transformer, adapter_name=name)
        if saved.keys() != loaded.keys():
            raise ValueError(f"Loaded {name} LoRA state is incomplete: missing={sorted(saved.keys() - loaded.keys())}, unexpected={sorted(loaded.keys() - saved.keys())}")
        for key, tensor in saved.items():
            actual = loaded[key].detach().cpu()
            if tensor.shape != actual.shape or not torch.isfinite(tensor).all() or not torch.equal(tensor.to(dtype=actual.dtype), actual):
                raise ValueError(f"LoRA tensor failed the post-load shape/value check: {name}:{key}")


def checked_output_paths(output, manifest, protected_files, model_directories):
    output = Path(output).expanduser().resolve()
    manifest = Path(manifest).expanduser().resolve()
    protected_files = {Path(path).expanduser().resolve() for path in protected_files}
    model_directories = {Path(path).expanduser().resolve() for path in model_directories}
    if output == manifest or (output.exists() and manifest.exists() and output.samefile(manifest)):
        raise ValueError("Output PNG and JSON manifest must be different files")
    for destination in (output, manifest):
        aliases_input = destination.exists() and any(path.exists() and destination.samefile(path) for path in protected_files)
        if destination in protected_files or aliases_input or any(destination == root or destination.is_relative_to(root) for root in model_directories):
            raise ValueError(f"Output must stay outside model/checkpoint directories and must not overwrite an input/config file: {destination}")
    return output, manifest


def prepare_request(args):
    try:
        import yaml
        from PIL import Image
    except ImportError as exc:
        raise ValueError("Resource checks require PyYAML and Pillow; --help does not require them") from exc

    config_path = require_file(args.config, "training run config")
    config_bytes = config_path.read_bytes()
    try:
        config = copy.deepcopy(mapping(yaml.safe_load(config_bytes), "config"))
    except yaml.YAMLError as exc:
        raise ValueError(f"Invalid YAML training config: {config_path}: {exc}") from exc
    if "tasks" in config:
        raise ValueError("This is a joint-training config; use the checkpoint's season/ export and season/config.yaml")
    train = mapping(config.get("train"), "train")
    dataset = mapping(train.get("dataset"), "train.dataset")
    lora_config = mapping(train.get("lora_config"), "train.lora_config")
    if type(lora_config.get("r")) is not int or lora_config["r"] < 1:
        raise ValueError("train.lora_config.r must record the positive training rank")
    targets = lora_config.get("target_modules")
    if isinstance(targets, str):
        if not targets or targets == "all-linear":
            raise ValueError("train.lora_config.target_modules must record explicit training targets")
        try:
            re.compile(targets)
        except re.error as exc:
            raise ValueError("Invalid target_modules regular expression") from exc
    elif not isinstance(targets, list) or not targets or any(not isinstance(target, str) or not target for target in targets):
        raise ValueError("train.lora_config.target_modules must be a regex or non-empty module-name list")
    if lora_config.get("bias", "none") != "none":
        raise ValueError("LoRA bias checkpoints are not supported by this seasonal entry point")
    for option in ("rank_pattern", "alpha_pattern", "layers_to_transform", "layers_pattern", "exclude_modules", "modules_to_save", "target_parameters", "trainable_token_indices"):
        if lora_config.get(option) not in (None, {}, []):
            raise ValueError(f"train.lora_config.{option} is not supported by this seasonal entry point")
    for option in ("use_dora", "use_rslora", "lora_bias"):
        if lora_config.get(option):
            raise ValueError(f"train.lora_config.{option} is not supported by this seasonal entry point")
    if train.get("condition_type", "season_translation") != "season_translation":
        raise ValueError("The config is not for season_translation; use the matching seasonal run config")
    # These paths require additional inference logic or weights; never silently
    # discard a trained control branch or change its initialization protocol.
    for name in ("metadata_qkv", "toa_control", "scb_control", "observation_residual", "c2tfm", "anchor_flow"):
        section = mapping(config.get(name, {}), name)
        if boolean(section, "enable", False, name):
            raise ValueError(f"{name}.enable is not supported by this seasonal entry point")
    glor = mapping(config.get("glor_control", {}), "glor_control")
    use_glor = boolean(glor, "enable", False, "glor_control")
    keep_condition = not (use_glor and boolean(glor, "disable_omini_condition", True, "glor_control"))
    if use_glor and glor.get("task", "super_resolution") != "super_resolution":
        raise ValueError("Seasonal training uses the GLoR super_resolution single-image path")
    if not use_glor and args.glor_checkpoint is not None:
        raise ValueError("--glor-checkpoint was supplied, but the training config does not enable GLoR")
    if not keep_condition and args.image_guidance_scale != 1.0:
        raise ValueError("Image guidance requires an active Omini condition branch; use --image-guidance-scale 1 for GLoR-only checkpoints")
    model = mapping(config.setdefault("model", {}), "model")
    defaults = ["text", "main", "condition"] if keep_condition else ["text", "main"]
    adapters = model.setdefault("adapter_names", defaults)
    if not isinstance(adapters, list) or len(adapters) != len(defaults):
        raise ValueError(f"model.adapter_names must have {len(defaults)} entries to match the trained branches")
    if any(name is not None and (not isinstance(name, str) or not re.fullmatch(r"[A-Za-z0-9_-]+", name)) for name in adapters):
        raise ValueError("Adapter names must be null or simple non-empty names")
    active_adapters = list(dict.fromkeys(name for name in adapters if name is not None))
    if not active_adapters:
        raise ValueError("The config has no active LoRA adapter")
    independent = boolean(model, "independent_condition", False, "model")
    sequence_length = model.get("max_sequence_length", 512)
    if isinstance(sequence_length, bool) or not isinstance(sequence_length, int) or not 1 <= sequence_length <= 512:
        raise ValueError("model.max_sequence_length must be an integer in [1, 512]")
    if config.get("dtype", "bfloat16") not in ("bfloat16", "float16", "float32"):
        raise ValueError("dtype must be bfloat16, float16, or float32")
    size = dataset.get("image_size", [256, 256])  # Same default as SSL4EOSeasonDataset.
    if not isinstance(size, (list, tuple)) or len(size) != 2 or any(isinstance(n, bool) or not isinstance(n, int) or n <= 0 or n % 16 for n in size):
        raise ValueError("train.dataset.image_size must contain width and height divisible by 16")

    checkpoint = args.checkpoint.expanduser().resolve()
    if checkpoint.is_file():
        if len(active_adapters) != 1 or checkpoint.suffix != ".safetensors":
            raise ValueError("A single .safetensors file is supported only for one active adapter; otherwise pass the checkpoint directory")
        adapter_files = [require_file(checkpoint, "LoRA weights")]
    elif checkpoint.is_dir():
        adapter_files = [require_file(checkpoint / f"{name}.safetensors", f"{name} LoRA weights") for name in active_adapters]
    else:
        raise ValueError(f"Missing seasonal checkpoint: {checkpoint}")
    for weight in adapter_files:
        check_lora_header(weight, lora_config)
    glor_checkpoint = None
    if use_glor:
        directory = checkpoint if checkpoint.is_dir() else checkpoint.parent
        candidates = [directory / name for name in ("glor_control.pt", "glor_control.pth", "glor_control.safetensors") if (directory / name).is_file()]
        if args.glor_checkpoint is not None:
            glor_checkpoint = require_file(args.glor_checkpoint, "GLoR weights")
        elif len(candidates) == 1:
            glor_checkpoint = require_file(candidates[0], "GLoR weights")
        else:
            raise ValueError("Pass --glor-checkpoint: expected exactly one GLoR weight file beside the LoRA checkpoint")

    flux = local_model_path(config.get("flux_path"), args.flux_model, "flux_path", "--flux-model")
    require_file(flux / "model_index.json", "FLUX pipeline model_index.json")
    for component in ("vae", "text_encoder", "text_encoder_2", "tokenizer", "tokenizer_2", "scheduler"):
        directory = flux / component
        if not directory.is_dir() or not any(directory.iterdir()):
            raise ValueError(f"Missing or empty FLUX component: {directory}")
    for component in ("vae", "text_encoder", "text_encoder_2"):
        check_component_weights(flux / component)
    config["flux_path"] = str(flux)
    if config.get("transformer_path"):
        transformer = local_model_path(config["transformer_path"], args.transformer, "transformer_path", "--transformer")
        config["transformer_path"] = str(transformer)
    else:
        if args.transformer is not None:
            raise ValueError("The training config uses the bundled Transformer; --transformer is only for relocating a recorded transformer_path")
        transformer = flux / "transformer"
    check_component_weights(transformer)

    reference = require_file(args.reference, "source-season image")
    with Image.open(reference) as source:
        source = source.convert("RGB")
        source_size = source.size
        width, height = size
        if source.width < width or source.height < height:
            raise ValueError(f"Reference image {source.size} is smaller than the training crop {(width, height)}; no upscaling is applied")
        left, top = (source.width - width) // 2, (source.height - height) // 2
        crop_box = (left, top, left + width, top + height)
        reference_image = source.crop(crop_box)
    output = args.output.expanduser().resolve()
    manifest = output.with_suffix(".json")
    protected = {config_path, reference, *adapter_files}
    if glor_checkpoint is not None:
        protected.add(glor_checkpoint)
    checkpoint_directory = checkpoint if checkpoint.is_dir() else checkpoint.parent
    output, manifest = checked_output_paths(output, manifest, protected, {flux, transformer, checkpoint_directory})
    if not args.check_only and not args.overwrite and (output.exists() or manifest.exists()):
        raise ValueError("Output PNG or JSON already exists; choose a new --output or pass --overwrite")
    report = {
        "task": "Cross-season Generation", "config": str(config_path),
        "config_sha256": hashlib.sha256(config_bytes).hexdigest(),
        "checkpoint": str(checkpoint), "adapter_files": list(map(str, adapter_files)),
        "adapters": adapters, "active_adapters": active_adapters, "flux_path": str(flux), "transformer_path": str(transformer),
        "glor_checkpoint": str(glor_checkpoint) if glor_checkpoint else None,
        "keep_omini_condition": keep_condition, "independent_condition": independent,
        "reference": str(reference), "reference_size": list(source_size), "crop_box": list(crop_box),
        "image_size": list(size), "source_season": args.source_season, "target_season": args.target_season,
        "center_lat": args.latitude, "center_lon": args.longitude,
        "seed": args.seed, "steps": args.steps, "guidance_scale": args.guidance_scale,
        "image_guidance_scale": args.image_guidance_scale, "device": args.device,
        "dtype": config.get("dtype", "bfloat16"), "condition_posterior": "sample",
        "position_delta": [0.0, 0.0], "position_scale": 1.0,
        "lora_scaling": "Omini branch selection (selected=1, others=0)",
        "output": str(output), "manifest": str(manifest),
    }
    return config, checkpoint, glor_checkpoint, reference_image, report


def run_inference(args, config, checkpoint, glor_checkpoint, reference_image, report):
    for path in (PROJECT_ROOT, TOOLS_DIR):
        if str(path) not in sys.path:
            sys.path.insert(0, str(path))
    try:
        import torch
        from glor_control import GLoRControl
        from paired_to_optical_infer_utils import load_glor_weights, load_pipeline, target_token_shape
        from omini.pipeline.flux_omini import Condition, generate, seed_everything
        from omini.train_flux.ssl4eo_season_data import build_season_prompts, pil_to_float_tensor
    except ImportError as exc:
        raise ValueError(f"Inference requires the full TerraWorld environment; missing dependency: {exc}") from exc
    if args.device.startswith("cuda") and not torch.cuda.is_available():
        raise ValueError("CUDA was requested but PyTorch cannot access a CUDA device")
    pipe = load_pipeline(config, checkpoint, args.device)
    verify_loaded_adapters(pipe, config, report)
    pipe.transformer.eval()
    width, height = report["image_size"]
    token_shape = target_token_shape(pipe, height, width)
    dtype = getattr(torch, report["dtype"])
    glor_context = None
    if glor_checkpoint is not None:
        control = GLoRControl.from_config(pipe.transformer, {"glor_control": config["glor_control"]}).to(device=args.device, dtype=dtype)
        pipe.transformer.glor_control = control
        loaded = load_glor_weights(glor_checkpoint, control)
        if loaded.missing_keys or loaded.unexpected_keys:
            raise ValueError(f"GLoR weights do not match the training config: missing={loaded.missing_keys}, unexpected={loaded.unexpected_keys}")
        control.eval()
        with torch.inference_mode():
            tensor = pil_to_float_tensor(reference_image).unsqueeze(0).to(device=args.device, dtype=dtype)
            glor_context = control.build_context(
                {"lr_image": tensor, "scale": torch.ones(1, device=args.device, dtype=dtype)},
                task="super_resolution", target_latent_shape=token_shape,
            )
    adapters = config["model"]["adapter_names"]
    conditions = [Condition(reference_image, adapters[2], position_delta=(0.0, 0.0), position_scale=1.0, posterior="sample")] if report["keep_omini_condition"] else []
    clip_prompt, t5_prompt = build_season_prompts(args.source_season, args.target_season, args.latitude, args.longitude)
    # Seed after loading the modules so initialization does not consume the
    # condition-posterior RNG stream. The posterior matches the training code.
    seed_everything(args.seed)
    generator = torch.Generator(device=args.device).manual_seed(args.seed)
    started = time.perf_counter()
    # Training and inference share transformer_forward/specify_lora, which
    # selects branches with scales 1/0. Do not add a separate alpha/r multiplier.
    with torch.inference_mode():
        result = generate(
            pipe, prompt=clip_prompt, prompt_2=t5_prompt, conditions=conditions,
            height=height, width=width, num_inference_steps=args.steps,
            guidance_scale=args.guidance_scale, image_guidance_scale=args.image_guidance_scale,
            generator=generator, main_adapter=adapters[1], text_adapter=adapters[0],
            main_adapter_on_text=False, glor_control_context=glor_context,
            max_sequence_length=config["model"].get("max_sequence_length", 512),
            kv_cache=report["independent_condition"],
        ).images[0]
    protected = {Path(report["config"]), Path(report["reference"]), *map(Path, report["adapter_files"])}
    if glor_checkpoint is not None:
        protected.add(glor_checkpoint)
    checkpoint_directory = checkpoint if checkpoint.is_dir() else checkpoint.parent
    output, manifest = checked_output_paths(
        report["output"], report["manifest"], protected,
        {Path(report["flux_path"]), Path(report["transformer_path"]), checkpoint_directory},
    )
    if not args.overwrite and (output.exists() or manifest.exists()):
        raise ValueError("Output PNG or JSON appeared during inference; choose a new output or pass --overwrite")
    output.parent.mkdir(parents=True, exist_ok=True)
    report.update({"status": "inference_completed", "weights_loaded": True, "inference_executed": True,
                   "prompt": clip_prompt, "prompt_2": t5_prompt, "elapsed_seconds": time.perf_counter() - started,
                   "torch_version": torch.__version__})
    mode = "wb" if args.overwrite else "xb"
    with output.open(mode) as stream:
        result.save(stream, format="PNG")
    with manifest.open("w" if args.overwrite else "x", encoding="utf-8") as stream:
        json.dump(report, stream, ensure_ascii=False, indent=2)
        stream.write("\n")
    return report


def main(argv=None):
    args = parse_args(argv)
    try:
        prepared = prepare_request(args)
        report = prepared[-1]
        if args.check_only:
            report.update({"status": "resources_checked_only", "weights_loaded": False, "inference_executed": False,
                           "note": "Checked local file presence, config, LoRA header/rank/pairs and reference crop. Full backbone compatibility, tensor values and inference have not been verified."})
        else:
            report = run_inference(args, *prepared)
        print(json.dumps(report, ensure_ascii=False, indent=2))
        return 0
    except (ValueError, OSError, RuntimeError) as exc:
        print(f"Cross-season Generation: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
