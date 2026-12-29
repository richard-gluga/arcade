# Artwork and sound

Open Slop Arcade used the built-in ImageGen tool for the park, wordmark, landscape paintings and sprite sheets. The images are stored in `art/` as WebP, with alpha on the wordmark and transparent sprite sheets. The logo is scaled to 960 × 320. The remaining images use the generated resolution. The game draws the visitor, projected track, carriage, rotating platforms, particles, lights and status graphics in code. Store images are captures of the running game.

Fredoka and Nunito are bundled with their SIL Open Font Licenses in `art/`. The Sound tool generated the instrumental loop. It was encoded from WAV to MP3 with LAME at quality 3. Wind, impacts, camera, jump and feedback effects use Web Audio.

## Generation prompts

### `art/park.webp`

```text
A high-end illustrated theme-park map background for a gorgeous whimsical Parisian adventure game. Wide landscape format, 16:10, maximum detail. FULL BLEED, edge to edge. NO text, NO icons NO user interface, NO map markers, NO logos, NO borders. Original art. High oblique flying view down onto a lush magical French miniature park in bright warm midday sunshine with saturated turquoise water, luminous apple green and deep teal tree canopies, clear baby blue sky with puffy cream clouds at top 13%, atmospheric soft blue skyline of Paris on horizon including a distant recognizable Eiffel tower behind and to the left of castle. Premium animated feature quality stylized digital gouache illustration with charming sculpted 3D proportions, finely painted expressive textures, crisp highlights, strong readable forms, soft colorful shadows, clean and lively like a beautifully painted toy world. Detailed without clutter.
Composition is essential: SEVEN well separated large hero attractions forming a balanced fan, wide winding warm peach paths, lush flower gardens and tiny bridges connect all attractions to the central sunny open cobblestone circular plaza. In CENTER a majestic tall original French fairy chateau with rose pink stone walls and cobalt conical turrets dozens of gold spires, magenta pennants, elevated on white rocks, little waterfalls into a bright teal moat crossed by one large stone bridge leading down to the open plaza in the lower center. Château top at y=14%, base y=48%. At bottom center a grand tree-lined boulevard opens into the circular plaza, leave these paths OPEN for a game character.
SIX other attractions evenly spaced down the TWO SIDES: (1) UPPER LEFT at x=22%, y=30% towering red rocky mesas and mine train rollercoaster wooden trestles with small red train on rails. (2) UPPER RIGHT x=78%, y=30% retro future white and blue and copper domed space observatory with a dramatic red rocket pointing upwards. (3) MIDDLE LEFT side x=15%, y=55% a large wooden pirate ship with brilliant red and ivory striped sails on sparkling turquoise lagoon, palm trees. (4) MIDDLE RIGHT x=85%, y=55% huge colorful pastel spinning teacups and teapot ride in a circular garden. (5) LOWER LEFT x=27%, y=77% a singular Victorian haunted house, dark purple gothic towers and glowing amber windows tucked into dark pines. (6) LOWER RIGHT x=72%, y=77% ornate red and gold striped merry go round carousel with white horses. All subjects fully inside of frame. Each attraction is BIG and distinct in its own clearing framed by clusters of trees. Small details such as flower beds, little Parisian mansard roof shops around edges, a few tiny distant groups of park visitors. Stunning, joyful, cozy, no brand references. No floating elements.
```

### `art/logo.webp`

```text
Transparent background isolated wordmark for a French fairytale amusement park called "Parc Lumière" with small "PARIS" below. Very wide landscape, aspect 3:1. One single line for the main name. Whimsical swooping, bold, highly legible handlettered sign painter script. Ivory-white and pale gold letters with dramatic swashes and thick dark royal navy blue outline around the letters, thin golden outer stroke. A few four-pointed golden stars. A tiny curved crimson ribbon with little swallowtail ends underneath with ivory spaced out capital text "P A R I S" centered on it. Rich polished charming painted dimensional arcade game logo with glossy highlights, clean edges on transparent, high contrast, balanced. NO buildings, no graphics besides lettering stars and ribbon. No extraneous text. Close crop.
```

