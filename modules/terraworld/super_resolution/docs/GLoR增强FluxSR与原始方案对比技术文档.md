# FluxSR-FTD 与 GLoR 的结构和配置对照

本文件比较 AID ×4 超分辨率的两组配置：FluxSR-FTD 与 rank-16 LoRA，以及在相同主干上加入 GLoR 的配置。输入为 128 × 128 LR，输出为 512 × 512 SR；数据划分由成对 JSON 中的 `split` 字段指定。

GLoR（Global-Local Observation Retrieval）负责读取原始 LR 的观测特征。LoRA 用于适配冻结的 FLUX Transformer。

## 共同主干

FLUX.1-dev 提供 VAE、文本编码器、tokenizer 和 scheduler，`SR_TRANSFORMER_DIR` 指定遥感预训练 Transformer。两组配置均使用 bicubic-LR 的 VAE 编码作为一步恢复起点：

$$
I_{LR}^{up}=\operatorname{Bicubic}(I_{LR},512,512),\qquad
z_L=E_{VAE}(I_{LR}^{up})
$$

训练时 HR 编码为 $z_0$，并在 $t\in[t_L,1]$ 上构造：

$$
x_t=\frac{1-t}{1-t_L}z_L+\frac{t-t_L}{1-t_L}\epsilon
$$

FTD 损失采用：

$$
\mathcal L_{FTD}=\left\|(\epsilon-z_0)-t_Lv_\theta(x_t,t,c)-(\epsilon-z_L)\right\|_2^2
$$

在 $t_L=0.4$ 处执行一步恢复，再通过冻结的 VAE 解码：

$$
\hat z_0=z_L-t_Lv_\theta(z_L,t_L,c),\qquad
\hat I_{SR}=D_{VAE}(\hat z_0)
$$

GLoR 配置将原始 LR 的检索上下文 $C_{GLoR}$ 作为速度预测的附加条件。FTD 前向与重建前向共享该上下文。

## 结构对照

| 项目 | FluxSR-FTD + LoRA | FluxSR-FTD + LoRA + GLoR |
| --- | --- | --- |
| 恢复起点 | Bicubic-LR 的 VAE 编码 $z_L$ | 相同 |
| LR 观测路径 | LR → Bicubic → VAE → Transformer | 增加原始 LR → GLoR → Transformer 中间层 |
| GLoR 观测通道 | — | RGB、亮度 Y、Sobel 边缘，共 5 通道 |
| 全局记忆 | — | 4 × 4 池化，16 个 token |
| 局部观测 | — | 对齐到 32 × 32 latent 网格，每个位置使用 3 × 3 窗口 |
| 检索顺序 | — | 全局 attention 调制 query，再检索局部观测 |
| 融合 MLP | — | 9216 → 1024 → 3072 |
| 注入层 | — | Dual blocks 6、12、18；single blocks 12、24、36 |
| 注入门控 | — | 每层独立 $\alpha_b$，初值 0.001 |
| 观测 K/V | — | 同一上下文内缓存，供各注入层复用 |
| Omini 图像分支 | 关闭 | 关闭；GLoR 残差注入主生成分支 |
| 训练参数 | rank-16 LoRA | rank-16 LoRA 与 GLoR |
| 冻结参数 | Transformer 原始权重、VAE、文本编码器 | 相同 |
| 推理步数 | 1 | 1 |

## GLoR 观测与检索

原始 LR 构成五通道观测：

$$
O=\operatorname{Concat}(R,G,B,Y,E),\qquad
Y=0.299R+0.587G+0.114B
$$

$$
E=\operatorname{clip}\left(\frac{\sqrt{(S_x*Y)^2+(S_y*Y)^2+\varepsilon}}{4},0,1\right)
$$

三层 CNN 将观测编码为 512 维条件特征，尺度嵌入记录当前倍率。全局记忆通过 4 × 4 自适应平均池化形成；局部窗口在空间对齐后的条件特征上展开。

每个目标 token $h_i$ 先从全局记忆 $G$ 读取信息，再从对应局部窗口 $P_i$ 检索观测：

$$
g_i=\operatorname{Attn}(Q_g(h_i),K_g(G),V_g(G))
$$

$$
l_i=\operatorname{Attn}(Q_l(h_i+g_i),K_l(P_i),V_l(P_i))
$$

$$
\Delta h_i=\operatorname{MLP}([h_i;g_i;l_i]),\qquad
h_i'=h_i+\alpha_b\Delta h_i
$$

全局和局部 K/V 按上下文缓存，各注入层根据自身 hidden states 计算 query。

## 训练配置

| 参数 | 两组配置 |
| --- | --- |
| Transformer | 同一遥感预训练权重 |
| LoRA 初始化 | 新建适配器 |
| LoRA rank | 16 |
| 优化器 | AdamW |
| 初始学习率 | $2\times10^{-5}$ |
| 学习率调度 | CosineAnnealingLR |
| 精度 | bf16 mixed |
| 训练步数 | 20,000 |
| 损失权重 | 下表所列配方 |

| 损失项 | 权重 |
| --- | ---:|
| FTD | 0.25 |
| RGB MSE | 10.0 |
| RGB L1 | 1.0 |
| Y MSE | 10.0 |
| Y L1 | 1.0 |
| $1-SSIM_Y$ | 0.5 |
| 感知损失 | 0.02 |
| ADL | 0.0 |

Y 通道损失采用 4 像素裁边。感知项为 LPIPS 与 `0.1 × TV-LPIPS` 的和。GLoR 配置关闭 gradient checkpointing，以复用同一计算图中的观测 K/V 缓存。

## 权重与运行

GLoR 检查点包含：

| 文件 | 内容 |
| --- | --- |
| `default.safetensors` | LoRA 权重 |
| `glor_control.pt` | GLoR 权重 |
| `fluxsr_state.json` | 方法和训练状态元数据 |

推理成对加载 LoRA 与 GLoR，并使用对应训练配置。数据准备、训练与推理命令见[超分辨率使用说明](../../README.md#super-resolution-on-aid)。检索模块的接口见 [GLoR-Control](GLoR-Control_README.md)，公式和实现映射见[方法说明](GLoR用于FluxSR超分任务的技术文档.md)。
