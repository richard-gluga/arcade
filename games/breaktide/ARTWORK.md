# Making Breaktide

Open Slop Arcade created the fighters, rig, setting and original game artwork for Breaktide. The assets use no franchise sprites, traced poses or sampled game audio. The source project is MIT licensed. Noto Sans Display Bold and Black Italic retain their SIL Open Font License in [art/OFL.txt](art/OFL.txt).

## Console menus in 1.0.0-rc.1

Frame the title with the gold-edged cream lettering from fighter select. Keep a dark strip down the left and put a large portrait on the right. Changing mode slides a new portrait into place. The cyan highlight and arrow identify the selected row, while the nearby gold text shows the roster count, next tournament bout, best score or lesson progress. Keep prompts and labels inside the 4:3 area and extend the background for 16:9.

Fight School uses the regular 2D fighters and combat HUD. Place the goal between the health bars and the fighters and clear it during an Ultimate. Show the impact or block when the player succeeds. Keep the same fighter poses in Practice and in a scored bout. The alternate Mako and Flint studies are available with desktop launch flags.

## Contact and stage direction in 0.17

Keep the layered 2D fighters. The throw pair now shares one grip clock. Lead the movement with the hips, keep the attacker’s planted foot on the floor and release the rival along a fighter-specific arc. Rook drives down, Mako lifts a knee to kick away and Taiga turns the rival over the back. Vary the shoulder windup with the attacker’s mass and the victim’s recoil with the force and height of the hit. Use the opening salute and victory gesture to give the same stance a different rhythm before and after the fight.

Knockdowns send ripples, sparks or streaks through the background. Keep the active silhouettes in front. Regent’s second phase casts a red wash over Moonveil Keep and marks the crown’s landing strip in gold. Preserve the warning and its text at both effects levels.

## Stage music

Open Slop Arcade used Sound to generate two original instrumental suites. The first supplies Neon Koi, Aurora Pass, Cinder Forge, Petal Gate and Abyss Station. The second supplies Sunken Dynasty, Sky Armada, Moonveil Keep, Titan Grove and Carnival Hill. The direction called for melodic electronic rock, bright orchestral strings, industrial guitar, woodwinds and spare sonar pulses in the first suite. The second moves through plucked leads, nautical brass, ominous organ, forest percussion and a carnival horn section. Each cue was cut to its own loop, crossfaded for 240 ms, loudness-normalized and encoded as 48 kHz stereo Ogg Vorbis. Lantern Quay retains the original theme.

## Ultimate effects

Open Slop Arcade drew the 19 Ultimate scenes in [ultimate_art.gd](scripts/ultimate_art.gd). The [move table](scripts/ultimate.gd) pairs two body poses with a guard height, reach, advance, sound cue and exit velocity. Keep the windup in stage coordinates so an opponent can judge the gap. On contact, bring the fighters into a shared close view and mirror the scenery with the attacker. Leave the title and HUD upright. Blend back to the saved stage positions before resuming the fight.

The animation uses 84 reference beats. Each fighter reaches beat 59 after 39 to 59 combat ticks, then releases over 25 ticks. Earlier strikes can pay part of the fixed damage. Only the last hit can finish a round. The optional direction prompt changes to gold on selection. Use the fighter’s existing effort, signature, technique and Surge effects as separate beats. The hit accent and health change share a tick. Preserve the silhouettes in Light, reducing secondary particles, lightning branches and motion trails. The Command List plays the same sequence silently.

## Flint in Practice

Player one’s Flint in Practice uses sprites rendered from an original Blender model. Pause to inspect a single frame. The existing character and a six-pose ImageGen concept study of his rear straight informed the design. The rig has sculpted hair locks, face and bandage, a separate vest over the tank, weighted trouser folds, boxing gloves and high tops. The red crest, split sash and lightning buckle read from the side. The back emblem appears when the shoulder crosses the body.

For the heavy punch, turn the belt first, transfer the load through the back foot, then bring the near shoulder across the chin. Hold the striking hand on the combat frame during hit stop while the sash and crest complete their arcs. The side camera projects the animated Blender mesh. An offline ink pass draws depth edges, a bright rim and grouped violet shadows. Practice uses transparent 2D frames and bone landmarks for lighting and shadows. Keep identical artwork and timing on Full and Light. The other fighters, menus and competitive modes retain the existing renderer.

