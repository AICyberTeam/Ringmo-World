# RingMo-World:

**Bridging Real and Virtual Worlds for Remote Sensing Data Generation**

Aerospace Information Research Institute, Chinese Academy of Sciences<br>
National Key Laboratory of Target Cognition and Application Technology

[Project page](https://aicyberteam.github.io/Ringmo-World/) &nbsp;&nbsp; [Overview video](https://aicyberteam.github.io/Ringmo-World/#overview) &nbsp;&nbsp; [Framework](#framework) &nbsp;&nbsp; [Quick Start](docs/quickstart.md) &nbsp;&nbsp; [简体中文](README_zh.md)

RingMo-World is a spatiotemporal world modeling framework that turns sparse Earth observations into continuous remote sensing data.

<p align="center"><a href="https://aicyberteam.github.io/Ringmo-World/#overview"><img src="static/images/overview-earth.jpg" width="800" alt="Earth from space: watch the RingMo-World overview video"></a></p>

## Framework

RingMo-World builds on unified generation across space, time and spectrum. Reference images and observed sequences guide generation for the requested time, resolution, modality, objects and scenes. SAR generation also uses viewing-angle and polarization conditions.

```mermaid
flowchart TD
    observations["Sparse Earth observations"] --> model["RingMo-World"]
    requirements["Generation requirements"] --> model
    model --> spatial["Spatial Completion"]
    model --> temporal["Temporal Modeling"]
    model --> conditional["Multi-condition Generation"]
    spatial --> data["Remote sensing data on demand"]
    temporal --> data
    conditional --> data
    data --> analysis["Remote sensing analysis"]
    data --> reconstruction["3D reconstruction"]
```

| Capability | Tasks |
| --- | --- |
| Spatial Completion | [Spatial Completion](docs/quickstart.md#spatial-completion) |
| Temporal Modeling | [Temporal Interpolation](docs/quickstart.md#temporal-interpolation), [Future Prediction](docs/quickstart.md#future-prediction), [Cross-season Generation](docs/quickstart.md#cross-season-generation) |
| Multi-condition Generation | [Object Insertion (Optical, SAR)](#object-insertion), [Cross-modal Generation](docs/quickstart.md#cross-modal-generation), [Super-resolution](docs/quickstart.md#super-resolution), [SAR Angle & Polarization](https://aicyberteam.github.io/Ringmo-World/#sar-conditions) |

<a id="image-completion"></a>

## Spatial Completion

Recover missing regions from partial observations.

<table width="800" align="center">
    <tr><th align="center">Input</th><th align="center">Generated</th><th align="center">Ground truth</th></tr>
    <tr><td align="center" width="266"><img src="static/images/cases/spatial/12_0010627_0_rgb/input.png" width="240" alt="Spatial Completion: masked input"></td><td align="center" width="266"><img src="static/images/cases/spatial/12_0010627_0_rgb/output.png" width="240" alt="Spatial Completion: generated result"></td><td align="center" width="266"><img src="static/images/cases/spatial/12_0010627_0_rgb/truth.png" width="240" alt="Spatial Completion: ground truth"></td></tr>
</table>

[View comparisons](https://aicyberteam.github.io/Ringmo-World/#spatial) &nbsp;&nbsp; [Run Spatial Completion](docs/quickstart.md#spatial-completion)

## Temporal Modeling

Temporal Modeling generates image sequences from sparse observations.

### Temporal Interpolation

Observations at t₁ and t₅ guide the generation of the three intermediate frames.

<table width="800" align="center">
    <tr><th align="center">t₁<br>Observed</th><th align="center">t₂<br>Generated</th><th align="center">t₃<br>Generated</th><th align="center">t₄<br>Generated</th><th align="center">t₅<br>Observed</th></tr>
    <tr><th colspan="5" align="center">Short-term video interpolation</th></tr>
    <tr><td align="center"><img src="assets/interpolation-t1.png" width="130" alt="Short-term video interpolation, t1, Observed"></td><td align="center"><img src="assets/interpolation-t2.png" width="130" alt="Short-term video interpolation, t2, Generated"></td><td align="center"><img src="assets/interpolation-t3.png" width="130" alt="Short-term video interpolation, t3, Generated"></td><td align="center"><img src="assets/interpolation-t4.png" width="130" alt="Short-term video interpolation, t4, Generated"></td><td align="center"><img src="assets/interpolation-t5.png" width="130" alt="Short-term video interpolation, t5, Observed"></td></tr>
    <tr><th colspan="5" align="center">Long-term urban expansion</th></tr>
    <tr><td align="center"><img src="assets/urban-expansion-t1.png" width="130" alt="Long-term urban expansion, t1, Observed"></td><td align="center"><img src="assets/urban-expansion-t2.png" width="130" alt="Long-term urban expansion, t2, Generated"></td><td align="center"><img src="assets/urban-expansion-t3.png" width="130" alt="Long-term urban expansion, t3, Generated"></td><td align="center"><img src="assets/urban-expansion-t4.png" width="130" alt="Long-term urban expansion, t4, Generated"></td><td align="center"><img src="assets/urban-expansion-t5.png" width="130" alt="Long-term urban expansion, t5, Observed"></td></tr>
</table>

[View Temporal Interpolation](https://aicyberteam.github.io/Ringmo-World/#temporal-completion) &nbsp;&nbsp; [Run Temporal Interpolation](docs/quickstart.md#temporal-interpolation)

### Future Prediction

Four input frames at t₀–t₃ condition the prediction of t₄–t₇; ground truth and model outputs are ordered top to bottom.

<table width="800" align="center">
    <tr><th align="center">Input</th><th align="center">Ground truth</th><th align="center">ConvLSTM</th><th align="center">PhyDNet</th><th align="center">MIM</th><th align="center">SimVP</th><th align="center">RingMo-World</th></tr>
    <tr><td align="center"><a href="assets/prediction/input-t0.png"><img src="assets/prediction/input-t0.png" width="88" alt="Input, t0"></a><br>t₀</td><td align="center"><a href="assets/prediction/ground-truth-t4.png"><img src="assets/prediction/ground-truth-t4.png" width="88" alt="Ground truth, t4"></a><br>t₄</td><td align="center"><a href="assets/prediction/convlstm-t4.png"><img src="assets/prediction/convlstm-t4.png" width="88" alt="ConvLSTM, t4"></a><br>t₄</td><td align="center"><a href="assets/prediction/phydnet-t4.png"><img src="assets/prediction/phydnet-t4.png" width="88" alt="PhyDNet, t4"></a><br>t₄</td><td align="center"><a href="assets/prediction/mim-t4.png"><img src="assets/prediction/mim-t4.png" width="88" alt="MIM, t4"></a><br>t₄</td><td align="center"><a href="assets/prediction/simvp-t4.png"><img src="assets/prediction/simvp-t4.png" width="88" alt="SimVP, t4"></a><br>t₄</td><td align="center"><a href="assets/prediction/ringmo-world-t4.png"><img src="assets/prediction/ringmo-world-t4.png" width="88" alt="RingMo-World, t4"></a><br>t₄</td></tr>
    <tr><td align="center"><a href="assets/prediction/input-t1.png"><img src="assets/prediction/input-t1.png" width="88" alt="Input, t1"></a><br>t₁</td><td align="center"><a href="assets/prediction/ground-truth-t5.png"><img src="assets/prediction/ground-truth-t5.png" width="88" alt="Ground truth, t5"></a><br>t₅</td><td align="center"><a href="assets/prediction/convlstm-t5.png"><img src="assets/prediction/convlstm-t5.png" width="88" alt="ConvLSTM, t5"></a><br>t₅</td><td align="center"><a href="assets/prediction/phydnet-t5.png"><img src="assets/prediction/phydnet-t5.png" width="88" alt="PhyDNet, t5"></a><br>t₅</td><td align="center"><a href="assets/prediction/mim-t5.png"><img src="assets/prediction/mim-t5.png" width="88" alt="MIM, t5"></a><br>t₅</td><td align="center"><a href="assets/prediction/simvp-t5.png"><img src="assets/prediction/simvp-t5.png" width="88" alt="SimVP, t5"></a><br>t₅</td><td align="center"><a href="assets/prediction/ringmo-world-t5.png"><img src="assets/prediction/ringmo-world-t5.png" width="88" alt="RingMo-World, t5"></a><br>t₅</td></tr>
    <tr><td align="center"><a href="assets/prediction/input-t2.png"><img src="assets/prediction/input-t2.png" width="88" alt="Input, t2"></a><br>t₂</td><td align="center"><a href="assets/prediction/ground-truth-t6.png"><img src="assets/prediction/ground-truth-t6.png" width="88" alt="Ground truth, t6"></a><br>t₆</td><td align="center"><a href="assets/prediction/convlstm-t6.png"><img src="assets/prediction/convlstm-t6.png" width="88" alt="ConvLSTM, t6"></a><br>t₆</td><td align="center"><a href="assets/prediction/phydnet-t6.png"><img src="assets/prediction/phydnet-t6.png" width="88" alt="PhyDNet, t6"></a><br>t₆</td><td align="center"><a href="assets/prediction/mim-t6.png"><img src="assets/prediction/mim-t6.png" width="88" alt="MIM, t6"></a><br>t₆</td><td align="center"><a href="assets/prediction/simvp-t6.png"><img src="assets/prediction/simvp-t6.png" width="88" alt="SimVP, t6"></a><br>t₆</td><td align="center"><a href="assets/prediction/ringmo-world-t6.png"><img src="assets/prediction/ringmo-world-t6.png" width="88" alt="RingMo-World, t6"></a><br>t₆</td></tr>
    <tr><td align="center"><a href="assets/prediction/input-t3.png"><img src="assets/prediction/input-t3.png" width="88" alt="Input, t3"></a><br>t₃</td><td align="center"><a href="assets/prediction/ground-truth-t7.png"><img src="assets/prediction/ground-truth-t7.png" width="88" alt="Ground truth, t7"></a><br>t₇</td><td align="center"><a href="assets/prediction/convlstm-t7.png"><img src="assets/prediction/convlstm-t7.png" width="88" alt="ConvLSTM, t7"></a><br>t₇</td><td align="center"><a href="assets/prediction/phydnet-t7.png"><img src="assets/prediction/phydnet-t7.png" width="88" alt="PhyDNet, t7"></a><br>t₇</td><td align="center"><a href="assets/prediction/mim-t7.png"><img src="assets/prediction/mim-t7.png" width="88" alt="MIM, t7"></a><br>t₇</td><td align="center"><a href="assets/prediction/simvp-t7.png"><img src="assets/prediction/simvp-t7.png" width="88" alt="SimVP, t7"></a><br>t₇</td><td align="center"><a href="assets/prediction/ringmo-world-t7.png"><img src="assets/prediction/ringmo-world-t7.png" width="88" alt="RingMo-World, t7"></a><br>t₇</td></tr>
</table>

[View method comparisons](https://aicyberteam.github.io/Ringmo-World/#temporal-prediction) &nbsp;&nbsp; [Run Future Prediction](docs/quickstart.md#future-prediction)

### Cross-season Generation

Generate the summer appearance of the same area from a winter observation.

<table width="800" align="center">
    <tr><th align="center">Input<br>Winter</th><th align="center">Generated<br>Summer</th><th align="center">Ground truth<br>Summer</th></tr>
    <tr><td align="center" width="266"><img src="static/images/cases/seasonal/SEQ4120059202/input.png" width="240" alt="Winter input observation"></td><td align="center" width="266"><img src="static/images/cases/seasonal/SEQ4120059202/output.png" width="240" alt="Generated summer image"></td><td align="center" width="266"><img src="static/images/cases/seasonal/SEQ4120059202/truth.png" width="240" alt="Observed summer image"></td></tr>
</table>

[View seasonal examples](https://aicyberteam.github.io/Ringmo-World/#seasonal) &nbsp;&nbsp; [Run Cross-season Generation](docs/quickstart.md#cross-season-generation)

## Multi-condition Generation

Generation conditions control image content and acquisition settings. SAR generation also supports viewing-angle and polarization conditions.

Estimated production scale: **1.2 million images in about two weeks on one server with 8 A100 GPUs.**

### Object Insertion

Control the placement and pose of a reference object. Its appearance adapts to the surrounding scene while preserving the object's structure.

#### Aircraft insertion in optical imagery

<table width="800" align="center">
    <tr><th align="center">Before</th><th align="center">After</th></tr>
    <tr><th colspan="2" align="center">Case 1</th></tr>
    <tr><td align="center"><img src="static/images/insertion-960-before.png" width="360" alt="Case 1, before insertion"></td><td align="center"><img src="static/images/insertion-960-after.png" width="360" alt="Case 1, after insertion"></td></tr>
</table>

<details>
<summary>More optical Object Insertion cases (2–4)</summary>

<table width="800" align="center">
    <tr><th align="center">Before</th><th align="center">After</th></tr>
    <tr><th colspan="2" align="center">Case 2</th></tr>
    <tr><td align="center"><img src="static/images/insertion-2596-before.png" width="360" alt="Case 2, before insertion"></td><td align="center"><img src="static/images/insertion-2596-after.png" width="360" alt="Case 2, after insertion"></td></tr>
    <tr><th colspan="2" align="center">Case 3</th></tr>
    <tr><td align="center"><img src="static/images/insertion-2069-before.png" width="360" alt="Case 3, before insertion"></td><td align="center"><img src="static/images/insertion-2069-after.png" width="360" alt="Case 3, after insertion"></td></tr>
    <tr><th colspan="2" align="center">Case 4</th></tr>
    <tr><td align="center"><img src="static/images/insertion-1992-before.png" width="360" alt="Case 4, before insertion"></td><td align="center"><img src="static/images/insertion-1992-after.png" width="360" alt="Case 4, after insertion"></td></tr>
</table>

</details>

<a id="sar-ship-insertion"></a>

#### Ship insertion in SAR imagery

<table width="800" align="center">
    <tr><th align="center">Before</th><th align="center">After</th></tr>
    <tr><th colspan="2" align="center">Case 1</th></tr>
    <tr><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-01-before.png"><img src="static/images/cases/object-insertion-sar/sar-ship-01-before.png" width="360" alt="SAR ship insertion case 1, before insertion"></a></td><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-01-after.png"><img src="static/images/cases/object-insertion-sar/sar-ship-01-after.png" width="360" alt="SAR ship insertion case 1, after insertion"></a></td></tr>
</table>

<details>
<summary>More SAR Object Insertion cases (2–4)</summary>

<table width="800" align="center">
    <tr><th align="center">Before</th><th align="center">After</th></tr>
    <tr><th colspan="2" align="center">Case 2</th></tr>
    <tr><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-02-before.png"><img src="static/images/cases/object-insertion-sar/sar-ship-02-before.png" width="360" alt="SAR ship insertion case 2, before insertion"></a></td><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-02-after.png"><img src="static/images/cases/object-insertion-sar/sar-ship-02-after.png" width="360" alt="SAR ship insertion case 2, after insertion"></a></td></tr>
    <tr><th colspan="2" align="center">Case 3</th></tr>
    <tr><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-03-before.png"><img src="static/images/cases/object-insertion-sar/sar-ship-03-before.png" width="360" alt="SAR ship insertion case 3, before insertion"></a></td><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-03-after.png"><img src="static/images/cases/object-insertion-sar/sar-ship-03-after.png" width="360" alt="SAR ship insertion case 3, after insertion"></a></td></tr>
    <tr><th colspan="2" align="center">Case 4</th></tr>
    <tr><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-04-before.png"><img src="static/images/cases/object-insertion-sar/sar-ship-04-before.png" width="360" alt="SAR ship insertion case 4, before insertion"></a></td><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-04-after.png"><img src="static/images/cases/object-insertion-sar/sar-ship-04-after.png" width="360" alt="SAR ship insertion case 4, after insertion"></a></td></tr>
</table>

</details>

[Compare before and after](https://aicyberteam.github.io/Ringmo-World/#insertion) &nbsp;&nbsp; [Run optical Object Insertion](docs/quickstart.md#object-insertion)

### Cross-modal Generation

Generate optical imagery of the same area from SAR or near-infrared observations.

<table width="800" align="center">
    <tr><th align="center">Input</th><th align="center">Generated</th><th align="center">Ground truth</th></tr>
    <tr><th colspan="3" align="center">Harbor: SAR → Optical</th></tr>
    <tr><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-harbor-input.png" width="240" alt="Harbor: input"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-harbor-generated.png" width="240" alt="Harbor: generated"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-harbor-truth.png" width="240" alt="Harbor: ground truth"></td></tr>
    <tr><th colspan="3" align="center">Urban area: NIR → Optical</th></tr>
    <tr><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-urban-input.png" width="240" alt="Urban area: input"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-urban-generated.png" width="240" alt="Urban area: generated"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-urban-truth.png" width="240" alt="Urban area: ground truth"></td></tr>
</table>

<details>
<summary>More examples and full comparison figures</summary>

<table width="800" align="center">
    <tr><th align="center">Input</th><th align="center">Generated</th><th align="center">Ground truth</th></tr>
    <tr><th colspan="3" align="center">Urban area: SAR → Optical</th></tr>
    <tr><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-urban-input.png" width="240" alt="Urban area: input"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-urban-generated.png" width="240" alt="Urban area: generated"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-urban-truth.png" width="240" alt="Urban area: ground truth"></td></tr>
    <tr><th colspan="3" align="center">Farmland: NIR → Optical</th></tr>
    <tr><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-fields-input.png" width="240" alt="Farmland: input"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-fields-generated.png" width="240" alt="Farmland: generated"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-fields-truth.png" width="240" alt="Farmland: ground truth"></td></tr>
</table>

[Full SAR figure](modules/terraworld/docs/figures/sar-to-optical.png) &nbsp;&nbsp; [Full NIR figure](modules/terraworld/docs/figures/nir-to-optical.png)

</details>

[View comparisons](https://aicyberteam.github.io/Ringmo-World/#crossmodal) &nbsp;&nbsp; [Run Cross-modal Generation](docs/quickstart.md#cross-modal-generation)

### Super-resolution

Generate finer spatial detail from low-resolution imagery at ×2 and ×4 scales, with high-resolution observations of the same area for comparison.

<table width="800" align="center">
    <tr><th align="center">Input</th><th align="center">Generated</th><th align="center">Ground truth</th></tr>
    <tr><td colspan="3" align="center">×2 (256 × 256 → 512 × 512)</td></tr>
    <tr><td align="center" width="266"><img src="static/images/cases/superresolution/008031/input-x2.png" width="240" alt="×2 low-resolution input"></td><td align="center" width="266"><img src="static/images/cases/superresolution/008031/output-x2.png" width="240" alt="×2 super-resolution result"></td><td align="center" width="266"><img src="static/images/cases/superresolution/008031/truth.png" width="240" alt="High-resolution ground truth"></td></tr>
    <tr><td colspan="3" align="center">×4 (128 × 128 → 512 × 512)</td></tr>
    <tr><td align="center" width="266"><img src="static/images/cases/superresolution/008031/input-x4.png" width="128" alt="×4 low-resolution input"></td><td align="center" width="266"><img src="static/images/cases/superresolution/008031/output-x4.png" width="240" alt="×4 super-resolution result"></td><td align="center" width="266"><img src="static/images/cases/superresolution/008031/truth.png" width="240" alt="High-resolution ground truth"></td></tr>
</table>

[View super-resolution examples](https://aicyberteam.github.io/Ringmo-World/#superresolution) &nbsp;&nbsp; [Run Super-resolution](docs/quickstart.md#super-resolution)

<a id="sar-conditions"></a>

### SAR Angle & Polarization

SPhy-DiT generates SAR target images for [FAIR-SAR-2M](docs/fair-sar-2m.md) using category and angle conditions, with polarization conditions provided in FAIR-SAR-MR/LR. The four DZX cases below show angle interpolation and extrapolation.

<table width="800" align="center">
    <tr><th></th><th align="center">10°<br>Interpolation</th><th align="center">340°<br>Interpolation</th><th align="center">310°<br>Extrapolation</th><th align="center">315°<br>Extrapolation</th></tr>
    <tr><th align="center">Measured</th><td align="center"><img src="static/images/cases/sar-conditions/dzx-angle-010-measured.png" width="128" height="128" alt="DZX at 10°, measured"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-angle-340-measured.png" width="128" height="128" alt="DZX at 340°, measured"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-angle-310-measured.png" width="128" height="128" alt="DZX at 310°, measured"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-angle-315-measured.png" width="128" height="128" alt="DZX at 315°, measured"></td></tr>
    <tr><th align="center">Generated</th><td align="center"><img src="static/images/cases/sar-conditions/dzx-angle-010-generated.png" width="128" height="128" alt="DZX at 10°, generated"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-angle-340-generated.png" width="128" height="128" alt="DZX at 340°, generated"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-angle-310-generated.png" width="128" height="128" alt="DZX at 310°, generated"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-angle-315-generated.png" width="128" height="128" alt="DZX at 315°, generated"></td></tr>
</table>

[View SAR examples](https://aicyberteam.github.io/Ringmo-World/#sar-conditions) &nbsp;&nbsp; [Method and dataset](docs/fair-sar-2m.md)

## Downstream Applications

| Application | Result | Evaluation |
| --- | --- | --- |
| [Few-shot object detection](https://proceedings.mlr.press/v306/hou26a.html) | Mean mAP50 gain of **17.07 percentage points** | MAR20-11-FewShot (4 detectors) |
| [Few-shot SAR classification](docs/results.md#sar-target-classification) | Mean ACC gain of **23.72 percentage points** | FAIR-SAR-2M (72 settings) |
| [3D reconstruction](https://arxiv.org/html/2611.32863v1#S4.T1) | FID-CLIP reduction of **25.3% (DFC2019) / 51.8% (IARPA)** | Relative to Skyfall-GS |

[Downstream applications](https://aicyberteam.github.io/Ringmo-World/#applications) &nbsp;&nbsp; [Hefei 3D reconstruction](https://aicyberteam.github.io/Ringmo-World/#hefei)

## Quick Start

```bash
git clone https://github.com/AICyberTeam/Ringmo-World.git
cd Ringmo-World
```

The [Quick Start guide](docs/quickstart.md) covers environment setup and inference commands. [Models and data](docs/models.md) lists input formats and local checkpoint paths. Project-trained checkpoints are not distributed with this repository. See [Code and model access](docs/release-status.md) for the available resources.

Licensing follows the applicable component licenses and third-party notices; see [LICENSE](LICENSE).

---

## Papers and Citation

- [RingMo-World: A World Modeling Framework for Dynamic Remote Sensing Perception, Understanding, Prediction, and Generation](docs/citations.md#ringmo-world). IEEE TGRS, accepted. Citation information will be updated after publication.
- [TerraWorld: A Conditional Generative Foundation Model for Sparse-to-Continuous Earth Observation](docs/citations.md#terraworld). IEEE GRSM, accepted. Citation information will be updated after publication.
- [Plan, Decouple, Assimilate: Physics-Aware Object Insertion in Remote Sensing Imagery](https://proceedings.mlr.press/v306/hou26a.html). ICML 2026.
- [PDA++: Field-Aligned Planning and Scene-Adaptive Insertion in Remote Sensing](https://arxiv.org/abs/2609.18329). arXiv:2609.18329.
- [CityRecast: Suppressing Persistent Artifacts in Generative Satellite 3D Reconstruction](https://arxiv.org/abs/2611.32863). arXiv:2611.32863.
- [RingMo-Embedding: Structured Spatiotemporal Representation Learning for Earth Observation](docs/citations.md#ringmo-embedding).
- [FAIR-SAR-2M: A Measured-Generated Full-Aspect SAR Dataset for Automatic Target Recognition](docs/citations.md#fair-sar-2m). Citation information will be updated when the arXiv preprint is available.

[BibTeX](docs/citations.md)

[Licenses and attribution](docs/licenses.md)
