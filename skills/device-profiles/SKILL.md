---
name: device-profiles
description: >-
  Guides multi-device game adaptation across handhelds, phones, browsers, and
  desktops, including controller prompts and new hardware profiles under
  schemas/devices/ with a companion skill. Activate when targeting
  android-arm64, supporting multiple aspect ratios/inputs, or adding a new
  target device (such as Retroid, Odin, Steam Deck, or Linux SBC handhelds).
---

# Multi-Device Adaptation & Adding Future Device Profiles

The storefront separates **platforms** (`android`, `web`, `linux-x86_64`, `linux-arm64`, etc.) from **device profiles** (`schemas/devices/<id>.json`) so players can filter games specifically verified for their exact hardware.

## 1. Existing Device Profiles

| Profile ID | File | Target Hardware / Environment | Companion Skill |
| :--- | :--- | :--- | :--- |
| `rg477v` | `schemas/devices/rg477v.json` | Anbernic RG477V (`4:3` `1280×960` @ 120 Hz + `1080p` TV, digital L2/R2) | `skills/device-rg477v` |
| `android-arm64` | `schemas/devices/android-arm64.json` | 64-bit Android phones, tablets, and widescreen Android handhelds | `skills/device-profiles` |
| `web-desktop` | `schemas/devices/web-desktop.json` | Instant-play desktop browsers (keyboard, mouse, Web Gamepad API) | `skills/build-web-game` |
| `web-mobile` | `schemas/devices/web-mobile.json` | Instant-play mobile phone/tablet touch browsers | `skills/build-web-game` |
| `linux-desktop` | `schemas/devices/linux-desktop.json` | Desktop Linux `x86_64` playtesting (`run.sh`) and native runs | `skills/build-godot-game` |

## 2. Cross-Device Portability Rules for Games

1. **Aspect-Ratio Resilience (`4:3` <-> `16:9` <-> `20:9`):**
   - Design around a safe central `4:3` (`1280 × 960`) or `16:9` core region using `window/stretch/aspect="expand"` (Godot) or responsive CSS/Canvas scaling (Web).
   - Never hardcode HUD anchors solely to the top-left `(0, 0)` pixel without accounting for viewport width changes or mobile screen cutouts.
2. **Input Capability Adaptation:**
   - Do **not** list `"android-arm64"` or `"web-mobile"` as `"verified"` for touch-only phones unless the game actually provides touch controls or explicitly states external gamepad usage in `devices[].notes` and `controls.primary: "gamepad"`.
   - Track input source separately from controller lettering. Use the target profile for first-launch prompts, then switch on a bound key or button press or intentional stick/trigger motion. Ignore releases, key repeats, system keys and drift. Restore the chosen pad labels when switching back from keyboard.
   - For `abxy-switchable` handhelds, use the [RG477V button table](../device-rg477v/references/hardware-specs-and-controls.md#button-prompts). Keep a saved label choice when the controller mode cannot be reliably detected.
3. **Honest Verification Status (`manifest.devices[].status`):**
   - `"verified"`: Tested directly on that physical device or browser target at sustained gameplay speed.
   - `"supported"`: Built and resolution/renderer-tested in desktop previews, with physical device measurement still pending.
   - `"experimental"`: Early/untested compatibility build.

## 3. How to Register a New Device Profile in Future

When expanding the store to a new handheld or console (e.g. `retroid-pocket-5`, `ayn-odin-2`, `steam-deck`, `trimui-brick`):

1. **Create the Device JSON:** Copy [device-profile.template.json](./resources/device-profile.template.json) to `schemas/devices/<device-id>.json`. Fill in native resolution, aspect ratio, refresh rates, SoC/GPU, trigger type (`digital` vs. `analog`), and build settings.
2. **Create a Dedicated Device Skill (when hardware has unique quirks):**
   - Create `skills/device-<device-id>/SKILL.md` with YAML frontmatter (`name: device-<device-id>` and `description`) documenting its display scaling divisors, GPU budget, thumb ergonomics, and deployment commands.
   - Set `"skill": "skills/device-<device-id>"` in `schemas/devices/<device-id>.json`. (Antigravity discovers all folders under `skills/` automatically via `.agents/skills.json`.)
3. **Validate:** Run `python3 ./build/validate_repo.py` to confirm the new profile conforms to `schemas/device-profile.schema.json` and its linked `SKILL.md` exists.
