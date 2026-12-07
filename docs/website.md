# RingMo-World project website

The [project page](https://aicyberteam.github.io/Ringmo-World/) presents the capabilities and research examples from the [RingMo-World repository](https://github.com/AICyberTeam/Ringmo-World).

## Run locally

From the repository root, run:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`. The website serves static HTML, CSS and JavaScript with local dependencies. English is the default language. The language control remembers the visitor's choice; `?lang=zh` and `?lang=en` select a language explicitly.

## Page structure

The overview video introduces the project. The framework diagram connects sparse observations and generation requirements to the three task groups below. Its core is unified generation across space, time and spectrum. General conditions cover time, resolution, modality, objects and scenes; SAR viewing angle and polarization appear on a separate line.

| Section | Task views |
| --- | --- |
| Spatial Completion | Completion examples |
| Temporal Modeling | Temporal Interpolation, Future Prediction, Cross-season Generation |
| Multi-condition Generation | Object Insertion (Optical, SAR), Cross-modal Generation, Super-resolution, SAR Angle & Polarization |

Each task group opens at its first tab. Object Insertion has Optical, SAR and Layout-guided sub-tabs. Task anchors select the matching panel and modality, including on initial load. The `#capabilities` anchor leads into the generation sections.

The on-demand production section illustrates five generation conditions and gives the estimated capacity for one server with eight A100 GPUs. Downstream Applications includes the PDA detection results, FAIR-SAR-2M classification results and CityRecast rendering comparisons. The Hefei video and publication list complete the page. Each paper has its own title, publication information and anchor.

### Source files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and default English text |
| `static/js/content.js` | Bilingual text, publication metadata and video paths |
| `static/js/site.js` | Language selection, comparison controls, video playback and publication list |
| `static/js/task-panels.js`, `static/css/task-panels.css` | Task tabs and anchor navigation |
| `static/js/temporal-figures.js`, `static/css/temporal-figures.css` | Temporal examples |
| `static/js/case-data.js` | Selected cases and image paths |
| `static/js/case-galleries.js`, `static/css/case-galleries.css` | Comparison galleries |
| `static/css/framework.css` | Framework diagram layout |

The framework uses semantic HTML with SVG connectors. Image labels use HTML so their typography and language follow the page. Microsoft YaHei (微软雅黑) is the first-choice system font, loaded from the visitor's device.

### Comparison controls

Completion, seasonal and super-resolution galleries provide case selection, a draggable input/result divider and a side-by-side view. Ground truth appears alongside the comparison and below it on narrow screens. Case selection, divider position and the super-resolution factor persist through language and view changes. Keyboard and swipe controls navigate the cases; source images open at their native dimensions.

Temporal Interpolation starts automatically after its images load and loops while its panel is visible. A loop lasts 2.9 seconds, including 0.8 seconds for the completed sequence. Animation pauses when the panel or browser tab is hidden and resumes on return.

Optical and SAR object insertion each use four independent sliders, arranged in one desktop row and two columns on narrow screens. Cross-modal generation places SAR and NIR cases side by side, with independent case selection. The SAR angle panel uses measured/generated rows and four angle columns, with horizontal scrolling on narrow screens.

## Videos

| Video | English | Chinese | Source dimensions and duration |
| --- | --- | --- | --- |
| Overview | `static/videos/overview/playlist.m3u8` | `static/videos/overview-zh-stream/playlist.m3u8` | 960 × 544, 28 fps, approximately 148.036 s |
| Hefei | `static/videos/hefei-en.mp4` | `static/videos/hefei-zh.mp4` | 1280 × 720, approximately 71 s |

The overview uses H.264/yuv420p video and AAC audio in HLS containers. The player loads the selected language after Play through native HLS or the locally hosted hls.js library. Changing language stops the player and selects the corresponding stream. The overview's display width is capped at its native resolution.

English stream assets occupy about 30 MB; Chinese stream assets occupy about 22.6 MB. The Chinese playlist uses three-second fragments with the source keyframe interval, so seeking can require adjacent fragments for decoder preroll.

Hefei uses the native MP4 player. Its posters are `static/images/hefei-poster-en.jpg` and `static/images/hefei-poster.jpg`. The shared overview cover, `static/images/overview-earth.jpg`, comes from the film at 45.3 s. The separate `static/videos/overview.mp4` file is an archived compressed copy.

## Research images

The displayed images come from author-supplied research materials and repositories. Source mappings, extraction details and file hashes are recorded with the corresponding assets.

### Spatial Completion, Cross-season Generation and Super-resolution

The active galleries contain four completion cases, three seasonal pairs and three super-resolution scenes at ×2 and ×4. Their PNG files are copied directly from the supplied archives. See the [case inventory](../static/images/cases/README.md) and [provenance records](../static/images/cases/provenance.json).

Completion results use the source composite: generated pixels inside the mask and observed pixels outside it. Each case also includes the raw model output. Seasonal pairs retain the source filenames' season labels. Super-resolution comparison images and their per-case PSNR-Y / SSIM-Y values are retained in the asset records. Test-set results and evaluation settings are documented in [results.md](results.md).

### Future Prediction

The temporal example follows a four-input/four-output protocol. The Input column contains observations at t₀–t₃; the Ground truth and model columns contain t₄–t₇. Time runs from top to bottom within each column. The comparison includes Ground truth, ConvLSTM, PhyDNet, MIM, SimVP and RingMo-World, and scrolls horizontally on narrow screens.

Source: `static/images/prediction-comparison-en.png`.

### Generation scale

`static/images/condition-*.png` contains image strips from the Chinese overview at 134.5 s. Each crop begins at x=214 and is 674 pixels wide.

| Strip | y | Height | Condition count |
| --- | ---: | ---: | ---: |
| Objects | 84 | 62 | 200 target instances |
| Scenes | 164 | 62 | 50 scenes |
| Time points | 244 | 62 | 10 time points |
| Resolutions | 324 | 44 | 3 resolutions |
| Modalities | 404 | 62 | 4 modalities |

These counts give 1,200,000 condition combinations. The production estimate in the supplied film and report is about two weeks on one server with eight A100 GPUs.

### Object Insertion

The four optical pairs in `static/images/cases/object-insertion-optical/` are the original 512 × 512 WebP uploads. In order, they show a new baseball diamond beside a tennis court, an aircraft at a terminal, an aircraft on an apron, and a second baseball diamond in a park.

The DIOR layout-guided gallery displays the supplied target layouts, corresponding generated images and observed references for scenes 06352, 10195, 06505 and 08983. The first two images in each triplet are 512 × 512 pixels and the reference is 800 × 800.

The four SAR ship-insertion pairs come from `SAR舰船插入前后原图.zip`. Each PNG is 512 × 512 pixels. Their archive paths and checksums are listed in the [SAR insertion source record](../static/images/cases/object-insertion-sar/README.md).

The asset archive also contains three cropped optical pairs, single-example PNGs and a scene-generation GIF. The GIF illustrates appearance harmonization of an inserted aircraft.

### Cross-modal Generation

The examples are image objects extracted from the author-supplied TerraWorld manuscript. SAR scenes use Figure 10, PDF page 19, rows (a) and (c), at 256 × 256 pixels. NIR scenes use Figure 11, PDF page 20, rows (a) and (d), at 512 × 512 pixels. The NIR rows are reversed vertically to match the PDF display matrix, preserving the pixel values. These are the dimensions of the embedded manuscript images.

Each case contains its conditioning image, generated optical image and observed optical target. Display dimensions are capped at the extracted image dimensions. File mappings, source manuscript hash and extraction hashes appear in the [cross-modal source record](../static/images/cases/crossmodal/README.md).

The asset archive contains 137 × 137 SAR and 140 × 140 NIR crops from these complete comparison figures:

- [SAR-to-optical source figure](https://github.com/lisheyu972/terraworld/blob/main/docs/figures/sar-to-optical.png)
- [NIR-to-optical source figure](https://github.com/lisheyu972/terraworld/blob/main/docs/figures/nir-to-optical.png)

Repository copies are in `modules/terraworld/docs/figures/`. The archived crop coordinates use `(left, top, right, bottom)`:

| Source / scene | Input | Generated | Observed optical |
| --- | --- | --- | --- |
| SAR / harbor | 87,64,224,201 | 1388,64,1525,201 | 232,64,369,201 |
| SAR / urban | 87,353,224,490 | 1388,353,1525,490 | 232,353,369,490 |
| NIR / urban | 63,73,203,213 | 1393,73,1533,213 | 211,73,351,213 |
| NIR / farmland | 63,517,203,657 | 1393,517,1533,657 | 211,517,351,657 |

### SAR Angle & Polarization

The four DZX examples come from Figure 8 of the supplied FAIR-SAR-2M manuscript, PDF page 16 / manuscript page 11. Each case pairs the figure's True image with SPhy-DiT (Ours) from the same row. The 10° and 340° cases use interpolation; the 310° and 315° cases use extrapolation. Each source JPEG object is decoded to a 128 × 128 PNG in its original orientation.

These are individual comparisons conditioned on target class and azimuth. Dataset-level polarization conditions are described in [FAIR-SAR-2M](fair-sar-2m.md). Figure 4 documents DZX angle coverage. Prompts, PDF object identifiers and hashes are recorded in the [SAR angle source record](../static/images/cases/sar-conditions/README.md).

The 10 m and 0.75 m reconstruction tabs use Figure 8 of the RingMo-Embedding manuscript, panels (a), row 2, and (b), row 1. Each shows the masked input, RGB-only reconstruction, embedding-guided reconstruction, and observed reference. The displayed PSNR values are masked-region test-set results from Tables III and IV.

## Downstream results

The detection panel reproduces Figure 5 of the ICML PDA paper (PDF page 8), showing mAP50 against the real-to-synthetic data ratio. The SAR classification panel reproduces the MR interpolation and extrapolation panels and the shared legend from Figure 10 of the FAIR-SAR-2M manuscript (PDF page 19). Opening that preview displays the original six-panel figure. The 23.72-point mean covers all 72 settings. The expandable tables report the underlying task comparisons. The CityRecast panel compares matched views of the building façade from Figure 1 and the IARPA 002 residential district from Figure 4. Both sliders open at a 50/50 split, labeled “Baseline” and “CityRecast”. Each rendering opens at its original size. The paper link leads to the matched-view comparisons and Table 1.

| Application | Result and evaluation scope | Source |
| --- | --- | --- |
| Few-shot object detection | Mean mAP50 gain of 17.07 percentage points over training with measured data alone; four detectors on MAR20-11-FewShot | [PDA, Table 3 and abstract](https://proceedings.mlr.press/v306/hou26a.html) |
| Few-shot SAR classification | Mean accuracy gain of 23.72 percentage points across 72 settings: 12 classifiers × 3 subsets × 2 angle protocols | [Classification results and protocol](results.md#sar-target-classification) |
| 3D reconstruction | Relative FID-CLIP reductions of 25.3% on DFC2019 and 51.8% on IARPA against Skyfall-GS, evaluating low-elevation rendering quality | [CityRecast, Table 1](https://arxiv.org/html/2611.32863v1#S4.T1) |

## Publications

PDA links to the ICML proceedings. Its “Code and extended version” link opens the implementation README explaining the relationship with PDA++.

## Publishing and attribution

GitHub Pages serves the repository root on `main`; `.nojekyll` enables static asset delivery. The footer links to [LICENSE](../LICENSE) for component licenses and to the Nerfies template attribution.

[THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md) and [third-party/](../third-party/) contain template and asset notices. Research media remain the property of their respective rights holders.
