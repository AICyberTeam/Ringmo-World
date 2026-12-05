# GLoR-Control

GLoR（Global-Local Observation Retrieval）从条件图像构建全局记忆与局部观测窗口，并通过可训练门控向 FLUX Transformer 注入控制残差。本目录的实现用于一步 FluxSR-FTD 超分辨率。

## 实现

| 文件 | 作用 |
| --- | --- |
| [`glor_control/control.py`](../glor_control/control.py) | 条件编码、全局与局部检索、门控注入 |
| [`glor_control/utils.py`](../glor_control/utils.py) | 局部窗口展开 |
| [`omini/pipeline/flux_omini.py`](../omini/pipeline/flux_omini.py) | 在 FLUX dual/single blocks 接入控制残差 |
| [`omini/train_flux/aid_fluxsr_ftd.py`](../omini/train_flux/aid_fluxsr_ftd.py) | 构造超分上下文与一步恢复训练目标 |
| [`train/config/aid_fluxsr_ftd_rsbackbone_glor.yaml`](../train/config/aid_fluxsr_ftd_rsbackbone_glor.yaml) | AID ×4 配置 |

## 接口

`GLoRControl.from_config(transformer, config)` 从模型结构和 YAML 配置创建控制模块。核心接口为：

```python
context = control.build_context(
    batch=batch,
    task="super_resolution",
    target_latent_shape=(32, 32),
)

hidden_states = control.inject(
    hidden_states=hidden_states,
    context=context,
    block_kind="dual",
    block_index=6,
)
```

`build_context` 生成 `global_tokens` 和 `local_tokens`。`inject` 在配置指定的 block 中计算门控残差，其余 block 返回输入 hidden states。相同上下文在各注入层复用 K/V 投影，每层独立计算 query。

该类接受以下任务输入：

| `task` | 条件输入 | 附加条件 |
| --- | --- | --- |
| `super_resolution` | `lr_image`，兼容 `condition_0` | `scale`，兼容 `position_scale` |
| `frame_prediction` | 两张 `context_images`，或 `condition_0` 与 `condition_1` | `temporal_offsets`；省略时使用 −1 和 1 |

超分训练入口使用 `super_resolution`。输入张量应位于模型设备上，图像形状为 `[B, C, H, W]`。

## 观测检索

在 AID ×4 配置中，128 × 128 的 RGB 输入增加亮度和 Sobel 边缘通道，形成五通道观测。三层 CNN 将其编码为 512 维条件特征，尺度嵌入记录当前超分倍率。

条件特征经过 4 × 4 自适应平均池化，形成 16 个全局 token；对齐到 32 × 32 的 packed latent 网格后，以 3 × 3 窗口构建局部候选。

| 张量 | AID ×4 形状 |
| --- | --- |
| `hidden_states` | `[B, 1024, 3072]` |
| `global_tokens` | `[B, 16, 512]` |
| `local_tokens` | `[B, 1024, 9, 512]` |
| 控制残差 | `[B, 1024, 3072]` |

每个目标 token 先检索全局记忆，再以全局结果调制局部 query。三路特征经过融合 MLP，生成控制残差：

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

$G$ 为全局记忆，$P_i$ 为目标位置对应的局部观测，$\alpha_b$ 为注入层的可训练门控。

## AID ×4 配置

```yaml
glor_control:
  enable: true
  task: super_resolution
  disable_omini_condition: true
  ctrl_dim: 512
  fusion_dim: 1024
  inject_dual_indices: [6, 12, 18]
  inject_single_indices: [12, 24, 36]
  alpha_init: 0.001
  global_memory:
    pool_size: 4
  local_retrieval:
    sr_patch_size: 3
  tasks:
    super_resolution:
      use_scale_embedding: true
      in_channels: 5
      feature_mode: rgb_y_edge
```

`feature_mode` 支持 `rgb`、`rgb_y` 和 `rgb_y_edge`，分别对应 3、4、5 个输入通道。`in_channels` 应与其匹配。

注入位置可由 `inject_dual_indices` 和 `inject_single_indices` 显式指定；也可使用 `inject_blocks` 的 `all`、`middle`、`late`、`middle_late` 范围。AID ×4 配置采用六个显式位置，每处门控初值为 0.001。

## 训练与推理

训练冻结 FLUX 原始权重，联合优化 rank-16 LoRA 与 GLoR 参数。一次训练迭代中，FTD 速度预测和一步重建共享同一个观测上下文。该配置将 `gradient_checkpointing` 设为 `false`，使 K/V 缓存参与同一计算图。

GLoR 推理成对加载 `default.safetensors` 和 `glor_control.pt`，模型配置与训练时保持一致。数据格式、训练命令及推理命令见[超分辨率使用说明](../../README.md#super-resolution-on-aid)。
