# RingMoWorld project website

Bilingual project showcase at https://aicyberteam.github.io/Ringmo-World/.
Research code: https://github.com/AICyberTeam/Ringmo-World.

## Run locally

Run `python3 -m http.server 8000` from the repository root, then open `http://localhost:8000`.
The website requires no build step or external JavaScript/CDN dependency.
English is the default language; the language control remembers the visitor's choice.
`?lang=zh` and `?lang=en` select a language explicitly.

## Page structure

The showcase follows the research capabilities rather than individual papers:

- Data generation: image completion, temporal modeling, and multi-condition generation.
  Temporal modeling includes Temporal Interpolation, Future Prediction, and Cross-season Generation.
  Multi-condition generation includes Super-resolution, Cross-modal Generation
  (SAR-to-optical and near-infrared-to-optical), and Object Insertion.
- Applications: training data augmentation, followed by urban 3D reconstruction.
- Framework: after the Hefei example, one RingMoWorld generation area connects sparse observations and generation requirements to generated data and downstream applications.
- Publications: a compact reference list; full titles expand on demand.
- Outlook: one sentence about moving from on-demand data generation to on-demand geographic knowledge.

`index.html` contains the page structure. `static/js/content.js` holds bilingual text,
publication information, and media paths. `static/js/site.js` handles language selection,
comparison controls, media playback, and the paper list. Temporal figures use
`static/js/temporal-figures.js` and `static/css/temporal-figures.css`.
The bilingual framework diagram uses semantic HTML, SVG connectors, and `static/css/framework.css`.
Curated image galleries use `static/js/case-data.js`, `static/js/case-galleries.js`,
and `static/css/case-galleries.css`. The default view uses a draggable input/result
divider with ground truth alongside it; a side-by-side view is also available.
Each case occupies one carousel page, with arrows, progress, swipe navigation,
and keyboard controls. The comparison slider handles its own drag gestures.
Language and view changes retain the case, divider position, and super-resolution
factor. On phones, the default comparison and ground truth stack vertically.
Each source image can be enlarged.
The overview and main figure identify RingMoWorld as a framework of task-specific
models and checkpoints. The figure presents all seven generation capabilities together,
with interpolation shown once. Method details identify the TerraWorld, WR/WG, and PDA implementations
in a collapsed disclosure. The figure does not imply shared weights, joint training, or a
serial pipeline between components. On narrow screens, inputs stack and capability labels
wrap into two columns.

Cross-season Generation and Super-resolution have collapsed quantitative-results
tables. Their TerraWorld test-set results and evaluation protocols are recorded
in [results.md](results.md), separately from the supplied single-image PSNR-Y / SSIM-Y values.

Temporal Interpolation and Future Prediction are both visible without selecting a tab. Interpolation
automatically loops when visible and its images have loaded; a pause control remains
available, and reduced-motion preferences retain a static completed sequence.

Display text uses Microsoft YaHei (微软雅黑) as the first-choice system font.
A local installation is required; the repository does not distribute a proprietary font file.
Labels around research images are live HTML so they share the page typography and language.
Existing video typography is preserved.

## Video delivery

The overview uses the original H.264/yuv420p video and AAC audio streams in HLS containers.
Both languages retain the source video and audio bitstreams exactly: stream hashes match
the original films. No re-encoding or upscaling is applied.

English uses `static/videos/overview/playlist.m3u8`; Chinese uses
`static/videos/overview-zh-stream/playlist.m3u8`. Both are 960×544, 28 fps, approximately 148.036 s.
English stream assets total about 30 MB and Chinese stream assets about 22.6 MB.
The player loads the selected stream only after Play, using native HLS where available
or the locally hosted hls.js library. Changing language stops and destroys the old player,
then selects the new stream. The overview is capped at its native display width. Chinese media uses three-second fragments without an independent-segments flag; the source keyframe interval is retained, so a cold seek may need adjacent fragments for decoder preroll.

Hefei retains the native MP4 player, with matching video and poster for each language:
`static/videos/hefei-en.mp4` and `static/videos/hefei-zh.mp4` (1280×720, about 71 s each).
The older compressed `static/videos/overview.mp4` remains archived and is not requested.
The Earth cover is taken from the overview at 45.3 s.

## Research media and evidence

All displayed research images are taken from supplied research materials or the authors'
repositories. Image crops preserve source pixels; no generated replacement imagery is used.

### Curated completion, seasonal and super-resolution examples

The page presents four spatial-completion cases, four cross-season pairs, and
three super-resolution scenes with ×2 / ×4 controls. The supplied PNGs are copied
unchanged. Case selection supports a compact presentation, not a dataset-wide
accuracy claim. Source mappings and hashes are documented in
[`static/images/cases/README.md`](../static/images/cases/README.md) and its provenance file.

Completion results use the supplied composite: generated content inside the mask
and original observed pixels outside it. Raw model output is linked separately.
The old completion examples and their baseline images remain archived and are
no longer mixed into the active gallery. Super-resolution PSNR-Y / SSIM-Y values
are the provided per-case values; the original comparison image is linked as
their source. No unverified spatial-completion or cross-season metrics are shown.

