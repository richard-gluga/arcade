#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
export XDG_DATA_HOME
XDG_DATA_HOME="$(mktemp -d /tmp/starbreaker-check.XXXXXXXX)"
trap 'rm -rf -- "$XDG_DATA_HOME"' EXIT
if [[ $# -eq 0 && "${VISUAL_REVIEW:-0}" != 1 ]]; then
    set -- --headless
fi
if [[ -n "${CAPTURE_DIR:-}" ]]; then
    mkdir -p -- "$CAPTURE_DIR"
    CAPTURE_DIR="$(realpath "$CAPTURE_DIR")"
    export CAPTURE_DIR
fi
if [[ ! -f .godot/global_script_class_cache.cfg ]]; then
    ./run.sh --headless --import
fi
export FRAMES_PER_SECTOR="${FRAMES_PER_SECTOR:-240}"
if [[ "${VISUAL_REVIEW:-0}" == 1 ]]; then
    timeout "${CHECK_TIMEOUT:-5m}" ./run.sh --audio-driver Dummy --script res://tests/visual_review.gd "$@" 2>&1 | tee "$XDG_DATA_HOME/log"
    grep -q "Checked visual tiers" "$XDG_DATA_HOME/log"
    ! grep -E "ERROR:|Assertion failed" "$XDG_DATA_HOME/log"
    exit $?
fi
if [[ " $* " == *" --headless "* ]]; then
    XDG_DATA_HOME="$XDG_DATA_HOME/expansion" timeout "${CHECK_TIMEOUT:-5m}" ./run.sh --headless --audio-driver Dummy --script res://tests/expansion_check.gd 2>&1 | tee "$XDG_DATA_HOME/expansion.log"
    grep -q "Checked evolutions, timing, routes, encounters, research and dailies" "$XDG_DATA_HOME/expansion.log"
    if grep -E 'ERROR:|Assertion failed' "$XDG_DATA_HOME/expansion.log"; then exit 1; fi
    timeout "${CHECK_TIMEOUT:-5m}" ./run.sh --headless --audio-driver Dummy --script res://tests/progression_check.gd 2>&1 | tee "$XDG_DATA_HOME/progression.log"
    grep -q "Checked progression, saves and Chrono" "$XDG_DATA_HOME/progression.log"
    if grep -E 'ERROR:|Assertion failed' "$XDG_DATA_HOME/progression.log"; then exit 1; fi
fi
timeout "${CHECK_TIMEOUT:-5m}" ./run.sh --audio-driver Dummy --fixed-fps 60 --disable-vsync --script res://tests/flight_check.gd "$@" 2>&1 | tee "$XDG_DATA_HOME/log"
grep -q "Checked controller bindings" "$XDG_DATA_HOME/log"
grep -q "Checked route and market controls" "$XDG_DATA_HOME/log"
grep -q "Checked adaptive rendering and pause" "$XDG_DATA_HOME/log"
! grep -E 'ERROR:|Assertion failed' "$XDG_DATA_HOME/log"
