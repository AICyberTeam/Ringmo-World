# RingMo-World

Project website for **RingMo-World: Spatiotemporal World Modeling for Remote Sensing**.

The website opens in English and includes an optional Chinese language switch. All styles, scripts, images, and streaming video assets are included locally. No build step or package installation is required.

## View locally

From this repository run `python3 -m http.server 8000`, then open `http://localhost:8000`. Serve the files over HTTP; opening `index.html` directly does not support video streaming in every browser.

## Video delivery

`static/videos/overview/` and `static/videos/hefei-en/` each contain an HLS playlist, an MP4 initialization file, and fragmented MP4 segments. The H.264 video and AAC audio streams were copied from the originals without re-encoding, with segment boundaries aligned to existing keyframes. Native HLS playback is used where supported; other compatible browsers use the bundled hls.js 1.7.4. The original MP4 files are preserved in the existing release ZIP; the published website uses the HLS assets.

## Publish with GitHub Pages

In **Settings → Pages**, choose **Deploy from a branch**, then select `main` and `/(root)`. Keep `.nojekyll` at the repository root and retain the complete HLS folders. Use the published URL shown in Settings after deployment finishes.

## Edit the website

- `index.html`: page structure and results table.
- `static/js/content.js`: English and Chinese text, paper details, and media paths.
- `static/css/site.css`: typography and layout.
- `static/js/site.js`: interactions, language switching, and video setup.
- `static/images/` and `static/videos/`: research media.

## Attribution and rights

See `THIRD_PARTY_NOTICES.md`, `third-party/BULMA-LICENSE.txt`, and `third-party/HLSJS-LICENSE.txt` for third-party attribution and licensing. Research media remain the property of their respective rights holders.
