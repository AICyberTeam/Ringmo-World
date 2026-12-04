# RingMoWorld project website

Bilingual project showcase at https://aicyberteam.github.io/ringmo-world/.
The research code is maintained separately at https://github.com/AICyberTeam/RingmoWorld.

## Run locally

Run `python3 -m http.server 8000` in this repository, then open `http://localhost:8000`.
No build step or external JavaScript/CDN dependency is required. The default language is English;
the language control remembers the visitor's choice. `?lang=zh` and `?lang=en` select a language explicitly.

## Content and typography

- `index.html`: capabilities, visual demonstrations, publications, and research outlook.
- `static/js/content.js`: bilingual copy, publication status, and media paths.
- `static/js/site.js`: language controls, image comparison, media loading, and paper cards.
- `static/js/temporal-figures.js` and `static/css/temporal-figures.css`: bilingual temporal figures.
- `static/css/site.css`: shared typography and responsive layout.

Display text uses Microsoft YaHei (微软雅黑) as the first-choice system font. A local installation
of the font is required; no proprietary font file is distributed. Body, heading, card, and caption
sizes are defined centrally. Figure and animation labels are live HTML using the same typeface,
including the labels originally baked into the temporal figures. Existing video typography remains unchanged.

The temporal prediction grid crops the original research figure without modifying its image data.
The temporal completion source is a lossless copy of the original animation's completed frame;
HTML recreates the reveal and playback sequence with translated labels. Animations pause when
outside the viewport or when the page is hidden, and respect reduced-motion preferences.

## Video and animation delivery

Videos are H.264/yuv420p with AAC audio and faststart metadata. They load only after the visitor
presses Play. The site uses native MP4 playback; the older HLS files remain as archived assets
and are no longer requested by the page.

| Asset | Dimensions / fps | Duration | Bytes |
| --- | --- | --- | --- |
| `static/videos/overview.mp4` | 960×540 / 28 | 148.04 s | 10560316 |
| `static/videos/hefei-en.mp4` | 1280×720 / 30 | 71.01 s | 9957668 |
| `static/videos/hefei-zh.mp4` | 1280×720 / 30 | 70.98 s | 9990844 |
| `static/images/scene-generation.gif` | 800×325 / 12 | 6.75 s | 1040268 |

The Chinese Hefei video comes from the original uploaded `C视频.mp4`, with its original Chinese
captions preserved. Language changes reset the Hefei player and select the matching language.
The Earth cover is taken from the overview video at 45.3 s. The scene-generation GIF is the
actual object-insertion/appearance-harmonization clip at 124–130.75 s, cropped to remove its
burned-in English captions. Its explanatory text is rendered outside the GIF.

## Publications

RingMoWorld and TerraWorld are marked accepted at IEEE TGRS and IEEE GRSM respectively,
following the project owner's December 2026 update. Add their publication links when published.
PDA links to the ICML proceedings, and CityRecast links to arXiv 2611.32863v1. Author lists are
not displayed. The former single-paper method diagram and mixed quantitative summary were
replaced by the overall capability overview and task-specific demonstrations.

## Publishing and attribution

GitHub Pages serves the `main` branch at the repository root. Preserve `.nojekyll`.
See `THIRD_PARTY_NOTICES.md` and `third-party/` for retained template and asset notices.
Research media remain the property of their respective rights holders.
