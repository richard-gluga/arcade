#!/usr/bin/env bash
# Output one row per race. Each shard runs a separate headless engine.
set -euo pipefail
cd "$(dirname "$0")/.."
if [[ $# -lt 1 ]]; then
    echo 'Usage: tests/balance.sh OUTPUT_FOLDER [tour pace karts battle drivers finals gold throttle sky]' >&2
    exit 2
fi
mkdir -p "$1"
out="$(cd "$1" && pwd)"
shift
# Keep earlier runs separate, including when SAMPLES changes between runs.
logs="$(mktemp -d "$out/logs.XXXXXXXX")"
samples="${SAMPLES:-2}"
[[ "$samples" =~ ^[1-9][0-9]*$ && "${JOBS:-4}" =~ ^[1-9][0-9]*$ ]] || exit 2
if [[ $# -eq 0 ]]; then set -- tour pace karts battle drivers; fi
run_zest_shard() {
    local log="$logs/$1-$2-$3-$4.log"
    if ! ./run.sh --headless --log-file "$log.engine" --script tests/balance.gd -- --test "$@" > "$log" 2>&1; then
        echo "Failed $log" >&2
        grep -E 'ERROR|FAIL|WARNING' "$log" >&2 || tail "$log" >&2
        return 1
    fi
    if grep -E 'ERROR|FAIL|WARNING' "$log" >&2; then return 1; fi
    local count=20
    case "$1" in
        pace) count=10 ;;
        sky) count=$((3 - ($4 == 2))) ;;
        throttle) count=$((23 + ($4 == 0))) ;;
        battle) count=12 ;;
        drivers|finals) count=16 ;;
    esac
    if [[ $(grep -c '^DATA,' "$log") != "$count" ]]; then echo "Incomplete $log" >&2; return 1; fi
}
export -f run_zest_shard
export logs
for suite in "$@"; do
    limit="$samples"
    case "$suite" in
        pace|tour|battle) styles="0 1 2" ;;
        karts|drivers|finals) styles="1 2" ;;
        gold) styles="2"; limit=1 ;;
        sky) styles="1" ;;
        throttle) styles="0"; limit=1 ;;
        *) exit 2 ;;
    esac
    for ((sample=0; sample<limit; sample++)); do
        for style in $styles; do
            for shard in 0 1 2; do
                echo "$suite $style $sample $shard"
            done
        done
    done
done | xargs -n 4 -P "${JOBS:-4}" bash -euc 'run_zest_shard "$@"' _
for suite in "$@"; do
    {
        echo "suite,style,sample,event,course,level,driver,kart,place,medal,value,seconds,gap,scrapes,drifts,flips,hits,taken,boosts,chain,entries,stars,items,changes,boost_pct,winner"
        grep -h '^DATA,' "$logs/$suite-"*.log | cut -d, -f2- | sort -t, -k2,2 -k3,3n -k4,4n -k7,7n
    } > "$out/$suite.csv"
    wc -l "$out/$suite.csv"
done
