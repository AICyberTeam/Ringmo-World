# Research media

The English and Chinese READMEs use the same research examples as the
[project website](https://aicyberteam.github.io/Ringmo-World/). Most images are
referenced directly from `static/images/`; temporal thumbnails are retained here.
Comparison tables share an 800-pixel layout, with each image scaled within its
native dimensions. Labels use HTML text.

## Source revisions

- Website media: [revision `a994b0b`](https://github.com/AICyberTeam/Ringmo-World/tree/a994b0b7c0b2c0c2223781bbf8435bda4b8bb0c7).
- Temporal source and earlier crops: [revision `f01ea07`](https://github.com/AICyberTeam/Ringmo-World/tree/f01ea07265d0aac14756758acefbed700734bad6).
- Archived cross-modal comparison figures: [revision `8c9d7f1`](https://github.com/AICyberTeam/RingmoWorld/tree/8c9d7f156eb0fa0d4a83dd3d6334cd1230f0a60e/modules/terraworld/docs/figures).

## Images used in the README

Paths in this table are relative to the repository root.

| Files | Source and selection |
| --- | --- |
| `static/images/overview-earth.jpg` | Unmodified Earth poster from the overview video |
| `static/images/cases/spatial/12_0010627_0_rgb/{input,output,truth}.png` | First current website Spatial Completion case; original 512 × 512 input, restored composite, and ground truth |
| `static/images/cases/seasonal/SEQ4120059202/{input,output,truth}.png` | First current website Cross-season Generation case; winter input and summer output/ground truth at 256 × 256 |
| `static/images/cases/superresolution/008031/{input-x2,output-x2,input-x4,output-x4,truth}.png` | First current website Super-resolution scene at ×2 and ×4; native inputs at 256 × 256 and 128 × 128, outputs and ground truth at 512 × 512 |
| `assets/interpolation-t1.png` through `interpolation-t5.png` | Short-term sequence from `static/images/temporal-completion-source-frame.png`; observed endpoints and generated intermediate frames |
| `assets/urban-expansion-t1.png` through `urban-expansion-t5.png` | Long-term sequence from the same temporal source |
| `assets/prediction/{method}-t{time}.png` | All 28 native 210 × 210 frames from `static/images/prediction-comparison-en.png`; headers and time labels are HTML text |
| `static/images/cases/crossmodal/crossmodal-sar-{harbor,urban}-{input,generated,truth}.png` | Native 256 × 256 image objects from the author-supplied TerraWorld manuscript, p. 19, Figure 10, rows (a) and (c) |
| `static/images/cases/crossmodal/crossmodal-nir-{urban,fields}-{input,generated,truth}.png` | Native 512 × 512 image objects from the same manuscript, p. 20, Figure 11, rows (a) and (d), oriented to match the PDF page |
| `static/images/cases/sar-conditions/dzx-angle-{010,340,310,315}-{generated,measured}.png` | Native 128 × 128 DZX images from the author-supplied FAIR-SAR-2M manuscript, PDF p. 16 (manuscript p. 11), Figure 8, rows 1, 2, 4, and 5; embedded JPEG pixels decoded to PNG |
| `static/images/insertion-{960,2596,2069,1992}-{before,after}.png` | Four original 512 × 512 before/after pairs supplied by the project authors, in the same case order as the website |
| `static/images/cases/object-insertion-sar/sar-ship-{01,02,03,04}-{before,after}.png` | Four original 512 × 512 SAR ship insertion pairs; filenames and hashes are documented in the [SAR insertion sources](../static/images/cases/object-insertion-sar/README.md) |

The latest Spatial Completion, Cross-season Generation, and Super-resolution
examples are documented in [case sources and provenance](../static/images/cases/README.md).
Selections follow `static/js/case-data.js`. The Spatial Completion output is the
supplied restored composite, containing generated pixels within the mask and
original pixels outside it. The ×4 super-resolution input is shown at its native
128 × 128 size within the same comparison cell; other current case images are
displayed at 240 pixels. Dataset-level results and evaluation settings are documented in [Research results](../docs/results.md).

The README prediction table contains seven columns: Input, Ground truth, ConvLSTM,
PhyDNet, MIM, SimVP, and RingMo-World. Input runs from t₀ to t₃; every other column
runs from t₄ to t₇, top to bottom. All 28 frames retain their source pixels at
210 × 210 and are displayed at 88 pixels wide. Column headers and timestamps use
the same HTML text as the other README tables. Each image links to its full-size
frame.

`scripts/extract_prediction_frames.cjs` exports the frames from the complete source
figure. It uses x = 36, 256, 477, 697, 918, 1138, 1359 and y = 26, 246, 467, 687,
matching the website's `static/js/temporal-figures.js`. Each crop is 210 × 210 pixels.

The SAR angle examples retain their native 128 × 128 dimensions. Each measured/generated pair comes from the same Figure 8 row; 10° and 340° use interpolation, while 310° and 315° use extrapolation. Original prompts, PDF xrefs, and hashes are recorded in [SAR example sources](../static/images/cases/sar-conditions/README.md). Each row is an independent angle-conditioned comparison.

The object-insertion source folders correspond to cases 1–4 as follows:
`01_960_A11`, `02_2596_A8`, `03_2069_A11`, and `04_1992_A14`.

## Crop coordinates

Coordinates are zero-based `(x, y, width, height)` in the source image.

Temporal Interpolation uses 170 × 170 crops at x = 40, 220, 399, 577, 752;
y = 46 for short-term interpolation and y = 308 for urban expansion. The t₁ and t₅
images are observed anchors; t₂, t₃, and t₄ are generated.

Archived cross-modal crops use these bounds `(left, top, right, bottom)`:

| Source / scene | Input | Generated optical | Observed optical |
| --- | --- | --- | --- |
| SAR / harbor | 87,64,224,201 | 1388,64,1525,201 | 232,64,369,201 |
| SAR / urban | 87,353,224,490 | 1388,353,1525,490 | 232,353,369,490 |
| NIR / urban | 63,73,203,213 | 1393,73,1533,213 | 211,73,351,213 |
| NIR / farmland | 63,517,203,657 | 1393,517,1533,657 | 211,517,351,657 |

## Archived assets

The earlier three-row `future-prediction-en.png` and `future-prediction-zh.png`
exports and their renderer `scripts/render_prediction_figure.cjs` are archived.
Earlier completion copies, cross-modal crops, single-frame prediction crops,
scene-category thumbnails, the scene-generation GIF, and the older video poster
remain available for existing links. The current READMEs use the source files and
examples listed above.

Research media retain the rights of their respective owners. See the
[website attribution notice](../THIRD_PARTY_NOTICES.md) and
[licenses and attribution](../docs/licenses.md).

Cross-modal image extraction and hashes are documented in [cross-modal sources](../static/images/cases/crossmodal/README.md). The active cross-modal examples preserve the native pixels embedded in the manuscript.
