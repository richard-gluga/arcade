#!/usr/bin/env bash
# ==============================================================================
# Standardized Watchdog Gameplay Trailer Recorder (games/<id>/store/trailer.mp4)
# ==============================================================================
# Records a deterministic, time-bounded 30 FPS gameplay clip via Godot 4's
# built-in C++ `--write-movie` + `--quit-after` watchdog (preventing infinite
# hangs) and transcodes it to a web-ready fast-start H.264 + AAC `.mp4`
# (`<= 8 MiB`) using either `ffmpeg` or `gst-launch-1.0` without touching `/tmp`
# (safe on small tmpfs quotas).
#
# Usage:
#   ./build/record_trailer.sh <game-id> [options] [-- <extra-godot-or-game-args>]
#
# Examples:
#   ./build/record_trailer.sh solstice_gp --seconds 8 -- -- --car=rosso_corsa_f88 --track=5 --mode=0 --quality=debug
#   ./build/record_trailer.sh starbreaker --seconds 14
# ==============================================================================

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
DIST_DIR="$SCRIPT_DIR/dist"
GODOT_BIN="${GODOT_BIN:-$(command -v godot || echo "$HOME/.local/bin/godot")}"

SECONDS_DUR=12
FPS=30
RES_SIZE="960x720"
BITRATE_KBPS=1350
RENDER_DRIVER="opengl3"
OUT_PATH=""
GAME_ARG=""
EXTRA_ARGS=()

usage() {
  cat <<EOF
Usage:
  $(basename "$0") <game-id> [options] [-- <extra-godot-or-user-args>]

Options:
  --seconds <N>         Clip duration in seconds (default: 12; hard-capped via --quit-after)
  --fps <N>             Fixed capture framerate (default: 30)
  --size <WxH>          Capture & output resolution (default: 960x720 for 4:3, use 1280x720 for 16:9)
  --bitrate <kbps>      Target H.264 video bitrate in kbps (default: 1350)
  --driver <name>       Godot rendering driver for desktop capture (default: opengl3)
  --output <path.mp4>   Custom output path (default: games/<id>/store/trailer.mp4)
  -h, --help            Show this help message
EOF
}

log()  { printf "\033[1;36m[trailer]\033[0m %s\n" "$*"; }
ok()   { printf "\033[1;32m[  OK   ]\033[0m %s\n" "$*"; }
err()  { printf "\033[1;31m[ ERROR ]\033[0m %s\n" "$*" >&2; exit 1; }

while [[ $# -gt 0 ]]; do
  case "$1" in
    -h|--help) usage; exit 0 ;;
    --seconds) SECONDS_DUR="$2"; shift 2 ;;
    --fps) FPS="$2"; shift 2 ;;
    --size) RES_SIZE="$2"; shift 2 ;;
    --bitrate) BITRATE_KBPS="$2"; shift 2 ;;
    --driver) RENDER_DRIVER="$2"; shift 2 ;;
    --output) OUT_PATH="$2"; shift 2 ;;
    --) shift; EXTRA_ARGS=("$@"); break ;;
    -*) err "Unknown option: $1" ;;
    *)
      [[ -z "$GAME_ARG" ]] || err "Unexpected positional argument: $1"
      GAME_ARG="$1"
      shift
      ;;
  esac
done

[[ -n "$GAME_ARG" ]] || { usage; exit 1; }
[[ -x "$GODOT_BIN" ]] || err "Godot binary not found at $GODOT_BIN"

if [[ -f "$REPO_ROOT/games/$GAME_ARG/project.godot" ]]; then
  GAME_DIR="$REPO_ROOT/games/$GAME_ARG"
elif [[ -f "$GAME_ARG/project.godot" ]]; then
  GAME_DIR="$(cd "$GAME_ARG" && pwd)"
else
  err "Could not locate project.godot for '$GAME_ARG'"
fi

SLUG="$(basename "$GAME_DIR")"
STORE_DIR="$GAME_DIR/store"
mkdir -p "$STORE_DIR"
touch "$STORE_DIR/.gdignore"

if [[ -z "$OUT_PATH" ]]; then
  OUT_PATH="$STORE_DIR/trailer.mp4"
fi

WIDTH="${RES_SIZE%x*}"
HEIGHT="${RES_SIZE#*x}"
TOTAL_FRAMES=$(( SECONDS_DUR * FPS ))
WALL_TIMEOUT=$(( SECONDS_DUR * 5 + 35 ))

# Keep all scratch files inside build/dist/_trailer_scratch (never /tmp)
mkdir -p "$DIST_DIR/_trailer_scratch"
WORK_DIR="$(mktemp -d "$DIST_DIR/_trailer_scratch/${SLUG}.XXXXXX")"
cleanup() {
  rm -rf "$WORK_DIR"
}
trap cleanup EXIT

