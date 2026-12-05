# TerraWorld

**TerraWorld: A Conditional Generative Foundation Model for Sparse-to-Continuous Earth Observation**

This module generates remote sensing images from sparse observations and task conditions within RingMo-World.

## Qualitative results

### Temporal interpolation and extrapolation on fMOW

![Two dated fMOW observations, the target image, and predictions from TerraWorld and comparison methods](docs/figures/temporal-interpolation.png)

<details>
<summary>AID super-resolution at ×2 and ×4</summary>

![AID super-resolution results with enlarged regions marked in red](docs/figures/aid-super-resolution.png)

</details>

<details>
<summary>Spatial Completion</summary>

![Masked inputs, ground truth, and spatial completion outputs for three remote sensing images](docs/figures/image-inpainting.png)

</details>

<details>
<summary>SAR-to-optical generation</summary>

![SAR inputs, registered optical targets, and generated optical images](docs/figures/sar-to-optical.png)

</details>

<details>
<summary>NIR-to-optical generation</summary>

![Near-infrared inputs, registered optical targets, and generated optical images](docs/figures/nir-to-optical.png)

</details>

## Install the environment

Use Linux with an NVIDIA GPU and a CUDA-compatible PyTorch installation. Run the commands below and the training and inference examples from `modules/terraworld/`.

```bash
conda create -n terraworld python=3.10 -y
conda activate terraworld
python -m pip install --upgrade pip
python -m pip install torch torchvision
python -m pip install -r requirements.txt
```

If PyTorch cannot detect CUDA, install a PyTorch build that matches your GPU driver and CUDA environment, then install the dependencies in `requirements.txt`.

## Set external paths

Provide the datasets, model weights, and inference checkpoints required for the task you want to run. Copy the sample configuration and set the paths to your local files.

```bash
cp paths.env.example paths.env
# Open paths.env, uncomment the variables for your task, and set their absolute paths.
```

You can also export these variables before invoking a launcher. Values set in `paths.env` take precedence.

| Variable | Purpose |
| --- | --- |
| `FLUX_MODEL_DIR` | Complete FLUX.1-dev Diffusers pipeline, including the VAE, text encoders, and tokenizers |
| `FRAME_TRANSFORMER_DIR` | Pretrained Transformer for fMOW frame prediction |
| `SAR_TRANSFORMER_DIR` | Pretrained Transformer for SAR-to-optical translation |
| `INPAINT_TRANSFORMER_DIR` | Pretrained Transformer for fMOW Spatial Completion |
| `SR_TRANSFORMER_DIR` | Pretrained remote-sensing Transformer for super-resolution |
| `FMOW_TRAIN_ROOT`, `FMOW_TRAIN_INDEX` | fMOW training data and its `index.jsonl` |
| `FMOW_TEST_ROOT`, `FMOW_TEST_INDEX` | fMOW Spatial Completion test data and its `index.jsonl` |
| `NIR_DATA_ROOT`, `SAR_DATA_ROOT` | Paired NIR and SAR datasets |
| `AID_DATA_ROOT` | Paired AID dataset for super-resolution |

The default model and dataset paths are under `assets/models/` and `assets/datasets/` under `modules/terraworld/`. Each fMOW index defaults to `index.jsonl` inside its dataset directory.

For AID super-resolution, set `FLUX_MODEL_DIR`, `SR_TRANSFORMER_DIR`, and `AID_DATA_ROOT` in `paths.env`. The required directory layout and metadata are described in the [AID dataset guide](super_resolution/docs/FluxSR-FTD_AID_README.md).

## Train

Set `GPU_IDS` to the GPU indices available on your system. For translation and inpainting, use `BATCH_SIZE` to set the batch size per GPU.

```bash
GPU_IDS=0 bash translation/train/script/train_fmow_frame_prediction_more_layers_glor_control_miq_mma.sh
GPU_IDS=0 bash translation/train/script/train_nir_to_optical_more_layers_glor_control.sh
GPU_IDS=0 bash translation/train/script/train_sar_to_optical_more_layers_glor_control.sh
GPU_IDS=0 bash inpaint/train/script/train_fmow_inpaint_more_layers_glor_control_miq_mma.sh

# AID super-resolution at ×2, ×4, and ×8
EXPERIMENT=x2_glor GPU_IDS=0 bash super_resolution/train/script/train_aid_fluxsr_scale_ablation.sh
GPU_IDS=0 bash super_resolution/train/script/train_aid_fluxsr_ftd_rsbackbone_glor.sh
EXPERIMENT=x8_glor GPU_IDS=0 bash super_resolution/train/script/train_aid_fluxsr_scale_ablation.sh
```

The following example trains fMOW frame prediction on four GPUs.

```bash
GPU_IDS=0,1,2,3 BATCH_SIZE=2 \
  bash translation/train/script/train_fmow_frame_prediction_more_layers_glor_control_miq_mma.sh
```

These launchers start new LoRA training runs from the configured pretrained model.

For LoRA-only super-resolution training at ×2 or ×8, set `EXPERIMENT=x2` or `EXPERIMENT=x8`. The ×4 LoRA-only launcher is `super_resolution/train/script/train_aid_fluxsr_ftd_rsbackbone_best.sh`. Set `SWANLAB_API_KEY` to log super-resolution training in SwanLab.

