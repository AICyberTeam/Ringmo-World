# RingMoWorld project website

Bilingual project showcase at https://aicyberteam.github.io/ringmo-world/.
Research code: https://github.com/AICyberTeam/RingmoWorld.

## Run locally

Run `python3 -m http.server 8000` from this repository, then open `http://localhost:8000`.
The website requires no build step or external JavaScript/CDN dependency.
English is the default language; the language control remembers the visitor's choice.
`?lang=zh` and `?lang=en` select a language explicitly.

## Page structure

The showcase follows the research capabilities rather than individual papers:

- Data generation: image completion, temporal modeling, and multi-condition generation.
  The multi-condition section includes both SAR-to-optical and near-infrared-to-optical examples.
- Applications: training data augmentation, followed by urban 3D reconstruction.
- Publications: a compact reference list; full titles expand on demand.
- Outlook: one sentence about moving from on-demand data generation to on-demand geographic knowledge.

`index.html` contains the page structure. `static/js/content.js` holds bilingual text,
publication information, and media paths. `static/js/site.js` handles language selection,
comparison controls, media playback, and the paper list. Temporal figures use
`static/js/temporal-figures.js` and `static/css/temporal-figures.css`.
Temporal completion and prediction are both visible without selecting a tab. Completion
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

### Multi-condition generation

`condition-*.png` contains the image strips from the original Chinese overview at 134.5 s.
Each crop starts at x=214 and has width 674. The y/height pairs are: objects 84/62,
scenes 164/62, times 244/62, resolutions 324/44, and modalities 404/62.
The five conditions are 200 target instances, 50 scenes, 10 time points, 3 resolutions,
and 4 modalities. Their product is 1,200,000 combinations. The production estimate in the
supplied film and report is about two weeks on one server with eight A100 GPUs;
the website retains that hardware and estimate context.

The object-insertion gallery contains three independent sliders across two background
scenes. Cases 1 and 2 share an airport background but use different aircraft conditions;
case 3 uses another apron. All before crops exclude pre-existing aircraft, and each
after crop includes the complete newly inserted target. Images retain native pixels
and the paper's annotations. No resizing, object removal, retouching, or synthetic
replacement is applied to the saved PNG crops. Each image is 224×224.

| Case | Source before → after | Before crop `(left,top,right,bottom)` | After crop |
| --- | --- | --- | --- |
| 1 | PDA Camera-ready, p4 Fig. 2, xref 54 → 61 | `(0,168,224,392)` | `(0,168,224,392)` |
| 2 | PDA++ v2, p5 Fig. 2, xref 1042 → 1044 | `(66,308,290,532)` | `(0,168,224,392)` |
| 3 | PDA++ v2, p13 Fig. 5 Sample 1, xref 1153 → p11 Fig. 4 E-3 Sample 2, xref 1120 | `(288,288,512,512)` | `(288,288,512,512)` |

PDA++ source: https://arxiv.org/pdf/2609.18329v2. Case 2's 512×512 output corresponds
to a native crop of its 731×731 input at origin `(66,140)`; the offset above preserves
alignment without a geometric warp. Cases 1 and 3 retain the original red and green
annotations. Case 2's original result has no box. Background alignment was checked
in three separate regions for each pair, with zero pixel shift.
The older scene-generation GIF and single-example PNGs remain archived and are unused.
The GIF showed appearance harmonization of an already inserted aircraft.

### Cross-modal generation

Sources from the authors' TerraWorld repository:

- https://github.com/lisheyu972/terraworld/blob/main/docs/figures/sar-to-optical.png
- https://github.com/lisheyu972/terraworld/blob/main/docs/figures/nir-to-optical.png

The website shows both modalities side by side within multi-condition generation, with
two examples per modality and input, generated optical, and observed optical images. `crossmodal-sar-*` crops are 137×137 pixels and `crossmodal-nir-*`
crops are 140×140 pixels. Display size is capped at 140 pixels.

Crop coordinates are `(left, top, right, bottom)`:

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
See `THIRD_PARTY_NOTICES.md` and `third-party/` for retained template and asset notices.
Research media remain the property of their respective rights holders.
