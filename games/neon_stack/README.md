# Neon Stack

Falling blocks · Rhythm & flow — 3 worlds · Classic modes.

Neon Stack — zero-install open-source browser game on Open Slop Arcade.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.neon_stack.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/neon_stack/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/neon_stack
```

---

> Monorepo: develop this game here; use [the current deployment guide](DEPLOYMENT.md). The shared repository owns source, dependencies and publication.

# Neon Stack

A static falling-block arcade game with a minimal HUD, reactive lighting, particles, and an original evolving synthesized soundtrack. No build step, production dependencies, external fonts, audio downloads, or backend required.

## Play locally

From this directory, run `npm start`, then open `http://localhost:4173`.

## Play and deploy



Install dependencies at the monorepo root, commit reviewed changes, then run `./deploy.sh` to publish only `/block_stack/`. `--dry-run` is read-only; `--check` verifies an unpublished candidate. All other games/settings are preserved. See [DEPLOYMENT.md](DEPLOYMENT.md).

`dist/` is authored source and works on a static HTTP(S) host; never delete it as build output. All asset URLs are relative.

## Controls

| Action | Keyboard |
| --- | --- |
| Move | Left / Right |
| Bullet-time drop | Down |
| Rotate clockwise | Up / X |
| Rotate counterclockwise | A |
| Undo last turn | Z (or tap Undo on the HUD) |
| Hard drop | Space |
| Hold | C / Shift |
| Pause / resume | P / Escape |
| Start / resume | Enter |
| Toggle music | M |

Touch controls appear on mobile and touch devices. Losing window focus pauses the game. Browsers require a user interaction before audio playback. Music, sound effects, volume, and visual effects have independent controls. Reduced-motion preferences disable effects by default. Preferences stay on this device. Guest runs save locally; verified accounts can sync progress and retain their highest scores after resetting progress. Unavailable storage does not prevent play.

The main view contains the playfield, total score, hold/next previews, a slim flow meter, Undo and Bullet time controls with turn countdowns and, in Journey, the current mission panel. Modes, audio options, full stats, and instructions live in the top-right game menu, which pauses play.

Press Down (keyboard or touch) to drop immediately to three rows above the ghost landing position, accounting for the stack and the piece’s shape. If already within three rows, it slows in place. Bullet time then lowers the piece one row every 1.2 seconds and gives 1.5 seconds to slide or rotate after contact. Movement and rotation stay responsive; the usual fifteen lock resets still apply. Releasing Down keeps that piece in bullet time, even when sliding over a deeper gap. Each additional Down press or touch tap immediately advances exactly one row and restarts the 1.2-second slow-fall interval, so an imminent gravity step cannot turn a tap into a double step. Holding Down does not repeat manual steps. A blocked tap neither awards points nor resets the landing delay. Space / DROP still locks instantly. Each new or held piece starts at normal speed. Activating bullet time starts a three-placement cooldown, counting the current piece when it locks; manual taps and holds do not recharge it. Down moves one row at normal speed during cooldown. In-page pause and restored saves freeze and preserve bullet time, its exact timers and its cooldown.

Press Z or the HUD’s Undo button to restore the last turn’s board, original piece, hold choice, queue, score, cleared rows, combo and mission counters. The next three locked pieces recharge Undo; only the latest placement can be undone. It works during a clear animation, after mission completion, while paused and after a top-out, but not after a won challenge. Elapsed run time and spent ability cooldowns are never rewound. Restored boosts lose time spent since that turn began. Replaying a placement cannot erase an already earned personal or account best. Advancing/retrying a world clears undo history and retains cooldowns; a fresh run starts with both abilities ready. The Undo HUD initially asks you to place a piece. Both abilities and the single-turn history persist in guest and cloud saves.

Controlled descent still earns one point per row; hard drop earns two. Run/boost timers and foreground play time use real elapsed time. With visual effects enabled, bullet time desaturates the scene, dims the background and smoothly zooms the whole board by 4%; the touch controls stay fixed. Colors and framing return when the piece locks, is held or play pauses. Reduced motion keeps the color cue without zoom or transitions; effects off keeps the steady BULLET TIME indicator. Analytics assessment: existing session/level events and foreground play time cover these controls and their visuals; no input, per-drop or per-undo telemetry is useful or added. Undo and save restoration do not emit a new run start.

## Reactive atmosphere

Clears, combos, and back-to-back clears build visual momentum independently of game speed. Light ribbons, expanding rings, outward particles, and block bloom deepen from teal through violet into magenta. Momentum eases out after a break rather than abruptly resetting. The ambient lights also follow the audible kick. Pause freezes momentum; restarting resets it. Effects can be disabled in the menu, and reduced-motion users start without animated effects.

The original trance soundtrack starts with a driving 128 BPM kick and rolling sixteenth-note bass. Sustained flow smoothly lifts it toward 160 BPM, with higher game levels adding up to 6 BPM. A sixteen-bar minor-key progression layers stereo arpeggios, detuned saw leads, gated chords, ping-pong echoes, reverb, drum fills, and brief rises. Synths duck around the kick to keep the beat clear. The arrangement grows denser and brighter with your streak, then eases down after a quiet spell.

