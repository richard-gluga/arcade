# Tidy Up with Pip

A short, untimed game for children around three and four. Help Pip the wombat find a home for each thing on the rug. Play side by side, name something you just put away and then look for one thing in your own room that needs a home.

## Visual brief

- **First ten seconds.** Start with three chunky blocks on the rug. Tap to stack them, topple the tower and see Pip show the way to the box. Keep one clear action in view at each step. Look at Word Pond for spacing between choices and Number Nest for the scale of a small friend next to the action.
- **Identity.** Illustrate Pip with peach fur, a big dark nose and a teal neckerchief. Rounded toy shapes, honey wood, cream highlights from the upper left and a stitched rug should feel like a picture book. Use Fredoka in a single speech bubble. Keep the floor free of decoration that could be mistaken for toys. Echo these materials in a cutaway house with seven illustrated rooms, gold completion badges and permanent decorations. Keep the corner home, song, sound and pause buttons separate from the play area.
- **Layout.** Fixed front view. At 1280 × 960, reserve the top 150 px for the bubble and four corner buttons, keep two homes about 400 px across at the back with Pip between, and give the lower 40% to three to five objects around 190–270 px wide. At 1920 × 1080 extend the wall and floor and spread out the furniture. Portrait brings Pip above the homes and uses two rows of objects. Keep the path from object to home clear.
- **Art and movement.** Draw the room once per resize, paint each movable object separately, and reuse the same drawing at its destination. Give Pip a happy pose and a dance on the newly cleared rug. Keep the shapes, lift of the chosen piece and path to its home readable with sound off. Avoid a score overlay.
- **Quality.** Aim for 60 FPS at one fixed Canvas 2D detail level. Cache still scenery and move only the small objects. Reduce decorative motion first. Review a loose toy, the hint, a busy landing and the dance with the corner controls visible, including reduced motion.

## How to play

Tap the blocks in any order to make a tower. Tap the tower to knock it down. Pip puts away an extra block to show how it works. Tap something and then its home, or drag it there. Pip will happily wait. Tap Pip for help. Try a different place after a mix-up. The object stays selected and the trail shows where to go.

| Room | Play together | Tidy together |
| --- | --- | --- |
| Playroom | Stack a tower or play with a toy | Put blocks away, then help Pip spot the book that belongs on the shelf |
| Laundry | Dress Pip or spin the washing | Pair the shoes on the rack, put clothes in the basket or match socks by pattern |
| Art room | Draw with brushes and crayons | Put each tool back and see the picture on the wall |
| Kitchen | Pick three apples or set a picnic | Fill the bowl, stack plates and group cups |
| Bathroom | Pop bubbles and find the duck for the bath | Hang towels by colour and by heart or star |
| Garden | Blow the leaves | Gather leaves in the basket and tools in the bucket |
| Bedroom | Pull up a blanket | Put little bears in the little bed and big bears in the big bed |

The house opens all seven rooms from the start. A room continues an unfinished activity or opens the least played one. The arrow after a dance suggests the next new activity. When every room is finished, it returns to the house. Visit again to try another order. Stars mark completed activities and new plants, pictures and animals decorate the rooms.

Pip counts aloud and each placement plays a note. Short rounds start with a single type of object. Later rounds introduce more choices, up to five objects. After independent placements the path waits briefly so the child can decide. An incorrect guess or a tap on Pip shows the hint immediately. Repeated requests for help make longer activities one object shorter the next time one starts. There are no scores, penalties, timers or locked rooms.

**At home.** Choose My turn after a dance to try one job away from the screen. A grown-up can repeat the request by tapping Pip. The game waits for I did it! or Next. The music note plays an original 24-second instrumental on a loop. In My turn, follow Pip, the pictures and the words to sing along together. The speaker mutes voice, effects and music. A mission is always optional.

- **Keyboard.** Use the arrows or WASD to move, Space or Enter to choose. The next suggested action gets focus for one-button play. M toggles sound. P or Escape pauses and resumes. Tab and Shift+Tab also move between buttons.
- **Standard browser gamepad.** Use the D-pad or left stick to move and any face button to choose. Start pauses. Select toggles sound.
- **Accessibility.** Picture clues, labelled buttons and a live prompt support quiet play. The system reduced motion setting removes bouncing, flight and sparkles. All activities work with taps.
- **Progress.** The game saves room progress, up to 48 strokes of the current picture, decorations, completed jobs, help level and mute preference locally under `arcade.tidy_with_pip.progress`. It reads earlier three-activity saves and works in memory when storage is unavailable. It needs no account, camera or microphone and sends no play data.

## Run and check

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1` and open [the game](http://127.0.0.1:8000/games/tidy_with_pip/).

```sh
for file in games/tidy_with_pip/*.js games/tidy_with_pip/*.mjs; do node --check "$file"; done
node --test games/tidy_with_pip/tests/*.test.mjs
python3 ./build/validate_repo.py tidy_with_pip
```

## Artwork and sound

Open Slop Arcade created the illustrations in Canvas 2D with Codex. Pip is an original drawing of the arcade’s wombat. The icon uses the same drawing. The cover shows the playroom with the corner controls hidden. The screenshots show play with the controls visible. The garden uses a picket fence, trees and bright grass. The indoor rooms share warm floorboards and a stitched rug, with a moonlit bedroom, tiled washroom, kitchen shelf and hanging laundry.

The bundled Fredoka variable font is distributed under the [SIL Open Font License](assets/fredoka-OFL.txt). OpenAI Sound generated Pip’s lines, a grown-up guide and the instrumental. The direction was a friendly playmate counting at a child’s pace, a clear warm guide, and a bouncy mallet tune in a steady four-beat rhythm. The spoken lines and individual notes from the tune were cut, levelled and encoded as local MP3 clips. Web Audio supplies a short rising pop. The sing-along words are original.

## Desktop review · 2.0.0 · 2026-12-30

Reviewed in Linux headless Chromium 153 at one fixed Canvas 2D detail level. Checked the opening tower and HUD at 1280 × 960 before extending the other rooms. Played all ten activities, including the demo, wrong book, hint, landing, dance, reward, house and optional mission. Checked a wide garden and pause screen at 1920 × 1080. Phone previews included 390 × 800, 320 × 524 and 720 × 326. Checked reduced motion, denied storage, tap and drag, keyboard, simulated gamepad and hiding the tab.

A scripted 1280 × 960 run with sound muted covered all ten activities, 36 placements and transitions. Initial runs averaged 36.3 and 55.3 FPS. After replacing live blur filters with painted highlights and reusing the room during cleanup, 2,682 animation frame intervals over 45.41 seconds averaged 59.1 FPS. Median 16.7 ms, p99 33.3 ms, worst 83.3 ms. 31 intervals exceeded 16.9 ms, at most two consecutively. The browser reported SwiftShader for its diagnostic WebGL context. The game uses Canvas 2D. These are desktop callback timings. Sustained 60 FPS, physical phone or RG477V performance, physical gamepad input and playtesting with children remain unverified.
