# Shared AI Skills Catalog (`skills/`)

This directory contains modular, version-controlled AI skills (`SKILL.md` + `references/` and `resources/`) that teach AI coding agents and human contributors how to design, optimize, test, package, and submit games for **Open Slop Arcade** ([opensloparcade.com](https://opensloparcade.com)).

- **Antigravity:** Automatically discovered via [.agents/skills.json](../.agents/skills.json).
- **Other AI Agents (Claude Code, Codex, Cursor, Gemini CLI):** Point your agent at the relevant `skills/<name>/SKILL.md` before starting a task, or follow the routing rules in [AGENTS.md](../AGENTS.md).

## Available Skills

| Skill Folder | When to Use |
| :--- | :--- |
| [art-direction](art-direction/SKILL.md) | Writing a game's visual brief, composing a HUD-visible playable scene, sizing 2D/3D assets for `4:3` + `16:9`, and running pre-shipping visual readability checks. |
| [build-godot-game](build-godot-game/SKILL.md) | Scaffolding or modifying a Godot 4.8+ game in `games/<id>/`, configuring dual-profile `run.sh` desktop playtesting, GPU batching/culling, atomic saves, and Android sleep/back hooks. |
| [build-web-game](build-web-game/SKILL.md) | Building zero-install instant-play HTML5/Canvas/WebGL2 games (`web-static`) or Godot 4 WebGL2 exports that run offline inside the strict CSP iframe sandbox and integrate [`sdk/arcade-sdk.js`](../sdk/README.md) for Cloud Saves, Top-100 Leaderboards, and bounded gameplay events. |
| [device-rg477v](device-rg477v/SKILL.md) | Optimizing for the **Anbernic RG477V** (`1280×960` `4:3` @ 120 Hz + `1080p` TV out, Mali-G615 MC6, vertical thumb posture zones, digital `L2`/`R2` triggers, Hall sticks, `build_apk.sh`). |
| [device-profiles](device-profiles/SKILL.md) | Adapting games across multiple device/aspect/input profiles (`android-arm64`, `web-desktop`, `web-mobile`, `linux-desktop`) and registering new future hardware profiles in `schemas/devices/`. |
| [test-and-profile](test-and-profile/SKILL.md) | Writing isolated headless `tests/check.sh` suites, capturing sRGB-accurate multi-tier screenshots, measuring p99/worst frame budgets, and separating desktop previews from physical device runs. |
| [create-manifest](create-manifest/SKILL.md) | Authoring `games/<id>/manifest.json` (including optional bounded `cloud` save/leaderboard/event declarations) and encoding `games/<id>/store/*.webp` cover/gameplay screenshots against `schemas/game-manifest.schema.json`. |
| [submit-game](submit-game/SKILL.md) | Running the complete pre-PR security, license, headless-test, APK/catalog verification, and visual-review reporting checklist for new games or community feature remixes. |
