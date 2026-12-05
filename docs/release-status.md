# Release status

Updated 2026-12-05. The canonical repository is [AICyberTeam/Ringmo-World](https://github.com/AICyberTeam/Ringmo-World), and the project page is [aicyberteam.github.io/Ringmo-World](https://aicyberteam.github.io/Ringmo-World/).

## Supplied code and documentation

| Item | Current state |
| --- | --- |
| Framework and task descriptions | The website, both root READMEs, Quick Start, and models guide use Spatial Completion, Temporal Modeling, and Multi-condition Generation. Cross-season Generation belongs to Temporal Modeling. Each task uses its corresponding implementation and weights. |
| FAIR-SAR-2M research showcase | The project page and READMEs present SPhy-DiT angle examples, polarization conditions, and reported few-shot SAR classification results. See [research notes](fair-sar-2m.md). SPhy-DiT code and weights have not been imported into this repository. |
| Cross-season Generation entry point | [Single-image inference script](../modules/terraworld/translation/tools/infer_cross_season.py) and [shell launcher](../modules/terraworld/translation/train/script/infer_cross_season.sh), with a resource-check mode. The [Quick Start](quickstart.md#cross-season-generation) describes the required real training configuration, seasonal checkpoint, reference image, and coordinates. |
| Verified third-party license records | Original component notices are retained. OminiControl and Meta SAM3 license material and file-level source comparisons have been added; the incorrect SAM3 MIT package classifier has been removed. See [licenses and attribution](licenses.md). |
| Base-model references | Original publisher links are listed in [Models and data](models.md). The linked base models do not supply the project's trained task adapters or checkpoints. |
| Project checkpoint downloads | The guide currently configures task checkpoints from local files. Verified project checkpoint download entries, matching configurations, checksums, and distribution terms still need to be provided for a downloadable model release. |
| RingMo-World and TerraWorld publication links | Titles and authors are recorded from the supplied manuscripts, with the acceptance status provided by the project maintainers. A verified DOI, publisher URL, or preprint identifier has not yet been added for either paper. Existing [citation entries](citations.md) are retained. |

## Validation boundary

Source-license files are checked against their upstream Git blob hashes. The SAM3 metadata correction does not change the bundled model code. Cross-season entry-point checks cover argument validation, local configuration and resource checks, preprocessing, and rejection of unsupported configurations or missing checkpoint components. These checks do not load and run the research model.

No seasonal task checkpoint or matching trained run bundle was available for a real model inference in this maintenance pass. Generating an image with the intended weights, inspecting that output, and reproducing a paper metric therefore remain separate steps. The [reported paper metrics](results.md) are transcribed source results, not results newly reproduced by the launcher.

## Information still needed from project maintainers

| Item | Concrete information needed |
| --- | --- |
| Project-specific code and documentation license | Copyright holder, exact file scope, and intended license for the additions listed in [license-scope.md](license-scope.md). The root `LICENSE` remains a component index. |
| SegEarth-specific additions | Permission and applicable terms for the adapter and eight modified SAM3 files identified in the [source record](../third-party/SAM3-SEG-EARTH-SOURCE.md). Meta's original SAM License has been restored; it does not supply a separate grant for those additions. |
| Downloadable checkpoints, if included in this release | Task, base-model revision, corresponding run configuration, checkpoint filenames, SHA-256 checksums, download location, and distribution terms for each artifact. |
| Formal paper links | Verified DOI, publisher or preprint URLs for RingMo-World and TerraWorld. |

The repository's earlier lowercase GitHub Pages path is no longer served. Links inside this repository and the original code repository's migration README have been updated. Previously distributed external materials need to use `/Ringmo-World/` with the same capitalization.
