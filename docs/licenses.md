# Licenses and Third-Party Attribution

Each component's license and copyright notices govern the corresponding material. [License scope](license-scope.md) maps these records to directories and files.

## Code licenses

| Component | Imported revision | License and attribution |
| --- | --- | --- |
| [RingMo-World](../modules/ringmoworld/README.md) | `15d17f6cf95fda2eb5c12ff7958f3ef248cfad5e` | [CC BY-NC 4.0](../modules/ringmoworld/LICENSE), [original NOTICE](../modules/ringmoworld/NOTICE), and [I-JEPA license](../modules/ringmoworld/external/ijepa/LICENSE) |
| [TerraWorld](../modules/terraworld/README.md) | `cdaeb2290e9ca7cdd9260e676195c8f8131b5881` | [Apache 2.0 in super_resolution/](../modules/terraworld/super_resolution/LICENSE) and [OminiControl source record](../third-party/OMINICONTROL-SOURCE.md) |
| [PDA++](../modules/pda_plus/README.md) | `8513861c97150fabb498df1656e170bcdb08ff0e` | [Apache 2.0 in generation/](../modules/pda_plus/generation/LICENSE.md) and [SAM License for Meta SAM materials](../modules/pda_plus/Plan/sam3/LICENSE) |

The imported TerraWorld and PDA++ snapshots contain directory-level license files and no module-root license. Project-specific additions outside the recorded terms are listed in [License scope](license-scope.md#other-project-material).

## Temporal modeling dependencies

**I-JEPA** is adapted from [Meta's repository](https://github.com/facebookresearch/ijepa) under CC BY-NC 4.0. Its license and attribution remain in `modules/ringmoworld/external/ijepa/` and the component's [NOTICE](../modules/ringmoworld/NOTICE).

**CogVideoX-Fun / VideoX-Fun** comes from [Alibaba PAI](https://github.com/aigc-apps/VideoX-Fun) under Apache 2.0. The [training overlay](../modules/ringmoworld/external/cogvideox_fun_training/README.md) records upstream revision `6c39567168`, source patches, and additional implementation files. The [license at that revision](https://github.com/aigc-apps/VideoX-Fun/blob/6c39567168/LICENSE) is retained in [VIDEOX-FUN-LICENSE.txt](../third-party/VIDEOX-FUN-LICENSE.txt). Setup uses a separate upstream checkout.

CogVideoX-Fun model weights follow the selected model revision's terms. The [2B model card](https://huggingface.co/alibaba-pai/CogVideoX-Fun-V1.1-2b-InP) identifies the 2B Transformer and VAE as Apache 2.0 and the 5B Transformer under the CogVideoX license. Use the terms accompanying the downloaded model files.

## Image generation dependencies

The TerraWorld `super_resolution/LICENSE` retains Apache 2.0 and `Copyright [2024] [Zhenxiong Tan]`. The same text is stored in [OMINICONTROL-LICENSE.txt](../third-party/OMINICONTROL-LICENSE.txt).

Ten training examples under `translation/omini/train_flux/` and `inpaint/omini/train_flux/` match [OminiControl revision `21e7d8203ffb609c470a0719494e147097ae562f`](https://github.com/Yuanshi9815/OminiControl/tree/21e7d8203ffb609c470a0719494e147097ae562f) byte for byte. The pipelines and trainers also retain OminiControl implementations with task-specific modifications. The [source record](../third-party/OMINICONTROL-SOURCE.md) provides the matching files, hashes, and modified definitions. This revision serves as the source-comparison reference.

TerraWorld's external FLUX.1-dev assets and task checkpoints follow their own distribution terms. Resource paths are documented in the [module README](../modules/terraworld/README.md).

## Object insertion dependencies

The [planning implementation](../modules/pda_plus/Plan/README.md) uses [SegEarth-OV-3](https://github.com/earth-insights/SegEarth-OV-3) and bundled SAM3 source. The 175 originally imported SAM3 source/resource files match SegEarth subtree `68b1c68e0301c5a1f82e682dadcff6872ab847d8`. Of these, 167 match Meta SAM3 revision `e0e2968a179fdab2ec6ad497320bae4a4e297a02` byte for byte, and eight contain SegEarth modifications.

Meta's **SAM License**, dated November 19, 2025, is retained at [Plan/sam3/LICENSE](../modules/pda_plus/Plan/sam3/LICENSE). Its Git blob is `00030caa37d1d1714b2eb0d7f55c50c5805ed4ce`. Copyright headers remain with the source files. The [source record](../third-party/SAM3-SEG-EARTH-SOURCE.md) documents the eight modified files, adapter implementation, and separate packaging metadata origin.

SegEarth's checked source history supplies no license grant for its additions. The adapter and modified files are recorded under [Other project material](license-scope.md#other-project-material).

The [generation implementation](../modules/pda_plus/generation/README.md) acknowledges [Black Forest Labs' FLUX.2](https://github.com/black-forest-labs/flux2). Its imported Apache 2.0 text remains at `generation/LICENSE.md`. Model weights, datasets, and LoRA checkpoints retain their separate distribution terms.

## Website and research materials

The website's template and dependency attribution is in [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md). Nerfies template adaptations use CC BY-SA 4.0; Bulma uses MIT and hls.js uses Apache 2.0. Their original notices are in [third-party/](../third-party/).

Research figures and video posters retain the rights of their respective owners. Sources are documented in [Research media](../assets/README.md). The root `LICENSE` indexes component terms; repository-specific material is listed in [License scope](license-scope.md).

## Source revisions

- [RingMo-World README](https://github.com/ybiu/RingMo-World/blob/15d17f6cf95fda2eb5c12ff7958f3ef248cfad5e/README.md) and [NOTICE](https://github.com/ybiu/RingMo-World/blob/15d17f6cf95fda2eb5c12ff7958f3ef248cfad5e/NOTICE)
- [TerraWorld source](https://github.com/lisheyu972/terraworld/tree/cdaeb2290e9ca7cdd9260e676195c8f8131b5881)
- [PDA++ source](https://github.com/lisheyu972/PDA_PLUS/tree/8513861c97150fabb498df1656e170bcdb08ff0e)