## Original roster production notes

* The eleven stages and nineteen transparent heads were generated with ImageGen. The same head appears in the guard, character selector and super close-up. The portraits import at a maximum of 640 px with mipmaps. The widest close-up is up to 462 logical pixels on the tournament ladder.
* The body cels are drawn in joint-local coordinates by [ink.gd](tests/ink.gd). The two costumes per fighter are packed across three 2344 × 3000 sheets and one 2344 × 500 sheet for Regent. From the game directory run `./run.sh --script tests/atlas.gd` for the first six in `art/kit.png` and `./run.sh --script tests/atlas.gd -- --second` for the next six in `art/kit2.png`. Use `./run.sh --script tests/atlas.gd -- --regent` for `art/kit3.png`. Use `./run.sh --script tests/atlas.gd -- --trials` for the six trophy fighters in `art/kit4.png`. Then run `godot --headless --import`. This draws the original outlines at twice gameplay scale with 4× MSAA. Keep the padding around each part so the mipmaps stay clean.
* [pose.gd](scripts/pose.gd) samples the fight at 60 Hz. Walking uses distance travelled to keep the supporting boot planted. The belt, shoulders and striking limb have separate timing. A kick returns along a folded path, and a landing compresses the legs according to the speed of the fall. A cancel blends out of the last pose during startup. The simulation still decides when a strike connects.
* [anatomy.gd](scripts/anatomy.gd) bends the spine at the waist and ribs, rolls each shoulder into reach and keeps the elbows and knees visible when a limb folds towards the viewer. The existing head drawing follows the neck with a short delay. [fighter.gd](scripts/fighter.gd) maps the costume across moving strips that curve with the torso, sleeves and trousers. Folds cross the elbows and knees. Cloth trails the body as it turns.
* The camera follows the midpoint of the pair. Power colors light the costumes and boards. [strokes.gd](scripts/strokes.gd) draws tapered sweeps, impact sparks, guard arcs and projectile paths in Godot. The simulation pauses these along with the limbs during a hit freeze. Full adds a translucent, earlier pose during fast motion. Both tiers keep the same attack silhouette and timing. The special effects use original geometry and the existing palette.
* The 48-second original instrumental from Sound has 5 ms and 12 ms fades at the loop edges. The game uses a local Vorbis encode. [sound.gd](scripts/sound.gd) loads the fighter recordings and creates the original menu tones from noise and swept oscillators at startup.

## Stages

[Stage art and prompts](STAGES.md) identifies the ten new backgrounds and their source paths. [stages.gd](scripts/stages.gd) draws the weather, moving scenery and floor effects. Only the current full-size panorama needs to stay loaded during play. The stage chooser uses a strip of center crops prepared by Godot. Regenerate it locally with `./run.sh --headless --script tests/postcards.gd` followed by `godot --headless --import` from the game folder. The automated tour loads all paintings up front so its mid-fight cuts do not interrupt play.

## Lantern Quay prompt

Create one lavish wide hand painted HD Japanese 1990s anime arcade fighting game BACKGROUND STAGE ART only, panoramic 2:1 aspect ratio. An open wooden fighting pier overlooking a coastal fishing village built into fantastical sharp blue misty mountain islands at a blazing late summer sunset. Wide symmetrical side-on fixed view. Masterpiece of gorgeous 2D cel animation backgrounds, clean crisp lines, painterly blocky brush details and shadows, saturated rich color. Luminous glowing cream sun disc at EXACT CENTER X, 38% from top, framed between receding blue violet crags and intricate Japanese pagodas and fishing villages with tiled roofs, dramatic billowing orange gold pink coral cumulus clouds lit from below against turquoise to cobalt upper sky. Sparkling sun path on calm teal sea. A glorious traditional junk with red sail just off to right in middle distance, a few smaller boats, lantern lights in harbor. Atmospheric depth. At far left and far right edges only, traditional dark wooden gateway posts with large red glowing paper lanterns, rope, banners flying to one side, silhouette maple tree branches framing top corners. Bottom 31 percent of image MUST be completely empty perfectly flat continuous wide wet WOODEN BOARDWALK FLOOR going across the ENTIRE image from left to right, parallel horizontal planks, visible dark cracks and woodgrain, blue purple shadows and beautiful long horizontal broken bands of amber and gold reflected sunlight across the middle of boards. No railing or objects in front. No characters, no people, no words, no letters, no logo, no HUD, no screen overlays, no borders. Make it feel like a very expensive golden era arcade stage remastered in stunning sharp 2d HD.

