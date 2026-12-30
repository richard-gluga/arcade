#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
profile="$(mktemp -d)"
trap 'rm -r -- "$profile"' EXIT
export XDG_DATA_HOME="$profile"
./run.sh --headless --import > "$profile/import.log" 2>&1 || { cat "$profile/import.log"; exit 1; }
./run.sh --headless --audio-driver Dummy --script tests/check.gd 2>&1 | tee "$profile/check.log"
if grep -E 'SCRIPT ERROR|ERROR:' "$profile/"*.log; then exit 1; fi
grep -q 'Breaktide checks passed' "$profile/check.log"
