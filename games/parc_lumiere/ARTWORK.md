# Artwork and sound

Open Slop Arcade used the built-in ImageGen tool for the park, wordmark, landscape paintings and sprite sheets. The images are stored in `art/` as WebP, with alpha on the wordmark and all three atlases. The logo is scaled to 960 × 320. The remaining images use the generated resolution. The game draws the visitor, projected track, carriage, rotating platforms, particles, lights and status graphics in code. Store images are captures of the running game.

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
