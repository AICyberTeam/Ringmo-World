# RingMo-World

**From Satellite Observations to Imagery on Demand**

Aerospace Information Research Institute, Chinese Academy of Sciences

[Project page](https://aicyberteam.github.io/Ringmo-World/) &nbsp;&nbsp; [Overview video](https://aicyberteam.github.io/Ringmo-World/#overview) &nbsp;&nbsp; [Framework](#framework) &nbsp;&nbsp; [Quick Start](docs/quickstart.md) &nbsp;&nbsp; [简体中文](README_zh.md)

RingMo-World 1.0 is a generative spatiotemporal world model for Earth observation. It uses sparse observations to predict surface changes and generate imagery for a given time, resolution and sensor modality.

<p align="center"><a href="https://aicyberteam.github.io/Ringmo-World/#overview"><img src="static/images/overview-earth.jpg" width="800" alt="Earth from space: watch the RingMo-World overview video"></a></p>

## Framework

```mermaid
flowchart TD
    observations["Sparse Earth observations"] --> model["RingMo-World"]
    requirements["Requested conditions"] --> model
    representation["Spatiotemporal land embedding"] --> model
    model --> spatial["Spatial Completion"]
    model --> temporal["Temporal Modeling"]
    model --> sensor["Sensor-Decoupled Generation"]
    model --> conditional["Multi-condition Generation"]
    spatial --> data["Satellite imagery on demand"]
    temporal --> data
    sensor --> data
    conditional --> data
    data --> analysis["Satellite image analysis"]
    data --> reconstruction["3D reconstruction"]
```

| Capability | Tasks |
| --- | --- |
| Spatial Completion | [Cloud Removal](https://aicyberteam.github.io/Ringmo-World/#completion-cloud), [10 m reconstruction](https://aicyberteam.github.io/Ringmo-World/#completion-10m), [0.75 m reconstruction](https://aicyberteam.github.io/Ringmo-World/#completion-submeter) |
| Temporal Modeling | [Temporal Interpolation](docs/quickstart.md#temporal-interpolation), [Future Prediction](docs/quickstart.md#future-prediction), [Cross-season Generation](docs/quickstart.md#cross-season-generation) |
| Sensor-Decoupled Generation | [Super-resolution](docs/quickstart.md#super-resolution), [Cross-modal Generation](docs/quickstart.md#cross-modal-generation) |
| Multi-condition Generation | [Object Insertion (Optical, SAR)](#object-insertion), [SAR Viewing Angle](https://aicyberteam.github.io/Ringmo-World/#sar-reconstruction), [SAR Polarization](https://aicyberteam.github.io/Ringmo-World/#sar-polarization) |

<a id="image-completion"></a>

## Spatial Completion

<table width="800" align="center">
    <tr><th align="center" width="266">Source image</th><th align="center" width="266">Reconstructed image</th><th align="center" width="266">Observed image</th></tr>
    <tr><td align="center" width="266"><img src="static/images/cases/spatial/12_0010627_0_rgb/cloud.png" width="240" alt="Cloud illustration over a running track"></td><td align="center" width="266"><img src="static/images/cases/spatial/12_0010627_0_rgb/output.png" width="240" alt="Result of the original mask-based completion"></td><td align="center" width="266"><img src="static/images/cases/spatial/12_0010627_0_rgb/truth.png" width="240" alt="Cloud-free running track reference"></td></tr>
</table>

[View comparisons](https://aicyberteam.github.io/Ringmo-World/#spatial) &nbsp;&nbsp; [Run Spatial Completion](docs/quickstart.md#spatial-completion)

<a id="image-reconstruction-and-super-resolution"></a>

### Image Reconstruction

RingMo-World encodes historical optical imagery from Sentinel-2 and Landsat together with SAR observations from Sentinel-1 into a shared 10 m land embedding. It uses this embedding and the visible pixels in the target image to reconstruct missing regions in both 10 m and 0.75 m imagery.

| Masked-region PSNR on the test set | RGB only | RGB + embedding |
| --- | ---: | ---: |
| [Jilin-1 (0.75 m)](https://aicyberteam.github.io/Ringmo-World/#completion-submeter) | 15.86 dB | 22.37 dB |
| [PASTIS-R (10 m)](https://aicyberteam.github.io/Ringmo-World/#completion-10m) | 20.43 dB | 27.90 dB |

## Temporal Modeling

The model fills gaps between satellite acquisitions and predicts what comes next in an image sequence.

### Temporal Interpolation

Given the first and last frames (t₁ and t₅), RingMo-World generates the three frames in between.

<table width="800" align="center">
    <tr><th align="center" width="157">t₁<br>Observed</th><th align="center" width="157">t₂<br>Generated</th><th align="center" width="157">t₃<br>Generated</th><th align="center" width="157">t₄<br>Generated</th><th align="center" width="157">t₅<br>Observed</th></tr>
    <tr><th colspan="5" align="center">Short-term video interpolation</th></tr>
    <tr><td align="center" width="157"><img src="assets/interpolation-t1.png" width="130" alt="Short-term video interpolation, t1, Observed"></td><td align="center" width="157"><img src="assets/interpolation-t2.png" width="130" alt="Short-term video interpolation, t2, Generated"></td><td align="center" width="157"><img src="assets/interpolation-t3.png" width="130" alt="Short-term video interpolation, t3, Generated"></td><td align="center" width="157"><img src="assets/interpolation-t4.png" width="130" alt="Short-term video interpolation, t4, Generated"></td><td align="center" width="157"><img src="assets/interpolation-t5.png" width="130" alt="Short-term video interpolation, t5, Observed"></td></tr>
    <tr><th colspan="5" align="center">Long-term urban expansion</th></tr>
    <tr><td align="center" width="157"><img src="assets/urban-expansion-t1.png" width="130" alt="Long-term urban expansion, t1, Observed"></td><td align="center" width="157"><img src="assets/urban-expansion-t2.png" width="130" alt="Long-term urban expansion, t2, Generated"></td><td align="center" width="157"><img src="assets/urban-expansion-t3.png" width="130" alt="Long-term urban expansion, t3, Generated"></td><td align="center" width="157"><img src="assets/urban-expansion-t4.png" width="130" alt="Long-term urban expansion, t4, Generated"></td><td align="center" width="157"><img src="assets/urban-expansion-t5.png" width="130" alt="Long-term urban expansion, t5, Observed"></td></tr>
</table>

[View Temporal Interpolation](https://aicyberteam.github.io/Ringmo-World/#temporal-completion) &nbsp;&nbsp; [Run Temporal Interpolation](docs/quickstart.md#temporal-interpolation)

### Future Prediction

The models use four observed frames (t₀–t₃) to predict the next four (t₄–t₇). Each row compares the predictions with the observation at the same time.

<table width="800" align="center">
    <tr><th align="center" width="115">Input</th><th align="center" width="115">Ground truth</th><th align="center" width="115">ConvLSTM</th><th align="center" width="115">PhyDNet</th><th align="center" width="115">MIM</th><th align="center" width="115">SimVP</th><th align="center" width="115">RingMo-World</th></tr>
    <tr><td align="center" width="115"><a href="assets/prediction/input-t0.png"><img src="assets/prediction/input-t0.png" width="88" alt="Input, t0"></a><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;t₀&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td><td align="center" width="115"><a href="assets/prediction/ground-truth-t4.png"><img src="assets/prediction/ground-truth-t4.png" width="88" alt="Ground truth, t4"></a><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;t₄&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td><td align="center" width="115"><a href="assets/prediction/convlstm-t4.png"><img src="assets/prediction/convlstm-t4.png" width="88" alt="ConvLSTM, t4"></a><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;t₄&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td><td align="center" width="115"><a href="assets/prediction/phydnet-t4.png"><img src="assets/prediction/phydnet-t4.png" width="88" alt="PhyDNet, t4"></a><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;t₄&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td><td align="center" width="115"><a href="assets/prediction/mim-t4.png"><img src="assets/prediction/mim-t4.png" width="88" alt="MIM, t4"></a><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;t₄&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td><td align="center" width="115"><a href="assets/prediction/simvp-t4.png"><img src="assets/prediction/simvp-t4.png" width="88" alt="SimVP, t4"></a><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;t₄&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td><td align="center" width="115"><a href="assets/prediction/ringmo-world-t4.png"><img src="assets/prediction/ringmo-world-t4.png" width="88" alt="RingMo-World, t4"></a><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;t₄&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td></tr>
    <tr><td align="center" width="115"><a href="assets/prediction/input-t1.png"><img src="assets/prediction/input-t1.png" width="88" alt="Input, t1"></a><br>t₁</td><td align="center" width="115"><a href="assets/prediction/ground-truth-t5.png"><img src="assets/prediction/ground-truth-t5.png" width="88" alt="Ground truth, t5"></a><br>t₅</td><td align="center" width="115"><a href="assets/prediction/convlstm-t5.png"><img src="assets/prediction/convlstm-t5.png" width="88" alt="ConvLSTM, t5"></a><br>t₅</td><td align="center" width="115"><a href="assets/prediction/phydnet-t5.png"><img src="assets/prediction/phydnet-t5.png" width="88" alt="PhyDNet, t5"></a><br>t₅</td><td align="center" width="115"><a href="assets/prediction/mim-t5.png"><img src="assets/prediction/mim-t5.png" width="88" alt="MIM, t5"></a><br>t₅</td><td align="center" width="115"><a href="assets/prediction/simvp-t5.png"><img src="assets/prediction/simvp-t5.png" width="88" alt="SimVP, t5"></a><br>t₅</td><td align="center" width="115"><a href="assets/prediction/ringmo-world-t5.png"><img src="assets/prediction/ringmo-world-t5.png" width="88" alt="RingMo-World, t5"></a><br>t₅</td></tr>
    <tr><td align="center" width="115"><a href="assets/prediction/input-t2.png"><img src="assets/prediction/input-t2.png" width="88" alt="Input, t2"></a><br>t₂</td><td align="center" width="115"><a href="assets/prediction/ground-truth-t6.png"><img src="assets/prediction/ground-truth-t6.png" width="88" alt="Ground truth, t6"></a><br>t₆</td><td align="center" width="115"><a href="assets/prediction/convlstm-t6.png"><img src="assets/prediction/convlstm-t6.png" width="88" alt="ConvLSTM, t6"></a><br>t₆</td><td align="center" width="115"><a href="assets/prediction/phydnet-t6.png"><img src="assets/prediction/phydnet-t6.png" width="88" alt="PhyDNet, t6"></a><br>t₆</td><td align="center" width="115"><a href="assets/prediction/mim-t6.png"><img src="assets/prediction/mim-t6.png" width="88" alt="MIM, t6"></a><br>t₆</td><td align="center" width="115"><a href="assets/prediction/simvp-t6.png"><img src="assets/prediction/simvp-t6.png" width="88" alt="SimVP, t6"></a><br>t₆</td><td align="center" width="115"><a href="assets/prediction/ringmo-world-t6.png"><img src="assets/prediction/ringmo-world-t6.png" width="88" alt="RingMo-World, t6"></a><br>t₆</td></tr>
    <tr><td align="center" width="115"><a href="assets/prediction/input-t3.png"><img src="assets/prediction/input-t3.png" width="88" alt="Input, t3"></a><br>t₃</td><td align="center" width="115"><a href="assets/prediction/ground-truth-t7.png"><img src="assets/prediction/ground-truth-t7.png" width="88" alt="Ground truth, t7"></a><br>t₇</td><td align="center" width="115"><a href="assets/prediction/convlstm-t7.png"><img src="assets/prediction/convlstm-t7.png" width="88" alt="ConvLSTM, t7"></a><br>t₇</td><td align="center" width="115"><a href="assets/prediction/phydnet-t7.png"><img src="assets/prediction/phydnet-t7.png" width="88" alt="PhyDNet, t7"></a><br>t₇</td><td align="center" width="115"><a href="assets/prediction/mim-t7.png"><img src="assets/prediction/mim-t7.png" width="88" alt="MIM, t7"></a><br>t₇</td><td align="center" width="115"><a href="assets/prediction/simvp-t7.png"><img src="assets/prediction/simvp-t7.png" width="88" alt="SimVP, t7"></a><br>t₇</td><td align="center" width="115"><a href="assets/prediction/ringmo-world-t7.png"><img src="assets/prediction/ringmo-world-t7.png" width="88" alt="RingMo-World, t7"></a><br>t₇</td></tr>
</table>

[View method comparisons](https://aicyberteam.github.io/Ringmo-World/#temporal-prediction) &nbsp;&nbsp; [Run Future Prediction](docs/quickstart.md#future-prediction)

### Cross-season Generation

These examples show how the same location might look in another season, with changes such as summer greening or winter snow cover.

<table width="800" align="center">
    <tr><th align="center" width="266">Input<br>Winter</th><th align="center" width="266">Generated<br>Summer</th><th align="center" width="266">Reference image<br>Summer</th></tr>
    <tr><td align="center" width="266"><img src="static/images/cases/seasonal/SEQ4120059202/input.png" width="240" alt="Winter input observation"></td><td align="center" width="266"><img src="static/images/cases/seasonal/SEQ4120059202/output.png" width="240" alt="Generated summer image"></td><td align="center" width="266"><img src="static/images/cases/seasonal/SEQ4120059202/truth.png" width="240" alt="Observed summer image"></td></tr>
</table>

<table width="800" align="center">
    <tr><th align="center" width="267">Input<br>Spring</th><th align="center" width="267">Generated<br>Winter</th><th align="center" width="267">Reference image<br>Winter</th></tr>
    <tr><td align="center" width="267"><img src="static/images/cases/seasonal/SEQ26144_t0/input.png" width="240" alt="Spring input observation"></td><td align="center" width="267"><img src="static/images/cases/seasonal/SEQ26144_t0/output.png" width="240" alt="Generated winter snow cover"></td><td align="center" width="267"><img src="static/images/cases/seasonal/SEQ26144_t0/truth.png" width="240" alt="Winter reference"></td></tr>
</table>

[View seasonal examples](https://aicyberteam.github.io/Ringmo-World/#seasonal) &nbsp;&nbsp; [Run Cross-season Generation](docs/quickstart.md#cross-season-generation)

<a id="cross-sensor-image-generation"></a>
<a id="sensor-agnostic-image-generation"></a>

<a id="sensor-agnostic-generation"></a>

## Sensor-Decoupled Generation

### Super-resolution

<table width="800" align="center">
    <tr><th align="center" width="266">Input</th><th align="center" width="266">Generated</th><th align="center" width="266">Ground truth</th></tr>
    <tr><td colspan="3" align="center">×2 (256 × 256 → 512 × 512)</td></tr>
    <tr><td align="center" width="266"><img src="static/images/cases/superresolution/008031/input-x2.png" width="240" alt="×2 low-resolution input"></td><td align="center" width="266"><img src="static/images/cases/superresolution/008031/output-x2.png" width="240" alt="×2 super-resolution result"></td><td align="center" width="266"><img src="static/images/cases/superresolution/008031/truth.png" width="240" alt="High-resolution ground truth"></td></tr>
    <tr><td colspan="3" align="center">×4 (128 × 128 → 512 × 512)</td></tr>
    <tr><td align="center" width="266"><img src="static/images/cases/superresolution/008031/input-x4.png" width="128" alt="×4 low-resolution input"></td><td align="center" width="266"><img src="static/images/cases/superresolution/008031/output-x4.png" width="240" alt="×4 super-resolution result"></td><td align="center" width="266"><img src="static/images/cases/superresolution/008031/truth.png" width="240" alt="High-resolution ground truth"></td></tr>
</table>

[View super-resolution examples](https://aicyberteam.github.io/Ringmo-World/#superresolution) &nbsp;&nbsp; [Run Super-resolution](docs/quickstart.md#super-resolution)

### Cross-modal Generation

<table width="800" align="center">
    <tr><th align="center" width="267">Input</th><th align="center" width="267">Generated</th><th align="center" width="267">Ground truth</th></tr>
    <tr><th colspan="3" align="center">Marina: SAR → Optical</th></tr>
    <tr><td align="center" width="267"><img src="static/images/cases/crossmodal/crossmodal-sar-marina-input.png" width="240" alt="Marina, input"></td><td align="center" width="267"><img src="static/images/cases/crossmodal/crossmodal-sar-marina-generated.png" width="240" alt="Marina, generated"></td><td align="center" width="267"><img src="static/images/cases/crossmodal/crossmodal-sar-marina-truth.png" width="240" alt="Marina, ground truth"></td></tr>
    <tr><th colspan="3" align="center">River valley: NIR → Optical</th></tr>
    <tr><td align="center" width="267"><img src="static/images/cases/crossmodal/crossmodal-nir-river-input.png" width="240" alt="River valley, input"></td><td align="center" width="267"><img src="static/images/cases/crossmodal/crossmodal-nir-river-generated.png" width="240" alt="River valley, generated"></td><td align="center" width="267"><img src="static/images/cases/crossmodal/crossmodal-nir-river-truth.png" width="240" alt="River valley, ground truth"></td></tr>
</table>

<details>
<summary>More examples and full comparison figures</summary>

<table width="800" align="center">
    <tr><th align="center" width="267">Input</th><th align="center" width="267">Generated</th><th align="center" width="267">Ground truth</th></tr>
    <tr><th colspan="3" align="center">Village roads: SAR → Optical</th></tr>
    <tr><td align="center" width="267"><img src="static/images/cases/crossmodal/crossmodal-sar-village-input.png" width="240" alt="Village roads, input"></td><td align="center" width="267"><img src="static/images/cases/crossmodal/crossmodal-sar-village-generated.png" width="240" alt="Village roads, generated"></td><td align="center" width="267"><img src="static/images/cases/crossmodal/crossmodal-sar-village-truth.png" width="240" alt="Village roads, ground truth"></td></tr>
    <tr><th colspan="3" align="center">Farmland: NIR → Optical</th></tr>
    <tr><td align="center" width="267"><img src="static/images/cases/crossmodal/crossmodal-nir-farmland-input.png" width="240" alt="Farmland, input"></td><td align="center" width="267"><img src="static/images/cases/crossmodal/crossmodal-nir-farmland-generated.png" width="240" alt="Farmland, generated"></td><td align="center" width="267"><img src="static/images/cases/crossmodal/crossmodal-nir-farmland-truth.png" width="240" alt="Farmland, ground truth"></td></tr>
</table>

[Full SAR figure](modules/terraworld/docs/figures/sar-to-optical.png) &nbsp;&nbsp; [Full NIR figure](modules/terraworld/docs/figures/nir-to-optical.png)

</details>

[View comparisons](https://aicyberteam.github.io/Ringmo-World/#crossmodal) &nbsp;&nbsp; [Run Cross-modal Generation](docs/quickstart.md#cross-modal-generation)

## Multi-condition Generation

Starting with reference imagery, RingMo-World can generate the same object in different scenes or under different imaging conditions. For SAR imagery, users can specify the viewing angle and polarization.

### Object Insertion

Place a reference object at a chosen location and orientation. The model adapts its appearance to the scene while preserving its shape.

#### Optical object insertion

<table width="800" align="center">
    <tr><th align="center" width="387">Before</th><th align="center" width="387">After</th></tr>
    <tr><th colspan="2" align="center">Case 1</th></tr>
    <tr><td align="center" width="387"><img src="static/images/cases/object-insertion-optical/park-diamond-before.webp" width="360" alt="Case 1, before insertion"></td><td align="center" width="387"><img src="static/images/cases/object-insertion-optical/park-diamond-after.webp" width="360" alt="Case 1, after insertion"></td></tr>
</table>

<details>
<summary>More optical Object Insertion cases (2–4)</summary>

<table width="800" align="center">
    <tr><th align="center" width="387">Before</th><th align="center" width="387">After</th></tr>
    <tr><th colspan="2" align="center">Case 2</th></tr>
    <tr><td align="center" width="387"><img src="static/images/cases/object-insertion-optical/terminal-before.webp" width="360" alt="Case 2, before insertion"></td><td align="center" width="387"><img src="static/images/cases/object-insertion-optical/terminal-after.webp" width="360" alt="Case 2, after insertion"></td></tr>
    <tr><th colspan="2" align="center">Case 3</th></tr>
    <tr><td align="center" width="387"><img src="static/images/cases/object-insertion-optical/apron-before.webp" width="360" alt="Case 3, before insertion"></td><td align="center" width="387"><img src="static/images/cases/object-insertion-optical/apron-after.webp" width="360" alt="Case 3, after insertion"></td></tr>
    <tr><th colspan="2" align="center">Case 4</th></tr>
    <tr><td align="center" width="387"><img src="static/images/cases/object-insertion-optical/second-diamond-before.webp" width="360" alt="Case 4, before insertion"></td><td align="center" width="387"><img src="static/images/cases/object-insertion-optical/second-diamond-after.webp" width="360" alt="Case 4, after insertion"></td></tr>
</table>

</details>

<a id="sar-ship-insertion"></a>

#### Ship insertion in SAR imagery

<table width="800" align="center">
    <tr><th align="center" width="387">Before</th><th align="center" width="387">After</th></tr>
    <tr><th colspan="2" align="center">Case 1</th></tr>
    <tr><td align="center" width="387"><a href="static/images/cases/object-insertion-sar/sar-ship-01-before.png"><img src="static/images/cases/object-insertion-sar/sar-ship-01-before.png" width="360" alt="SAR ship insertion case 1, before insertion"></a></td><td align="center" width="387"><a href="static/images/cases/object-insertion-sar/sar-ship-01-after.png"><img src="static/images/cases/object-insertion-sar/sar-ship-01-after.png" width="360" alt="SAR ship insertion case 1, after insertion"></a></td></tr>
</table>

<details>
<summary>More SAR ship insertion examples (2–4)</summary>

<table width="800" align="center">
    <tr><th align="center" width="387">Before</th><th align="center" width="387">After</th></tr>
    <tr><th colspan="2" align="center">Case 2</th></tr>
    <tr><td align="center" width="387"><a href="static/images/cases/object-insertion-sar/sar-ship-02-before.png"><img src="static/images/cases/object-insertion-sar/sar-ship-02-before.png" width="360" alt="SAR ship insertion case 2, before insertion"></a></td><td align="center" width="387"><a href="static/images/cases/object-insertion-sar/sar-ship-02-after.png"><img src="static/images/cases/object-insertion-sar/sar-ship-02-after.png" width="360" alt="SAR ship insertion case 2, after insertion"></a></td></tr>
    <tr><th colspan="2" align="center">Case 3</th></tr>
    <tr><td align="center" width="387"><a href="static/images/cases/object-insertion-sar/sar-ship-03-before.png"><img src="static/images/cases/object-insertion-sar/sar-ship-03-before.png" width="360" alt="SAR ship insertion case 3, before insertion"></a></td><td align="center" width="387"><a href="static/images/cases/object-insertion-sar/sar-ship-03-after.png"><img src="static/images/cases/object-insertion-sar/sar-ship-03-after.png" width="360" alt="SAR ship insertion case 3, after insertion"></a></td></tr>
    <tr><th colspan="2" align="center">Case 4</th></tr>
    <tr><td align="center" width="387"><a href="static/images/cases/object-insertion-sar/sar-ship-04-before.png"><img src="static/images/cases/object-insertion-sar/sar-ship-04-before.png" width="360" alt="SAR ship insertion case 4, before insertion"></a></td><td align="center" width="387"><a href="static/images/cases/object-insertion-sar/sar-ship-04-after.png"><img src="static/images/cases/object-insertion-sar/sar-ship-04-after.png" width="360" alt="SAR ship insertion case 4, after insertion"></a></td></tr>
</table>

</details>

[Compare before and after](https://aicyberteam.github.io/Ringmo-World/#insertion) &nbsp;&nbsp; [Run optical Object Insertion](docs/quickstart.md#object-insertion)

<a id="sar-conditions"></a>

<a id="sar-angle--polarization"></a>

### SAR Viewing Angle

[ASC-GS](docs/citations.md#asc-gs) reconstructs the Quest Kodiak’s 3D scattering field from multi-angle SAR measurements. The measured and rendered views are shown at 35°.

<p align="center"><a href="https://aicyberteam.github.io/Ringmo-World/#sar-reconstruction"><img src="static/images/sar-reconstruction/kodiak/azimuth-comparison-en.gif" width="800" alt="Quest Kodiak at 35° azimuth: measured and rendered SAR images, aircraft geometry, and a rotating view of the 3D scattering field"></a></p>

### SAR Polarization

The model reconstructs the quad-pol coherency matrix from compact-pol input simulated from measurements.

<table width="800" align="center">
    <tr><th width="187"></th><th align="center" width="155">HH</th><th align="center" width="155">HV</th><th align="center" width="155">VH</th><th align="center" width="155">VV</th></tr>
    <tr><th align="center" width="187">Measured reference</th><td align="center" width="155"><img src="static/images/cases/sar-conditions/jac-junling-hh-measured.png" width="128" height="128" alt="JAC Junling, HH, Measured"></td><td align="center" width="155"><img src="static/images/cases/sar-conditions/jac-junling-hv-measured.png" width="128" height="128" alt="JAC Junling, HV, Measured"></td><td align="center" width="155"><img src="static/images/cases/sar-conditions/jac-junling-vh-measured.png" width="128" height="128" alt="JAC Junling, VH, Measured"></td><td align="center" width="155"><img src="static/images/cases/sar-conditions/jac-junling-vv-measured.png" width="128" height="128" alt="JAC Junling, VV, Measured"></td></tr>
    <tr><th align="center" width="187">Reconstruction</th><td align="center" width="155"><img src="static/images/cases/sar-conditions/jac-junling-hh-generated.png" width="128" height="128" alt="JAC Junling, HH, Generated"></td><td align="center" width="155"><img src="static/images/cases/sar-conditions/jac-junling-hv-generated.png" width="128" height="128" alt="JAC Junling, HV, Generated"></td><td align="center" width="155"><img src="static/images/cases/sar-conditions/jac-junling-vh-generated.png" width="128" height="128" alt="JAC Junling, VH, Generated"></td><td align="center" width="155"><img src="static/images/cases/sar-conditions/jac-junling-vv-generated.png" width="128" height="128" alt="JAC Junling, VV, Generated"></td></tr>
</table>


[SAR Viewing Angle](https://aicyberteam.github.io/Ringmo-World/#sar-reconstruction) &nbsp;&nbsp; [SAR Polarization](https://aicyberteam.github.io/Ringmo-World/#sar-polarization) &nbsp;&nbsp; [SPhy-DiT and the FAIR-SAR-2M dataset](docs/fair-sar-2m.md)

### On-demand imagery production

The platform uses a single observation to generate batches of images for different scenes and imaging conditions.

Estimated capacity on a single server with eight A100 GPUs: **about 1.2 million images in two weeks**. [Explore on-demand production](https://aicyberteam.github.io/Ringmo-World/#data-production)

## Downstream Applications

| Application | Result | Evaluation |
| --- | --- | --- |
| [Few-shot detection in optical imagery](https://proceedings.mlr.press/v306/hou26a.html) | Mean mAP50 rose by **27.8%** relative to training on measured images alone | MAR20-11-FewShot (4 detectors) |
| [Few-shot SAR object detection](https://arxiv.org/html/2612.09873v1#S6.F11) | Mean mAP@50 rose from 0.3035 to 0.4306, a **41.9%** gain over training on measured images alone | FAIR-SAR-2M (6 detectors, 1 measured sample per 20 generated samples) |
| [Few-shot SAR classification](docs/results.md#sar-target-classification) | Adding generated training images improved mean accuracy by **38.4%** | FAIR-SAR-2M (72 settings) |
| [Crop classification](https://aicyberteam.github.io/Ringmo-World/#segmentation) | mIoU was **14.9% higher** than the best baseline | m-CashewPlant |
| [3D building reconstruction](https://arxiv.org/html/2611.32863v1#S3.T1) | CityRecast FID-CLIP: **23.33 (DFC2019), 27.91 (IARPA)** | Low-elevation rendering |

<table align="center">
<tr><th width="407">Few-shot detection in optical imagery</th><th width="407">Few-shot detection in SAR imagery</th></tr>
<tr><td width="407"><a href="static/images/cases/downstream/pda-fig5.webp"><img src="static/images/cases/downstream/pda-fig5.webp" width="380" alt="Detection mAP50 by measured-to-generated sample ratio on MAR20-11-FewShot (four detectors)"></a></td><td width="407"><a href="static/images/cases/downstream/detection-sar-en.png"><img src="static/images/cases/downstream/detection-sar-en.png" width="380" alt="Detection mAP@50 by measured-to-generated sample ratio on FAIR-SAR-2M (six detectors)"></a></td></tr>
<tr><th colspan="2">Few-shot SAR classification</th></tr>
<tr><td colspan="2" align="center"><a href="static/images/cases/downstream/fair-sar-fig10.webp"><img src="static/images/cases/downstream/fair-sar-fig10-mr.webp" width="570" alt="FAIR-SAR-MR classification under angular interpolation and extrapolation. Open the full Figure 10 for all three subsets."></a></td></tr>
</table>

<table align="center">
<tr><th width="247">Input</th><th width="247">Prediction</th><th width="247">Ground truth</th></tr>
<tr><td width="247"><img src="static/images/cases/downstream/cashew-input.webp" width="220" alt="Input"></td><td width="247"><img src="static/images/cases/downstream/cashew-prediction.webp" width="220" alt="Prediction"></td><td width="247"><img src="static/images/cases/downstream/cashew-reference.webp" width="220" alt="Ground truth"></td></tr>
</table>

<table align="center">
<tr><th width="230">Matched view</th><th width="303">Baseline</th><th width="303">CityRecast</th></tr>
<tr><th width="230"><a href="https://aicyberteam.github.io/Ringmo-World/#facade-reveal">Building façade</a></th><td width="303"><img src="static/images/skyfall-gs-facade.webp" width="320" alt="Building façade (baseline)"></td><td width="303"><img src="static/images/cityrecast-facade.webp" width="320" alt="Building façade (CityRecast)"></td></tr>
<tr><th width="230"><a href="https://aicyberteam.github.io/Ringmo-World/#district-reveal">IARPA 002 residential district</a></th><td width="303"><img src="static/images/cases/downstream/iarpa-002-skyfall-gs.jpg" width="320" alt="IARPA 002 residential district (baseline)"></td><td width="303"><img src="static/images/cases/downstream/iarpa-002-cityrecast.jpg" width="320" alt="IARPA 002 residential district (CityRecast)"></td></tr>
</table>

[Downstream applications](https://aicyberteam.github.io/Ringmo-World/#applications) &nbsp;&nbsp; [Hefei 3D reconstruction](https://aicyberteam.github.io/Ringmo-World/#hefei)

## Quick Start

```bash
git clone https://github.com/AICyberTeam/Ringmo-World.git
cd Ringmo-World
```

Follow the [Quick Start guide](docs/quickstart.md) to set up the environment and run inference. [Models and data](docs/models.md) describes the input formats and where to place local checkpoints. The repository does not include trained model weights. See [Code and model access](docs/release-status.md) for available resources.

See [LICENSE](LICENSE) for component licenses and third-party notices.

---

<a id="papers-and-citation"></a>

## Papers and Citations

- [RingMo-World: A World Modeling Framework for Dynamic Remote Sensing Perception, Understanding, Prediction, and Generation](https://ieeexplore.ieee.org/document/11841882). *IEEE Transactions on Geoscience and Remote Sensing*, Early Access, 2026. DOI: [10.1109/TGRS.2026.3762890](https://doi.org/10.1109/TGRS.2026.3762890).
- [TerraWorld: A Conditional Generative Foundation Model for Sparse-to-Continuous Earth Observation](https://arxiv.org/abs/2612.20684). *IEEE Geoscience and Remote Sensing Magazine*, accepted, 2026. [BibTeX](docs/citations.md#terraworld)
- [Plan, Decouple, Assimilate: Physics-Aware Object Insertion in Remote Sensing Imagery](https://proceedings.mlr.press/v306/hou26a.html). Proceedings of the 43rd International Conference on Machine Learning (ICML 2026), PMLR 306, pp. 44067–44086. [Extended version](https://arxiv.org/abs/2609.18329)
- [RingMo-Embedding: Structured Spatiotemporal Representation Learning for Earth Observation](https://arxiv.org/abs/2612.25836). arXiv:2612.25836 (2026), preprint.

**Related research and datasets**

- [ASC-GS: Physics-Informed Gaussian Splatting for 3D Radar Backscattering Field Reconstruction from Multi-Aspect SAR](docs/citations.md#asc-gs). AAAI Conference on Artificial Intelligence (AAAI 2026). [FAIR-SAR-2M full-aspect SAR target dataset](https://huggingface.co/datasets/SolrenLenira/FAIR_SAR_2M) ([dataset description](https://arxiv.org/abs/2612.09873)).
- [CityRecast: Suppressing Persistent Artifacts in Generative Satellite 3D Reconstruction](https://arxiv.org/abs/2611.32863). arXiv:2611.32863 (2026), preprint.

[BibTeX](docs/citations.md)

[Licenses and attribution](docs/licenses.md)
