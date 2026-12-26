#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
# The engine sometimes returns success on script errors. Fail the suite on diagnostics.
log="$(mktemp /tmp/zest-log.XXXXXXXX)"
profile="$(mktemp -d /tmp/zest-check.XXXXXXXX)"
trap 'rm -rf "$profile" "$log"' EXIT
run_game() {
    ./run.sh "$@" 2>&1 | tee "$log"
    if grep -Eq '^((SCRIPT )?ERROR:|FAIL |WARNING: .*instances were leaked)' "$log"; then
        return 1
    fi
}
run_game --headless --script tests/drive.gd -- --test
run_game --headless --script tests/festival.gd -- --test
run_game --headless --script tests/routes.gd -- --test
run_game --headless --script tests/polish.gd -- --test
if [[ "${ENDURANCE:-}" == 1 ]]; then
    run_game --headless --script tests/endurance.gd -- --test
fi
XDG_DATA_HOME="$profile" CAPTURE_DIR= run_game --headless --fixed-fps 60 --script tests/play.gd
if [[ -n "${CAPTURE_DIR:-}" ]]; then
    run_game --script tests/clearance.gd "$@" -- --test --quality=full
    run_game --rendering-method gl_compatibility --script tests/clearance.gd "$@" -- --test --quality=debug
    run_game --script tests/championship.gd "$@" -- --test --quality=full
    run_game --rendering-method gl_compatibility --script tests/championship.gd "$@" -- --test --quality=debug
    run_game --script tests/tour.gd "$@" -- --test --quality=full
    run_game --rendering-method gl_compatibility --script tests/tour.gd "$@" -- --test --quality=debug
    run_game --script tests/expansion.gd "$@" -- --test --quality=full
    run_game --rendering-method gl_compatibility --script tests/expansion.gd "$@" -- --test --quality=debug
    run_game --script tests/review.gd "$@" -- --test --quality=full
    run_game --rendering-method gl_compatibility --script tests/review.gd "$@" -- --test --quality=debug
fi
