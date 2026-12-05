# Source history

The three projects were imported into the original code repository as ordinary source directories using subtree merges. Code and the project website are now maintained together at `AICyberTeam/Ringmo-World`. The original commits and author information remain in the [original code repository history](https://github.com/AICyberTeam/RingmoWorld/commits/3ea4cee62ab76f0f0b9e9528ed24dd8e15b9b7d9). Each imported directory initially matches the source tree below, including its file modes, licenses, and notices.

| Module | Original repository | Imported commit | Directory | Files |
| --- | --- | --- | --- | --- |
| RingMo-World | [ybiu/RingMo-World](https://github.com/ybiu/RingMo-World) | [`15d17f6`](https://github.com/ybiu/RingMo-World/commit/15d17f6cf95fda2eb5c12ff7958f3ef248cfad5e) | `modules/ringmoworld/` | 86 |
| TerraWorld | [lisheyu972/terraworld](https://github.com/lisheyu972/terraworld) | [`cdaeb22`](https://github.com/lisheyu972/terraworld/commit/cdaeb2290e9ca7cdd9260e676195c8f8131b5881) | `modules/terraworld/` | 153 |
| PDA++ | [lisheyu972/PDA_PLUS](https://github.com/lisheyu972/PDA_PLUS) | [`8513861`](https://github.com/lisheyu972/PDA_PLUS/commit/8513861c97150fabb498df1656e170bcdb08ff0e) | `modules/pda_plus/` | 202 |

The machine-readable [source manifest](upstream.json) records the complete commit and tree hashes. The imported `main` histories in the original code repository contain 4, 4, and 7 commits respectively. The original target repository starts at [`bb5d952`](https://github.com/AICyberTeam/RingmoWorld/commit/bb5d9528150445d5f6b02fcfa33376e49d20c7ec).

## Verify the imports

Run these commands from the repository root. The initial import hashes are recorded in `upstream.json`; later code maintenance can change them. To inspect the current module snapshots:

```bash
git rev-parse HEAD:modules/ringmoworld
git rev-parse HEAD:modules/terraworld
git rev-parse HEAD:modules/pda_plus

```

Compare a module with the `code_snapshot` revision in `upstream.json` to verify the migration. The original imported commits remain available in the source repositories and original code repository. Historical commits retain their original paths before the subtree merge.

## Continuing development

Use the corresponding `modules/` directory for new work, keeping changes to different modules in separate commits when practical. Git does not automatically synchronize these directories with the original repositories. If a later source update is needed, review and import that update explicitly, then update the manifest.

The original repositories retain their own GitHub issues, stars, and releases. Their ownership and GitHub records are unchanged.

See [licenses](licenses.md) for code provenance and terms, and [citations](citations.md) for the associated papers.

## Unified repository

The website repository now includes the complete code snapshot from [revision `3ea4cee`](https://github.com/AICyberTeam/RingmoWorld/tree/3ea4cee62ab76f0f0b9e9528ed24dd8e15b9b7d9). At that migration, all three `modules/` directories, file modes, and license notices were copied unchanged. Subsequent maintenance is recorded below. The original code repository retains its complete commit history; its README directs new users to this unified repository.

GitHub Pages serves `index.html` and `static/` from the repository root at
https://aicyberteam.github.io/Ringmo-World/. The repository's display name and
canonical URL use `Ringmo-World`; the earlier lowercase Pages path is no longer
served. Website maintenance notes are in [website.md](website.md).

## Maintenance after the initial copy

On 2026-12-05, the following changes were made in the combined repository:

- Restored the original Meta SAM3 license at `modules/pda_plus/Plan/sam3/LICENSE`, based on verified upstream file correspondence, and removed an incorrect MIT classifier from that package's `pyproject.toml`. The 175 bundled SAM3 source/resource files remain unchanged. [Source evidence](../third-party/SAM3-SEG-EARTH-SOURCE.md).
- Added the original OminiControl license and source correspondence under `third-party/`, identifying unchanged examples and modified implementations without relabeling all TerraWorld additions. [Source evidence](../third-party/OMINICONTROL-SOURCE.md).
- Added the Cross-season Generation single-image inference script and shell launcher in `modules/terraworld/translation/`, with usage documentation. The original training code and historical source hashes above remain unchanged.

The [source manifest](upstream.json) records these local additions separately from the historical imports. [Release status](release-status.md) distinguishes implemented entry points from checkpoint availability and model-inference verification.
