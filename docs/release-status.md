# Code and Model Access

RingMo-World code, documentation, and the [project website](https://aicyberteam.github.io/Ringmo-World/) are maintained in [AICyberTeam/Ringmo-World](https://github.com/AICyberTeam/Ringmo-World).

## Code and examples

| Task | Repository resources |
| --- | --- |
| Spatial Completion | [Training and inference implementation](../modules/terraworld/README.md), configurations, and [Quick Start](quickstart.md#spatial-completion) |
| Temporal Interpolation | [Sequence implementation](../modules/ringmoworld/README.md), fMOW image implementation, and [Quick Start](quickstart.md#temporal-interpolation) |
| Future Prediction | [Sequence implementation](../modules/ringmoworld/README.md), fMOW image implementation, and [Quick Start](quickstart.md#future-prediction) |
| Cross-season Generation | [Training implementation](../modules/terraworld/translation/omini/train_flux/train_ssl4eo_season.py), [single-image inference script](../modules/terraworld/translation/tools/infer_cross_season.py), and [Quick Start](quickstart.md#cross-season-generation) |
| Object Insertion | Optical [planning and generation code](../modules/pda_plus/README.md), [Quick Start](quickstart.md#object-insertion), and optical/SAR before-and-after examples |
| Cross-modal Generation | SAR-to-optical and NIR-to-optical [implementations](../modules/terraworld/README.md), configurations, and [Quick Start](quickstart.md#cross-modal-generation) |
| Super-resolution | [Training and inference implementation](../modules/terraworld/README.md#super-resolution-on-aid), configurations, and [Quick Start](quickstart.md#super-resolution) |
| SAR Angle & Polarization | [SPhy-DiT method description and FAIR-SAR-2M dataset link](fair-sar-2m.md), angle-conditioned examples, and [classification results](results.md#sar-target-classification) |

SAR ship insertion is provided as a set of [before-and-after image pairs](../static/images/cases/object-insertion-sar/README.md). SPhy-DiT source code and trained weights are not distributed in this repository.

## Model files

| Resource | Access |
| --- | --- |
| Base models | Original publisher links and local configuration paths are listed in [Models and data](models.md). |
| Project-trained checkpoints | Not distributed with this repository. Inference requires locally supplied task checkpoints and their matching training configurations. |
| Input data | Prepare the images, metadata, and sample indices specified in each [task guide](quickstart.md). |
| FAIR-SAR-2M | [Official dataset](https://huggingface.co/datasets/SolrenLenira/FAIR_SAR_2M) |

Keep task adapters, control weights, and model revisions consistent with the training configuration. The [models guide](models.md) lists the required files for each inference command.

## Papers and results

[Papers and citation](citations.md) provides the references and BibTeX entries. [Research results](results.md) records the reported metrics with their evaluation settings and source tables. RingMo-World and TerraWorld are accepted by IEEE TGRS and IEEE GRSM, respectively.

## Licenses

Component licenses and third-party notices are indexed in [LICENSE](../LICENSE). File scope and attribution are documented in [Licenses and attribution](licenses.md).
