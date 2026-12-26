---
name: art-direction
description: >-
  Guides visual design, art direction briefs, camera and HUD layout, silhouette
  readability, asset sizing, provenance notes, and multi-tier visual quality
  reviews. Activate when designing a new game's look, overhauling visuals,
  generating 2D/3D assets, or reviewing screenshots before expanding levels.
---

# Art Direction for Arcade Games

Establish one convincing, readable playable scene with the normal camera and HUD **before** generating an entire roster of cars, ships, or stages. Keep the target device's frame budget and physical screen size in view from frame one.

## 1. Record a Visual Brief First

Write or update a concise visual brief in `games/<id>/README.md` (or a linked art note) answering six decisions:

| Decision | What to Record |
| :--- | :--- |
| **Player experience** | What should the first 10 seconds feel like? What must the player notice first, second, and third? |
| **Visual principles** | Name 1–2 concrete qualities to achieve (e.g. wake scale, rim-lit silhouettes, musical light sweeps) using original designs—never copy commercial IP. |
| **Identity** | Recognizable silhouette, recurring geometry, palette roles, light direction, typography, characteristic motion, and one visual habit to avoid. |
| **Camera & HUD layout** | Playfield bounds at `1280 × 960` (`4:3`) with HUD visible, key sight lines, min/max subject sizes, safe areas, and what expands at `1920 × 1080` (`16:9`). |
| **Asset plan** | Which subjects need bespoke sprites/models vs. instanced elements, animation states, and baked texture details, plus provenance/prompts (`ARTWORK.md`). |
| **Quality & evidence** | Target FPS (`30` / `60` / `120`), features every quality tier must preserve, first details to simplify under load, and scenes used for verification. |

See [worked-example-starbreaker.md](./references/worked-example-starbreaker.md) for a complete `2.5D` shooter brief.

## 2. Match the Technique to the Game

| Intended Look | Starting Point | Motion Readability Test |
| :--- | :--- | :--- |
| **Illustrated action / strategy** | Painted sprites with clear poses, grouped light/shadow, consistent viewing angle | Are unit roles recognizable at smallest zoom and selectable in a crowd? |
| **Pixel art** | Integer-scaled viewport (`640×480`, `320×240`, `256×192`, or `160×120`), limited value groups, `Nearest` filter | Does scrolling and camera motion preserve pixel rhythm without shimmer? |
| **Graphic puzzle / rhythm** | Crisp geometric forms, restrained type, quiet board contrast, beat-timed accents | Can the player read the next move during a chain reaction or musical peak? |
| **Layered 2.5D** | Stable gameplay plane, parallax depth layers, lit 3D or authored subjects, grounded wakes/shadows | Do speed and altitude read with HUD on and decorative particles off? |
| **Stylized / retro 3D** | Geometry sculpted for gameplay camera distance, clearcoat/value separation, deliberate distant LODs | Do track edges, facing, and hazards read in fast motion, not just showroom close-ups? |

## 3. Build One Representative Playable Scene

1. **Compose with the real HUD active.** Block out light and dark value masses at `1280 × 960`. Place landmarks where HUD panels do not occlude them, and keep the active decision zone quieter than screen edges. Check legibility scaled down to `4.7 inches` as well as on a desktop monitor.
2. **Finish one hero subject.** Test its silhouette against both the brightest and darkest backgrounds. Distinguish hazards, pickups, and player attacks by **shape and motion**, not hue alone.
3. **Size assets for their actual on-screen crop.** Count usable pixels after camera zoom, rotation, and `16:9` widescreen expansion (e.g. `1536 × 1024` full-bleed paintings for `1280 × 960` / `1920 × 1080` expansion). Inspect imported `ETC2/ASTC` textures for mip bleed, atlas seams, or thin-line compression damage.
4. **Document provenance.** Record generation prompts, SVG/procedural pipelines, and bundled open font licenses (`OFL.txt` / `DejaVu-LICENSE.txt`) in `ARTWORK.md` or `README.md`. Never commit copyrighted third-party reference images.

## 4. Mandatory Visual Review Checklist Before Expanding

Capture matched frames of ordinary play and the busiest combat/effect overlap using the `test-and-profile` skill, inspect the rendered images directly, and report which views and quality tiers you actually checked:

- [ ] An ordinary gameplay frame communicates the game's identity without relying on a title logo.
- [ ] During peak effect overlap (explosions, quads, drift packs), the player, incoming hazards, and next decision remain immediately readable.
- [ ] Important shapes read without relying solely on color; text and HUD indicators stay legible over both bright and dark scenery.
- [ ] Both `4:3` (`1280 × 960`) and `16:9` (`1920 × 1080`) framing keep gameplay, landmarks, and HUD anchored without edge seams or clipping.
- [ ] Every supported quality tier (`Full`/`Ultra`, `Auto`, and `Minimum`/`Performance`) preserves the focal point and native-resolution gameplay cues.
