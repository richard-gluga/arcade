# Original artwork

Created with the built-in image generation tool for this game. The original PNGs were converted to WebP for the shipped static assets.

## `assets/battlefield.webp`

1024 × 1536. Production prompt:

> Use case: stylized-concept. Asset type: portrait scrolling battlefield background for an original arcade vertical shooter. Generate one 1024x1536 portrait image. Primary request: a richly detailed sci-fi coastal megacity battlefield, seen from a strict top-down orthographic camera. Deep teal sea forms a broad central open channel running continuously from the bottom to the top edge; dense industrial islands and layered city blocks frame the left and right sides. Glowing cyan waterways, tiny magenta and amber lights, circuit-like road grids, docks and intricate rooftop machinery give the environment life. Style/medium: polished painterly arcade game environment artwork with crisp readable silhouettes, intricate industrial detail, atmospheric dark teal water and luminous accents. Composition/framing: absolutely top-down, no horizon, no perspective convergence. Keep the center channel dark, calm and uncluttered for readable gameplay. Buildings occupy the outer thirds. Vertically repeat-friendly geography: continue the broad central channel and city density similarly at top and bottom edges, no focal landmark crossing an edge. Constraints: environment only. No aircraft, ships, vehicles, characters, bullets, projectiles, explosions, lettering, labels, text, logos, UI, borders or watermark.

## `assets/key-art.webp`

1536 × 1024. Production prompt:

> Use case: stylized-concept. Asset type: cinematic cover artwork for an original arcade vertical shooter. Generate one 1536x1024 landscape image. Primary request: an original angular silver and teal fighter jet banks dramatically toward the viewer over a vast neon coastal industrial city at dusk. Bright cyan twin engine trails curl away into the distance. Tiny magenta enemy fighters appear far behind. Scene/backdrop: intricate industrial coastal megacity, deep teal sea and cyan waterways, dense rooftops with warm amber and magenta city lights, violet sky fading to a glowing peach horizon. Style/medium: striking premium painterly arcade game key art, cinematic composition, sharp detailed hero craft with metallic surfaces, atmospheric distant city, rich neon illumination and dramatic speed. Composition/framing: dynamic three-quarter view of the fighter banking toward the camera, entire central fighter visible with clear angular swept wings, city and coast extending below it. Broad landscape crop, depth and readable silhouette. Constraints: original science fiction craft, no real-world insignia. No lettering, title, captions, text, logos, UI, frame or watermark.

## Graphics overhaul

The original simple canvas ships were replaced with three additional transparent sprite sheets, made with the built-in image generation tool. Exact production prompts are saved in `graphics-prompts.json`.

- `assets/players-hd.webp`: Kestrel, Phantom, Titan, and the supply drone.
- `assets/enemies-hd.webp`: Razor scout, Viper fighter, Bastion gunship, and Iron Seraph carrier.
- `assets/effects-hd.webp`: fireball, volumetric smoke, engine plume, and a cloud layer.

The generated sheets are 1254×1254 RGBA. Runtime extraction accounts for the enemy sheet's nonuniform row split, preserves alpha, and trims each sprite into its atlas cell. WebP files preserve the original transparent assets; `assets/offline-textures.js` contains their embedded form for direct-file play. Procedural beam, ring, projectile, and glyph textures support the original artwork. Music and sound effects are synthesized locally with Web Audio.

## Frostline Foundry update

Generated with the built-in image generation tool, then encoded as WebP with `cwebp`. Exact production prompts are recorded in `frostline-prompts.json`.

- `assets/frostline.webp`: original top-down frozen industrial canyon and coolant channel. Runtime draws it as alternating mirrored 600×900 terrain tiles and adds steam, snow, coolant glints and furnace lights.
- `assets/borealis.webp`: transparent modular boss sheet, with the central hull, weapon pod, shield reactor and exposed core in four quadrants. Runtime extracts the hull into a 320px cell and the three other components into 192px cells, then assembles them with independent damage, destruction and attack behavior.

Both assets are included in `assets/offline-textures.js` for direct-file play. The existing 2048×2048 atlas now holds 49 entries. No textures are uploaded during combat. New warning, component-break and precision sounds and the foundry/siege music variations use the existing local Web Audio synthesizer.

## Advanced fighter artwork

`assets/fighters-hd.webp` replaces the procedural Helios, Tempest and Mantis
airframes with original detailed prerendered artwork, created using the built-in
image generation tool. The original player atlas was a material/style reference;
its three fighters and supply drone are unchanged. The exact production prompt is
in `fighter-art-prompts.json`.

The 1254×1254 RGBA sheet contains Helios (top left), Tempest (top right), Mantis
(bottom left) and its machined tri-scythe projectile (bottom right). It was encoded
with `cwebp -q 94 -alpha_q 100`, preserving alpha. Runtime trims the quadrants into
256px fighter cells and a 128px blade cell in the existing 2048px atlas. The exact
WebP is also embedded in `offline-textures.js` for direct-file play.

`fighter-art.js` shares laser corona/filaments, branching electrical discharges,
blade wakes and animated weapon mounts between combat and hangar/workshop
previews. Blades use opaque material rendering with separate additive light.
Reduced motion disables decorative rotation/flicker; effects use the existing
simulation clock and lifetimes. No combat texture uploads, gameplay/balance
changes, persistent particles or new save fields are introduced.

Analytics assessment: the existing fighter selection, launch, weapon-upgrade and
foreground play-time events already cover these ships. Artwork rendering emits
no additional events and uses the existing consent-aware shared client.

Run `npm --workspace games/scroller run test:fighter-art` for the six-fighter
comparison, tier 1/5 combat captures, Canvas/WebGL/mobile checks, alpha and offline
asset checks, rendering isolation and CPU timing. Captures remain ignored in
`test-results/fighter-art/`.
