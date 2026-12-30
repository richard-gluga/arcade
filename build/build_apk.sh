#!/usr/bin/env bash
# ==============================================================================
# Universal Anbernic RG477V Android APK Build & Deploy Pipeline
# ==============================================================================
# Compiles any Godot 4 game under games/<name> (or an arbitrary project path)
# into a signed, verified arm64-v8a Android .apk ready to sideload or deploy via
# adb onto the Anbernic RG477V (Dimensity 8300 / Mali-G615 MC6 / Android 14 /
# 1280x960 @ 120Hz handheld + 1080p 16:9 USB-C DisplayPort docked output).
# See dev_notes/ANBERNIC_RG477V.md for hardware specs & optimization guidelines.
#
# Automatically bootstraps (disk-smart, ~285 MB total instead of multi-GB SDKs):
#   1. Minimal Android SDK (platform-tools/adb + build-tools/36.1.0/apksigner)
#   2. Android Debug Keystore (~/.local/share/godot/keystores/debug.keystore)
#   3. Godot Android-only export templates via HTTP Byte-Range ZIP streaming
#   4. Missing export_presets.cfg for brand-new games under games/<name>/
# ==============================================================================

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
GAMES_DIR="$REPO_ROOT/games"
DIST_DIR="$SCRIPT_DIR/dist"

GODOT_BIN="${GODOT_BIN:-$(command -v godot || echo "$HOME/.local/bin/godot")}"
GODOT_DATA_DIR="${XDG_DATA_HOME:-$HOME/.local/share}/godot"
GODOT_CONFIG_DIR="${XDG_CONFIG_HOME:-$HOME/.config}/godot"
ANDROID_SDK_DIR="${ANDROID_SDK_ROOT:-$GODOT_DATA_DIR/android-sdk}"
KEYSTORE_DIR="$GODOT_DATA_DIR/keystores"
DEBUG_KEYSTORE="$KEYSTORE_DIR/debug.keystore"
BUILD_TOOLS_VER="36.1.0"
BUILD_TOOLS_ARCHIVE="build-tools_r36.1_linux.zip"
PLATFORM_VER="android-36"
PLATFORM_ARCHIVE="platform-36_r02.zip"
CMDLINE_TOOLS_ARCHIVE="commandlinetools-linux-9862592_latest.zip"
PRESET_NAME="Anbernic RG477V (Android arm64)"

