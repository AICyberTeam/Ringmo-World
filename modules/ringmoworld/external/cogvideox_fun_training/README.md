# CogVideoX-Fun LoRA 训练

本目录提供 RingMo-World 的 CogVideoX-Fun 训练适配代码，包括 WR-Model 特征条件和三专家 LoRA。将 `overlay/` 安装到指定版本的 CogVideoX-Fun 后运行。

## 1. 上游版本

训练和推理使用 CogVideoX-Fun 提交 `6c39567168` 的 `cogvideox` 目录、`CogVideoX_Fun_Pipeline_Inpaint` 和 `from_pretrained_2d` 加载接口。

以下安装命令在统一仓的 `modules/ringmoworld/` 中执行：

```bash
git clone https://github.com/aigc-apps/VideoX-Fun.git /path/to/VideoX-Fun
git -C /path/to/VideoX-Fun checkout 6c39567168
export COGVIDEOX_FUN_ROOT=/path/to/VideoX-Fun
export RINGMOWORLD_ROOT="$(pwd)"
```

## 2. 安装

```bash
pip install -r "$COGVIDEOX_FUN_ROOT/requirements.txt"
pip install deepspeed
cp -r external/cogvideox_fun_training/overlay/* "$COGVIDEOX_FUN_ROOT/"
```

| 适配文件 | 作用 |
| --- | --- |
| `overlay/scripts/train_lora.py` | I-JEPA 条件与三专家 LoRA 训练，按样本 `start_idx` 提取条件帧 |
| `overlay/scripts/train_lora_raw.py` | 纯文本条件训练 |
| `overlay/cogvideox/utils/lora_experts.py` | `MultiExpertLoRA` 与 `inspect_lora_checkpoint` |
| `overlay/cogvideox/data/dataset_image_video.py` | 读取特征数组并传递 `regime`、`start_idx` |
| `overlay/cogvideox/data/dataset_image_video_raw.py` | 纯文本训练的数据加载器 |
| `overlay/scripts/train_lora_yi_deepspeed_*.sh` | 训练启动脚本 |

`variants/` 保存历史实现。补丁文件记录适配代码的来源与变化：

| 补丁 | 比较基准 | 内容 |
| --- | --- | --- |
| `train_lora.vjepa.diff` | CogVideoX-Fun `6c39567168` | I-JEPA 条件、专家训练和训练适配 |
| `train_lora.experts.diff` | Legacy V-JEPA alignment 版本 | 三专家训练改动 |
| `dataset.regime.diff` | 原数据加载器 | `regime` 字段传递 |

## 3. I-JEPA 条件

每段源序列使用一个形状为 `[T, 196, 1024]` 的 NumPy 特征数组。196 个 token 来自 448 像素输入的 28 × 28 ViT patch，经 2 × 2 平均池化得到 14 × 14 网格；1024 为 ViT-L 表征维数。

训练按照每个样本的 `start_idx` 提取条件帧，再将 196 个特征 token 补零至 226 个。条件拼接方式为：

| 条件部分 | 张量形状 |
| --- | --- |
| T5 文本特征的前 3072 维 | `[B, 226, 3072]` |
| I-JEPA 特征 | `[B, 226, 1024]` |
| 拼接后的 `prompt_embeds` | `[B, 226, 4096]` |

文本长度应设置为 226，与特征 token 数保持一致。`jepa_features[arange(B), start_idx]` 为每个样本选取自己的条件帧；特征 batch 按文本 batch 的复制倍数对齐。

数据加载器优先读取 `jepa_path`，兼容旧字段 `vjepa_path`。Collate 保留完整时间维，并按批内最大帧数补零。特征时间维需覆盖所有片段起点，`tools/extract_ijepa.py` 可提取完整序列；设置 `--max-frames` 时应使其覆盖训练片段范围。

## 4. 三专家 LoRA

`MultiExpertLoRA` 在同一主干上保存多个 LoRA 网络，`set_active(i)` 激活指定专家。检查点用 `expertN.` 前缀区分各组权重。

| `regime` | 专家编号 |
| --- | ---:|
| `SOSB` | 0 |
| `DOSB` | 1 |
| `DODB` | 2 |

`--num_experts 1` 使用共享适配器，`--num_experts 3` 使用上述三组专家。训练按当前 batch 中数量最多的 regime 选择专家；推理按序列的 motion index 或目录类别选择专家。

## 5. 启动脚本

脚本位于安装后的 `$COGVIDEOX_FUN_ROOT/scripts/`。先配置脚本中的数据路径、模型路径和 GPU 参数，再从 `$COGVIDEOX_FUN_ROOT` 运行。

| 脚本后缀 | 训练入口 | 数据目录 | 元数据文件 | batch size | 学习率 |
| --- | --- | --- | --- | ---:| ---:|
| `chinacity_0326.sh` | `train_lora_raw.py` | `datasets/chinacity_512/` | `meta_train_info.json` | 8 | 1e-4 |
| `chinacity_0326_jepa.sh` | `train_lora.py` | `datasets/chinacity_512/` | `meta_train_info_with_jepa.json` | 8 | 1e-4 |
| `jepa.sh` | `train_lora.py` | `datasets/ERA_Dataset/` | `meta_train_info_with_jepa.json` | 2 | 1e-4 |
| `one.sh` | `train_lora.py` | `datasets/ERA_Dataset/` | `meta_train_info_with_jepa.json` | 8 | 1e-5 |
| `sat.sh` | `train_lora.py` | `datasets/OOTB_videos_v4/` | `meta_train_info_with_jepa.json` | 4 | 5e-4 |

脚本全名前缀为 `train_lora_yi_deepspeed_`。I-JEPA 条件启动脚本采用 `--num_experts=3 --rank=256 --network_alpha=128`。纯文本 `chinacity_0326.sh` 使用 `train_lora_raw.py` 的单适配器路径。

脚本通过 `accelerate launch --use_deepspeed` 与 `config/zero_stage2_config.json` 启动，使用 bf16、gradient checkpointing 和 inpainting 训练模式。`jepa.sh` 设置 `--resume_from_checkpoint latest`；`one.sh` 从配置的模型初始化训练。

将 `RINGMOWORLD_ROOT` 指向统一仓的 `modules/ringmoworld/`，I-JEPA 条件脚本便会调用 `tools/check_jepa_meta.py` 核对元数据及特征形状。

## 6. 推理条件与权重

I-JEPA 条件模型的推理使用 `scripts/inference/ijepa_cond.py` 构造相同的 3072 维文本与 1024 维图像条件。通过 `run_prediction.py --ijepa-feat-dir` 指定特征目录；纯文本对照使用 `--allow-no-ijepa`。

三专家推理需要带 `expert0.`、`expert1.`、`expert2.` 前缀的任务检查点。预测入口检查加载键数和 `lora_up` 参数，并从检查点的张量形状及 `alpha` 字段读取 rank 和 alpha。运行命令见[未来预测](../../README.md#future-prediction-wg-model)。

## 7. 许可

适配代码基于 [CogVideoX-Fun / VideoX-Fun](https://github.com/aigc-apps/VideoX-Fun)（Alibaba PAI，Apache 2.0）修改。上游归属与模型权重条款见模块的 [NOTICE](../../NOTICE)。
