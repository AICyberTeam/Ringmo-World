# GLoR 用于一步 FluxSR 遥感超分的技术文档

## 1. 任务与目标

AID ×4 配置使用成对遥感影像进行一步超分辨率：

```text
128×128 LR → 512×512 SR
```

数据加载器读取每对 HR/LR JSON 中的 `split` 字段，训练使用 `train`，测试使用 `test`。

基础模型由两部分组成：

1. FLUX.1-dev 提供 VAE、tokenizer、CLIP/T5 文本编码器和调度器；
2. `SR_TRANSFORMER_DIR` 提供遥感数据预训练的 FLUX Transformer 权重。

FluxSR-FTD 将 bicubic 上采样后的 LR 编码为恢复起点 $z_L$。GLoR 从原始 LR 提取观测特征，通过控制残差向 Transformer 中间层提供空间对应信息。

## 2. 条件输入

模型使用两条 LR 路径。Bicubic-LR 经冻结 VAE 得到一步恢复起点；原始 LR 经 GLoR 条件编码器形成全局记忆和局部观测窗口。超分配置将 `disable_omini_condition` 设为 `true`，控制残差注入主生成分支。

## 3. 总体结构

```mermaid
flowchart TD
    LR["原始 LR"] --> BI["Bicubic 与 VAE 编码"]
    BI --> DIT["FLUX Transformer 与 LoRA"]
    LR --> CE["RGB/Y/Edge 条件编码"]
    CE --> GM["全局记忆"]
    CE --> LM["局部观测窗口"]
    GM --> CTRL["全局引导的局部检索"]
    LM --> CTRL
    CTRL --> DIT
    DIT --> DEC["一步恢复与 VAE 解码"]
    DEC --> SR["超分辨率图像"]
```

VAE、文本编码器与 Transformer 原始权重保持冻结。训练更新 LoRA 和 GLoR 参数。

## 4. GLoR 的超分专用实例化

### 4.1 观测特征

原始 LR RGB 图像记为 $I_{LR}$。为使控制特征直接服务于 Y 通道
PSNR/SSIM，条件编码器输入扩展为：

$$
X_{obs} = [R,G,B,Y,E]
$$

其中：

$$
Y=0.299R+0.587G+0.114B
$$

$E$ 是由 Sobel 水平和垂直梯度得到的亮度边缘幅值。RGB 保留颜色与
纹理信息，Y 强化主评价通道，边缘特征强化道路、建筑轮廓等遥感结构。

5 通道观测经过轻量 CNN：

```text
Conv(5→64) → SiLU → Conv(64→128) → SiLU → Conv(128→512)
```

得到条件特征 $F_{obs}$。

### 4.2 全局观测记忆

对 $F_{obs}$ 做 4×4 自适应平均池化，得到16个全局 token：

$$
M_g \in \mathbb{R}^{B\times16\times C_c}
$$

它用于提供场景类别、整体纹理密度、颜色分布和全局结构上下文。

对某层生成 hidden states $H$，全局检索为：

$$
A_g=\operatorname{softmax}
\left(\frac{(HW_q)(M_gW_k)^T}{\sqrt{C_c}}\right)
$$

$$
G=A_g(M_gW_v)W_o
$$

### 4.3 局部观测检索

条件特征被双线性对齐到 FLUX packed latent token 网格。512×512 图像
经过 FLUX VAE 与 2×2 latent packing 后，对应32×32、共1024个目标
token。

在每个目标 token 的同位置周围展开3×3观测窗口：

$$
M_l\in\mathbb{R}^{B\times1024\times9\times C_c}
$$

先让全局结果调制局部 query：

$$
Q_l=(H+G)W_q^l
$$

然后在每个目标位置自己的9个局部候选中检索：

$$
A_l=\operatorname{softmax}
\left(\frac{Q_l(M_lW_k^l)^T}{\sqrt{C_c}}\right)
$$

$$
L=A_l(M_lW_v^l)W_o^l
$$

每个 HR latent token 从其空间对应的 LR 邻域提取观测特征。

### 4.4 融合与门控注入

三路特征通过瓶颈 MLP 融合：

$$
\Delta H=\operatorname{MLP}([H,G,L])
$$

本实现使用 `fusion_dim=1024`，将 9216 维拼接特征映射至 1024 维，再输出 3072 维控制残差。

第 $b$ 个注入层的输出为：

$$
H_b'=H_b+\alpha_b\Delta H_b
$$

每个注入层具有独立可训练门控 $\alpha_b$。本方案使用
`alpha_init=0.001`，使检索分支从第一个优化步即可接收梯度。

## 5. 稀疏多深度注入

标准 FLUX Transformer 有19个 dual blocks 和38个 single blocks。超分配置在六处注入 GLoR：

```yaml
inject_dual_indices: [6, 12, 18]
inject_single_indices: [12, 24, 36]
```

这六个位置分布在 dual-stream 和 single-stream 的中后层。全局与局部 memory 的 K/V 在同一上下文中计算一次，由各注入位置共享；query 根据各层 hidden states 独立计算。

