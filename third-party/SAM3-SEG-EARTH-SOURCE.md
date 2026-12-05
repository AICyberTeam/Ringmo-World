# SAM3 and SegEarth-OV-3 source records

Verified on 2026-12-05. This document records source correspondence and retained
license material; it does not grant rights to third-party additions.

The original PDA++ snapshot is
[`8513861c97150fabb498df1656e170bcdb08ff0e`](https://github.com/lisheyu972/PDA_PLUS/tree/8513861c97150fabb498df1656e170bcdb08ff0e).
The [planning README](../modules/pda_plus/Plan/README.md) acknowledges
SegEarth-OV-3 and its bundled SAM3 source. Per-file Git blob hashes are recorded
in [SAM3-SEG-EARTH-SOURCE.json](SAM3-SEG-EARTH-SOURCE.json).

## Bundled SAM3: exact intermediate source

All **175 files** originally imported into `modules/pda_plus/Plan/sam3/`, excluding
`pyproject.toml`, are byte-identical to `sam3/` in
[SegEarth-OV-3's initial commit](https://github.com/earth-insights/SegEarth-OV-3/tree/8832935c15f70f0616f30afea2ee9418f9236051/sam3).
The compared directory has exactly the same file set.

| SegEarth record | Commit | Root tree |
| --- | --- | --- |
| Initial commit, 2025-12-10 | `8832935c15f70f0616f30afea2ee9418f9236051` | `b070cfa8b130a686ed48820e276eec1cfc5a8155` |
| Audited main, 2026-04-24 | `87e5cc18c8bc9c0b4713b975587281ac1c97c79a` | `ede606af73273e931c9be3c3ddcb212f88c2029d` |

The `sam3/` subtree is
`68b1c68e0301c5a1f82e682dadcff6872ab847d8` in all 21 commits reachable
from that audited main revision. This identifies the exact supplied file
version, but does not identify which of those equivalent commits PDA++ used.

## Meta source and restored license

Comparing those 175 files with
[Meta SAM3 revision `e0e2968a179fdab2ec6ad497320bae4a4e297a02`](https://github.com/facebookresearch/sam3/tree/e0e2968a179fdab2ec6ad497320bae4a4e297a02)
gives **167 byte-identical files and 8 modified files**. The tokenizer vocabulary
is unchanged but moved from the upstream root `assets/` directory into
`sam3/assets/`. Six upstream files under `sam3/train/data/` were not included.

The eight differing files already have these changes in the initial SegEarth
snapshot; this repository's consolidation did not introduce them:

| Path within `sam3/` | Observed difference from the Meta comparison revision |
| --- | --- |
| `model/decoder.py` | Added tensor-shape comments. |
| `model/geometry_encoders.py` | Added tensor-shape comments. |
| `model/maskformer_segmentation.py` | Added tensor-shape comments. |
| `model/vl_combiner.py` | Added tensor-shape comments. |
| `model/sam3_image.py` | Changed the `BatchedDatapoint` import from `train.data.collator` to `model.data_misc`; added tensor-shape comments. |
| `model/sam3_tracker_base.py` | Changed the same `BatchedDatapoint` import. |
| `model/sam3_image_processor.py` | Added semantic-mask interpolation and `semantic_mask_logits`, `presence_score`, and `object_score` outputs; added comments. |
| `visualization_utils.py` | Commented out bounding-box drawing in `plot_results` and added saving to `./figs/test.png`. |

This Meta revision is a verified comparison baseline, not a claim that the
entire bundled directory is an unmodified checkout of one Meta commit.

Meta's [LICENSE at that revision](https://github.com/facebookresearch/sam3/blob/e0e2968a179fdab2ec6ad497320bae4a4e297a02/LICENSE)
is the **SAM License, last updated November 19, 2025**. Its full, unchanged text
has been restored at
[`modules/pda_plus/Plan/sam3/LICENSE`](../modules/pda_plus/Plan/sam3/LICENSE).

- Git blob: `00030caa37d1d1714b2eb0d7f55c50c5805ed4ce`; size: 7,353 bytes.
- The same license blob is present in Meta's initial commit
  `a13e358df479a80938c8bfed0e0754bea8fdb277`, the comparison revision, and
  audited main `31cb7e624e4fe95301b1be1d4e809111593d2e45`.
- The upstream LICENSE-path history at the audited main contains only the
  initial addition. This restoration uses the text supplied with the early
  source, not a substituted later license.
- No separate upstream `NOTICE` file was present in the compared Meta or
  SegEarth snapshots. Existing file-level copyright notices remain intact.

The SAM License governs the Meta SAM Materials within its stated scope.
Restoring it **does not establish a separate license grant from SegEarth's
contributors** for their additions or the adapter described below.

### Packaging metadata correction

The imported `Plan/sam3/pyproject.toml` is byte-identical to Meta's root
[`pyproject.toml` at revision `5eb25fb54b70ec0cb16f949289053be091e16705`](https://github.com/facebookresearch/sam3/blob/5eb25fb54b70ec0cb16f949289053be091e16705/pyproject.toml)
(blob `9df1b678079348544ba585fe293533d063dd81b8`); this file is absent from
SegEarth's `sam3/` directory. It therefore has a separately identified source
version.

That upstream metadata includes an MIT classifier despite referring to the SAM
License file. This repository removes only the inaccurate classifier
`License :: OSI Approved :: MIT License`, retains
`license = {file = "LICENSE"}`, and leaves dependencies and build settings
unchanged. This corrects package metadata without changing license terms.

## SegEarth adapter and unresolved permission

The local
[`segearthov3_segmentor.py`](../modules/pda_plus/Plan/segearthov3_segmentor.py)
has blob `531065676f872d7dd6f6a7b7aa4ef4f7a0aad2da`. It is a modified
SegEarth inference adapter, not an exact copy of any of the four upstream
versions recorded in the JSON manifest. Those versions retain the same core
inference logic and differ only in removal of two unused `pamr` references
and an unnecessary string prefix. The precise commit used for the adaptation
was not recorded.

The local version preserves instance-score weighting, semantic-mask fusion,
presence-score weighting, sliding-window averaging, and class aggregation.
It removes the mmseg `BaseSegmentor` registration and `PixelData` wrapper,
adds configurable checkpoint/BPE paths and CPU handling, and accepts a PIL image
or path in `predict`, returning a NumPy array.

Across the 21 checked SegEarth commits and 17 distinct README versions, no
LICENSE, LICENCE, NOTICE, COPYING or COPYRIGHT named file, or README license
grant, was found. The README acknowledges Meta SAM3 and SCLIP, but supplies no
separate license for SegEarth's own additions. **Permission and applicable terms
for those additions, including the adapter and changes to SAM3, remain to be
confirmed with the relevant rights holders.** No SegEarth license text has been
invented or assigned here.

[`batch_Seg_AAP.py`](../modules/pda_plus/Plan/batch_Seg_AAP.py) calls the local
adapter, but no corresponding file was found in the checked SegEarth history.
Its source record remains the imported PDA++ snapshot; this audit does not
assign it new authorship or license terms.

This source record concerns bundled code. It does not supply additional
permissions for separately obtained model weights.

## Reproducing the comparison

The JSON manifest lists each imported file's Git blob and its corresponding
SegEarth and Meta path/blob. To check a local file, run
`git hash-object modules/pda_plus/Plan/sam3/<relative_path>` from the repository
root and compare its value with `imported_git_blob`. The restored LICENSE and
corrected packaging metadata are recorded separately from the 175 unchanged
files.

The inspected upstream records are available through GitHub's public API:

- [SegEarth commit history at the audited revision](https://api.github.com/repos/earth-insights/SegEarth-OV-3/commits?sha=87e5cc18c8bc9c0b4713b975587281ac1c97c79a&per_page=100)
- [SegEarth initial recursive tree](https://api.github.com/repos/earth-insights/SegEarth-OV-3/git/trees/b070cfa8b130a686ed48820e276eec1cfc5a8155?recursive=1)
- [SegEarth adapter history at the audited revision](https://api.github.com/repos/earth-insights/SegEarth-OV-3/commits?sha=87e5cc18c8bc9c0b4713b975587281ac1c97c79a&path=segearthov3_segmentor.py&per_page=100)
- [Meta comparison recursive tree](https://api.github.com/repos/facebookresearch/sam3/git/trees/51f05ad7c9ec4b98975e449a02f9bd5d69636e93?recursive=1)
- [Meta LICENSE history at the audited revision](https://api.github.com/repos/facebookresearch/sam3/commits?sha=31cb7e624e4fe95301b1be1d4e809111593d2e45&path=LICENSE&per_page=100)