Controls have distinct musical feedback: tactile movement ticks, pitched rotations, a sweeping hold cue, and a bass impact on hard drop. Clears immediately add an impact and trigger notes from the current chord on the next musical subdivision. Bigger combos climb in register and add chord bursts; four-line and back-to-back clears add extra impact and shimmer. Clear streaks briefly lift the soundtrack and trigger percussion fills even when sound effects are muted. Music and effects have separate output paths and independent switches. Master volume controls both, including their echoes. Pausing fades the music and stops scheduled voices; restarting resets the tempo and phrase. A stalled tab discards overdue notes instead of playing a catch-up burst.

The scene also includes a WebGL tunnel with twisting prismatic walls, interlaced orbits projected in 3D, a layered star field, refracted clear rings, and tumbling crystal fragments. Pointer motion gently shifts the background perspective while the playfield stays fixed. Beveled block faces, contact shadows, and moving highlights add depth to the tiles. The tunnel scales its resolution down on slower devices; a projected canvas scene remains playable without WebGL or during context loss.

## Three-world journey

All three worlds are unlocked from the beginning. Open the **game menu → Choose a world**, or click a world number in the mission panel, to start Midnight Circuit, Aurora Drift or Solar Bloom. Each choice starts a fresh board at zero points and speed 1; changing worlds during a run asks for confirmation and retains your personal/account bests. Restart returns to the world where that run began.

Journey is the default for new players; an existing saved classic run continues in its original mode. Complete **both** objectives to finish a mission and carry its earned score into the next world, or use the picker to start elsewhere at any time. Targets count only points and clears earned in that level; the large score above the board is the cumulative journey score.

| Level | Mission | Music and background |
| --- | --- | --- |
| 1 · Midnight Circuit | 3,000 points and 10 lines | Original driving synthwave, prismatic tunnel and neon clear rings |
| 2 · Aurora Drift | 7,000 points and 4 clears of two or more rows | Polar Glass: 88 BPM glass keys, spacious pads and half-time drums; aurora curtains, snow and distant ice ridges |
| 3 · Solar Bloom | 12,000 points and 2 four-row clears | Helios Garden: 112 BPM syncopated bass, warm plucks and broken beats; a radiant sun, orbiting moons and rising embers |

A completed mission waits for the clear animation, then freezes the board and boost timer. Choose **Next level** for a fresh board with the same total score, or **Keep playing** to improve it. An inline Next level button stays available during extra play. Topping out after a completed mission preserves that choice. The final level offers **Finish journey** or extra play; there is no fourth level.

Advancing resets the local mission counters, combo, boost, hold, bag and board. Total score, cleared lines and play time carry forward. The speed counter still rises with total lines and is separate from the three mission levels. Losing an unfinished level offers **Retry this level**, retaining the banked score from earlier levels and discarding the failed attempt's extra points. Restart game starts over at the chosen starting world after confirmation. Best scores remain separate from the active run.

All worlds retain the existing clear rewards and score boosts. Music/effects switches, mute, pause, reduced motion and the non-WebGL canvas fallback work throughout. The soundtrack changes at level transitions; reloading a save restores its world without replaying a level-start or completion event.

## Modes and rules

- Journey: three distinct worlds with mission targets, optional bonus play and banked scores.
- Marathon: endless play; gravity increases every ten cleared lines.
- Sprint: clear forty lines as quickly as possible.
- Ultra: score as much as possible in two minutes.

The engine includes shuffled seven-piece bags, wall kicks for both rotation directions, a ghost landing preview, one hold per piece, a 500 ms normal lock delay (1.5 seconds in bullet time) with fifteen allowed movement resets, a three-piece preview, combo bonuses, and back-to-back four-line bonuses. Scoring is described in the in-game help. This is an independent falling-block game, not an official Block Stack product.

## Checks

`npm test` runs deterministic gameplay and save-adapter checks; root `npm test` covers shared deployment/checkpoint/lease behavior. `npm run check` checks browser JavaScript syntax.



## Files

- `dist/index.html` — game interface and dialogs
- `dist/style.css` — responsive arcade styling
- `dist/game.js` — rendering-independent game engine and explicit mission transitions
- `dist/levels.js` — themed level presentation backed by the shared mission rules
- `dist/audio.js` — three adaptive arrangements, stereo synthesizers, percussion, and harmonically matched game feedback
- `dist/app.js` — canvas rendering, inputs, settings, and optional WebMCP read/pause tools
- `dist/flow.js` — visual momentum and streak progression
- `dist/atmosphere.js` — full-screen lighting and particle field
- `dist/depth.js` — adaptive WebGL tunnel, pointer parallax, and context recovery
- `dist/worlds.js` — procedural polar/solar shaders, foreground materials and Canvas 2D fallbacks

## World artwork and rendering checks

