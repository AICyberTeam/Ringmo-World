# Quantitative Results

The results below are reported in **TerraWorld: A Conditional Generative Foundation Model for Sparse-to-Continuous Earth Observation** and **FAIR-SAR-2M: A Measured-Generated Full-Aspect SAR Dataset for Automatic Target Recognition**. See the [TerraWorld citation](citations.md#terraworld) and [FAIR-SAR-2M citation](citations.md#fair-sar-2m) for the authors and publication status. Each section identifies its source manuscript, table or figure, and page references.

## Cross-season Generation

**Source:** TerraWorld, Table VI, p. 13. Dataset construction is described on p. 10 and the evaluation protocol on p. 13.

| Dataset | Metric | TerraWorld |
| --- | --- | ---: |
| SSL4EO-S12 | FID ↓ | 29.7877 |
| SSL4EO-S12 | LPIPS ↓ | 0.2983 |

The seasonal split contains 286,431 training pairs and 2,000 test pairs. Each test pair is selected from a different geographically separated sequence. Evaluation covers all 12 ordered transitions among spring, summer, autumn, and winter, with 166 or 167 pairs per direction. The model receives a reference optical observation and a target-season condition.

These are test-set results covering all seasonal transition directions. FID evaluates the generated and reference image distributions across the test set. The selected winter-to-summer example on the project page illustrates one transition.

## Super-resolution

**Source:** TerraWorld, Table VIII, p. 15. Dataset construction is described on p. 10 and the evaluation protocol on p. 14.

| Dataset | Scale | PSNR ↑ (dB) | SSIM ↑ |
| --- | --- | ---: | ---: |
| AID | ×2 | 35.2288 | 0.9268 |
| AID | ×4 | 29.4586 | 0.7944 |

The AID split contains 8,000 training images and 2,000 test images. Low-resolution observations are constructed from their high-resolution targets by bicubic downsampling at the indicated scale. The values above are the paper's test-set results at the two scales displayed on the project page.

### Metric conventions

Table VIII labels its metrics as PSNR and SSIM. The manuscript does not specify the evaluation color channel or border-cropping convention, so these labels are retained as reported in the table.

The supplied example figures label their image-specific measurements as **PSNR-Y** and **SSIM-Y**, indicating Y-channel values. Those measurements belong to the corresponding individual examples and are kept separate from the test-set results above. Source-image headers and provenance are documented in [demonstration example sources](../static/images/cases/README.md).

PSNR is reported in decibels. SSIM is an index.

## SAR Target Classification

**Source:** FAIR-SAR-2M, Section VI-C.1 (PDF p. 17 / main-text p. 12), Fig. 10 (PDF p. 19 / main-text p. 14), and supplementary Section C and Table IV (PDF pp. 26–27 / supplementary pp. 3–4). The classification numbers are in **supplementary Table IV**; the main paper's Table IV reports detection results. PDF page references follow the authors' supplied 27-page manuscript.

Adding generated training images improves mean classification accuracy by **23.72 percentage points** across **72 configurations: 12 classifiers × 3 subsets × 2 angular protocols**. Supplementary Section C reports a mean absolute ACC gain of **0.2372** and a mean absolute Kappa gain of **0.4313**. Both metrics improve in all 72 configurations. The homepage uses this mean ACC gain over configurations; it is not a relative percentage increase or an accuracy obtained by pooling every test prediction.

### Mean accuracy by subset and angular protocol

The following mean ACC values are reported in supplementary Section C, averaged across the 12 classifiers. ACC is shown on a 0–1 scale.

| Subset | Angular protocol | Measured-only training | Measured + generated training |
| --- | --- | ---: | ---: |
| FAIR-SAR-LR | Interpolation | 0.5854 | 0.8938 |
| FAIR-SAR-LR | Extrapolation | 0.6958 | 0.8313 |
| FAIR-SAR-MR | Interpolation | 0.6736 | 0.9472 |
| FAIR-SAR-MR | Extrapolation | 0.6792 | 0.9222 |
| FAIR-SAR-HR | Interpolation | 0.5125 | 0.7500 |
| FAIR-SAR-HR | Extrapolation | 0.5625 | 0.7875 |

Fig. 10 distinguishes generated samples within the training-angle range (interpolation) from samples beyond that range (extrapolation). The 12 classifiers are AconvNet, DenseNet, VGG16, GoogleNet, MobileNet, EfficientNet, ResNet18, ResNet50, ResNet101, Swin-Transformer, ConvNeXt-V2, and ViT-Base.

### Baseline and sample budgets

For each configuration, the baseline and augmented run use the same classifier and identical measured training and test splits. The baseline uses measured training images only; the augmented run adds generated images to those same measured training images. Testing uses held-out measured images exclusively.

| Subset | Measured training images per class | Measured test images per class | Additional generated training images per class | Total augmented training images per class |
| --- | ---: | ---: | ---: | ---: |
| FAIR-SAR-HR | 5 | 10 | 15 | 20 |
| FAIR-SAR-MR | 5 | 20 | 50 | 55 |
| FAIR-SAR-LR | 5 | 20 | 50 | 55 |

Section V (PDF p. 14 / main-text p. 9) specifies a learning rate of **1 × 10⁻⁴**, a batch size of **16**, and **20 epochs** for classification. These settings are held consistent within each comparison. Adding generated images increases the training-set size, so equal epoch counts do not establish equal optimization-step counts or equal computation. The result measures the benefit of generated-data augmentation under the reported training protocol.

The five-image budget applies to the downstream classifier's measured supervision. **SPhy-DiT is trained separately on its predefined measured training partition and frozen before downstream sampling and evaluation.** Its training is not limited to the classifier's five measured images per class. Reference retrieval uses the frozen generator-training pool, and SDAEC parameters are selected using validation data and frozen for testing. For FAIR-CSAR, chips and polarizations from the same source SAR scene stay in the same partition (Section V, PDF p. 14).

The manuscript gives these per-class budgets but does not enumerate the class list and total test-set size for each classification subtask. The dataset's full category count should therefore not be used to infer a total classification test count.

See [FAIR-SAR-2M research scope and repository status](fair-sar-2m.md) for the distinction between the dataset, SPhy-DiT, and the SAR material included in this repository.
