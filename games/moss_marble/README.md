# Moss & Marble

3D chess · Fantasy — 4 worlds · Solo or local two-player.

Moss & Marble — zero-install open-source browser game on Open Slop Arcade.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.moss_marble.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/moss_marble/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/moss_marble
```

---

# Moss & Marble

An authored 3D fantasy chess game in the More AI Slop monorepo. Four complete worlds—Woodland, Frost, Ember and Clockwork—each have their own board, scenery, lighting, six character models per army, and original instrumental score. Familiar role silhouettes and optional classic chess badges distinguish pawns, mounted knights, split-mitre bishops, tower rooks, queens and cross-crowned kings. The Worlds menu changes the scene while preserving the match.

The game supports computer opponents at three strengths and local two-player play. Chess.js 1.4.0 validates legal moves, check/checkmate, castling, en passant, promotions and draws. The MIT-licensed js-chess-engine 2.4.6 runs its search in a cancellable module Worker. Every result is checked against the live chess.js position before application. Battle animation cannot change the chess result.

## Controls

Select a piece, then a highlighted square on either the large 3D board or the smaller Classic board. The Classic board uses standard black-and-white SVG silhouettes in every world. Both views share selection, legal destinations and the same chess.js move handler; a move can start on one board and finish on the other. Captures, computer turns, special moves, undo and restored games update both views. On narrow screens, the Classic board sits below the 3D view.

Drag the 3D board to orbit; scroll or pinch to zoom. Camera buttons switch to an overhead view or flip both boards. Arrow keys navigate either focused board; Enter or Space selects; Escape cancels. F enters/exits fullscreen from the 3D board where supported. Captures smoothly bring the camera toward both combatants, including the actual en passant victim, then return to the chosen orbit and zoom. Pausing freezes the camera along with the battle. Brisk battles and reduced motion skip the automatic zoom.

Pawns march, knights leap, rooks stomp, bishops float, queens glide, and kings stride. Captures choose from three ordinary attacks per role plus one rare super:

| Piece | Ordinary attacks | Super |
| --- | --- | --- |
| Pawn | Spear Jab, Shield Bash, Scout Sweep | Braveheart Vault |
| Knight | Lance Charge, Rearing Strike, Cavalry Wheel | Meteor Gallop |
| Bishop | Arcane Bolt, Rune Prison, Chain Lightning | Celestial Storm |
| Rook | Stone Fist, Seismic Stomp, Boulder Toss | Fortress Fall |
| Queen | Star Volley, Blade Dance, Petal Vortex | Royal Eclipse |
| King | Royal Cleave, Guard Breaker, Crown Pulse | Sovereign’s Judgment |

Each role cycles a shuffled bag of its three ordinary attacks without adjacent repeats. A super has an 8% chance when eligible; three ordinary captures by that role must follow before another can occur. Selection and all attack poses/effects are cosmetic and session-only. Ordinary captures last 2.45 seconds; supers last 3.3 seconds. Brisk battles or reduced motion use a 0.2-second transition with no spell effects or shake. Cancellation releases the complete battle effect group; pausing freezes its clock and impact events.

Music, effects and volume have independent device settings, with a master mute in the header. Woodland uses warm bells and strings, Frost a spacious crystalline melody, Ember a minor-key pulse, and Clockwork a bright mechanical arpeggio. Web Audio synthesizes every note and the 24 windup/impact sound combinations locally. Effects follow the animation's actual events; there are no delayed sound callbacks that can leak across a pause. Menus, hidden tabs, blur and identity changes stop the score clock and clear queued voices. Audio resumes after an allowed user gesture; unsupported audio does not prevent play.

Undo takes back one local move or a complete human/computer turn and marks the match as practice. Unassisted completed computer wins and wins against Sage are separate retained records. Local two-player results never count as computer victories.

## Development


Install dependencies at the monorepo root. Authored static source is `dist/`; it must be kept. `npm run vendor` reproducibly bundles the pinned chess libraries and the shared pure progress contract, and copies Three.js and all required license notices. Runtime needs HTTP and a browser supporting WebGL2, module Workers and native dialogs.

- `npm test`: chess rules, AI legality, special moves, results, replay, undo, records, bounds, rig/animation invariants and capture-camera framing/return/cancellation.
- `npm run check`: syntax, runtime import resolution and immutable shared SDK verification.
- `npm run test:browser`: local browser interactions, mixed-board moves, capture zoom/return/pause, keyboard navigation, special moves, AI, persistence and responsive screen sizes. Set `CHESS_BASE_URL` to an existing local preview or the staged `/chess/` path.
- `node tests/visual-battles.mjs`: render all 24 attacks across the four worlds and inspect effect cleanup.
- `node tests/themes.mjs`: all world models and role labels, responsive layouts, GPU resource reuse, match isolation and persisted world/badge settings.
- `node tests/gpu-resources.mjs`: repeated world changes and lightning effects release all uploaded WebGL buffers, including instance matrices.
- `node tests/audio.mjs`: real offline rendering of four scores and all 24 attack sound signatures, levels, mute controls, persistence and pause lifecycle.
- `node tests/analytics.mjs`: actual match events, paused time, restore deduplication and saved opt-out against the local arcade.
- From the monorepo root, `node tests/game-cloud/moss-marble.mjs`: real demo Auth, cloud restoration, automatic victory scores, account switching, reset and deletion. Set `ARCADE_TEST_URL` for the local arcade; its default is port 4198.
- `./deploy.sh --check`: shared scoped publication validation.


`dist/classic-board.js` renders the secondary board without owning match state. `dist/capture-camera.js` calculates temporary capture framing without changing the player's camera preferences. The shared app controller remains responsible for legality, promotion, pause and turn locking.

## Saves, scores and analytics

The `moss-marble/progress` contract stores one bounded complete move history, match settings, result and independent victory records. The client replays history through chess.js before accepting a snapshot. Transient character poses, particles and battles are not saved. An interrupted move animation restores the preceding settled move. Account changes invalidate pending animations, AI responses and deferred writes. Defaults are not uploaded at construction.

The shared saves SDK owns account identity, storage namespaces, cloud choices, reset tombstones, retained bests and deletion. Its menu stays at the top right. Score checkpoints use `createGameScores`; completed unassisted computer wins are recorded automatically. Analytics uses the shared optional loader and bounded solo/local match lifecycle events. Resuming a save does not start a new match, and active play excludes dialogs, pauses, hidden/unfocused tabs and identity changes. Analytics availability never governs gameplay or account scoring. World and audio preferences reuse the bounded `feature_used/settings` event on successful user changes. Per-attack, per-note, particle and render events add no useful lifecycle signal and are not collected. Themes, audio and symbols stay outside the cloud progress schema, and old sound/motion preferences migrate without losing a saved mute.

Analytics assessment for the second board and capture camera: both reuse existing match lifecycle and active-play tracking. Flipping either board uses the existing bounded settings event; square clicks and automatic camera motion add no events. No new save fields, identity data or score metrics are needed.

## Open-source components

- [Three.js](https://github.com/mrdoob/three), version 0.180.0, MIT.
- [chess.js](https://github.com/jhlywa/chess.js), version 1.4.0, BSD-2-Clause.
- [js-chess-engine](https://github.com/josefjadrny/js-chess-engine), version 2.4.6, MIT.
- DM Sans fonts, SIL Open Font License.

Licenses ship alongside the local bundles. The board, terrain, character meshes, rigging, animation, UI, sound and arcade cover are authored in this game; no external asset service is required at runtime.
