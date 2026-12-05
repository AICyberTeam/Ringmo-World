# FAIR-SAR-2M and SAR Generation

**FAIR-SAR-2M** combines measured SAR target images with generated observations to cover missing viewing angles. **SPhy-DiT** is the SAR generation model introduced in the same manuscript. **FAIR-CSAR** is one of the source datasets used to construct FAIR-SAR-2M.

The paper, **FAIR-SAR-2M: A Measured-Generated Full-Aspect SAR Dataset for Automatic Target Recognition**, was submitted to *IEEE Transactions on Pattern Analysis and Machine Intelligence*. See the [citation](citations.md#fair-sar-2m) and [official dataset](https://huggingface.co/datasets/SolrenLenira/FAIR_SAR_2M).

## Generation conditions

SPhy-DiT generates SAR target observations from structured captions describing the target category and acquisition conditions. The angle experiments evaluate interpolation within the training-angle range and extrapolation beyond it.

| Condition | Use |
| --- | --- |
| Target category | Specifies the class of the generated target. |
| Viewing angle | Controls the target's observed aspect. The dataset covers integer angles from 0° to 359° through measured and generated observations. |
| Polarization | Conditions generation and reference retrieval for the available HH, HV, VH, and VV data in FAIR-SAR-MR and FAIR-SAR-LR. |
| Imaging subset | Identifies the acquisition subset used for generation. |

The project's [SAR visual examples](https://aicyberteam.github.io/Ringmo-World/#sar-conditions) show angle-conditioned SAR-Airplane results from Figure 8. Each pair labels the measured reference and generated image.

**Sources:** dataset and polarization description, PDF p. 10 / main-text p. 5; condition encoding, PDF p. 11 / main-text p. 6; polarization matching, PDF p. 13 / main-text p. 8; angle-conditioned examples, Fig. 8, PDF p. 16 / main-text p. 11. Page references follow the authors' 27-page manuscript.

## Project applications

SAR Angle & Polarization appears under **Multi-condition Generation**. Viewing angle and polarization describe SAR acquisition conditions.

Generated observations also augment training data for **few-shot SAR classification**. Mean accuracy improves by **23.72 percentage points** across 72 classifier–subset–angle configurations. The [classification results](results.md#sar-target-classification) provide the measured-only baseline, sample budgets, training settings, and source tables.

## Available resources

This repository contains the method description, angle-conditioned examples, and reported classification results. SPhy-DiT source code and trained weights are not distributed here. Access FAIR-SAR-2M through the [official dataset repository](https://huggingface.co/datasets/SolrenLenira/FAIR_SAR_2M).