### `art/figures.webp`

```text
Game asset sheet. Transparent background. Exactly 12 isolated beautifully rendered objects in an exact uniform grid of FOUR columns by THREE rows. Landscape 4:3. Equal square cells, exactly one small object centered in each, with generous transparent space on ALL sides, separate. No words, no letters, no shadows on background. Premium stylized 3D animated family adventure film, glossy chunky charming toy proportions, colorful enamel highlights and painted details, clean high contrast edges.
Row 1 from left: (1) adorable small red and gold steam locomotive at three quarter angle. (2) retro red and white space rocket tipped upwards. (3) little dark wooden pirate galleon ship with cream and red sails. (4) a fancy pink teacup with a heart and a gold rim on saucer.
Row 2 from left: (1) little cute floating white sheet ghost with two eyes. (2) ornate white prancing carousel horse with rich coral saddle and golden mane facing left, no pole. (3) red leather theme park passport book with a gold star on it and tickets sticking out. (4) coffee in a white cup with a golden croissant on saucer.
Row 3 from left: (1) shiny golden lightning bolt outlined in orange. (2) puffy red heart. (3) glossy lavender purple spiral swirl with two small yellow stars. (4) big yellow five pointed gold star.
All equally spaced and centered. Fill 75% of each cell. No boxes or frames or surrounding shapes.
```

### `art/rides.webp`

```text
Exactly six game sprites on a transparent background, equally sized objects, landscape format 3:2. Strict 3 columns by 2 rows sprite atlas. Center each object in an equal sized square cell with 12% transparent margins. All six completely separated and isolated, no overlap. Beautiful premium stylized 3D animated feature film rendering, clean vivid colors, sculpted details, polished, charming chunky proportions with sunlight from upper left.
TOP LEFT: a little whimsical white and crimson red retro rocket plane seen DIRECTLY FROM BEHIND and slightly above looking forward as if flying away from camera towards top center of screen. Two red and gold wings left and right, glowing cyan engine nozzles facing viewer, glass canopy. No flames. Symmetric.
TOP MIDDLE: A small open wooden brown rowboat with a navy blue seat cushion and gold trim, viewed from directly BEHIND and quite high ABOVE, looking down into boat at 40 degree angle. Pointed bow towards top center, stern facing viewer, symmetric. No oars, no sails. No water.
TOP RIGHT: An open treasure chest overflowing with shiny sparkling gold coins.
BOTTOM LEFT: desert orange red sandstone spire rock formation, dramatic vertical striated butte with foot at bottom, desert shrubs, no ground.
BOTTOM MIDDLE: a big chunky green western desert saguaro cactus with a few pink flowers and small rocks at base.
BOTTOM RIGHT: a lone jagged asteroid, indigo purple lunar rock with lots of craters, subtle blue and pink rim light.
No people, no letters, no frames, no background, no writing, no brand names.
```

### `art/canyon.webp`

```text
Landscape wide panoramic, edge-to-edge high quality hand-painted environment background for a roller coaster video game. A vast dramatic Wild West canyon valley as seen from high on a mountaintop at midday, brilliant orange red sandstone pinnacles, striated cliffs at the left and right sides, receding blue and purple rocky buttes, turquoise winding river in a deep valley. Beautiful bright saturated colors, warm light from top left, painterly sculpted rounded shapes, layered detailed stylized gouache animation movie background with rich depth. Tiny trees, little golden mining village perched far away on the right, a distant wooden trestle crossing part of the river far down below. Keep large clear space in center. Top 45 percent of image is cyan-blue sky and fluffy ivory golden clouds, horizon straight. Bottom center of image looks way down into the sunlit valley. No close foreground, no rails, no road, no tracks or vehicles, no letters or signs, no characters, no border or logo. 16:9.
```

### `art/lagoon.webp`

