# Aether Bastion artwork

## Illustrated frontier edition

All raster artwork was generated with the built-in `image_gen` tool. Unedited PNG masters live in `artwork/`; same-size WebP copies in `assets/` are the only new images served publicly. Sprites preserve their generated alpha. The battlefield combines these illustrations with a Three.js island, lighting, ground shadows, range indicators and animated combat effects.

| Master / runtime basename | Contents | Dimensions |
| --- | --- | --- |
| `towers-v2` | Ten distinct stone, brass and arcane defenses | 1619 × 971 |
| `towers-elite-v2` | Ten visibly reinforced level-three tower designs | 1620 × 971 |
| `invaders-v2` | Six creature types, four walking frames each | 1024 × 1536 |
| `scenery-v2` | Ten biome/ruin motifs, plus portal and citadel landmarks | 1448 × 1086 |
| `frontiers-v2` | Nine individual expedition panoramas in a 3 × 3 atlas | 1672 × 941 |
| `cliff-v2` | Painted slate strata, roots and moss for the island walls | 1774 × 887 |

The complete prompts, including the elite tower reference edit and spacing correction, are in [artwork/prompts-v2.json](artwork/prompts-v2.json). [artwork/manifest-v2.json](artwork/manifest-v2.json) records dimensions, byte sizes and SHA-256 checksums for every final master and runtime copy. Discarded generation attempts are not referenced by the game.

WebP encoding uses `cwebp -q 90 -alpha_q 100 -m 6`; the opaque cliff texture uses quality 86. No image was resized or painted over during encoding. Atlas rectangles in `dist/art-catalog.js` follow the returned images' measured coordinates. Nested SVG viewports clip raster portraits in the foundry, inspector and enemy field guide; GPU texture regions reuse the same images on the battlefield. Three-dimensional base rings, level accents, recoil, spell glows and status auras add motion to the illustrations. Walking frames depend on distance travelled. Fully upgraded defenses use the elite atlas.

`dist/terrain-art.js` paints seeded ground detail and route wear once per biome. Water streaks, shadows and particle stamps are authored canvas textures. Construction accents retain fixed-capacity particle buffers; attacks use the weapon sequences described below. Atlas and terrain textures are cached; map changes dispose the previous scene's owned materials and instances. Pause freezes decorative time, effects and floating labels. Reduced motion disables gait, recoil, ambient motion, smoke and projectile trails, and attenuates flashes.

Run `npm --prefix games/bastion run test:visuals` against a localhost preview. It checks sprite loading, alpha-aware picking, placement previews, all nine maps, walking, pause, reduced motion, failed artwork loads and bounded resources across repeated map changes. Screenshots and reports remain under `.firebase/local/bastion-visuals/`.

## Distinct weapon sequences

`artwork/combat-v3.png` is the unedited 1536 × 1024 RGBA master generated with the built-in `image_gen` tool. `assets/combat-v3.webp` is the same-size runtime atlas (quality 90, alpha quality 100), with six individually sampled cells: artillery fire, violet arcane fire, ice shatter, acid splash, a directional flame jet and a gravity vortex. The exact prompt is in [artwork/prompts-v3.json](artwork/prompts-v3.json); dimensions, encoding and checksums are in [artwork/manifest-v3.json](artwork/manifest-v3.json). Transparent padding and a half-texel sampling inset prevent neighboring cells from bleeding into effects.

`combat-effects.js` combines that painted detail with directional geometry:

| Defense | Launch / travel | Impact |
| --- | --- | --- |
| Bolt Sentry | Brass bolt, narrow tracer, ejected casing | Directional ricochets and metal fragments |
| Ember Spire | Twisting violet comet and orbiting runes | Rising arcane flame, rotating sigil and broken crystal |
| Frost Prism | Three separated faceted ice darts | Branching frost lattice and crystalline splinters |
| Siege Mortar | Arcing shell, heated fuse and smoke-colored wake | Flame crown, scorched center, broken pressure ring and ballistic debris |
| Storm Conductor | Forked, seeded lightning with brief restrikes | Electrical splinters at each actual chain target |
| Dawn Railgun | Layered piercing lance with a double spiral wake | Shock collars and sharp impacts along the hit list |
| Venom Bloom | Three curved poison fangs | Painted acid splash, irregular residue and droplets |
| Void Lantern | Converging spirals and inward-moving fragments | Dark eclipse center, plasma vortex and contracting runes |
| Sunforge Battery | Layered, rippling directional flame sheets | Burning tongues and streaming embers |

Meteor has a descending fire trail and a larger staged detonation. Overdrive lifts runic rings around defenses; Stasis draws crystalline cages around invaders. Launch anchors follow the illustrated barrels/crystals, including mirrored technology sprites. On a lethal projectile shot, the defeated sprite remains briefly until visual arrival, then breaks apart. Damage, targeting, rewards, saves and scores still settle in the deterministic simulation without delay.

`combat-batch.js` uses two persistent GPU geometry buffers for all weapons: 36,000 vertices per layer, at most 72 live sequences, and no per-shot meshes/materials/textures. Age-based sequences and local seeds make animation independent of frame rate. New expeditions and map changes clear effects and held defeat sprites; pause freezes their age, geometry and lifetime. Reduced motion substitutes stationary, subdued attack cues and omits the defeat delay. The welcome screen waits for the atlas and offers the existing reload recovery if it fails.

