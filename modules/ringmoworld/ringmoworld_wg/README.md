# WG-Model 解耦生成与光流路由

论文 **RingMo-World**（TGRS-2026-03871）Method 第 III-B 节 "WG-Model" 的参考实现。

## 对应论文公式

| 论文 | 本包实现 |
|---|---|
| Eq.8 $V_t = B_t\odot(1-M_t) + O_t\odot M_t$ | `decompose.decompose_frame` / `compose_frame` |
| Eq.9 $B_t = \mathcal{W}(B_{t-1}, F_t)$ | `flow.estimate_flow`（光流）+ `flow.warp`（扭曲算子 $\mathcal{W}$） |
| Eq.10 $O_t = G(z, P_t, S_t)$ | `decompose.sinusoidal_position_encoding`（$P_t$）+ `TargetMotionState`（$S_t$） |
| Eq.11 $S_t = f(S_{t-1}) + \epsilon_t$ | `TargetMotionState.step`（匀加速状态转移 + 扰动） |
| 三专家路由，阈值 0.7 | `router.RegimeRouter` + `motion_index.compute_regime_indices` |
| LoRA 专家 | `experts.LoRALayer` / `MultiExpertLoRA` / `inject_lora_experts` |
| WR 特征条件注入 | `cogvideox_patch.WRFeatureConditioner` / `fuse_prompt_and_features` |

## 模块

```
ringmoworld_wg/
├── __init__.py          包导出
├── flow.py              光流估计（Farneback / SAD 块匹配）+ 扭曲算子 W
├── decompose.py         Eq.8 分解、Eq.11 运动状态转移、位置编码 P_t
├── motion_index.py      motion index 的显式定义（[0,1]）
├── router.py            Regime 枚举 + RegimeRouter（阈值 0.7）+ 分组派发
├── experts.py           LoRA(rank=128, alpha=64) + 三专家容器 + 按 regime 分组前向
├── cogvideox_patch.py   CogVideoX-Fun 接入点（特征条件 + 专家路由）
└── smoke_test.py        模块自检脚本
```

## 快速开始

```bash
# 依赖：numpy 必需；cv2（Farneback）与 torch（LoRA 部分）可选
python3 ringmoworld_wg/smoke_test.py

# 或作为模块
python3 -m ringmoworld_wg.smoke_test
```

最小用法：

```python
from ringmoworld_wg import RegimeRouter, decompose_frame, warp, estimate_flow

router = RegimeRouter(threshold=0.7, ref_px=10.0)
regime, mi_t, mi_bg, flow = router.route_frames(prev_frame, curr_frame, target_mask)
# regime ∈ {Regime.SOSB, Regime.DOSB, Regime.DODB}

B_t, O_t = decompose_frame(V_t, M_t)        # Eq.8
sampling_flow = estimate_flow(prev_frame, curr_frame, backend="block")
B_t = warp(B_prev, sampling_flow)           # Eq.9
```

在 CogVideoX-Fun 上挂载三专家：

```python
from ringmoworld_wg.cogvideox_patch import RouteConfig, install_expert_routing
cfg = RouteConfig(lora_rank=128, lora_alpha=64, motion_threshold=0.7)
experts = install_expert_routing(transformer, cfg)   # 冻结主干，只训 LoRA
```

## 关键实现约定

1. **采样约定**：`warp` 使用 `dst(p) = src(p + F(p))`，输入光流描述目标像素在源图中的采样偏移。上例使用块匹配后端生成该偏移。Farneback 输出从前帧到当前帧的光流，用于运动幅值和路由计算。
2. **motion index 定义**：
   `MI(F, R) = clip( mean_{p∈R}|F(p)| / ref_px , 0, 1 )`，`ref_px = 10 px`。
   掩码内 → `mi_target`（目标动态），掩码外 → `mi_bg`（背景动态）。阈值 0.7 即约 7 px 平均位移。
3. **静态状态**：`static` 表示光流所度量的相机与场景相对位移较小。季节变化与城市扩张等外观变化由生成路径建模，路由依据实际 motion index。
4. **路由规则**：`mi_target < τ → SOSB`；`mi_target ≥ τ` 时，`mi_bg < τ → DOSB`，否则选择 `DODB`。
5. **专家集合**：SOSB、DOSB、DODB 分别对应目标与背景均静止、目标运动且背景静止、目标与背景均运动的场景。
6. **分组派发**：单次前向只能激活一个专家，因此按 regime 分组、每组跑一次、再按原序写回
   （`ExpertRouterExecutor.run_batched`）。
7. **LoRA 零起点**：`lora_B` 零初始化 → 训练开始时精确等于冻结主干行为。

## 自检

`smoke_test.py` 检查分解与重组、运动状态转移、光流路由、LoRA 专家及 WR 特征条件。NumPy 部分覆盖合成场景和阈值边界；安装 PyTorch 后执行 LoRA 与特征条件检查。Farneback 的误差单独输出，路由规则使用给定光流与块匹配结果核对。