## Portrait prompt

A single game sprite. A gorgeous, incredibly stylish hand inked 1990s Japanese arcade fighting game character select portrait HEAD ONLY, facing screen RIGHT, in a strict near-side-profile view turned only 15 degrees toward the viewer. His eyes look directly right towards opponent. CHARACTER. Original design. Bold dynamic chunky shapes and iconic silhouette, varied thick near-black dark navy contour lines and fine internal ink, vibrant saturated flat cel colors with hard grouped shadow shapes and thin golden sunset rim light tracing top edge of face and hair. Dramatic confident battle-ready expression, set jaw, narrowed eyes. Very clean edges, high budget Japanese anime film quality, no painting textures. Isolate JUST THE HEAD floating including ear, chin clearly visible, cut off sharply along bottom of jawline. NO NECK, no shoulders or chest or objects. The entire hair silhouette including every hair spike must fit within the frame with a little margin around it on all sides. True transparent background. No text, no decorations, no effects, no border.

The character descriptions used in that template follow.

* **Flint** — Handsome athletic 25-year-old male street punk martial artist with wild huge swept back spiky vivid FLAME VERMILION red hair with dark burgundy shadow areas, shaved dark undercut, short bold black eyebrows and sideburns, golden amber eyes, tan peach skin, small white athletic sticking plaster on cheekbone, one small gold ring earring.
* **Rill** — Fierce female martial artist age 26. Beautiful sharp angled turquoise and dark teal chin length bob haircut swept to one side blowing left in the wind, with one prominent bright white forelock over forehead, light peach skin, dark eyeliner and defiant aqua eyes. Small gold triangular earring.
* **Rook** — Huge muscular Black male heavyweight boxer age 38 with a broad imposing square jaw and warm deep brown skin. Thick short blocky bleach blond high top fade haircut, heavy black eyebrows, cropped thick black beard, gold stud, scar through brow and a cocky grin.
* **Nyx** — An elite young adult male cyber ninja with a shock of tousled spiky lavender white hair sweeping left and long bangs, icy pale skin and intense glowing violet eyes above a black and violet angular armored half mask covering mouth and nose, neon magenta details.
* **Kite** — Fierce beautiful 28 year old athletic woman with medium brown skin and intense emerald eyes. Warm dark brown hair in a large high round curly puff tied behind her head with yellow fabric and two short curls by her cheeks. Distinct bright green sporty headband across forehead, two gold hoop earrings, confident grin.
* **Vex** — Masked adult martial artist wearing a full face angular Japanese red and black and ivory demon fox mask with sharp upright fox ears and bright golden eyes, fierce, ornate dramatic stylized black markings, sharp white fangs, and a full spiky mane of wild dark midnight blue hair swept back from the mask. No skin visible.
* **Mako** — A daring 28 year old female stunt pilot with warm tan skin, windblown midnight blue hair tied up behind her head into a wild high spiky ponytail streaming backwards LEFT, large round vintage brass aviator goggles with fiery orange lenses pushed up on top of her hair above her brow. Determined sapphire eyes, cocky smile, tiny silver stud earring. Hair ends around chin height.
* **Brass** — A huge formidable vintage mechanical diving automaton. Its head is a round weathered antique brass deep sea diving helmet, a single giant circular dark midnight-blue glass porthole on the FRONT RIGHT side with a horizontal pair of glowing fierce turquoise narrowed robotic eyes behind it, big gold bolts with worn edges, a large circular ribbed valve mounted on the left side where the ear would be. Very iconic chunky asymmetric steampunk silhouette with vivid teal glowing seams. No skin, no human features, no hair.
* **Peony** — An elegant confident 29 year old female fan dancer and martial artist with pale peach skin, eyes looking right, dramatic winged black eyeliner, pink lips and glossy raspberry pink hair with burgundy shadows arranged in a high looped bun, long pointed locks and bangs flowing left. A large pink peony blossom beside her ear and two small golden hair sticks like a crown. No pigtails, no side buns.
* **Volt** — A charismatic 24 year old Black male lightning-fast kickboxer and DJ with rich dark brown skin, sharp clean shaven jaw, bright yellow short thick swept-back dreadlocks with jagged ends above a dark shaved side fade with a neon lightning bolt pattern. Wearing chunky electric yellow circular on-ear headphones over the visible ear, with a black lightning bolt emblem. Neon yellow eyes. Confident cocky grin, energetic.
* **Sumi** — An elderly 72 year old calligraphy master and veteran martial artist. Very striking angular aged face, warm weathered tan skin, intense narrow wise eyes, large bushy white eyebrows, bald head with an ink-black circular brush mark on the forehead, long flowing pointed snow-white moustache and pointed white beard swept leftwards, one jade ear stud. Fierce serene expression. No hat, no glasses.
* **Taiga** — Head of an original anthropomorphic WHITE BENGAL TIGER martial artist, adult male. Fierce, powerful, snarling with prominent ivory canine fangs, blue eyes. Glorious thick spiked white and ice-blue fur ruff swept back, bold black tiger stripes. Distinct feline muzzle, pink nose and round tiger ears. A small notched scar on one ear. No human skin, NO clothing.