Aurora Drift uses five moving curtains with fine light filaments, a shaded moon, layered snowy ridges, a rippling ice reflection, faceted foreground crystals and snow at multiple depths. Solar Bloom uses a rotating plasma surface, magnetic corona loops, engraved orbital lanes, floating crystal satellites, translucent solar petals, a shaded second planet and a drifting nebula. Materials extend into each world's board frame and mission panel. All artwork is procedural and self-contained; it adds no asset downloads or dependencies.

Multi-line clears brighten the curtains/corona and emit world-specific light waves; four-row clears have the strongest response. Effects use the existing game clock, freeze on pause, reset on retry and respect lighting/reduced-motion preferences. The WebGL layer retains adaptive resolution and the 30 Hz environment cadence; sharp foreground detail is on a separately capped canvas. Both worlds have complete Canvas 2D backgrounds for unavailable or lost WebGL contexts.


Analytics assessment: these visual changes reuse existing level/session events and foreground play-time tracking. Rendering, particles, pointer movement and visual clears emit no extra telemetry. No score rules, missions or save schemas change.

## Score boosts and clear rewards

Every clear raises a points popup from the cleared rows, and the score counter catches up smoothly. Double clears use cyan rewards, triples use larger violet rewards, and four rows trigger gold **NEON SURGE**, a slow six-second rim light, an ascending chord flourish and four bars of syncopated drums. No rapid flashes or camera shake. Independent sound/music switches, effects-off and reduced-motion preferences remain effective; points and the countdown stay readable without animation.

| Rows in one clear | Boost for subsequent line clears | Active play time |
| --- | --- | --- |
| 2 | 2× | 10 seconds |
| 3 | 3× | 20 seconds |
| 4 | 4× | 30 seconds |

A clear uses the multiplier already active, including its level, combo and back-to-back bonus; it then awards its new boost. Drop points stay unchanged. Equal tiers refresh, higher tiers upgrade, and smaller clears neither downgrade nor extend a stronger boost. Timers freeze on pause (including account/settings menus or leaving the tab); a new run resets them. The HUD shows remaining active time.

Run format v2 adds a strictly validated boost to the existing save envelope (schema 1). Loading v1 migrates the run with no boost and preserves board, points and bests. New checkpoints persist the exact remaining duration and always resume paused. Shared save SDK 0.4.1 introduced that matching contract; older immutable releases remain available and reject unsupported v2 boards. Deploy the compatible Functions contract before the game.

Existing personal/account highs remain historical score floors in the same modes. This is an explicit migration of the casual point record: v2 adds bonus opportunities without changing the meaning of existing points. Public scores remain player-reported, not verified competitive records. Reset still clears the boost with progress and preserves the account's all-time highs.

Analytics assessment: existing consent-aware `game_start`, `game_end` (final score) and foreground `game_play_time` cover these rules. Clears do not introduce per-action analytics or send board contents. All validation uses local demo accounts with production collection disabled.

## Journey saves and validation

All modes now use run format **v5** inside the existing schema-1 save envelope and pin immutable save SDK **0.16.0**. The bounded format adds both cooldowns (0–3), the bullet-time latch, the current turn’s starting board and one previous turn; nested history is forbidden. Legacy v1–v4 saves remain readable, with ready abilities and no fabricated undo history. It retains the level, banked score/lines, multi-row and four-row counts, mission completion and bonus-play choice, and preserves `entryStage` for the freely chosen starting world. The shared contract in `functions/src/contracts/neon-stack-journey.js` accepts only stages 1–3, requires zero bank at the entry stage, and counts only completed missions since that entry when validating a later bank. Legacy v3 journeys restore with entry stage 1 and preserve their earned progress; immutable older clients reject v5 rather than overwriting it. Deploy the compatible Functions contract before publishing this client. Current mission state remains one coherent board; conflicts merge only independent personal bests. A pending completion screen restores as a pending choice; an active board restores paused.

Classic v1/v2 runs and their three-key best records remain accepted. New saves add a separate `journey` best; older clients reject the expanded shape and preserve it. A valid legacy write cannot reduce the account's journey best. Journey scores continue to checkpoint automatically to the casual `neon-stack-journey-v1` points board, separate from classic rankings. This explicitly expands the permitted starting world for that points metric: skipped missions award no points or clears, previous records remain historical floors, and switching worlds checkpoints the old run before replacing it. Confirmed account progress reset erases the board and journey while retaining all four account bests. Account deletion removes private and public records.

Analytics **0.5.0** adds the bounded journey mode, `level_start`, `level_complete`, and explicit `level_choice` events. Level IDs are integers 1–3; choices are next, continue, retry or finish. Starting directly in a chosen world emits one `game_start` and a `level_start` for that actual world; a confirmed replacement ends the prior run with `quit`, and cancellation emits neither. There are no per-drop events, identities or board payloads. The timer excludes completion choices, menus, pauses and hidden tabs. A retry after a failed attempt starts a new game session; ordinary advancement and bonus play continue the existing session.
