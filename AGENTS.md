# Arcade game development

When creating a game or changing its visuals, read [Art direction](dev_notes/ART_DIRECTION.md), the game's existing visual brief and the [RG477V hardware guide](dev_notes/ANBERNIC_RG477V.md). For Starbreaker, use the [Starbreaker brief](dev_notes/STARBREAKER_ART_DIRECTION.md).

Record the game's visual choices in its README or a linked brief. Review a representative playable scene with the HUD visible before extending a style across the game. Follow the [performance guide](dev_notes/RG477V_PERFORMANCE.md) to distinguish desktop previews from handheld measurements. Report which views and quality levels you actually checked.

## Shared AI skills, manifests & repository safety

Activate the corresponding workflow skill in [skills/](skills/README.md) (registered automatically in [.agents/skills.json](.agents/skills.json)):

- **Visual design & reviews:** [art-direction](skills/art-direction/SKILL.md)
- **Godot 4.8+ games (`games/<id>/`):** [build-godot-game](skills/build-godot-game/SKILL.md)
- **Instant-play web games:** [build-web-game](skills/build-web-game/SKILL.md)
- **Anbernic RG477V & future hardware profiles:** [device-rg477v](skills/device-rg477v/SKILL.md) and [device-profiles](skills/device-profiles/SKILL.md) (`schemas/devices/*.json`)
- **Headless tests, sRGB captures & profiling:** [test-and-profile](skills/test-and-profile/SKILL.md)
- **Game manifests & `store/*.webp` media:** [create-manifest](skills/create-manifest/SKILL.md) ([schemas/game-manifest.schema.json](schemas/game-manifest.schema.json)) — keep a succinct reverse-chronological `changelog` in every `manifest.json`, and bump `version` + prepend a `changelog` entry on every game update so the website shows accurate `"Last updated ..."` dates and release notes.
- **Submitting or remixing games:** [submit-game](skills/submit-game/SKILL.md) — keep every game 100% free with zero ads/IAP/DLC/telemetry, commit source only (never `.apk`/`.wasm`/`.godot/`/keystores), bundle open font licenses, bump `version` + `changelog` when updating an existing game, and pass `python3 ./build/validate_repo.py` before finishing.

## Live releases

For “deploy this game live”, “publish the latest APK” or “put these changes on the website”, select the installed **Open Slop Arcade** deployment skill for `opensloparcade.com`. Resolve “this game” from the active game and its manifest. Keep local builds, device installs and submission requests separate from publishing. Confirm the live game page and the requested version before reporting success.

## Public credits

Use **Open Slop Arcade** for first-party bylines, author fields, examples and project documentation. Keep personal names, private email addresses and profile links out of project credits and commit metadata. Preserve third-party attribution and licenses. Check the author and committer identity before publishing.
