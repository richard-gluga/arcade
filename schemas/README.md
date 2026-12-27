# Storefront & Device Schemas

All metadata in this repository is validated against JSON Schema (Draft 2020-12) so storefront filtering, reproducible CI builds, and handheld launcher clients share a single source of truth.

## Schema Files

| Schema | Validates | Purpose |
| :--- | :--- | :--- |
| [game-manifest.schema.json](game-manifest.schema.json) | `games/<id>/manifest.json` | Game title, descriptions, version, optional `created_at` (used to order the catalog newest-first), engine, supported platforms/devices, controls, genre categories, tags, zero-monetization invariants (`price_usd: 0`, `ads: false`, `iap: false`, `dlc: false`), network permissions, AI disclosure, `store/*.webp` + `trailer.mp4` media, CI test commands, and optional bounded `cloud` (`saves`, `leaderboards`, `events`) declarations for [`sdk/arcade-sdk.js`](../sdk/README.md). |
| [device-profile.schema.json](device-profile.schema.json) | `schemas/devices/<profile>.json` | Hardware specs, native/external resolutions, refresh rates, physical control quirks (e.g. digital vs. analog triggers), build templates, and the linked `skills/` folder for each target device. |
| [catalog.schema.json](catalog.schema.json) | `build/dist/catalog.json` *(CI artifact)* | Merged storefront catalog combining validated manifests (ordered newest-first), device profiles, instant-play sandbox URLs, and signed release binary URLs + SHA-256 hashes. |

## Registered Device Profiles (`schemas/devices/`)

- [rg477v.json](devices/rg477v.json) — Anbernic RG477V (`1280x960` 4:3 @ 120 Hz + `1080p` 16:9 USB-C DisplayPort, Android 14 `arm64-v8a`, Mali-G615 MC6, Hall sticks, digital L2/R2).
- [android-arm64.json](devices/android-arm64.json) — General 64-bit Android smartphones, tablets, and widescreen Android handhelds.
- [web-desktop.json](devices/web-desktop.json) — Zero-install instant browser play on desktop (keyboard, mouse, or Web Gamepad API).
- [web-mobile.json](devices/web-mobile.json) — Zero-install instant browser play on mobile touch browsers.
- [linux-desktop.json](devices/linux-desktop.json) — Desktop Linux `x86_64` development, local playtesting (`run.sh`), and CI testing.

## Validating Locally

Run the repository validator from the root directory:

```bash
python3 ./build/validate_repo.py
```