## Regent portrait prompt

A single game sprite. A gorgeous incredibly stylish hand inked 1990s Japanese arcade fighting game character select portrait HEAD ONLY, facing screen RIGHT, in a strict near-side-profile view turned only 15 degrees toward the viewer. Character is REGENT, an original imposing masked champion and ruler of the deep ocean. Full-face midnight navy and black lacquered armor mask with a sharp angular jaw, glowing narrowed cyan eye slits looking right under heavy gold brow, one polished gold fin over the ear. A regal flared gold spiked crown with a prominent central teal diamond and two curved golden sea-dragon horns swept backward. A rich flowing scarlet red mane swept back to the left in big spiked tufts. Striking iconic silhouette, dark navy and gold, bold bright shapes, fierce, majestic and intimidating. This is a helmet worn by a humanoid, no exposed skin, no animal muzzle. Bold dynamic chunky shapes and iconic silhouette, varied thick near-black dark navy contour lines and fine internal ink, vibrant saturated flat cel colors with hard grouped shadow shapes and thin golden sunset rim light tracing top edge of mask and hair. Very clean edges, high budget Japanese anime cel quality, strong readability at 80 px. Isolate JUST THE HEAD floating including crown and chin, cut off sharply along bottom of jawline. NO NECK, no shoulders or chest or objects. Entire crown and hair silhouette including all spikes fit comfortably within frame with clear margin around all sides. True transparent background. No text, no decorations, no effects, no border.

## Trophy portrait prompts

Each fighter used the right-facing head composition above. The direction called for a clean hand-inked 1990s arcade cel, navy contours, flat saturated colors, a thin sunset rim, transparent background and a complete silhouette readable at 80 pixels. Keep the chin and hair in frame. Omit the neck, body, text, border and external effects.

* **Zeph** — Anthropomorphic peregrine duelist with amber eyes, white cheek feathers, an ochre beak, spiky cobalt feathers, white flight markings and an orange racing ear guard.
* **Coral** — Joyful reef boxer with dark brown skin, a confident grin, blue eyes, a high puff of saturated pink curls, a teal headband, starfish brooch and gold hoop.
* **Crag** — Grizzled rhinoceros wrestler with violet-grey hide, a riveted bronze brow plate, huge ivory horn, red eye and gold nose ring.
* **Luma** — Moon priestess with light brown skin, lavender eyes, white and periwinkle hair swept back, blunt bangs, a gold crescent tiara and purple jewel.
* **Briar** — Forest ranger with a tan complexion, two green cheek stripes, sharp green eyes, an emerald mane with lime edges and a bright orange ribbon.
* **Hex** — Cyborg in a black racing helmet with pixel eyes, earphones, swept cyan antennas, a black chrome jaw and a hot pink digital grin.

## Fighter recordings

