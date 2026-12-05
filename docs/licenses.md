# Licenses and third-party attribution

License files and copyright notices are retained with their source code. The
table below identifies the terms supplied for each implementation.

## Code licenses

| Module | Imported revision | License material retained in this repository |
| --- | --- | --- |
| [RingMo-World](../modules/ringmoworld/README.md) | `15d17f6cf95fda2eb5c12ff7958f3ef248cfad5e` | [CC BY-NC 4.0 license](../modules/ringmoworld/LICENSE), [original NOTICE](../modules/ringmoworld/NOTICE), and [I-JEPA license](../modules/ringmoworld/external/ijepa/LICENSE) |
| [TerraWorld](../modules/terraworld/README.md) | `cdaeb2290e9ca7cdd9260e676195c8f8131b5881` | Apache License 2.0 text at [super_resolution/LICENSE](../modules/terraworld/super_resolution/LICENSE), plus a verified [OminiControl source record](../third-party/OMINICONTROL-SOURCE.md). The imported source has no root license file. |
| [PDA++](../modules/pda_plus/README.md) | `8513861c97150fabb498df1656e170bcdb08ff0e` | Apache License 2.0 text at [generation/LICENSE.md](../modules/pda_plus/generation/LICENSE.md), and the restored [SAM License](../modules/pda_plus/Plan/sam3/LICENSE) for Meta SAM materials. The imported source has no root license file. |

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

The **OminiControl** origin is now established for ten unchanged training example
files under `translation/omini/train_flux/` and `inpaint/omini/train_flux/`.
They are byte-identical to the corresponding files at
[`Yuanshi9815/OminiControl` revision `21e7d8203ffb609c470a0719494e147097ae562f`](https://github.com/Yuanshi9815/OminiControl/tree/21e7d8203ffb609c470a0719494e147097ae562f).
The pipelines and trainers in all three TerraWorld task directories also retain
identifiable OminiControl implementations with task-specific modifications.

The complete upstream Apache 2.0 text is retained in
[OMINICONTROL-LICENSE.txt](../third-party/OMINICONTROL-LICENSE.txt); it is
byte-identical to the existing `super_resolution/LICENSE`. The
[source record and file comparisons](../third-party/OMINICONTROL-SOURCE.md)
distinguish exact copies from modified files. This establishes the upstream
terms for the corresponding OminiControl material, not a blanket project
license for every TerraWorld addition. The comparison revision does not
establish the exact historical fork point.

The module's [README](../modules/terraworld/README.md) requires external FLUX.1-dev
model assets and task checkpoints. This inventory does not assign license terms
to those external assets.

### PDA++

The [planning README](../modules/pda_plus/Plan/README.md) acknowledges
[SegEarth-OV-3](https://github.com/earth-insights/SegEarth-OV-3) and identifies the
bundled `Plan/sam3/` directory as third-party SAM3 source. All 175 originally
imported files in that directory, excluding `pyproject.toml`, are byte-identical
to SegEarth's `sam3/` subtree `68b1c68e0301c5a1f82e682dadcff6872ab847d8`,
which is unchanged across the 21 checked upstream commits.

Of those files, 167 are byte-identical to Meta SAM3 revision
`e0e2968a179fdab2ec6ad497320bae4a4e297a02`; eight contain changes already
present in SegEarth. Meta's **SAM License**, last updated November 19, 2025,
has been restored unchanged in
[`Plan/sam3/LICENSE`](../modules/pda_plus/Plan/sam3/LICENSE). Its Git blob
`00030caa37d1d1714b2eb0d7f55c50c5805ed4ce` matches the license supplied
with that source revision and Meta's initial release. Existing copyright
headers remain intact; the compared upstream snapshots contain no separate
NOTICE file.

The imported [`pyproject.toml`](../modules/pda_plus/Plan/sam3/pyproject.toml)
separately matches Meta revision `5eb25fb54b70ec0cb16f949289053be091e16705`.
Its inaccurate MIT classifier has been removed; the reference to `LICENSE`
and all dependency/build settings are retained. The
[source record and per-file hashes](../third-party/SAM3-SEG-EARTH-SOURCE.md)
document the exact matches, eight modified files, and metadata correction.

Restoring Meta's license does not establish a separate license grant for
SegEarth's additions. No license text or README license grant was found in the
checked SegEarth history. The local `segearthov3_segmentor.py` is a modified
SegEarth adapter; its precise source commit was not recorded. Permission and
applicable terms for that adapter and SegEarth's changes to SAM3 remain to be
confirmed with the relevant rights holders.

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
files whose licensing scope remains unresolved. The [file-scope decision record](license-scope.md) identifies the concrete directories and information still needed.

## Outstanding license records

The following records remain to be completed by the relevant maintainers:

1. The copyright ownership and intended terms for TerraWorld task-specific
   additions and other code not covered by an established source record.
   The confirmed OminiControl portions retain Apache 2.0.
2. The intended license scope for PDA++ planning and other code outside the
   retained `generation/LICENSE.md` material.
3. Permission and applicable terms for the SegEarth-OV-3 adapter and its changes
   to the eight identified SAM3 files; the adapter's precise source commit also
   remains unrecorded. Meta's original SAM license and the bundled source
   correspondence are now documented.
4. The license and distribution terms for each task checkpoint when a checkpoint
   is added to the release's download list.
5. The copyright ownership, file scope, and intended license for original
   integration scripts and documentation not covered by the existing component
   or website-template terms.

Preserve existing notices when these records are completed. Record any new
license decision against its specific files and revision. See the [file-scope decision record](license-scope.md) for the affected paths.

## Source records

Research figures and video posters are documented in [Research media](../assets/README.md).
They retain the attribution and rights of their original project materials.

- [RingMo-World README at the imported revision](https://github.com/ybiu/RingMo-World/blob/15d17f6cf95fda2eb5c12ff7958f3ef248cfad5e/README.md)
- [RingMo-World NOTICE at the imported revision](https://github.com/ybiu/RingMo-World/blob/15d17f6cf95fda2eb5c12ff7958f3ef248cfad5e/NOTICE)
- [TerraWorld source at the imported revision](https://github.com/lisheyu972/terraworld/tree/cdaeb2290e9ca7cdd9260e676195c8f8131b5881)
- [PDA++ source at the imported revision](https://github.com/lisheyu972/PDA_PLUS/tree/8513861c97150fabb498df1656e170bcdb08ff0e)

## Project website

The website retains its separate template and dependency notices in [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md). Applicable Nerfies template adaptations retain CC BY-SA 4.0; Bulma and hls.js retain their MIT and Apache 2.0 notices in [third-party/](../third-party/). Consolidating the website and research code does not change those existing terms.
