#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
export XDG_DATA_HOME="$(mktemp -d /tmp/sable-check.XXXXXXXX)"
export SABLE_TEST_ROOT="$XDG_DATA_HOME"
export XDG_CONFIG_HOME="$XDG_DATA_HOME/config"
mkdir -p "$XDG_CONFIG_HOME"
trap 'rm -rf -- "$XDG_DATA_HOME"' EXIT
run_check() {
    ./run.sh --headless --audio-driver Dummy "$@" 2>&1 | tee "$XDG_DATA_HOME/log"
    if grep -Eq 'SCRIPT ERROR|^ERROR:' "$XDG_DATA_HOME/log"; then exit 1; fi
}
run_check --import
run_check --script res://tests/check.gd
grep -q 'flight check passed' "$XDG_DATA_HOME/log"
run_check --script res://tests/routes.gd
run_check --script res://tests/dispatch.gd
grep -q 'Dispatch check passed' "$XDG_DATA_HOME/log"
run_check --script res://tests/atlas_routes.gd
grep -q '336 / 336' "$XDG_DATA_HOME/log"
run_check --script res://tests/expedition.gd
grep -q 'Expedition check passed' "$XDG_DATA_HOME/log"
