# Hexsteel art direction

Original artwork generated with the built-in imagegen tool, then packaged locally as WebP for the game. No runtime image service is used. Final game assets are in `assets/art/`.

The visual direction pairs richly ornamented emerald, ivory and gold Covenant units with crimson, graphite and cyan Dominion machines. Terrain uses textured stone paths, layered environment props, shallow-water edges, warm directional light and restrained movement overlays. The grid, unit silhouettes, ownership markers and health indicators remain readable on phones.

The six assets total about 3.4 MB. Unit atlases use 6 × 3 padded 256 px cells in the exact order of `UNITS`; the environment atlas uses 4 × 3 cells. Source atlases were sliced, alpha bounds trimmed and proportionally fitted into 230 px bounds in each cell. The title and combat arena are independent environment images. The 3 × 2 material atlas supplies meadow, forest floor, deep water, shallow water, stone and sand. Cached terrain avoids reconstructing textures every frame. Reduced-motion preferences suppress decorative motion and combat shake.

## Generation prompts

### materials.webp

```text
Use case: stylized-concept
Asset type: seamless terrain material atlas for a polished fantasy strategy game battlefield viewed from directly above.
Create exactly THREE columns by TWO rows of six square material textures. Landscape 3:2 image. Each of six textures fills its complete square edge-to-edge. No gaps, borders, text, shadows from surrounding objects, 3D block shapes or isometric tiles. The tiles are perfectly flat top-down surfaces for mapping to a game world.
Row1 left: lush short emerald meadow grass with fine blades, small moss clumps, tiny clover and subtle warm golden patches. Natural terrain surface, not lawn stripes. Row1 middle: ancient forest floor with darker green moss, small ferns, leaf litter and subtle exposed roots, no actual trees. Row1 right: beautiful deep blue-teal clear river water with gentle sunlit ripples and small reflections, no shoreline.
Row2 left: shallow transparent turquoise water with natural underwater river stones and soft caustic light, no shoreline. Row2 middle: ancient pale weathered stone paving with staggered rectangular blocks and thin mossy cracks, believable non-uniform rough stone blocks; warm ivory grey, not dark grey. Row2 right: natural sand and small gravel, warm muted golden tan.
Premium richly textured hand-painted 3D game material art, detailed but restrained and readable underneath units. Fine realistic surface detail and coherent overhead warm sunlight. Textures vary naturally without conspicuous focal features. No props, no buildings, no units, no mountains, no large objects.
```

### covenant.webp

```text
Use case: stylized-concept
Asset type: production game unit sprite atlas for Hexsteel, an original premium console tactical strategy game.
Create a single transparent-background sprite atlas, exactly SIX equal columns and THREE equal rows (18 sprites), landscape 2:1 aspect ratio, ideally 3072x1536. Each sprite centered in its own square cell, entirely inside that cell with 12% empty margin on all sides. No grid lines, text, labels, framing or environment. Genuine transparent background.
Style: exceptionally polished hand-painted 3D-rendered fantasy miniatures, Warcraft cinematic quality, bevelled materials, intricate armor, soft directional lighting from upper left, crisp legible silhouettes, beautiful emerald magic, antique gold filigree, ivory stone, deep jade fabric. Three-quarter elevated tactical camera view, all units face lower right. Every sprite is a different complete unit; legs/wings/tails all visible. No ground bases or ground shadows.
FACTION: Verdant Covenant, wizards and enchanted creatures. All 18 subjects in exact reading order:
Row 1: (1) robed jade battle wizard with ivory hood, face, gold shoulder armor and glowing crystal staff; (2) armored spellblade mage carrying a large violet runic lance; (3) majestic antlered white moon stag with jade armor and tiny rider; (4) large humanoid ivory stone rune golem with emerald heart and heavy gold-trimmed fists; (5) colossal heavily armored ancient stone guardian with huge gold pauldrons and crystal crown; (6) elaborate wheeled golden astral mortar with floating violet orb.
Row 2: (1) floating complex celestial prism artillery on ornate golden carriage; (2) storm warden walking armored construct with paired lightning cannons; (3) sky oracle magical missile chariot with three tall purple crystals; (4) wooden enchanted supply caravan on four roots with lanterns and jade banner; (5) red emerald-armored fire drake with broad spread wings; (6) pale turquoise flying manta ray with gold saddle platform for troops.
Row 3: (1) blazing gold thunder phoenix with spread wings and long tail; (2) dark purple eclipse wyrm with broad swept wings; (3) elegant ivory-and-jade fantasy frigate ship with tall golden crystal spire; (4) enormous ornate astral dreadnought ship with multiple crystal weapon turrets; (5) coiled teal abyss sea serpent with violet fins; (6) giant armored sea turtle with flat timber troop-carrying deck.
Each distinct, attractive and high-detail. Consistent camera, light, style, scale to cell. No cheap flat vector shapes, no pixel art, no UI, no background.
```

