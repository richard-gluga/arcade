# Asset notes

## Version 3 · Two Flashes Home

Keep dark indigo keylines, flat enamel highlights and strong warm silhouettes over the painted distance. Use a gold selection bar and mint progress marks on navy panels. Protect the center 1280 × 960 for navigation, health and attack cues. Keep the sunstone, rescue bird and winged fragment distinct in shape. The ghost uses a translucent mint outline with a PB marker.

The new ImageGen paintings use the [atlas](campaign/paint/chart.md), [Comet Foundry](campaign/paint/comet.md) and [Moonwash Bay](campaign/paint/lagoon.md) briefs. The atlas overlays live island pins, lights, boats, fog and completion. Foundry arches sit on brass buttresses with an orbiting mechanism. Reefs meet tide glass, coral and pearl lamps. The sky sits behind separate parallax layers. Each pursuit uses a moving, region-specific silhouette. The articulated Silk Dragon instances [a single scale](art/worlds/scale.svg) along a joint chain. Light scenery keeps collision edges, telegraphs and pickups in the same place.

The Sound plugin supplied 34 new instrumental clips, a collection of effects and five ambience beds. [Generation briefs](campaign/paint/audio.json) record the requests. Source clips were trimmed, leveled and encoded to Vorbis. [The mixer](scripts/deluxe/audio.gd) crossfades two music channels and selects an ambience layer. The player has 35 selections including Tailwind. [The gallery](../../build/dist/jetbound-preview/deluxe/index.html) and [test notes](DELUXE.md) record actual views and limitations.

The planned expansion has a separate [environment concept sheet and prompt](campaign/ART.md). These studies guide the art for Levels 2–10 and are excluded from Godot imports.

Pip, the wind stations, sunstones, towers, balloon fleet, vegetation, rocket skates, spring, boost pad, robots and launcher icon are original vector drawings in `art/`. The GDScript renderer animates them as separate parts. The track wraps a single 1024 × 1024 strip over the elevation curve. Recreate the strip from this directory with `python3 tests/cliff.py`. Use the checked-in Godot import settings. These are lossless 2D textures without mipmaps. The game uses no downloaded game assets, commercial recordings, level dumps or ROM data.

## Splash, chase and title

`art/wordmark.svg` uses original italic letter paths with a cream keyline, navy shadow, icy blue JET and sunlit orange BOUND. The shape of the sunstone links the splash to the beacon. Its wings frame the title's play symbol. Keep the mark legible against moving water and leave headroom above Pip's ears.

Godot draws the opening live. `scripts/performers.gd` poses the close-up Pip with independently animated ears, scarf, arms, skates and legs. The same script draws the winged crest and animates Gale Ray. `scripts/intro.gd` times the theft, the change in light, the chase, the spin and the reveal over the existing painted cove. It cues Jetbound's original Sound plugin clips and keeps the music running across the title. The MP4 is a desktop capture for review. The APK runs the animation from the scripts and art.

## Power-up boxes

`art/crate.svg` is an original hovering case. `art/skills.svg` holds six original emblems in equal square cells. The sequence follows the enum in `scripts/powers.gd`. Reuse the same crop in the crate, the pickup burst, the power timers and the pause hints. The shape should be recognizable without its accent color.

`scripts/motion.gd` draws the crate jets, expanding pickup ring, Sun Guard stars, Sky Sail feathers, spray and lightning. `scripts/coast.gd` raises the inlet surface and adds reflections while Tide Ride is active. Air Dash repeats the double arrow behind the ball. Magnet gives moving sunstones pink streaks. The effects use the existing pickup, checkpoint, boost and impact clips.

## Harbor routes

`art/sluice.svg` is an original drawing of a counterweighted harbor gate. `scripts/harbor.gd` adds the sign, lamps, foliage and supports. It also draws directional signs, boat floats, planks, cracks, spike beds and vent warnings. Use the snapped planks and falling chips to signal a collapsing bridge even when color is hard to read. The collision surface follows the original deck until the boards break. The gate impact and cracking wood reuse the existing impact clip.

