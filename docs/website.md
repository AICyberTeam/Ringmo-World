# RingMo-World project website

The [project page](https://aicyberteam.github.io/Ringmo-World/) presents the capabilities and research examples from the [RingMo-World repository](https://github.com/AICyberTeam/Ringmo-World).

## Run locally

From the repository root, run:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`. The website serves static HTML, CSS and JavaScript with local dependencies. English is the default language. The language control remembers the visitor's choice; `?lang=zh` and `?lang=en` select a language explicitly.

## Page structure

The overview video introduces the project. The framework diagram shows three parallel inputs to RingMo-World: sparse Earth observations, generation requirements, and a shared spatiotemporal land-surface representation. General conditions cover time, resolution, modality, objects and scenes; SAR viewing angle and polarization appear on a separate line.

| Section | Task views |
| --- | --- |
| Spatial Completion | Cloud Removal, 10 m PASTIS-R reconstruction, 0.75 m Jilin-1 reconstruction |
| Temporal Modeling | Temporal Interpolation, Future Prediction, Cross-season Generation |
| Sensor-Decoupled Generation | Super-resolution (×2 and ×4), Cross-modal Generation |
| Multi-condition Generation | Object Insertion, Layout-guided Generation, SAR Viewing Angle, SAR Polarization |

Each task group opens at its first tab. Object Insertion has Optical and SAR sub-tabs. Task anchors select the matching panel and modality, including on initial load. The `#capabilities` anchor leads into the generation sections.

The on-demand production section illustrates five generation conditions and gives the estimated capacity for one server with eight A100 GPUs. Downstream Applications includes optical and SAR few-shot detection results, FAIR-SAR-2M classification results, crop segmentation on m-CashewPlant and 3D building reconstruction with CityRecast. The Hefei video and Research Outcomes section complete the page. The overview and framework explain how surface physics, sensor imaging characteristics and spatiotemporal-spectral information guide generation.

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

Completion and seasonal galleries provide case selection, a draggable input/result divider and a side-by-side view. Ground truth appears alongside the comparison and below it on narrow screens. Case selection and divider position persist through language and view changes. Keyboard and swipe controls navigate the cases; source images open at their native dimensions.

Temporal Interpolation starts automatically after its images load and loops while its panel is visible. A loop lasts 2.9 seconds, including 0.8 seconds for the completed sequence. Animation pauses when the panel or browser tab is hidden and resumes on return.

Optical and SAR object insertion each use four independent sliders, arranged in one desktop row and two columns on narrow screens. Cross-modal generation places SAR and NIR cases side by side, with independent case selection. The SAR viewing-angle panel opens on the Quest Kodiak aircraft at 35°. Each target has six selectable azimuths. Visitors can compare the reference image with the SAR rendering and rotate the reconstructed scattering field.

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

The active galleries contain four cloud-removal cases, four seasonal pairs and three single-image super-resolution cases. Their PNG files are copied directly from the supplied archives. See the [case inventory](../static/images/cases/README.md) and [provenance records](../static/images/cases/provenance.json).

Completion results use the source composite: generated pixels inside the mask and observed pixels outside it. Each case also includes the raw model output. The final seasonal example shows the spring-to-winter transition with snow cover. Super-resolution comparison images and their per-case PSNR-Y / SSIM-Y values are retained in the asset records. Test-set results and evaluation settings are documented in [results.md](results.md).

### Future Prediction

The temporal example follows a four-input/four-output protocol. The Input column contains observations at t₀–t₃; the Ground truth and model columns contain t₄–t₇. Time runs from top to bottom within each column. The comparison includes Ground truth, ConvLSTM, PhyDNet, MIM, SimVP and RingMo-World, and scrolls horizontally on narrow screens.

Source: `static/images/prediction-comparison-en.png`. Read each column of the source image from bottom to top to display its frames in chronological order.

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

The four SAR ship-insertion pairs come from `SAR舰船插入前后原图.zip`. Each PNG is 512 × 512 pixels. Their archive paths and checksums are listed in the [SAR insertion source record](../static/images/cases/object-insertion-sar/README.md).

The asset archive also contains three cropped optical pairs, single-example PNGs and a scene-generation GIF. The GIF illustrates appearance harmonization of an inserted aircraft.

### Layout-guided Generation

The DIOR layout-guided gallery displays the supplied target layouts, corresponding generated images and observed references for scenes 06352, 10195, 06505 and 08983. The first two images in each triplet are 512 × 512 pixels and the reference is 800 × 800.

### Cross-modal Generation

The current gallery uses four supplied PNG triplets. The marina and village-road examples use SAR inputs. The river-valley and farmland examples use near-infrared inputs. Each has a generated optical image and an observed optical reference. The [cross-modal source record](../static/images/cases/crossmodal/README.md) lists the exported samples and separately identifies the earlier manuscript figures.

The asset archive contains 137 × 137 SAR and 140 × 140 NIR crops from these complete comparison figures:

- [SAR-to-optical source figure](../modules/terraworld/docs/figures/sar-to-optical.png)
- [NIR-to-optical source figure](../modules/terraworld/docs/figures/nir-to-optical.png)

Repository copies are in `modules/terraworld/docs/figures/`. The archived crop coordinates use `(left, top, right, bottom)`:

| Source / scene | Input | Generated | Observed optical |
| --- | --- | --- | --- |
| SAR / harbor | 87,64,224,201 | 1388,64,1525,201 | 232,64,369,201 |
| SAR / urban | 87,353,224,490 | 1388,353,1525,490 | 232,353,369,490 |
| NIR / urban | 63,73,203,213 | 1393,73,1533,213 | 211,73,351,213 |
| NIR / farmland | 63,517,203,657 | 1393,517,1533,657 | 211,517,351,657 |

### SAR Angle & Polarization

The ASC-GS panel compares rendered SAR views with measurements for the Quest Kodiak aircraft and with simulation references for the two simulated targets. The README animation pairs the 35° measurement and rendering with the aircraft geometry and rotating scattering field. The [SAR image inventory](../static/images/cases/sar-conditions/README.md) documents the separate polarization examples.

### Image reconstruction in Spatial Completion

The 0.75 m and 10 m reconstruction tabs reproduce matched panels from Figure 8 of the RingMo-Embedding manuscript: Jilin-1 at 0.75 m (b, row 1) and PASTIS-R at 10 m (a, row 2). The 10 m representation encodes historical Sentinel-2 and Landsat optical imagery and Sentinel-1 SAR observations. Both reconstruction settings use visible RGB pixels from the target image. The sliders compare RGB-only and representation-guided results. The masked-region PSNR values are test-set results from Tables IV and III.

The Super-resolution tab displays three individual AID scenes at ×2 and ×4. Each case opens with the low-resolution input, generated image and reference side by side. The lower-resolution optical inputs are bicubically downsampled from the reference images. Test-set metrics are listed in [results.md](results.md#super-resolution).

## Downstream results

The detection panel shows optical detection in Figure 5 of the ICML object insertion paper and SAR detection in Figure 11(a) of FAIR-SAR-2M. Both plots show how the ratio of measured to generated training samples affects mAP50. The SAR classification panel reproduces the MR interpolation and extrapolation panels and the shared legend from Figure 10 of the FAIR-SAR-2M manuscript (PDF page 19). The caption links to the original six-panel figure in both languages. The 38.4% relative gain compares mean accuracy across all 72 settings. The expandable tables report the underlying task comparisons. The CityRecast panel compares matched views of the building façade from Figure 1 and the IARPA 002 residential district from Figure 4. Both sliders open at a 50/50 split, labeled “Baseline” and “CityRecast”. Each rendering opens at its original size. The paper link leads to the matched-view comparisons and Table 1.

| Application | Result and evaluation scope | Source |
| --- | --- | --- |
| Few-shot object detection | 27.8% relative gain in mean mAP50 across four detectors on MAR20-11-FewShot, compared with measured-only training | [ICML 2026, Table 3](https://proceedings.mlr.press/v306/hou26a.html) |
| Few-shot SAR object detection | 41.9% relative gain in mean mAP@50 over measured-only training, across six detectors at a 1:20 measured-to-generated ratio | [FAIR-SAR-2M detection results](results.md#few-shot-sar-object-detection) |
| Few-shot SAR classification | 38.4% relative gain in mean accuracy across 72 settings (12 classifiers × 3 subsets × 2 angle protocols) | [Classification results and protocol](results.md#sar-target-classification) |
| Crop segmentation | 14.9% relative mIoU gain over the strongest reported baseline on m-CashewPlant | [Segmentation evaluation](results.md#cashew-plantation-segmentation) |
| 3D building reconstruction | CityRecast low-elevation FID-CLIP: 23.33 on DFC2019 and 27.91 on IARPA | [CityRecast, Table 1](https://arxiv.org/html/2611.32863v1#S3.T1) |

## Research Outcomes

The closing list follows the 12 December 2026 press release: [RingMo-World](https://doi.org/10.1109/TGRS.2026.3762890) (TGRS, Early Access), TerraWorld (GRSM, accepted), PDA (ICML 2026) and RingMo-Embedding (research manuscript). The object insertion paper links to the ICML proceedings and its extended version on arXiv.

Supporting research links appear in their corresponding descriptions: CityRecast in building reconstruction, and the FAIR-SAR-2M paper and dataset in SAR classification. The ASC-GS description links to the existing citation record under “Research details”; no public paper or code URL has been verified. The existing `#papers`, `#paper-asc-gs`, `#paper-fair-sar-2m` and `#paper-4` anchors remain valid.

## Publishing and attribution

GitHub Pages serves the repository root on `main`; `.nojekyll` enables static asset delivery. The footer links to [LICENSE](../LICENSE) for component licenses and to the Nerfies template attribution.

[THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md) and [third-party/](../third-party/) contain template and asset notices. Research media remain the property of their respective rights holders.

