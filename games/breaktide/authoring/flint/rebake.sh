#!/usr/bin/env bash
# Re-render a saved scene. This entry point has no modelling or keyframe generator.
set -euo pipefail
src="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
blend="${FLINT_SCENE:-$src/Flint.blend}"
dest="${FLINT_OUT:-$src/../../art/flint_cels}"
if [[ ! -f "$blend" ]]; then echo "Missing Blender project $blend" >&2; exit 1; fi
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
"${CXX:-c++}" -std=c++17 -O3 -fPIC -shared "$src/ink.cpp" -o "$work/ink.so"
"${BLENDER:-blender}" -b -t 6 "$blend" --python-exit-code 1 -P "$src/bake.py" -- "$work" "$work/ink.so" "$@"
mkdir -p "$dest"
if (( $# )); then
  cp "$work"/*.png "$dest/"
  exit 0
fi
# Update the generated pages only once all actions have rendered successfully.
cp "$work"/frames.gd "$work"/flint_*.png "$dest/"
for page in "$dest"/flint_[0-9][0-9].png; do
  if [[ ! -e "$work/$(basename "$page")" ]]; then
    rm -f "$page" "$page.import"
  elif [[ ! -f "$page.import" ]]; then
    # Godot fills in paths and assigns a stable UID on first import.
    cat > "$page.import" <<'IMPORT'
[remap]

importer="texture"
type="CompressedTexture2D"

[params]

compress/mode=2
compress/high_quality=true
compress/lossy_quality=0.65
mipmaps/generate=false
IMPORT
  fi
done
