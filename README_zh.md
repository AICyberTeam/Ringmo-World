# 时空世界模型RingMo-World：

**虚实共生，开启遥感数据生产新模式**

中国科学院空天信息创新研究院<br>
目标认知与应用技术国家级重点实验室

[项目主页](https://aicyberteam.github.io/Ringmo-World/?lang=zh) · [总览视频](https://aicyberteam.github.io/Ringmo-World/?lang=zh#overview) · [快速开始](docs/quickstart.md) · [English](README.md)

RingMoWorld 是面向遥感数据按需生成的时空世界模型框架，以统一时空谱生成能力为核心，拓展时序预测、目标插入与 SAR 条件生成，让地球的稀疏观测走向连续。

<p align="center"><a href="https://aicyberteam.github.io/Ringmo-World/?lang=zh#overview"><img src="static/images/overview-earth.jpg" width="800" alt="地球画面：点击播放 RingMoWorld 总览视频"></a></p>

| 能力分类 | 具体任务 |
| --- | --- |
| 空间补全 | [空间补全](docs/quickstart.md#spatial-completion) |
| 时序建模 | [时序插帧](docs/quickstart.md#temporal-interpolation) · [未来预测](docs/quickstart.md#future-prediction) · [跨季节生成](docs/quickstart.md#cross-season-generation) |
| 多条件生成 | [目标插入（光学、SAR）](#目标插入) · [跨模态生成](docs/quickstart.md#cross-modal-generation) · [超分辨率](docs/quickstart.md#super-resolution) · [SAR 角度与极化](https://aicyberteam.github.io/Ringmo-World/?lang=zh#sar-conditions) |

<a id="影像补全"></a>

## 空间补全

从局部观测中补全缺失区域，展示不同场景与遮挡形态下的生成效果。

<table width="800" align="center">
    <tr><th align="center">输入影像</th><th align="center">生成结果</th><th align="center">实测影像</th></tr>
    <tr><td align="center" width="266"><img src="static/images/cases/spatial/12_0010627_0_rgb/input.png" width="240" alt="空间补全：缺失区域输入"></td><td align="center" width="266"><img src="static/images/cases/spatial/12_0010627_0_rgb/output.png" width="240" alt="空间补全：生成结果"></td><td align="center" width="266"><img src="static/images/cases/spatial/12_0010627_0_rgb/truth.png" width="240" alt="空间补全：实测影像"></td></tr>
</table>

[查看方法对比](https://aicyberteam.github.io/Ringmo-World/?lang=zh#spatial) · [运行空间补全](docs/quickstart.md#spatial-completion)

## 时序建模

已有影像记录了地表在不同时刻的状态。时序插帧补全观测间隔，未来预测延伸影像序列，跨季节生成呈现指定季节的场景外观。

### 时序插帧

利用 t₁、t₅ 的观测生成中间三个时刻的影像。

<table width="800" align="center">
    <tr><th align="center">t₁<br>观测</th><th align="center">t₂<br>生成</th><th align="center">t₃<br>生成</th><th align="center">t₄<br>生成</th><th align="center">t₅<br>观测</th></tr>
    <tr><th colspan="5" align="center">短期视频插帧</th></tr>
    <tr><td align="center"><img src="assets/interpolation-t1.png" width="130" alt="短期视频插帧, t1, 观测"></td><td align="center"><img src="assets/interpolation-t2.png" width="130" alt="短期视频插帧, t2, 生成"></td><td align="center"><img src="assets/interpolation-t3.png" width="130" alt="短期视频插帧, t3, 生成"></td><td align="center"><img src="assets/interpolation-t4.png" width="130" alt="短期视频插帧, t4, 生成"></td><td align="center"><img src="assets/interpolation-t5.png" width="130" alt="短期视频插帧, t5, 观测"></td></tr>
    <tr><th colspan="5" align="center">长期城市扩张</th></tr>
    <tr><td align="center"><img src="assets/urban-expansion-t1.png" width="130" alt="长期城市扩张, t1, 观测"></td><td align="center"><img src="assets/urban-expansion-t2.png" width="130" alt="长期城市扩张, t2, 生成"></td><td align="center"><img src="assets/urban-expansion-t3.png" width="130" alt="长期城市扩张, t3, 生成"></td><td align="center"><img src="assets/urban-expansion-t4.png" width="130" alt="长期城市扩张, t4, 生成"></td><td align="center"><img src="assets/urban-expansion-t5.png" width="130" alt="长期城市扩张, t5, 观测"></td></tr>
</table>

[查看插帧动画](https://aicyberteam.github.io/Ringmo-World/?lang=zh#temporal-completion) · [运行时序插帧](docs/quickstart.md#temporal-interpolation)

### 未来预测

以 t₀–t₃ 四帧观测为输入预测 t₄–t₇；实测影像与各模型结果均按未来时刻从上向下排列。

<p align="center"><a href="static/images/prediction-comparison-en.png"><img src="static/images/prediction-comparison-en.png" width="800" alt="未来预测完整对比：输入、实测影像、ConvLSTM、PhyDNet、MIM、SimVP、RingMoWorld；输入为t0至t3，其余列为t4至t7"></a></p>

[查看方法对比](https://aicyberteam.github.io/Ringmo-World/?lang=zh#temporal-prediction) · [运行未来预测](docs/quickstart.md#future-prediction)

### 跨季节生成

以冬季观测为条件，生成同一区域的夏季场景外观。

<table width="800" align="center">
    <tr><th align="center">输入影像<br>冬季</th><th align="center">生成结果<br>夏季</th><th align="center">实测影像<br>夏季</th></tr>
    <tr><td align="center" width="266"><img src="static/images/cases/seasonal/SEQ4120059202/input.png" width="240" alt="冬季输入观测"></td><td align="center" width="266"><img src="static/images/cases/seasonal/SEQ4120059202/output.png" width="240" alt="生成的夏季影像"></td><td align="center" width="266"><img src="static/images/cases/seasonal/SEQ4120059202/truth.png" width="240" alt="夏季实测影像"></td></tr>
</table>

[查看跨季节案例](https://aicyberteam.github.io/Ringmo-World/?lang=zh#seasonal) · [运行跨季节生成](docs/quickstart.md#cross-season-generation)

## 多条件生成

按目标位置、模态与分辨率生成所需影像，并支持 SAR 的角度与极化条件。

### 目标插入

指定参考目标的位置与姿态，将其插入场景，在保留目标结构的同时使其外观与周围环境相适应。

#### 光学 · 飞机

<table width="800" align="center">
    <tr><th align="center">插入前</th><th align="center">插入后</th></tr>
    <tr><th colspan="2" align="center">案例 1</th></tr>
    <tr><td align="center"><img src="static/images/insertion-960-before.png" width="360" alt="案例 1 · 插入前"></td><td align="center"><img src="static/images/insertion-960-after.png" width="360" alt="案例 1 · 插入后"></td></tr>
</table>

<details>
<summary>更多光学目标插入案例（2–4）</summary>

<table width="800" align="center">
    <tr><th align="center">插入前</th><th align="center">插入后</th></tr>
    <tr><th colspan="2" align="center">案例 2</th></tr>
    <tr><td align="center"><img src="static/images/insertion-2596-before.png" width="360" alt="案例 2 · 插入前"></td><td align="center"><img src="static/images/insertion-2596-after.png" width="360" alt="案例 2 · 插入后"></td></tr>
    <tr><th colspan="2" align="center">案例 3</th></tr>
    <tr><td align="center"><img src="static/images/insertion-2069-before.png" width="360" alt="案例 3 · 插入前"></td><td align="center"><img src="static/images/insertion-2069-after.png" width="360" alt="案例 3 · 插入后"></td></tr>
    <tr><th colspan="2" align="center">案例 4</th></tr>
    <tr><td align="center"><img src="static/images/insertion-1992-before.png" width="360" alt="案例 4 · 插入前"></td><td align="center"><img src="static/images/insertion-1992-after.png" width="360" alt="案例 4 · 插入后"></td></tr>
</table>

</details>

<a id="sar-ship-insertion"></a>

#### SAR · 舰船

<table width="800" align="center">
    <tr><th align="center">插入前</th><th align="center">插入后</th></tr>
    <tr><th colspan="2" align="center">案例 1</th></tr>
    <tr><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-01-before.png"><img src="static/images/cases/object-insertion-sar/sar-ship-01-before.png" width="360" alt="SAR · 案例 1 · 插入前"></a></td><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-01-after.png"><img src="static/images/cases/object-insertion-sar/sar-ship-01-after.png" width="360" alt="SAR · 案例 1 · 插入后"></a></td></tr>
</table>

<details>
<summary>更多 SAR 目标插入案例（2–4）</summary>

<table width="800" align="center">
    <tr><th align="center">插入前</th><th align="center">插入后</th></tr>
    <tr><th colspan="2" align="center">案例 2</th></tr>
    <tr><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-02-before.png"><img src="static/images/cases/object-insertion-sar/sar-ship-02-before.png" width="360" alt="SAR · 案例 2 · 插入前"></a></td><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-02-after.png"><img src="static/images/cases/object-insertion-sar/sar-ship-02-after.png" width="360" alt="SAR · 案例 2 · 插入后"></a></td></tr>
    <tr><th colspan="2" align="center">案例 3</th></tr>
    <tr><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-03-before.png"><img src="static/images/cases/object-insertion-sar/sar-ship-03-before.png" width="360" alt="SAR · 案例 3 · 插入前"></a></td><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-03-after.png"><img src="static/images/cases/object-insertion-sar/sar-ship-03-after.png" width="360" alt="SAR · 案例 3 · 插入后"></a></td></tr>
    <tr><th colspan="2" align="center">案例 4</th></tr>
    <tr><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-04-before.png"><img src="static/images/cases/object-insertion-sar/sar-ship-04-before.png" width="360" alt="SAR · 案例 4 · 插入前"></a></td><td align="center"><a href="static/images/cases/object-insertion-sar/sar-ship-04-after.png"><img src="static/images/cases/object-insertion-sar/sar-ship-04-after.png" width="360" alt="SAR · 案例 4 · 插入后"></a></td></tr>
</table>

</details>

[拖动查看插入前后](https://aicyberteam.github.io/Ringmo-World/?lang=zh#insertion) · [运行目标插入](docs/quickstart.md#object-insertion)

### 跨模态生成

以 SAR 或近红外观测为条件，生成同一区域的可见光影像。

<table width="800" align="center">
    <tr><th align="center">输入影像</th><th align="center">生成结果</th><th align="center">实测影像</th></tr>
    <tr><th colspan="3" align="center">SAR → 光学 · 港口码头</th></tr>
    <tr><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-harbor-input.png" width="240" alt="港口码头 · 输入影像"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-harbor-generated.png" width="240" alt="港口码头 · 生成结果"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-harbor-truth.png" width="240" alt="港口码头 · 实测影像"></td></tr>
    <tr><th colspan="3" align="center">近红外 → 光学 · 城市场景</th></tr>
    <tr><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-urban-input.png" width="240" alt="城市场景 · 输入影像"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-urban-generated.png" width="240" alt="城市场景 · 生成结果"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-urban-truth.png" width="240" alt="城市场景 · 实测影像"></td></tr>
</table>

<details>
<summary>更多案例与完整对比图</summary>

<table width="800" align="center">
    <tr><th align="center">输入影像</th><th align="center">生成结果</th><th align="center">实测影像</th></tr>
    <tr><th colspan="3" align="center">SAR → 光学 · 城市场景</th></tr>
    <tr><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-urban-input.png" width="240" alt="城市场景 · 输入影像"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-urban-generated.png" width="240" alt="城市场景 · 生成结果"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-sar-urban-truth.png" width="240" alt="城市场景 · 实测影像"></td></tr>
    <tr><th colspan="3" align="center">近红外 → 光学 · 农田</th></tr>
    <tr><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-fields-input.png" width="240" alt="农田 · 输入影像"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-fields-generated.png" width="240" alt="农田 · 生成结果"></td><td align="center"><img src="static/images/cases/crossmodal/crossmodal-nir-fields-truth.png" width="240" alt="农田 · 实测影像"></td></tr>
</table>

[SAR 完整对比图](modules/terraworld/docs/figures/sar-to-optical.png) · [近红外完整对比图](modules/terraworld/docs/figures/nir-to-optical.png)

</details>

[查看方法对比](https://aicyberteam.github.io/Ringmo-World/?lang=zh#crossmodal) · [运行跨模态生成](docs/quickstart.md#cross-modal-generation)

### 超分辨率

以低分辨率影像为输入，分别进行 ×2 与 ×4 超分辨率生成，并与同一区域的高分辨率实测影像对比。

<table width="800" align="center">
    <tr><th align="center">输入影像</th><th align="center">生成结果</th><th align="center">实测影像</th></tr>
    <tr><td colspan="3" align="center">×2 · 256 × 256 → 512 × 512</td></tr>
    <tr><td align="center" width="266"><img src="static/images/cases/superresolution/008031/input-x2.png" width="240" alt="×2 低分辨率输入"></td><td align="center" width="266"><img src="static/images/cases/superresolution/008031/output-x2.png" width="240" alt="×2 超分辨率结果"></td><td align="center" width="266"><img src="static/images/cases/superresolution/008031/truth.png" width="240" alt="高分辨率实测影像"></td></tr>
    <tr><td colspan="3" align="center">×4 · 128 × 128 → 512 × 512</td></tr>
    <tr><td align="center" width="266"><img src="static/images/cases/superresolution/008031/input-x4.png" width="128" alt="×4 低分辨率输入"></td><td align="center" width="266"><img src="static/images/cases/superresolution/008031/output-x4.png" width="240" alt="×4 超分辨率结果"></td><td align="center" width="266"><img src="static/images/cases/superresolution/008031/truth.png" width="240" alt="高分辨率实测影像"></td></tr>
</table>

[查看超分辨率案例](https://aicyberteam.github.io/Ringmo-World/?lang=zh#superresolution) · [运行超分辨率](docs/quickstart.md#super-resolution)

<a id="sar-conditions"></a>

### SAR 角度与极化

SPhy-DiT 根据目标类别和角度生成 SAR 影像，用于构建 [FAIR-SAR-2M](docs/fair-sar-2m.md)；FAIR-SAR-MR/LR 还提供极化条件。以下为四个 DZX 角度插值与外推案例。

<table width="800" align="center">
    <tr><th></th><th align="center">10°<br>插值</th><th align="center">340°<br>插值</th><th align="center">310°<br>外推</th><th align="center">315°<br>外推</th></tr>
    <tr><th align="center">实测</th><td align="center"><img src="static/images/cases/sar-conditions/dzx-angle-010-measured.png" width="128" height="128" alt="DZX 10° · 实测"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-angle-340-measured.png" width="128" height="128" alt="DZX 340° · 实测"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-angle-310-measured.png" width="128" height="128" alt="DZX 310° · 实测"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-angle-315-measured.png" width="128" height="128" alt="DZX 315° · 实测"></td></tr>
    <tr><th align="center">生成</th><td align="center"><img src="static/images/cases/sar-conditions/dzx-angle-010-generated.png" width="128" height="128" alt="DZX 10° · 生成"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-angle-340-generated.png" width="128" height="128" alt="DZX 340° · 生成"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-angle-310-generated.png" width="128" height="128" alt="DZX 310° · 生成"></td><td align="center"><img src="static/images/cases/sar-conditions/dzx-angle-315-generated.png" width="128" height="128" alt="DZX 315° · 生成"></td></tr>
</table>

[查看 SAR 角度与极化](https://aicyberteam.github.io/Ringmo-World/?lang=zh#sar-conditions) · [方法与数据](docs/fair-sar-2m.md)

## 定量结果

| 任务 | 测试集 | 结果 |
| --- | --- | --- |
| [跨季节生成](docs/results.md#cross-season-generation) | SSL4EO-S12 · 2,000 对影像 · 12 个季节转换方向 | FID ↓ **29.7877** · LPIPS ↓ **0.2983** |
| [超分辨率 ×2](docs/results.md#super-resolution) | AID · 2,000 张影像 | PSNR ↑ **35.2288 dB** · SSIM ↑ **0.9268** |
| [超分辨率 ×4](docs/results.md#super-resolution) | AID · 2,000 张影像 | PSNR ↑ **29.4586 dB** · SSIM ↑ **0.7944** |

结果来自 [TerraWorld](docs/citations.md#terraworld)。数据划分、下采样方式与指标口径见[评估设置](docs/results.md)。

## 下游应用

| 应用 | 结果 | 评估范围 |
| --- | --- | --- |
| [小样本目标检测](https://proceedings.mlr.press/v306/hou26a.html) | 平均 mAP50 提升 **17.07 个百分点** | MAR20-11-FewShot · 4 类检测器 |
| [小样本 SAR 分类](docs/results.md#sar-target-classification) | 平均 ACC 提升 **23.72 个百分点** | FAIR-SAR-2M · 72 组设置 |
| [三维重建](https://arxiv.org/html/2611.32863v1#S4.T1) | FID-CLIP 降低 **25.3%（DFC2019）/ 51.8%（IARPA）** | 相较 Skyfall-GS |

[下游应用](https://aicyberteam.github.io/Ringmo-World/?lang=zh#applications) · [合肥三维重建](https://aicyberteam.github.io/Ringmo-World/?lang=zh#hefei) · [整体框架](https://aicyberteam.github.io/Ringmo-World/?lang=zh#framework)

## 快速开始

```bash
git clone https://github.com/AICyberTeam/Ringmo-World.git
cd Ringmo-World
```

[快速开始指南](docs/quickstart.md)提供各项任务的环境配置与推理步骤。所需模型权重和输入格式见[模型与数据](docs/models.md)。各任务权重目前通过本地文件配置；[发布状态](docs/release-status.md)分别列明已提供的代码、外部基础模型，以及仍需补齐的任务权重信息。

各组件及第三方材料遵循各自的许可与声明，详见 [LICENSE](LICENSE)。

---

[论文与引用](docs/citations.md) · [许可范围与第三方声明](docs/licenses.md)
