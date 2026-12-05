# OminiControl source and license record

Source: [Yuanshi9815/OminiControl](https://github.com/Yuanshi9815/OminiControl).

Verified comparison revision: [`21e7d8203ffb609c470a0719494e147097ae562f`](https://github.com/Yuanshi9815/OminiControl/tree/21e7d8203ffb609c470a0719494e147097ae562f), checked 2026-12-05. This is a reference for the comparisons below; the exact historical fork point used by TerraWorld has not been established.

The complete upstream [Apache License 2.0 text](OMINICONTROL-LICENSE.txt), including `Copyright [2024] [Zhenxiong Tan]`, is preserved byte-for-byte. Its Git blob is `7b2de994465d5d0c1f37fc6aecd065f8849ed2d8`. The existing `modules/terraworld/super_resolution/LICENSE` has the same bytes.

## Confirmed identical source files

Each of the following five paths is byte-identical to the corresponding file at the pinned upstream revision, in both `modules/terraworld/translation/` and `modules/terraworld/inpaint/` (ten local files in total):

| Path relative to each task directory | Upstream Git blob |
| --- | --- |
| `omini/train_flux/train_custom.py` | `0450ea5d602776c1229b87dbb96e0169de325213` |
| `omini/train_flux/train_multi_condition.py` | `73dde88b31ade48e8c9f0b7980b5e2219bfc116d` |
| `omini/train_flux/train_spatial_alignment.py` | `5ffd4573a3f0e670ebef6fa587223ae38644772e` |
| `omini/train_flux/train_subject.py` | `033edfa92edd4a80d5a58e81abb36a28f13f862c` |
| `omini/train_flux/train_token_integration.py` | `6dd315ec0cc983376aea9edf9a4b06537cbb539e` |

## Modified implementations

The `omini/pipeline/flux_omini.py` and `omini/train_flux/trainer.py` files in the translation, inpainting, and super-resolution directories retain identifiable OminiControl implementations and contain changes for the corresponding tasks. They are not byte-identical copies. For example, the translation and inpainting pipelines retain the same `seed_everything`, `clip_hidden_states`, and `convert_to_condition` definitions; their trainers retain `get_rank`, `get_config`, and `init_wandb`. The super-resolution pipeline also retains the same `encode_images` and `Condition` definitions.

[The comparison manifest](ominicontrol-provenance.json) records upstream and local Git blob hashes, exact-file matches, and matching top-level Python definitions. The definition comparison ignores source positions. It is evidence of retained source, not a complete analysis of every modified function.

The upstream portions retain Apache 2.0 and the original attribution. The manuscript-specific additions and other TerraWorld files still require an explicit project license scope. This source record does not assign Apache 2.0 to all TerraWorld code or change the terms of FLUX models, datasets, or task checkpoints.
