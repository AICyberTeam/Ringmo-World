# 数据准备

本模块使用遥感图像训练 WR-Model，使用视频或时序影像训练 WG-Model。训练数据、任务权重和成都示例的锚点影像由使用者在本地配置。访问范围见[模型与代码](../../../docs/release-status.md)。

## WR-Model 图像数据

I-JEPA 配置中的 `data.root_path` 指定数据根目录，`data.image_folder` 指定图像目录名。当前数据加载器读取二者下的 `cuted_images_448/`，并按 `torchvision.datasets.ImageFolder` 组织图像：

```text
ijepa_data/
└── imagefolder/
    └── cuted_images_448/
        ├── class_a/
        │   └── sample_001.png
        └── class_b/
            └── sample_002.png
```

对应配置：

```yaml
data:
  root_path: /path/to/ijepa_data
  image_folder: imagefolder
meta:
  copy_data: false
```

文件夹名称用于满足 ImageFolder 的目录格式。JEPA 预训练使用图像构造预测目标；线性评估和下游实验使用各自的数据划分。论文采用的遥感预训练图像集及训练、验证、测试清单属于项目实验数据，分发范围见[模型与代码](../../../docs/release-status.md)。

ImageNet-1K 可用于运行 I-JEPA 图像训练流程。数据从 [ImageNet 官方页面](https://www.image-net.org/download.php)申请获取，配置示例可参考 [I-JEPA 官方代码](https://github.com/facebookresearch/ijepa)。使用本目录的适配代码时，按上述目录结构整理图像。

## WG-Model 训练数据

CogVideoX-Fun 训练清单记录视频路径和文本条件。带 WR-Model 条件的训练使用 `jepa_path` 指向对应的 NumPy 特征文件；加载器同时兼容旧字段 `vjepa_path`。

| 数据项 | 格式与作用 |
| --- | --- |
| 视频或时序样本 | 训练启动脚本中配置的数据目录 |
| `meta_train_info.json` | 纯文本条件训练使用的样本清单 |
| `meta_train_info_with_jepa.json` | 包含 I-JEPA 特征路径的样本清单 |
| I-JEPA 特征 | 每段源序列一个 `.npy`，形状为 `[T, 196, 1024]`，时间维覆盖全部训练片段 |
| `regime` | `SOSB`、`DOSB` 或 `DODB`，用于三专家训练路由 |

城市时序训练、ERA 视频训练与卫星视频训练的入口见 [LoRA 训练说明](../external/cogvideox_fun_training/README.md#5-启动脚本)。使用者需自行准备相应数据及其授权。任务 LoRA 和 WR-Model 权重通过本地路径加载。

## 未来预测输入

`run_prediction.py` 支持两种协议：

| 协议 | 输入帧 | 预测帧 | 图像尺寸 | 序列组织 |
| --- | ---:| ---:| --- | --- |
| `paper` | 4 | 4 | 256 × 256 | `SOSB_256/<序列编号>/1.jpg` 至 `8.jpg`，其他状态使用 `DOSB_256`、`DODB_256` |
| `i2v512` | 4 | 5 | 512 × 512 | `SOSB_512/<序列编号>/1.jpg` 至 `32.jpg`，其他状态使用对应前缀 |

每条序列的 WR 特征保存为 `<序列编号>.npy`。`scripts/preprocess/build_i2v512.py` 对图像与特征使用同一组时间采样索引。推理参数见[未来预测](../README.md#future-prediction-wg-model)。

## 时序插帧与月度产品

将正方形 PNG 锚点影像放在 `src/` 或 `DATA_DIR` 指定的目录中，以实际采集日期命名。内置成都示例使用以下五个文件名：

```text
20200229.png
20220116.png
20231127.png
20250113.png
20250525.png
```

`configs/months_plan.json` 将这些锚点映射到演示产品的名义月份，生成月份标签为 2024 年；影像的实际采集日期保留在文件名中。自定义时序使用 `configs/segments_example.json` 的格式指定锚点对和生成帧数。

原始影像和锚点需由使用者自行提供。格式见[锚点影像说明](../src/README.md)，处理流程见[月度产品流程](pipeline.md)。
