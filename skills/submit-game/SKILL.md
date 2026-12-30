---
name: submit-game
description: >-
  End-to-end contributor and AI-agent runbook for submitting a new AI-generated
  game or contributing a community-requested feature/remix to an existing game
  via Pull Request. Activate whenever preparing a game for submission,
  checking PR safety compliance, or fulfilling a feature request issue.
---

# Submitting or Remixing a Game (PR Runbook)

Every game hosted on the **Open Slop Arcade** storefront ([opensloparcade.com](https://opensloparcade.com)) is compiled directly from public source code in `games/<id>/` so any player can audit its safety, rate and review it, learn from its prompts/code, or remix it with new features.

## 1. Storefront Safety & Openness Rules

Before opening a Pull Request, confirm your game obeys all six rules:

1. **100% Free, Zero Dark Patterns:** No ads, no in-app purchases, no paid DLC, no paywalls, no dark-pattern timers, and no third-party analytics/telemetry SDKs inside game code. Browser games that want optional Cloud Saves, Top-100 Leaderboards, and anonymous closed-enum gameplay event support must use the offline-first public [`../../sdk/arcade-sdk.js`](../../sdk/arcade-sdk.js) library and declare bounded `"cloud"` capabilities in `manifest.json` (never `fetch()`, `WebSocket`, or `window.parent`).
2. **Source-Only Commits (`games/<id>/` Scope Only):** External Pull Requests may only add or modify files inside `games/<id>/` (plus `THIRD_PARTY_NOTICES.md` if needed)—never modify `sdk/`, `schemas/`, `skills/`, or `build/`. Never commit `.apk`, `.aab`, `.so`, `.dll`, `.exe`, `.wasm`, `.pck`, `.keystore`, `.godot/` cache folders, or obfuscated/minified JS blobs. CI compiles all playable builds from source.
3. **Offline by Default:** `permissions.network` must be `false` unless explicitly building an open-source multiplayer feature (which requires human maintainer review). External `<script src="https://...">` or CDN links are blocked.
4. **Original IP & Trademark Cleanliness:** Never use trademarked game titles, franchise names, or ripped commercial sprites, 3D models, or music.
5. **License Hygiene:** Any bundled open-source font (`.ttf`/`.otf`) or CC-BY/OFL asset must include its `*LICENSE*` or `*OFL*` text file inside the same asset folder and be noted in `README.md` or `THIRD_PARTY_NOTICES.md`.
6. **Proud AI Transparency:** Complete `manifest.json` -> `ai_disclosure` honestly with the models/tools used and include generation prompts in `ARTWORK.md` / `README.md` where helpful.

## 2. Step-by-Step Submission Checklist

1. **Design & Build:**
   - Follow `art-direction` to establish a visual brief and compose one playable HUD-visible scene first.
   - Follow `build-godot-game` (for Godot 4.8+ games) or `build-web-game` (for pure HTML5/JS/WebGL games), plus target device skills such as `device-rg477v`.
2. **Add Automated Headless Verification:**
   - Use `test-and-profile` for headless game-native tests. Keep custom host scripts local and leave existing launchers and host test scripts unchanged in community submissions.
3. **Capture Store Media, Write `manifest.json` & Maintain Succinct `changelog`:**
   - Follow `create-manifest` to create `games/<id>/store/.gdignore`, capture `store/cover.webp` and `store/screen_1..3.webp` (including active gameplay with HUD visible), record `store/trailer.mp4` via `./build/record_trailer.sh <id>` (required whenever `"web"` is not in `platforms`), and author `games/<id>/manifest.json` (new community games start at `"tier": "sandbox"`).
   - Every game must keep a succinct reverse-chronological `changelog` array in `manifest.json` (`changelog[0].version == version`). Whenever updating or remixing an existing game, bump `version` in `manifest.json` and prepend a concise `1–5` bullet entry at `changelog[0]`. For Android games, also commit `export_presets.cfg` with `version/name` aligned to `version`, `version/code` incremented, zero network permissions, and the established `package/unique_name` preserved for Obtainium upgrades (`validate_repo.py` blocks game updates that violate these checks).
4. **Run All Local Pre-PR Gates from Repo Root:**
   ```bash
   # 1. Local manifest schema, trailer/screenshot & font-license check
   python3 ./build/validate_repo.py <id>

   # 2. Automated headless gameplay & regression suite
   # Run your own local test command and record the results.

   # 3. (If targeting Android / RG477V) Verify clean arm64-v8a APK compilation & prune cache
   ./build/build_apk.sh <id> --clean-cache

   # 4. Verify storefront catalog builds cleanly
   python3 ./build/build_catalog.py
   ```
5. **Verify Clean Git Status:**
   - Run `git status` to ensure `.godot/`, `build/dist/`, temp captures, and personal paths are excluded.
6. **Open the Pull Request**
   - Limit the contribution to the game directory. Use regular files and relative manifest paths within that directory. Include game-native tests and clear reproduction steps.
   - Summarize gameplay, controls, AI tools/prompts used, and **explicitly report which views, resolutions (`1280×960` / `1920×1080`), renderers, and quality tiers you actually checked** (marking physical device tests `"pending"` if only tested on desktop).
