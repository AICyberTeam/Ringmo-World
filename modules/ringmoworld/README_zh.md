# RingMo-World

[**English README**](README.md)

**[RingMo-World: A World Modeling Framework for Dynamic Remote Sensing Perception, Understanding, Prediction, and Generation](https://ieeexplore.ieee.org/document/11841882)**

*IEEE Transactions on Geoscience and Remote Sensing*, Early Access, 2026. DOI: [10.1109/TGRS.2026.3762890](https://doi.org/10.1109/TGRS.2026.3762890).

Yingyan Hou, Yi Jiang, Wanxuan Lu, Liangyu Xu, Yilong Zhang, Chao Ren, Hongfeng Yu, Yixiao Wang, Xian Sun†

†通讯作者。中国科学院空天信息创新研究院。

---

## 功能概述

RingMo-World 通过遥感表征学习为时序生成提供场景条件。世界表征模型（**WR-Model**）采用 JEPA 预测目标训练；世界生成模型（**WG-Model**）基于 CogVideoX-Fun，根据场景运动状态选择 LoRA 专家，完成时序插帧与未来预测。

## 方法

| 模块 | 实现 | 结构与任务 |
| --- | --- | --- |
| WR-Model | `external/ijepa/` | ViT-L 编码器、时空解耦注意力与超图相关模块，用于遥感表征学习 |
| WG-Model | `scripts/inference/`、`ringmoworld_wg/` | CogVideoX-Fun-V1.1-2b-InP 与 SOSB、DOSB、DODB 三个 LoRA 专家，用于时序插帧与未来预测 |

WR-Model 的表征用于视频分类、时序分割、视频理解与场景图生成。WG-Model 通过光流路由处理不同运动状态，并采用对象与背景解耦的生成路径。

### motion index 与 regime 路由

相邻帧之间计算稠密 Farneback 光流（4 层金字塔、21×21 窗口、5 次迭代、多项式邻域 5、σ = 1.2）。
motion index 是感兴趣区域内外的光流幅值均值，各除以 10 像素参考位移并 clip 到 [0, 1]：

```
mi_target = clip(mean|F| 区域内 / 10, 0, 1)
mi_bg     = clip(mean|F| 区域外 / 10, 0, 1)
```

阈值 τ = 0.7，regime 判定如下：

| 条件 | regime | 含义 |
|---|---|---|
| `mi_target < τ` | SOSB | 目标静止、背景静止 |
| `mi_target ≥ τ`，`mi_bg < τ` | DOSB | 目标运动、背景静止 |
| `mi_target ≥ τ`，`mi_bg ≥ τ` | DODB | 目标运动、背景运动 |

`static` 表示光流所度量的相机与场景相对位移较小。季节变化和城市扩张等外观变化由生成路径建模，专家选择依据实际计算的 motion index。

感兴趣区域由光流幅值阈值分割派生（`thr = max(0.8 px, median + 3 × MAD)`，形态学闭运算 + 膨胀，
去除小连通域）；也可通过 `--roi-dir` 传入外部掩码。

---

## 目录结构

```
configs/                     运行时配置模板
  months_plan.json           哪些月份用真实锚点、哪些来自生成
  ringmoworld.env.example    环境变量模板
  segments_example.json      run_months.py 的自定义锚点对示例
docs/                        数据集说明、流程说明、文件清单
external/ijepa/              WR-Model：基于 JEPA 的表征训练
                             （时空解耦自注意力 + 超图相关模块）
external/cogvideox_fun_training/
                             WG-Model LoRA 训练叠加层（I-JEPA 条件注入 +
                             三专家 LoRA + 启动脚本），安装到指定版本的 CogVideoX-Fun
ringmoworld_wg/              WG-Model 对象-背景解耦生成：帧分解、光流扭曲、
                             运动状态、motion index、regime 路由、LoRA 专家
scripts/
  preprocess/
    step1_downsample.py      原始光学影像降采样与切片
    step2_diagnose.py        云量评分、辐射统计、配准检查
    step3_harmonize.py       跨日期辐射协调
    build_i2v512.py          构建预测 clip 与重采样后的 I-JEPA 特征索引
  inference/
    run_months.py            时序插帧（锚点条件生成）
    run_prediction.py        视频预测（三专家 LoRA 路由）
    motion_router.py         motion index 计算与 regime 路由
    ijepa_cond.py            与训练一致的条件拼接（3072 文本 + 1024 I-JEPA）
  postprocess/
    select_frames.py         从 out/ 挑出月度产品所需帧到 gen/
    step4_assemble.py        月度产品组装
    step5_video.py           带标注视频导出
    step6_raw.py             无标注原片导出
  run_all.sh                 端到端入口（预处理 → 推理 → 产品）
src/                         用户提供的锚点影像（不纳入版本管理）
tools/
  patch_videox_fun.py        把 MultiExpertLoRA 装进 CogVideoX-Fun
  make_manifest.py           生成 / 校验带 sha256 的文件清单
  check_env.py               比对已安装版本与 requirements-lock.txt
  extract_ijepa.py           从视频 / 图像提取 WR-Model 特征
  check_jepa_meta.py         训练前预检清单与特征形状
  eval_interpolation.py      插帧评测指标（PSNR / SSIM / MAE / FID / FVD）
requirements.txt             依赖
requirements-lock.txt        锁定环境
```

---

## 安装

### 前置条件

- Python ≥ 3.10
- 预处理与后处理只需 CPU。
- 推理需要 CUDA GPU，PyTorch 2.5.1+cu121、diffusers 0.31.0。

### 核心依赖

以下命令在 `modules/ringmoworld/` 目录执行。

```bash
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

`requirements-lock.txt` 锁定推理环境，用下面命令核对：

```bash
python tools/check_env.py            # 比对已安装版本与锁定文件
python tools/check_env.py --freeze   # 输出可直接回填的 pip freeze 片段
```

### CogVideoX-Fun（推理与训练都需要）

推理与训练使用 CogVideoX-Fun 提交 `6c39567168` 中的 `cogvideox` 接口和 `from_pretrained_2d` 模型加载方法。

```bash
git clone https://github.com/aigc-apps/VideoX-Fun.git /path/to/CogVideoX-Fun
git -C /path/to/CogVideoX-Fun checkout 6c39567168
export COGVIDEOX_FUN_ROOT=/path/to/CogVideoX-Fun
pip install -r "$COGVIDEOX_FUN_ROOT/requirements.txt"
python tools/patch_videox_fun.py "$COGVIDEOX_FUN_ROOT"     # 安装 MultiExpertLoRA
```

LoRA 训练还需安装 `deepspeed` 并复制训练适配代码：

```bash
pip install deepspeed
cp -r external/cogvideox_fun_training/overlay/* "$COGVIDEOX_FUN_ROOT/"
```

### 模型权重

时序生成需要本地 CogVideoX-Fun 基础模型和任务 LoRA。采用 WR-Model 条件的预测还需使用其权重提取特征。项目训练的权重单独配置，访问范围见[模型与代码](../../docs/release-status.md)。

从以下发布页面获取 **CogVideoX-Fun-V1.1-2b-InP** 基础模型：

| 来源 | 链接 |
|------|------|
| Hugging Face | [alibaba-pai/CogVideoX-Fun-V1.1-2b-InP](https://huggingface.co/alibaba-pai/CogVideoX-Fun-V1.1-2b-InP) |
| ModelScope | [PAI-Diffusion/CogVideoX-Fun-V1.1-2b-InP](https://modelscope.cn/models/PAI-Diffusion/CogVideoX-Fun-V1.1-2b-InP) |

推理脚本读取 `MODEL_DIR`（默认
`$COGVIDEOX_FUN_ROOT/models/Diffusion_Transformer/CogVideoX-Fun-V1.1-2b-InP`）。可将基础模型放在此目录，或在 `configs/ringmoworld.env` 中设置 `MODEL_DIR`；任务 LoRA 的位置由 `LORA_PATH` 指定。

`run_prediction.py --num-experts 3` 需要三专家 ckpt（`expert0.` / `expert1.` / `expert2.` 键前缀，
2205 个键 = 735 × 3）。脚本在运行前会校验实际加载的键数与非零 `lora_up` 模块数，
并从 ckpt 反推 `rank` / `alpha`。

WR-Model 权重（`jepa-latest.pth.tar`）由 `tools/extract_ijepa.py --ckpt` 读取。[文件清单](docs/manifests/README.md)登记了实验使用的模型目录，其中包含任务 LoRA。

---

## 数据准备

预处理脚本按文件名中的 `\d{8}` 自动发现采集日期。

```bash
cp configs/ringmoworld.env.example configs/ringmoworld.env
source configs/ringmoworld.env

python scripts/preprocess/step1_downsample.py     # 原始 TIF → work/<date>_<WORK_SIZE>.png
python scripts/preprocess/step2_diagnose.py       # 云量评分、辐射统计、配准
python scripts/preprocess/step3_harmonize.py      # 协调化 work/<date>_<2×WORK_SIZE>h.png
```

| 变量 | 默认 | 说明 |
|------|------|------|
| `OPTICAL_TIF_DIR` | — | 原始光学 TIF 目录 |
| `WORK_SIZE` | `1024` | 工作分辨率（像素），须为 16 的倍数 |
| `REF_DATE` | 最后日期 | 配准参考日期 |
| `TARGET_SPAN` | `190` | 协调化目标动态范围 |

WR-Model 训练数据与 WG-Model LoRA 训练集见 [docs/datasets.md](docs/datasets.md)。

---

## 用法

### 未来预测（WG-Model）

```bash
COGVIDEOX_FUN_ROOT=/path/to/CogVideoX-Fun \
CUDA_VISIBLE_DEVICES=0 \
python scripts/inference/run_prediction.py \
    --ckpt /path/to/lora.safetensors \
    --num-experts 3 \
    --ijepa-feat-dir /path/to/vjepa_feat \
    --data-root /path/to/dataset
```

`--protocol` 提供两套协议：

| 协议 | 帧数 | 分辨率 | 专家路由 |
|---|---|---|---|
| `paper`（默认） | 4 入 → 4 出 | 256² | motion index（`--routing motion-index`） |
| `i2v512` | 4 入 → 5 出 | 512² | 目录名（`--routing dirname`） |

`--data-root` 下应有 `SOSB_<res>/`、`DOSB_<res>/`、`DODB_<res>/`，每个含序列目录
`<seq>/{1..N}.jpg`（后缀跟随 `build_i2v512.py --res`）。用 `--routing motion-index` 时，
目录名用于查找序列，专家由计算得到的 motion index 选择。

条件与训练一致（`3072 文本 + 1024 I-JEPA`）；`--ijepa-feat-dir` 为必需项，
除非显式传 `--allow-no-ijepa` 做纯文本对照。

### 时序插帧（WG-Model，城市扩张示例）

以两帧观测为条件，生成 45 帧序列。

```bash
# 内置成都示例
COGVIDEOX_FUN_ROOT=/path/to/CogVideoX-Fun \
CUDA_VISIBLE_DEVICES=0 S=1024 VTILE=1 SEQOFF=1 \
python scripts/inference/run_months.py --steps 50 --seed 43

# 自定义锚点对
python scripts/inference/run_months.py --segments configs/segments_example.json
```

把以采集日期命名的锚点 PNG（如 `20200229.png`）放进 `src/`，或设 `DATA_DIR`。
见 [src/README.md](src/README.md)。

### 月度产品生成

`scripts/run_all.sh` 从原始影像生成月度产品，依次完成预处理、锚点整理、推理和帧选取。

```bash
cp configs/ringmoworld.env.example configs/ringmoworld.env   # 配置本地路径
bash scripts/run_all.sh --dry-run                            # 显示运行步骤
bash scripts/run_all.sh                                      # 执行完整流程
bash scripts/run_all.sh --skip-preprocess                    # 复用已有 work/
bash scripts/run_all.sh --with-prediction                    # 同时执行预测分支
```

结果写入 `out/`（45 帧原始序列）、`gen/`（月度产品实际用到的帧）、`outputs/`
（`monthly_optical/<year>-01…12.png`、4×3 拼图、两个 MP4）。帧号由
`configs/months_plan.json` 计算；`python scripts/postprocess/select_frames.py --verify-step4`
核对它与 `step4_assemble.py` 实际读取的文件是否一致。

### WR-Model 预训练

见 [external/ijepa/README.md](external/ijepa/README.md)。

### LoRA 训练

I-JEPA 条件注入路径、三专家 LoRA 与五个启动脚本见
[external/cogvideox_fun_training/README.md](external/cogvideox_fun_training/README.md)。

---

## 引用

```bibtex
@article{hou2026ringmoworld,
  author  = {Hou, Yingyan and Jiang, Yi and Lu, Wanxuan and Xu, Liangyu and
             Zhang, Yilong and Ren, Chao and Yu, Hongfeng and Wang, Yixiao and Sun, Xian},
  title   = {{RingMo-World}: A World Modeling Framework for Dynamic Remote Sensing Perception, Understanding, Prediction, and Generation},
  journal = {IEEE Transactions on Geoscience and Remote Sensing},
  year    = {2026},
  note    = {Early Access},
  doi     = {10.1109/TGRS.2026.3762890},
  url     = {https://ieeexplore.ieee.org/document/11841882}
}
```

---

## 许可

本模块适用 [CC BY-NC 4.0](LICENSE)。第三方组件见 [NOTICE](NOTICE)：

- `external/ijepa/` — 派生自 Meta 的 I-JEPA 代码库（Meta Platforms，CC BY-NC 4.0）
- CogVideoX-Fun / VideoX-Fun — 外部依赖（Alibaba PAI，Apache 2.0）；模型权重适用
  [CogVideoX Model License](https://huggingface.co/THUDM/CogVideoX-2b/blob/main/LICENSE)

---

## 致谢

本工作基于 Meta 的 [I-JEPA](https://github.com/facebookresearch/ijepa) 代码库与
[CogVideoX-Fun / VideoX-Fun](https://github.com/aigc-apps/VideoX-Fun)（Alibaba PAI）。
感谢原作者开源代码。
