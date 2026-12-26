#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
export XDG_DATA_HOME
XDG_DATA_HOME="$(mktemp -d /tmp/lumina-check.XXXXXXXX)"
trap 'rm -rf -- "$XDG_DATA_HOME"' EXIT
log="$XDG_DATA_HOME/check.log"
./run.sh --headless --import >"$log" 2>&1 || { tail -40 "$log"; exit 1; }
if grep -E 'SCRIPT ERROR|^ERROR:' "$log"; then exit 1; fi
args=(--headless)
if [[ -n "${CAPTURE_DIR:-}" ]]; then
    mkdir -p "$CAPTURE_DIR"
    CAPTURE_DIR="$(realpath "$CAPTURE_DIR")"
    export CAPTURE_DIR
fi
if [[ -n "${CAPTURE_DIR:-}" || "${TIMING:-}" == 1 ]]; then
    args=(--resolution "${RESOLUTION:-1280x960}")
    if [[ "${QUALITY:-full}" != auto ]]; then args+=(--fixed-fps 60 --disable-vsync); fi
fi
script=res://tests/check.gd
if [[ -n "${MOVIE:-}" ]]; then
    script=res://tests/concert.gd
    args=(--write-movie "$MOVIE" --fixed-fps 30 --resolution 1280x960 --disable-vsync)
fi
timeout 240 ./run.sh "${args[@]}" --audio-driver Dummy --script "$script" -- "--quality=${QUALITY:-full}" |& tee "$log"
if grep -Eq 'SCRIPT ERROR|^ERROR:|Assertion failed' "$log"; then exit 1; fi
grep -q 'LUMINA checks passed' "$log"
