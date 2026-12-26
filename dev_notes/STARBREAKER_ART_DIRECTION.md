# Starbreaker art direction

**Art target.** Make the first ten seconds feel like a fast, low pass over a vast city in the clouds. The player should recognize their fighter, spot incoming fire and find the next safe lane at a glance. Enemy weak points and pickups come next. The world should convey speed and altitude even when the guns fall silent.

Use this brief with the [shared art guide](ART_DIRECTION.md). The [game README](../games/starbreaker/README.md) describes the current build and the [art notes](../games/starbreaker/art/ARTWORK.md) document the existing sources.

## What the opening wave revealed

Compare the same 1280 × 960 frame at [full detail](references/starbreaker/opening-full.png) and [automatic detail at 60% 3D scale](references/starbreaker/opening-auto.png). These are **historical captures** from Godot 4.8 Mobile on Linux with llvmpipe, recorded on 23 December 2026.

The earlier PNG capture path also saved linear colors directly, which overstated the darkness. See the [capture correction](RG477V_PERFORMANCE.md#compare-visual-quality).

In both frames five narrow red scouts have nearly identical profiles. Much of the city disappears into a dark center. At full detail the moving structures sit behind the side instruments. At reduced detail those structures disappear and wing edges soften, while the HUD stays sharp. [Repeat this comparison](RG477V_PERFORMANCE.md#compare-visual-quality) after changing the art.

Two useful references from earlier web games are **Neon Strike** for the way wakes, small traffic and reflected flashes give a harbor scale, and **Chrono Rift** for the way beveled forms catch room reflections during motion. Borrow those principles. Keep Starbreaker's overhead aiming plane stable. Try the art and lighting changes in Godot first. Consider a renderer change only after identifying a specific missing capability or measured cost.

## Finish Stratosphere Dawn first

Build a **cinematic 2.5D arcade shooter** with sculpted aircraft, painted landscapes and moving industrial structures. Use the starter Valkyrie, basic Vulcan, first formation and normal HUD. Leave Overdrive off for this review.

- **Frame the city.** At 1280 × 960, the two 180-pixel side rails leave a 920-pixel flight corridor. Bring the upper span of the orbital elevator into that corridor. Show sunlit clouds, a bridge and the bay through the center. Use a quieter range of midtones behind bullets. Put dark backing directly under text where it helps.
- **Give the pass depth.** Let the bay drift slowly, cloud shadows cross the bridge and a nearby gantry sweep past faster. Add a small ferry with a trailing wake for scale. Keep scenery below the combat plane. Bank the fighter while the focus marker stays aligned with its collision point.
- **Light the whole scene together.** Use warm dawn light from the upper left, cool reflected sky light under wings and a moving canopy glint. Let cloud cover briefly soften the light. Cast shadows only where a nearby surface could receive them. In open space, use overlap, shared rim lighting and relative motion.
- **Size art for its crop.** The original 1254 × 1254 charts gave each view about 617 × 617 usable pixels before camera zoom. The [renderer](../games/starbreaker/scripts/world_renderer_3d.gd) now uses a dedicated 1536 × 1024 painting per view. Paint enough side coverage for 16:9. Inspect banks and scrolling for mirrored buildings and seams.

## Give each craft and weapon a recognizable shape

Use pale alloy, navy undersides, amber markings and a cool blue canopy for the player fleet. At roughly 90 pixels across, distinguish the Valkyrie's forward sweep, Phantom's delta and Hyperion's heavy twin booms in silhouette. Save rivets and fine wear for the hangar. Carry the same markings, clipped panel corners and condensed instrument lettering into the menus.

Give a scout a split intake and a visible engine, a gunship broad rotors and a sniper a long barrel that lights before lock. Show formation turns through bank and exhaust changes. Keep enemy ammunition outlined against both shadow and cloud. Give pickups a separate enclosing shape and glyph.

Distinguish short Vulcan pulses, a sustained Prism line, paired curling Helix shots and a brief Tesla strike by timing and shape. Follow impact with a local flash, fragments and a fading trail. Keep the focus point, incoming shots and boss warnings visible through the entire effect.

## Extend the visual language across sectors

| Sector | Landmark and movement to build | Readability check |
| --- | --- | --- |
| 01 Stratosphere Dawn | Elevator over the bay, wind pulling clouds across its shadow | Crosswind direction reads through gunfire |
| 02 Neon Kowloon Abyss | Rain on stacked towers, signs passing at different depths | EMP arcs stand out from signage |
| 03 Abyssal Biolume Trench | Drifting jellyfish above slow vent plumes | Mines have a distinct rim and pulse |
| 04 Shattered Kuiper Ring | Rotating crystal faces against distant dust | Incoming meteors separate from scenery |
| 05 Dreadnought Graveyard | Broken decks sliding past a firing capital ship | Reticles survive flashes and pickup bursts |
| 06 Magma Foundry Core | Moving pistons above dim molten channels | Geyser warnings lead each eruption |
| 07 Verdant Xeno-Hive | Breathing membranes and curling tendrils | Volatile pods differ from background spores |
| 08 Cryo-Aurora Citadel | Ice spires beneath flowing aurora | Frost beams remain visible in the blizzard |
| 09 Chrono-Matrix Core | Receding circuitry and rotating core rings | Boost lanes differ from firewall gates |
| 10 Hyperion Singularity | Orbiting pylons silhouetted against a solar arc | The escape gap between sweeping beams stays clear |

## Decide when the style is ready

Compare the opening pass, Sector 05 under heavy fire with pickups, and Sector 10 during closing beams at 4:3 and 16:9. Capture full, automatic and minimum detail. At minimum, preserve a recognizable landmark, an independently moving layer, aircraft highlights and native-resolution combat cues. Try painted highlights and baked shading when dynamic lighting drops out.

Record clips and remaining issues with the [performance results](RG477V_PERFORMANCE.md#results-template). The target is **at least 30 FPS** during play, or 33.33 ms per frame. Sustained performance on the RG477V remains unverified.
