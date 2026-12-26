# Baize · Pool Club

3D pool · Tournaments — 3 tournaments · Career saves.

Baize · Pool Club — zero-install open-source browser game on Open Slop Arcade.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Artwork generation prompts documented in [ARTWORK.md](ARTWORK.md).
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.pool.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/pool/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/pool
```

---

# Baize · Pool Club

A full-screen 3D 8-ball arena with overhead and first-person cue cameras, illustrated player portraits, an original lo-fi soundtrack, adjustable shot power and spin, a shot-prediction toggle, computer opponents, and a tournament career.

## Play locally

```sh
python3 -m http.server 4189 --directory dist
```


All runtime assets, including Three.js and fonts, are bundled locally. A modern browser with WebGL2 is required. The page shows an explanation if 3D graphics cannot initialize.

## Controls

- Select a male or female avatar and enter a player name on first launch. Edit these later in Club → My career.
- Top down is the default: a full-bleed 3D arena fills the viewport. The floating match HUD, camera bar and shot dock leave a clear area for every rail and pocket; the table turns on tall portrait screens. Short landscape screens move the shot dock alongside the table. Gameplay never needs page scrolling.
- Split view: see both perspectives together. Wide tables place them side by side; narrow screens stack overhead above cue view. Click/drag the overhead pane to aim, or drag horizontally in the cue pane.
- Overhead view: click or drag on the table to aim.
- Cue view: drag horizontally to aim while looking down the cue stick.
- Left/right arrows adjust aim; hold Shift for finer movement. V cycles Split, Top down and Cue view. Your choice is remembered on this device.
- Set power with the slider. Click or drag on the cue-ball control to choose spin. Its arrow keys or the sliders under Adjust shot also set spin; Home centers it.
- Club holds tournaments, career, help, sound and the fullscreen control. Escape dismisses it; opening Account closes all trays. The shared Account button stays at the top right.
- F or Club → fullscreen enters/exits native fullscreen where supported. The layout also fits the page without native fullscreen.
- Club → the music-note button opens sound settings; Adjust shot opens fine aim/spin. Escape or a click outside closes either tray. Account and match dialogs close the trays.
- Space or Take the shot strikes the ball. The Space shortcut is inactive while typing or using another form control.
- Shot prediction draws the cue-ball trajectory in cream and the first contacted object-ball trajectory in mint. End circles indicate where the simulated paths finish. The toggle hides both paths.
- After a foul by your opponent, click an empty spot in overhead view to place the cue ball.

## Rules and career

Casual 8-ball against a computer opponent. Groups stay open on the break and are assigned by the first legal non-break pot. Clear your solids or stripes, then sink the 8-ball. Sinking the 8 early, or scratching on a winning 8, loses the rack. A scratch, wrong first contact, no contact, or no cushion/pocket after contact is a foul. Fouls award ball in hand. Pocketing the 8 on the break reracks. There is no called-pocket or four-cushion break rule.

The Club Open has two rounds and a $1,000 fictional prize. Two career match wins unlock the three-round Metropolitan Masters ($5,000). Five wins unlock the three-round Baize Championship ($12,000). Each tournament win adds a career match win; winning the final adds the prize and a tournament title. Practice does not affect career records. Entry is free.

The career, selected avatar, ongoing tournament and last settled table save on the device and sync to a verified arcade account. Closing during a shot restores the previous settled table. Guest careers remain local. The top-right Account menu shows actual sync status and offers explicit guest imports and device/cloud choices. The welcome screen also provides an Account/load-save button.

Account → Reset game progress requires two confirmations and clears the career and current table. For signed-in players, the account’s best career wins, tournament titles and fictional prize money remain attached to the permanent arcade display name. Deleting the account removes them too. Your editable Pool player name is separate from that arcade name. The arcade offers optional player-reported leaderboards; these are casual records, not independently verified scores. All prizes are fictional.


## Implementation

- `dist/physics.js`: deterministic fixed-step collision, cushion, pocket, spin, AI aiming, and rule evaluation.
- `dist/renderer.js`: beveled wood table, textured cloth, studio reflections, room lighting, cameras, instanced numbered balls, and reusable prediction paths.
- `dist/prediction.js`, `dist/prediction-worker.js`: latest-request-only background prediction, with a yielding fallback for browsers that disallow workers.
- `dist/app.js`: interaction, turns, tournament progression, settled checkpoints and optional browser WebMCP tools.
- `dist/cloud-save.js`: the small game adapter for the shared SDK; account namespaces, queues and cloud mutations remain in the platform.
- `dist/index.html`, `dist/style.css`: responsive game interface and dialogs.

The preview clones the live ball state and runs exactly the same physics step and cue strike as a real shot. It displays the cue ball and first object ball to keep the overlay readable. Side spin changes cushion departure and cue deflection. Top/back spin applies a follow/draw impulse at first ball contact and decays before contact. This is a deterministic gameplay approximation, not a professional physical simulation.

Rendering runs only when the table changes or balls move. Table components are batched by material, balls and their shadows use instancing, and prediction lines reuse fixed GPU buffers. Slow devices automatically reduce canvas resolution while interacting and restore full sharpness when idle. The fixed physics step remains 240 Hz; slower display frames catch up without the previous 50 ms slow-motion cap.

Browser WebMCP, when available, exposes `read_pool_game`, `configure_pool_shot`, and `take_pool_shot` using the same state and actions as the interface. Unsupported browsers ignore this progressive enhancement. Native WebMCP validation was unavailable in this environment; the ordinary game controls were tested in Chrome.

## Verification

```sh
# Install once from the monorepo root: npm ci
npm test
# With the static server running on port 4189:
node tests/rendering.mjs
node tests/browser.mjs
node tests/platform.mjs
node tests/arena.mjs
```


Three.js is bundled under its MIT license (`dist/vendor/THREE-LICENSE.txt`). DM Sans and Manrope are bundled under their SIL Open Font Licenses in `assets/`. Original generated portrait artwork is bundled locally; see [artwork, saved paths and generation prompts](ARTWORK.md). Runtime WebP files total about 410 KiB. Unedited PNG masters are retained outside the public `dist/` directory.

## After Hours · audio and split view

**After Hours** is an original 76 BPM lo-fi lounge score: a swung beat, brushed percussion, warm bass and electric-piano voicings moving through Dm9, G13, Cmaj9, Fmaj9 and Am9. Melody phrases leave space for the game and vary across the progression. The music is synthesized with Web Audio, without external samples or streaming.

Cue strikes, ball collisions, cushion rebounds and pocket drops have distinct foley. Impact strength changes loudness, and stereo placement follows the ball's table position. Dense collision events are rate-limited. Compression and a soft ceiling bound the mix. Separate **Music**, **Effects** and **Volume** controls are in the sound settings tray. Audio starts after a user gesture, pauses in dialogs/account menus and on hidden or unfocused tabs, and resumes without dumping overdue notes. Missing audio support does not prevent play.

The two panes reuse one WebGL context, scene, set of GPU buffers, shot prediction and physics simulation. Scissor rectangles isolate the camera renders; the overhead pointer is converted through its own rectangle and camera. A drag stays with its starting pane. Ball-in-hand placement uses the overhead pane; selecting a cue-only view during placement opens Split instead. Rendering still stops when idle, and the existing adaptive resolution applies to both panes.

View and audio preferences use only `baize-preferences-v1` on this device. They are separate from the existing account/guest progression and survive a progress reset. Avatar save values remain `male` and `female`; old careers and settled-table cloud saves need no migration. The shared consent-aware analytics client records bounded `feature_used/settings` events for camera/audio controls; existing match and foreground play-time events remain in use. No names, board states, audio samples, per-frame or per-collision data is sent.

`dist/views.js` owns viewport math; `dist/audio.js` owns the optional soundtrack/foley. `npm run test:lounge` checks the actual browser portraits, two views, aim mapping, placement, keyboard cycling, idle GPU reuse, saved preferences, pause/mute behavior, mobile layout and offline-rendered audio levels. Run it beside the local HTTP preview. `npm test` includes deterministic camera-layout and audio-clock/foley tests in addition to physics/cloud-adapter tests. Existing browser, rendering, platform reset and emulator cloud suites remain applicable.

### Arena checks and tracking

`npm run test:arena` checks eleven desktop, portrait, short landscape and zoom-equivalent viewport sizes for page scrolling, obscured controls and clipped rails. It verifies rotated-camera aiming and ball placement, settings trays, keyboard dismissal, shared-menu interaction, native fullscreen and a live shot. Existing physics, rendering, tournament, audio and save/reset suites remain applicable.

The arena reuses the existing match lifecycle and automatic score checkpoints. Fullscreen changes reuse the bounded `feature_used/settings` event only after a successful action; layout resizing has no new event. All open settings and Club trays are excluded from foreground analytics play time. Club pauses the soundtrack, and pocket badges are transient visual feedback without per-pocket telemetry. Analytics preferences, account identity and score reporting stay with the existing shared SDKs.
