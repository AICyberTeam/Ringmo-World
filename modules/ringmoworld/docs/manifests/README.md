# 文件清单与校验和

本目录以相对路径、字节数和 SHA-256 记录文件。`tools/make_manifest.py` 可为本地模型或数据目录生成清单，并与已有清单核对。

## 模型清单

| 文件 | 对象 | 条目数 | 总字节数 | 生成时间（UTC） |
| --- | --- | ---:| ---:| --- |
| `model_weights.tsv` | CogVideoX-Fun-V1.1-2b-InP 目录，含 `_LORA_/` | 20 | 13,799,036,695 | 2026-12-04T13:02:29Z |
| `model_weights.tsv.summary.json` | 上述清单的汇总信息 | 20 | 13,799,036,695 | 2026-12-04T13:02:29Z |

清单登记的是实验使用的本地目录，其中 `_LORA_/` 为任务权重。基础模型的获取方式见[模型权重](../../README.md#model-weights)。

## 生成与校验

以下命令在 `modules/ringmoworld/` 中执行。

```bash
python tools/make_manifest.py /path/to/root \
  --out docs/manifests/dataset.tsv --label dataset

python tools/make_manifest.py /path/to/root \
  --verify docs/manifests/dataset.tsv
```

`--label` 为汇总文件设置可公开的目录名称。核验报告包含缺失文件、多余文件、大小差异及哈希差异；发现差异时程序返回非零退出码。

仅统计文件数量和体积：

```bash
python tools/make_manifest.py /path/to/root --out /dev/null --no-hash
```

数据目录同样适用，例如：

```bash
python tools/make_manifest.py /path/to/SOSB_512 \
  --out docs/manifests/sosb_512.tsv --label SOSB_512
```

数据目录与输入格式见[数据准备](../datasets.md)。
