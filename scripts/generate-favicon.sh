#!/usr/bin/env bash
# Regenerate Next.js favicon assets from assets/nahtlos-icon.png.
#
# Requires: ImageMagick (magick)
# Usage:
#   ./scripts/generate-favicon.sh
#
# Writes:
#   frontend/src/app/favicon.ico   (16, 32, 48 px)
#   frontend/src/app/icon.png        (192×192)
#   frontend/src/app/apple-icon.png  (180×180)

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="${ROOT}/assets/nahtlos-icon.png"
APP="${ROOT}/frontend/src/app"

# Resize from full source (no intermediate downscale). No sharpening: it leaves a halo on the flat yellow.
resize() {
  local size="$1"
  local out="$2"
  magick "$SRC" -filter Lanczos -resize "${size}x${size}" "$out"
}

if ! command -v magick >/dev/null 2>&1; then
  echo "ImageMagick (magick) is required. Install: brew install imagemagick" >&2
  exit 1
fi

if [[ ! -f "$SRC" ]]; then
  echo "Source logo not found: $SRC" >&2
  exit 1
fi

resize 192 "${APP}/icon.png"
resize 180 "${APP}/apple-icon.png"

magick "$SRC" \
  \( -clone 0 -filter Lanczos -resize 16x16 \) \
  \( -clone 0 -filter Lanczos -resize 32x32 \) \
  \( -clone 0 -filter Lanczos -resize 48x48 \) \
  -delete 0 "${APP}/favicon.ico"

echo "Wrote ${APP}/favicon.ico, icon.png, apple-icon.png"