export TMPDIR="$WORK_DIR"
export XDG_DATA_HOME="$WORK_DIR/xdg_data"
export XDG_CONFIG_HOME="$WORK_DIR/xdg_cfg"
mkdir -p "$XDG_DATA_HOME" "$XDG_CONFIG_HOME"

RAW_AVI="$WORK_DIR/raw.avi"
TMP_MP4="$WORK_DIR/encoded.mp4"

log "Recording ${SECONDS_DUR}s (${TOTAL_FRAMES} frames @ ${FPS} FPS, ${WIDTH}x${HEIGHT}) for '$SLUG'..."

GODOT_CMD=(
  "$GODOT_BIN"
  --path "$GAME_DIR"
  --rendering-driver "$RENDER_DRIVER"
  --windowed
  --resolution "${WIDTH}x${HEIGHT}"
  --fixed-fps "$FPS"
  --quit-after "$TOTAL_FRAMES"
  --write-movie "$RAW_AVI"
  "${EXTRA_ARGS[@]}"
)

if [[ -z "${DISPLAY:-}" ]]; then
  if command -v xvfb-run >/dev/null 2>&1; then
    GODOT_CMD=(xvfb-run -a -s "-screen 0 ${WIDTH}x${HEIGHT}x24" "${GODOT_CMD[@]}")
  else
    err "DISPLAY is not set and xvfb-run is not installed."
  fi
fi

timeout --kill-after=5 "$WALL_TIMEOUT" "${GODOT_CMD[@]}" >/dev/null 2>&1 || true

[[ -s "$RAW_AVI" ]] || err "Godot movie capture failed: $RAW_AVI was not created."

log "Transcoding raw AVI ($(du -h "$RAW_AVI" | cut -f1)) -> fast-start H.264 MP4 (${BITRATE_KBPS} kbps)..."

if command -v ffmpeg >/dev/null 2>&1; then
  ffmpeg -y -hide_banner -loglevel error \
    -i "$RAW_AVI" \
    -vf "scale=${WIDTH}:${HEIGHT}:flags=lanczos,format=yuv420p" \
    -c:v libx264 -preset fast -b:v "${BITRATE_KBPS}k" -maxrate "$(( BITRATE_KBPS * 3 / 2 ))k" -bufsize "$(( BITRATE_KBPS * 2 ))k" \
    -c:a aac -b:a 128k \
    -movflags +faststart \
    "$TMP_MP4"
elif command -v gst-launch-1.0 >/dev/null 2>&1; then
  BPS=$(( BITRATE_KBPS * 1000 ))
  # Try muxing both video + audio first; fall back to video-only if raw AVI has no audio stream
  if ! gst-launch-1.0 -q \
      filesrc location="$RAW_AVI" ! avidemux name=demux \
      demux.video_0 ! queue ! decodebin ! videoconvert ! videoscale ! \
        "video/x-raw,format=I420,width=${WIDTH},height=${HEIGHT}" ! \
        openh264enc bitrate="$BPS" complexity=high ! h264parse ! mux.video_0 \
      demux.audio_0 ! queue ! decodebin ! audioconvert ! audioresample ! \
        avenc_aac bitrate=128000 ! aacparse ! mux.audio_0 \
      mp4mux name=mux faststart=true faststart-file="$WORK_DIR/faststart.tmp" ! \
        filesink location="$TMP_MP4" >/dev/null 2>&1; then
    rm -f "$TMP_MP4" "$WORK_DIR/faststart.tmp"
    gst-launch-1.0 -q \
      filesrc location="$RAW_AVI" ! avidemux name=demux \
      demux.video_0 ! queue ! decodebin ! videoconvert ! videoscale ! \
        "video/x-raw,format=I420,width=${WIDTH},height=${HEIGHT}" ! \
        openh264enc bitrate="$BPS" complexity=high ! h264parse ! \
      mp4mux faststart=true faststart-file="$WORK_DIR/faststart.tmp" ! \
        filesink location="$TMP_MP4"
  fi
else
  err "Neither ffmpeg nor gst-launch-1.0 is installed for H.264 MP4 encoding."
fi

[[ -s "$TMP_MP4" ]] || err "Transcode failed: $TMP_MP4 is empty."

MAX_BYTES=$(( 8 * 1024 * 1024 ))
ACTUAL_BYTES="$(stat -c%s "$TMP_MP4")"
if (( ACTUAL_BYTES > MAX_BYTES )); then
  err "Encoded trailer is $(( ACTUAL_BYTES / 1024 )) KB (> 8192 KB limit). Lower --seconds or --bitrate."
fi

mkdir -p "$(dirname "$OUT_PATH")"
mv -f "$TMP_MP4" "$OUT_PATH"
ok "Saved verified fast-start trailer -> $OUT_PATH ($(du -h "$OUT_PATH" | cut -f1))"
