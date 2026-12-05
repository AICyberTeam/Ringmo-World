# RingMoWorld project website

Bilingual project showcase at https://aicyberteam.github.io/Ringmo-World/.
Research code: https://github.com/AICyberTeam/Ringmo-World.

## Run locally

Run `python3 -m http.server 8000` from the repository root, then open `http://localhost:8000`.
The website requires no build step or external JavaScript/CDN dependency.
English is the default language; the language control remembers the visitor's choice.
`?lang=zh` and `?lang=en` select a language explicitly.

## Page structure

The overview is followed by the framework diagram, then three data-generation sections. The diagram centers unified generation across space, time and spectrum. Time, resolution, modality, objects and scenes are listed as general generation requirements; viewing angle and polarization appear on a separate SAR line.

| Section | Task views |
| --- | --- |
| Spatial Completion | Completion examples |
| Temporal Modeling | Temporal Interpolation, Future Prediction, Cross-season Generation |
| Multi-condition Generation | Object Insertion (Optical, SAR), Cross-modal Generation, Super-resolution, SAR Angle & Polarization |

Temporal Modeling uses three tabs and Multi-condition Generation uses four. Each group displays only its active task, defaulting to Temporal Interpolation and Object Insertion. Object Insertion has Optical and SAR sub-tabs; deep links reveal both the task and its modality. Existing task anchors open the corresponding panel on initial load and when following a link. The selected task tab stays in view when the viewport or language changes. The `#capabilities` anchor leads into these generation sections.

Downstream Applications presents three result cards for SAR classification, object detection, and 3D reconstruction, followed by the Hefei reconstruction video. Experiment details are collapsed within each card. Publications use a compact reference list with expandable titles; PDA and PDA++ share one entry with separate paper links and their original anchors.

`index.html` contains the page structure. `static/js/content.js` holds bilingual text,
publication information, and media paths. `static/js/site.js` handles language selection,
comparison controls, media playback, and the paper list. Task selection and anchor navigation use
`static/js/task-panels.js` and `static/css/task-panels.css`. Temporal figures use
`static/js/temporal-figures.js` and `static/css/temporal-figures.css`.
The framework diagram uses semantic HTML, SVG connectors, and `static/css/framework.css`.

Curated comparison galleries use `static/js/case-data.js`, `static/js/case-galleries.js`,
and `static/css/case-galleries.css`. A single control row contains case navigation and view selection.
The default view uses a draggable input/result divider with ground truth alongside it;
a side-by-side view is also available. Each case occupies one carousel page, with
swipe navigation and keyboard controls. Spatial Completion case details are collapsed;
source records remain in the repository documentation. Language and view changes retain the case, divider position, and
super-resolution factor. On phones, the comparison and ground truth stack vertically.
Each source image can be enlarged within its native dimensions.

The SAR panel shows four angle columns with measured and generated rows, using the
original 128 × 128 images. It scrolls horizontally on narrow screens. The panel retains
only angle and measured/generated labels. Sources and polarization settings are documented
in [FAIR-SAR-2M](fair-sar-2m.md).

Generation scale leads directly into Downstream Applications. The homepage and both READMEs omit the separate Cross-season Generation and Super-resolution quantitative tables. Full test-set results, evaluation protocols and the distinction from single-image PSNR-Y / SSIM-Y values remain in [results.md](results.md). The three downstream application summaries retain their detection, classification and reconstruction gains.

Temporal Interpolation starts automatically and loops while its active panel is visible and its images have loaded. Each loop lasts 2.9 seconds, with the fully generated sequence shown for 0.8 seconds before restarting. It pauses while the panel or browser tab is hidden and resumes on return. No playback toolbar is shown.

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

The page presents four Spatial Completion cases, three cross-season pairs, and
three super-resolution scenes with ×2 / ×4 controls. The supplied PNGs are copied
unchanged. Case selection supports a compact presentation, not a dataset-wide
accuracy claim. Source mappings and hashes are documented in
[`static/images/cases/README.md`](../static/images/cases/README.md) and its provenance file.

