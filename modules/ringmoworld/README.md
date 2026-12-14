# RingMo-World

[**中文版 README**](README_zh.md)

**[RingMo-World: A World Modeling Framework for Dynamic Remote Sensing Perception, Understanding, Prediction, and Generation](https://ieeexplore.ieee.org/document/11841882)**

*IEEE Transactions on Geoscience and Remote Sensing*, Early Access, 2026. DOI: [10.1109/TGRS.2026.3762890](https://doi.org/10.1109/TGRS.2026.3762890).

Yingyan Hou, Yi Jiang, Wanxuan Lu, Liangyu Xu, Yilong Zhang, Chao Ren, Hongfeng Yu, Yixiao Wang, Xian Sun†

†Corresponding author. Aerospace Information Research Institute, Chinese Academy of Sciences.

---

## Overview

RingMo-World learns remote sensing representations that condition temporal generation. The world representation model (**WR-Model**) uses a JEPA predictive objective. The world generation model (**WG-Model**) builds on CogVideoX-Fun and selects a LoRA expert for the scene's motion regime to perform temporal interpolation and future prediction.

## Method

| Module | Implementation | Architecture and tasks |
| --- | --- | --- |
| WR-Model | `external/ijepa/` | ViT-L encoder with decoupled spatial and temporal attention and a hypergraph correlation module for representation learning |
| WG-Model | `scripts/inference/`, `ringmoworld_wg/` | CogVideoX-Fun-V1.1-2b-InP with SOSB, DOSB and DODB LoRA experts for temporal interpolation and future prediction |

WR-Model representations support video classification, time-series segmentation, video understanding and scene graph generation. WG-Model uses optical-flow routing and an object–background decomposition to handle different motion regimes.

### Motion index and regime routing

Dense Farneback optical flow (4 pyramid levels, 21×21 window, 5 iterations, polynomial
neighbourhood 5, σ = 1.2) is computed between consecutive frames. The motion index is the mean
flow magnitude inside and outside the region of interest, divided by a 10-pixel reference and
clipped to [0, 1]:

```
mi_target = clip(mean|F| in  region / 10, 0, 1)
mi_bg     = clip(mean|F| out region / 10, 0, 1)
```

With τ = 0.7, the regime is selected as

| condition | regime | meaning |
|---|---|---|
| `mi_target < τ` | SOSB | static object, static background |
| `mi_target ≥ τ`, `mi_bg < τ` | DOSB | dynamic object, static background |
| `mi_target ≥ τ`, `mi_bg ≥ τ` | DODB | dynamic object, dynamic background |

`static` describes low relative displacement between camera and scene as measured by optical flow. The generation path models appearance changes such as seasonality and urban expansion; the computed motion index determines expert selection.

The region of interest is derived from the flow magnitude field by threshold segmentation
(`thr = max(0.8 px, median + 3 × MAD)`, morphological closing + dilation, small-component removal);
a caller-supplied mask can be used instead via `--roi-dir`.

---

## Repository Structure

```
configs/                     Runtime configuration templates
  months_plan.json           Which months are real anchors and which come from generation
  ringmoworld.env.example    Environment variable template
  segments_example.json      Custom anchor-pair example for run_months.py
docs/                        Dataset documentation, pipeline notes, file manifests
external/ijepa/              WR-Model: JEPA-based representation training
                             (decoupled attention + hypergraph correlation module)
external/cogvideox_fun_training/
                             WG-Model LoRA training overlay (I-JEPA conditioning +
                             3-expert LoRA + launchers) for a pinned CogVideoX-Fun checkout
ringmoworld_wg/              WG-Model object–background decoupled generation:
                             frame decomposition, flow warping, motion state,
                             motion index, regime router, LoRA experts
scripts/
  preprocess/
    step1_downsample.py      Downsample and tile raw optical imagery
    step2_diagnose.py        Cloud score, radiometric stats, co-registration check
    step3_harmonize.py       Radiometric harmonization across dates
    build_i2v512.py          Build the prediction clips + resampled I-JEPA feature index
  inference/
    run_months.py            Temporal interpolation (anchor-conditioned generation)
    run_prediction.py        Video prediction with three-expert LoRA routing
    motion_router.py         Motion index computation and regime routing
    ijepa_cond.py            Training-consistent condition splice (3072 text + 1024 I-JEPA)
  postprocess/
    select_frames.py         Pick the monthly frames from out/ into gen/
    step4_assemble.py        Monthly product assembly
    step5_video.py           Annotated video export
    step6_raw.py             Raw video export
  run_all.sh                 End-to-end entry point (preprocess → inference → products)
src/                         Anchor images supplied by the user (not tracked)
tools/
  patch_videox_fun.py        Install MultiExpertLoRA into CogVideoX-Fun
  make_manifest.py           Build / verify file manifests with sha256 checksums
  check_env.py               Compare installed versions against requirements-lock.txt
  extract_ijepa.py           Extract WR-Model features from videos / images
  check_jepa_meta.py         Preflight the training manifest + feature shapes before training
  eval_interpolation.py      Interpolation protocol metrics (PSNR / SSIM / MAE / FID / FVD)
requirements.txt             Dependencies
requirements-lock.txt        Pinned environment
```

---

## Installation

### Prerequisites

- Python ≥ 3.10
- Preprocessing and postprocessing run on CPU.
- Inference requires a CUDA GPU with PyTorch 2.5.1+cu121 and diffusers 0.31.0.

### Core dependencies

Run the following commands from `modules/ringmoworld/`.

```bash
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

`requirements-lock.txt` pins the inference environment. Verify yours against it with:

```bash
python tools/check_env.py            # compare installed versions with the lock file
python tools/check_env.py --freeze   # print a pip-freeze snippet to paste back
```

### CogVideoX-Fun (required for inference and training)

Training and inference use the `cogvideox` interfaces and `from_pretrained_2d` loading method from CogVideoX-Fun commit `6c39567168`.

```bash
git clone https://github.com/aigc-apps/VideoX-Fun.git /path/to/CogVideoX-Fun
git -C /path/to/CogVideoX-Fun checkout 6c39567168
export COGVIDEOX_FUN_ROOT=/path/to/CogVideoX-Fun
pip install -r "$COGVIDEOX_FUN_ROOT/requirements.txt"
python tools/patch_videox_fun.py "$COGVIDEOX_FUN_ROOT"     # installs MultiExpertLoRA
```

For LoRA training, install `deepspeed` and copy the training overlay:

```bash
pip install deepspeed
cp -r external/cogvideox_fun_training/overlay/* "$COGVIDEOX_FUN_ROOT/"
```

### Model weights

Temporal generation uses local CogVideoX-Fun base weights and a task LoRA. Prediction with WR-Model conditioning also requires the WR checkpoint for feature extraction. Project-trained weights are configured separately; see [Code and model access](../../docs/release-status.md).

Obtain the **CogVideoX-Fun-V1.1-2b-InP** base model from either publisher page:

| Source | Link |
|--------|------|
| Hugging Face | [alibaba-pai/CogVideoX-Fun-V1.1-2b-InP](https://huggingface.co/alibaba-pai/CogVideoX-Fun-V1.1-2b-InP) |
| ModelScope | [PAI-Diffusion/CogVideoX-Fun-V1.1-2b-InP](https://modelscope.cn/models/PAI-Diffusion/CogVideoX-Fun-V1.1-2b-InP) |

The inference scripts read `MODEL_DIR` (default
`$COGVIDEOX_FUN_ROOT/models/Diffusion_Transformer/CogVideoX-Fun-V1.1-2b-InP`). Place the base model there or set `MODEL_DIR` in `configs/ringmoworld.env`. Set `LORA_PATH` to the task LoRA checkpoint.

`run_prediction.py --num-experts 3` expects a three-expert checkpoint (`expert0.` / `expert1.` /
`expert2.` key prefixes, 2205 keys = 735 × 3). The script verifies the loaded-key count and the
non-zero `lora_up` modules before running, and derives `rank` / `alpha` from the checkpoint.

WR-Model weights (`jepa-latest.pth.tar`) are loaded by `tools/extract_ijepa.py --ckpt`. The [file manifest](docs/manifests/README.md) records the experimental model directory, including its task LoRA.

---

## Data Preparation

Preprocessing scripts auto-discover acquisition dates from filenames matching `\d{8}`.

```bash
cp configs/ringmoworld.env.example configs/ringmoworld.env
source configs/ringmoworld.env

python scripts/preprocess/step1_downsample.py     # raw TIFs → work/<date>_<WORK_SIZE>.png
python scripts/preprocess/step2_diagnose.py       # cloud score, radiometric stats, co-registration
python scripts/preprocess/step3_harmonize.py      # harmonized work/<date>_<2×WORK_SIZE>h.png
```

| Variable | Default | Description |
|----------|---------|-------------|
| `OPTICAL_TIF_DIR` | — | Directory of raw optical TIFs |
| `WORK_SIZE` | `1024` | Working resolution (px), multiple of 16 |
| `REF_DATE` | last date | Reference date for co-registration |
| `TARGET_SPAN` | `190` | Target dynamic range for harmonization |

For the WR-Model training data and the WG-Model LoRA training set, see
[docs/datasets.md](docs/datasets.md).

---

## Usage

### Future Prediction (WG-Model)

```bash
COGVIDEOX_FUN_ROOT=/path/to/CogVideoX-Fun \
CUDA_VISIBLE_DEVICES=0 \
python scripts/inference/run_prediction.py \
    --ckpt /path/to/lora.safetensors \
    --num-experts 3 \
    --ijepa-feat-dir /path/to/vjepa_feat \
    --data-root /path/to/dataset
```

Two protocols are available via `--protocol`:

| protocol | frames | resolution | expert routing |
|---|---|---|---|
| `paper` (default) | 4 in → 4 out | 256² | motion index (`--routing motion-index`) |
| `i2v512` | 4 in → 5 out | 512² | directory name (`--routing dirname`) |

`--data-root` expects subdirectories `SOSB_<res>/`, `DOSB_<res>/`, `DODB_<res>/`, each containing
sequence folders `<seq>/{1..N}.jpg` (suffix follows `build_i2v512.py --res`). With
`--routing motion-index`, the directory names locate sequences and the computed motion index selects the expert.

Conditioning matches training (`3072 text + 1024 I-JEPA`); `--ijepa-feat-dir` is required unless
`--allow-no-ijepa` is passed explicitly for a text-only ablation.

### Temporal Interpolation (WG-Model, urban expansion)

Two observed frames condition a 45-frame sequence.

```bash
# Built-in Chengdu demo
COGVIDEOX_FUN_ROOT=/path/to/CogVideoX-Fun \
CUDA_VISIBLE_DEVICES=0 S=1024 VTILE=1 SEQOFF=1 \
python scripts/inference/run_months.py --steps 50 --seed 43

# Custom anchor pair
python scripts/inference/run_months.py --segments configs/segments_example.json
```

Place anchor PNGs named by acquisition date (e.g. `20200229.png`) in `src/` or set `DATA_DIR`.
See [src/README.md](src/README.md).

### Monthly product generation

`scripts/run_all.sh` chains every stage: preprocessing, anchor staging, inference, frame
selection, and monthly product assembly.

```bash
cp configs/ringmoworld.env.example configs/ringmoworld.env   # then edit the paths
bash scripts/run_all.sh --dry-run                            # inspect first
bash scripts/run_all.sh                                      # full run
bash scripts/run_all.sh --skip-preprocess                    # reuse existing work/
bash scripts/run_all.sh --with-prediction                    # also run the prediction branch
```

Outputs land in `out/` (raw 45-frame sequences), `gen/` (the frames used by the monthly
product), and `outputs/` (`monthly_optical/<year>-01…12.png`, the 4×3 sheet, and the two MP4s).
Frame indices are computed from `configs/months_plan.json`; `python
scripts/postprocess/select_frames.py --verify-step4` checks that they match what
`step4_assemble.py` reads.

### WR-Model pretraining

See [external/ijepa/README.md](external/ijepa/README.md).

### LoRA training

See [external/cogvideox_fun_training/README.md](external/cogvideox_fun_training/README.md) for
the I-JEPA conditioning path, the three-expert LoRA, and the five launchers.

---

## Citation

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

## License

This module is licensed under [CC BY-NC 4.0](LICENSE). See [NOTICE](NOTICE) for third-party
components:

- `external/ijepa/` — derived from Meta's I-JEPA codebase (Meta Platforms, CC BY-NC 4.0)
- CogVideoX-Fun / VideoX-Fun — external dependency (Alibaba PAI, Apache 2.0); model weights
  subject to the [CogVideoX Model License](https://huggingface.co/THUDM/CogVideoX-2b/blob/main/LICENSE)

---

## Acknowledgment

This work builds on Meta's [I-JEPA](https://github.com/facebookresearch/ijepa) codebase and
[CogVideoX-Fun / VideoX-Fun](https://github.com/aigc-apps/VideoX-Fun) (Alibaba PAI). We thank the
authors for open-sourcing their code.
