# Little Sound Garden

Listen & learn — Listen to a sound. Can you find its picture?

Listen to a sound. Can you find its picture?

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.little_sound_garden.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/little_sound_garden/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/little_sound_garden
```

---

# Little Sound Garden

A gentle I-spy game for little listeners. After the initial Play tap, default play needs only picture choices and drum taps, with no reading or menu decisions between rounds or adventures. Listen, choose a picture and grow flowers. The full game covers **26 letters and 104 original pictures**, with short vowels and hard c/g. Letter rounds usually ask for a beginning sound. **qu** appears together for q; **x** explicitly asks for the ending /ks/ in fox, box, ox or six. It is a listening game, not a complete reading curriculum.

Each letter has four illustrated words. Single-letter practice shuffles all four before starting another set, even across adventure celebrations. Mixed practice favours unused words for each letter. Letter rounds leave out the previous board. Themed rounds do this whenever the clue has enough suitable pictures. This rotation stays in memory for the current garden. Loading a save keeps the exact board and starts a fresh rotation.

## Play together

**A little of everything** rotates through letter sounds and six activities. A grown-up can choose one activity instead. A specific letter, the 12 first sounds or adaptive practice takes priority and keeps the game focused on phonics.

- Listen to a real animal call, then pick its picture. Seven CC0 recordings play locally. [Recording credits and excerpts](assets/calls/credits.json) are also linked in settings.
- Tap a requested snack or drag it to the animal for a picnic.
- Explore the farm, sea, safari, space, beach and home. Each has its own scenery, melody and set of pictures.
- Find a picture that rhymes with the clue. The two words play back in a musical phrase.
- Choose a picture and listen to Pip break its name into syllables. Tap once per syllable, at any pace. Only the final beat earns the match. The save includes the exact beat.
- Find a picture by colour, action or use. Later clues combine properties such as yellow and fruit.

Every discovery grows a garden. During celebrations tap flowers, fish, a butterfly and visiting animals to hear their names and sounds. Visitors come from the saved match total. Tapping them restarts the short wait for the next adventure without awarding points. If sound is unavailable, picture prompts help players continue. Activity rounds share the existing two/four-picture analytics modes. One picture starts one run and one completed activity ends it. Neither individual beats nor visitors trigger runs or scores. Only letter practice changes private phonics review.

The lowercase letter and capital sit between **four picture cards by default: up, right, down and left**. Every picture has a large, bold, whole-word label (at least 20px on small screens, larger on desktop). Use arrow keys, tap a picture, or swipe/drag in a cardinal direction. Each letter clue plays the recorded letter sound **three times**, with short quiet gaps. After **six quiet foreground seconds** without an answer, the I-spy phrase and sounds repeat gently. Tap the letter to repeat immediately. Pauses, menus, account changes, mute and background tabs cancel pending repetitions; reminders never run during a result, Pip turn or adventure scene. Incorrect pictures fade without penalties; when only the matching picture remains, it is outlined and named. Correct pictures come alive: dogs wag, fans turn, fish swim and the other illustrations hop, flutter, roll, sway or pop. The recorded sound plays before the word and praise. Correct choices grow flowers and advance after a short foreground-only pause. Held keys, duplicate answers and restored results cannot award extra flowers. No lives, countdowns, speed bonuses or child-facing rankings.

Grown-ups can choose all letters, 12 first sounds or one letter to practise; adaptive or fixed two/four pictures; automatic or manual advancement; optional Say it with Pip and off-screen invitations; master mute; and separate voice, music and effects levels. Preferences stay on the device through progress resets. Native fullscreen is optional. The interface fills desktop and phone viewports without document scrolling; long menus scroll internally. All audio stops on blur, hidden tabs, shared account/social overlays and Privacy. Game menus duck music. A Play gesture starts audio. Missing speech or optional platform services leave play usable.

Three short adventures rotate automatically: grow a sunflower in three discoveries, welcome a butterfly in four, and prepare Rabbit’s picnic in five. Every correct match counts, including helped matches. A progress illustration and flowers show the adventure growing. With **Keep playing automatically** enabled (the default), the completed scene speaks a short celebration, waits three foreground seconds and starts the next adventure. It has no menu buttons, and directional taps/swipes/keys cannot enter rest or off-screen play. Narration and optional Pip turns finish before advancement. Pauses, menus, account/Privacy overlays and hidden/unfocused pages suspend the transition; resuming gives the celebration a fresh pause. With automatic play off, grown-ups retain manual next-picture/adventure choices and optional off-screen/rest scenes. Intentional pauses never resume themselves. Scene transitions award no matches. A saved finished scene continues after Play; old off-screen/rest saves start the next adventure after Play when automatic play is selected, preserving earned matches and learning history. Music fades away during manual off-screen play and rest.

Fresh preferences use **Four pictures**. The previous adaptive default switches to four once on this update; existing fixed two/four-picture choices remain. Grown-ups can still choose **Grow with me**, and that new explicit choice stays saved. Resuming an unfinished two-picture round with Four pictures fills the empty up/down spots with non-matching pictures, preserving the existing left/right pictures, target, misses, flowers and adventure history. Completed rounds remain unchanged.

Optional **Grow with me** begins with two pictures and six sounds. Three consecutive first-try matches invite four choices; a missed picture resets that streak and brings two back next round. Each sound keeps bounded private practice/review values (0–3). After each available sound has a first-try match, two more sounds join the pool. Review is spaced between other sounds; known/fresh sounds remain mixed in. Explicit single-letter practice overrides the sound pool, and fixed two/four choices remain available. Fixed-choice preferences are respected. This is a practice heuristic, not a reading assessment.

**Say it with Pip** is optional and off initially. The flower character models the recorded sound and word, then leaves an ungraded 3.5-second foreground pause. In automatic play the turn finishes by itself; manual play also offers Keep going to skip directly to the next picture or adventure ending. There is no microphone, recognition, speech recording, score bonus or need to speak. Pausing cancels pending narration; resuming replays the completed discovery without awards and gives a fresh turn. Reduced-motion settings keep the same visual feedback without animated movement.

**I spy around us** is an optional grown-up activity offered after adventures only with automatic play off. The saved off-screen scene asks a child and grown-up to find, name or imagine something with the last sound. qu stays together and x still asks for an ending sound. Nothing is timed or checked. Arrow keys and swipes also work in these scenes: right starts another adventure, down rests, up repeats the invitation and left opens off-screen play when offered. Returning or finishing is deliberate; the scene remains inactive for scores and foreground analytics.

Speech uses the Web Speech API with `en-GB`, preferring an installed British English voice. Another installed English voice can be selected. **Isolated sounds always use bundled recordings (Phonicademy, plus Denelson83 for short o /ɒ/)**, never letter-name text-to-speech. c/k share one recording; q uses qu. Phonicademy identifies the sounds by phoneme but does not identify the speaker's regional accent. Its American short-o clip is replaced by Denelson83’s /ɒ/ from Wikimedia Commons, converted to WAV and level adjusted under CC BY-SA 3.0; the adapted file retains that licence and visible credit. Credit is visible in settings; licence and provenance are in `assets/sounds/LICENSE.txt` and `attribution.json`. SVG illustrations and the quiet procedural music-box arrangement are original. DM Sans retains its OFL licence.

Authored source is in `dist/`; retain it. Build mirrors `functions/src/contracts/little-sound-garden.js`. That canonical catalogue distinguishes written letters from spoken onsets/endings. The x words fox, box, ox and six also match the beginning sounds f, b, o and s respectively. New rounds exclude these as wrong answers, and keep c/k and qu/k from competing. The validator requires exactly one matching sound, bounded choices and valid hints.

Private snapshots retain exact picture positions, hints, target, completion and flower count. Optional activity details use a bounded lesson identifier, validated picture pools and a beat count only in syllable rounds. The larger vocabulary keeps the version 3 save format, including bounded private learning history and the adventure kind, discoveries and scene. Versions 1 and 2 remain valid with their historical catalogue rules. Upgrade preserves the exact round/count, starts an empty adventure and practice history, and grants no rewards. Older clients cannot replace version 3. Merging retains one coherent chosen round/adventure/history while preserving the greater match count. The outer slot schema remains 1. Account identity changes clear the prior state before restoration, and unsupported guest saves are preserved. Empty menu visits do not stage default progress.


Shared Analytics **0.80.0** uses only existing `two`/`four` lifecycle modes and active foreground play. New rounds start once; correct results end them. New words, picture rotation, practice selection, adaptive changes, restoration, replay, automatic reminders, repeated phonemes, filling empty picture positions, larger word labels, misses, animations, Pip turns, adventure scenes and off-screen invitations add no new events. Existing round lifecycle events already measure play; no new event or SDK release is useful for these reading/listening aids or automatic adventure transitions. A newly generated round after a celebration emits one real start; the celebration, its timer and restored scenes emit none. Only actual picture answers award matches; passive scene transitions do not. Automatic mode reports only the actual two/four choice count; inactive scenes and speaking turns are excluded from foreground play. No letters, words, errors, answers, voice choices, audio, identities or learning state enter Analytics. Saved opt-outs, default-on production collection and demo suppression are unchanged.

Run from the root:

```sh
npm --prefix kids-games/little-sound-garden test
npm --prefix kids-games/little-sound-garden run check
SOUND_GARDEN_TEST_URL=http://localhost:4174 npm --prefix kids-games/little-sound-garden run test:browser
SOUND_GARDEN_TEST_URL=http://localhost:4174 npm --prefix kids-games/little-sound-garden run test:alphabet
SOUND_GARDEN_TEST_URL=http://localhost:4174 npm --prefix kids-games/little-sound-garden run test:reading
SOUND_GARDEN_TEST_URL=http://localhost:4174 npm --prefix kids-games/little-sound-garden run test:activities
SOUND_GARDEN_TEST_URL=http://localhost:4174 npm --prefix kids-games/little-sound-garden run test:continuous
SOUND_GARDEN_TEST_URL=http://localhost:4174 npm --prefix kids-games/little-sound-garden run test:adventures
SOUND_GARDEN_TEST_URL=http://localhost:4174 npm --prefix kids-games/little-sound-garden run test:cloud
```


Validation covers 10,000 generated rounds, 5,200 targeted rounds and 4,000 adaptive rounds; every letter's picture/audio coverage; v1/v2 migration and downgrade rejection; bounded private history and adventure state; one-time settlement; coherent merging; and swipes. Chromium checks desktop 1440×900, portrait 390×844, narrow 320×568 and landscape 844×390; keyboard/touch/swipe, hints, exact resume, auto-next, settings, overlays, focus/mute, optional-service failure and denied Analytics. The continuous-play suite completes all three adventures using picture taps alone, checks old terminal saves, narration/Pip timing, exact lifecycle counts, pause/background behavior and deliberate manual controls. The adventure suite plays all three themes in manual mode, pause/skip/reload flows, phone/landscape scenes, legacy upgrades, motion preferences and no-microphone turns. The alphabet suite plays all 104 words through the real interface. It checks each label, picture, spoken word and match count, including qu and ending-x prompts. It saves a contact sheet for visual review. Demo cloud checks cover another-device hint, private review, off-screen and rest restoration, automatic continuation from a saved rest scene without extra awards, automatic scores with Analytics declined, offline retry/reload, identity isolation and reset-retained bests.

Audio verification decodes seven animal calls and all 25 unique letter recordings, checks non-silent unclipped output, and samples actual Web Audio playback. Original music/effects are also rendered and checked. Headless Chrome exposes no installed speech voices: sentence order and British voice selection use a deterministic test voice, with the real unavailable-voice path checked separately. These checks do not establish a perceptual pronunciation/accent review; actual sentence voices depend on the player's browser/OS.


Activity checks on 22 December 2026 exercised real Web Audio playback, a snack dragged onto its animal on a narrow screen, restoring a partly tapped word in landscape, the rhyming phrase, six environments, compound clues and the continuous loop. The browser tests use a simulated speech voice for sequencing.

Vocabulary checks on 22 December 2026 covered all 104 answers and their spoken labels. The 320px two-picture layout fits mushroom and underpants together. With automatic play enabled, picture taps alone completed the three adventures and began another on desktop, narrow portrait and landscape screens. Each run produced 12 matches and 13 starts without consecutive boards sharing a picture.

Release validation on 5 November 2026 also passed all 313 platform unit tests, 89 shared account backend tests and 49 shared browser scenarios in one complete account-suite run. The 52-picture contact sheet and desktop/phone views were inspected. The short-o correction uses an explicitly identified /ɒ/ recording; provenance and the required share-alike credit are retained.
