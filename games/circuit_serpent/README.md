# Circuit Serpent

Circuit Serpent — zero-install open-source browser game on Open Slop Arcade.

Circuit Serpent — zero-install open-source browser game on Open Slop Arcade.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.circuit_serpent.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/circuit_serpent/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/circuit_serpent
```

---

# Circuit Serpent

A Snake / lightcycle arena game with an original 128 BPM Web Audio soundtrack. Collect flux, grow a luminous tail, trap AI riders, then spend tail segments on a phase dash. Phase crosses trails and destroys rival heads; walls stay solid. Pickups chain into an ×8 multiplier. Reach the flux quota and enter the green portal to choose a persistent run upgrade. Circuit has eight increasingly difficult sectors; Endless continues with separate bests.

The arena fills the browser viewport with an integrated score/objective overlay and three compact ability meters. Contracts, evolution builds and the current mixtape live in the pause screen, alongside settings, controls, fullscreen, account and shared privacy access. Portrait screens rotate the arena clockwise and map keyboard, touch and gamepad steering to screen directions; changing orientation pauses an active run. Both renderers fit the entire lethal boundary between the HUD and controls, including temporary opening guidance. Canvas fallback keeps square cells and upright labels. Browser fullscreen is optional; the game fills the window without requiring it. This presentation change reuses existing lifecycle/settings analytics and adds no events or saved fields.

The Overdrive update adds tactical loop captures: phase into a continuous closed part of your own tail to harvest its interior and destroy enclosed rivals. Collect flux, defeat riders and skim dangerous trails to charge a seven-second Overdrive with free phases, wider pickup reach and slower rivals. Timed golden flux rushes, four rotating optional contracts, telegraphed reinforcements and armored Wardens in every fourth sector vary the arena. Wardens need three separate phase head hits, a trap or a loop capture; their defeat unlocks the exit once its flux quota is met. Contracts grant a ghost shell and charge. Base flux/combo, rival and sector scoring formulas and existing bounded records remain unchanged. These temporary systems restart at a sector checkpoint and never enter cloud state.

Arrow keys / WASD steer, Space / Shift phase, F activates Overdrive, X activates Shedskin, R retries a finished run, P / Escape pause, M mutes. Touch supports both swipes and a D-pad, with phase and Overdrive buttons. Gamepad uses stick / D-pad, A to phase, B for Overdrive, X for Shedskin and Start to pause. Losing focus pauses the arena. Audio starts only after a gesture. Settings include independent music and sound toggles and reduced motion, initially respecting the device preference.

The Neon Reborn visual update adds a Three.js arena with modeled lightcycles and riders, raised energy walls, a reflective metal floor, machinery, floating crystals, armored Wardens and 3D impact effects. The overhead play camera preserves directional input and grid visibility; a cinematic title camera showcases the same models. Reduced motion suppresses shake and reduces glow and effects. Software graphics use simpler lighting and a lower render resolution; browsers without WebGL2 retain a Canvas fallback.

Authored application source remains in `dist/`. `src/renderer3d.js` builds reproducibly into the tracked `dist/renderer3d.js` with `npm run build`; `npm run check` verifies that bundle matches its source. `npm run art:cover` exports the arcade artwork from those same models. The deterministic engine and scoring are independent of rendering. Existing lifecycle and settings analytics cover this presentation update; no new telemetry or save fields are collected. Visuals, cover art, sounds and music are code-generated. DM Sans and Barlow use the included OFL licenses, and locally bundled Three.js uses its included MIT license.

Guest play works without account or analytics services. Saves SDK **0.25.0** owns identity, storage, revisions, retries, reset and public score checkpoints. One bounded `circuit-serpent/progress` snapshot stores independent bests and a sector entry checkpoint. Active trails, timers and items never serialize. Resuming restarts the arena at its saved entry score and upgrades; it does not emit a new analytics run start. Reset removes progression while retaining account bests and device preferences. Conflict choices retain one coherent checkpoint and merge only independent records. Circuit score, Endless score and sectors cleared have separate boards; signed-in scores checkpoint during active play and before every clear, death, run replacement and reset.

Analytics **0.24.0** uses the shared default-on client with saved opt-outs respected and production collection disabled locally. It tracks actual run lifecycle, foreground play time, successful phase and Overdrive activations, loop captures, completed contracts, Warden defeats, cleared sectors and chosen upgrades with bounded fields. No save state or identity enters telemetry.


The Afterlife update adds **Shedskin**: at 20 segments, press X to keep ten and turn the rest into a friendly spectral hunter for nine seconds. Its dotted violet trail is harmless. It follows a deterministic shortest path through trails, avoids walls, and hits each rival once; armor takes one hit per ghost. Defeats use the existing rival reward. Tail capacity is reduced to ten, so another ghost must be earned. Ghosts reset at sector boundaries and pause with the simulation.

Daily UTC mixtapes and shuffled mixes select a starting seed. Finished fresh runs can share a versioned seed + mode + score target in a URL fragment, never upgrades, identity or saved progress. Recipients start at zero in sector one with no upgrades. A rematch repeats the seed; player choices still change the run. Resumed checkpoints are not seeded challenges. Run cards render a 1200×630 PNG from the final arena frame and earned playstyle statistics; sharing or saving is an explicit user action. No social posting occurs automatically. The new analytics version tracks successful Shedskin use and bounded daily/shared/shuffle starts; sharing uses the existing challenge_shared feature. Published older SDK releases remain intact.

The Evolution update adds a playable first-sector opening: four sparks earn a 20-segment tail, then a skippable contextual prompt holds the simulation until Shedskin is released. A nearby rider lets that real ghost make its first kill. No score, tail or kill is injected. Player, friendly ghost and hostile trails use distinct shapes, labels and colors on both renderers.

Every upgrade draft offers an unowned evolution while one remains. Hydra divides the shed tail into three hunters; Ouroboros makes surviving ghosts return in their final three seconds and restores their tail capacity on contact; Conductor ghost kills electrify nearby rival trails for three seconds, stunning their rider and making the blue trail safe to cross; Second Life consumes one run token on a crash with a live ghost, waits two active seconds for a ghost kill, then resurrects at that ghost with brief trail protection. Armor hits cannot resurrect. Pauses freeze the window; final death and automatic score submission occur once. Evolutions combine, with a maximum of one copy each.

Sectors 2/6 introduce Mirror Cathedral: four passable slash surfaces reflect ghosts onto a new heading for three cells, granting one extra second once per surface. Sectors 3/7 cycle through a two-second power warning, six-second Blackout and six seconds of light; only scenery darkens. Sectors 4/8 feature the Remixer Warden. It samples the last eighteen actual player steps, marks a translated copy for two seconds and activates it for 2.5 seconds. The replay respects walls and bounds, and phase crosses it. Arena architecture stays outside the play grid. Simulation and warnings never depend on audio or animation.

The original 128 BPM score now performs bounded phrases from collected flux, builds and decays percussion from near misses, adds a counter-melody while ghosts live, and lands an Overdrive bass drop on the next beat. Action effects remain immediate. Pausing gates the soundtrack; sound/music settings and unavailable audio never affect play. The new analytics release allows only bounded evolution IDs, encounter names, first-hunt completion and successful revival events; it never sends routes, ghosts, seed links or saved state.

Save profile 2 (wire schema 1) adds the four bounded upgrade IDs and `secondLifeUsed` to sector entries. The token is staged immediately when the last-chance window starts, even if resurrection fails. Profile 1 remains readable and normalizes without changing records or earned upgrades. Newer profiles cannot be overwritten by older clients. All arena state, music phrases, live ghosts and tutorial prompts remain transient; reset clears progress and the run token while retaining account bests. Shared links still encode only a seed/mode/target; runs compare current game rules, not archived software versions.
