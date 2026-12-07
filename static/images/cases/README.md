# Demonstration images

These directories contain the research images used by the RingMo-World project page. The spatial, seasonal, super-resolution and SAR insertion PNGs are byte-for-byte copies of the supplied files. The tables below describe their sources and display roles.

## Source archives

| Task | Supplied archive | Cases | Image files | Native dimensions |
| --- | --- | --- | ---: | --- |
| Spatial Completion (cloud illustrations) | `fmow_20_cloud_mask_guided_4_sizes.zip` | Source groups 12, 16, 19, 18 | 4 | 512 × 512 |
| Spatial Completion (original experiments) | `fmow_20_large_mask_4_sizes.zip` | Source groups 12, 16, 19, 18 | 16 | 512 × 512 |
| Cross-season Generation | `selected_for_plot.zip` | Three gallery pairs and one archive pair | 12 | 256 × 256 |
| Cross-season Generation (snow) | Supplied snow-cover example | SEQ26144_t0 | 3 | 512 × 512 |
| Super-resolution | `超分case.rar` | 008031, 008036, 008034 at ×2 and ×4 | 21 | Inputs: 256 × 256 at ×2 and 128 × 128 at ×4; outputs and ground truth: 512 × 512 |
| SAR Object Insertion | `SAR舰船插入前后原图.zip` | Four before/after pairs | 8 | 512 × 512 |

The super-resolution inventory includes six comparison images at 1536 × 544 pixels. Each scene uses one ground-truth PNG for both scale settings; its two source files have identical bytes. The available examples cover ×2 and ×4.

SAR insertion paths and SHA-256 hashes appear in [object-insertion-sar/README.md](object-insertion-sar/README.md).

## Spatial Completion

The slider shows a cloud illustration and the completion result from the original mask experiment for the same fMoW sample ID. The separate observed image is the unmodified reference from the original archive. The cloud archive contains only illustration images.

| Repository file | Source file | Role |
| --- | --- | --- |
| `cloud.png` | `01_masked_input.png` (cloud archive) | Cloud illustration |
| `input.png` | `01_masked_input.png` (original archive) | Original masked conditioning image |
| `output.png` | `03_restored_composite.png` | Generated pixels inside the mask combined with observed pixels outside it |
| `truth.png` | `02_original.png` | Complete observed image |
| `raw.png` | `04_model_output.png` | Raw model output |

`spatial/samples.csv` and `spatial/source-notes.txt` are direct copies of the supplied CSV and `说明.txt`. The CSV contains the full source inventory, including cases beyond the gallery selection.

The source CSV also retains SSIM, PSNR and LPIPS values. Their evaluation scope is limited to the information supplied with the archive: image variant, evaluation region, resolution and metric implementation are unspecified. These values remain in the source record.

## Cross-season Generation

`input.png`, `output.png` and `truth.png` copy the matching files under the source folders `input`, `output` and `GT`. The first three displayed pairs use the season labels in the original filenames. The separately supplied snow case is labeled spring to winter.

| Sequence | Display |
| --- | --- |
| `SEQ4120059202` | Gallery |
| `SEQ4120001564` | Gallery |
| `SEQ4120041756` | Gallery |
| `SEQ26144_t0` | Gallery (spring to winter with snow) |
| `SEQ4120023512` | Archive; winter to autumn |

## Super-resolution

`input-x2.png` and `input-x4.png` retain the input dimensions shown in the inventory. `output-x2.png`, `output-x4.png` and the shared `truth.png` are 512 × 512 pixels. The comparison images, `comparison-x2.png` and `comparison-x4.png`, are ordered Input / Ours / Ground truth.

The PSNR-Y (dB) and SSIM-Y values in `static/js/case-data.js` come from the corresponding comparison-image headers. They describe individual examples. SSIM-Y is a unitless index. The archive provides image-level values; the metric implementation and border-cropping convention are unspecified. Dataset-level results and evaluation settings are documented in [results.md](../../../docs/results.md).

## Source records

[provenance.json](provenance.json) records the source archive member, byte count and source/output SHA-256 for each file. A shared super-resolution ground-truth file records both equivalent source members. The copied files have matching source and output hashes.

`static/js/case-data.js` defines the gallery selection and image paths, relative to the website root.

## Cross-modal Generation

The `crossmodal/` directory contains image objects extracted from the author-supplied TerraWorld manuscript. Its [source record](crossmodal/README.md) and [provenance file](crossmodal/provenance.json) describe the PDF pages, display orientation and extraction hashes.

## SAR Angle & Polarization

The `sar-conditions/` directory contains individual angle-conditioned comparisons from the FAIR-SAR-2M manuscript. Its [source record](sar-conditions/README.md) identifies the figure rows and extraction procedure; [provenance.json](sar-conditions/provenance.json) stores the prompts and hashes.