Completion results use the supplied composite: generated content inside the mask
and original observed pixels outside it. Raw model output is linked separately.
The old completion examples and their baseline images remain archived and are
no longer mixed into the active gallery. Supplied per-case super-resolution PSNR-Y / SSIM-Y values and source comparison images remain in the asset records; they are not displayed beside the examples. Test-set results remain in the research documentation.

### Future Prediction

The example follows the temporal component's four-input/four-output protocol.
Observed input frames are labeled t₀–t₃; RingMoWorld and ground-truth rows both
show t₄–t₇. All seven source columns appear by default: Input, Ground truth,
ConvLSTM, PhyDNet, MIM, SimVP, and RingMoWorld. Time runs top to bottom within
each column. The full matrix scrolls horizontally on narrow screens. The input image in each original
source row has a different time from the predicted and target images in that row.
The source file is `static/images/prediction-comparison-en.png`.

### Multi-condition Generation

`condition-*.png` contains the image strips from the original Chinese overview at 134.5 s.
Each crop starts at x=214 and has width 674. The y/height pairs are: objects 84/62,
scenes 164/62, times 244/62, resolutions 324/44, and modalities 404/62.
The five conditions are 200 target instances, 50 scenes, 10 time points, 3 resolutions,
and 4 modalities. Their product is 1,200,000 combinations. The production estimate in the
supplied film and report is about two weeks on one server with eight A100 GPUs;
the Generation scale section is always visible and retains the hardware and estimate context.

Object Insertion opens first within Multi-condition Generation. Its Optical sub-tab uses four user-provided before/after pairs in the order 960, 2596, 2069, and 1992. Its SAR sub-tab adds four ship-insertion pairs from `SAR舰船插入前后原图.zip`. Each modality shows four independent sliders in one desktop row and two columns on narrow screens. Both images of every pair can be enlarged. All sixteen 512×512 PNGs are copied unchanged. SAR file mappings and hashes are recorded in [the source record](../static/images/cases/object-insertion-sar/README.md).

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

### SAR Angle & Polarization

The four DZX cases are taken from Figure 8 of the supplied FAIR-SAR-2M manuscript
(PDF p. 16, manuscript p. 11). The measured row comes from the figure's True column,
and the generated row from SPhy-DiT (Ours). Angles 10° and 340° are interpolation
cases; 310° and 315° are extrapolation cases. Each original JPEG image object was
decoded to PNG at 128 × 128 pixels, with no resampling or orientation change.
Prompts, xrefs, and hashes are recorded in [SAR example sources](../static/images/cases/sar-conditions/README.md).

The manuscript includes angle and available polarization metadata in its generation conditions.
Its Figure 4 illustrates DZX angle coverage, while Figure 8 supplies the angle examples
shown here. Neither figure provides a matched polarization comparison. The four selected
rows also do not establish a continuous rotation of one physical target. Method and dataset
details are recorded in [FAIR-SAR-2M](fair-sar-2m.md).

### Downstream results

- SAR classification: generated-data augmentation improves mean accuracy by **23.72 percentage points** across 72 few-shot settings (12 classifiers × 3 subsets × 2 angle protocols). Source and protocol: [SAR target classification results](results.md#sar-target-classification).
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
FAIR-SAR-2M is documented from the supplied manuscript in [research notes](fair-sar-2m.md) and the [citation entry](citations.md#fair-sar-2m).
Author lists are not displayed.

## Publishing and attribution

GitHub Pages serves the `main` branch at the repository root. Preserve `.nojekyll`.
See [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md) and [third-party/](../third-party/) for retained template and asset notices.
Research media remain the property of their respective rights holders.
The footer links to the research repository's component-level license inventory;
it does not label all research code under one license. The Nerfies template
attribution remains separate.