### dominion.webp

```text
Use case: stylized-concept
Asset type: production game sprite atlas for Hexsteel, an original premium console tactical strategy game.
Create exactly SIX equal columns and THREE equal rows (18 separate units) on a genuinely transparent background. Image aspect ratio 2:1, ideally 3072x1536. Equal square cells. Each unit centered inside its own cell with at least 12% empty space on all sides. No text, labels, grid lines, ground bases, ground shadows or environment.
Style: gorgeous detailed 3D-rendered hand-painted cyberpunk military miniatures. Expensive console game quality, intricate hard-surface design, bevelled armor, glowing cyan reactor cores, dark graphite steel and rich crimson armor accents, tiny amber lights. Soft directional lighting upper left. Consistent elevated three-quarter tactical camera, face lower right. Entire silhouette contained in cell. Sharp readable shapes at small sizes.
FACTION: Chrome Dominion. Exact reading order:
Row 1: (1) armored humanoid cybernetic infantry in crimson power armor, cyan visor, assault rifle; (2) heavy white-and-crimson armored rail-lancer soldier carrying long blue charged railgun; (3) sleek crimson four-legged light scout walker with narrow angular cockpit; (4) large bipedal heavy chrome battle mech with crimson shoulder plates, autocannon and cyan reactor; (5) massive siege mech with huge plated shoulders, dual shoulder cannons and imposing armored legs; (6) armored tracked self-propelled artillery with single huge angled mortar.
Row 2: (1) tracked crimson rocket battery with six tubes raised toward sky; (2) armored anti-air walker with four autocannons; (3) graphite missile vehicle with tall cyan-tipped surface-to-air missiles; (4) heavy tracked supply crawler with armored cargo crates and glowing cyan repair symbol; (5) lethal twin-rotor angular crimson Wasp attack gunship; (6) bulky white and graphite quad-rotor transport drone with underbody troop cabin.
Row 3: (1) sleek swept-wing crimson stealth interceptor with blue engine jets; (2) large dark broad flying-wing stealth bomber with red tips and cyan engine vents; (3) futuristic armored naval cruiser with detailed turrets and radar mast; (4) enormous dark battleship with twin long railgun turrets and crimson armor; (5) sleek graphite stealth submarine with crimson conning tower and cyan vents; (6) armored amphibious landing craft with broad flat troop deck and raised cockpit.
Consistent miniature visual style and lighting across all 18. Every sprite distinct. Materials have meaningful geometry, surface detail and highlights. No flat vector, no pixel art, no background, no UI.
```

### environment.webp

