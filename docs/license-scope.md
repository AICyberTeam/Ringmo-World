# License decisions that still require project information

The [license inventory](licenses.md) records verified upstream terms. This file identifies the additional information needed to license project-specific work. It does not grant a license or change an existing component's terms.

## Code and documentation scope

| Files or directories | Established record | Information still needed |
| --- | --- | --- |
| `modules/terraworld/translation/` and `modules/terraworld/inpaint/` | Confirmed OminiControl source retains Apache 2.0; the matching files and modified implementations are recorded in [OminiControl provenance](../third-party/OMINICONTROL-SOURCE.md). | Identify the copyright holder and intended terms for the task-specific additions. The upstream license alone does not establish the licensing decision for all added code. |
| `modules/terraworld/prepare_config.py`, `paths.env.example`, root README and requirements | Included in the recorded TerraWorld source snapshot; no module-root license was supplied. | Confirm the applicable project license and file scope. |
| `modules/pda_plus/Plan/batch_Seg_AAP.py` and additions to bundled planning dependencies | The planning implementation acknowledges SegEarth-OV-3 and SAM3. Their original source and retained license terms are documented in the [inventory](licenses.md). | Confirm permission and terms for SegEarth-specific modifications and the project-specific planning additions. |
| `scripts/render_prediction_figure.cjs`, root README files, and repository-specific `docs/` | Integration and presentation material maintained in this combined repository. Imported quotations, source records, and research material retain their original rights. | Record the copyright holder and intended license for the new integration and documentation portions. |
| `modules/terraworld/translation/tools/infer_cross_season.py` and `modules/terraworld/translation/train/script/infer_cross_season.sh` | Repository-specific additions that call the retained model implementation. | Include these new files in the explicit project license decision for the corresponding directory. |

The original `modules/ringmoworld/` license, retained Apache 2.0 files, and website-template/dependency notices continue to apply within their documented scope. Research images, manuscripts, videos, datasets, and checkpoints require their own applicable rights records; a code-license decision does not determine their terms.

## Information needed for a new project license decision

Record the rights holder, exact files or directory scope, revision, and full license text. If the intended policy restricts commercial use of the project's additions, specify that policy for the identified additions while preserving the original third-party grants and attribution. The current root `LICENSE` remains a component index until those decisions are recorded.

## Task checkpoints

For each checkpoint proposed for distribution, provide the task, base-model repository and revision, matching training configuration, artifact names, SHA-256 checksums, download location, rights holder, and distribution terms. The [models guide](models.md) lists the expected local files. A checkpoint and its matching configuration are also needed for an actual inference verification.
