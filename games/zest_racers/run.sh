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

# Interactive desktop playtest default:
# Runs with fast debug-mode settings (--rendering-method gl_compatibility on virgl GPU,
# --disable-vsync, and --quality=debug) for smooth 60 FPS playability on the dev/test host.
# Pass --full (or PLAYTEST_FULL=1) for shipping Vulkan Mobile settings; automated test/capture
# invocations (--headless, --script, --write-movie, --import, --export-*) pass straight through.
engine_args=()
user_args=()
seen_sep=0
is_non_interactive=0
force_full="${PLAYTEST_FULL:-0}"
force_debug="${PLAYTEST_DEBUG:-0}"
has_render_method=0
has_vsync_flag=0
has_quality_arg=0

for arg in "$@"; do
  if [[ "$seen_sep" -eq 1 ]]; then
    [[ "$arg" == --quality=* ]] && has_quality_arg=1
    user_args+=("$arg")
    continue
  fi
  case "$arg" in
    --)
      seen_sep=1
      ;;
    --full)
      force_full=1
      ;;
    --debug)
      force_debug=1
      ;;
    --headless|--script|-s|--import|--write-movie|--export-release|--export-debug|--export-pack|--check-only|--quit)
      is_non_interactive=1
      engine_args+=("$arg")
      ;;
    --rendering-method|--rendering-driver)
      has_render_method=1
      engine_args+=("$arg")
      ;;
    --disable-vsync|--vsync-mode)
      has_vsync_flag=1
      engine_args+=("$arg")
      ;;
    --quality=*)
      has_quality_arg=1
      user_args+=("$arg")
      ;;
    *)
      engine_args+=("$arg")
      ;;
  esac
done

use_debug_defaults=0
if [[ "$force_debug" == "1" ]]; then
  use_debug_defaults=1
elif [[ "$force_full" != "1" && "$is_non_interactive" -eq 0 ]]; then
  use_debug_defaults=1
fi

if [[ "$use_debug_defaults" -eq 1 ]]; then
  if [[ "$has_render_method" -eq 0 && "${PLAYTEST_VULKAN:-0}" != "1" ]]; then
    engine_args=(--rendering-method gl_compatibility "${engine_args[@]}")
  fi
  if [[ "$has_vsync_flag" -eq 0 ]]; then
    engine_args+=(--disable-vsync)
  fi
  if [[ "$has_quality_arg" -eq 0 ]]; then
    user_args+=(--quality=debug)
  fi
fi

if [[ "$force_full" == "1" && "$has_quality_arg" == "0" && "$use_debug_defaults" == "0" ]]; then
  user_args+=(--quality=full)
fi

if [[ "${#user_args[@]}" -gt 0 ]]; then
  exec "$GODOT_BIN" --path "$SCRIPT_DIR" "${engine_args[@]}" -- "${user_args[@]}"
else
  exec "$GODOT_BIN" --path "$SCRIPT_DIR" "${engine_args[@]}"
fi
