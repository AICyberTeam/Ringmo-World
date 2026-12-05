# Models and Data

Prepare the checkpoints and inputs for the implementations in [Quick Start](quickstart.md). Download base models from their original publishers and follow the terms on each model card.

The project page also presents [SAR Angle & Polarization research](fair-sar-2m.md). Its SPhy-DiT implementation and weights are not included in the task resources below.

## Project checkpoints

Configure task checkpoints from local files. The links below identify external base models; a verified download entry for each project-trained task checkpoint has not yet been added to this guide. A base model alone does not contain the task adapters, control weights, or WR features required by the corresponding command.

Keep each task checkpoint with its training configuration and base-model revision. [Release status](release-status.md) records the remaining checkpoint and licensing information.

| Category | Task | Required resources |
| --- | --- | --- |
| Spatial Completion | [Spatial Completion](#spatial-completion) | Task Transformer; trained adapters, control weights, and metadata weights |
| Temporal Modeling | [Temporal Interpolation](#temporal-interpolation) | WR representation checkpoint and interpolation LoRA; or a matching fMOW image checkpoint |
| Temporal Modeling | [Future Prediction](#future-prediction) | WR representation checkpoint and prediction LoRA; or a matching fMOW image checkpoint |
| Temporal Modeling | [Cross-season Generation](#cross-season-generation) | Complete FLUX pipeline; matching seasonal adapters, run configuration, optional GLoR weights, and a geolocated reference image |
| Multi-condition Generation | [Object Insertion](#object-insertion) | Insertion LoRA adapter and trained condition-type embedding |
| Multi-condition Generation | [Cross-modal Generation](#cross-modal-generation) | SAR task Transformer or the base NIR pipeline; trained adapters and control weights |
| Multi-condition Generation | [Super-resolution](#super-resolution) | Task Transformer; LoRA and control weights matched to the scale |
| Multi-condition Generation | [SAR Angle & Polarization](#sar-angle--polarization) | Research and dataset documentation; implementation and weights not included |

<a id="terraworld"></a>
<a id="earth-observation-completion"></a>

## Shared Image Model

TerraWorld uses a unified conditional generation framework for spatial, temporal, and spectral tasks. Spatial Completion, the fMOW temporal examples, Cross-season Generation, Super-resolution, and Cross-modal Generation use the complete [FLUX.1-dev Diffusers pipeline](https://huggingface.co/black-forest-labs/FLUX.1-dev). The image-task launchers use `FLUX_MODEL_DIR` in `modules/terraworld/paths.env`; the standalone Cross-season Generation launcher reads the saved run configuration and an optional `--flux-model` override directly.

Keep the VAE, text encoders, tokenizers, transformer, and scheduler. Copy `paths.env.example` to `paths.env` once, then configure the task Transformer and dataset paths listed under each task. NIR-to-optical generation uses the transformer bundled in the base pipeline.

The [shared image environment](quickstart.md#shared-image-environment) is installed once for these tasks. Source references: [path configuration](../modules/terraworld/paths.env.example), [image-task implementation](../modules/terraworld/README.md).

<a id="image-completion"></a>

## Spatial Completion

| Resource | Local configuration |
| --- | --- |
| Shared base pipeline | `FLUX_MODEL_DIR` |
| Spatial Completion Transformer | `INPAINT_TRANSFORMER_DIR` |
| Trained task checkpoint | `CKPT` containing `text.safetensors`, `main.safetensors`, `condition.safetensors`, `glor_control.pt`, and `metadata_qkv.pt` |
| fMOW training data and index | `FMOW_TRAIN_ROOT`, `FMOW_TRAIN_INDEX` |
| fMOW test data and index | `FMOW_TEST_ROOT`, `FMOW_TEST_INDEX` |

Prepare the fMOW image files and their `index.jsonl` records with the splits and transforms used by the selected experiment. The checkpoint must match the task configuration.

[Run Spatial Completion](quickstart.md#spatial-completion).

<a id="ringmoworld"></a>

## Temporal Modeling

### Sequence model and features

These sequence-model resources apply to Temporal Interpolation and Future Prediction. Cross-season Generation uses the FLUX seasonal implementation described in its [task section](#cross-season-generation).

| Model | Download | Configuration |
| --- | --- | --- |
| CogVideoX-Fun-V1.1-2b-InP | [Alibaba PAI](https://huggingface.co/alibaba-pai/CogVideoX-Fun-V1.1-2b-InP) | `MODEL_DIR` |

Keep the complete model directory, including configuration files, tokenizers, text encoder, transformer, VAE, and scheduler.

| Resource | Entry point / configuration | Required form |
| --- | --- | --- |
| WR representation checkpoint | `tools/extract_ijepa.py --ckpt` | `jepa-latest.pth.tar` or a compatible trained checkpoint |
| Future Prediction LoRA | `scripts/inference/run_prediction.py --ckpt` | Compatible `expert0.`, `expert1.`, and `expert2.` weights for `--num-experts 3` |
| Temporal Interpolation LoRA | `LORA_PATH` | Checkpoint matched to the interpolation path and its conditioning |
| I-JEPA features | `--ijepa-feat-dir` or `IJEPA_FEAT_DIR` | `.npy` features for each sequence or starting anchor, prepared with the WR checkpoint and feature pipeline |

The weight manifest records checksums for a specific model bundle, including its `_LORA_` file. Use it to verify that matching bundle. Download the base model and obtain the task LoRA checkpoint separately.

### Temporal Interpolation

For sequence interpolation, prepare observed PNG anchors in `DATA_DIR` and their I-JEPA features. The segment configuration records the anchor filenames and dates; `LORA_PATH` selects the trained interpolation checkpoint.

For monthly products, also prepare raw optical imagery and `configs/months_plan.json`. The Chengdu example requires five observed anchors and uses nominal 2024 month labels for images acquired in different years. Set the actual acquisition dates when preparing another scene.

[Run Temporal Interpolation](quickstart.md#temporal-interpolation). The fMOW image route is described under [fMOW temporal examples](#fmow-temporal-examples).

### Future Prediction

| Protocol | Input data | Sequence |
| --- | --- | --- |
| `paper` | Sequence folders under `SOSB_256/`, `DOSB_256/`, and `DODB_256/` | Four observed frames followed by four target frames |
| `i2v512` | Corresponding `_512` sequence directories | Four observed frames and five predicted frames per group |

Use the checkpoint matched to the protocol. A three-expert checkpoint requires compatible `expert0.`, `expert1.`, and `expert2.` weights with `--num-experts 3`. Prepare I-JEPA features using the matching WR representation checkpoint and feature pipeline.

[Run Future Prediction](quickstart.md#future-prediction).

### fMOW temporal examples

The image-based temporal entry point uses the [shared image model](#shared-image-model) with `FRAME_TRANSFORMER_DIR`. Set `CKPT` to a directory containing `text.safetensors`, `main.safetensors`, `condition.safetensors`, `glor_control.pt`, and `metadata_qkv.pt`.

Set `FMOW_TRAIN_ROOT` and `FMOW_TRAIN_INDEX` to the prepared fMOW dataset and its `index.jsonl`. The launcher selects the test partition by default. Each record contains three dated observations; `--target-slot 1` selects Temporal Interpolation, and `--target-slot 2` selects Future Prediction.

Supply the input imagery separately. Representation pretraining and LoRA training use separately prepared datasets with the corresponding sample lists and splits.

Source references: [RingMo-World implementation](../modules/ringmoworld/README.md), [data preparation](../modules/ringmoworld/docs/datasets.md), [anchor format](../modules/ringmoworld/src/README.md), [weight manifest](../modules/ringmoworld/docs/manifests/model_weights.tsv), [code license](../modules/ringmoworld/LICENSE), [third-party notice](../modules/ringmoworld/NOTICE).

### Cross-season Generation

#### Single-image inference resources

| Resource | Required content |
| --- | --- |
| Saved training configuration | The actual run's `config.yaml`, including `flux_path`, optional `transformer_path`, `dtype`, `model`, `train.dataset`, and `train.lora_config`. Adapter names, target modules, rank, image size, and enabled control branches must match the checkpoint. |
| Base model | Complete local FLUX pipeline. Use `--flux-model` to relocate the path recorded in the saved configuration. |
| Task Transformer, if used in training | The matching local Transformer; `--transformer` relocates only a `transformer_path` that the training configuration already records. |
| Seasonal task adapters | One `<adapter_name>.safetensors` file for every active adapter in the saved configuration. Standard seasonal exports use `text.safetensors`, `main.safetensors`, and, when the Omini image branch is active, `condition.safetensors`. |
| GLoR weights, if enabled | The matching `glor_control.pt`, `.pth`, or `.safetensors` file. Use `--glor-checkpoint` to choose explicitly if more than one candidate is present. |
| Reference observation | RGB source image at least as large as the configured center crop, its source season, and actual center latitude/longitude. Target season must differ from the source season. |

For joint SAR/NIR/seasonal training, use the saved **`season/` task export and its `config.yaml`**. The full joint checkpoint/configuration is not accepted by the single-task entry point. The entry point supports seasonal Omini image conditioning and optional GLoR with the branch layout saved during training. Enabled metadata-QKV/MIQ-MMA and other unsupported control paths are rejected.

The inference script does not supply a trained checkpoint or reconstruct missing training hyperparameters from the paper. It validates the declared adapter files and, during full model loading, checks complete target-layer coverage and loaded tensor values. Its `--check-only` mode verifies resource/configuration/header consistency without loading the model or generating an image.

[Run Cross-season Generation](quickstart.md#cross-season-generation).

#### Paired data for training

The original [seasonal training implementation](../modules/terraworld/translation/omini/train_flux/train_ssl4eo_season.py) and [paired-season data loader](../modules/terraworld/translation/omini/train_flux/ssl4eo_season_data.py) read registered source and target observations from a JSON index:

| Index field | Content |
| --- | --- |
| `task` | `season_translation` |
| `pair_fields` | `["sequence_id", "source_frame_index", "target_frame_index"]` |
| `pairs` | Source/target frame pairs from the same location |
| `season_by_frame_index` | Season name for each frame index |
| `coordinates_by_sequence` or image metadata | Latitude and longitude for each location |

Image and metadata filenames follow the index's path patterns. Training recipes with metadata conditioning also need the source/target acquisition dates and coordinates. Those extra trained branches require their corresponding inference implementation; the standalone seasonal entry point does not accept them.

## Multi-condition Generation

<a id="pda"></a>

### Object Insertion

These resources configure the included optical insertion workflow. The supplied [SAR ship examples](../static/images/cases/object-insertion-sar/README.md) are stored with their original image pairs; their archive does not contain a matching model checkpoint or inference configuration.

#### Base models

| Model | Download | Local path / configuration |
| --- | --- | --- |
| SAM3 | [Meta](https://huggingface.co/facebook/sam3) | `modules/pda_plus/Plan/models/sam3.pt` |
| FLUX.2-klein-base-4B | [Black Forest Labs](https://huggingface.co/black-forest-labs/FLUX.2-klein-base-4B) | `KLEIN_4B_BASE_MODEL_PATH` |
| FLUX.2 autoencoder | [Black Forest Labs FLUX.2-dev](https://huggingface.co/black-forest-labs/FLUX.2-dev) | `ae.safetensors`, selected through `AE_MODEL_PATH` |
| Qwen3-4B text encoder | [Qwen](https://huggingface.co/Qwen/Qwen3-4B) | Model and tokenizer available through the Hugging Face cache |

Under `modules/pda_plus/generation/`, the default base-model paths are:

```text
models/FLUX.2-klein-base-4B/flux-2-klein-base-4b.safetensors
models/FLUX.2-ae/ae.safetensors
```

The loader uses `ae.safetensors` from the FLUX.2-dev model repository and Qwen3-4B for the `flux.2-klein-base-4b` text encoder. Follow the model-card terms for each downloaded resource.

#### Insertion checkpoint

Set `CHECKPOINT_DIR` to a directory containing the trained PEFT adapter configuration, adapter weights, and `cond_type_emb.pt`. Keep the condition-type embedding from the same training run as the adapter.

#### Input data

Planning reads MAR20 images and DOTA-format labels, and writes placement labels to `modules/pda_plus/Plan/outputs/generated_labels/`.

Generation reads a processed dataset with this layout:

| Path under `DATA_ROOT` | Content |
| --- | --- |
| `crop_info.csv` | `output_name` and `category` for each sample |
| `Background_Erased_WithSeg/` | Processed backgrounds with spatial guidance |
| `Crops/` | Reference-object crops |
| `Mask2/` or `Masks2/` | Placement masks |
| `Original/` | Optional original images |

Match the crop, background, and mask filenames to `output_name` in the CSV. Prepare this layout from the planning output using a separate preprocessing script, or provide an already processed dataset.

Source references: [PDA++ implementation](../modules/pda_plus/README.md), [planning inputs](../modules/pda_plus/Plan/README.md), [generation and training](../modules/pda_plus/generation/README.md), [model loader](../modules/pda_plus/generation/src/flux2/util.py), [input loader](../modules/pda_plus/generation/scripts/gen_infer/inference_insertion_mata_latent.py).

### Cross-modal Generation

| Direction | Transformer | Paired input data |
| --- | --- | --- |
| SAR → Optical | `SAR_TRANSFORMER_DIR` | `SAR_DATA_ROOT` |
| NIR → Optical | Transformer in `FLUX_MODEL_DIR` | `NIR_DATA_ROOT` |

For each direction, set `CKPT` to its trained directory containing `text.safetensors`, `main.safetensors`, `condition.safetensors`, and `glor_control.pt`. Match the task Transformer and dataset to the corresponding training configuration.

Source references: [SAR configuration](../modules/terraworld/translation/train/config/sar_to_optical_glor_control.yaml), [NIR configuration](../modules/terraworld/translation/train/config/nir_to_optical_glor_control.yaml).

[Run Cross-modal Generation](quickstart.md#cross-modal-generation).

### Super-resolution

| Resource | Local configuration |
| --- | --- |
| Shared base pipeline | `FLUX_MODEL_DIR` |
| Super-resolution Transformer | `SR_TRANSFORMER_DIR` |
| Trained task checkpoint | `CKPT` containing `default.safetensors` and `glor_control.pt` |
| Paired AID data | `AID_DATA_ROOT` |
| Upsampling scale | `SCALE` matched to the checkpoint and configuration |

The [AID data preparation guide](../modules/terraworld/super_resolution/docs/FluxSR-FTD_AID_README.md) specifies the paired image layout and metadata.

[Run Super-resolution](quickstart.md#super-resolution).

### SAR Angle & Polarization

The project page presents [SAR angle and polarization generation](https://aicyberteam.github.io/Ringmo-World/#sar-conditions) associated with [FAIR-SAR-2M](fair-sar-2m.md). SPhy-DiT code and trained weights are not included in this repository; the linked documentation covers the method, conditions, and dataset.
