# RingMo-World

**Bridging Real and Virtual Worlds for Remote Sensing Data Generation**

Aerospace Information Research Institute, Chinese Academy of Sciences

[Project page](https://aicyberteam.github.io/Ringmo-World/) &nbsp;&nbsp; [Overview video](https://aicyberteam.github.io/Ringmo-World/#overview) &nbsp;&nbsp; [Framework](#framework) &nbsp;&nbsp; [Quick Start](docs/quickstart.md) &nbsp;&nbsp; [简体中文](README_zh.md)

RingMo-World is a spatiotemporal world model that generates high-quality multimodal remote sensing samples on demand, filling gaps in sparse Earth observations to provide more continuous coverage.

<p align="center"><a href="https://aicyberteam.github.io/Ringmo-World/#overview"><img src="static/images/overview-earth.jpg" width="800" alt="Earth from space: watch the RingMo-World overview video"></a></p>

## Framework

RingMo-World takes sparse Earth observations, a shared spatiotemporal representation of the land surface, and generation requirements as parallel inputs.

```mermaid
flowchart TD
    observations["Sparse Earth observations"] --> model["RingMo-World"]
    representation["Shared spatiotemporal representation of the land surface"] --> model
    requirements["Generation requirements"] --> model
    model --> spatial["Spatial Completion"]
    model --> temporal["Temporal Modeling"]
    model --> sensor["Sensor-Decoupled Generation"]
    model --> conditional["Multi-condition Generation"]
    spatial --> data["Remote sensing data on demand"]
    temporal --> data
    sensor --> data
    conditional --> data
    data --> analysis["Remote sensing analysis"]
    data --> reconstruction["3D reconstruction"]
```

| Capability | Tasks |
| --- | --- |
| Spatial Completion | [Cloud Removal](https://aicyberteam.github.io/Ringmo-World/#completion-cloud), [10 m reconstruction](https://aicyberteam.github.io/Ringmo-World/#completion-10m), [0.75 m reconstruction](https://aicyberteam.github.io/Ringmo-World/#completion-submeter) |
| Temporal Modeling | [Temporal Interpolation](docs/quickstart.md#temporal-interpolation), [Future Prediction](docs/quickstart.md#future-prediction), [Cross-season Generation](docs/quickstart.md#cross-season-generation) |
| Sensor-Decoupled Generation | [Super-resolution](docs/quickstart.md#super-resolution), [Cross-modal Generation](docs/quickstart.md#cross-modal-generation) |
| Multi-condition Generation | [Object Insertion (Optical, SAR)](#object-insertion), [SAR Viewing Angle](https://aicyberteam.github.io/Ringmo-World/#sar-azimuth), [SAR Polarization](https://aicyberteam.github.io/Ringmo-World/#sar-polarization) |

<a id="image-completion"></a>

## Spatial Completion

<table width="800" align="center">
    <tr><th align="center">Cloud illustration</th><th align="center">Completion result</th><th align="center">Observed image</th></tr>
    <tr><td align="center" width="266"><img src="static/images/cases/spatial/12_0010627_0_rgb/cloud.png" width="240" alt="Cloud illustration over a running track"></td><td align="center" width="266"><img src="static/images/cases/spatial/12_0010627_0_rgb/output.png" width="240" alt="Result of the original mask-based completion"></td><td align="center" width="266"><img src="static/images/cases/spatial/12_0010627_0_rgb/truth.png" width="240" alt="Cloud-free running track reference"></td></tr>
</table>

[View comparisons](https://aicyberteam.github.io/Ringmo-World/#spatial) &nbsp;&nbsp; [Run Spatial Completion](docs/quickstart.md#spatial-completion)

<a id="image-reconstruction-and-super-resolution"></a>

### Image Reconstruction

Historical Sentinel-2 and Landsat optical imagery and Sentinel-1 SAR observations are encoded into a shared 10 m land-surface representation. Together with visible RGB pixels, this representation guides reconstruction of missing regions at 0.75 m and 10 m.

| Masked-region PSNR on the test set | RGB only | RGB + historical features |
| --- | ---: | ---: |
| [Jilin-1 (0.75 m)](https://aicyberteam.github.io/Ringmo-World/#completion-submeter) | 15.86 dB | 22.37 dB |
| [PASTIS-R (10 m)](https://aicyberteam.github.io/Ringmo-World/#completion-10m) | 20.43 dB | 27.90 dB |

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

The examples show summer vegetation and winter snow cover generated from observations of the same sites.

<table width="800" align="center">
    <tr><th align="center">Input<br>Winter</th><th align="center">Generated<br>Summer</th><th align="center">Reference image<br>Summer</th></tr>
    <tr><td align="center" width="266"><img src="static/images/cases/seasonal/SEQ4120059202/input.png" width="240" alt="Winter input observation"></td><td align="center" width="266"><img src="static/images/cases/seasonal/SEQ4120059202/output.png" width="240" alt="Generated summer image"></td><td align="center" width="266"><img src="static/images/cases/seasonal/SEQ4120059202/truth.png" width="240" alt="Observed summer image"></td></tr>
</table>

<table width="800" align="center">
    <tr><th align="center">Input<br>Spring</th><th align="center">Generated<br>Winter</th><th align="center">Reference image<br>Winter</th></tr>
    <tr><td align="center"><img src="static/images/cases/seasonal/SEQ26144_t0/input.png" width="240" alt="Spring input observation"></td><td align="center"><img src="static/images/cases/seasonal/SEQ26144_t0/output.png" width="240" alt="Generated winter snow cover"></td><td align="center"><img src="static/images/cases/seasonal/SEQ26144_t0/truth.png" width="240" alt="Winter reference"></td></tr>
</table>

[View seasonal examples](https://aicyberteam.github.io/Ringmo-World/#seasonal) &nbsp;&nbsp; [Run Cross-season Generation](docs/quickstart.md#cross-season-generation)

<a id="cross-sensor-image-generation"></a>
<a id="sensor-agnostic-image-generation"></a>

<a id="sensor-agnostic-generation"></a>

## Sensor-Decoupled Generation

### Super-resolution

<table width="800" align="center">
    <tr><th align="center">Input</th><th align="center">Generated</th><th align="center">Ground truth</th></tr>
    <tr><td colspan="3" align="center">×2 (256 × 256 → 512 × 512)</td></tr>
    <tr><td align="center" width="266"><img src="static/images/cases/superresolution/008031/input-x2.png" width="240" alt="×2 low-resolution input"></td><td align="center" width="266"><img src="static/images/cases/superresolution/008031/output-x2.png" width="240" alt="×2 super-resolution result"></td><td align="center" width="266"><img src="static/images/cases/superresolution/008031/truth.png" width="240" alt="High-resolution ground truth"></td></tr>
    <tr><td colspan="3" align="center">×4 (128 × 128 → 512 × 512)</td></tr>
    <tr><td align="center" width="266"><img src="static/images/cases/superresolution/008031/input-x4.png" width="128" alt="×4 low-resolution input"></td><td align="center" width="266"><img src="static/images/cases/superresolution/008031/output-x4.png" width="240" alt="×4 super-resolution result"></td><td align="center" width="266"><img src="static/images/cases/superresolution/008031/truth.png" width="240" alt="High-resolution ground truth"></td></tr>
</table>

[View super-resolution examples](https://aicyberteam.github.io/Ringmo-World/#superresolution) &nbsp;&nbsp; [Run Super-resolution](docs/quickstart.md#super-resolution)

### Cross-modal Generation

Generate optical imagery of the same area from SAR or near-infrared observations.

<table width="800" align="center">
    <tr><th align="center">Input</th><th align="center">Generated</th><th align="center">Ground truth</th></tr>
    <tr><th colspan="3" align="center">Marina: SAR → Optical</th></tr>
    <tr><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-marina-input.png" width="240" alt="Marina, input"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-marina-generated.png" width="240" alt="Marina, generated"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-marina-truth.png" width="240" alt="Marina, ground truth"></td></tr>
    <tr><th colspan="3" align="center">River valley: NIR → Optical</th></tr>
    <tr><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-river-input.png" width="240" alt="River valley, input"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-river-generated.png" width="240" alt="River valley, generated"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-river-truth.png" width="240" alt="River valley, ground truth"></td></tr>
</table>

<details>
<summary>More examples and full comparison figures</summary>

<table width="800" align="center">
    <tr><th align="center">Input</th><th align="center">Generated</th><th align="center">Ground truth</th></tr>
    <tr><th colspan="3" align="center">Village roads: SAR → Optical</th></tr>
    <tr><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-village-input.png" width="240" alt="Village roads, input"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-village-generated.png" width="240" alt="Village roads, generated"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-village-truth.png" width="240" alt="Village roads, ground truth"></td></tr>
    <tr><th colspan="3" align="center">Farmland: NIR → Optical</th></tr>
    <tr><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-farmland-input.png" width="240" alt="Farmland, input"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-farmland-generated.png" width="240" alt="Farmland, generated"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-farmland-truth.png" width="240" alt="Farmland, ground truth"></td></tr>
</table>

[Full SAR figure](modules/terraworld/docs/figures/sar-to-optical.png) &nbsp;&nbsp; [Full NIR figure](modules/terraworld/docs/figures/nir-to-optical.png)

</details>

[View comparisons](https://aicyberteam.github.io/Ringmo-World/#crossmodal) &nbsp;&nbsp; [Run Cross-modal Generation](docs/quickstart.md#cross-modal-generation)

## Multi-condition Generation

Starting from reference imagery, RingMo-World generates batches of samples for the objects, scenes and observation conditions a task requires. SAR generation also supports viewing angle and polarization.

One server with 8 A100 GPUs can generate **an estimated 1.2 million images in about two weeks**.

### Object Insertion

Control the placement and pose of a reference object. Its appearance adapts to the surrounding scene while preserving the object's structure.

#### Optical object insertion

<table width="800" align="center">
    <tr><th align="center">Before</th><th align="center">After</th></tr>
    <tr><th colspan="2" align="center">Case 1</th></tr>
    <tr><td align="center"><img src="static/images/cases/object-insertion-optical/park-diamond-before.webp" width="360" alt="Case 1, before insertion"></td><td align="center"><img src="static/images/cases/object-insertion-optical/park-diamond-after.webp" width="360" alt="Case 1, after insertion"></td></tr>
</table>

<details>
<summary>More optical Object Insertion cases (2–4)</summary>

<table width="800" align="center">
    <tr><th align="center">Before</th><th align="center">After</th></tr>
    <tr><th colspan="2" align="center">Case 2</th></tr>
    <tr><td align="center"><img src="static/images/cases/object-insertion-optical/terminal-before.webp" width="360" alt="Case 2, before insertion"></td><td align="center"><img src="static/images/cases/object-insertion-optical/terminal-after.webp" width="360" alt="Case 2, after insertion"></td></tr>
    <tr><th colspan="2" align="center">Case 3</th></tr>
    <tr><td align="center"><img src="static/images/cases/object-insertion-optical/apron-before.webp" width="360" alt="Case 3, before insertion"></td><td align="center"><img src="static/images/cases/object-insertion-optical/apron-after.webp" width="360" alt="Case 3, after insertion"></td></tr>
    <tr><th colspan="2" align="center">Case 4</th></tr>
    <tr><td align="center"><img src="static/images/cases/object-insertion-optical/second-diamond-before.webp" width="360" alt="Case 4, before insertion"></td><td align="center"><img src="static/images/cases/object-insertion-optical/second-diamond-after.webp" width="360" alt="Case 4, after insertion"></td></tr>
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

<a id="sar-conditions"></a>

<a id="sar-angle--polarization"></a>

### SAR Viewing Angle

SPhy-DiT generates SAR target images for [FAIR-SAR-2M](docs/fair-sar-2m.md) using category and angle conditions.

**Azimuth**

<table width="800" align="center">
    <tr><th></th><th align="center">T504N<br>150°</th><th align="center">T504N<br>155°</th><th align="center">DZX<br>300°</th><th align="center">DZX<br>305°</th></tr>
    <tr><th align="center">Measured</th><td align="center"><img src="static/images/cases/sar-conditions/t504n-150-measured.png" width="128" height="128" alt="T504N, 150°, Measured"></td><td align="center"><img src="static/images/cases/sar-conditions/t504n-155-measured.png" width="128" height="128" alt="T504N, 155°, Measured"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-300-measured.png" width="128" height="128" alt="DZX, 300°, Measured"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-305-measured.png" width="128" height="128" alt="DZX, 305°, Measured"></td></tr>
    <tr><th align="center">Generated</th><td align="center"><img src="static/images/cases/sar-conditions/t504n-150-generated.png" width="128" height="128" alt="T504N, 150°, Generated"></td><td align="center"><img src="static/images/cases/sar-conditions/t504n-155-generated.png" width="128" height="128" alt="T504N, 155°, Generated"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-300-generated.png" width="128" height="128" alt="DZX, 300°, Generated"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-305-generated.png" width="128" height="128" alt="DZX, 305°, Generated"></td></tr>
</table>

### SAR Polarization

FAIR-SAR-MR/LR provides polarization conditions.

<table width="800" align="center">
    <tr><th></th><th align="center">HH</th><th align="center">HV</th><th align="center">VH</th><th align="center">VV</th></tr>
    <tr><th align="center">Measured</th><td align="center"><img src="static/images/cases/sar-conditions/jac-junling-hh-measured.png" width="128" height="128" alt="JAC Junling, HH, Measured"></td><td align="center"><img src="static/images/cases/sar-conditions/jac-junling-hv-measured.png" width="128" height="128" alt="JAC Junling, HV, Measured"></td><td align="center"><img src="static/images/cases/sar-conditions/jac-junling-vh-measured.png" width="128" height="128" alt="JAC Junling, VH, Measured"></td><td align="center"><img src="static/images/cases/sar-conditions/jac-junling-vv-measured.png" width="128" height="128" alt="JAC Junling, VV, Measured"></td></tr>
    <tr><th align="center">Generated</th><td align="center"><img src="static/images/cases/sar-conditions/jac-junling-hh-generated.png" width="128" height="128" alt="JAC Junling, HH, Generated"></td><td align="center"><img src="static/images/cases/sar-conditions/jac-junling-hv-generated.png" width="128" height="128" alt="JAC Junling, HV, Generated"></td><td align="center"><img src="static/images/cases/sar-conditions/jac-junling-vh-generated.png" width="128" height="128" alt="JAC Junling, VH, Generated"></td><td align="center"><img src="static/images/cases/sar-conditions/jac-junling-vv-generated.png" width="128" height="128" alt="JAC Junling, VV, Generated"></td></tr>
</table>


[SAR Viewing Angle](https://aicyberteam.github.io/Ringmo-World/#sar-azimuth) &nbsp;&nbsp; [SAR Polarization](https://aicyberteam.github.io/Ringmo-World/#sar-polarization) &nbsp;&nbsp; [Method and dataset](docs/fair-sar-2m.md)

## Downstream Applications

| Application | Result | Evaluation |
| --- | --- | --- |
| [Few-shot object detection](https://proceedings.mlr.press/v306/hou26a.html) | PDA mean mAP50 gain of **17.07 percentage points** | MAR20-11-FewShot (4 detectors) |
| [Few-shot SAR classification](docs/results.md#sar-target-classification) | Mean ACC gain of **23.72 percentage points** | FAIR-SAR-2M (72 settings) |
| [Crop type segmentation](https://aicyberteam.github.io/Ringmo-World/#segmentation) | **8.3% relative mIoU gain** over the strongest reported baseline | m-SA-Crop-Type |
| [3D reconstruction](https://arxiv.org/html/2611.32863v1#S3.T1) | CityRecast FID-CLIP: **23.33 (DFC2019), 27.91 (IARPA)** | Low-elevation rendering |

<table align="center">
<tr><th>Few-shot detection</th><th>Few-shot SAR classification</th></tr>
<tr><td><a href="static/images/cases/downstream/pda-fig5.webp"><img src="static/images/cases/downstream/pda-fig5.webp" width="380" alt="Detection mAP50 by real-to-generated sample ratio (PDA Figure 5)"></a></td><td><a href="static/images/cases/downstream/fair-sar-fig10.webp"><img src="static/images/cases/downstream/fair-sar-fig10-mr.webp" width="380" alt="FAIR-SAR-MR classification with and without generated training samples (Figure 10)"></a></td></tr>
</table>

<table align="center">
<tr><th>Input (evaluation area in red)</th><th>Prediction</th><th>Ground truth</th></tr>
<tr><td><img src="static/images/cases/downstream/crop-type-input.webp" width="220" alt="Input (evaluation area in red)"></td><td><img src="static/images/cases/downstream/crop-type-prediction.webp" width="220" alt="Prediction"></td><td><img src="static/images/cases/downstream/crop-type-reference.webp" width="220" alt="Ground truth"></td></tr>
</table>

<table align="center">
<tr><th>Matched view</th><th>Baseline</th><th>CityRecast</th></tr>
<tr><th><a href="https://aicyberteam.github.io/Ringmo-World/#facade-reveal">Building façade</a></th><td><img src="static/images/skyfall-gs-facade.webp" width="320" alt="Building façade (baseline)"></td><td><img src="static/images/cityrecast-facade.webp" width="320" alt="Building façade (CityRecast)"></td></tr>
<tr><th><a href="https://aicyberteam.github.io/Ringmo-World/#district-reveal">IARPA 002 residential district</a></th><td><img src="static/images/cases/downstream/iarpa-002-skyfall-gs.jpg" width="320" alt="IARPA 002 residential district (baseline)"></td><td><img src="static/images/cases/downstream/iarpa-002-cityrecast.jpg" width="320" alt="IARPA 002 residential district (CityRecast)"></td></tr>
</table>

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

- [RingMo-World: A World Modeling Framework for Dynamic Remote Sensing Perception, Understanding, Prediction, and Generation](docs/citations.md#ringmo-world). IEEE Transactions on Geoscience and Remote Sensing (accepted). Citation information will be updated after publication.
- [TerraWorld: A Conditional Generative Foundation Model for Sparse-to-Continuous Earth Observation](docs/citations.md#terraworld). IEEE Geoscience and Remote Sensing Magazine (accepted). Citation information will be updated after publication.
- [Plan, Decouple, Assimilate: Physics-Aware Object Insertion in Remote Sensing Imagery](https://proceedings.mlr.press/v306/hou26a.html). Proceedings of the 43rd International Conference on Machine Learning (ICML 2026), PMLR 306, pp. 44067–44086. [Extended version](https://arxiv.org/abs/2609.18329)
- [CityRecast: Suppressing Persistent Artifacts in Generative Satellite 3D Reconstruction](https://arxiv.org/abs/2611.32863). arXiv:2611.32863 (2026), preprint.
- [RingMo-Embedding: Structured Spatiotemporal Representation Learning for Earth Observation](docs/citations.md#ringmo-embedding). Research manuscript.
- [FAIR-SAR-2M: A Measured-Generated Full-Aspect SAR Dataset for Automatic Target Recognition](docs/citations.md#fair-sar-2m). arXiv.

[BibTeX](docs/citations.md)

[Licenses and attribution](docs/licenses.md)