## 6. 与一步 FluxSR-FTD 的结合

HR latent、LR latent 和高斯噪声分别记为 $z_0,z_L,\epsilon$。在
$t\in[t_L,1]$ 上构造：

$$
x_t=\frac{1-t}{1-t_L}z_L+
\frac{t-t_L}{1-t_L}\epsilon
$$

教师速度为 $v^*=\epsilon-z_0$。FTD 损失约束为：

$$
\mathcal L_{FTD}=\left\|v^*-t_Lv_\theta(x_t,t,c)-(\epsilon-z_L)\right\|_2^2
$$

GLoR context 从原始128×128 LR 计算一次，并同时送入：

1. 随机时刻 $t$ 的 FTD 速度预测；
2. 固定时刻 $t_L$ 的一步重建预测。

一步恢复为：

$$
\hat z_0=z_L-t_Lv_\theta(z_L,t_L;C_{GLoR})
$$

其中 $C_{GLoR}$ 表示全局与局部 LR 观测记忆。

GLoR 在选定层中更新 hidden states，最终输出遵循上述一步恢复公式。

## 7. 训练目标

AID ×4 配置采用以下损失权重：

```yaml
ftd_weight: 0.25
mse_weight: 10.0
l1_weight: 1.0
y_mse_weight: 10.0
y_l1_weight: 1.0
ssim_weight: 0.5
lpips_weight: 0.02
tv_lpips_gamma: 0.1
adl_weight: 0.0
```

总损失为：

$$
\mathcal L =
0.25\mathcal L_{FTD}
+10\mathcal L_{RGB-MSE}
+\mathcal L_{RGB-L1}
+10\mathcal L_{Y-MSE}
+\mathcal L_{Y-L1}
+0.5(1-SSIM_Y)
+0.02\mathcal L_{perceptual}
$$

Y-MSE、Y-L1 和 SSIM-Y 使用与测试一致的4像素裁边。

## 8. 参数更新策略

### 冻结

- 遥感预训练 FLUX Transformer 原始参数；
- FLUX VAE；
- CLIP/T5 文本编码器；
- tokenizer 与 scheduler。

### 训练

- 从头初始化的 FluxSR rank-16 LoRA；
- GLoR condition encoder；
- 全局 attention；
- 局部 retrieval attention；
- 融合 MLP；
- scale embedding；
- 6个独立注入门控。

GLoR 实验和基线使用相同的遥感 Transformer，并分别初始化 rank-16 LoRA。GLoR 实验联合训练 LoRA 与 GLoR。两个配置均使用 AdamW、`2e-5` 学习率和余弦退火。

| 项目 | 无GLoR基线 | GLoR实验 |
|---|---:|---:|
| 遥感Transformer | 同一预训练权重 | 同一预训练权重 |
| LoRA初始化 | 新建 | 新建 |
| LoRA rank | 16 | 16 |
| 初始学习率 | 2e-5 | 2e-5 |
| 损失权重 | Y保真配方 | 同一Y保真配方 |
| 唯一方法差异 | 无 | 加入GLoR |

配置关闭 gradient checkpointing，以便在同一次前向和反向传播中复用 GLoR K/V 缓存。

## 9. 代码映射

| 文件 | 作用 |
|---|---|
| `glor_control/control.py` | 全局记忆、局部检索、Y/边缘观测、稀疏注入与K/V缓存 |
| `glor_control/utils.py` | 3×3局部窗口展开 |
| `omini/pipeline/flux_omini.py` | 在 dual/single FLUX blocks 后注入 GLoR delta |
| `omini/train_flux/trainer.py` | 冻结主干，将GLoR参数与LoRA参数共同交给优化器 |
| `omini/train_flux/aid_fluxsr_ftd.py` | 从原始LR构建context，并用于两次FluxSR速度预测 |
| `omini/train_flux/train_aid_fluxsr_ftd.py` | 传入GLoR配置、保存样例和SwanLab记录 |
| `tools/infer_aid_fluxsr_ftd.py` | 配对加载 LoRA 与 GLoR 并生成超分图像 |
| `train/config/aid_fluxsr_ftd_rsbackbone_glor.yaml` | 完整实验配置 |
| `train/script/train_aid_fluxsr_ftd_rsbackbone_glor.sh` | ×4 GLoR 训练入口 |

## 10. 训练方法

`default.safetensors` 和 `glor_control.pt` 应成对保存与使用。数据准备、训练命令和输出位置见[超分辨率使用说明](../../README.md#super-resolution-on-aid)。

## 11. 推理

启用 GLoR 时，推理程序从同一检查点目录加载 `glor_control.pt`，缺少该文件时会报错。

推理命令和输出文件见[超分辨率使用说明](../../README.md#super-resolution-on-aid)。

## 12. 接口说明

类接口、张量形状与配置字段见 [GLoR-Control](GLoR-Control_README.md)。基线与 GLoR 的结构和训练配置对照见[方案对比](GLoR增强FluxSR与原始方案对比技术文档.md)。