## Sea arches and floating islands

`scripts/coast.gd` places the hand-drawn `headland.svg` behind the ground. A reusable triangle strip wraps the grass from `bank.svg` around the exact running radius. It thickens toward the base where the foreground bank hides the join. Mirror the outcrop and vary the planting, waterfall and beacon positions to distinguish successive arches. Keep the circling sunstones and their silhouettes clear. The hanging basalt of `skerry.svg` carries the same turf across the full width of each elevated landing.

`palm.svg`, `sprig.svg` and `creeper.svg` pivot at their roots. The light in `beacon.svg` pulses above the water. The renderer draws the flowing water, foam, glints, insects and pennants. Sunset tints follow the act. All of this scenery is visual only, with the running surface and platform bounds supplied by the course.

## Lighting and effects

The effects are original Godot drawings. The four-point glints in `scripts/ink.gd` echo the shape of a sunstone. The shared 128 × 128 radial gradient in `art/halo.tres` gives individual light sources soft edges without a full-screen glow pass. The water highlights and light shafts in `scripts/coast.gd` move with the sky and the sea.

`scripts/motion.gd` draws the tapered wake from up to 33 recent positions, with reusable triangle indices. A separate gold line follows the course radius under Pip's skates. Each burst stores a world position, slope, type and start time. The renderer derives the fragments from that event for up to 0.65 seconds. The results screen uses its own clock for the enamel wings and confetti after the race timer stops.

## Painted skies

The light sky and cinematic sunset are original opaque panorama backgrounds created with built-in ImageGen. They scroll much more slowly than the vector islands. Here are the exact prompts.

## art/lagoon.png

Use case: stylized-concept. Asset type: painted panoramic parallax distant background asset, wide landscape 2304x1152. Primary request: A breathtaking hand-painted cel anime video game background of a breezy blue tropical sky archipelago at high noon. Pure landscape only, no game elements. Side view across a turquoise sea towards a scattered chain of whimsically tall tapering blue limestone sea stacks in the distance, topped with lush moss and little white Mediterranean villages with tiny coral tiled roofs, slender bright waterfalls streaming down the tall blue rock pillars. A few mini floating islets. Enormous billowing sculptural sunlit white cumulus clouds, subtle racing slanted wisps in a rich azure to bright cyan gradient sky. Intentional big shapes, luminous reflected light, clean sharp-edged gouache animation painting, gorgeous stylized 2D art. Composition: sky occupies top 62%, level water horizon exactly 62% from top, bottom 38% sparkling aquamarine ocean with horizontal stylized flecks of white light. Cluster of tallest distant pillars reaches to upper third on right, smaller ones on far left. Open breathing space in center. Lighter atmospheric aqua blues, sun from top left. All distant and pastel, no darks. No framing, NO foreground at all, no beaches or plants close to camera, NO text or logos or characters or UI or platforms. Full bleed.

## art/strait.png

Use case: stylized-concept. Asset type: painted panoramic parallax distant background asset for an original game, very wide landscape 2304x1152. A breathtaking hand-painted cel anime sunset background of a breezy sky archipelago during golden hour. Pure landscape, no foreground or game elements. Side view across a calm tropical sea towards a handful of dramatic impossibly tall blue-violet basalt sea stacks with natural arches, far in the distance, topped with tiny white Mediterranean villages and slender lighthouses. Prismatic cascades stream down the sheer cliffs. On the right a giant glowing pale yellow setting sun, silhouetting the arch. A few tiny floating distant islets, vast billowing clouds lit in peachy gold against a gradient from coral and apricot into deep violet-blue sky above. Intentional big shapes, luminous golden rim light, clean sharp-edged gouache animation painting, exquisite stylized 2D art. Composition: top 62% sky, horizontal water horizon exactly 62% from top, bottom 38% lavender-blue open ocean with horizontal flecks of pale gold sunlight. Tallest island on left side. Open breathing space in middle. Mid-light atmospheric colors, not dark. NO foreground objects at all, no beaches, plants, platforms or anything near the camera, NO text or logos or characters or UI. Full bleed.

