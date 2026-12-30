# Contributing to Open Slop Arcade

Want people to play your game on [Open Slop Arcade](https://opensloparcade.com/)? We welcome first-time vibe coders and experienced developers. We host approved games for free. Bring an original AI-generated game or an AI remix of an existing open-source game that you have permission to share.

## From idea to submission

1. **Fork this repository.** Create a branch in your fork. Put a new game in `games/<id>/`, or work in the existing game’s folder for a remix.
2. **Make it playable.** Follow the [browser game skill](skills/build-web-game/SKILL.md) or the [Godot handheld skill](skills/build-godot-game/SKILL.md). These are step-by-step instructions you can read or give to an AI coding assistant.
3. **Show us how it works.** Add the [manifest, succinct changelog and screenshots](skills/create-manifest/SKILL.md), describe the controls and AI tools you used, and include [tests](skills/test-and-profile/SKILL.md). When updating or remixing an existing game, always bump `version` in `manifest.json` and prepend a concise entry to `changelog` so players can see what changed on the website.
4. **Open a pull request** from your branch to this repository’s `main` branch. Follow the [submission checklist](skills/submit-game/SKILL.md) and include your test results. Maintainers review the source, licences and gameplay before publication. A pull request does not publish a game automatically.

## Game requirements

1. **Keep play free.** Use `price_usd: 0`, `ads: false`, `iap: false`, `dlc: false`—enforced by schema and static CI checks.
2. **Share the source.** Never upload precompiled `.apk`, `.wasm`, `.pck`, `.so`, `.dll`, `.exe`, or obfuscated JS bundles. Our CI builds all downloadable packages and instant-play web bundles directly from your inspectable source code.
3. **Keep games offline by default.** No third-party analytics, ad SDKs, or external CDN scripts (`permissions.network: false`). Browser games can optionally use the offline-first public [`sdk/arcade-sdk.js`](sdk/README.md) library (with bounded `"cloud"` declarations in `manifest.json`) for host-mediated Cloud Saves, Top-100 Leaderboards, and opt-in closed-enum gameplay events without any direct network access. All submissions require maintainer review before publication.
4. **Respect licences.** Original titles, designs, and assets only—never use trademarked game names or ripped commercial assets. Always bundle `*LICENSE*` / `*OFL*` files alongside open-source fonts (`.ttf`/`.otf`).
5. **Explain how you used AI.** Disclose the AI models, agents, and generators used in `games/<id>/manifest.json` (`ai_disclosure`) and share helpful prompts/notes in `README.md` or `ARTWORK.md`.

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
python3 ./build/validate_repo.py
# Run your own local game tests and record the result in the PR.
python3 ./build/build_catalog.py
```

Keep community PRs inside the game directory. Include game-native tests, reproduction steps and results. Keep custom host scripts local. Leave existing launchers and host test scripts unchanged. Use only relative manifest paths within the game directory and regular files without symlinks.

New games start in the sandbox tier. Maintainers review submissions before merging and verify playability, controls and frame pacing on target hardware before promotion.
