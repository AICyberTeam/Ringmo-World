# License Scope

The repository uses component-specific licenses. This table maps the recorded terms to their files; full attribution and source revisions are in [Licenses and attribution](licenses.md).

## Recorded licenses

| Files or material | Applicable record |
| --- | --- |
| `modules/ringmoworld/` | [CC BY-NC 4.0](../modules/ringmoworld/LICENSE), with component and dependency scope in the [original NOTICE](../modules/ringmoworld/NOTICE) |
| `modules/ringmoworld/external/ijepa/` | [I-JEPA CC BY-NC 4.0 license](../modules/ringmoworld/external/ijepa/LICENSE) |
| VideoX-Fun source used by the temporal training overlay | [Apache 2.0](../third-party/VIDEOX-FUN-LICENSE.txt); revision and modifications in the [overlay README](../modules/ringmoworld/external/cogvideox_fun_training/README.md) |
| `modules/terraworld/super_resolution/` | Retained [Apache 2.0 license](../modules/terraworld/super_resolution/LICENSE) |
| OminiControl source retained in TerraWorld | [Apache 2.0](../third-party/OMINICONTROL-LICENSE.txt); file correspondence in the [source record](../third-party/OMINICONTROL-SOURCE.md) |
| `modules/pda_plus/generation/` | Retained [Apache 2.0 license](../modules/pda_plus/generation/LICENSE.md) |
| Meta SAM materials in `modules/pda_plus/Plan/sam3/` | [SAM License](../modules/pda_plus/Plan/sam3/LICENSE); file correspondence in the [source record](../third-party/SAM3-SEG-EARTH-SOURCE.md) |
| Nerfies website-template adaptations | [CC BY-SA 4.0](../THIRD_PARTY_NOTICES.md#nerfies-website-template) |
| Bulma and hls.js | [MIT](../third-party/BULMA-LICENSE.txt) and [Apache 2.0](../third-party/HLSJS-LICENSE.txt), respectively |

## Other project material

The following material has no separate project-specific license grant recorded in this repository. Rights remain with the corresponding copyright holders.

| Material | Source and scope |
| --- | --- |
| TerraWorld task-specific additions outside the recorded upstream terms | `translation/`, `inpaint/`, module-level configuration tools and documentation; includes the repository's cross-season inference script and launcher |
| PDA++ planning additions | `Plan/batch_Seg_AAP.py`, the SegEarth adapter, and the eight modified SAM3 files identified in the [source record](../third-party/SAM3-SEG-EARTH-SOURCE.md) |
| Repository integration and documentation | `scripts/render_prediction_figure.cjs`, root README files, and repository-specific `docs/` content outside existing source or template terms |

## Models and research materials

Project-trained checkpoints are configured from local files and are not distributed with this repository. Base models, datasets, and externally obtained checkpoints follow their respective distribution terms. Expected local resources are listed in [Models and data](models.md).

Research images, papers, and videos retain the rights of their respective owners. [Research media](../assets/README.md) records the source materials.
