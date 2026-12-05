# Licenses and third-party attribution

License files and copyright notices are retained with their source code. The
table below identifies the terms supplied for each implementation.

## Code licenses

| Module | Imported revision | License material retained in this repository |
| --- | --- | --- |
| [RingMo-World](../modules/ringmoworld/README.md) | `15d17f6cf95fda2eb5c12ff7958f3ef248cfad5e` | [CC BY-NC 4.0 license](../modules/ringmoworld/LICENSE), [original NOTICE](../modules/ringmoworld/NOTICE), and [I-JEPA license](../modules/ringmoworld/external/ijepa/LICENSE) |
| [TerraWorld](../modules/terraworld/README.md) | `cdaeb2290e9ca7cdd9260e676195c8f8131b5881` | Apache License 2.0 text at [super_resolution/LICENSE](../modules/terraworld/super_resolution/LICENSE). The imported source has no root license file. |
| [PDA++](../modules/pda_plus/README.md) | `8513861c97150fabb498df1656e170bcdb08ff0e` | Apache License 2.0 text at [generation/LICENSE.md](../modules/pda_plus/generation/LICENSE.md). The imported source has no root license file. |

The license files in `super_resolution/` and `generation/` apply within their
stated scope. The source records below identify the remaining license material.

## Third-party components

### RingMo-World

Component and upstream license records, alongside the retained
[original NOTICE](../modules/ringmoworld/NOTICE):

- **I-JEPA**, adapted from [Meta's source repository](https://github.com/facebookresearch/ijepa),
  under CC BY-NC 4.0. Its original license remains in
  `modules/ringmoworld/external/ijepa/LICENSE`.
- **CogVideoX-Fun / VideoX-Fun**, from
  [Alibaba PAI](https://github.com/aigc-apps/VideoX-Fun), under Apache License 2.0.
  The included [training overlay](../modules/ringmoworld/external/cogvideox_fun_training/README.md)
  records upstream revision `6c39567168`, patches to training and dataset files,
  and additional implementation files. The full upstream checkout is obtained
  separately. Its [license at that revision](https://github.com/aigc-apps/VideoX-Fun/blob/6c39567168/LICENSE)
  is retained in [third-party/VIDEOX-FUN-LICENSE.txt](../third-party/VIDEOX-FUN-LICENSE.txt)
  for the upstream portions used by the overlay. The overlay README and diff
  files record the modifications.
- **CogVideoX-Fun model weights** follow the terms of the selected model and
  revision. The linked [2B model card](https://huggingface.co/alibaba-pai/CogVideoX-Fun-V1.1-2b-InP)
  identifies the CogVideoX-2B Transformer and VAE as Apache 2.0 and separately
  identifies the 5B Transformer's CogVideoX license. Check the files and terms
  accompanying the exact downloaded revision. The original component NOTICE
  remains as an imported source record; its general reference to the CogVideoX
  model license does not distinguish these model variants.

### TerraWorld

The retained `super_resolution/LICENSE` contains the Apache License 2.0 text and
the attribution `Copyright [2024] [Zhenxiong Tan]`. That file is preserved as
supplied. The imported source does not include a root license covering the other
TerraWorld directories.

The module's [README](../modules/terraworld/README.md) requires external FLUX.1-dev
model assets and task checkpoints. This inventory does not assign license terms
to those external assets.

### PDA++

The [planning README](../modules/pda_plus/Plan/README.md) acknowledges
[SegEarth-OV-3](https://github.com/earth-insights/SegEarth-OV-3) and identifies the
bundled `Plan/sam3/` directory as third-party SAM3 source. SAM3 files retain their
Meta copyright headers.

At the imported revision,
[`Plan/sam3/pyproject.toml`](../modules/pda_plus/Plan/sam3/pyproject.toml) references
a file named `LICENSE`, but `Plan/sam3/LICENSE` is absent from the imported tree.
The package metadata also contains a license classifier. That classifier is not
used here to supply or reconstruct the missing license text. The matching
upstream revision and its license material still need to be established.

The [generation README](../modules/pda_plus/generation/README.md) acknowledges
[Black Forest Labs' FLUX.2 implementation](https://github.com/black-forest-labs/flux2).
The original `generation/LICENSE.md` is preserved with the imported code.
Datasets, base-model weights, and LoRA checkpoints are obtained separately; their
terms are not changed by the consolidation.

## Repository-specific files

The root LICENSE is a component index. An explicit license scope for original
integration scripts and documentation, including `scripts/render_prediction_figure.cjs`,
has not yet been recorded. The existing website-template terms continue to apply
to the corresponding adaptations. This inventory does not assign new terms to
files whose licensing scope remains unresolved.

## Outstanding license records

The following records remain to be completed by the relevant maintainers:

1. The intended license scope for TerraWorld code outside the retained
   `super_resolution/LICENSE` material.
2. The intended license scope for PDA++ planning and other code outside the
   retained `generation/LICENSE.md` material.
3. The source revision and corresponding license/attribution files for the
   bundled SAM3 source and SegEarth-OV-3-derived code.
4. The license and distribution terms for each task checkpoint when a checkpoint
   is added to the release's download list.
5. The copyright ownership, file scope, and intended license for original
   integration scripts and documentation not covered by the existing component
   or website-template terms.

Preserve existing notices when these records are completed. Record any new
license decision against its specific files and revision.

## Source records

Research figures and video posters are documented in [Research media](../assets/README.md).
They retain the attribution and rights of their original project materials.

- [RingMo-World README at the imported revision](https://github.com/ybiu/RingMo-World/blob/15d17f6cf95fda2eb5c12ff7958f3ef248cfad5e/README.md)
- [RingMo-World NOTICE at the imported revision](https://github.com/ybiu/RingMo-World/blob/15d17f6cf95fda2eb5c12ff7958f3ef248cfad5e/NOTICE)
- [TerraWorld source at the imported revision](https://github.com/lisheyu972/terraworld/tree/cdaeb2290e9ca7cdd9260e676195c8f8131b5881)
- [PDA++ source at the imported revision](https://github.com/lisheyu972/PDA_PLUS/tree/8513861c97150fabb498df1656e170bcdb08ff0e)

## Project website

The website retains its separate template and dependency notices in [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md). Applicable Nerfies template adaptations retain CC BY-SA 4.0; Bulma and hls.js retain their MIT and Apache 2.0 notices in [third-party/](../third-party/). Consolidating the website and research code does not change those existing terms.
