# FAIR-SAR-2M and SAR Generation

**FAIR-SAR-2M** is a dataset combining measured SAR target images with generated observations that supplement missing viewing angles. **SPhy-DiT** is the SAR generation model introduced in the same manuscript. **FAIR-CSAR** is one of the source datasets used to construct FAIR-SAR-2M.

The manuscript is titled **FAIR-SAR-2M: A Measured-Generated Full-Aspect SAR Dataset for Automatic Target Recognition** and was submitted to *IEEE Transactions on Pattern Analysis and Machine Intelligence*. See the [citation](citations.md#fair-sar-2m). The official dataset is [SolrenLenira/FAIR_SAR_2M](https://huggingface.co/datasets/SolrenLenira/FAIR_SAR_2M).

## Research scope

SPhy-DiT generates SAR target observations for specified angles. The manuscript evaluates interpolation within the training-angle range and extrapolation beyond that range. Its structured captions encode target category and available acquisition conditions, including angle, polarization, and imaging subset. FAIR-SAR-MR and FAIR-SAR-LR include HH, HV, VH, and VV polarization data, and reference retrieval matches polarization when available.

Polarization is used as a **generation condition**. The manuscript does not report a separate HH-to-VV or other cross-polarization conversion benchmark. Its main visual comparison, Fig. 8, shows angle-conditioned SAR-Airplane examples, without a polarization comparison. Polarization is a SAR acquisition condition and should not be labeled as an optical spectral band.

The dataset's full 0°–359° integer-angle coverage combines measured and generated observations; it does not imply measured ground truth at every angle. The project page retains measured/generated labels for its displayed pairs.

**Sources:** dataset and polarization description, PDF p. 10 / main-text p. 5; condition encoding, PDF p. 11 / main-text p. 6; polarization matching, PDF p. 13 / main-text p. 8; angle-conditioned examples, Fig. 8, PDF p. 16 / main-text p. 11. References follow the authors' supplied 27-page manuscript.

## Place in the three task groups

| Task group | Relationship to SAR generation |
| --- | --- |
| Spatial Completion / 空间补全 | Completes missing spatial observations; the SAR examples are presented under conditional generation. |
| Temporal Modeling / 时序建模 | Covers temporal interpolation, future prediction, and cross-season generation. A change in SAR viewing angle or polarization does not by itself represent a change in time. |
| Multi-condition Generation / 多条件生成 | Contains the SAR generation entry. Viewing angle and polarization are conditions within this entry, alongside the existing super-resolution, cross-modal generation, and object insertion tasks. |

The downstream application is **few-shot SAR classification**. Generated-data augmentation improves mean ACC by **23.72 percentage points** across 72 classifier–subset–angle configurations. The [classification results](results.md#sar-target-classification) record the measured-only baseline, per-class sample budgets, training settings, and source tables.

## Current repository contents

This repository includes project-page text, figures, and documented research results for FAIR-SAR-2M. **SPhy-DiT training code and model weights have not been imported into this repository.** The displayed SAR examples and reported classification results come from the manuscript; they do not establish a runnable SPhy-DiT training or inference entry here. Dataset availability is recorded separately through the official dataset link above.
