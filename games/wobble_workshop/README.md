# Wombat’s Wobble Workshop

Build & solve — Will square wheels roll? Fix toys and grow a village!

Will square wheels roll? Fix toys and grow a village!

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.wobble_workshop.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/wobble_workshop/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/wobble_workshop
```

---

# Wombat’s Wobble Workshop


Try a square wheel first. Watch how Duck’s car moves and listen for the bumps. Ask “What do you think a round one will do?” An experiment never costs a life or erases a finished step.

| Friends | Jobs | What to explore |
| --- | --- | --- |
| Duck, Elephant, Bunny and Giraffe | Fix a car, find a hat, paint a cottage and reach a star | Shape, size, colour and height |
| Croc, Bear, Penguin and Kangaroo | Finish a fence, pack a picnic, bridge a gap and build a bouncer | Patterns, food groups, length and cause and effect |
| Piglet, Kitten, Koala and Fox | Join pipes, match socks, open a chest and repeat a tune | Position, pairs, outlines and sequencing |
| Duck, Elephant, Bunny and Giraffe | Sail a boat, balance blocks, grow a flower and launch a rocket | Wind, quantities and planning several steps |

Each group ends with a brief village visit. The next job starts automatically, including after the rocket. The house button opens a longer visit where children can tap their finished toys to play the animations again. The green Play button goes back to work. There is no countdown. Hints leave the choice to the child.

## Progress

The current piece, variation and total repairs travel together in the version 1 save. A settled job resumes at the next puzzle. Completing a job earns one repair, even if it took several steps. Replaying a toy earns none. The shared saves client keeps guests and accounts separate, and checkpoints signed-in bests automatically. A progress reset preserves the account best and local sound preferences.

The shared analytics client records starts, completions and foreground choice time. Pause, background tabs, celebrations and village visits do not count as active play. The Privacy control manages the shared preference.

## Checks


- `npm run test:browser` exercises a full automatic loop on desktop, a narrow portrait phone and a landscape phone. It covers wrong choices, every village visit, restored final progress, silent play, pause, shared panels and actual Web Audio output.
- `npm run test:cloud` exercises the demo emulators with analytics declined, including offline reload, a partially painted house on a second device, account switching and reset-retained bests.

The authored game lives in `dist/`. Edit the canonical save contract in `functions/src/contracts/wobble-workshop.js` and run `npm run build` here to refresh the game copy. Publish with the scoped `./deploy.sh` wrapper.

## Credits

The workshop, village and animal illustrations were generated for this game. The toys are original SVG drawings. Web Audio plays an original tune and effects. The local questions and cheers were synthesised with the [Piper Alba medium voice](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_GB/alba/medium/MODEL_CARD), trimmed, levelled and encoded as MP3. The [Alba speech corpus](https://doi.org/10.7488/ds/2506) by Cassia Valentini-Botinhao and Junichi Yamagishi is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Fredoka ships with its [SIL Open Font License](assets/fredoka-OFL.txt).
