#!/usr/bin/env bash
set -euo pipefail

SEASON_SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
exec "${SEASON_PYTHON:-python}" "${SEASON_SCRIPT_DIR}/../../tools/infer_cross_season.py" "$@"