```text
Use case: stylized-concept
Asset type: game environment sprite atlas for a premium fantasy and cyberpunk tactical strategy game.
Produce exactly FOUR columns by THREE rows of TWELVE separate isometric environment props on genuine transparent background, landscape 4:3. Equal square cells with generous 16% transparent empty margin between objects, every object entirely inside own cell. No gridlines, no labels, no text, no background, no tile bases. Elevated three-quarter camera looking down at 45 degrees, all objects lit warmly from upper left.
High-end hand-painted 3D-rendered miniature environment art. Fine moss, stone detail, gold trim, beveled surfaces, rich natural color, legible silhouettes.
EXACT ORDER:
Top row: (1) cluster of three luxuriant small jade and emerald leafy deciduous trees, varied heights and dense rounded crowns, visible brown trunks; (2) mossy craggy grey mountain peak with small snow cap and crystals at base; (3) neutral village cluster of three cream medieval houses with blue slate roofs, golden windows and climbing vines; (4) extravagant tall ivory wizard command spire with emerald crystal pinnacle, gold filigree and green banners.
Middle row: (1) ornate ivory wizard forge workshop with arches, gold chimney and jade roofs; (2) circular pale stone magical airfield with a glowing turquoise rune ring, small crystal towers and low walls; (3) weathered stone and timber harbor dock with crane and mooring posts; (4) cyberpunk graphite command tower, sharp crimson armored surfaces, blue reactor and red signal lights.
Bottom row: (1) graphite armored cyberpunk factory with crimson sloping roof, cyan furnace and industrial chimneys; (2) futuristic round landing pad, dark metal deck, blue runway lights and red gantry; (3) futuristic industrial shipyard dock with grey gantry crane, red lights and cyan consoles; (4) cyberpunk settlement cluster, three dark steel buildings with crimson roofs and blue illuminated windows.
Detailed material texture, convincing volume and directional shading. Not flat, not low-poly, no pixel art. Each prop standalone and not touching any other cell.
```

### sundering.webp

```text
Use case: stylized-concept
Asset type: cinematic title-screen and combat-scene background for Hexsteel: Rift Command.
Primary request: premium fantasy-versus-cyberpunk strategy console game key art, cinematic landscape 16:9.
Scene: the Sundering Crossing, a lush ancient river valley with two pale stone bridges crossing a luminous deep turquoise river, ruined ivory wizard citadels and emerald forests on the left, angular dark cyberpunk towers with red neon and smoke on the far right. Blue mountains and volumetric cloud light in the distance. Golden late afternoon sunlight slanting through mist, rich verdant moss, worn marble, luminous magic, teal river reflections.
Composition: the left third is quiet dark atmospheric forest/ruins suitable for readable title text over it. On the right two thirds, an imposing detailed ivory-and-gold rune golem with green crystal heart and a beautiful hooded jade wizard with ornate staff face a crimson and graphite armored combat mech with brilliant cyan core across a broken stone causeway. A small winged dragon and a futuristic jet silhouette in the distance. Huge sense of depth and scale. Frame characters fully, roughly middle distance, integrated naturally into the world.
Style: sophisticated painterly realism, lavishly detailed 3D-rendered game cinematic, extraordinary lighting, mature premium art direction, no cartoon outlines, no flat vector shapes. Dramatic but not crowded, attractive color harmony with emerald, gold, cobalt, warm ivory and crimson. No text, lettering, logos, watermarks or interface.
```

### arena.webp

```text
Use case: stylized-concept
Asset type: playable tactical battle encounter background for Hexsteel, premium fantasy vs cyberpunk console strategy game.
Landscape panoramic 2:1 composition. An EMPTY wide weathered pale stone bridge / causeway arena in the foreground taking the lower half of the picture, space for two opposing units. Low ruined parapets, moss in stone cracks, tiny glowing runes, gold inlays. Beyond the bridge a magnificent river canyon with waterfalls, mist and luminous blue water, ivory wizard castle and lush jade forest on left, distant dark crimson cyberpunk towers on right, snow mountains in center. Rich atmospheric depth, warm sunset rim light, emerald reflected light on left, cool blue on right. Eye-level low battle camera facing the bridge sideways, open flat area in foreground left and right. Sophisticated highly detailed painterly 3D realism, incredible material detail, premium game environment concept art. NO CHARACTERS, NO PEOPLE, NO UNITS, NO CREATURES, NO MACHINES in foreground. No text, no UI, no logo.
```

### Unit atlas layout refinement

Applied to each faction atlas before packaging:

```text
Edit this production sprite atlas. Preserve all 18 unit designs, their quality, materials, colors, facing, exact order and transparent background. Fix only layout: shrink every unit to 65% of its current size and center it in a strict SIX COLUMN by THREE ROW uniform grid. The image is 2:1, so each cell is square. Each unit must have at least 15% clear transparent margin on all four sides inside its cell. This is essential for automated sprite slicing: no sprite can extend across a cell boundary, no overlap, no touching at all. Preserve all wings, weapons, tails and antennae, including the small extremities; do not crop anything. No text, no gridlines, no boxes, no background. More empty space around each unit, consistent cell spacing.
```