```text
Wide panoramic background painting for a beautiful family-friendly animated theme park game. High-end feature animation style, lavishly detailed, saturated pastel gouache colors, sculpted rounded forms and beautiful lighting, atmospheric depth, lush and magical, every surface lovingly painted. Widescreen 16:9, edge-to-edge. No UI, text, logos, figures, border or signage. An adventurous tropical pirate lagoon from a small boat's point of view, looking across sparkling turquoise sea. Horizon at 45% height. Lower half open clear turquoise sparkling gently rippling ocean the entire width, from horizon down. Distant tropical islands along the horizon to left and right framing a clear gap in center. Left island dramatic green rocky cliffs, palms and waterfall and tiny village. At right in mid distance a majestic wooden pirate galleon at anchor, its cream-and-crimson striped sails billowing. Warm golden sunshine, soaring fluffy pink-white clouds, seagulls and rays from upper left in blue sky. No foreground boat or objects.
```

### `art/cosmos.webp`

```text
Wide panoramic background painting for a beautiful family-friendly animated theme park game. High-end feature animation style, lavishly detailed, saturated pastel gouache colors, sculpted rounded forms and beautiful lighting, atmospheric depth, lush and magical, every surface lovingly painted. Widescreen 16:9, edge-to-edge. No UI, text, logos, figures, border or signage. View from orbit in the deep expanse of outer space, dark indigo and purple universe studded with tiny stars, wispy sweeping illuminated magenta and cyan nebula. A large ringed pastel orange planet towards right, small blue moon towards left. Very thin curved edge of a huge luminous blue cloudy planet at bottom edge, warm rays from an orange sunrise peeking over it. Darker and quieter in middle for game play. No vehicle.
```

### `art/manor.webp`

```text
Wide panoramic background painting for a beautiful family-friendly animated theme park game. High-end feature animation style, lavishly detailed, saturated pastel gouache colors, sculpted rounded forms and beautiful lighting, atmospheric depth, lush and magical, every surface lovingly painted. Widescreen 16:9, edge-to-edge. No UI, text, logos, figures, border or signage. Looking straight down a spooky whimsical abandoned Victorian stately manor's vast long central hall in one point perspective. Haunted house ride interior. Elegant dark purple wood carved architectural details, moonlight slanting from the tall gothic windows at sides, glowing gold wall sconces and upper chandeliers. Framed paintings of landscapes and floating motes of light. Teal midnight and violet. A glowing arched door in far wall at exact center shrouded in turquoise mist. Clear polished wood floor below with reflections. No stairs. No people, no ghosts or objects in center. No prominent foreground objects.
```

### `art/garden.webp`

```text
Wide panoramic background painting for a beautiful family-friendly animated theme park game. High-end feature animation style, lavishly detailed, saturated pastel gouache colors, sculpted rounded forms and beautiful lighting, atmospheric depth, lush and magical, every surface lovingly painted. Widescreen 16:9, edge-to-edge. No UI, text, logos, figures, border or signage. The beautiful flower gardens surrounding a French funfair as seen from the very center of a carousel ride, looking out horizontally towards the ornate wrought iron perimeter railing beyond the ride. Warm late afternoon sunlight, neatly clipped shrubs, huge blooming pink and white roses, graceful French park lamp posts, towering trees to the sides and an ornate pink château with many blue spires in the distance across a lagoon. Hazy Paris skyline with Eiffel Tower on right. Fluffy warm pink clouds in bright blue sky. Pale empty circular stone plaza across bottom quarter of frame. No rides, no foreground objects.
```

### `art/waltz.mp3`

```text
Original cheerful and enchanting instrumental game underscore. A French theme park on a sunny summer holiday. Light bouncy Parisian waltz at 144 bpm in 3/4, pizzicato orchestral strings with sweet woodwind and soft accordion answering a glockenspiel, gently swinging bass. Clear, lively, delicate and buoyant. Bright G major to a lilting E minor bridge then warm strings lead back into the beginning with a short D7 turnaround for a seamless loop. No vocals or speech. Clean recording.
```

### `art/keepsakes.webp`

