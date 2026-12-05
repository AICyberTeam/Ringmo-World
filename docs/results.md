# Quantitative Results

The results below are reported in **TerraWorld: A Conditional Generative Foundation Model for Sparse-to-Continuous Earth Observation**, by Yingyan Hou, Xianchi Dong, Fangjie Tan, Boqian Lin, Jinzhao Zhu, Wanxuan Lu, Chao Ren, Yixiao Wang, Hongfeng Yu, Peijin Wang, and Xian Sun. See the [TerraWorld citation](citations.md#terraworld). Table and page references follow the authors' manuscript.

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
