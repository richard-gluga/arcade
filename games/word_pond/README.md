# Word Pond

Read & speak — Say a little word. Grow a pond garden!

Say a little word. Grow a pond garden!

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.word_pond.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/word_pond/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/word_pond
```

---

# Word Pond

Tap **Play** and allow the microphone if prompted. **Say the big word when the microphone turns green.** A short chime marks a new speaking turn. A correct answer earns a star, reveals the picture and plays a short cheer. The next word arrives automatically. The speaker on the card pronounces the word on request. Use the top-right pause button or Escape for settings.

The green microphone pulses while listening. The bars turn yellow and the card says “I hear you!” when the browser detects speech. Dots mean the game is getting ready or checking an answer. A blue speaker means the game is giving a hint or a prompt. After a miss the green microphone returns between two pictures. The child can try saying the word again or tap the matching picture.

The first deck begins with cat, sun and dog. The rest of the 24 three- and four-letter words are shuffled. The last word of one deck cannot be the first of the next. An unfinished save resumes on Play. A word already rewarded advances once without granting another star. A quiet turn offers a reminder, then pictures, and moves on without a star after 25 seconds of active waiting.

## My garden

Each right answer grows one smiling flower on a lily pad. After four flowers the present wiggles and a voice encourages the child to grow one more. The fifth flower brings a pond friend with a chime and a spoken introduction. The new friend perches on the reading card while the next five flowers grow. All of this happens automatically.

Tap the star counter to pause and open the picture book. It shows the four kinds of flowers, 12 kinds of friends and how many of each the child has collected. The first butterfly arrives at five stars and the otter completes the set at 60. The cycle continues with a second butterfly at 65. Repeat visitors get a gold frame and a higher count. Close the book to return to the same word.

The garden is calculated from saved stars, including stars earned before the garden was added. Correct speech and correct picture choices count equally. Skips, retries, opening the book and reloading give no extra rewards. The book pauses the microphone, sound, timers and active play time. Garden celebrations are part of the existing word completion and produce no extra score submissions or analytics events. Resetting progress clears the collection along with the stars.

## For grown-ups

Speech play uses the browser's [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition). Use HTTPS or localhost. The game prefers an installed [on-device English language pack](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition/processLocally) when the browser reports one available. It never installs a pack. Otherwise the browser may send audio to its speech service. On supported local models, the game supplies a [word hint](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition/phrases) and retries without it if the model rejects hints. The indicator waits for [audio capture](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition/audiostart_event) where supported and uses the recognition start event on older engines. The microphone stops before narration and during pause, shared overlays, hidden pages and focus loss.

The game requests six alternative transcriptions. Interim results can light up the bars. Only a final answer can earn a star. Each word has its own set of accepted sounds, including “fwog” for frog and “twee” for tree. Short lead-ins, restarts and stretched sounds can count. A partial sound, a different card's word or a matching substring in a conversation does not qualify. The game discards the text immediately.

Recognition varies with browser, accent, background noise and a child's pronunciation. Turn off **Use microphone** in Settings to play by tapping a picture or pressing the left or right arrow. Picture choices also appear after one miss, when speech support or permission is missing, or when recognition stalls. A correct picture choice earns the same single star. Audio controls include mute and separate sliders for music, effects and speech.

The shared saves client stores the deck order, position, settled flag and star count. Device preferences use word-pond:preferences:v1. The optional standalone guest fallback uses word-pond:guest:v1. Verified arcade accounts with a permanent name get automatic best-star checkpoints, including on each correct word. Reset clears progress and retains account bests. Shared analytics uses the reading mode for genuine starts, completions, skips and foreground play time. It respects saved opt-outs. No audio, transcript, word, microphone permissions or performance details enter analytics.

## Local checks


```sh
npm run build
npm test
npm run check
npm run test:browser
npm run test:cloud
```

Browser checks use real controls, audio playback and the shared demo clients, with a simulated recognizer for repeatable answers. A single Play starts 65 automatic turns at 1366×768 and a full 24-word deck at both 320×568 and 844×390. The tests check flower counts, every friend, the first repeat visitor, pausing in the book, reloading during a celebration and one start and completion per played word. They also cover rejected and delayed results, hints, microphone denial, a stalled service, absent audio, mute and volume retention, opt-out, menus and focus loss. The demo cloud check exercises a second device, offline retry, earning a butterfly through pictures, account isolation, reset and retained scores. Root contract checks are in tests/unit/word-pond.test.mjs.

The audio mix was captured in Chrome and checked for music, the rising chime and spoken praise. The butterfly celebration peaked at 0.75. Microphone checks cover delayed capture, the ready chime, speech detection, interim and late results, local hints, unsupported hints, reduced motion and picture help on all three layouts. A separate Chrome check with a synthetic microphone reached the live listening state. These checks do not measure recognition accuracy with a child.

## Artwork and sound

The original music and effects use Web Audio. The local MP3 prompts and pronunciations were synthesised with the [Piper Alba medium voice](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_GB/alba/medium/MODEL_CARD), then trimmed, levelled and encoded for this game. The source training corpus is the [Alba speech corpus](https://doi.org/10.7488/ds/2506) by Cassia Valentini-Botinhao and Junichi Yamagishi, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Fredoka is bundled with its SIL Open Font License.

The four illustrations in dist/assets were created with the built-in image generation tool and encoded as WebP. The prompts follow.

### pond.webp

Create a full bleed, very wide 16:9, high quality 2D children's video game BACKGROUND only. Sunny dreamy blue pond at the edge of a spring forest, looking across the water from the pond surface. Wide serene composition with big clear negative space in center including bottom center. Bright cyan-blue sky with creamy white plump fluffy clouds to left and right, soft rays of morning sunlight from upper left. The tiny distant pale aqua rolling hills and tree line are at 47 percent height, slightly higher on sides. Rounded tiered fresh green bushes and cute little trees catching sunlight on either bank. The entire lower half of the image is clear, inviting, brilliant turquoise-aqua blue pond water, light blue reflections with scattered flat horizontal and arc ripple marks and occasional four point star glints. In both bottom corners, frame the scene with chunky charming close-up folded grass and leaves, little yellow and white daisies, reeds, brown cattails flanking the edges, and a few richly pink lotus flowers and lily pads floating on water, with an open space of still blue water between them in the middle. Adorable storybook mobile game illustration, smooth rich graphical curves with delicate painterly grain and soft rounded volume, high craftsmanship, luminous light, saturated aqua blue and fresh lime green, clean, joyful. Soft gradients, simple shapes, uncluttered, no strong outlines. Absolutely NO animals, no characters, no boats, no people, no buildings, no text, NO interface, no symbols, no logo, no border.

### friends.webp

Make an original premium polished children's mobile game character asset sheet on a fully transparent background, very wide 2:1 canvas. Exactly TWO separate isolated large cute animal sprites side by side, centered respectively at 25% and 75% horizontally with transparent space between and all around, no overlap, same height and similar size. LEFT half: a delightful super cute plump golden lemon yellow baby DUCKLING swimming, facing three quarters towards the RIGHT with one raised little wing waving hi, little curl of feathers, tangerine open beak, rosy cheeks, very happy and eager, big adorable glossy dark brown eyes with white highlights, no feet visible, a tiny aqua splash on the bottom and a simple thin pale cyan elliptical ripple around the base. RIGHT half: a charming chubby smiling apple-green baby FROG sitting on a small oval green lily pad looking three quarters towards the LEFT, cute toes, huge glossy dark eyes and rosy cheeks with tiny freckles, cream belly, open smile and a small single white daisy tucked behind its eye. Thin light cyan water ripples beneath the lily pad. Full character view, both looking towards us and slightly towards each other, no cropping. Style: appealing high quality storybook video game illustration, softly rounded tapered shapes, bright summery colors, smooth rich graphical curves, soft warm airbrushed shading, subtle grain and golden rim light from top left. Expressive kawaii, high readability and bold silhouettes. No dark outlines, no text, no border, no other props or background.

### pictures.webp

An asset atlas of EXACTLY 24 individual charming illustrated vocabulary icons for a children's reading game. Landscape 3:2 ratio, TRANSPARENT background, a perfect regular grid of six columns across and four rows down (6x4). Every imaginary grid cell is a square. One large clearly recognizable isolated object centered in each cell, each object fully visible and occupying about 72% of its cell, generous even blank padding on all sides. NO overlapping, NO grid lines or outlines around cells, NO tiles, absolutely no text or numbers or letters. High quality simple rounded chunky children's sticker illustration style, smooth dimensional shading, expressive, bright warm saturated colors, consistent style. Each icon is distinct, no extras. These are the EXACT icons, in reading order:
Row 1, left to right: orange cat face, smiling yellow sun with rays, brown dog face, red baseball cap, pink pig face, red toy bus.
Row 2, left to right: yellow rubber duck, blue fish, little green frog, white cup of milk with handle, red apple-like round purple plum, fluffy white sheep-like baby lamb.
Row 3, left to right: red car, friendly striped bee, red bed with pillow, sitting grey hen, red mug with handle, red fox face.
Row 4, left to right: yellow crescent moon, orange crab, green tree, yellow five point star, little purple sailboat, golden bell. 
Maintain the perfect 6 by 4 contact sheet layout on a transparent canvas. Uniform scales and whitespace. No scenes, no cropping.


### garden.webp

A polished sprite asset sheet for an original early learning garden game. A perfect FOUR BY FOUR grid of exactly 16 cute isolated icons on a fully TRANSPARENT background, square canvas. Each icon centered in its own equal square grid cell with about 12 percent empty margin around it on all sides. Never touching, never overlapping. Consistent sizes and evenly spaced grid so the sprites can be used separately. Do not draw grid lines, frames, ground, backgrounds, labels, letters, or text. Full uncropped bodies, centred vertically and horizontally. High quality storybook mobile game illustration, expressive adorable kawaii charm, plump smooth rounded forms, sweet tiny smiling mouths, shiny dark eyes, pink cheeks, luminous bright colours, soft dimensional airbrushed shading, subtle rim light. No black outlines. Each is clearly distinct and cute even at very small size. Follow this exact order:
TOP ROW from left to right: (1) cheerful pink lotus with a smiling yellow face in its center, no stem, (2) white daisy with golden smiling face and two little green leaves, (3) lovely purple violet flower with a smiling face, (4) golden sunflower with a smiling light brown face. Flowers are round flower heads ONLY.
SECOND ROW: (1) happy blue butterfly with open turquoise and sapphire patterned wings, (2) cute plump golden honeybee with small blue wings, (3) cute green snail with a big coral pink spiral shell, (4) adorable round red ladybug with black spots.
THIRD ROW: (1) cute baby brown turtle with green shell, (2) fluffy round blue baby bird, (3) little green caterpillar, (4) tiny white bunny with upraised pink ears.
BOTTOM ROW: (1) baby red squirrel with a fluffy curled tail, (2) happy round purple dragonfly with four teal wings, (3) cute baby hedgehog, (4) round smiling fuzzy baby otter with paws together.
Characters look happy, facing mostly towards the viewer. No props, no shadows on the ground, separated with transparent gaps between rows and columns, stickers with NO sticker outlines.