```text
A professionally painted game sprite atlas, SQUARE canvas with strict regular FOUR columns by FOUR rows of equally sized square cells on a completely transparent background. 16 individual cute collectible figurine icons as specified below. Place each exactly in the CENTER of its own equally sized cell with clear transparent margin 12% on ALL sides, nothing overlaps a boundary. NO text, no borders, no grid lines, no backplates or shadows. Full bodies with feet. A glossy polished dimensional storybook toy look, stylized painted gouache fantasy French theme park souvenir pins, charming chunky shapes, crisp dark warm outline, golden highlights and bright jewel colors. Exceptionally clear silhouettes at tiny scale. Distinct original characters. No logos.
Top row: 1 cheerful young woman park guide in blue bellhop uniform and small blue cap holding a map, 2 smiling round French pastry chef with dark skin white toque holding cake, 3 girl with black bob hair purple beret holding a camera, 4 cheerful moustachioed elderly toy seller in green vest bowtie holding a marionette.
Second row: 1 magical winged golden key with red heart gemstone, 2 a shiny pink macaron with cream filling, 3 a beautiful turquoise butterfly with gold edged wings, 4 gold admission ticket with a single embossed star.
Third row: 1 ornate miniature snow globe containing pink and blue turreted French palace, 2 a little plush brown teddy bear with bright red bow, 3 a souvenir miniature gold Eiffel tower with blue bow at base, 4 pretty music box with a white swan.
Bottom row: 1 a blue porcelain teacup with gold and blue painted flowers, 2 a glossy black carousel horse with pink saddle galloping facing LEFT, 3 a golden flying fruit bat with outspread wings, 4 a cute little wooden toy pirate cannon pointing diagonally up.
```

### `art/sky.webp`

```text
Spectacular atmospheric panoramic landscape background for a lavishly illustrated fantasy park hot air balloon game. WIDE 16:9 image. Paris at sunset seen from the air from well above the city rooftops. Postcard French Belle Époque architecture, distant iconic slender Eiffel Tower silhouette left of center emerging from horizon in LOWER third only, glittering serpentine river and bridges and a magical Parisian skyline of azure slate mansard rooftops and orange lit dormers at the very bottom. Lush jewel colored gradient sunset sky covering the upper two thirds. Peach and gold sun on the horizon behind luminous pink coral clouds, lavender to deep sapphire blue overhead with a scattering of tiny white stars and faint delicate constellations. Wide open sky in middle, no large clouds in center, wispy clouds framing sides. Warm romantic feature animation lighting with light reflecting from the river, premium hand painted storybook gouache illustration, rich brush detail, gold rim lights, crisp details on roofs at bottom. This is an empty background plate for a game, edge to edge continuous painting, NO hot air balloons, no people, no characters, no objects flying, no text, no graphics, no frames or logos.
```

### `art/fete.webp`

```text
A professionally painted game sprite atlas, SQUARE canvas strict regular FOUR columns by FOUR rows of equally sized square cells on a completely transparent background. 16 individual collectible storybook figurine icons as specified below. Place each exactly in the CENTER of its own equally sized cell with clear transparent margin 10% on ALL sides, nothing overlaps a boundary. NO text, no borders, no grid lines, no backplates or shadows. Full silhouettes with feet. A glossy polished dimensional storybook toy look, stylized painted gouache fantasy French theme park souvenir pins, charming chunky shapes, crisp dark warm outline, golden highlights and bright jewel colors. Exceptionally clear silhouettes at tiny scale. Distinct original characters. No logos.
Top row: 1 a cheerful dark-haired young female stage magician performer in a red tail coat with an indigo top hat waving a magic wand, 2 a parade drummer in red and gold band uniform beating a snare drum, 3 a fantasy parade float shaped like an ornate white swan wearing a golden crown on gilded cart wheels, 4 happy harlequin jester with a blue and yellow cap juggling.
Second row: 1 adorable yellow wooden carnival shooting gallery duck in side view, 2 bright purple duck with a black pirate hat, 3 cream white magician rabbit with pink ears, 4 a black magician top hat with gold rim and scarlet ribbon upside down with open top visible.
Third row: 1 elaborately ornate striped red and gold hot air balloon with small wicker basket, 2 a glowing golden paper lantern, 3 a fluffy deep indigo thundercloud with a bright yellow lightning bolt, 4 ornamental crescent moon with star, gold and midnight blue enamel.
Bottom row: 1 a gleaming sun-shaped golden medallion, 2 a jeweled teal clock with roman numerals and tiny gold wings, 3 a pink flower bouquet wrapped in a powder blue silk bow, 4 a beautiful golden crown studded with ruby and sapphire gems.
```

