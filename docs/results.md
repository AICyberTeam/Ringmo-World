# Quantitative Results

This page records evaluation settings and quantitative results for image generation and SAR target classification.

## Cross-season Generation

Cross-season Generation is evaluated on SSL4EO-S12 using the seasonal split described below.

| Dataset | Metric | TerraWorld |
| --- | --- | ---: |
| SSL4EO-S12 | FID ↓ | 29.7877 |
| SSL4EO-S12 | LPIPS ↓ | 0.2983 |

The seasonal split contains 286,431 training pairs and 2,000 test pairs. Each test pair is selected from a different geographically separated sequence. Evaluation covers all 12 ordered transitions among spring, summer, autumn, and winter, with 166 or 167 pairs per direction. The model receives a reference optical observation and a target-season condition.

These are test-set results covering all seasonal transition directions. FID evaluates the generated and reference image distributions across the test set. The selected winter-to-summer example on the project page illustrates one transition.

## Super-resolution

Super-resolution is evaluated on AID at ×2 and ×4 scales.

| Dataset | Scale | PSNR ↑ (dB) | SSIM ↑ |
| --- | --- | ---: | ---: |
| AID | ×2 | 35.2288 | 0.9268 |
| AID | ×4 | 29.4586 | 0.7944 |

The AID split contains 8,000 training images and 2,000 test images. Low-resolution observations are constructed from their high-resolution targets by bicubic downsampling at the indicated scale. The values above cover the two evaluated scales.

### Metric conventions

The test-set metrics are **PSNR** and **SSIM**.

The supplied example figures label their image-specific measurements as **PSNR-Y** and **SSIM-Y**, indicating Y-channel values. Those measurements belong to the corresponding individual examples and are kept separate from the test-set results above. Source-image headers and provenance are documented in [demonstration example sources](../static/images/cases/README.md).

PSNR is reported in decibels. SSIM is an index.

## SAR Target Classification

The FAIR-SAR-2M classification evaluation compares measured-only training with generated-data augmentation under the settings below.

Adding generated training images improves mean classification accuracy by **23.72 percentage points** across **72 configurations: 12 classifiers × 3 subsets × 2 angular protocols**. The mean absolute ACC gain is **0.2372**, and the mean absolute Kappa gain is **0.4313**. Both metrics improve in all 72 configurations. The reported gain is the mean absolute ACC difference across configurations.

### Mean accuracy by subset and angular protocol

The following ACC values are averaged across the 12 classifiers and shown on a 0–1 scale.

| Subset | Angular protocol | Measured-only training | Measured + generated training |
| --- | --- | ---: | ---: |
| FAIR-SAR-LR | Interpolation | 0.5854 | 0.8938 |
| FAIR-SAR-LR | Extrapolation | 0.6958 | 0.8313 |
| FAIR-SAR-MR | Interpolation | 0.6736 | 0.9472 |
| FAIR-SAR-MR | Extrapolation | 0.6792 | 0.9222 |
| FAIR-SAR-HR | Interpolation | 0.5125 | 0.7500 |
| FAIR-SAR-HR | Extrapolation | 0.5625 | 0.7875 |

The interpolation protocol generates samples within the training-angle range; the extrapolation protocol generates samples beyond that range. The 12 classifiers are AconvNet, DenseNet, VGG16, GoogleNet, MobileNet, EfficientNet, ResNet18, ResNet50, ResNet101, Swin-Transformer, ConvNeXt-V2, and ViT-Base.

### Baseline and sample budgets

For each configuration, the baseline and augmented run use the same classifier and identical measured training and test splits. The baseline uses measured training images only; the augmented run adds generated images to those same measured training images. Testing uses held-out measured images exclusively.

| Subset | Measured training images per class | Measured test images per class | Additional generated training images per class | Total augmented training images per class |
| --- | ---: | ---: | ---: | ---: |
| FAIR-SAR-HR | 5 | 10 | 15 | 20 |
| FAIR-SAR-MR | 5 | 20 | 50 | 55 |
| FAIR-SAR-LR | 5 | 20 | 50 | 55 |

The classification protocol uses a learning rate of **1 × 10⁻⁴**, a batch size of **16**, and **20 epochs**. These settings are held consistent within each comparison. Each run uses 20 epochs over its own training set. The augmented runs therefore use more optimization steps, and the reported gains reflect this data-augmentation protocol.

The five-image budget applies to the downstream classifier's measured supervision. **SPhy-DiT is trained separately on its predefined measured training partition and frozen before downstream sampling and evaluation.** Reference retrieval uses the frozen generator-training pool, and SDAEC parameters are selected using validation data and frozen for testing. For FAIR-CSAR, chips and polarizations from the same source SAR scene stay in the same partition.

Sample counts are reported per class for each downstream classification setting.

See [FAIR-SAR-2M and SAR Generation](fair-sar-2m.md) for the method and dataset.


## Crop type segmentation

A 1 × 1 convolutional readout maps the land-surface representation to crop types. On m-SA-Crop-Type the **relative mIoU gain is 8.3%** over the highest-scoring comparison method in [Table II](citations.md#ringmo-embedding). The gain is the difference in mIoU divided by the baseline mIoU. [Figure 7 on the project page](https://aicyberteam.github.io/Ringmo-World/#segmentation) shows the input context, the prediction and the ground-truth mask for the same evaluation area.
