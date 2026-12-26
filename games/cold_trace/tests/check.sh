#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
profile="$(mktemp -d /tmp/cold-trace-test.XXXXXXXX)"
trap 'rm -rf -- "$profile"' EXIT
export XDG_DATA_HOME="$profile"
./run.sh --headless --script tests/check.gd
./run.sh --headless --script tests/survey.gd
