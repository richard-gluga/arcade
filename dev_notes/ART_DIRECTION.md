# Art direction for arcade games

Start with what the player should see, feel and recognize during ordinary play. Establish one convincing playable scene on the [RG477V layout](ANBERNIC_RG477V.md) before producing an entire roster or set of levels. Keep the frame budget in view as you build it.

## Write a brief that guides decisions

For a new game, answer the prompts below in the game's README or a linked note. For an existing game, update the parts affected by the change. A few specific sentences can be enough. [Starbreaker](STARBREAKER_ART_DIRECTION.md) is a worked example.

| Decision | What to record |
| --- | --- |
| Player experience | What should the first ten seconds feel like? What must the player notice first, second and third? |
| Visual references | Pick a small set of relevant gameplay frames. Name one quality to study in each, such as scale, edge lighting, impact timing or spacing. Develop original designs. |
| Identity | Describe a recognizable silhouette, recurring shape, palette roles, light direction, type treatment and characteristic movement. Name one visual habit to avoid. |
| Camera and layout | Sketch the actual play area with the HUD on. Mark important sight lines, the largest and smallest subject sizes, safe areas and what expands on a TV. |
| Asset plan | Identify the subjects worth illustrating or modeling individually, repeatable elements, animation states and which details can be baked into textures. |
| Quality and evidence | Set a frame target. Name the visual features every quality level must preserve, the first details to simplify and the scenes that will show whether the choices worked. |

## Match the technique to the game

| Intended look | A useful starting point | Test in motion |
| --- | --- | --- |
| Illustrated action or strategy | Painted sprites with clear poses, grouped light and shadow, moving scenery and a consistent viewing angle | Can you recognize roles at the smallest zoom and locate a selected unit in a crowd? |
| Pixel art | Deliberate pixel grid, limited value groups, hand-shaped clusters and animation poses | Do scrolling, camera movement and scaling preserve the pixel rhythm and silhouettes? |
| Graphic puzzle or rhythm | Precise shapes, restrained typography, stable board contrast and effects timed to actions | Can the player still read the next move during a chain reaction or musical peak? |
| Layered 2.5D | A clear gameplay plane, independently moving depth layers, authored sprites or lit 3D subjects, shadows or reflections tied to the world | Does the player feel speed and height with the HUD on and particles off? |
| Stylized or realistic 3D | Models designed around the gameplay camera, material variation, lighting that reveals form and deliberate distance detail | Can you read surfaces, scale and facing during movement as well as in close-ups? |

Choose a different approach when the concept calls for it. A sparse graphic game can succeed through spacing, precise motion and typography. Added texture, bloom and geometry each need a visible purpose.

### Choose assets and tools with a visible test

When the choice is unclear, make two versions of one important subject. For a fixed overhead view, compare an illustrated sprite with a lit model at the same on-screen size. For a puzzle game, try two treatments of the same crowded board and replay the same clear. Compare recognition, movement, lighting, cost and how much work it will take to finish the rest of the game. Keep the stronger treatment and record why.

Start with the [workspace renderer](ANBERNIC_RG477V.md#3-engine-and-build). Before adding a library or changing renderers, name the effect or bottleneck it would address and demonstrate the difference on the same scene. When using an asset pack, test one imported asset next to the game's main subject. Rework mismatched perspective, proportions, palette or edge treatment before importing the set.

## Build a representative scene

1. **Compose the actual playfield.** Preview 1280 × 960 output with the normal HUD and camera, using an [integer-scaled viewport](ANBERNIC_RG477V.md#integer-pixel-scaling-matrix-43-native-panel) for pixel art. Block out large light and dark masses. Put a recognizable landmark where players can see it. Leave quiet regions around decisions. Check the result at approximately 4.7 inches as well as at desktop size.
2. **Finish one important subject.** Test its silhouette at gameplay scale against the lightest and darkest backgrounds. Give it a distinctive outline, a few large surface changes and a characteristic action. Use a separate close-up treatment when the menu shows much more detail.
3. **Connect subjects to the world.** Match light direction, shadow softness, perspective and palette. Give movement a consequence such as a wake, dust trail, reflection or light passing across a surface. In abstract games, use related changes in shape, rhythm or brightness.
4. **Show a complete interaction.** Make anticipation, action, impact and recovery distinct. Test the busiest overlap. Keep hazards, valid targets, the active piece and input feedback identifiable by shape or movement as well as color. Preserve those cues with shake and decorative effects disabled.
5. **Carry the identity into the UI.** Use the game's shapes, type and materials for menus and instruments. Give frequent decisions the most space. Check focus, disabled states, long labels, maximum scores, controller glyphs and simultaneous messages. Avoid covering the action with reward text.
6. **Compare the result to the brief.** Capture ordinary play and a stressful moment, then watch them at normal speed. If the ordinary scene feels empty, improve composition, subject design or environmental movement before multiplying effects or building more levels.

## Prepare assets for the camera

- **Illustration and textures.** Estimate the largest on-screen crop after zoom, rotation and aspect changes. Count usable pixels per sprite or atlas cell after trimming and padding. Inspect the imported asset at that size. Use dedicated images when packing loses important detail. Check transparency fringes, mip bleed, repeat seams and visible mirroring.
- **3D assets.** Use a tool such as Blender with glTF/GLB for individually modeled forms when useful. Check scale, pivot, winding, normals, UV seams and material response in the game. Bake fine detail where it survives the viewing distance. A procedural mesh is suitable when it achieves the intended silhouette and surface character.
- **Effects.** Budget screen coverage and brightness. Vary timing, shape and decay by cause. Reserve the brightest accents for short, important events. Check that disabling glow still leaves a clear outline and that a hit flash retains the target's form.
- **Consistency and provenance.** Keep source files or generation prompts, usage rights, credits and export settings with the game's art notes. For generated sets, lock the viewpoint, scale, lighting and palette across assets. Review them together in the engine after import.

## Review before expanding or shipping

Use the [preview procedure](RG477V_PERFORMANCE.md#compare-visual-quality) and record the build, scene, camera, renderer, resolution and actual quality level. For each check, record what passed, what needs work or what remains untested.

- [ ] An ordinary gameplay frame communicates the game's identity without its logo. Compare it with the reference frames at the same display size.
- [ ] During the busiest interaction, the next action and its consequences stay visible. Check a short real-time sequence as well as still frames.
- [ ] The player can distinguish important shapes without relying on hue. Text, outlines and indicators remain legible on both bright and dark scenery.
- [ ] Native 4:3 and expanded 16:9 layouts keep subjects, landmarks and controls visible. Inspect the edges through a full scroll or camera cycle.
- [ ] All supported quality settings preserve the intended focal point and essential depth or graphic contrast. For adaptive rendering, check full, automatic and reduced quality and record any automatic downgrade.
- [ ] The release build has a separate [device performance report](RG477V_PERFORMANCE.md#results-template), or hardware verification is explicitly marked pending.

When a check fails, save the frame or timestamp, name the visible problem, change one cause and repeat the same scene. Keep the stronger version as the reference for future content.