## Sound

Original Sound plugin audio for Jetbound. The instrumental became `sound/tailwind.ogg`, a stereo 48 kHz Vorbis loop with very short edge fades. The six individual effects are trimmed, level-adjusted 16-bit stereo WAVs cut from a separate effects take. The music and effects have independent playback channels. The spin dash reuses the lift effect on a separate channel. Each tap plays it a little faster, followed by the existing rush effect at release.

Original instrumental arcade racing theme loop. Effervescent tropical breezy funk pop at 150 bpm, clean snappy live drums driving forward, syncopated bouncing slap bass, bright steel pans, brassy synth hook and light rhythm guitar. An exuberant immediately memorable hook gives way to a soaring contrasting passage and returns. Clean stereo mix with room for sound effects. Continuous full velocity seamless looping end into first downbeat, no fade, no vocals.

Six isolated dry cartoon arcade game sound effects with sharp attacks one at a time, close studio, silence in between, no music or voices. Single sound at the start of each section.

- Single short glassy crystal pickup ping with a sparkly tail
- An elastic rising cartoon jump zip
- A punchy low robot impact pop and metal crunch
- A bouncy mechanical spring boing
- An airy rocket boost whoosh
- A bright magical shimmering checkpoint activation

## Type

Noto Sans Display Black Italic and Bold from the local Noto package. See [copyright and SIL Open Font License](art/OFL.txt).

## Two Flashes Home

Each new location has a painted distance layer made with the built-in ImageGen tool. The second act changes the light and the objects in front of that painting. The prompts below are the ones used for the game. The [campaign concept sheet](campaign/ART.md) is an earlier study.

| Level | Background | Prompt | Foreground and cast |
| --- | --- | --- | --- |
| Windbreak Orchard | [orchard.png](art/worlds/orchard.png) | [Prompt](campaign/paint/orchard.md) | [orchard.gd](scripts/sets/orchard.gd) |
| Lantern Reef | [reef.png](art/worlds/reef.png) | [Prompt](campaign/paint/reef.md) | [reef.gd](scripts/sets/reef.gd) |
| Cinder Line | [cinder.png](art/worlds/cinder.png) | [Prompt](campaign/paint/cinder.md) | [cinder.gd](scripts/sets/cinder.gd) |
| Paper Moon | [paper.png](art/worlds/paper.png) | [Prompt](campaign/paint/paper.md) | [paper.gd](scripts/sets/paper.gd) |
| Rainbell Wood | [wood.png](art/worlds/wood.png) | [Prompt](campaign/paint/wood.md) | [wood.gd](scripts/sets/wood.gd) |
| Hourglass Sea | [sand.png](art/worlds/sand.png) | [Prompt](campaign/paint/sand.md) | [sand.gd](scripts/sets/sand.gd) |
| Prism Reach | [prism.png](art/worlds/prism.png) | [Prompt](campaign/paint/prism.md) | [prism.gd](scripts/sets/prism.gd) |
| Tempest Fleet | [storm.png](art/worlds/storm.png) | [Prompt](campaign/paint/storm.md) | [storm.gd](scripts/sets/storm.gd) |
| The Dawn Engine | [dawn.png](art/worlds/dawn.png) | [Prompt](campaign/paint/dawn.md) | [dawn.gd](scripts/sets/dawn.gd) |

Each set draws its own enemies, boss, machinery and loop around the wheel path. The SVG pieces in [art/worlds](art/worlds) supply repeated materials and landmarks. The [region renderer](scripts/region.gd) layers near silhouettes over the scrolling panorama. Keep the track edge continuous where an arch meets the ground. Reserve the highest contrast for Pip, moving hazards and safe landing edges. In Star Lens, for example, only the solid bridge has an unbroken white edge. See the [visual review and timing notes](EXPANSION.md) for the decisions on each pair of acts.

The nine openings and exits use [in-engine animation](scripts/story.gd). The long reply from Dot, Pip’s shortened scarf and the final reflection carry the story without captions. The expansion uses Jetbound’s existing music and effects.
