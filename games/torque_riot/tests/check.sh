#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
export XDG_DATA_HOME="$(mktemp -d /tmp/torque-check.XXXXXXXX)"
trap 'rm -r -- "$XDG_DATA_HOME"' EXIT
check_log() {
  local log="$XDG_DATA_HOME/check.log"
  if ! timeout 90 ./run.sh --headless --audio-driver Dummy "$@" > "$log" 2>&1 || grep -Eq 'SCRIPT ERROR|^ERROR:' "$log"; then
    cat "$log"
    exit 1
  fi
  tail -n 3 "$log"
}
check_log --import
check_log --script res://tests/pilot.gd
check_log --script res://tests/drivers.gd
check_log --script res://tests/vehicles.gd
check_log --script res://tests/economy.gd
check_log --script res://tests/events.gd
check_log --script res://tests/fleet.gd
TRIAL=check check_log --script res://tests/balance.gd
check_log --script res://tests/tracks.gd
check_log --script res://tests/campaign.gd
check_log --script res://tests/check.gd -- --pad --quality=performance
grep -q 'TORQUE RIOT PASS' "$XDG_DATA_HOME/check.log"
