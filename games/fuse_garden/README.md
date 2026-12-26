# Fuse Garden

Bomb maze · Local co-op & versus — 7 worlds · 21 stages · 1–2 players.

Fuse Garden — zero-install open-source browser game on Open Slop Arcade.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.fuse_garden.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/fuse_garden/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/fuse_garden
```

---

# Fuse Garden

An original, classic bomb-maze game in a richly painted, screen-aligned top-down garden. Source lives in the authored `dist/` directory, owned by the More AI Slop monorepo.

- 21 stages across seven sequentially unlocked worlds, with seven named two-phase bosses and 12 regular enemy types. Borealis Reach, Cinderforge, Pelagic Dream and Tempest Citadel add authored layouts, native enemies, terrain materials and weather.
- Six painted cosmetic characters with four facing directions and walking poses: Sprout, Ember, Miso, Nova, Puddle and Poppy.
- Solo adventure, shared-keyboard cooperative adventure, and first-to-three local versus matches with a closing arena.
- Eight upgrades: bomb capacity, blast range, speed, shield, bomb kicking, remote detonation, piercing fire and hearts.
- Three painted environments, carved stone and wood props, eight illustrated pickups, world-specific guardians, glowing flame animation, debris, sparks, shield bubbles and bomb fuse rings.
- Original synthesized music for each world, responsive effects, volume settings and reduced motion. No external art, music or font requests.
- Native shared accounts, private cloud progress, automatic retained account bests, public solo/co-op/stage leaderboards and optional consent-aware analytics.

## Controls

| Action | Player 1 | Player 2 |
| --- | --- | --- |
| Move | WASD (arrows also work in solo) | Arrow keys |
| Plant bomb | Space | `/`, Left Shift or Right Shift |
| Remote detonate | Q | Enter |
| Pause | Escape or P | Escape or P |

Up moves straight up the screen; right moves straight right. The camera never rotates. Solo also offers touch controls. Same-keyboard multiplayer may depend on a keyboard's simultaneous-key rollover; `/` and either Shift provide alternatives for player 2.

Bombs hurt their owners and teammates. Stone stops flames; a normal blast stops after breaking one soft block. Piercing fire continues through soft blocks. Remote bombs can detonate after 0.2 seconds and automatically explode after seven seconds. A shield absorbs one hit; taking a hit grants brief invulnerability. Co-op continues while one player survives and revives both players at the next stage. Versus closes the outer rings during the final thirty seconds, with a red warning six seconds ahead.

Clear every enemy and step onto the flower gate in the far corner to finish an adventure stage. One star is awarded for clearing, one for taking no unshielded damage, and one for keeping more than 35% of the timer. Clearing a stage in either adventure mode unlocks the next for both. Each stage starts with fresh hearts and upgrades; adventure scores accumulate when continuing. Replaying a stage restarts from its entry score, so repeated retries do not farm cumulative points.

## Persistence and score contract

`fuse-garden/progress`, schema 1, stores 21 solo stars, 21 co-op stars, bounded independent records and one coherent stage preparation checkpoint. An unfinished stage restarts from its beginning after reload, including the adventure's entry score and two character selections. Bombs, enemies, positions, health and temporary powerups are not serialized. Local versus rounds are session-only and never publish a competitive account score.

Profile version 2 normalizes the original nine-stage version 1 by padding stars, retaining records and checkpoints. Server writes reject version 2 → 1 replacement; immutable acknowledged retries remain valid. Old saves are not uploaded just by opening the game.


One `createGameScores` tracker samples active solo/co-op points every thirty seconds of foreground play and immediately on stage endings and before run replacement. `solo` and `coop` are bounded to 10,000,000 points; `stages` is bounded to 21. Co-op records the shared team score under the signed-in arcade account. These are player-reported casual scores. Account bests survive a progress reset and are deleted with the account.

Only `fuse-garden:preferences:v1` is game-owned localStorage: audio and motion settings. All progression uses the shared SDK's per-UID/guest namespace. Account, leaderboard, help/settings dialogs, tab blur and hidden documents pause the simulation, input and sound. Reset locks writers until reload.

Analytics **0.10.0** registers `solo`, `coop` and `versus`; emits actual stage run starts/ends and bounded stage, character, successful powerup, weather onset, boss defeat and first world unlock events. A restored checkpoint does not emit another start. Foreground play-time excludes menus, pauses and hidden tabs. Analytics is optional, stays disabled in production until consent, and has no dependency on account score publication.

## Develop, verify and publish


```sh
npm test
npm run test:accounts
npm run test:analytics
npm run test:scores
node tests/game-cloud/fuse-garden.mjs
./games/fuse-garden/deploy.sh --dry-run
./games/fuse-garden/deploy.sh --check
./games/fuse-garden/deploy.sh
```


`core.js` is deterministic and independent of browser APIs. `renderer.js` draws an axis-aligned Canvas 2D arena with locally hosted painted sprite atlases; it does not require WebGL. Floor texture is cached, high-DPI output is capped at 2×, particles are bounded, and the visual clock freezes with the game. The entire asset set decodes before Play becomes available. A failed asset load presents a visible retry message. `audio.js` contains the original seven-world sequencer. The arcade uses the new key art. Earlier procedural cover tooling and vendored Three.js remain as historical authored assets and are not loaded by the game. DM Sans is vendored with its OFL license.

The art redesign adds no player-data collection or server schema. Existing consent-aware lifecycle, character, powerup and foreground-time events remain; accounts, saves and automatic scores use their existing immutable SDKs and contracts. See [art direction and asset provenance](artwork/README.md).

## World systems

Each world has three stages. Clear its guardian and reach the gate to open the next world in Solo or Together; either mode can unlock it. Rivals also respects world unlocks, with all three arenas within an open world available. Its weather is visual only and its obstacle/drop layout remains rotationally symmetric.

`world-systems.js` owns layouts, random weather, bounded warning tiles and guardian patterns. A separate random weather seed varies each attempt without changing the authored map seed. Warnings last at least 1.4 seconds before strikes. Ice slows marked lanes; lava vents erupt; sea currents push one tile with a cooldown; sky storms strike marked cells. Bosses enrage at half health, attack faster, and stop moving while channeling. Reduced motion keeps warning outlines and countdowns readable.

The expansion browser suite traverses all 21 real adapter settlements, verifies unlocks and local persistence, exercises boss damage, captures all four new weather systems, and checks small-screen boss HUDs and render timing.
