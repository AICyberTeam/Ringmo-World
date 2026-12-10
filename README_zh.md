# 时空世界模型RingMo-World

**虚实共生，开启遥感数据生产新模式**

中国科学院空天信息创新研究院<br>
目标认知与应用技术国家级重点实验室

[项目主页](https://aicyberteam.github.io/Ringmo-World/?lang=zh) &nbsp;&nbsp; [总览视频](https://aicyberteam.github.io/Ringmo-World/?lang=zh#overview) &nbsp;&nbsp; [整体框架](#整体框架) &nbsp;&nbsp; [快速开始](docs/quickstart.md) &nbsp;&nbsp; [English](README.md)

RingMo-World时空世界模型，面向多模态遥感数据按需生成高质量样本，实现对地观测从稀疏向连续的能力提升。

<p align="center"><a href="https://aicyberteam.github.io/Ringmo-World/?lang=zh#overview"><img src="static/images/overview-earth.jpg" width="800" alt="地球画面：点击播放 RingMo-World 总览视频"></a></p>

## 整体框架

RingMo-World 以稀疏遥感观测、生成需求和统一地表时空表征为三项并行输入，按需生成影像。

```mermaid
flowchart TD
    observations["稀疏遥感观测"] --> model["RingMo-World"]
    requirements["生成需求"] --> model
    representation["统一地表时空表征"] --> model
    model --> spatial["空间补全"]
    model --> temporal["时序建模"]
    model --> sensor["传感器解耦生成"]
    model --> conditional["多条件生成"]
    spatial --> data["遥感数据按需生成"]
    temporal --> data
    sensor --> data
    conditional --> data
    data --> analysis["遥感解译"]
    data --> reconstruction["三维重建"]
```

| 能力分类 | 具体任务 |
| --- | --- |
| 空间补全 | [去云](https://aicyberteam.github.io/Ringmo-World/?lang=zh#completion-cloud)、[10 米重建](https://aicyberteam.github.io/Ringmo-World/?lang=zh#completion-10m)、[0.75 米重建](https://aicyberteam.github.io/Ringmo-World/?lang=zh#completion-submeter) |
| 时序建模 | [时序插帧](docs/quickstart.md#temporal-interpolation)、[未来预测](docs/quickstart.md#future-prediction)、[跨季节生成](docs/quickstart.md#cross-season-generation) |
| 传感器解耦生成 | [超分辨率](docs/quickstart.md#super-resolution)、[跨模态生成](docs/quickstart.md#cross-modal-generation) |
| 多条件生成 | [目标插入（光学、SAR）](#目标插入)、[SAR 角度](https://aicyberteam.github.io/Ringmo-World/?lang=zh#sar-azimuth)、[SAR 极化](https://aicyberteam.github.io/Ringmo-World/?lang=zh#sar-polarization) |

<a id="影像补全"></a>

## 空间补全

<table width="800" align="center">
    <tr><th align="center">云层示意</th><th align="center">补全结果</th><th align="center">实测影像</th></tr>
    <tr><td align="center" width="266"><img src="static/images/cases/spatial/12_0010627_0_rgb/cloud.png" width="240" alt="田径场的云层遮挡示意"></td><td align="center" width="266"><img src="static/images/cases/spatial/12_0010627_0_rgb/output.png" width="240" alt="原掩膜实验的补全结果"></td><td align="center" width="266"><img src="static/images/cases/spatial/12_0010627_0_rgb/truth.png" width="240" alt="田径场的实测影像"></td></tr>
</table>

[查看方法对比](https://aicyberteam.github.io/Ringmo-World/?lang=zh#spatial) &nbsp;&nbsp; [运行空间补全](docs/quickstart.md#spatial-completion)

<a id="影像重建与超分辨率"></a>

### 影像重建

模型将 Sentinel-2、Landsat 的历史光学影像和 Sentinel-1 的历史 SAR 观测编码为统一的 10 米地表时空表征。结合目标影像的可见像素，这份表征可用于重建 0.75 米和 10 米影像的缺失区域。

| 测试集遮挡区域 PSNR | 仅用 RGB | RGB + 历史表征 |
| --- | ---: | ---: |
| [吉林一号（0.75 米）](https://aicyberteam.github.io/Ringmo-World/?lang=zh#completion-submeter) | 15.86 dB | 22.37 dB |
| [PASTIS-R（10 米）](https://aicyberteam.github.io/Ringmo-World/?lang=zh#completion-10m) | 20.43 dB | 27.90 dB |

## 时序建模

根据稀疏观测生成连续的影像序列。

### 时序插帧

利用 t₁、t₅ 的观测生成中间三个时刻的影像。

<table width="800" align="center">
    <tr><th align="center">t₁<br>观测</th><th align="center">t₂<br>生成</th><th align="center">t₃<br>生成</th><th align="center">t₄<br>生成</th><th align="center">t₅<br>观测</th></tr>
    <tr><th colspan="5" align="center">短期视频插帧</th></tr>
    <tr><td align="center"><img src="assets/interpolation-t1.png" width="130" alt="短期视频插帧, t1, 观测"></td><td align="center"><img src="assets/interpolation-t2.png" width="130" alt="短期视频插帧, t2, 生成"></td><td align="center"><img src="assets/interpolation-t3.png" width="130" alt="短期视频插帧, t3, 生成"></td><td align="center"><img src="assets/interpolation-t4.png" width="130" alt="短期视频插帧, t4, 生成"></td><td align="center"><img src="assets/interpolation-t5.png" width="130" alt="短期视频插帧, t5, 观测"></td></tr>
    <tr><th colspan="5" align="center">长期城市扩张</th></tr>
    <tr><td align="center"><img src="assets/urban-expansion-t1.png" width="130" alt="长期城市扩张, t1, 观测"></td><td align="center"><img src="assets/urban-expansion-t2.png" width="130" alt="长期城市扩张, t2, 生成"></td><td align="center"><img src="assets/urban-expansion-t3.png" width="130" alt="长期城市扩张, t3, 生成"></td><td align="center"><img src="assets/urban-expansion-t4.png" width="130" alt="长期城市扩张, t4, 生成"></td><td align="center"><img src="assets/urban-expansion-t5.png" width="130" alt="长期城市扩张, t5, 观测"></td></tr>
</table>

[查看时序插帧](https://aicyberteam.github.io/Ringmo-World/?lang=zh#temporal-completion) &nbsp;&nbsp; [运行时序插帧](docs/quickstart.md#temporal-interpolation)

### 未来预测

以 t₀–t₃ 四帧观测为输入预测 t₄–t₇；实测影像与各模型结果均按未来时刻从上向下排列。

<table width="800" align="center">
    <tr><th align="center">输入影像</th><th align="center">实测影像</th><th align="center">ConvLSTM</th><th align="center">PhyDNet</th><th align="center">MIM</th><th align="center">SimVP</th><th align="center">RingMo-World</th></tr>
    <tr><td align="center"><a href="assets/prediction/input-t0.png"><img src="assets/prediction/input-t0.png" width="88" alt="输入影像，t0"></a><br>t₀</td><td align="center"><a href="assets/prediction/ground-truth-t4.png"><img src="assets/prediction/ground-truth-t4.png" width="88" alt="实测影像，t4"></a><br>t₄</td><td align="center"><a href="assets/prediction/convlstm-t4.png"><img src="assets/prediction/convlstm-t4.png" width="88" alt="ConvLSTM，t4"></a><br>t₄</td><td align="center"><a href="assets/prediction/phydnet-t4.png"><img src="assets/prediction/phydnet-t4.png" width="88" alt="PhyDNet，t4"></a><br>t₄</td><td align="center"><a href="assets/prediction/mim-t4.png"><img src="assets/prediction/mim-t4.png" width="88" alt="MIM，t4"></a><br>t₄</td><td align="center"><a href="assets/prediction/simvp-t4.png"><img src="assets/prediction/simvp-t4.png" width="88" alt="SimVP，t4"></a><br>t₄</td><td align="center"><a href="assets/prediction/ringmo-world-t4.png"><img src="assets/prediction/ringmo-world-t4.png" width="88" alt="RingMo-World，t4"></a><br>t₄</td></tr>
    <tr><td align="center"><a href="assets/prediction/input-t1.png"><img src="assets/prediction/input-t1.png" width="88" alt="输入影像，t1"></a><br>t₁</td><td align="center"><a href="assets/prediction/ground-truth-t5.png"><img src="assets/prediction/ground-truth-t5.png" width="88" alt="实测影像，t5"></a><br>t₅</td><td align="center"><a href="assets/prediction/convlstm-t5.png"><img src="assets/prediction/convlstm-t5.png" width="88" alt="ConvLSTM，t5"></a><br>t₅</td><td align="center"><a href="assets/prediction/phydnet-t5.png"><img src="assets/prediction/phydnet-t5.png" width="88" alt="PhyDNet，t5"></a><br>t₅</td><td align="center"><a href="assets/prediction/mim-t5.png"><img src="assets/prediction/mim-t5.png" width="88" alt="MIM，t5"></a><br>t₅</td><td align="center"><a href="assets/prediction/simvp-t5.png"><img src="assets/prediction/simvp-t5.png" width="88" alt="SimVP，t5"></a><br>t₅</td><td align="center"><a href="assets/prediction/ringmo-world-t5.png"><img src="assets/prediction/ringmo-world-t5.png" width="88" alt="RingMo-World，t5"></a><br>t₅</td></tr>
    <tr><td align="center"><a href="assets/prediction/input-t2.png"><img src="assets/prediction/input-t2.png" width="88" alt="输入影像，t2"></a><br>t₂</td><td align="center"><a href="assets/prediction/ground-truth-t6.png"><img src="assets/prediction/ground-truth-t6.png" width="88" alt="实测影像，t6"></a><br>t₆</td><td align="center"><a href="assets/prediction/convlstm-t6.png"><img src="assets/prediction/convlstm-t6.png" width="88" alt="ConvLSTM，t6"></a><br>t₆</td><td align="center"><a href="assets/prediction/phydnet-t6.png"><img src="assets/prediction/phydnet-t6.png" width="88" alt="PhyDNet，t6"></a><br>t₆</td><td align="center"><a href="assets/prediction/mim-t6.png"><img src="assets/prediction/mim-t6.png" width="88" alt="MIM，t6"></a><br>t₆</td><td align="center"><a href="assets/prediction/simvp-t6.png"><img src="assets/prediction/simvp-t6.png" width="88" alt="SimVP，t6"></a><br>t₆</td><td align="center"><a href="assets/prediction/ringmo-world-t6.png"><img src="assets/prediction/ringmo-world-t6.png" width="88" alt="RingMo-World，t6"></a><br>t₆</td></tr>
    <tr><td align="center"><a href="assets/prediction/input-t3.png"><img src="assets/prediction/input-t3.png" width="88" alt="输入影像，t3"></a><br>t₃</td><td align="center"><a href="assets/prediction/ground-truth-t7.png"><img src="assets/prediction/ground-truth-t7.png" width="88" alt="实测影像，t7"></a><br>t₇</td><td align="center"><a href="assets/prediction/convlstm-t7.png"><img src="assets/prediction/convlstm-t7.png" width="88" alt="ConvLSTM，t7"></a><br>t₇</td><td align="center"><a href="assets/prediction/phydnet-t7.png"><img src="assets/prediction/phydnet-t7.png" width="88" alt="PhyDNet，t7"></a><br>t₇</td><td align="center"><a href="assets/prediction/mim-t7.png"><img src="assets/prediction/mim-t7.png" width="88" alt="MIM，t7"></a><br>t₇</td><td align="center"><a href="assets/prediction/simvp-t7.png"><img src="assets/prediction/simvp-t7.png" width="88" alt="SimVP，t7"></a><br>t₇</td><td align="center"><a href="assets/prediction/ringmo-world-t7.png"><img src="assets/prediction/ringmo-world-t7.png" width="88" alt="RingMo-World，t7"></a><br>t₇</td></tr>
</table>

[查看方法对比](https://aicyberteam.github.io/Ringmo-World/?lang=zh#temporal-prediction) &nbsp;&nbsp; [运行未来预测](docs/quickstart.md#future-prediction)

### 跨季节生成

从同一地点的观测影像生成目标季节的地表外观，以下展示夏季植被与冬季积雪。

<table width="800" align="center">
    <tr><th align="center">输入影像<br>冬季</th><th align="center">生成结果<br>夏季</th><th align="center">参考影像<br>夏季</th></tr>
    <tr><td align="center" width="266"><img src="static/images/cases/seasonal/SEQ4120059202/input.png" width="240" alt="冬季输入观测"></td><td align="center" width="266"><img src="static/images/cases/seasonal/SEQ4120059202/output.png" width="240" alt="生成的夏季影像"></td><td align="center" width="266"><img src="static/images/cases/seasonal/SEQ4120059202/truth.png" width="240" alt="夏季实测影像"></td></tr>
</table>

<table width="800" align="center">
    <tr><th align="center">输入影像<br>春季</th><th align="center">生成结果<br>冬季</th><th align="center">参考影像<br>冬季</th></tr>
    <tr><td align="center"><img src="static/images/cases/seasonal/SEQ26144_t0/input.png" width="240" alt="春季输入影像"></td><td align="center"><img src="static/images/cases/seasonal/SEQ26144_t0/output.png" width="240" alt="生成的冬季积雪"></td><td align="center"><img src="static/images/cases/seasonal/SEQ26144_t0/truth.png" width="240" alt="冬季参考影像"></td></tr>
</table>

[查看跨季节案例](https://aicyberteam.github.io/Ringmo-World/?lang=zh#seasonal) &nbsp;&nbsp; [运行跨季节生成](docs/quickstart.md#cross-season-generation)

<a id="跨传感器影像生成"></a>
<a id="传感器无关影像生成"></a>

<a id="传感器无关生成"></a>

## 传感器解耦生成

### 超分辨率

<table width="800" align="center">
    <tr><th align="center">输入影像</th><th align="center">生成结果</th><th align="center">实测影像</th></tr>
    <tr><td colspan="3" align="center">×2（256 × 256 → 512 × 512）</td></tr>
    <tr><td align="center" width="266"><img src="static/images/cases/superresolution/008031/input-x2.png" width="240" alt="×2 低分辨率输入"></td><td align="center" width="266"><img src="static/images/cases/superresolution/008031/output-x2.png" width="240" alt="×2 超分辨率结果"></td><td align="center" width="266"><img src="static/images/cases/superresolution/008031/truth.png" width="240" alt="高分辨率实测影像"></td></tr>
    <tr><td colspan="3" align="center">×4（128 × 128 → 512 × 512）</td></tr>
    <tr><td align="center" width="266"><img src="static/images/cases/superresolution/008031/input-x4.png" width="128" alt="×4 低分辨率输入"></td><td align="center" width="266"><img src="static/images/cases/superresolution/008031/output-x4.png" width="240" alt="×4 超分辨率结果"></td><td align="center" width="266"><img src="static/images/cases/superresolution/008031/truth.png" width="240" alt="高分辨率实测影像"></td></tr>
</table>

[查看超分辨率案例](https://aicyberteam.github.io/Ringmo-World/?lang=zh#superresolution) &nbsp;&nbsp; [运行超分辨率](docs/quickstart.md#super-resolution)

### 跨模态生成

以一种模态的观测为参照，可按需生成同一地区在目标模态下的影像。

<table width="800" align="center">
    <tr><th align="center">输入影像</th><th align="center">生成结果</th><th align="center">实测影像</th></tr>
    <tr><th colspan="3" align="center">游艇码头，SAR → 光学</th></tr>
    <tr><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-marina-input.png" width="240" alt="游艇码头，输入影像"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-marina-generated.png" width="240" alt="游艇码头，生成影像"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-marina-truth.png" width="240" alt="游艇码头，实测影像"></td></tr>
    <tr><th colspan="3" align="center">河谷，近红外 → 光学</th></tr>
    <tr><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-river-input.png" width="240" alt="河谷，输入影像"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-river-generated.png" width="240" alt="河谷，生成影像"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-river-truth.png" width="240" alt="河谷，实测影像"></td></tr>
</table>

<details>
<summary>更多案例与完整对比图</summary>

<table width="800" align="center">
    <tr><th align="center">输入影像</th><th align="center">生成结果</th><th align="center">实测影像</th></tr>
    <tr><th colspan="3" align="center">村镇道路，SAR → 光学</th></tr>
    <tr><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-village-input.png" width="240" alt="村镇道路，输入影像"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-village-generated.png" width="240" alt="村镇道路，生成影像"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-village-truth.png" width="240" alt="村镇道路，实测影像"></td></tr>
    <tr><th colspan="3" align="center">农田，近红外 → 光学</th></tr>
    <tr><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-farmland-input.png" width="240" alt="农田，输入影像"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-farmland-generated.png" width="240" alt="农田，生成影像"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-farmland-truth.png" width="240" alt="农田，实测影像"></td></tr>
</table>

[SAR 完整对比图](modules/terraworld/docs/figures/sar-to-optical.png) &nbsp;&nbsp; [近红外完整对比图](modules/terraworld/docs/figures/nir-to-optical.png)

</details>

[查看方法对比](https://aicyberteam.github.io/Ringmo-World/?lang=zh#crossmodal) &nbsp;&nbsp; [运行跨模态生成](docs/quickstart.md#cross-modal-generation)

## 多条件生成

从参考影像出发，按任务指定目标、场景和观测条件，批量生成所需的遥感样本。 SAR 生成还支持观测角度与极化方式。

按产能估算，**单台 8 卡 A100 服务器约两周可生成 120 万张遥感影像**。

### 目标插入

指定参考目标的位置与姿态，将其插入场景，在保留目标结构的同时使其外观与周围环境相适应。

#### 光学目标插入

<table width="800" align="center">
    <tr><th align="center">插入前</th><th align="center">插入后</th></tr>
    <tr><th colspan="2" align="center">案例 1</th></tr>
    <tr><td align="center"><img src="static/images/cases/object-insertion-optical/park-diamond-before.webp" width="360" alt="案例 1，插入前"></td><td align="center"><img src="static/images/cases/object-insertion-optical/park-diamond-after.webp" width="360" alt="案例 1，插入后"></td></tr>
</table>

<details>
<summary>更多光学目标插入案例（2–4）</summary>

<table width="800" align="center">
    <tr><th align="center">插入前</th><th align="center">插入后</th></tr>
    <tr><th colspan="2" align="center">案例 2</th></tr>
    <tr><td align="center"><img src="static/images/cases/object-insertion-optical/terminal-before.webp" width="360" alt="案例 2，插入前"></td><td align="center"><img src="static/images/cases/object-insertion-optical/terminal-after.webp" width="360" alt="案例 2，插入后"></td></tr>
    <tr><th colspan="2" align="center">案例 3</th></tr>
    <tr><td align="center"><img src="static/images/cases/object-insertion-optical/apron-before.webp" width="360" alt="案例 3，插入前"></td><td align="center"><img src="static/images/cases/object-insertion-optical/apron-after.webp" width="360" alt="案例 3，插入后"></td></tr>
    <tr><th colspan="2" align="center">案例 4</th></tr>
    <tr><td align="center"><img src="static/images/cases/object-insertion-optical/second-diamond-before.webp" width="360" alt="案例 4，插入前"></td><td align="center"><img src="static/images/cases/object-insertion-optical/second-diamond-after.webp" width="360" alt="案例 4，插入后"></td></tr>
</table>

</details>

<a id="sar-ship-insertion"></a>

#### SAR 舰船插入

<table width="800" align="center">
    <tr><th align="center">插入前</th><th align="center">插入后</th></tr>
    <tr><th colspan="2" align="center">案例 1</th></tr>
    <tr><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-01-before.png"><img src="static/images/cases/object-insertion-sar/sar-ship-01-before.png" width="360" alt="SAR 舰船插入案例 1，插入前"></a></td><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-01-after.png"><img src="static/images/cases/object-insertion-sar/sar-ship-01-after.png" width="360" alt="SAR 舰船插入案例 1，插入后"></a></td></tr>
</table>

<details>
<summary>更多 SAR 目标插入案例（2–4）</summary>

<table width="800" align="center">
    <tr><th align="center">插入前</th><th align="center">插入后</th></tr>
    <tr><th colspan="2" align="center">案例 2</th></tr>
    <tr><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-02-before.png"><img src="static/images/cases/object-insertion-sar/sar-ship-02-before.png" width="360" alt="SAR 舰船插入案例 2，插入前"></a></td><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-02-after.png"><img src="static/images/cases/object-insertion-sar/sar-ship-02-after.png" width="360" alt="SAR 舰船插入案例 2，插入后"></a></td></tr>
    <tr><th colspan="2" align="center">案例 3</th></tr>
    <tr><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-03-before.png"><img src="static/images/cases/object-insertion-sar/sar-ship-03-before.png" width="360" alt="SAR 舰船插入案例 3，插入前"></a></td><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-03-after.png"><img src="static/images/cases/object-insertion-sar/sar-ship-03-after.png" width="360" alt="SAR 舰船插入案例 3，插入后"></a></td></tr>
    <tr><th colspan="2" align="center">案例 4</th></tr>
    <tr><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-04-before.png"><img src="static/images/cases/object-insertion-sar/sar-ship-04-before.png" width="360" alt="SAR 舰船插入案例 4，插入前"></a></td><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-04-after.png"><img src="static/images/cases/object-insertion-sar/sar-ship-04-after.png" width="360" alt="SAR 舰船插入案例 4，插入后"></a></td></tr>
</table>

</details>

[拖动查看插入前后](https://aicyberteam.github.io/Ringmo-World/?lang=zh#insertion) &nbsp;&nbsp; [运行光学目标插入](docs/quickstart.md#object-insertion)

<a id="sar-conditions"></a>

<a id="sar-角度与极化"></a>

### SAR 角度

SPhy-DiT 根据目标类别和角度生成 SAR 影像，用于构建 [FAIR-SAR-2M](docs/fair-sar-2m.md)。

**方位角**

<table width="800" align="center">
    <tr><th></th><th align="center">T504N<br>150°</th><th align="center">T504N<br>155°</th><th align="center">DZX<br>300°</th><th align="center">DZX<br>305°</th></tr>
    <tr><th align="center">实测</th><td align="center"><img src="static/images/cases/sar-conditions/t504n-150-measured.png" width="128" height="128" alt="T504N, 150°, 实测"></td><td align="center"><img src="static/images/cases/sar-conditions/t504n-155-measured.png" width="128" height="128" alt="T504N, 155°, 实测"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-300-measured.png" width="128" height="128" alt="DZX, 300°, 实测"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-305-measured.png" width="128" height="128" alt="DZX, 305°, 实测"></td></tr>
    <tr><th align="center">生成</th><td align="center"><img src="static/images/cases/sar-conditions/t504n-150-generated.png" width="128" height="128" alt="T504N, 150°, 生成"></td><td align="center"><img src="static/images/cases/sar-conditions/t504n-155-generated.png" width="128" height="128" alt="T504N, 155°, 生成"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-300-generated.png" width="128" height="128" alt="DZX, 300°, 生成"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-305-generated.png" width="128" height="128" alt="DZX, 305°, 生成"></td></tr>
</table>

### SAR 极化

FAIR-SAR-MR/LR 提供极化条件。

<table width="800" align="center">
    <tr><th></th><th align="center">HH</th><th align="center">HV</th><th align="center">VH</th><th align="center">VV</th></tr>
    <tr><th align="center">实测</th><td align="center"><img src="static/images/cases/sar-conditions/jac-junling-hh-measured.png" width="128" height="128" alt="JAC Junling, HH, 实测"></td><td align="center"><img src="static/images/cases/sar-conditions/jac-junling-hv-measured.png" width="128" height="128" alt="JAC Junling, HV, 实测"></td><td align="center"><img src="static/images/cases/sar-conditions/jac-junling-vh-measured.png" width="128" height="128" alt="JAC Junling, VH, 实测"></td><td align="center"><img src="static/images/cases/sar-conditions/jac-junling-vv-measured.png" width="128" height="128" alt="JAC Junling, VV, 实测"></td></tr>
    <tr><th align="center">生成</th><td align="center"><img src="static/images/cases/sar-conditions/jac-junling-hh-generated.png" width="128" height="128" alt="JAC Junling, HH, 生成"></td><td align="center"><img src="static/images/cases/sar-conditions/jac-junling-hv-generated.png" width="128" height="128" alt="JAC Junling, HV, 生成"></td><td align="center"><img src="static/images/cases/sar-conditions/jac-junling-vh-generated.png" width="128" height="128" alt="JAC Junling, VH, 生成"></td><td align="center"><img src="static/images/cases/sar-conditions/jac-junling-vv-generated.png" width="128" height="128" alt="JAC Junling, VV, 生成"></td></tr>
</table>


[SAR 角度](https://aicyberteam.github.io/Ringmo-World/?lang=zh#sar-azimuth) &nbsp;&nbsp; [SAR 极化](https://aicyberteam.github.io/Ringmo-World/?lang=zh#sar-polarization) &nbsp;&nbsp; [方法与数据](docs/fair-sar-2m.md)

## 下游应用

| 应用 | 结果 | 评估范围 |
| --- | --- | --- |
| [小样本目标检测](https://proceedings.mlr.press/v306/hou26a.html) | 平均 mAP50 提升 **27.8%** | MAR20-11-FewShot（4 类检测器） |
| [小样本 SAR 分类](docs/results.md#sar-target-classification) | 平均准确率提升 **38.4%** | FAIR-SAR-2M（72 组设置） |
| [农作物分割](https://aicyberteam.github.io/Ringmo-World/?lang=zh#segmentation) | mIoU 相较最优基线提升 **14.9%** | m-CashewPlant |
| [建筑三维重建](https://arxiv.org/html/2611.32863v1#S3.T1) | CityRecast 的 FID-CLIP 为 **23.33（DFC2019）、27.91（IARPA）** | 低视角渲染 |

<table align="center">
<tr><th>小样本目标检测</th><th>小样本 SAR 分类</th></tr>
<tr><td><a href="static/images/cases/downstream/pda-fig5.webp"><img src="static/images/cases/downstream/pda-fig5.webp" width="380" alt="不同实测与生成样本配比下的检测 mAP50（图 5）"></a></td><td><a href="static/images/cases/downstream/fair-sar-fig10.webp"><img src="static/images/cases/downstream/fair-sar-fig10-mr.webp" width="380" alt="加入生成训练样本前后的 FAIR-SAR-MR 分类结果（图 10）"></a></td></tr>
</table>

<table align="center">
<tr><th>输入影像</th><th>分割结果</th><th>真实标注</th></tr>
<tr><td><img src="static/images/cases/downstream/cashew-input.webp" width="220" alt="输入影像"></td><td><img src="static/images/cases/downstream/cashew-prediction.webp" width="220" alt="分割结果"></td><td><img src="static/images/cases/downstream/cashew-reference.webp" width="220" alt="真实标注"></td></tr>
</table>

<table align="center">
<tr><th>同视角重建</th><th>对比方法</th><th>CityRecast</th></tr>
<tr><th><a href="https://aicyberteam.github.io/Ringmo-World/?lang=zh#facade-reveal">建筑立面</a></th><td><img src="static/images/skyfall-gs-facade.webp" width="320" alt="建筑立面（对比方法）"></td><td><img src="static/images/cityrecast-facade.webp" width="320" alt="建筑立面（CityRecast）"></td></tr>
<tr><th><a href="https://aicyberteam.github.io/Ringmo-World/?lang=zh#district-reveal">IARPA 002 住宅街区</a></th><td><img src="static/images/cases/downstream/iarpa-002-skyfall-gs.jpg" width="320" alt="IARPA 002 住宅街区（对比方法）"></td><td><img src="static/images/cases/downstream/iarpa-002-cityrecast.jpg" width="320" alt="IARPA 002 住宅街区（CityRecast）"></td></tr>
</table>

[下游应用](https://aicyberteam.github.io/Ringmo-World/?lang=zh#applications) &nbsp;&nbsp; [合肥三维重建](https://aicyberteam.github.io/Ringmo-World/?lang=zh#hefei)

## 快速开始

```bash
git clone https://github.com/AICyberTeam/Ringmo-World.git
cd Ringmo-World
```

[快速开始指南](docs/quickstart.md)提供环境配置与推理命令，输入格式和本地权重路径见[模型与数据](docs/models.md)。项目训练权重不随仓库发布；各项资源见[代码与模型](docs/release-status.md)。

各组件及第三方材料遵循各自的许可与声明，详见 [LICENSE](LICENSE)。

---

## 论文与引用

- [RingMo-World: A World Modeling Framework for Dynamic Remote Sensing Perception, Understanding, Prediction, and Generation](docs/citations.md#ringmo-world). IEEE Transactions on Geoscience and Remote Sensing (accepted). Citation information will be updated after publication.
- [TerraWorld: A Conditional Generative Foundation Model for Sparse-to-Continuous Earth Observation](docs/citations.md#terraworld). IEEE Geoscience and Remote Sensing Magazine (accepted). Citation information will be updated after publication.
- [Plan, Decouple, Assimilate: Physics-Aware Object Insertion in Remote Sensing Imagery](https://proceedings.mlr.press/v306/hou26a.html). Proceedings of the 43rd International Conference on Machine Learning (ICML 2026), PMLR 306, pp. 44067–44086. [扩展版本](https://arxiv.org/abs/2609.18329)
- [ASC-GS: Physics-Informed Gaussian Splatting for 3D Radar Backscattering Field Reconstruction from Multi-Aspect SAR](docs/citations.md#asc-gs). AAAI Conference on Artificial Intelligence (AAAI 2026). [FAIR-SAR-2M 全方位 SAR 目标数据集](https://huggingface.co/datasets/SolrenLenira/FAIR_SAR_2M)（[数据说明](https://arxiv.org/abs/2612.09873)）
- [CityRecast: Suppressing Persistent Artifacts in Generative Satellite 3D Reconstruction](https://arxiv.org/abs/2611.32863). arXiv:2611.32863 (2026), preprint.
- [RingMo-Embedding: Structured Spatiotemporal Representation Learning for Earth Observation](docs/citations.md#ringmo-embedding). Research manuscript.

[BibTeX](docs/citations.md)

[许可范围与第三方声明](docs/licenses.md)
