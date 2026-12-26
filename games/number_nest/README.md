# Number Nest

Count, add & subtract — How many chicks? Win stars and hatch a friend!

How many chicks? Win stars and hatch a friend!

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.number_nest.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/number_nest/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/number_nest
```

---

# Number Nest


Press Play, an arrow or a number to start. Each answer shows a digit and the same number of dots. Match the chicks to the dots, then tap the answer, type its digit or press the left or right arrow shown on the button.

The number pad works with Num Lock on or off. Tap any chick to start the count with that chick. Tap the question or press up or down for a spoken count with numbered hops. Repeated presses let the count finish. A miss immediately highlights the matching choice and offers the same help without taking away a star. After 4.5 seconds of waiting, the chicks count themselves and show the matching button. Only a correct answer earns a star. No question expires.

After three counting questions, one chick flies in for **1 + 1** and flies away for **2 − 1**. Each addition has a matching subtraction. The voice reads the equation, then asks how many chicks are together or left. Once the demonstration finishes, the choices appear and the player can count the chicks still in the nest. A muted device or unavailable narration never blocks play. Reduced motion switches the groups in place.

Five correct answers hatch a new bird. The first nest uses up to three chicks, the second up to five, and the third up to nine. Every 15 answers play loops with fresh combinations. Open Pause for the six friends, star and hatch totals, volume, Privacy and scores.

## Progress and sound



The birds and scenery are original SVG artwork. Web Audio plays an original score, chirps, rewards and a local narration track. Fredoka and the rendered Kokoro voice credits and licences are in `assets/`. The optional offline authoring helper is `scripts/voice.py`. It generates `assets/chicks.mp3` and the matching clip offsets in `dist/voice.js` together.

## Checks

Run `npm test` and `npm run check` here. With the root demo arcade running, use `npm run test:browser` and `npm run test:cloud` here. Set `ARCADE_TEST_URL` to the local runner origin for a custom port.

The browser checks exercised 15 answers and the automatic return to the first nest at 1280×780, 360×740 and 667×320 using arrows, taps and digits respectively. They covered dot counts and fit, chick taps, repeated requests for help, idle hints without a reward, inverse equations, counting only the remaining chicks after a miss, pausing in flight, transition input, audio output on both buses, mute and unavailable audio, paused rewards, focus loss, shared overlays, saved settings, a restored hatch and play without analytics. The demo cloud test verified automatic scores with analytics off, offline retries, account switching, fresh-device restore, reset retention and deletion.

Use `./deploy.sh` for the registered game and the platform publisher for the separate collection. See [the kids play rules](../AGENTS.md).
