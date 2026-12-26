#!/usr/bin/env bash
set -euo pipefail

GAME_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$GAME_DIR"

[[ -f index.html ]] || { echo "[FAIL] Missing index.html in $GAME_DIR" >&2; exit 1; }

# 1. Syntax-check all JavaScript modules
while IFS= read -r -d '' js_file; do
  node --check "$js_file"
done < <(find . -maxdepth 4 \( -name '*.js' -o -name '*.mjs' \) -print0)

# 2. Assert zero legacy telemetry/Firebase vendor imports or external HTTP(S) script URLs
if grep -rnE '(vendor/(analytics|saves|game-menu)|<(script|link|img|iframe)[^>]+(src|href)=["'"'"']https?://)' index.html ./*.js 2>/dev/null; then
  echo "[FAIL] Found forbidden external asset URL or legacy vendor import in web game source." >&2
  exit 1
fi

# 3. Run deterministic Node unit tests if present
shopt -s nullglob
unit_tests=(tests/*.test.mjs)
if (( ${#unit_tests[@]} > 0 )); then
  node --test "${unit_tests[@]}"
fi

echo "[CHECK PASS] $(basename "$GAME_DIR") web-static syntax, offline hygiene, and unit tests passed."