### Future Prediction

The example follows the temporal component's four-input/four-output protocol.
Observed input frames are labeled t₀–t₃; RingMoWorld and ground-truth rows both
show t₄–t₇. Time runs left to right in the main comparison. Baseline methods
are retained in an expandable comparison. The input image in each original
source row has a different time from the predicted and target images in that row.
The source file is `static/images/prediction-comparison-en.png`.

### Multi-condition Generation

`condition-*.png` contains the image strips from the original Chinese overview at 134.5 s.
Each crop starts at x=214 and has width 674. The y/height pairs are: objects 84/62,
scenes 164/62, times 244/62, resolutions 324/44, and modalities 404/62.
The five conditions are 200 target instances, 50 scenes, 10 time points, 3 resolutions,
and 4 modalities. Their product is 1,200,000 combinations. The production estimate in the
supplied film and report is about two weeks on one server with eight A100 GPUs;
the website retains that hardware and estimate context.

The object-insertion gallery uses four user-provided before/after pairs in the order
960, 2596, 2069, and 1992. Each pair has an independent comparison slider. All four
appear in one row on desktop and a two-column grid on narrow screens. The eight original
512×512 PNGs are copied unchanged, without cropping, resizing, or retouching.

The supplied folders map to files under `static/images/` as follows:

| Case | Source folder | Before image | After image |
| --- | --- | --- | --- |
| 1 | `01_960_A11` | `insertion-960-before.png` | `insertion-960-after.png` |
| 2 | `02_2596_A8` | `insertion-2596-before.png` | `insertion-2596-after.png` |
| 3 | `03_2069_A11` | `insertion-2069-before.png` | `insertion-2069-after.png` |
| 4 | `04_1992_A14` | `insertion-1992-before.png` | `insertion-1992-after.png` |

The previous three cropped pairs, older scene-generation GIF, and single-example
PNGs remain archived and are unused.
The GIF showed appearance harmonization of an already inserted aircraft.

### Cross-modal generation

The active examples are native image objects from the author-supplied TerraWorld manuscript, extracted without resampling. SAR scenes use Figure 10, page 19, rows (a) and (c), at 256 × 256 pixels. NIR scenes use Figure 11, page 20, rows (a) and (d), at 512 × 512 pixels. The NIR images are vertically flipped as a lossless pixel permutation to match the PDF display matrix. These are embedded image dimensions, not a claim about sensor resolution.

Both modalities remain side by side within multi-condition generation. Each has two independently selectable cases with an input/generated slider and same-case observed optical target. Case selection and divider position survive language changes. Display dimensions do not exceed the original image dimensions. Files and extraction hashes are documented in [cross-modal sources](../static/images/cases/crossmodal/README.md).

The earlier 137 × 137 SAR and 140 × 140 NIR crops remain archived and are unused. They came from these complete comparison figures, also retained in `modules/terraworld/docs/figures/`:

- https://github.com/lisheyu972/terraworld/blob/main/docs/figures/sar-to-optical.png
- https://github.com/lisheyu972/terraworld/blob/main/docs/figures/nir-to-optical.png

Archived crop coordinates are `(left, top, right, bottom)`:

| Source / scene | Input | Generated | Observed optical |
| --- | --- | --- | --- |
| SAR / harbor | 87,64,224,201 | 1388,64,1525,201 | 232,64,369,201 |
| SAR / urban | 87,353,224,490 | 1388,353,1525,490 | 232,353,369,490 |
| NIR / urban | 63,73,203,213 | 1393,73,1533,213 | 211,73,351,213 |
| NIR / farmland | 63,517,203,657 | 1393,517,1533,657 | 211,517,351,657 |

### Downstream results

- Detection: average mAP50 gain of **17.07 percentage points**, compared with training
  on real data alone; four detectors on MAR20-11-FewShot. Source:
  https://proceedings.mlr.press/v306/hou26a.html (Table 3 and abstract).
- Reconstruction: relative FID-CLIP reductions of **25.3% on DFC2019** and **51.8% on IARPA**
  compared with Skyfall-GS. These are low-elevation rendering quality results, not
  geometric positioning accuracy. Source: https://arxiv.org/html/2611.32863v1 (Table 1).

## Publication information

RingMoWorld and TerraWorld are marked accepted at IEEE TGRS and IEEE GRSM respectively,
following the project owner's update. Their links will be added after formal publication.
PDA links to the ICML proceedings. PDA++ links to arXiv 2609.18329 and CityRecast to
arXiv 2611.32863. The supplied RingMo-Embedding manuscript establishes its exact title;
no venue, acceptance status, or public link is assigned without a verified source.
Author lists are not displayed.

## Publishing and attribution

GitHub Pages serves the `main` branch at the repository root. Preserve `.nojekyll`.
See [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md) and [third-party/](../third-party/) for retained template and asset notices.
Research media remain the property of their respective rights holders.
The footer links to the research repository's component-level license inventory;
it does not label all research code under one license. The Nerfies template
attribution remains separate.
