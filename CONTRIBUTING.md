# Contributing to Open Slop Arcade

Welcome! **Open Slop Arcade** ([play the arcade](https://open-slop-arcade.web.app/)) is a **100% free, ad-free, microtransaction-free, open-source arcade** built exclusively around AI-generated and AI-remixed games. Every game hosted on our storefront lives in `games/<id>/` in this repository so anyone can inspect its code for safety, rate and review it or pitch ideas on [play the arcade](https://open-slop-arcade.web.app/), or fork and improve it.

## Storefront Constitution

1. **Completely Free Forever:** `price_usd: 0`, `ads: false`, `iap: false`, `dlc: false`—enforced by schema and static CI checks.
2. **Source-Only Pull Requests:** Never upload precompiled `.apk`, `.wasm`, `.pck`, `.so`, `.dll`, `.exe`, or obfuscated JS bundles. Our CI builds all downloadable packages and instant-play web bundles directly from your inspectable source code.
3. **Zero Tracking & Offline by Default:** No third-party analytics, ad SDKs, or external CDN scripts (`permissions.network: false`). Browser games can optionally use the offline-first public [`sdk/arcade-sdk.js`](sdk/README.md) library (with bounded `"cloud"` declarations in `manifest.json`) for host-mediated Cloud Saves, Top-100 Leaderboards, and opt-in closed-enum gameplay events without any direct network access. All submissions require maintainer review before publication.
4. **Original IP & Clean Licenses:** Original titles, designs, and assets only—never use trademarked game names or ripped commercial assets. Always bundle `*LICENSE*` / `*OFL*` files alongside open-source fonts (`.ttf`/`.otf`).
5. **Radical AI Transparency:** Disclose the AI models, agents, and generators used in `games/<id>/manifest.json` (`ai_disclosure`) and share helpful prompts/notes in `README.md` or `ARTWORK.md`.

## Using Our Shared AI Skills (`skills/`)

Point your AI coding agent (Antigravity loads them automatically via `.agents/skills.json`) to the workflow skills in [skills/](skills/README.md):

1. **Visual Design:** [skills/art-direction/SKILL.md](skills/art-direction/SKILL.md)
2. **Build a Godot 4.8+ Game:** [skills/build-godot-game/SKILL.md](skills/build-godot-game/SKILL.md)
3. **Build an Instant-Play Web Game:** [skills/build-web-game/SKILL.md](skills/build-web-game/SKILL.md)
4. **Target Anbernic RG477V & Other Devices:** [skills/device-rg477v/SKILL.md](skills/device-rg477v/SKILL.md) & [skills/device-profiles/SKILL.md](skills/device-profiles/SKILL.md)
5. **Test & Profile:** [skills/test-and-profile/SKILL.md](skills/test-and-profile/SKILL.md)
6. **Create `manifest.json` & `store/*.webp`:** [skills/create-manifest/SKILL.md](skills/create-manifest/SKILL.md)
7. **Submit Your PR:** [skills/submit-game/SKILL.md](skills/submit-game/SKILL.md)

## Quick Local Verification Before Opening a PR

```bash
python3 ./build/validate_repo.py <your_game_id>
# Run your own local game tests and record the result in the PR.
python3 ./build/build_catalog.py
```

Keep community PRs inside the game directory. Include game-native tests, reproduction steps and results. Keep custom host scripts local. Leave existing launchers and host test scripts unchanged. Use only relative manifest paths within the game directory and regular files without symlinks.

New games start in the sandbox tier. Maintainers review submissions before merging and verify playability, controls and frame pacing on target hardware before promotion.
