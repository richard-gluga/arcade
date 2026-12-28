# The Channel Cipher

An illustrated detective adventure by Open Slop Arcade. Follow the Fox through Paris, the Channel Tunnel, London and Oxford to rescue Professor Valmont and recover the Folio of Two Crowns.

## The Night Edition

A gold thread runs through a stolen book. To Nell, a young bookbinder, it looks like her mother’s work. To the Warden, it could cost him his fortune. Catch the Fox and decide who gets the last word.

Choose **Start the hunt** or **Start Fresh Journey** to play the twelve chapters. The café, telescope and market lead to a photograph. Secure it, then follow the gold lead to Montmartre for the first airship flight. The investigation weaves 42 new playable scenes around the original six seals, the evidence board and the vault. The story continues after the Oxford rooftop escape.

Every completed story scene saves automatically. Leave a scene with the back arrow and select the gold lead to retry it. **Board → Journal** records the completed chapters and their decisions. A fresh journey replaces the active case while keeping personal records. Existing journeys can still finish on their original routes.

### New controls

| Scene | What to do |
| --- | --- |
| Airship | Tap or drag to a height, use ↑ and ↓, or choose a lane with 1–3. Tap the balloon or press Enter to block just before impact. Mail circles back. In the final battle, return three bolts as well as collecting the proofs. |
| Stealth | Tap a floor tile to run there, swipe a step or move with the arrows. Collect every gold file. Press Enter to cloak while crossing a beam. The guard cannot take files you already have. |
| Partners | Leave one character on a switch and press Enter or tap the other character to swap. Cross the matching gate to latch it open. Collect the files and reach both exits. |
| Machines | Turn the tiles to connect every pipe and both edge sockets. Tap a tile or select with the arrows and press Enter to turn it. R reverses a turn. H marks a tile and suggests a rotation. |
| Duels | Duck under high swings with ↓, jump sweeps with ↑ and retreat from a thrust with ←. Wait for an opening and counter with Enter. In Relaxed mode, the Warden waits for each response. |
| Glass negatives | Move the magnifier with the arrows and press Enter to photograph evidence. On touch, drag to aim and lift your finger to capture. |
| Decisions | Tap a choice to preview its effect and tap again to commit. Alternatively, choose a side with ← or → and press Enter. Your decisions affect equipment, companions and the final newspaper. |

## Play

- **Catch the photo.** Start a new hunt at Café Étoile. Tap the flying photograph, then the table to vault it. Enter, Space or ↑ also work. Follow the Fox straight to the Eiffel telescope.
- **Follow the gold lead** to travel and start the next challenge. Tap to skip an arrival animation. Selecting a map pin also takes you there. The gold lead takes you through the market. You can skip it by going directly to the chapel.
- **Search the paintings** with a mouse or touch. Pan on narrow screens. There are four finds at each of the 27 stops. Notes keeps photographs, local stories, hints and optional trivia.
- **Rewind the Louvre theft.** After spotting the differences, drag the timeline or use ← and → to scrub. Space freezes or plays the scene and R runs it backwards. Switch angles with ↑ or ↓. When the guard’s story falls apart, press Enter or tap **Catch the lie**. Cut the chandelier rope and pull the painting to the right to open a passage.
- **Build your kit.** The market pursuit or first seal unlocks the UV torch. The first four seals unlock the camera, receiver, wheel and hook in turn. Return to earlier stops to collect hidden marks and discover shortcuts.
- **Build a case.** Snap the scarf, dust a print and collect a torn ticket and receipt. Watch for the gap in the patrol light. Drag red threads or tap a suspect and a destination. Match the hat and print, then match the platform and time. A false accusation sends the Fox after you.
- **Outsmart the Fox.** The signal shows the Fox’s position and next move countdown. Use Board to track, trap, divert or intercept the thief. Recover a stolen UV torch by catching the Fox or arming a trap. Visit the Paris or London safehouse to spend two diamonds on night vision, a disguise or a drone. Each clue and seal earns one diamond.
- **Get moving.** Cut through the market to tag red. Steer by dragging on the road or river. Grab three letters, jump over hazards or take mint ramps for a boost. Jump gaps and duck under stripes on the train. Watch for the mint outline. In the garden, collect two stars and hide on clovers before chasing the Fox. In Oxford, jump crumbling roofs and pull up at high ledges.
- **Use the scenery.** Tip a nearby fruit stall to slow the Fox and open a path. Aim for café chairs on the motorcycle for a shortcut. Tap the photograph or press ↑ to catch it before it hits the Seine. In Oxford, fire the hook when the ring lights up.
- **Chain stunts.** Time jumps, narrow escapes and pickups to build a multiplier up to ×5. A miss breaks the chain. Only the best stunt bonus for each course counts toward your score. Reduced motion in Settings or on your device keeps the camera steady and removes slow motion.
- **Read the instruments.** Follow the pointer around the glass to locate a signal. Tap a spine to move its clasp towards the chain or drag it directly. The abbey bells remember your correct notes. Replay plays the rest of the sequence. At the vault, match the rimmed seal to a socket by shape, using the pointer or keys 1–6.
- **Cross the garden.** Tap a path to follow the dots. Change course by tapping elsewhere or pressing a direction. The striped paths are in the Fox’s line of sight. Hide on a clover, collect the two stars and tag the red scarf.
- **Finish the case.** Choose an ambush or tail the Fox through Hampton Court. Recover six seals, redirect the vault beam and escape. Your surveillance and the ledger help determine the Warden’s fate.
- **Relaxed** in Settings freezes the rival and coach clocks, prevents theft and gives extra help with jumps and collisions. It can be enabled mid-case.
- **Explorer** in Settings restores the route planner, travel costs and energy. It can be switched on or off during a journey.

