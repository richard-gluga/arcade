---
name: create-manifest
description: >-
  Authors, updates, and validates per-game manifest.json files and store/*.webp
  screenshots against schemas/game-manifest.schema.json. Activate when creating
  a manifest for a new game, updating version/tags/device support, capturing
  storefront screenshots, or building catalog.json.
---

# Creating & Validating Game Manifests (`games/<id>/manifest.json`)

Every game in `games/<id>/` requires a `manifest.json` conforming to [schemas/game-manifest.schema.json](../../schemas/game-manifest.schema.json) plus compact WebP storefront media under `games/<id>/store/`.

## 1. Start From the Template

Copy [manifest.template.json](./resources/manifest.template.json) (for Godot/handheld builds) or [manifest.web.template.json](./resources/manifest.web.template.json) (for instant-play browser games using `sdk/arcade-sdk.js`) to `games/<id>/manifest.json` and customize each section:

1. **Identity, Versioning & Succinct Changelog:**
   - `id`: Lowercase `snake_case` matching the folder `games/<id>/` (`^[a-z0-9]+(_[a-z0-9]+)*$`).
   - `title`, `tagline` (`10–140` chars for browse cards), `description` (`20–2500` chars), `version` (SemVer `X.Y.Z`), `changelog`, optional `created_at` (ISO-8601 UTC `"YYYY-MM-DDTHH:MM:SSZ"` initial creation timestamp used to sort the arcade newest-first; defaults automatically to the game's first Git commit date if omitted), `license` (SPDX ID, e.g. `"MIT"`), and `authors`. Credit first-party games to `["Open Slop Arcade"]`. For outside contributions, use the public credit chosen by the contributor. Never infer a credit from a local login or Git identity.
   - `changelog`: Required reverse-chronological list (`1–30` entries, newest first) surfaced on the storefront (`"Last updated n days ago"` tag + `"View changes"` drawer). Each entry has `{ "version": "X.Y.Z", "date": "YYYY-MM-DD", "changes": ["..."] }` (`1–5` succinct plain-text player-facing bullets, `8–200` chars each, no HTML markup or host OS internals).
   - **Mandatory Version Bump on Every Update:** `changelog[0].version` must always equal `version`, and all versions in `changelog` must be strictly descending SemVer. Whenever any shipped game file or storefront media changes in an existing game, bump `version` (plus Godot `config/version` and Android `export_presets.cfg` `version/name` + incremented `version/code` while preserving `package/unique_name` for Obtainium update compatibility) and prepend a new entry at `changelog[0]` while keeping prior entries intact (`validate_repo.py` enforces this automatically).
   - `tier`: Set `"sandbox"` for new community submissions; maintainers promote to `"verified"` once playability, controls, and framerate are reviewed.
2. **Engine, Platforms & Device Profiles:**
   - `engine`: `{ "type": "godot", "version": "4.8", "entry": "project.godot", "renderer": "mobile" }` or `{ "type": "web-static", "version": "es2022", "entry": "index.html", "renderer": "canvas2d" }`.
   - `platforms`: Subset of `["web", "android", "linux-x86_64", "linux-arm64", "windows-x86_64", "macos"]`.
   - `devices`: Reference valid IDs in `schemas/devices/*.json` (`rg477v`, `android-arm64`, `web-desktop`, `web-mobile`, `linux-desktop`). Use `"status": "supported"` when desktop-verified and `"verified"` only when tested on that exact target environment.
3. **Controls, Categories & Tags:**
   - `categories`: 1–3 primary genres (`action`, `adventure`, `arcade`, `platformer`, `puzzle`, `racing`, `rhythm`, `rpg`, `shooter`, `simulation`, `sports`, `stealth`, `strategy`).
   - Choose genres by the player's main decisions. A card game belongs in puzzle or strategy, a pool game in sports, and a racer in racing. Use action for real-time action gameplay. Add specific tags for discovery, such as `cozy`, `card-game`, `chess` or `falling-blocks`.
   - Only advertise controls the game itself handles. Arcade navigation with a D-pad does not imply in-game controller support. Check the game loop and bindings before listing `gamepad`, then exercise them during playtesting.
   - Verify `controls.players` against the playable modes. A local game for one or two players has `min: 1`, `max: 2`, `solo` and the applicable `shared-screen`, `split-screen` or `pass-and-play` mode. Tag it `local-multiplayer` and add `co-op` or `versus` only if supported. Playing against a computer is solo. Check discovery with a real second player when possible.
   - Keep source build targets separate from advertised downloads. Use Android and the intended handheld profiles to describe APKs.
   - `tags`: 1–12 lowercase tags (`^[a-z0-9]+([.-][a-z0-9]+)*$`, e.g. `2.5d`, `3d`, `drift`, `split-screen`, `synthwave`, `offline`).
4. **Constitutional Invariants & AI Disclosure:**
   - `monetization`: Must always be `{ "price_usd": 0, "ads": false, "iap": false, "dlc": false }`.
   - `permissions`: Set `{ "network": false }` for offline games (enforced by static scanner and browser CSP).
   - `ai_disclosure`: Honestly list all `tools` (`["Gemini", "Claude", "Antigravity", "ImageGen"]`), `scope` (`code`, `shaders`, `2d-art`, `3d-models`, `music`, `sfx`, `level-design`, `writing`, `testing`), optional `prompts_doc`, and `notes`.
5. **Optional Host-Mediated Cloud Saves, Leaderboards & Events (`cloud`):**
   - Browser games (`"web"` in `platforms`) using [`../../sdk/arcade-sdk.js`](../../sdk/arcade-sdk.js) can declare an optional `"cloud"` block so the storefront provisions server-validated Cloud Saves, Top-100 Leaderboards, and closed-enum gameplay event schemas automatically without exposing credentials or network access to the game:
     ```json
     "cloud": {
       "saves": {
         "slots": ["progress"],
         "max_bytes": 32768
       },
       "leaderboards": [
         {
           "id": "high_score",
           "label": "High Score",
           "field": "highScore",
           "max_value": 9999999,
           "unit": "points",
           "primary": true
         }
       ],
       "events": {
         "run_type": "game",
         "modes": ["arcade", "endless"],
         "actions": ["level_clear", "upgrade", "boss_defeat"]
       }
     }
     ```
   - **Enforced Safety Caps:** `saves.slots` allows `1–4` lowercase slot names (`"progress"` is required whenever `leaderboards` is declared) and `max_bytes <= 65536` (`64 KiB`); `leaderboards` allows `1–8` integer boards (`max_value <= 1000000000`, at most one `"primary": true`, automatically namespaced under the game's ID); `events` allows `1–12` `modes` and `0–24` `actions` (closed lowercase enums only).

## 2. Generate Compact `store/*.webp` Screenshots & `store/trailer.mp4`

Add an empty `games/<id>/store/.gdignore` file so Godot does not import storefront web media into `.godot/` VRAM caches.

1. **Screenshots (`cover.webp` + 2–8 `screen_*.webp`):** Capture real `1280 × 960` (or native aspect) frames into `build/dist/_captures/<id>/` (avoid `/tmp` on hosts with small `tmpfs` quotas)—including **at least one active gameplay frame with the HUD visible**—and encode them to WebP (`~60–200 KB` each) using `cwebp`:
   ```bash
   mkdir -p games/<id>/store && touch games/<id>/store/.gdignore
   cwebp -quiet -q 82 build/dist/_captures/<id>/title.png -o games/<id>/store/cover.webp
   cwebp -quiet -q 82 build/dist/_captures/<id>/gameplay-hud.png -o games/<id>/store/screen_1.webp
   cwebp -quiet -q 82 build/dist/_captures/<id>/action.png -o games/<id>/store/screen_2.webp
   cwebp -quiet -q 82 build/dist/_captures/<id>/feature.png -o games/<id>/store/screen_3.webp
   ```
2. **Standardized Gameplay Trailer (`store/trailer.mp4`, required for non-browser games):**
   - **Any game without `"web"` in `platforms` MUST provide `media.trailer` (`store/trailer.mp4` or `store/trailer.webm`, `<= 8 MiB`)** so the storefront can showcase live motion and audio when instant browser play isn't available.
   - Use the watchdog recorder `./build/record_trailer.sh` (which enforces Godot's C++ `--quit-after` frame cap so captures never hang, keeps scratch AVI files out of `/tmp`, and encodes fast-start H.264 + AAC via `ffmpeg` or `gst-launch-1.0`):
     ```bash
     ./build/record_trailer.sh <id> --seconds 12 --size 960x720
     ```
   - Pass optional direct-to-gameplay arguments after `--` (e.g., `-- -- --track=5 --mode=0`) so the trailer showcases active gameplay rather than a static title menu, and inspect sampled frames of `games/<id>/store/trailer.mp4` afterward to confirm visual motion.

*(For Godot projects with an `export_presets.cfg`, add `store/*,manifest.json` to `exclude_filter` so storefront screenshots aren't packed inside mobile APKs.)*

## 3. Validate Manifest & Catalog Build

Run both validators from the repository root and confirm `0` errors:

```bash
python3 ./build/validate_repo.py <id>
python3 ./build/build_catalog.py
```

## Optional arcade presentation

Choose a `store_theme` only when it complements the cover. Use `twilight` for geometric action, `orbit` for space, `meadow` for warm natural scenes, `theatre` for staged mysteries or `terminal` for retro computing. The arcade owns the palette, focus indicators and controls. Keep markup, styles, scripts and external media out of presentation metadata. Supply a readable cover and a first screenshot of real play with the HUD visible. Keep the main subject visible in a narrow crop.
