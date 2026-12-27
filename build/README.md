# Build, Validation & RG477V Deploy Tools (`build/`)

This directory contains public developer tools for validating manifests, recording standardized gameplay trailers, compiling signed Android/RG477V APKs, and building a local catalog preview:

- **[validate_repo.py](validate_repo.py)** — Validates all JSON Schemas (`schemas/*.schema.json`), device profiles (`schemas/devices/*.json`), `games/<id>/manifest.json` files (including `cloud` save/leaderboard/event bounds), media paths, bundled font licenses, and source-only hygiene.
- **[build_apk.sh](build_apk.sh)** — Compiles any Godot 4.8+ game in `games/<game_name>/` into a signed, installable **`arm64-v8a` Android `.apk`** configured for the **Anbernic RG477V** (`1280 × 960` @ `120 Hz` 4:3 LTPS + `1080p 16:9` USB-C DisplayPort output, MediaTek Dimensity 8300 / ARM Mali-G615 MC6, Android 14).
- **[record_trailer.sh](record_trailer.sh)** — Watchdog gameplay trailer recorder (`./build/record_trailer.sh <id> --seconds 12 --size 960x720`) that captures active gameplay frames and encodes fast-start H.264 + AAC to `games/<id>/store/trailer.mp4` (required for all non-browser games).
- **[build_catalog.py](build_catalog.py)** — Compiles validated device profiles and game manifests (sorted newest-first by `created_at`) into `build/dist/catalog.json` and verifies it against [`schemas/catalog.schema.json`](../schemas/catalog.schema.json).

See `../dev_notes/ANBERNIC_RG477V.md` for full hardware specifications, controller button mappings, and GPU/CPU optimization guidelines, or browse pre-built signed releases and scan QR sideload codes directly at **[opensloparcade.com/#handhelds](https://opensloparcade.com/#handhelds)**.

---

## Quick Usage

### 1. Compile a Specific Game
```bash
./build/build_apk.sh lumina
```
Outputs:
* `build/dist/lumina-rg477v-debug.apk`
* `build/dist/lumina-rg477v-debug.apk.sha256`

### 2. Compile Every Game in `games/`
```bash
./build/build_apk.sh --all
```

### 3. Build an Optimized Release APK
```bash
./build/build_apk.sh lumina --release
```

### 4. List Available Games & Built APKs
```bash
./build/build_apk.sh --list
```

---

## How It Works for New Games

Whenever you create a new Godot 4 game under `games/<your_game>/project.godot`, you do **not** need to configure Android export presets manually:
1. If `export_presets.cfg` is missing, `build_apk.sh` automatically generates an **Anbernic RG477V (`arm64-v8a`, Immersive Fullscreen, `rg477v` feature tag)** preset with unique package ID `com.richard.arcade.<your_game>` and enables mobile `ETC2/ASTC` VRAM texture compression.
2. On first run, it automatically bootstraps:
   * Minimal official Android SDK tools (`platform-tools/adb`, `build-tools/36.1.0/apksigner`, `platforms/android-36`, and `cmdline-tools/latest`)
   * Android signing keystore (`~/.local/share/godot/keystores/debug.keystore`)
   * Godot's Android-only export templates (streamed selectively via HTTP Byte-Range requests so you don't waste gigabytes on iOS/macOS/Windows templates)
3. After exporting, it cryptographically verifies the APK signature via `apksigner verify` and asserts `lib/arm64-v8a/*.so` + `AndroidManifest.xml` are present.

---

## Uploading to Your Anbernic RG477V Once It Arrives

### Option A: Wireless Over Wi-Fi 6E (`adb`)
1. On the RG477V, enable **Settings -> System -> Developer Options -> Wireless Debugging**.
2. Pair once from Linux:
   ```bash
   ~/.local/share/godot/android-sdk/platform-tools/adb pair <RG477V_IP>:<PAIRING_PORT>
   ```
3. Build, upload, and launch in one command:
   ```bash
   ./build/build_apk.sh lumina --deploy <RG477V_IP>:<CONNECT_PORT> --launch
   ```

### Option B: USB-C 3.x Cable (`adb`)
Plug the RG477V into your Linux machine via USB-C (with **USB Debugging** enabled) and run:
```bash
./build/build_apk.sh lumina --deploy --launch
```

### Option C: MicroSD Card / Direct File Copy (No `adb` Needed)
Copy `build/dist/<game>-rg477v-debug.apk` onto a MicroSD card (or over USB MTP file transfer), open the **Files** app on the RG477V, and tap the `.apk` to install it as a native Android app.
