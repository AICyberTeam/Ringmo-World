# FAIR-SAR-2M and SAR Generation

**FAIR-SAR-2M** combines measured SAR target images with generated observations to cover missing viewing angles. **SPhy-DiT** generates the additional target observations. **FAIR-CSAR** is one of the source datasets used to construct FAIR-SAR-2M.

The accompanying paper is **[FAIR-SAR-2M: A Measured-Generated Full-Aspect SAR Dataset for Automatic Target Recognition](https://arxiv.org/abs/2612.09873)**.

The data are available through the [official dataset repository](https://huggingface.co/datasets/SolrenLenira/FAIR_SAR_2M).

## Generation conditions

SPhy-DiT generates SAR target observations from structured captions describing the target category and acquisition conditions. The angle experiments evaluate interpolation within the training-angle range and extrapolation beyond it.

| Condition | Use |
| --- | --- |
| Target category | Specifies the class of the generated target. |
| Viewing angle | Controls the target's observed aspect. The dataset covers integer angles from 0° to 359° through measured and generated observations. |
| Polarization | Conditions generation and reference retrieval for the available HH, HV, VH, and VV data in FAIR-SAR-MR and FAIR-SAR-LR. |
| Imaging subset | Identifies the acquisition subset used for generation. |

The project page compares measured and generated SAR images at [four viewing angles](https://aicyberteam.github.io/Ringmo-World/#sar-azimuth) and across [four polarization channels](https://aicyberteam.github.io/Ringmo-World/#sar-polarization).

## Project applications

SAR Viewing Angle and SAR Polarization appear under **Multi-condition Generation**. Viewing angle and polarization describe SAR acquisition conditions.

Generated observations also augment training data for **few-shot SAR classification**. Mean accuracy improves by **38.4% relative to measured-only training** across 72 classifier–subset–angle configurations. The [classification results](results.md#sar-target-classification) provide the measured-only baseline, sample budgets, training settings, and source tables.

## Available resources

This repository contains the method description, angle-conditioned examples, and reported classification results. SPhy-DiT source code and trained weights are not distributed here. Access FAIR-SAR-2M through the [official dataset repository](https://huggingface.co/datasets/SolrenLenira/FAIR_SAR_2M).