## Run inference

Set `CKPT` to the path of a checkpoint directory containing `text.safetensors`, `main.safetensors`, `condition.safetensors`, and `glor_control.pt`. The two MIQ-MMA tasks also require `metadata_qkv.pt`. By default, `GLOR_CKPT` resolves to `CKPT/glor_control.pt`.

```bash
CKPT=/path/to/checkpoints/frame GPU_IDS=0,1,2,3 \
  bash translation/train/script/infer_fmow_frame_prediction_more_layers_glor_control_miq_mma_rivg_stable_strong.sh

CKPT=/path/to/checkpoints/nir GPU_IDS=0 \
  bash translation/train/script/infer_nir_to_optical_more_layers_glor_control_rivg_stable.sh

CKPT=/path/to/checkpoints/sar GPU_IDS=0 \
  bash translation/train/script/infer_sar_to_optical_more_layers_glor_control_rivg_stable.sh

CKPT=/path/to/checkpoints/inpaint GPU_IDS=0,1,2,3 \
  bash inpaint/train/script/infer_fmow_inpaint_more_layers_glor_control_miq_mma_rivg_stable_strong.sh
```

You can append inference arguments to a launcher command, for example `--max-samples 100`.

### Cross-season Generation from one reference image

The [seasonal inference entry point](translation/tools/infer_cross_season.py) uses a reference image and its coordinates to generate the same area in a target season. It reads the saved training configuration and supports the Omini image-conditioning path with optional GLoR control.

Supply the training run's `config.yaml`, seasonal LoRA checkpoint and complete local FLUX pipeline. Include the separate Transformer and GLoR weights when specified by that run. Adapter names, target modules, rank, image size and dtype are taken from the saved configuration. Joint SAR/NIR/seasonal training exports the seasonal resources under `season/`; use that directory and its `config.yaml`. See [checkpoint requirements](../../docs/models.md#cross-season-generation).

Run this command from `modules/terraworld`. Set `SCENE_LATITUDE` and `SCENE_LONGITUDE` to the reference image's actual center coordinates and replace the example paths:

```bash
bash translation/train/script/infer_cross_season.sh \
  --config /path/to/seasonal-run/config.yaml \
  --checkpoint /path/to/seasonal-checkpoint \
  --flux-model /path/to/models/FLUX.1-dev \
  --reference /path/to/source-winter.png \
  --source-season winter --target-season summer \
  --latitude "${SCENE_LATITUDE:?Set the reference image center latitude}" \
  --longitude "${SCENE_LONGITUDE:?Set the reference image center longitude}" \
  --output /path/to/season-results/summer.png \
  --check-only
```

`--check-only` uses PyYAML and Pillow to inspect resource paths, configuration fields, LoRA tensor headers and the reference crop. It prints a JSON resource report. Remove the flag to load the model and run inference in the full TerraWorld environment.

The reference image must cover the configured crop size. The script takes an RGB center crop at that size. Choose different source and target seasons from `spring`, `summer`, `autumn` and `winter`. Sampling options include `--steps`, `--seed`, `--guidance-scale` and `--image-guidance-scale`; image guidance is `1` for runs with the Omini image branch disabled. The default device is `cuda`, and `CUDA_VISIBLE_DEVICES` selects the visible GPU.

For configurations with a separate Transformer, `--transformer` sets its local location. GLoR configurations require matching control weights, which can be selected with `--glor-checkpoint`. Use a plain seasonal or seasonal GLoR saved configuration with this entry point.

Inference writes a PNG and a JSON record of the configuration hash, model paths, crop, prompts and sampling settings. Choose an output path outside model and checkpoint directories. Use `--overwrite` to replace an existing result. This launcher reads paths from its CLI arguments and saved configuration, resolved relative to the calling directory. Provide absolute model paths with `--flux-model` and, where applicable, `--transformer`.

Project-trained checkpoints are configured locally. Their access scope is listed in [Code and model access](../../docs/release-status.md).

## Super-resolution on AID

FluxSR-FTD with GLoR supports ×2, ×4, and ×8 super-resolution at an output size of 512 × 512 pixels.

```bash
SCALE=4 CKPT=/path/to/checkpoints/sr GPU_ID=0 \
  bash super_resolution/train/script/infer_aid_fluxsr_ftd.sh
```

Set `SCALE` to match the checkpoint. Super-resolution checkpoints use `default.safetensors` for LoRA and `glor_control.pt` for GLoR. Inference saves PNG predictions, comparison panels, and `manifest.json` under `super_resolution/outputs/`. Use `--visualization-count 0` to skip the panels.

For LoRA-only inference, set `CONFIG` to the matching YAML, such as `train/config/aid_fluxsr_ftd_rsbackbone_x2.yaml`.

## Configuration and outputs

- Launchers generate runtime configurations in `runtime/config/` from the `train/config/` templates under the corresponding task directory.
- Training runs are saved under `runs/` and inference results under `outputs/` in the corresponding task directory.
- Relative paths supplied through `CKPT`, `CONFIG`, or `OUTPUT_DIR` are resolved from the corresponding task directory.
- The standalone Cross-season Generation launcher instead takes explicit CLI paths relative to the calling directory, as described above.

## Citation

Accepted by IEEE GRSM. Citation information will be updated after formal publication.
