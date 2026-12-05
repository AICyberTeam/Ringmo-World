# Quick Start

This guide covers the implementations included in this repository. Prepare the files listed in [Models and data](models.md), including the task checkpoint and its matching configuration. See [release status](release-status.md) for checkpoint availability.

The project page also presents [SAR Angle & Polarization research](fair-sar-2m.md). The SPhy-DiT implementation and weights have not been imported into this repository.

| Category | Tasks |
| --- | --- |
| [Spatial Completion](#spatial-completion) | Spatial Completion |
| [Temporal Modeling](#temporal-modeling) | [Temporal Interpolation](#temporal-interpolation) · [Future Prediction](#future-prediction) · [Cross-season Generation](#cross-season-generation) |
| [Multi-condition Generation](#multi-condition-generation) | [Object Insertion](#object-insertion) · [Cross-modal Generation](#cross-modal-generation) · [Super-resolution](#super-resolution) · [SAR Angle & Polarization](#sar-angle--polarization) |

## Get the code

```bash
git clone https://github.com/AICyberTeam/Ringmo-World.git
cd Ringmo-World
export RINGMOWORLD_REPO="$(pwd)"
```

Use Linux with an NVIDIA GPU and a CUDA-compatible PyTorch build. Temporal preprocessing and postprocessing also run on CPU. Keep the task environments separate because they use different dependency versions. Replace `/path/to/...` with absolute local paths.

<a id="terraworld"></a>
<a id="earth-observation-completion"></a>

## Shared Image Environment

TerraWorld provides a unified conditional generation framework across spatial, temporal, and spectral tasks: Spatial Completion, Temporal Interpolation, Cross-season Generation, Super-resolution, and Cross-modal Generation. Install this shared environment once for these image-based tasks. The temporal section also provides the sequence-model route for interpolation and prediction.

### Install and configure

```bash
conda create -n ringmoworld-completion python=3.10 -y
conda activate ringmoworld-completion
cd "$RINGMOWORLD_REPO/modules/terraworld"
python -m pip install --upgrade pip
python -m pip install torch torchvision
python -m pip install -r requirements.txt
python -m pip check
cp paths.env.example paths.env
```

Install the PyTorch CUDA build appropriate for your driver. The requirements use Diffusers 0.38.0 and Transformers `>=4.55,<5`.

Edit `paths.env` with the complete FLUX.1-dev pipeline and dataset paths. Frame prediction, SAR translation, inpainting, and super-resolution also use separate pretrained task Transformers. NIR translation uses the transformer in the complete FLUX pipeline. Values in `paths.env` take precedence over exported environment variables.

Prepare the checkpoint files listed in [Shared image model](models.md#shared-image-model) and the models listed under each task.

Relative `CKPT`, `CONFIG`, and `OUTPUT_DIR` values resolve from the task directory: `translation`, `inpaint`, or `super_resolution`. Use absolute paths to select files elsewhere. Results are written to the corresponding task's `outputs/` directory unless overridden.

Training launchers initialize new LoRA weights. Full-state resumption requires a separate training entry point.

<a id="image-completion"></a>

## Spatial Completion

Recover missing image regions using reference observations. Use the [shared image environment](#shared-image-environment) and prepare the [Spatial Completion models and data](models.md#spatial-completion).

```bash
conda activate ringmoworld-completion
cd "$RINGMOWORLD_REPO/modules/terraworld"
CKPT=/path/to/checkpoints/inpaint GPU_IDS=0 \
  bash inpaint/train/script/infer_fmow_inpaint_more_layers_glor_control_miq_mma_rivg_stable_strong.sh \
  --max-samples 1
```

Source and training: [spatial completion implementation](../modules/terraworld/README.md).

<a id="ringmoworld"></a>

## Temporal Modeling

Temporal Interpolation and Future Prediction use the sequence or fMOW routes below. Cross-season Generation uses the separate FLUX seasonal implementation and single-image entry point in its [task section](#cross-season-generation).

### Temporal environment

The sequence runtime for Temporal Interpolation and Future Prediction uses Python 3.10 or later, PyTorch 2.5.1 with CUDA 12.1, Diffusers 0.31.0, and Transformers 4.46.3.

```bash
conda create -n ringmoworld-temporal python=3.10 -y
conda activate ringmoworld-temporal
cd "$RINGMOWORLD_REPO/modules/ringmoworld"
export RINGMOWORLD_ROOT="$(pwd)"
python -m pip install -r requirements.txt
```

Install VideoX-Fun at revision `6c39567168` in a new directory outside this repository. Apply the temporal environment constraints when installing its dependencies:

```bash
export COGVIDEOX_FUN_ROOT=/path/to/VideoX-Fun
git clone https://github.com/aigc-apps/VideoX-Fun.git "$COGVIDEOX_FUN_ROOT"
git -C "$COGVIDEOX_FUN_ROOT" checkout 6c39567168

python -m pip install torch==2.5.1 --index-url https://download.pytorch.org/whl/cu121
python -m pip install \
  -r "$COGVIDEOX_FUN_ROOT/requirements.txt" \
  -r "$RINGMOWORLD_ROOT/requirements-lock.txt"

python "$RINGMOWORLD_ROOT/tools/patch_videox_fun.py" "$COGVIDEOX_FUN_ROOT"
python -m pip check
python "$RINGMOWORLD_ROOT/tools/check_env.py"
```

The lock file includes DeepSpeed for training. To prepare LoRA training, copy the training overlay into the VideoX-Fun checkout:

```bash
cp -r "$RINGMOWORLD_ROOT/external/cogvideox_fun_training/overlay/." "$COGVIDEOX_FUN_ROOT/"
```

### Set model and data paths

For sequence interpolation and prediction, prepare the base model, task checkpoint, I-JEPA features, and input images described in [Sequence model and features](models.md#sequence-model-and-features). Create the local configuration:

```bash
cd "$RINGMOWORLD_ROOT"
cp configs/ringmoworld.env.example configs/ringmoworld.env
```

Set these paths in `configs/ringmoworld.env`:

| Variable | Content |
| --- | --- |
| `COGVIDEOX_FUN_ROOT` | VideoX-Fun checkout at revision `6c39567168` |
| `MODEL_DIR` | Complete `CogVideoX-Fun-V1.1-2b-InP` model directory |
| `LORA_PATH` | Trained LoRA checkpoint for the selected task |
| `IJEPA_FEAT_DIR` | I-JEPA feature directory; add this variable to the template |
| `DATA_DIR` | Observed PNG anchors for interpolation |
| `OPTICAL_TIF_DIR` | Raw optical imagery for preprocessing |
| `OUTDIR`, `GEN_DIR`, `MONTHLY_OUT_ROOT`, `MONTHLY_OUT_DIR` | Output directories |

Load the paths before running the Python entry points:

```bash
set -a
source configs/ringmoworld.env
set +a
```

<a id="interpolate-between-observations"></a>

### Temporal Interpolation

Place observed PNG anchors in `DATA_DIR`. Copy `configs/segments_example.json`, set the anchor names and time intervals, and provide I-JEPA features for the starting anchors.

```bash
conda activate ringmoworld-temporal
cd "$RINGMOWORLD_ROOT"
CUDA_VISIBLE_DEVICES=0 python scripts/inference/run_months.py \
  --segments /path/to/segments.json \
  --ijepa-feat-dir "$IJEPA_FEAT_DIR" \
  --steps 50 \
  --seed 43
```

The Chengdu example maps anchors from different acquisition years to nominal 2024 month labels. For your own scene, supply the observed anchors and use their actual acquisition dates.

To produce monthly images and videos, configure `configs/months_plan.json` and run `bash scripts/run_all.sh`. Its `--dry-run` option also requires prepared anchor files in `work/`.

For dated fMOW image triplets, use the [shared image environment](#shared-image-environment) and a matching frame checkpoint. `--target-slot 1` generates the middle observation from the first and last observations:

```bash
conda activate ringmoworld-completion
cd "$RINGMOWORLD_REPO/modules/terraworld"
CKPT=/path/to/checkpoints/frame GPU_IDS=0 \
  bash translation/train/script/infer_fmow_frame_prediction_more_layers_glor_control_miq_mma_rivg_stable_strong.sh \
  --target-slot 1 --max-samples 1
```

<a id="predict-future-frames"></a>

### Future Prediction

Prepare the input sequences and their I-JEPA features. The `paper` protocol takes four frames and predicts four frames at 256 × 256, using sequence directories named `SOSB_256`, `DOSB_256`, and `DODB_256`.

```bash
conda activate ringmoworld-temporal
cd "$RINGMOWORLD_ROOT"
CUDA_VISIBLE_DEVICES=0 python scripts/inference/run_prediction.py \
  --ckpt "$LORA_PATH" \
  --num-experts 3 \
  --ijepa-feat-dir "$IJEPA_FEAT_DIR" \
  --data-root /path/to/prediction-dataset \
  --protocol paper \
  --routing motion-index
```

Use a three-expert checkpoint with `--num-experts 3`. For the `i2v512` protocol, prepare the corresponding `_512` directories and use a checkpoint matched to that protocol.

For dated fMOW image triplets, `--target-slot 2` predicts the final observation from the two earlier observations:

```bash
conda activate ringmoworld-completion
cd "$RINGMOWORLD_REPO/modules/terraworld"
CKPT=/path/to/checkpoints/frame GPU_IDS=0 \
  bash translation/train/script/infer_fmow_frame_prediction_more_layers_glor_control_miq_mma_rivg_stable_strong.sh \
  --target-slot 2 --max-samples 1
```

Use the [fMOW temporal data and checkpoint requirements](models.md#fmow-temporal-examples) for both triplet tasks.

Source and training: [RingMo-World implementation](../modules/ringmoworld/README.md), [LoRA training](../modules/ringmoworld/external/cogvideox_fun_training/README.md), [representation pretraining](../modules/ringmoworld/external/ijepa/README.md).

### Cross-season Generation

Generate a specified target season from one RGB reference image using the [shared image environment](#shared-image-environment). The [standalone entry point](../modules/terraworld/translation/tools/infer_cross_season.py) reuses the seasonal training implementation's center crop, season/geographic prompts, and image-condition path.

Prepare the actual training run's `config.yaml`, the matching seasonal checkpoint, the local FLUX pipeline, and the reference image's real center coordinates. This launcher reads paths from `--config` and explicit command-line options, not `paths.env`. Relative command-line paths resolve from the calling directory; relative model paths saved in the training config require `--flux-model` or `--transformer` to locate them explicitly. For a joint SAR/NIR/seasonal checkpoint, use its exported `season/` directory and `season/config.yaml`. The joint training configuration itself is not an inference configuration.

Set `SCENE_LATITUDE` and `SCENE_LONGITUDE` from the reference image's metadata, replace the local paths, and run the resource check:

```bash
conda activate ringmoworld-completion
cd "$RINGMOWORLD_REPO/modules/terraworld"
bash translation/train/script/infer_cross_season.sh \
  --config /path/to/season/config.yaml \
  --checkpoint /path/to/season/checkpoint \
  --flux-model /path/to/FLUX.1-dev \
  --reference /path/to/source-winter.png \
  --source-season winter --target-season summer \
  --latitude "${SCENE_LATITUDE:?Set the reference image center latitude}" \
  --longitude "${SCENE_LONGITUDE:?Set the reference image center longitude}" \
  --output /path/to/season-results/summer.png \
  --check-only
```

After the check passes, remove `--check-only` from the same command to run generation. `--check-only` inspects local resources, configuration, LoRA tensor headers, and the reference crop. It does not load the model or verify a generated result. `--help` runs with the Python standard library; resource checks also require PyYAML and Pillow. Full inference needs the shared image environment and the real checkpoint bundle.

Use `--transformer` only to relocate a separate Transformer already recorded in the run configuration. If the run uses GLoR, its matching control weights must be present; `--glor-checkpoint` selects them explicitly when needed. This entry point supports the plain seasonal and optional GLoR paths, and rejects enabled control branches it does not implement, including MIQ-MMA metadata injection. It does not silently drop those branches.

Season names are `spring`, `summer`, `autumn`, and `winter`. The saved configuration determines image size and architecture. An input smaller than the training crop is rejected. Optional `--steps`, `--seed`, `--guidance-scale`, and `--image-guidance-scale` control sampling. Successful inference writes the PNG and a sibling JSON run record. Existing results require `--overwrite`; outputs must stay outside model/checkpoint directories.

No matching seasonal task checkpoint was available for model-inference verification during this maintenance pass. See [models and data](models.md#cross-season-generation) for checkpoint contents and [release status](release-status.md) for the remaining release information.

The original [training code](../modules/terraworld/translation/omini/train_flux/train_ssl4eo_season.py) and [paired-season data loader](../modules/terraworld/translation/omini/train_flux/ssl4eo_season_data.py) remain available for training on registered source/target observations.

## Multi-condition Generation

Choose the task and prepare its model and input conditions.

<a id="pda"></a>

### Object Insertion

Plan object positions, then generate the inserted objects from processed scene inputs and reference crops. The commands below use the included optical planning and generation workflow. The [SAR ship examples](../README.md#sar-ship-insertion) have their [original image pairs and provenance](../static/images/cases/object-insertion-sar/README.md) in the showcase assets.

#### Plan object placement

```bash
conda create -n ringmoworld-planning python=3.12 -y
conda activate ringmoworld-planning
cd "$RINGMOWORLD_REPO/modules/pda_plus/Plan"
python -m pip install -r requirements.txt
python -m pip check
```

Prepare these paths relative to `modules/pda_plus/Plan`:

| Path | Content |
| --- | --- |
| `models/sam3.pt` | SAM3 checkpoint |
| `data/MAR20_seg/train_sub/images/` | Input images |
| `data/MAR20_seg/train_sub/labelTxt/` | Corresponding DOTA-format labels |
| `configs/mar20_names.txt` | Class names |

Set the class selection and sampling options in `batch_Seg_AAP.py`, then run:

```bash
python batch_Seg_AAP.py
```

Placement labels are written to `modules/pda_plus/Plan/outputs/generated_labels/`.

#### Generate inserted objects

The generation environment uses Python `>=3.10,<3.13`, PyTorch 2.8.0, and torchvision 0.23.0.

```bash
conda create -n ringmoworld-insertion python=3.12 -y
conda activate ringmoworld-insertion
cd "$RINGMOWORLD_REPO/modules/pda_plus/generation"
python -m pip install torch==2.8.0 torchvision==0.23.0
python -m pip install -r requirements.txt
python -m pip check
```

Prepare FLUX.2-klein-base-4B, its autoencoder, Qwen3-4B, and the trained insertion checkpoint described in [Insertion models and data](models.md#object-insertion). Include the trained `cond_type_emb.pt` alongside the LoRA adapter configuration and weights.

The generation launcher reads this layout under `DATA_ROOT`:

| Path | Content |
| --- | --- |
| `crop_info.csv` | Sample index with `output_name` and `category` columns |
| `Background_Erased_WithSeg/` | Processed backgrounds with spatial guidance |
| `Crops/` | Reference-object crops matching the sample names |
| `Mask2/` or `Masks2/` | Matching placement masks |
| `Original/` | Optional original images for comparison |

Convert the planning labels into the layout above using your preprocessing workflow, or use an already processed dataset.

```bash
export KLEIN_4B_BASE_MODEL_PATH=/path/to/flux-2-klein-base-4b.safetensors
export AE_MODEL_PATH=/path/to/ae.safetensors

CUDA_VISIBLE_DEVICES=0 \
CHECKPOINT_DIR=/path/to/insertion-checkpoint \
DATA_ROOT=/path/to/processed-dataset \
OUTPUT_DIR=/path/to/insertion-results \
  bash scripts/gen_infer/run_inference_insertion_seg_mata_latent.sh
```

Configure the launcher's network settings before execution. It clears proxy variables and assigns `HF_ENDPOINT=https://hf-mirror.com`; edit those lines to use a different endpoint or preserve your proxy. For direct invocation, use `scripts/gen_infer/inference_insertion_mata_latent.py` with the arguments in the shell launcher.

Source and training: [PDA++ implementation](../modules/pda_plus/README.md), [planning](../modules/pda_plus/Plan/README.md), [generation and LoRA training](../modules/pda_plus/generation/README.md).

### Cross-modal Generation

Generate optical imagery from SAR or NIR observations using the [shared image environment](#shared-image-environment). Prepare the matching [Cross-modal Generation models and data](models.md#cross-modal-generation).

```bash
conda activate ringmoworld-completion
cd "$RINGMOWORLD_REPO/modules/terraworld"

# SAR to optical.
CKPT=/path/to/checkpoints/sar GPU_IDS=0 \
  bash translation/train/script/infer_sar_to_optical_more_layers_glor_control_rivg_stable.sh

# NIR to optical.
CKPT=/path/to/checkpoints/nir GPU_IDS=0 \
  bash translation/train/script/infer_nir_to_optical_more_layers_glor_control_rivg_stable.sh
```

Source and training: [cross-modal implementation](../modules/terraworld/README.md).

### Super-resolution

Use the [shared image environment](#shared-image-environment). Prepare the [Super-resolution models and data](models.md#super-resolution) and set `SCALE` to match the checkpoint.

```bash
conda activate ringmoworld-completion
cd "$RINGMOWORLD_REPO/modules/terraworld"
SCALE=4 CKPT=/path/to/checkpoints/sr GPU_ID=0 \
  bash super_resolution/train/script/infer_aid_fluxsr_ftd.sh
```

Source and training: [super-resolution implementation](../modules/terraworld/README.md#super-resolution-on-aid), [AID dataset preparation](../modules/terraworld/super_resolution/docs/FluxSR-FTD_AID_README.md).

### SAR Angle & Polarization

The project page presents [SAR angle and polarization generation](https://aicyberteam.github.io/Ringmo-World/#sar-conditions) associated with [FAIR-SAR-2M](fair-sar-2m.md). SPhy-DiT code and trained weights are not included in this repository; the linked documentation covers the method, conditions, and dataset.