### `art/venues.webp`

```text
Create a high end video game BACKGROUND ATLAS of four beautifully painted full-bleed landscapes, TWO rows and TWO columns meeting exactly at the center, all four illustrated backdrops are wide at 16:9 aspect, whole image landscape 16:9. Absolutely no margins, no borders or separators, each panel independent. Original stylized French fantasy theme park in Paris. Premium fairytale animated feature style, richly painted storybook gouache texture, toy-like 3D shapes, polished curls of gold trim, exquisite carnival craftsmanship, festive candy colors with velvet indigo shadows, pools of luminous golden light and whimsical sparkle. Symmetrical head-on view into each empty setting like a theatre set. NO text, people, lettering, watermarks, graphic overlays, logos, signage, no targets or icons anywhere.
Top LEFT: looking into a vintage carnival game booth, vermilion scalloped striped awning top and pillars of warm marquee bulbs along left and right sides. Central 65 percent a clear turquoise blue painted wall with a light sky painted with whimsical puffy clouds and distant mountains, foreground bottom a mahogany counter with shiny gold piping. NO targets or ducks.
Top RIGHT: enchanted small Paris music hall stage, sweeping heavy purple velvet curtains with gold rope trim framing edges and top, gaslit footlights on stage floor near bottom, polished wood platform floor at bottom quarter, art deco blue, midnight starry sky backdrop across empty middle. No props.
Bottom LEFT: beautiful Belle Époque French patisserie interior, pistachio and cream ceilings and mint ribbed walls, wrought brass hanging lamps and ornate curved glass display cabinets filled with pink and green macarons, cakes and croissants, bright windows with trees and pink flowers behind, a glamorous marble counter at very bottom.
Bottom RIGHT: warm and inviting Paris toy shop interior, shelves overflowing with stuffed bears, wooden toys, red train sets, whimsical clockwork curiosities and snow globes, hanging toy airships and stars, dark teal walls, wooden checkout counter across at very bottom. All four scenes crisp and richly detailed to all four corners.
```

### `art/dreams.webp`

```text
A hand-painted background atlas of four beautiful French fantasy amusement park game environments on one wide landscape 16:9 canvas. A perfect regular two by two grid, two columns by two rows. Exactly four 16:9 scenes with no separators, no margin, no framing. TOP LEFT scene: Secret hidden gallery inside an ornate French haunted manor. Head-on central perspective down an indigo and jade mirror corridor, ornate carved gilded wall mirrors catching teal moons and glowing cool blue butterflies under a star painted vault, glimmering candlelight along the walls, a single vanishing point right in the center. Central area kept dark for the character. TOP RIGHT scene: looking out across a dizzying aerial mountain range of blue ice peaks at night with brilliant ethereal green and lavender aurora borealis ribbons in a deep cobalt starry sky, seen from very high in snowy mountains. Dramatic open expanse in lower half. BOTTOM LEFT scene: a secret midnight belfry above the cloudy rooftops of old Paris with a sparkling moonlit blue panorama out the tall open window, ornate warm brass gears and elegantly carved wooden pillars framing the sides. Open dark blue sky in the center. BOTTOM RIGHT scene: celebratory coronation at a magical fountain in front of a lit pink French chateau with blue turrets at night, bright glowing gold and pink fireworks lighting the sky and reflecting in the pool, ornate red roses at the bottom edges, fantastical garden filled with small glowing lanterns. No people or characters in any image. Premium illustrated animation feature aesthetic gouache, grand scale, vibrant romantic light, extremely detailed craftsmanship, luminous colors, crisp silhouettes. No lettering, labels, borders, gears with numbers, characters, heads, overlays or logos. No roller coaster tracks.
```
