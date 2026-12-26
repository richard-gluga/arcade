#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
GODOT_BIN="${GODOT_BIN:-$(command -v godot || echo "$HOME/.local/bin/godot")}"

if [[ ! -x "$GODOT_BIN" ]]; then
  echo "Error: Godot 4 binary not found at $GODOT_BIN" >&2
  exit 1
fi

if [[ ! -d "$SCRIPT_DIR/.godot/imported" ]]; then
  "$GODOT_BIN" --headless --path "$SCRIPT_DIR" --import
fi

# Keep review, build and scripted runs on their explicitly selected renderer.
engine=()
game=()
full="${PLAYTEST_FULL:-0}"
automation=0
after_separator=0
renderer=0
quality=""
for arg in "$@"; do
  if [[ "$arg" == --quality=* ]]; then
    quality="${arg#*=}"
  elif (( after_separator )); then
    game+=("$arg")
  else
    case "$arg" in
      --) after_separator=1 ;;
      --full) full=1 ;;
      --headless|--script|-s|--import|--write-movie|--export-*|--check-only|--quit)
        automation=1
        engine+=("$arg") ;;
      --rendering-method|--rendering-driver)
        renderer=1
        engine+=("$arg") ;;
      *) engine+=("$arg") ;;
    esac
  fi
done
if (( !automation )); then
  if [[ "$full" == 1 || "$quality" == ultra || "$quality" == full ]]; then
    quality="${quality:-ultra}"
  else
    if [[ "$renderer" == 0 && "${PLAYTEST_VULKAN:-0}" != 1 ]]; then
      engine+=(--rendering-method gl_compatibility)
    fi
    engine+=(--disable-vsync)
    quality="${quality:-debug}"
  fi
fi
if [[ -n "$quality" ]]; then game+=("--quality=$quality"); fi
if (( ${#game[@]} )); then engine+=(-- "${game[@]}"); fi
exec "$GODOT_BIN" --path "$SCRIPT_DIR" "${engine[@]}"
