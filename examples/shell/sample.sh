#!/usr/bin/env bash
# Shell syntax preview for the 1.0.0 theme.
set -euo pipefail

readonly THEME_NAME="Hennnachoco Blue Archive (Dark)"
THEME_VERSION="${THEME_VERSION:-1.0.0}"

show_preview() {
    local message="Previewing ${THEME_NAME}"
    printf '%s (version %s)\n' "$message" "$THEME_VERSION"
}

if [[ "$THEME_VERSION" == "1.0.0" ]]; then
    show_preview
else
    echo "Unexpected version" >&2
    exit 1
fi