Use arrows or WASD for movement, Space or Enter to act and Tab to focus controls. M opens the map, C the evidence board and P the passport. H gives a hint. Escape pauses or closes a panel. In the telescope use + and − to focus. Numbers select tools, lanes, bells or vault sockets. The standard gamepad uses the D-pad or left stick, south to act, east to back out, shoulders to focus and Start to pause. In a scene, west opens the map and north follows the lead.

New saves include a case seed, evidence, upgrades, rival, mission, difficulty, chapter, scene, decisions and stunt points alongside the original passport and score fields. Intermediate coach and pursuit checkpoints last until the page is reloaded or the journey is reset. Explorer and audio preferences are device settings. All assets are local and play works under `connect-src 'none'`.

## Local checks

From the repository root, open [the game](http://127.0.0.1:8080/games/channel_cipher/) after starting the server.

```bash
node --test games/channel_cipher/tests/*.test.mjs
python3 -m http.server 8080 --bind 127.0.0.1
```

With the server running, the optional browser check uses a local Playwright installation. Set `CHROME_BIN` for a system browser or `ARCADE_URL` to change the server origin.

```bash
node games/channel_cipher/tests/adventure.browser.mjs
node games/channel_cipher/tests/night.browser.mjs
node games/channel_cipher/tests/polish.browser.mjs
```

## Adventure art direction

Open on the warm Paris skyline, draw the eye to the brass telescope, then let the player hunt the Fox’s red scarf through a working lens. Let shadows and tiny glints invite inspection. Keep the painting visible during play and save the longer stories for the journal. Navy enamel, machined gold edges, serif lettering and coloured glass carry into the instruments. Use a scarf and a brimmed hat for the Fox, a light coat for the detective and distinct silhouettes for obstacles and pickups.

At 1280 × 960 the HUD frames a central stage with instructions below the hands. At 1920 × 1080 the landscape opens sideways around the same controls. Portrait scenes pan while close-ups stay in frame. Reuse the paintings as scenery and draw the instruments, vehicles and figures locally with SVG, CSS and Canvas. Target 60 Hz at a single quality level. Preserve the evidence, road markings and bell cues with reduced motion. See [artwork](ARTWORK.md).

## Review of 1.1.0

Desktop Chrome with Canvas 2D and SVG, fixed quality, local working tree based on `1b24082`. Full runs at 1280 × 960 and 1920 × 1080 covered the opening, market, all six seal puzzles, Thames chase, vault, escape, victory and reloading a completed save. Separate checks covered the maze, optional gadgets, notes, route planner and a simulated standard controller.

Chrome touch emulation with reduced motion and network connections blocked covered the opening, chapel, Louvre and train at 390 × 800, and the train, bells and garden at 720 × 326. A portrait resize initially left the telescope at the edge. The camera now centres on the active find. These were gameplay and composition checks. Frame pacing and physical phone, controller and RG477V performance remain unmeasured.

## Pursuit art direction

Layer small street figures and rain on the illustrated backgrounds. Keep the Fox signal in the upper left and use red to flag danger. Light paper cards, ink portraits, red pins and string distinguish the evidence board from the brass instruments. Gold marks pickups, mint marks the current choice and a red searchlight marks exposed windows.

## Review of 1.2.0

Desktop Chrome at fixed quality with Canvas 2D and SVG. The 1280 × 960 ambush and 1920 × 1080 Relaxed tail runs covered the opening, each seal, both vehicle courses, the train roof, evidence and a wrong accusation, a safehouse purchase, vault escape, ending and reloading the completed journey. The tail route also covered the hedge maze. The red thread markers and patrol light were checked against the HUD. Touch emulation with reduced motion and network connections blocked covered the safehouse, photo and board at 390 × 800, with the linked board and branch choice at 720 × 326. The board now puts the two sets of clues side by side in short landscape views. These are desktop checks. Frame pacing, physical phones and the RG477V remain unmeasured.

## Cinematic art direction

In the first ten seconds, follow the red scarf through a broken café door, catch the white photograph and vault the red table. The brass stage HUD stays outside the action. Amber light from the café pendants picks out a gold coat, a mint scarf and a dark thief against the original Eiffel skyline. Animated limbs, trailing cloth, falling paper and bouncing fragments carry the motion. Keep prompts legible without camera movement. Preserve clear silhouettes at 1280 × 960 and extend the wings of the set on widescreen displays.

## Review of 1.3.0

Desktop Chrome, fixed Canvas 2D and SVG quality. Played the ambush at 1280 × 960 and the tail route at 1920 × 1080 through the vault and ending. Checked the café photo and vault, Louvre handoff, boarding, train clearance, hook swing and falling tiles with the HUD visible. At 390 × 800 and 720 × 326, Chrome touch emulation covered the café and Louvre controls with reduced motion and network connections blocked. These checks do not measure frame pacing or physical phone or RG477V performance.

## The Night Edition · visual brief

Start the first flight with a golden courier balloon silhouetted against Montmartre. Let the player find the wax seal on the flying letter, then see a striped search balloon close in. The detective’s mint ribbon trails to the left. The Warden’s black pennants, brass cage and red shutters come from the right. Use the café’s warm rim light and the rooftop chase’s spacing. Keep instructions out of the chase lane.

At 1280 × 960 a narrow dialogue strip sits below the stage header. A full-sized playfield separates it from the action buttons. Frame an 800 × 460 flight path with a 110-unit airship, 45-unit packets and a clear left quarter for dodging. Extra width reveals the city and approaching threats. Portrait play spreads the flight levels vertically. Use the existing location paintings, articulated cast and new Canvas machinery, with repeated silhouettes for distant roofs and moving lights. Target 60 Hz at fixed quality. Reduce particles before sacrificing silhouettes, the direction of a strike or a live contact. Check ordinary flight and an impact with the controls visible before carrying this treatment to the other scenes.

## Review of 2.0.0

Local build based on `6c3a627`, desktop Chrome with the fixed Canvas 2D and SVG renderer. Checked the Montmartre flight and mail pickup, searchlights, floodgates, a glass negative, the Warden’s attacks and the final press with the HUD at 1280 × 960 and 1920 × 1080. Automated ambush and tail runs covered the choices, vault, ending and reloading the completed case. They advanced the new scenes with a controlled frame clock. These runs check progression and give no estimate of a first playthrough’s length.

Chrome touch emulation at 390 × 800 and 720 × 326 with reduced motion covered flight, pausing, capturing the four details of a glass negative across a resize, switching partners, the duel and an opera decision that persisted across reload. A simulated standard controller covered launch, pause recovery, partner switching and committing a choice. Frame pacing, physical phone and controller testing and RG477V measurements remain pending.

## Finishing the instruments

Use the Bodleian shelf as the reference for legibility. From the first frame, read the leather spines, the broken chain and the two fixed arrowheads. Light the raised ribs from above left, with worn gilt tooling on the dark sides and a clear turquoise catch when a link meets the line. Reserve bright outlines for the current move. Use the same six drawn emblems across the chapel, bells, field kit and vault, with shapes that remain distinct without colour. Keep the controls outside the instrument and provide a visible response to mistakes and cancellations.

At 1280 × 960 the stage header and controls frame the central board. At 1920 × 1080 extend the location painting at each side. On phones keep targets and text readable without zoom. Use local SVG for engraved surfaces and Canvas for figures and moving scenery. Keep the 60 Hz target and fixed quality. Check the shelf, selected spine and open passage in play before applying the treatment to the other boards.

## Instrument and scene review

Reviewed the playable shelf with its HUD at 1280 × 960 and 720 × 326 before extending the brasswork to the other instruments. Desktop Chrome used the single Canvas 2D and SVG setting, with sRGB captures. The review covered the café, market, telescope, plaque, field tools, paintings, reconstruction, evidence, train, garden, bells, glass, wheel, vault, road, river and roofs. Story checks included the flight lanes, searchlight warnings, partner gates, pipe joints, negatives, duel and newspaper ending.

Two automated campaign runs reached the ending and reloaded the solved case. The 1280 × 960 run took the ambush route. The 1920 × 1080 run used Relaxed mode and tailed the Fox. The harness advanced the story clock during these checks. Chrome touch emulation at 390 × 800 and 720 × 326 covered replay, maze navigation, interrupted drags, shelf and vault feedback, reduced motion, rotation and pause. The browser checks include keyboard and simulated standard gamepad input. These checks establish progression and layout. Physical phone, controller and RG477V performance and sustained frame pacing remain unmeasured.