Open Slop Arcade used Sound for original effects and separate dry performances from 19 different VoiceCaster catalog voices. The effects brief called for isolated one-shots with a strong immediate attack and a short decay. The vocal direction called for a short martial arts effort, a sharp attack call and a projected battle cry, recorded close with pauses between lines. Edited takes include level matching, trimmed silence, pitch shifts, filtered doubles for masked and mechanical fighters, and short delayed tails on Surges. Mako and Rill reuse their short attack phrases in the Surge mix.

| Fighter | Main sound | Fighter | Main sound |
| --- | --- | --- | --- |
| Flint | Flame burst and crackle | Sumi | Wet brush across paper |
| Rill | Water whip | Taiga | Fracturing ice |
| Rook | Hammer on an anvil | Regent | Deep pressure wave |
| Nyx | Singing blade | Zeph | Wing beats |
| Kite | Spiralling wind | Coral | Bubbles popping |
| Vex | Claw scrape | Crag | Breaking rock |
| Mako | Turbine winding up | Luma | Glass bell |
| Brass | Anchor chain | Briar | Snapping branches |
| Peony | Fan and silk | Hex | Digital stutter |
| Volt | Electrical arc | | |

The [bank index](audio/banks.gd) lists the exclusive end frame of each cue in a 32 kHz, mono, signed 16-bit PCM WAV. Start at frame zero and use the previous end as the next start. The lowercase fighter names identify the files. The MOVES order covers five releases, a follow-up, a clean-hit accent and three voice clips. The shared impact file uses COMMON order. For a replacement, fade the edges, match the loudness, adjust subsequent frame ends by the change in clip length and reimport with compression, trimming and normalization disabled. The [mixer](scripts/sound.gd) slices the banks once when loading and plays local streams at fight time. The original music loop is unchanged.

## Sound prompt

Seamless instrumental loop for a high-energy Japanese arcade fighting game set on an ocean pier at sunset. 160 bpm in 4/4, 32 bars, full force from first beat. Funky slap bass, punchy sampled breakbeat kit, crunchy syncopated rhythm electric guitar chords with bright soaring brassy synth lead, spirited shamisen plucks. Restless, melodic, triumphant. D minor to B flat to C then A7, middle section with drum breaks. Punctuate end with a fill that leads directly back to bar one. Studio mix. No speech, no effects, no vocals.

## Sprite movement in 0.9

Lead with the silhouettes of the two fighters, then the space the attack crosses, then the gauges. Preserve the painted faces, dark edges, stage lighting, floor height and HUD. A heavy straight should shift the belt, carry the shoulder across the jaw, open the elbow and turn the wrist in sequence. A high kick should draw the heel under the knee, open through the hip, then fold back on a different arc. Avoid a foot skating along the deck as the torso turns. Check the arm in silhouette against the sun on Lantern Quay and the knee against the koi on Neon Koi. Full and Light should retain every drawing at 60 ticks per second.


In the layered version, turn the wrist relative to the forearm and roll one shoulder up while the other drops. The forward knee leads the boot into the kick. Leave room above the forearm for the eyes and keep the upper streak in front of the face. The supporting ankle tracks the floor while walking and the rear heel pivots around the toe on a punch. At contact the striking extremity holds while the cloth and chin finish moving.

For the rendered version, the two lead-in clips and eight ways to plant the feet connect the guard to different points in the stride. The 31 actions include both heavy impacts. Preserve those landmarks when editing the follow-through in Blender.

## Distinct fighting styles in 0.13

On the first exchange, read the fighter’s weapon or weight shift, then its line of attack, then the hit or guard response. Use the existing hand-painted figures and 60 Hz timing. Give a long weapon a visible handle, guard and tip, with a dark edge against bright skies and a warm rim against night. A grip stays attached through windup and recovery. A sweep follows the floor. A vault leaves the deck. A trap shows its footprint before it can hit. Avoid giving every move a glowing round core.

Keep the existing camera, life bars and meter clear at 1280 × 960, with extra scenery at 1920 × 1080. Preserve weapon silhouettes, warning marks and contact frames in Light. Reserve afterimages and additional sparks for Full. Review Regent’s trident at close range and at its tip with the HUD visible before expanding the techniques.
