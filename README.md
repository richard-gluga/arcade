# Open AI Arcade

An open-source, **100% free, zero-ad, zero-IAP, zero-DLC** game repository and storefront catalog powered by AI-generated games—built from inspectable source code for **instant web play**, **retro/Android gaming handhelds** (starting with the **Anbernic RG477V**), and **desktop Linux**.

## Current Game Lineup (`games/`)

| Game | Genres | Description |
| :--- | :--- | :--- |
| [Cold Trace](games/cold_trace/README.md) | Stealth · Strategy · Adventure | 36 isometric winter stealth missions across five harbor districts with sightline cones, lures, relays, and checkpoints. |
| [Jetbound](games/jetbound/README.md) | Platformer · Action · Adventure | High-momentum rocket-skate platformer across 12 painted island worlds, 30 Story acts, star flights, and multi-tier routes. |
| [LUMINA: Prism Flow](games/lumina/README.md) | Puzzle · Rhythm · Arcade | Synesthetic falling-prism puzzle game with a real-time 18-voice procedural synthesizer and concert laser stages across 10 electronic realms. |
| [Solstice GP](games/solstice_gp/README.md) | Racing · Arcade · Sports | 80s-retro 3D drift arcade racer featuring an 8-car 3D Auto Dealership, Stage 1–4 visual/mechanical tuning shop, 12 circuits, and a 20-event Career Hall. |
| [STARBREAKER: Vanguard](games/starbreaker/README.md) | Shooter · Arcade · Action | Cinematic 2.5D vertical arcade shooter with 3 fighters, 4 weapon systems, field refit modules, and adaptive 3D scaling across 10 planetary sectors. |
| [Zest Racers](games/zest_racers/README.md) | Racing · Arcade · Sports | Cartoon 3D fruit-island kart racing festival with garage customization, solo World Tour, battle mode, and 2-player local split-screen. |

## Repository Architecture

- **[games/](games/)** — Source-only game projects, each containing a validated `manifest.json`, `store/*.webp` screenshots, `run.sh` launcher, and `tests/` headless verification suite.
- **[schemas/](schemas/README.md)** — JSON Schemas (Draft 2020-12) for [game manifests](schemas/game-manifest.schema.json), [device profiles](schemas/device-profile.schema.json) (`rg477v`, `android-arm64`, `web-desktop`, `web-mobile`, `linux-desktop`), and the [compiled storefront catalog](schemas/catalog.schema.json).
- **[skills/](skills/README.md)** — Shared AI developer & hardware skills (`SKILL.md`, registered via [.agents/skills.json](.agents/skills.json)) covering art direction, Godot & Web game creation, RG477V & multi-device optimization, testing/profiling, manifest creation, and PR submission.
- **[build/](build/README.md)** — Local debug APK compiler ([build_apk.sh](build/build_apk.sh)), contributor manifest & asset linter ([validate_repo.py](build/validate_repo.py)), and catalog preview builder ([build_catalog.py](build/build_catalog.py)).
- **[dev_notes/](dev_notes/)** — Engineering & visual architecture notes ([ART_DIRECTION.md](dev_notes/ART_DIRECTION.md), [ANBERNIC_RG477V.md](dev_notes/ANBERNIC_RG477V.md), [RG477V_PERFORMANCE.md](dev_notes/RG477V_PERFORMANCE.md)).

## Quick Start

```bash
# Playtest any game locally on Linux (defaults to fast 60 FPS OpenGL debug mode)
./games/lumina/run.sh
./games/solstice_gp/run.sh

# Validate all JSON schemas, device profiles, game manifests & bundled font licenses
python3 ./build/validate_repo.py

# Compile a signed arm64-v8a Android APK for the Anbernic RG477V
./build/build_apk.sh lumina

# Build the validated storefront catalog (build/dist/catalog.json)
python3 ./build/build_catalog.py
```

## Contributing & License

See [CONTRIBUTING.md](CONTRIBUTING.md) and [skills/submit-game/SKILL.md](skills/submit-game/SKILL.md) to submit a new AI-generated game or remix an existing one. Code is licensed under [MIT](LICENSE); bundled open-source font notices are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