usage() {
  cat <<EOF
Usage:
  $(basename "$0") <game-name-or-path> [options]
  $(basename "$0") --all [options]
  $(basename "$0") --list
  $(basename "$0") --setup-only

Targets:
  <game-name-or-path>   Name of a folder in games/ (e.g. 'lumina') or path to a Godot project
  --all                 Compile all games discovered under games/*/project.godot
  --list                List available games and already-built APKs in build/dist/
  --setup-only          Download/configure Android build tools & Godot templates without building

Options:
  --debug               Build debug-signed APK (default; immediately installable on RG477V)
  --release             Build release-optimized APK (falls back to debug-signed if no release keystore is configured)
  --clean-cache         Remove transient games/<id>/.godot cache & superseded duplicate APKs after build
  --output <file.apk>   Custom output APK path (valid when building a single game)
  --deploy [ip:port]    Install the built APK onto a connected Android device via USB or Wi-Fi adb
  --launch              After --deploy, launch the game immediately on the device
  -h, --help            Show this help message

Examples:
  ./build/build_apk.sh lumina
  ./build/build_apk.sh --all --release
  ./build/build_apk.sh lumina --deploy <RG477V_IP>:5555 --launch
EOF
}

log()  { printf "\033[1;36m[rg477v-build]\033[0m %s\n" "$*"; }
ok()   { printf "\033[1;32m[   OK   ]\033[0m %s\n" "$*"; }
warn() { printf "\033[1;33m[  WARN  ]\033[0m %s\n" "$*" >&2; }
err()  { printf "\033[1;31m[ ERROR  ]\033[0m %s\n" "$*" >&2; exit 1; }

detect_java_home() {
  if [[ -n "${JAVA_HOME:-}" && -x "$JAVA_HOME/bin/java" ]]; then
    echo "$JAVA_HOME"
    return
  fi
  local java_bin
  java_bin="$(command -v java || true)"
  [[ -n "$java_bin" ]] || err "Java JDK (17+) is required. Install with: sudo apt install openjdk-21-jdk"
  local resolved
  resolved="$(readlink -f "$java_bin")"
  echo "$(cd "$(dirname "$resolved")/.." && pwd)"
}

ensure_godot_and_versions() {
  [[ -x "$GODOT_BIN" ]] || err "Godot 4 binary not found at $GODOT_BIN"
  # Example output: 4.8.stable.official.6b1d9928d
  local raw_ver
  raw_ver="$("$GODOT_BIN" --version | head -n1 | tr -d '\r\n')"
  GODOT_MAJOR="$(echo "$raw_ver" | cut -d. -f1)"
  GODOT_MINOR="$(echo "$raw_ver" | cut -d. -f2)"
  GODOT_STATUS="$(echo "$raw_ver" | cut -d. -f3)"
  # Check if patch number exists before status (e.g. 4.8.1.stable vs 4.8.stable)
  if [[ "$GODOT_STATUS" =~ ^[0-9]+$ ]]; then
    GODOT_PATCH="$GODOT_STATUS"
    GODOT_STATUS="$(echo "$raw_ver" | cut -d. -f4)"
    GODOT_VER_NUM="${GODOT_MAJOR}.${GODOT_MINOR}.${GODOT_PATCH}"
  else
    GODOT_PATCH=""
    GODOT_VER_NUM="${GODOT_MAJOR}.${GODOT_MINOR}"
  fi
  GODOT_TEMPLATE_DIR="$GODOT_DATA_DIR/export_templates/${GODOT_VER_NUM}.${GODOT_STATUS}"
  GODOT_RELEASE_TAG="${GODOT_VER_NUM}-${GODOT_STATUS}"
  GODOT_SETTINGS_FILE="$GODOT_CONFIG_DIR/editor_settings-${GODOT_MAJOR}.${GODOT_MINOR}.tres"
}

bootstrap_android_sdk() {
  mkdir -p "$ANDROID_SDK_DIR/platforms"

  if [[ ! -x "$ANDROID_SDK_DIR/platform-tools/adb" ]]; then
    log "Downloading official Android SDK platform-tools (adb)..."
    local tmp_zip tmp_dir
    tmp_zip="$(mktemp --suffix=.zip)"
    tmp_dir="$(mktemp -d)"
    curl -fL --progress-bar "https://dl.google.com/android/repository/platform-tools-latest-linux.zip" -o "$tmp_zip"
    unzip -q "$tmp_zip" -d "$tmp_dir"
    rm -rf "$ANDROID_SDK_DIR/platform-tools"
    mv "$tmp_dir/platform-tools" "$ANDROID_SDK_DIR/platform-tools"
    rm -rf "$tmp_zip" "$tmp_dir"
    ok "Installed platform-tools -> $ANDROID_SDK_DIR/platform-tools"
  fi

  if [[ ! -x "$ANDROID_SDK_DIR/build-tools/$BUILD_TOOLS_VER/apksigner" ]]; then
    log "Downloading official Android SDK build-tools ${BUILD_TOOLS_VER} (apksigner & zipalign)..."
    local tmp_zip tmp_dir extracted_root
    tmp_zip="$(mktemp --suffix=.zip)"
    tmp_dir="$(mktemp -d)"
    curl -fL --progress-bar "https://dl.google.com/android/repository/${BUILD_TOOLS_ARCHIVE}" -o "$tmp_zip"
    unzip -q "$tmp_zip" -d "$tmp_dir"
    extracted_root="$(dirname "$(find "$tmp_dir" -maxdepth 3 -name apksigner | head -n1)")"
    [[ -n "$extracted_root" && -f "$extracted_root/apksigner" ]] || err "Failed to locate apksigner in build-tools archive"
    mkdir -p "$ANDROID_SDK_DIR/build-tools"
    rm -rf "$ANDROID_SDK_DIR/build-tools/$BUILD_TOOLS_VER"
    mv "$extracted_root" "$ANDROID_SDK_DIR/build-tools/$BUILD_TOOLS_VER"
    rm -rf "$tmp_zip" "$tmp_dir"
    ok "Installed build-tools $BUILD_TOOLS_VER -> $ANDROID_SDK_DIR/build-tools/$BUILD_TOOLS_VER"
  fi

  if [[ ! -f "$ANDROID_SDK_DIR/platforms/$PLATFORM_VER/android.jar" ]]; then
    log "Downloading official Android SDK platform ${PLATFORM_VER}..."
    local tmp_zip tmp_dir extracted_root
    tmp_zip="$(mktemp --suffix=.zip)"
    tmp_dir="$(mktemp -d)"
    curl -fL --progress-bar "https://dl.google.com/android/repository/${PLATFORM_ARCHIVE}" -o "$tmp_zip"
    unzip -q "$tmp_zip" -d "$tmp_dir"
    extracted_root="$(dirname "$(find "$tmp_dir" -maxdepth 3 -name android.jar | head -n1)")"
    [[ -n "$extracted_root" && -f "$extracted_root/android.jar" ]] || err "Failed to locate android.jar in platform archive"
    mkdir -p "$ANDROID_SDK_DIR/platforms"
    rm -rf "$ANDROID_SDK_DIR/platforms/$PLATFORM_VER"
    mv "$extracted_root" "$ANDROID_SDK_DIR/platforms/$PLATFORM_VER"
    rm -rf "$tmp_zip" "$tmp_dir"
    ok "Installed platform $PLATFORM_VER -> $ANDROID_SDK_DIR/platforms/$PLATFORM_VER"
  fi

  if [[ ! -x "$ANDROID_SDK_DIR/cmdline-tools/latest/bin/sdkmanager" ]]; then
    log "Downloading official Android SDK cmdline-tools..."
    local tmp_zip tmp_dir extracted_root
    tmp_zip="$(mktemp --suffix=.zip)"
    tmp_dir="$(mktemp -d)"
    curl -fL --progress-bar "https://dl.google.com/android/repository/${CMDLINE_TOOLS_ARCHIVE}" -o "$tmp_zip"
    unzip -q "$tmp_zip" -d "$tmp_dir"
    extracted_root="$(dirname "$(dirname "$(find "$tmp_dir" -maxdepth 4 -name sdkmanager | head -n1)")")"
    [[ -n "$extracted_root" && -x "$extracted_root/bin/sdkmanager" ]] || err "Failed to locate sdkmanager in cmdline-tools archive"
    mkdir -p "$ANDROID_SDK_DIR/cmdline-tools"
    rm -rf "$ANDROID_SDK_DIR/cmdline-tools/latest"
    mv "$extracted_root" "$ANDROID_SDK_DIR/cmdline-tools/latest"
    rm -rf "$tmp_zip" "$tmp_dir"
    ok "Installed cmdline-tools -> $ANDROID_SDK_DIR/cmdline-tools/latest"
  fi
}

bootstrap_debug_keystore() {
  local java_home="$1"
  local keytool_bin="$java_home/bin/keytool"
  [[ -x "$keytool_bin" ]] || keytool_bin="$(command -v keytool)"
  mkdir -p "$KEYSTORE_DIR"

  if [[ ! -f "$DEBUG_KEYSTORE" ]]; then
    log "Generating Android debug signing keystore..."
    "$keytool_bin" -genkeypair -v \
      -keystore "$DEBUG_KEYSTORE" \
      -storepass android \
      -alias androiddebugkey \
      -keypass android \
      -keyalg RSA \
      -keysize 2048 \
      -validity 10000 \
      -dname "CN=Android Debug,O=Android,C=US" >/dev/null 2>&1
    ok "Created keystore -> $DEBUG_KEYSTORE"
  fi
}

bootstrap_godot_android_templates() {
  mkdir -p "$GODOT_TEMPLATE_DIR"
  if [[ -f "$GODOT_TEMPLATE_DIR/android_debug.apk" && -f "$GODOT_TEMPLATE_DIR/android_release.apk" ]]; then
    return
  fi

  local tpz_url="https://github.com/godotengine/godot/releases/download/${GODOT_RELEASE_TAG}/Godot_v${GODOT_RELEASE_TAG}_export_templates.tpz"
  log "Fetching Godot ${GODOT_RELEASE_TAG} Android export templates (HTTP Byte-Range selective extraction)..."

  python3 - "$tpz_url" "$GODOT_TEMPLATE_DIR" <<'PYEOF'
import os
import struct
import sys
import urllib.request
import zlib

tpz_url, out_dir = sys.argv[1], sys.argv[2]
wanted = {
    "templates/android_debug.apk": "android_debug.apk",
    "templates/android_release.apk": "android_release.apk",
    "templates/version.txt": "version.txt",
}

# Resolve redirect & obtain exact Content-Length
head_req = urllib.request.Request(tpz_url, method="HEAD")
with urllib.request.urlopen(head_req, timeout=30) as resp:
    final_url = resp.geturl()
    total_size = int(resp.headers["Content-Length"])

def fetch_range(start: int, end: int) -> bytes:
    req = urllib.request.Request(final_url, headers={"Range": f"bytes={start}-{end}"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()

tail_len = min(65536, total_size)
tail = fetch_range(total_size - tail_len, total_size - 1)
eocd = tail.rfind(b"PK\x05\x06")
if eocd < 0:
    raise RuntimeError("Invalid TPZ archive: EOCD signature not found")

cd_size, cd_offset = struct.unpack_from("<II", tail, eocd + 12)
cd = fetch_range(cd_offset, cd_offset + cd_size - 1)

entries = {}
pos = 0
while pos < len(cd):
    if cd[pos:pos+4] != b"PK\x01\x02":
        raise RuntimeError("Corrupt central directory entry")
    comp_method, _, _, crc32_expected, csize, usize, fn_len, ex_len, cm_len = struct.unpack_from(
        "<HHHIIIHHH", cd, pos + 10
    )
    local_off, = struct.unpack_from("<I", cd, pos + 42)
    name = cd[pos + 46 : pos + 46 + fn_len].decode("utf-8")
    if name in wanted:
        entries[name] = (comp_method, crc32_expected, csize, usize, local_off)
    pos += 46 + fn_len + ex_len + cm_len

for arc_name, dest_name in wanted.items():
    if arc_name not in entries:
        raise RuntimeError(f"Missing {arc_name} in {tpz_url}")
    dest_path = os.path.join(out_dir, dest_name)
    comp_method, crc32_expected, csize, usize, local_off = entries[arc_name]
    if os.path.exists(dest_path) and os.path.getsize(dest_path) == usize:
        continue

    lfh = fetch_range(local_off, local_off + 29)
    if lfh[:4] != b"PK\x03\x04":
        raise RuntimeError(f"Invalid local file header for {arc_name}")
    l_fn_len, l_ex_len = struct.unpack_from("<HH", lfh, 26)
    data_start = local_off + 30 + l_fn_len + l_ex_len
    data_end = data_start + csize - 1

    print(f"  -> Streaming {dest_name} ({csize / 1e6:.1f} MB compressed)...", flush=True)
    tmp_path = dest_path + ".part"
    req = urllib.request.Request(final_url, headers={"Range": f"bytes={data_start}-{data_end}"})
    decomp = zlib.decompressobj(-zlib.MAX_WBITS) if comp_method == 8 else None
    crc = 0
    written = 0

    with urllib.request.urlopen(req, timeout=180) as stream, open(tmp_path, "wb") as f_out:
        while True:
            chunk = stream.read(1024 * 1024)
            if not chunk:
                break
            raw = decomp.decompress(chunk) if decomp else chunk
            if raw:
                crc = zlib.crc32(raw, crc)
                f_out.write(raw)
                written += len(raw)
        if decomp:
            tail_raw = decomp.flush()
            if tail_raw:
                crc = zlib.crc32(tail_raw, crc)
                f_out.write(tail_raw)
                written += len(tail_raw)

    if written != usize or (crc & 0xFFFFFFFF) != crc32_expected:
        os.remove(tmp_path)
        raise RuntimeError(f"Integrity check failed for {dest_name} (size {written}/{usize}, crc {crc:#x}/{crc32_expected:#x})")
    os.replace(tmp_path, dest_path)
PYEOF

  ok "Installed Godot Android export templates -> $GODOT_TEMPLATE_DIR"
}

configure_godot_editor_settings() {
  local java_home="$1"
  mkdir -p "$GODOT_CONFIG_DIR"

  # Ensure Godot generates default editor_settings file if not present yet
  if [[ ! -f "$GODOT_SETTINGS_FILE" ]]; then
    cat >"$GODOT_SETTINGS_FILE" <<EOF
[gd_resource type="EditorSettings" format=3]

[resource]
EOF
  fi

  python3 - "$GODOT_SETTINGS_FILE" "$ANDROID_SDK_DIR" "$java_home" "$DEBUG_KEYSTORE" <<'PYEOF'
import re
import sys

settings_path, sdk_dir, java_dir, keystore_path = sys.argv[1:5]
with open(settings_path, "r", encoding="utf-8") as f:
    text = f.read()

desired = {
    "export/android/android_sdk_path": f'"{sdk_dir}"',
    "export/android/java_sdk_path": f'"{java_dir}"',
    "export/android/debug_keystore": f'"{keystore_path}"',
    "export/android/debug_keystore_user": '"androiddebugkey"',
    "export/android/debug_keystore_pass": '"android"',
}

if "[resource]" not in text:
    text = text.rstrip() + "\n\n[resource]\n"

for key, val in desired.items():
    pattern = rf"(?m)^{re.escape(key)}\s*=.*$"
    replacement = f"{key} = {val}"
    if re.search(pattern, text):
        text = re.sub(pattern, replacement, text)
    else:
        text = text.replace("[resource]", f"[resource]\n{replacement}", 1)

with open(settings_path, "w", encoding="utf-8") as f:
    f.write(text)
PYEOF
}

ensure_toolchain() {
  ensure_godot_and_versions
  local java_home
  java_home="$(detect_java_home)"
  bootstrap_android_sdk
  bootstrap_debug_keystore "$java_home"
  bootstrap_godot_android_templates
  configure_godot_editor_settings "$java_home"
}

resolve_game_dir() {
  local arg="$1"
  if [[ -f "$arg/project.godot" ]]; then
    echo "$(cd "$arg" && pwd)"
  elif [[ -f "$GAMES_DIR/$arg/project.godot" ]]; then
    echo "$(cd "$GAMES_DIR/$arg" && pwd)"
  elif [[ -f "$REPO_ROOT/$arg/project.godot" ]]; then
    echo "$(cd "$REPO_ROOT/$arg" && pwd)"
  else
    err "Could not find a Godot project (project.godot) for '$arg' (checked '$arg' and '$GAMES_DIR/$arg')"
  fi
}

ensure_android_export_preset() {
  local game_dir="$1"
  local slug="$2"
  local presets_file="$game_dir/export_presets.cfg"

  # Ensure ETC2/ASTC mobile VRAM texture compression is enabled in project.godot (required by Godot 4 Android export)
  python3 - "$game_dir/project.godot" <<'PYEOF'
import re, sys
p = sys.argv[1]
txt = open(p, encoding="utf-8").read()
key = "textures/vram_compression/import_etc2_astc"
if re.search(rf"(?m)^{re.escape(key)}\s*=\s*true\b", txt):
    sys.exit(0)
if re.search(rf"(?m)^{re.escape(key)}\s*=", txt):
    txt = re.sub(rf"(?m)^{re.escape(key)}\s*=.*$", f"{key}=true", txt)
elif "[rendering]" in txt:
    txt = txt.replace("[rendering]", f"[rendering]\n\n{key}=true", 1)
else:
    txt = txt.rstrip() + f"\n\n[rendering]\n\n{key}=true\n"
open(p, "w", encoding="utf-8").write(txt)
PYEOF

  # Read human-readable game title & icon from project.godot
  local app_name
  app_name="$(python3 - "$game_dir/project.godot" "$slug" <<'PYEOF'
import re, sys
proj_path, fallback = sys.argv[1], sys.argv[2]
txt = open(proj_path, encoding="utf-8").read()
m = re.search(r'(?m)^config/name="([^"]+)"', txt)
print(m.group(1) if m else fallback.replace("_", " ").title())
PYEOF
)"

  local pkg_slug
  pkg_slug="$(echo "$slug" | tr '[:upper:]-' '[:lower:]_' | tr -cd 'a-z0-9_')"
  [[ "$pkg_slug" =~ ^[a-z] ]] || pkg_slug="game_${pkg_slug}"
  local pkg_id="com.opensloparcade.${pkg_slug}"
  local manifest_ver="0.1.0"
  if [[ -f "$game_dir/manifest.json" ]]; then
    manifest_ver="$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1]))["version"])' "$game_dir/manifest.json" 2>/dev/null || echo "0.1.0")"
  fi

  if [[ ! -f "$presets_file" ]]; then
    log "No export_presets.cfg found in $slug — generating RG477V arm64-v8a preset ($pkg_id v$manifest_ver)..." >&2
    cat >"$presets_file" <<EOF
[preset.0]

name="$PRESET_NAME"
platform="Android"
runnable=true
dedicated_server=false
custom_features="rg477v"
export_filter="all_resources"
include_filter=""
exclude_filter="tests/*,store/*,manifest.json,*.md"
export_path="../../build/dist/${slug}-rg477v.apk"
encryption_include_filters=""
encryption_exclude_filters=""
encrypt_pck=false
encrypt_directory=false

[preset.0.options]

custom_template/debug=""
custom_template/release=""
gradle_build/use_gradle_build=false
gradle_build/export_format=0
gradle_build/min_sdk=""
gradle_build/target_sdk=""
architectures/armeabi-v7a=false
architectures/arm64-v8a=true
architectures/x86=false
architectures/x86_64=false
version/code=1
version/name="$manifest_ver"
package/unique_name="$pkg_id"
package/name="$app_name"
package/signed=true
package/app_category=0
screen/immersive_mode=true
screen/support_small=true
screen/support_normal=true
screen/support_large=true
screen/support_xlarge=true
xr_features/xr_mode=0
EOF
  fi

  # Extract the exact Android preset name & unique package name from export_presets.cfg
  python3 - "$presets_file" <<'PYEOF'
import configparser, sys
cfg = configparser.ConfigParser(interpolation=None)
cfg.read(sys.argv[1], encoding="utf-8")
for sec in cfg.sections():
    if not sec.endswith(".options") and cfg.get(sec, "platform", fallback="").strip('"') == "Android":
        name = cfg.get(sec, "name", fallback="Android").strip('"')
        opt_sec = sec + ".options"
        pkg = cfg.get(opt_sec, "package/unique_name", fallback="").strip('"') if cfg.has_section(opt_sec) else ""
        print(f"{name}|{pkg}")
        sys.exit(0)
sys.exit(1)
PYEOF
}

build_single_game() {
  local game_dir="$1"
  local build_mode="$2"
  local custom_out="$3"
  local slug
  slug="$(basename "$game_dir")"

  log "Preparing build for '$slug' ($game_dir) [mode: $build_mode]..."

  local preset_info active_preset pkg_name
  preset_info="$(ensure_android_export_preset "$game_dir" "$slug")" || err "No Android export preset found in $game_dir/export_presets.cfg"
  active_preset="${preset_info%%|*}"
  pkg_name="${preset_info#*|}"

  if [[ -f "$game_dir/manifest.json" ]]; then
    python3 - "$game_dir/manifest.json" "$game_dir/export_presets.cfg" "$build_mode" <<'PYEOF' || exit 1
import configparser, json, sys
mpath, eppath, mode = sys.argv[1:4]
mver = json.load(open(mpath, encoding="utf-8")).get("version", "")
cfg = configparser.ConfigParser(interpolation=None, delimiters=("=",))
cfg.read(eppath, encoding="utf-8")
for sec in cfg.sections():
    if not sec.endswith(".options") and cfg.get(sec, "platform", fallback="").strip('"') == "Android":
        opt = sec + ".options"
        vname = cfg.get(opt, "version/name", fallback="").strip().strip('"')
        vcode = cfg.get(opt, "version/code", fallback="").strip()
        if vname != mver or not vcode.isdigit() or int(vcode) < 1:
            msg = (f"export_presets.cfg has version/name='{vname}', version/code='{vcode}' "
                   f"while manifest.json has version='{mver}' (must align for Obtainium updates)")
            if mode == "release":
                print(f"[ ERROR  ] {msg}", file=sys.stderr)
                sys.exit(1)
            print(f"[  WARN  ] {msg}", file=sys.stderr)
        break
PYEOF
  fi

  mkdir -p "$DIST_DIR"

  # If --release was requested without a release keystore configured in export_presets.cfg
  # or Godot editor settings, fall back cleanly to debug-signed mode instead of failing at 98%.
  if [[ "$build_mode" == "release" ]]; then
    local has_rel_ks
    has_rel_ks="$(python3 - "$game_dir/export_presets.cfg" "$GODOT_SETTINGS_FILE" <<'PYEOF'
import os, re, sys
for p in sys.argv[1:]:
    if os.path.isfile(p):
        txt = open(p, encoding="utf-8", errors="ignore").read()
        m = re.search(r'(?m)^(?:keystore/release|export/android/release_keystore)\s*=\s*"([^"]+)"', txt)
        if m and os.path.isfile(m.group(1)):
            print("yes")
            sys.exit(0)
print("no")
PYEOF
)"
    if [[ "$has_rel_ks" != "yes" ]]; then
      warn "No release keystore configured for '$slug' — falling back to debug-signed APK export."
      build_mode="debug"
    fi
  fi

  local out_apk="$custom_out"
  if [[ -z "$out_apk" ]]; then
    out_apk="$DIST_DIR/${slug}-rg477v-${build_mode}.apk"
  else
    mkdir -p "$(dirname "$out_apk")"
    out_apk="$(cd "$(dirname "$out_apk")" && pwd)/$(basename "$out_apk")"
  fi

  # Ensure project resources & global classes are imported first
  "$GODOT_BIN" --headless --import --path "$game_dir" >/dev/null 2>&1 || true

  local export_flag="--export-debug"
  if [[ "$build_mode" == "release" ]]; then
    export_flag="--export-release"
  fi

  rm -f "$out_apk" "${out_apk}.idsig" "${out_apk}.sha256"
  log "Exporting '$active_preset' -> $out_apk ..."
  "$GODOT_BIN" --headless --path "$game_dir" "$export_flag" "$active_preset" "$out_apk"

  [[ -f "$out_apk" ]] || err "Export failed: $out_apk was not created"

  # Verify APK cryptographic signature & arm64-v8a native payload
  local apksigner_bin="$ANDROID_SDK_DIR/build-tools/$BUILD_TOOLS_VER/apksigner"
  local aapt2_bin="$ANDROID_SDK_DIR/build-tools/$BUILD_TOOLS_VER/aapt2"
  "$apksigner_bin" verify --v1-signing-enabled false "$out_apk" >/dev/null 2>&1 || "$apksigner_bin" verify "$out_apk"
  if [[ -x "$aapt2_bin" ]]; then
    local badging_pkg
    badging_pkg="$("$aapt2_bin" dump badging "$out_apk" 2>/dev/null | head -n1 || true)"
    [[ -z "$badging_pkg" ]] || log "APK Identity: $badging_pkg"
  fi

  python3 - "$out_apk" <<'PYEOF'
import sys, zipfile
apk = sys.argv[1]
with zipfile.ZipFile(apk, "r") as zf:
    names = zf.namelist()
    has_arm64 = any(n.startswith("lib/arm64-v8a/") and n.endswith(".so") for n in names)
    has_manifest = "AndroidManifest.xml" in names
    if not (has_arm64 and has_manifest):
        raise SystemExit(f"APK validation failed: arm64={has_arm64}, manifest={has_manifest}")
PYEOF

  sha256sum "$out_apk" > "${out_apk}.sha256"
  local size_human
  size_human="$(du -h "$out_apk" | cut -f1)"

  ok "Compiled & verified APK: $out_apk ($size_human, arm64-v8a, Android signature valid)"

  if [[ "$CLEAN_CACHE" == "true" ]]; then
    rm -rf "$game_dir/.godot"
    if [[ -z "$custom_out" ]]; then
      local alt_mode="release"
      [[ "$build_mode" == "release" ]] && alt_mode="debug"
      rm -f "$DIST_DIR/${slug}-rg477v-${alt_mode}.apk" \
            "$DIST_DIR/${slug}-rg477v-${alt_mode}.apk.idsig" \
            "$DIST_DIR/${slug}-rg477v-${alt_mode}.apk.sha256"
    fi
    log "Cleaned transient .godot cache and duplicate APKs for '$slug'."
  fi

  LAST_BUILT_APK="$out_apk"
  LAST_BUILT_PKG="$pkg_name"
}

deploy_apk() {
  local apk_path="$1"
  local pkg_name="$2"
  local target_addr="$3"
  local auto_launch="$4"
  local adb_bin="$ANDROID_SDK_DIR/platform-tools/adb"
  [[ -x "$adb_bin" ]] || adb_bin="$(command -v adb)"

  if [[ -n "$target_addr" ]]; then
    log "Connecting wireless adb to $target_addr ..."
    "$adb_bin" connect "$target_addr"
  fi

  local dev_count
  dev_count="$("$adb_bin" devices | awk 'NR>1 && $2=="device" {count++} END {print count+0}')"
  [[ "$dev_count" -gt 0 ]] || err "No online Android device detected via adb. Connect USB-C or run: adb pair <IP:PORT> && ./build/build_apk.sh <game> --deploy <IP:PORT>"

  local serial_args=()
  if [[ -n "$target_addr" ]]; then
    serial_args=(-s "$target_addr")
  fi

  log "Installing $(basename "$apk_path") onto device..."
  "$adb_bin" "${serial_args[@]}" install -r "$apk_path"
  ok "Installed $pkg_name onto device!"

  if [[ "$auto_launch" == "true" && -n "$pkg_name" ]]; then
    log "Launching $pkg_name on device..."
    "$adb_bin" "${serial_args[@]}" shell monkey -p "$pkg_name" -c android.intent.category.LAUNCHER 1 >/dev/null
    ok "Game launched on Anbernic RG477V!"
  fi
}

list_games_and_apks() {
  echo "=== Discoverable Games ($GAMES_DIR) ==="
  local found=0
  if [[ -d "$GAMES_DIR" ]]; then
    for proj in "$GAMES_DIR"/*/project.godot; do
      [[ -f "$proj" ]] || continue
      found=1
      local gdir gslug
      gdir="$(dirname "$proj")"
      gslug="$(basename "$gdir")"
      printf "  • %-18s (%s)\n" "$gslug" "$gdir"
    done
  fi
  [[ "$found" -eq 1 ]] || echo "  (none found)"

  echo ""
  echo "=== Compiled RG477V APKs ($DIST_DIR) ==="
  local apk_found=0
  if [[ -d "$DIST_DIR" ]]; then
    for apk in "$DIST_DIR"/*.apk; do
      [[ -f "$apk" ]] || continue
      apk_found=1
      printf "  • %-36s %6s\n" "$(basename "$apk")" "$(du -h "$apk" | cut -f1)"
    done
  fi
  [[ "$apk_found" -eq 1 ]] || echo "  (no APKs compiled yet)"
}

# --- CLI Argument Parsing ---
TARGETS=()
BUILD_ALL=false
SETUP_ONLY=false
LIST_ONLY=false
BUILD_MODE="debug"
CLEAN_CACHE=false
CUSTOM_OUT=""
DO_DEPLOY=false
DEPLOY_ADDR=""
AUTO_LAUNCH=false
LAST_BUILT_APK=""
LAST_BUILT_PKG=""

if [[ $# -eq 0 ]]; then
  usage
  exit 1
fi

while [[ $# -gt 0 ]]; do
  case "$1" in
    -h|--help)
      usage
      exit 0
      ;;
    --list)
      LIST_ONLY=true
      shift
      ;;
    --setup-only)
      SETUP_ONLY=true
      shift
      ;;
    --all)
      BUILD_ALL=true
      shift
      ;;
    --debug)
      BUILD_MODE="debug"
      shift
      ;;
    --release)
      BUILD_MODE="release"
      shift
      ;;
    --clean-cache)
      CLEAN_CACHE=true
      shift
      ;;
    --output|-o)
      [[ $# -ge 2 ]] || err "--output requires a file path"
      CUSTOM_OUT="$2"
      shift 2
      ;;
    --deploy)
      DO_DEPLOY=true
      if [[ $# -ge 2 && ! "$2" =~ ^- ]]; then
        DEPLOY_ADDR="$2"
        shift 2
      else
        shift
      fi
      ;;
    --launch)
      AUTO_LAUNCH=true
      shift
      ;;
    -*)
      err "Unknown option: $1 (run with --help for usage)"
      ;;
    *)
      TARGETS+=("$1")
      shift
      ;;
  esac
done

if [[ "$LIST_ONLY" == "true" ]]; then
  list_games_and_apks
  exit 0
fi

# Route temporary files (apksigner / Java / mktemp) into build/dist/_tmp instead of /tmp
# so hosts with small tmpfs quotas (~50 MB) never fail mid-signing.
mkdir -p "$DIST_DIR"
WORK_TMP_DIR="$(mktemp -d "$DIST_DIR/_tmp.XXXXXX")"
cleanup_work_tmp() {
  rm -rf "$WORK_TMP_DIR"
}
trap cleanup_work_tmp EXIT
export TMPDIR="$WORK_TMP_DIR"
export JAVA_TOOL_OPTIONS="${JAVA_TOOL_OPTIONS:+$JAVA_TOOL_OPTIONS }-Djava.io.tmpdir=$WORK_TMP_DIR"

ensure_toolchain

if [[ "$SETUP_ONLY" == "true" ]]; then
  ok "Android SDK, debug keystore, and Godot ${GODOT_RELEASE_TAG} Android export templates are ready."
  exit 0
fi

if [[ "$BUILD_ALL" == "true" ]]; then
  [[ -z "$CUSTOM_OUT" ]] || err "--output cannot be combined with --all"
  for proj in "$GAMES_DIR"/*/project.godot; do
    [[ -f "$proj" ]] || continue
    TARGETS+=("$(dirname "$proj")")
  done
  [[ ${#TARGETS[@]} -gt 0 ]] || err "No games found in $GAMES_DIR/*/project.godot"
fi

[[ ${#TARGETS[@]} -gt 0 ]] || err "Specify a game name (e.g. 'lumina') or --all"
[[ ${#TARGETS[@]} -eq 1 || -z "$CUSTOM_OUT" ]] || err "--output can only be used when building a single game"

for t in "${TARGETS[@]}"; do
  gdir="$(resolve_game_dir "$t")"
  build_single_game "$gdir" "$BUILD_MODE" "$CUSTOM_OUT"
  if [[ "$DO_DEPLOY" == "true" ]]; then
    deploy_apk "$LAST_BUILT_APK" "$LAST_BUILT_PKG" "$DEPLOY_ADDR" "$AUTO_LAUNCH"
  fi
done

echo ""
log "Ready for Anbernic RG477V upload when your device arrives:"
echo "  • Wireless ADB (Wi-Fi 6E): ./build/build_apk.sh $(basename "${TARGETS[0]}") --deploy <RG477V_IP:PORT> --launch"
echo "  • USB-C / MicroSD:         Copy APKs from $DIST_DIR/ to the RG477V and tap to install in Android Files."
