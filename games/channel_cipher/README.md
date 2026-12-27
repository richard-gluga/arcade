# The Channel Cipher

An illustrated detective adventure by Open Slop Arcade. Follow the Fox through Paris, the Channel Tunnel, London and Oxford to rescue Professor Valmont and recover the Folio of Two Crowns.

## Play

- **Follow the gold lead** to aim the Eiffel telescope, travel, or play the next puzzle. Selecting a map pin also takes you there. The gold lead takes you through the market. You can skip it by going directly to the chapel.
- **Search the paintings** with a mouse or touch. Pan on narrow screens. There are four finds at each of the 27 stops. Notes keeps photographs, local stories, hints and optional trivia.
- **Build your kit.** The market pursuit or first seal unlocks the UV torch. The first four seals unlock the camera, receiver, wheel and hook in turn. Return to earlier stops to collect hidden marks and discover shortcuts.
- **Build a case.** Snap the scarf, dust a print and collect a torn ticket and receipt. Watch for the gap in the patrol light. Drag red threads or tap a suspect and a destination. Match the hat and print, then match the platform and time. A false accusation sends the Fox after you.
- **Outsmart the Fox.** The signal shows the Fox’s position and next move countdown. Use Board to track, trap, divert or intercept the thief. Recover a stolen UV torch by catching the Fox or arming a trap. Visit the Paris or London safehouse to spend two diamonds on night vision, a disguise or a drone. Each clue and seal earns one diamond.
- **Get moving.** Cut through the market to tag red. Steer by dragging on the road or river. Grab three letters, jump over hazards or take mint ramps for a boost. Jump gaps and duck under stripes on the train. Watch for the mint outline. In the garden, collect two stars and hide on clovers before chasing the Fox. In Oxford, jump crumbling roofs and pull up at high ledges.
- **Finish the case.** Choose an ambush or tail the Fox through Hampton Court. Recover six seals, redirect the vault beam and escape. The branch, your surveillance and the ledger determine the ending.
- **Relaxed** in Settings freezes the rival and coach clocks, prevents theft and gives extra help with jumps and collisions. It can be enabled mid-case.
- **Explorer** in Settings restores the route planner, travel costs and energy. It can be switched on or off during a journey.

Use arrows or WASD for movement, Space or Enter to act and Tab to focus controls. M opens the map, C the evidence board and P the passport. H gives a hint. Escape pauses or closes a panel. In the telescope use + and − to focus. Numbers select tools, lanes, bells or vault sockets. The standard gamepad uses the D-pad or left stick, south to act, east to back out, shoulders to focus and Start to pause. In a scene, west opens the map and north follows the lead.

Existing version-one passports retain their original path to the vault. Start a fresh journey for the new investigation. New saves include a case seed, evidence, upgrades, rival, mission and difficulty alongside the original passport and score fields. Intermediate coach and pursuit checkpoints last until the page is reloaded or the journey is reset. Explorer and audio preferences are device settings. All assets are local and play works under `connect-src 'none'`.

## Local checks

From the repository root, open [the game](http://127.0.0.1:8080/games/channel_cipher/) after starting the server.

```bash
node --test games/channel_cipher/tests/*.test.mjs
python3 -m http.server 8080 --bind 127.0.0.1
```

With the server running, the optional browser check uses a local Playwright installation. Set `CHROME_BIN` for a system browser or `ARCADE_URL` to change the server origin.

```bash
node games/channel_cipher/tests/adventure.browser.mjs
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
