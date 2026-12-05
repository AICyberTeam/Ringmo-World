# Object Insertion

[![arXiv](https://img.shields.io/badge/arXiv-2609.18329-b31b1b.svg)](https://arxiv.org/abs/2609.18329)
[![Paper](https://img.shields.io/badge/Paper-PDF-blue.svg)](https://arxiv.org/pdf/2609.18329v2)
[![ICML 2026](https://img.shields.io/badge/ICML-2026-4b44ce.svg)](https://proceedings.mlr.press/v306/hou26a.html)

This module provides the optical Object Insertion workflow in RingMo-World. Its method is described in:

> **PDA++: Field-Aligned Planning and Scene-Adaptive Insertion in Remote Sensing**  
> Xianchi Dong, Yingyan Hou, Chao Ren, Wanxuan Lu, Zihan Wei, Hongfeng Yu, Yixiao Wang, Chubo Deng, and Xian Sun  
> **arXiv:2609.18329**, 2026

PDA++ extends the ICML 2026 paper:

> **Plan, Decouple, Assimilate: Physics-Aware Object Insertion in Remote Sensing Imagery**  
> Yingyan Hou, Xianchi Dong, Chao Ren, Wanxuan Lu, Zihan Wei, Hongfeng Yu, Yixiao Wang, and Xian Sun  
> *Proceedings of the 43rd International Conference on Machine Learning*, PMLR 306:44067–44086, 2026.

**Conference paper:** [PMLR](https://proceedings.mlr.press/v306/hou26a.html)

---

## Overview

PDA++ inserts a reference object into a remote sensing image at a scene-compatible pose. The Plan–Decouple–Assimilate process uses an affordance field to select placement, constructs a pose-conditioned background and aligns local appearance with the surrounding scene.

## Implementation

| Directory | Function | Guide |
| --- | --- | --- |
| `Plan/` | Field-aligned planning and pose generation using SegEarth-OV-3 and SAM3 | [Planning](Plan/README.md) |
| `generation/` | FLUX.2 LoRA training and latent MATA inference for optical object insertion | [Generation](generation/README.md) |

Environment setup, input preparation and commands are in the [Object Insertion guide](../../docs/quickstart.md#object-insertion).

## Citation

PDA++:

```bibtex
@misc{dong2026pdafieldalignedplanningsceneadaptive,
      title={PDA++: Field-Aligned Planning and Scene-Adaptive Insertion in Remote Sensing}, 
      author={Xianchi Dong and Yingyan Hou and Chao Ren and Wanxuan Lu and Zihan Wei and Hongfeng Yu and Yixiao Wang and Chubo Deng and Xian Sun},
      year={2026},
      eprint={2609.18329},
      archivePrefix={arXiv},
      primaryClass={cs.CV},
      url={https://arxiv.org/abs/2609.18329},
}
```

PDA:

```bibtex
@inproceedings{pmlr-v306-hou26a,
  title     = {Plan, Decouple, Assimilate: Physics-Aware Object Insertion in Remote Sensing Imagery},
  author    = {Hou, Yingyan and Dong, Xianchi and Ren, Chao and Lu, Wanxuan and
               Wei, Zihan and Yu, Hongfeng and Wang, Yixiao and Sun, Xian},
  booktitle = {Proceedings of the 43rd International Conference on Machine Learning},
  pages     = {44067--44086},
  year      = {2026},
  volume    = {306},
  series    = {Proceedings of Machine Learning Research},
  publisher = {PMLR},
  url       = {https://proceedings.mlr.press/v306/hou26a.html}
}
```

---

## Acknowledgements

Planning builds on [SegEarth-OV-3](https://github.com/earth-insights/SegEarth-OV-3). Image generation uses the [FLUX.2 implementation](https://github.com/black-forest-labs/flux2) from Black Forest Labs. Source and license records are listed in [Licenses and attribution](../../docs/licenses.md).
