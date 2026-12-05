# RingMo-World:

**Bridging Real and Virtual Worlds for Remote Sensing Data Generation**

Aerospace Information Research Institute, Chinese Academy of Sciences<br>
National Key Laboratory of Target Cognition and Application Technology

[Project page](https://aicyberteam.github.io/Ringmo-World/) · [Overview video](https://aicyberteam.github.io/Ringmo-World/#overview) · [Quick Start](docs/quickstart.md) · [简体中文](README_zh.md)

RingMoWorld is a spatiotemporal world modeling framework for on-demand remote sensing data generation. It builds on unified generation across space, time, and spectral modalities, extending to future prediction, object insertion, and SAR-conditioned generation to turn sparse Earth observations into continuous data.

<p align="center"><a href="https://aicyberteam.github.io/Ringmo-World/#overview"><img src="static/images/overview-earth.jpg" width="800" alt="Earth from space: watch the RingMoWorld overview video"></a></p>

| Capability | Tasks |
| --- | --- |
| Spatial Completion | [Spatial Completion](docs/quickstart.md#spatial-completion) |
| Temporal Modeling | [Temporal Interpolation](docs/quickstart.md#temporal-interpolation) · [Future Prediction](docs/quickstart.md#future-prediction) · [Cross-season Generation](docs/quickstart.md#cross-season-generation) |
| Multi-condition Generation | [Object Insertion (Optical, SAR)](#object-insertion) · [Cross-modal Generation](docs/quickstart.md#cross-modal-generation) · [Super-resolution](docs/quickstart.md#super-resolution) · [SAR Angle & Polarization](https://aicyberteam.github.io/Ringmo-World/#sar-conditions) |

<a id="image-completion"></a>

## Spatial Completion

Recover missing regions from partial observations across different scenes and mask patterns.

<table width="800" align="center">
    <tr><th align="center">Input</th><th align="center">Generated</th><th align="center">Ground truth</th></tr>
    <tr><td align="center" width="266"><img src="static/images/cases/spatial/12_0010627_0_rgb/input.png" width="240" alt="Spatial Completion: masked input"></td><td align="center" width="266"><img src="static/images/cases/spatial/12_0010627_0_rgb/output.png" width="240" alt="Spatial Completion: generated result"></td><td align="center" width="266"><img src="static/images/cases/spatial/12_0010627_0_rgb/truth.png" width="240" alt="Spatial Completion: ground truth"></td></tr>
</table>

[View comparisons](https://aicyberteam.github.io/Ringmo-World/#spatial) · [Run Spatial Completion](docs/quickstart.md#spatial-completion)

## Temporal Modeling

Observed frames anchor a scene in time. Temporal Interpolation fills the intervals between them, Future Prediction extends the sequence, and Cross-season Generation produces observations for a specified season.

### Temporal Interpolation

Observations at t₁ and t₅ guide the generation of the three intermediate frames.

<table width="800" align="center">
    <tr><th align="center">t₁<br>Observed</th><th align="center">t₂<br>Generated</th><th align="center">t₃<br>Generated</th><th align="center">t₄<br>Generated</th><th align="center">t₅<br>Observed</th></tr>
    <tr><th colspan="5" align="center">Short-term video interpolation</th></tr>
    <tr><td align="center"><img src="assets/interpolation-t1.png" width="130" alt="Short-term video interpolation, t1, Observed"></td><td align="center"><img src="assets/interpolation-t2.png" width="130" alt="Short-term video interpolation, t2, Generated"></td><td align="center"><img src="assets/interpolation-t3.png" width="130" alt="Short-term video interpolation, t3, Generated"></td><td align="center"><img src="assets/interpolation-t4.png" width="130" alt="Short-term video interpolation, t4, Generated"></td><td align="center"><img src="assets/interpolation-t5.png" width="130" alt="Short-term video interpolation, t5, Observed"></td></tr>
    <tr><th colspan="5" align="center">Long-term urban expansion</th></tr>
    <tr><td align="center"><img src="assets/urban-expansion-t1.png" width="130" alt="Long-term urban expansion, t1, Observed"></td><td align="center"><img src="assets/urban-expansion-t2.png" width="130" alt="Long-term urban expansion, t2, Generated"></td><td align="center"><img src="assets/urban-expansion-t3.png" width="130" alt="Long-term urban expansion, t3, Generated"></td><td align="center"><img src="assets/urban-expansion-t4.png" width="130" alt="Long-term urban expansion, t4, Generated"></td><td align="center"><img src="assets/urban-expansion-t5.png" width="130" alt="Long-term urban expansion, t5, Observed"></td></tr>
</table>

[View animation](https://aicyberteam.github.io/Ringmo-World/#temporal-completion) · [Run Temporal Interpolation](docs/quickstart.md#temporal-interpolation)

### Future Prediction

Four input frames at t₀–t₃ condition the prediction of t₄–t₇; ground truth and model outputs are ordered top to bottom.

<p align="center"><a href="static/images/prediction-comparison-en.png"><img src="static/images/prediction-comparison-en.png" width="800" alt="Full Future Prediction comparison: Input, Ground truth, ConvLSTM, PhyDNet, MIM, SimVP, RingMoWorld; input t0 to t3 and all other columns t4 to t7"></a></p>

[View method comparisons](https://aicyberteam.github.io/Ringmo-World/#temporal-prediction) · [Run Future Prediction](docs/quickstart.md#future-prediction)

### Cross-season Generation

Generate the summer appearance of the same area from a winter observation.

<table width="800" align="center">
    <tr><th align="center">Input<br>Winter</th><th align="center">Generated<br>Summer</th><th align="center">Ground truth<br>Summer</th></tr>
    <tr><td align="center" width="266"><img src="static/images/cases/seasonal/SEQ4120059202/input.png" width="240" alt="Winter input observation"></td><td align="center" width="266"><img src="static/images/cases/seasonal/SEQ4120059202/output.png" width="240" alt="Generated summer image"></td><td align="center" width="266"><img src="static/images/cases/seasonal/SEQ4120059202/truth.png" width="240" alt="Observed summer image"></td></tr>
</table>

[View seasonal examples](https://aicyberteam.github.io/Ringmo-World/#seasonal) · [Run Cross-season Generation](docs/quickstart.md#cross-season-generation)

## Multi-condition Generation

Generate observations for specified object placements, modalities, or resolutions, with angle and polarization controls for SAR.

### Object Insertion

Control the placement and pose of a reference object. Its appearance adapts to the surrounding scene while preserving the object's structure.

#### Optical · Aircraft

<table width="800" align="center">
    <tr><th align="center">Before</th><th align="center">After</th></tr>
    <tr><th colspan="2" align="center">Case 1</th></tr>
    <tr><td align="center"><img src="static/images/insertion-960-before.png" width="360" alt="Case 1 · Before"></td><td align="center"><img src="static/images/insertion-960-after.png" width="360" alt="Case 1 · After"></td></tr>
</table>

<details>
<summary>More optical Object Insertion cases (2–4)</summary>

<table width="800" align="center">
    <tr><th align="center">Before</th><th align="center">After</th></tr>
    <tr><th colspan="2" align="center">Case 2</th></tr>
    <tr><td align="center"><img src="static/images/insertion-2596-before.png" width="360" alt="Case 2 · Before"></td><td align="center"><img src="static/images/insertion-2596-after.png" width="360" alt="Case 2 · After"></td></tr>
    <tr><th colspan="2" align="center">Case 3</th></tr>
    <tr><td align="center"><img src="static/images/insertion-2069-before.png" width="360" alt="Case 3 · Before"></td><td align="center"><img src="static/images/insertion-2069-after.png" width="360" alt="Case 3 · After"></td></tr>
    <tr><th colspan="2" align="center">Case 4</th></tr>
    <tr><td align="center"><img src="static/images/insertion-1992-before.png" width="360" alt="Case 4 · Before"></td><td align="center"><img src="static/images/insertion-1992-after.png" width="360" alt="Case 4 · After"></td></tr>
</table>

</details>

<a id="sar-ship-insertion"></a>

#### SAR · Ships

<table width="800" align="center">
    <tr><th align="center">Before</th><th align="center">After</th></tr>
    <tr><th colspan="2" align="center">Case 1</th></tr>
    <tr><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-01-before.png"><img src="static/images/cases/object-insertion-sar/sar-ship-01-before.png" width="360" alt="SAR · Case 1 · Before"></a></td><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-01-after.png"><img src="static/images/cases/object-insertion-sar/sar-ship-01-after.png" width="360" alt="SAR · Case 1 · After"></a></td></tr>
</table>

<details>
<summary>More SAR Object Insertion cases (2–4)</summary>

<table width="800" align="center">
    <tr><th align="center">Before</th><th align="center">After</th></tr>
    <tr><th colspan="2" align="center">Case 2</th></tr>
    <tr><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-02-before.png"><img src="static/images/cases/object-insertion-sar/sar-ship-02-before.png" width="360" alt="SAR · Case 2 · Before"></a></td><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-02-after.png"><img src="static/images/cases/object-insertion-sar/sar-ship-02-after.png" width="360" alt="SAR · Case 2 · After"></a></td></tr>
    <tr><th colspan="2" align="center">Case 3</th></tr>
    <tr><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-03-before.png"><img src="static/images/cases/object-insertion-sar/sar-ship-03-before.png" width="360" alt="SAR · Case 3 · Before"></a></td><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-03-after.png"><img src="static/images/cases/object-insertion-sar/sar-ship-03-after.png" width="360" alt="SAR · Case 3 · After"></a></td></tr>
    <tr><th colspan="2" align="center">Case 4</th></tr>
    <tr><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-04-before.png"><img src="static/images/cases/object-insertion-sar/sar-ship-04-before.png" width="360" alt="SAR · Case 4 · Before"></a></td><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-04-after.png"><img src="static/images/cases/object-insertion-sar/sar-ship-04-after.png" width="360" alt="SAR · Case 4 · After"></a></td></tr>
</table>

</details>

[Compare before and after](https://aicyberteam.github.io/Ringmo-World/#insertion) · [Run Object Insertion](docs/quickstart.md#object-insertion)

### Cross-modal Generation

Generate optical imagery of the same area from SAR or near-infrared observations.

<table width="800" align="center">
    <tr><th align="center">Input</th><th align="center">Generated</th><th align="center">Ground truth</th></tr>
    <tr><th colspan="3" align="center">SAR → Optical · Harbor</th></tr>
    <tr><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-harbor-input.png" width="240" alt="Harbor · Input"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-harbor-generated.png" width="240" alt="Harbor · Generated"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-harbor-truth.png" width="240" alt="Harbor · Ground truth"></td></tr>
    <tr><th colspan="3" align="center">NIR → Optical · Urban area</th></tr>
    <tr><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-urban-input.png" width="240" alt="Urban area · Input"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-urban-generated.png" width="240" alt="Urban area · Generated"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-urban-truth.png" width="240" alt="Urban area · Ground truth"></td></tr>
</table>

<details>
<summary>More examples and full comparison figures</summary>

<table width="800" align="center">
    <tr><th align="center">Input</th><th align="center">Generated</th><th align="center">Ground truth</th></tr>
    <tr><th colspan="3" align="center">SAR → Optical · Urban area</th></tr>
    <tr><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-urban-input.png" width="240" alt="Urban area · Input"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-urban-generated.png" width="240" alt="Urban area · Generated"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-urban-truth.png" width="240" alt="Urban area · Ground truth"></td></tr>
    <tr><th colspan="3" align="center">NIR → Optical · Farmland</th></tr>
    <tr><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-fields-input.png" width="240" alt="Farmland · Input"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-fields-generated.png" width="240" alt="Farmland · Generated"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-fields-truth.png" width="240" alt="Farmland · Ground truth"></td></tr>
</table>

[Full SAR figure](modules/terraworld/docs/figures/sar-to-optical.png) · [Full NIR figure](modules/terraworld/docs/figures/nir-to-optical.png)

</details>

[View comparisons](https://aicyberteam.github.io/Ringmo-World/#crossmodal) · [Run Cross-modal Generation](docs/quickstart.md#cross-modal-generation)

### Super-resolution

Generate finer spatial detail from low-resolution imagery at ×2 and ×4 scales, with high-resolution observations of the same area for comparison.

<table width="800" align="center">
    <tr><th align="center">Input</th><th align="center">Generated</th><th align="center">Ground truth</th></tr>
    <tr><td colspan="3" align="center">×2 · 256 × 256 → 512 × 512</td></tr>
    <tr><td align="center" width="266"><img src="static/images/cases/superresolution/008031/input-x2.png" width="240" alt="×2 low-resolution input"></td><td align="center" width="266"><img src="static/images/cases/superresolution/008031/output-x2.png" width="240" alt="×2 super-resolution result"></td><td align="center" width="266"><img src="static/images/cases/superresolution/008031/truth.png" width="240" alt="High-resolution ground truth"></td></tr>
    <tr><td colspan="3" align="center">×4 · 128 × 128 → 512 × 512</td></tr>
    <tr><td align="center" width="266"><img src="static/images/cases/superresolution/008031/input-x4.png" width="128" alt="×4 low-resolution input"></td><td align="center" width="266"><img src="static/images/cases/superresolution/008031/output-x4.png" width="240" alt="×4 super-resolution result"></td><td align="center" width="266"><img src="static/images/cases/superresolution/008031/truth.png" width="240" alt="High-resolution ground truth"></td></tr>
</table>

[View super-resolution examples](https://aicyberteam.github.io/Ringmo-World/#superresolution) · [Run Super-resolution](docs/quickstart.md#super-resolution)

<a id="sar-conditions"></a>

### SAR Angle & Polarization

SPhy-DiT generates SAR target images for [FAIR-SAR-2M](docs/fair-sar-2m.md) using category and angle conditions, with polarization conditions provided in FAIR-SAR-MR/LR. The four DZX cases below show angle interpolation and extrapolation.

<table width="800" align="center">
    <tr><th></th><th align="center">10°<br>Interpolation</th><th align="center">340°<br>Interpolation</th><th align="center">310°<br>Extrapolation</th><th align="center">315°<br>Extrapolation</th></tr>
    <tr><th align="center">Measured</th><td align="center"><img src="static/images/cases/sar-conditions/dzx-angle-010-measured.png" width="128" height="128" alt="DZX 10° · Measured"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-angle-340-measured.png" width="128" height="128" alt="DZX 340° · Measured"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-angle-310-measured.png" width="128" height="128" alt="DZX 310° · Measured"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-angle-315-measured.png" width="128" height="128" alt="DZX 315° · Measured"></td></tr>
    <tr><th align="center">Generated</th><td align="center"><img src="static/images/cases/sar-conditions/dzx-angle-010-generated.png" width="128" height="128" alt="DZX 10° · Generated"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-angle-340-generated.png" width="128" height="128" alt="DZX 340° · Generated"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-angle-310-generated.png" width="128" height="128" alt="DZX 310° · Generated"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-angle-315-generated.png" width="128" height="128" alt="DZX 315° · Generated"></td></tr>
</table>

[View SAR examples](https://aicyberteam.github.io/Ringmo-World/#sar-conditions) · [Method and dataset](docs/fair-sar-2m.md)

## Quantitative Results

| Task | Test set | Results |
| --- | --- | --- |
| [Cross-season Generation](docs/results.md#cross-season-generation) | SSL4EO-S12 · 2,000 pairs · 12 seasonal directions | FID ↓ **29.7877** · LPIPS ↓ **0.2983** |
| [Super-resolution ×2](docs/results.md#super-resolution) | AID · 2,000 images | PSNR ↑ **35.2288 dB** · SSIM ↑ **0.9268** |
| [Super-resolution ×4](docs/results.md#super-resolution) | AID · 2,000 images | PSNR ↑ **29.4586 dB** · SSIM ↑ **0.7944** |

Results from [TerraWorld](docs/citations.md#terraworld). See [evaluation protocols](docs/results.md) for dataset splits, downsampling, and metric definitions.

## Downstream Applications

| Application | Result | Evaluation |
| --- | --- | --- |
| [Few-shot object detection](https://proceedings.mlr.press/v306/hou26a.html) | Mean mAP50 gain of **17.07 percentage points** | MAR20-11-FewShot · 4 detectors |
| [Few-shot SAR classification](docs/results.md#sar-target-classification) | Mean ACC gain of **23.72 percentage points** | FAIR-SAR-2M · 72 settings |
| [3D reconstruction](https://arxiv.org/html/2611.32863v1#S4.T1) | FID-CLIP reduction of **25.3% (DFC2019) / 51.8% (IARPA)** | Relative to Skyfall-GS |

[Downstream applications](https://aicyberteam.github.io/Ringmo-World/#applications) · [Hefei 3D reconstruction](https://aicyberteam.github.io/Ringmo-World/#hefei) · [Framework](https://aicyberteam.github.io/Ringmo-World/#framework)

## Quick Start

```bash
git clone https://github.com/AICyberTeam/Ringmo-World.git
cd Ringmo-World
```

Follow the [Quick Start guide](docs/quickstart.md) for task-specific setup and inference. Model checkpoints and input formats are described in [Models and data](docs/models.md). Task checkpoints are configured from local files; [release status](docs/release-status.md) distinguishes the supplied code, external base models, and checkpoint information still to be provided.

Licensing follows the applicable component licenses and third-party notices; see [LICENSE](LICENSE).

---

[Papers and citation](docs/citations.md) · [Licenses and attribution](docs/licenses.md)
