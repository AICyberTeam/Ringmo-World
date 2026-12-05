# Curated demonstration examples

The `spatial/`, `seasonal/`, `superresolution/`, and `object-insertion-sar/` directories contain selected examples supplied for the RingMoWorld project page. Their original PNG files are copied byte-for-byte and have not been resized, re-encoded, or retouched during website assembly. Display order supports the presentation and is not an accuracy ranking.

## Sources and scope

| Task | Supplied archive | Published selection | Image files | Native dimensions |
| --- | --- | --- | ---: | --- |
| Spatial completion | `fmow_20_large_mask_4_sizes.zip` | Original groups 12, 16, 19, 18 | 16 | 512 × 512 |
| Cross-season generation | `selected_for_plot.zip` | Three active pairs; one archived pair | 12 | 256 × 256 |
| Super-resolution | `超分case.rar` | Cases 008031, 008036, 008034 at ×2 and ×4 | 21 | Inputs: 256 × 256 at ×2 and 128 × 128 at ×4; outputs and ground truth: 512 × 512 |
| SAR Object Insertion | `SAR舰船插入前后原图.zip` | All four before/after pairs | 8 | 512 × 512 |

The super-resolution count includes six original comparison images (1536 × 544). Each scene shares one ground-truth PNG across both scale settings; the two supplied ground-truth files are byte-identical. There are no ×8 examples in the supplied archive, even though its top-level directory name mentions ×8.

SAR insertion image mappings and SHA-256 hashes are recorded in [object-insertion-sar/README.md](object-insertion-sar/README.md).

## Roles

### Spatial completion

- `input.png` copies `01_masked_input.png` (condition).
- `output.png` copies `03_restored_composite.png` (generated_full). It combines generated pixels inside the mask with original pixels outside the mask, as defined in the supplied source notes.
- `truth.png` copies `02_original.png` (target).
- `raw.png` copies `04_model_output.png` (generated) and is retained as the raw model-output reference.

`spatial/samples.csv` and `spatial/source-notes.txt` are unchanged copies of the supplied CSV and `说明.txt`. The CSV retains all original rows for traceability, including rows outside the selected website examples. Its SSIM, PSNR, and LPIPS values are not attached to the website's images: the source does not define the evaluated image variant, evaluation region, resolution, or metric implementation. The mask type and mask coverage labels preserve the supplied CSV strings.

### Cross-season generation

`input.png`, `output.png`, and `truth.png` copy the matching source files under `input`, `output`, and `GT`. Source and target season labels come from the original filenames. The displayed sequence IDs are the original IDs. The active gallery uses `SEQ4120059202`, `SEQ4120001564`, and `SEQ4120041756`. The winter-to-autumn pair `SEQ4120023512` remains archived and is no longer displayed.

### Super-resolution

`input-x2.png` and `input-x4.png` preserve their original input resolutions. `output-x2.png`, `output-x4.png`, and shared `truth.png` preserve the supplied 512 × 512 images. `comparison-x2.png` and `comparison-x4.png` preserve the supplied side-by-side images, ordered Input / Ours / Ground truth. Input enlargement on the webpage is for display.

The per-case PSNR-Y (dB) and SSIM-Y values in `static/js/case-data.js` are transcribed unchanged from the corresponding comparison-image headers and have been visually checked. The original comparison image is retained as the source for each displayed value. These are supplied single-case values, not dataset-wide results. The archive does not include the evaluation implementation, border-cropping convention, or complete metric protocol. SSIM-Y is retained as an index and is not relabeled as a similarity percentage.

## Provenance

`provenance.json` records each published source file, its source archive member, byte count, source SHA-256, and published SHA-256. A shared super-resolution ground-truth file records both equivalent source members. All copied source and published hashes match. The website-facing case metadata lives in `static/js/case-data.js`; paths are relative to the website root.

## Cross-modal generation

The `crossmodal/` directory contains native image objects extracted from the author-supplied TerraWorld manuscript. Its [source notes](crossmodal/README.md) and [provenance](crossmodal/provenance.json) separately document PDF page orientation and hashes.