This is presentation-only work: existing lifecycle, ability and active-play analytics remain sufficient; no new telemetry events, payloads or consent behavior were added. Auth, cloud saves and automatic score checkpoints are unchanged.

Run `npm --prefix games/bastion run test:combat` against a localhost preview (`BASTION_BASE_URL` overrides the URL). The real WebGL suite checks every flight/impact, finite buffers, visual-only state, defeat timing, unsorted rail targets, pause, reset, repeated crowded combat, resource caps, reduced motion and failed texture loading. Review captures and reports remain in `.firebase/local/bastion-combat/`.

## Original cover

The original output remains unedited in `artwork/key-art-v1.png`. The runtime copy is `assets/key-art.webp`, encoded with cwebp at quality 86, with the same 1536 × 1024 composition and dimensions. It appears on the welcome screen and the central arcade card. Expedition cards now use the frontier atlas above.

Exact final prompt:

```text
Use case: stylized-concept
Asset type: original landscape key art for Aether Bastion, an isometric tower-defense browser game.
Primary request: a beautiful, polished fantasy-meets-technology tower-defense battlefield on a floating island, with visibly different upgradeable magic and engineering towers.
Scene: a lush floating stone island above a misty dusk sky, a winding pale cobblestone route leading toward a glowing cyan citadel crystal. Violet arcane crystal spires, a frost obelisk, brass-and-teal gun turrets and a chunky artillery tower defend the path against tiny dark stone creatures. A few magical bolts and warm tracer rounds make the defense feel alive. Trees, mossy cliff faces, small waterfalls and firefly glows.
Style: premium stylized 3D strategy-game key art, tactile miniature diorama, beautifully crafted stone and brass, richly detailed but readable forms, cinematic ambient lighting. Strong isometric aerial three-quarter view. Not pixel art or flat vector.
Composition: wide 3:2 landscape, one central island entirely visible with comfortable margins, iconic citadel toward the far side, clear winding route and balanced clusters of towers. Useful as a game cover and subdued title-screen background.
Lighting: atmospheric blue twilight with luminous teal crystal and restrained violet magic, warm amber engineering lights.
Constraints: original world and models, no words, text, logos, UI, borders or watermarks.
```

## Viewport HUD and portrait framing

The fullscreen interface uses native DOM/CSS in `hud.css` with existing illustrated tower portraits. A slim resource header and persistent command dock surround the expanded canvas; build choices and tower inspection are contextual overlays. No new raster assets are needed. Portrait layouts turn the island vertically, and sprite facing follows the camera’s actual right vector. Picking, anchored zoom, pan, spell targeting and reset share that projection. This changes presentation only; world coordinates, combat and saved progress are unchanged.

## Rotating arsenal and illustrated research

`artwork/research-v4.png` contains sixteen original research relics, and `artwork/turret-materials-v4.png` contains four painted surface swatches: engraved brass, teal armor, copper and crystal. Both are unedited 1254 × 1254 masters from the built-in `image_gen` tool. Runtime WebP copies retain their dimensions and alpha; research uses quality 91 and turret materials quality 90. The exact prompts are in [prompts-v4.json](artwork/prompts-v4.json) and [prompts-turrets-v4.json](artwork/prompts-turrets-v4.json). File hashes and encoding details are in [manifest-v4.json](artwork/manifest-v4.json).

`research-tree.js` combines the sixteen relic illustrations with eight existing tower portraits, producing a connected map of all 24 discoveries. Paths come directly from the gameplay prerequisite graph. Selecting a node only inspects it; Discover makes the purchase. The focused panel contains the full benefit, requirements, subsequent discoveries and cost. Magic and Technology keep separate visual themes and progress counts. The page remains fixed; small-screen tree and detail content scroll inside the research dialog.

`tower-rig.js` places articulated 3D weapon assemblies on foundations sampled from the preserved tower atlases. Barrels, coils, prisms, armillary rings and other mechanisms rotate around world Y, track the leading nearby enemy between shots, and align precisely to the actual shot target. Muzzle effects use the transformed weapon tip, including level scale and recoil. The planted foundation does not rotate or squash. Aether Relay remains an omnidirectional support device with a rotating armillary assembly.

Beveled geometry, rivets, painted material maps and a cached environment map provide surface detail. Static components are baked together by material, and tower/level geometry is shared across instances and map revisits. Pause freezes target tracking and recoil; reduced motion keeps necessary facing changes but suppresses decorative support rotation and recoil. Ray picking includes the moving meshes. No target choice, damage, cooldown, save field or score rule changes.

Analytics assessment: existing `research_unlocked` events fire only after successful Discover purchases. Inspecting nodes, following prerequisites and rotating weapons adds no telemetry. Research remains a paused menu and stays outside active foreground play time. The shared account, score and consent behavior is unchanged.

`npm --prefix games/bastion run test:arsenal` checks node inspection and purchases, prerequisites, telemetry, battle pause, six viewport sizes, real WebGL heads at four bearings, muzzle alignment, fixed foundations, finite geometry and draw-call bounds. Captures stay under `.firebase/local/bastion-research/`.
