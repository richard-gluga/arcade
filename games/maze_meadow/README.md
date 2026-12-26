# Little Maze Meadow

Look & explore — Follow the little paths. Let’s find the picnic!

Follow the little paths. Let’s find the picnic!

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.maze_meadow.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/maze_meadow/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/maze_meadow
```

---

# Little Maze Meadow

A gentle activity-book maze game for little children and adults. Choose a friend and guide them from the upper-left clearing to the picnic basket in the lower-right clearing. Three gentle modes are untimed; Maze master adds a timed chase, and Midnight maze adds darkness, a fading torch and short creature pursuits. There are no purchases or compulsory accounts.

## Play

Choose Tiny paws (4 × 4), Meadow stroll (6 × 5), Trail finder (9 × 7), Maze master (12 × 9), or Midnight maze (14 × 11). Every new maze receives a fresh cryptographic seed. The growing-tree generator creates a connected maze with exactly one solution; candidate selection keeps early Tiny paws routes short. A saved seed reproduces the exact maze.

Selecting a different difficulty makes the large Play button start a fresh level-one maze in that difficulty, with the selected friend and no extra confirmation. Earned points, picnic records and stickers remain. The smaller Continue button explicitly names the saved difficulty and friend and preserves that exact maze. Returning to the title, reloading or applying a cloud save highlights the saved run's difficulty. Automatic next mazes keep the difficulty of the newly started run.

Every four levels, the next maze grows by one row or column. With automatic play enabled, Tiny paws stops growing at level 17 (6 × 6) and keeps generating fresh small mazes. Other trails, and manually advanced Tiny paws, can grow to 20 × 16; new layouts continue at the cap. Daisy Meadow, Peach Orchard and Bluebell Garden rotate every four levels. Manual results offer another maze at the current level or a return to the difficulty selector.

- Arrow keys / W A S D, held direction buttons, tapping along straight paths, or dragging through connected passages move your chosen friend. H gives an unlimited hint. Escape pauses.
- A tap follows a straight corridor until a wall or the selected cell. It never automatically solves corners or crosses walls.
- Each step eases between cell centres over 130 ms. Quick taps catch up along the confirmed passages without cutting corners. In Midnight, the held torch and halo travel with the friend, and the cone sweeps through the shortest turn over 170 ms, including turns against walls. Motion pauses with play; reduced motion, restored saves and completed/caught scenes settle directly at the saved grid position and facing. These visual transitions do not change movement speed, collisions, rewards or saved progress.
- Golden hint dots reveal the next few steps toward the nearest missing star, then toward the basket once all stars are found. Footprints help with backtracking and can be hidden in Settings.
- Title, play, pause, help, settings and results stay inside the viewport. Small menus can scroll internally. Native fullscreen is offered when available.

Tiny paws and Meadow stroll leave soft blue-green pawprints along the player's actual recent route. Each step stays clear for five seconds, then fades away over 45 seconds in Tiny paws or 30 seconds in Meadow stroll, measured from the step. Only active foreground play ages the trail; menus, the title screen, account UI and unfocused/hidden windows preserve it. Backtracking refreshes a passage's prints and their direction without stacking them. Walls and hints never create footprints. Trail finder and Maze master retain their visited-cell footprints.

The saved **Show footprints & trails** preference hides either kind. With reduced motion, older easy-mode prints fade with subsequent successful steps instead of animating while idle. Recent prints are bounded transient artwork: new mazes, reloads and account changes start a clean trail, while returning from the title screen to the same maze preserves it. Visited cells and all existing progress still save normally; no new save fields, score rules or analytics events are needed.

## Continuous play and a full-screen meadow

The garden fills the viewport with a compact picture HUD, large arrow controls, a butterfly hint and optional home/settings controls. The former branded header, explanatory sidebar, boxed play area and footer are gone during play. Shared Account, Friends and Privacy launchers stay off the active play surface; the native Account menu is available through pause or settings and on the title screen. Native fullscreen is available from Settings and contains all game and shared overlays.

**Tiny paws and Meadow stroll play continuously by default.** After one Play tap, every picnic settles immediately, celebrates for 3.8 seconds of foreground time, and starts a fresh maze with the same friend. No confirmation, missing-star question, reward claim or Next click is required. A large triangle can skip the celebration after a short gesture guard; the pause control freezes it. Backgrounding, focus loss, game menus and shared account/leaderboard overlays suspend the transition. Starting another trail, going home, resetting or switching identities cancels it. Held movement cannot carry into the next maze. Restoring a completed maze shows its existing reward and advances without awarding anything twice.

Tiny paws grows to a maximum 6 × 6 under automatic play; the next new maze also returns larger existing Tiny paws runs to that size. Other modes retain their original size rules. After 3.5 seconds without a successful step in Tiny paws, a butterfly and a few dotted steps point toward a missing star, then the picnic. The guide never moves the character or crosses walls. Settings can independently disable automatic advancement and the butterfly guide; both preferences are saved on the device alongside the existing sound and trail choices.

Each picnic earns a sticker in a twelve-design meadow book: sun, flower, butterfly, berry, rainbow, bee, mushroom, cloud, ladybird, acorn, moon and star. Further picnics add counted copies. Every 250 earned points adds a golden ribbon. Stickers and ribbons derive from existing saved picnic and points totals, so older earned progress counts, collections follow cloud saves and reset with gameplay progress, and viewing/reloading a reward cannot mint another. Signed-in retained best scores remain separate from resettable collections.

Pickups show a larger visual reward; finding every star gives the friend a golden crown. Picnics add a sticker fanfare, a large sticker and friend portrait, flower/star confetti and a visual next-maze indicator. Reduced motion removes the animated bursts and confetti. Existing point rules remain **25 per star, 10 per picnic and 100 for every star before finishing**. No new save contract, score board, immutable SDK or backend rollout is needed.


## Midnight maze: the fading torch

The fifth, extra-hard difficulty starts at 14 × 11 with seven optional stars and the winding-path generator. The board is pitch black outside a directional torch cone. Arrow keys, WASD and touch controls turn the torch, including when a hedge blocks movement; holding a direction runs. Light spills at least one square beyond nearby hedges, fading out within 1.65 cells of the first wall or corner. Brightness falls smoothly with distance, and the beam has soft edges. Total torch range still caps the glow, including the exhausted ember. Stars, sprites, hints, scenery and the picnic stay behind the same darkness mask. The small halo around the character keeps their position readable. The hint button explains the torch instead of revealing hidden routes. Controls stay visible outside the board.

The torch burns brightly for 120 seconds, adding 0.4 seconds per extra maze cell as levels grow (up to 186.4 seconds). It then fades continuously over 30 seconds: the cone narrows, its reach shrinks from 4.5 cells to 0.85 cells and illumination falls to a faint 16% glow. An exhausted torch does not end the run; finding the picnic in the dark still wins. The HUD distinguishes the remaining burn time, fade time and final ember. There is a lower, slower variation of the original melody and a gentle torch-fade cue. Saved mute, independent volumes and reduced-motion settings still apply.

Three sleepy shadow sprites are seeded along the maze away from the start. Coming within three connected steps wakes one with a visual/audio warning and a 1.2-second head start. It then follows open passages for eight seconds, stepping every 500 ms initially (gradually reaching 350 ms), before resting in place for twelve seconds. Player held movement remains faster at 145 ms. Sprites cannot pass through hedges. Contact with an awake sprite ends the attempt; contact during its waking warning or rest does not. Retry creates a fresh same-level maze with full torch time and sleeping creatures while retaining earned rewards. Reaching the picnic settles immediately, even with stars left.


## Maze master: Bramble’s chase

New Maze master runs use a distinct seeded generator that selects longer, winding solution paths with more side junctions. The board still grows gradually and remains a connected maze with reciprocal passages. A visible countdown allows 90 seconds initially, plus 0.4 seconds per additional cell as mazes grow (up to 174.8 seconds). At ten seconds a quiet cue and message warn the player. At zero, Bramble, a fluffy purple creature, enters and waits three seconds before following the shortest open route to the player. Bramble usually enters at START; if the player is nearby, a distant clearing gives them space. It never crosses hedges or appears on the player.

Bramble takes one step every 700 ms, gradually reaching 550 ms at later levels; the player’s held movement stays faster at 145 ms per step. Contact from either direction ends the attempt. Game over blocks movement and offers **Start again**, creating a fresh maze at the same level with the same friend, a full countdown and uncollected stars. Earned total points and picnic records remain; capture grants no picnic or all-stars bonus. Reaching the picnic first ends the chase. Stars remain optional, and hints remain free.

Only active foreground play advances the challenge. Pause, help, settings, title, account overlays, hidden/unfocused windows and finished/caught runs freeze it. Progress is staged every active second and at movement, menu, background and terminal boundaries. Reloading or switching devices retains the countdown, pursuer location, next-step delay and caught state; being away never advances the clock. Version-1/2/3 saves migrate with `challenge: null`, preserving their exact existing untimed maze, stars and records. The next newly generated expert maze adopts the challenge. The version-4 migration preserves cumulative picnic/points metrics and prevents old clients from overwriting new state.

## Five meadow friends

Choose **Pip the fox**, **Clover the bunny**, **Biscuit the puppy**, **Mochi the kitten**, or **Poppy the panda** before starting a trail. All five are available immediately and use the same movement, star rewards and difficulty rules. The title preview, selector portraits, maze sprite, companion card, result portrait, help and announcements use the chosen friend. Original canvas drawings share one renderer in `dist/characters.js`; no extra image downloads or runtime services are required for the characters.

Each run saves its character. Next maze and fresh maze at the same level keep that friend. Choosing a different friend on the title screen prepares a new trail; Continue clearly names the saved character and preserves the unfinished maze. Account changes clear the previous account's pending choice. Versions 1 and 2 migrate to Pip without changing the maze, visited cells, collected stars, points or picnic totals. Version-3 saves reject unknown character IDs and older clients cannot overwrite them.

## Star adventures

Every new maze has 3, 4, 5, 6 or 7 twinkling stars, depending on the starting difficulty. Walking over a star gives **25 points** immediately; reaching the picnic gives **10 points**. Finding every star before finishing adds **100 bonus points** and a Star explorer badge. Pickup sparkles, gentle chimes, a live star counter and a result breakdown make rewards visible. Hints are unlimited and never reduce points.

Stars are optional. In the default automatic Tiny paws / Meadow stroll flow, arriving at the picnic completes the maze immediately, even with stars left. In manual play and the two harder modes, arriving with stars left opens a choice to keep exploring or enjoy the picnic with the points already earned. The choice and maze can be resumed after a reload. Star positions use an independent seeded random stream, preserving existing maze layouts. The generator excludes the picnic cell and every clearing accessible only through it; all stars can be collected before the finish. Tiny paws has at most two-cell detours from the direct route.

Collected stars and points persist after each pickup. Backtracking, reloading and reopening a finished maze cannot award the same star or completion bonus twice. Old version-1 saves retain their exact trails and picnic totals; their current maze stays starless, and stars begin in the next maze without retroactive awards.

## Audio and artwork

Original vector/canvas artwork includes Pip, picnic blankets, baskets, hedges, flowers and butterflies. No external image service or runtime image dependency is needed. The included DM Sans font retains its OFL licence.

The storybook graphics pass adds shaded character coats, soft highlights, layered leafy hedges, quiet paper paths, polished gold stars and a woven picnic basket on a checked blanket. A small player ring and a row of filled/empty stars clarify position and collection progress. The title illustration uses the same maze and character artwork. Flowers stay outside the paths; leaf detail is removed on small cells and background decoration scales down on phones. Short landscape views give more space to the maze. Text, buttons and selected cards have stronger contrast and clear edges.

Detailed scenery is cached per maze/theme/resize; only characters, stars, trails, hints and brief pickup effects redraw each frame. Reduced motion keeps the play canvas static while idle. The graphics pass changes no maze generation, movement rules, save schema, score rules or analytics events. It needs no new shared SDK or backend rollout.

An original 64-beat procedural melody combines soft bell notes, harmonics and changing bass/chord accompaniment. Walking, hints, buttons, star pickups, the final star, the ten-second warning, Bramble’s arrival, capture and picnic success have separate restrained cues. Music begins only after an interaction, ducks in menus, and suspends while hidden, unfocused or in shared account/social/leaderboard UI. Master mute and independent music/effects volumes persist in `maze-meadow:preferences:v1`; gameplay reset retains them. Reduced motion respects the system preference and a saved override.

## Saves, scores and analytics

`functions/src/contracts/maze-meadow.js` is the canonical schema-1 contract accepting inner versions 1–5, with explicit migration to version 5. `npm run build` copies it into `dist/contract.js`; the build never removes authored assets. It validates one of five character IDs, a bounded mode, level, seed, position, unique visited-cell list, completion flag, bounded star positions and collected subsets, five independent picnic totals, and a total-points counter capped at 1,000,000,000. Hard runs additionally save a bounded countdown, Bramble cell, next-step delay and caught flag. Visual animation and device preferences stay out of cloud state. Unsupported versions remain preserved.

The game supplies its current version-5 validator and merge adapter to the shared immutable SDK. Saves **0.71.0** supplies one native Auth instance, the account menu, UID-isolated progress, immutable retry queues, explicit cloud/guest conflict choices, revisioned resets, retained bests and leaderboards. A successful step stages progress; star pickups, capture and completion checkpoint scores before a new maze can replace it. Identity transitions clear active input and old-account state. Reset writers remain stopped until reload, including on failure. The explicit fallback guest key is `maze-meadow:guest:v1`; shared-origin storage is never cleared.

Five versioned, player-reported boards retain picnic counts independently for Tiny paws, Meadow stroll, Trail finder, Maze master and Midnight maze. A sixth board, `maze-meadow-points-v1`, retains earned total points. The original picnic rules and primary board stay unchanged. `createGameScores` samples active foreground play and maze completions, independently of optional analytics. Account bests survive progress resets; account deletion removes them.

Analytics **0.73.0** registers only the five difficulty modes and existing `game_loaded`, `game_start`, `game_end`, `game_play_time` and approved `feature_used` events. Starts follow actual new-maze creation, completed/quit ends reflect real outcomes, and restoration is not a new start. The star, character and fading-trail expansions need no new event: real maze starts, ends and foreground play cover them. The hard challenge also reuses these events: capture sends one `game_end` with `lost`; retry sends a real new start. Countdown values and pursuer positions are never sent. Previewing characters is not a run start; character names and selections are not sent to Analytics. Star locations, pickups, points, bonuses, pointer positions, maze seeds, paths, hints, save state, identities and free text are never sent. Menus, identity changes, hidden/unfocused tabs and finished mazes are excluded from active time. Collection defaults on, respects shared opt-outs, and uses local capture rather than production collection in demo builds.

## Development and verification


```sh
npm --prefix kids-games/maze-meadow test
npm --prefix kids-games/maze-meadow run check
npm --prefix kids-games/maze-meadow run test:browser
npm --prefix kids-games/maze-meadow run test:cloud
```


The demo cloud suite uses disposable profiles and real guarded callables to check new-device restoration, automatic star-score projection before completion with analytics declined, cross-device pickup restoration, offline retry/reload, account isolation and reset-retained picnic and points records; it cleans up test accounts. Production cloud behaviour requires the new backend contract and board registry before the game is released.

Verified on 2 November 2026: 2,257 platform/game unit tests, all 88 shared account backend tests, and all 47 shared browser checks (41 in the main browser pass and six focused reruns after updating the new-game fixture and correcting the test working directory). The game-specific browser and real demo cloud suites passed. Additional checks exercised the maximum 20 × 16 maze on a 320px phone, resizing/fullscreen, unavailable audio, and blocked shared services. The game dry run, scoped upload check and full arcade upload check passed; all candidates remained unpublished and live Hosting was unchanged.

The star expansion additionally passed all 12 game unit tests, all 306 root tests, desktop/phone browser playtests (including isolated pickup audio), the real demo cloud suite, all four shared leaderboard browser tests, and the scoped upload check. All six automatic-score adapters passed across the initial run and a focused Fuse Garden rerun; its existing test needed to wait for artwork readiness before starting play. The upload check preserved all 3,617 other live files and Hosting settings without publishing. Stars and points remain independent of analytics consent.

The five-character update passed all 14 game tests and 306 root tests, the original browser/audio checks, the star regression suite, the dedicated character browser suite and the real demo cloud suite. All five friends were played to completion with desktop or phone controls; checks cover visible portrait/landscape selection, accurate names/portraits, Continue isolation, next-maze and shuffle retention, version-1/version-2 migration, offline and cross-device restoration, identity isolation and the guest fallback when shared services are unavailable. The scoped upload check passed without changing the live release. The current local preview uses port 4175 because 4174 was occupied by another process.

The graphics update passed the 14 game tests, syntax/assets/SDK checks, all existing play/star/character browser suites and the focused renderer suite. Checks include each garden palette, a 20 × 16 maze on a 320px phone, portrait/landscape controls, dock and privacy-label bounds, pixel-stable reduced motion, resize hit testing and audio lifecycle. The local headless foreground sample measured 16.7 ms median and 16.8 ms p95 frame intervals; this is a local check, not a device-wide performance guarantee. Scenery and input stayed aligned after resizing. Screenshots remain in the ignored local QA folder. No release was published for this graphics pass.

The fading-trail update passed all 18 game unit tests, syntax/assets/SDK checks and the complete game browser suite. Focused checks cover both easy modes, timed fading and expiry, actual keyboard/touch routes, backtracking, walls and hints, pause/focus/title suspension, reduced-motion stability, the visible trail toggle, reload, new-maze reset and restored guest play with shared services unavailable. Desktop and 320px/390px phone screenshots were reviewed locally. Scores, collected stars and saved progress stayed intact. No release was published.

The hard challenge passed all 24 game unit tests, 306 root tests, syntax/assets/immutable SDK checks, and every game browser check across regression and focused runs. Across 100 level-one seeds, mean solution length grew from 36.18 to 64.50 cells, turns from 21.12 to 40.38, and side junctions on the solution from 8.72 to 9.58. Tests cover connected paths and reachable stars, warning/spawn timing, safe spawning, pursuit through passages, capture from either direction, pause/blur/account isolation, completed-run safety, save migration, game-over reload, and fresh retries without erasing earned points. Actual browser audio confirmed the chase cue is non-silent and unclipped. A movement touch can no longer activate a newly opened result button on release. Desktop, 320px/390px portrait, short landscape and maximum-size maze screenshots were reviewed; both game-over choices fit in landscape.


## Publication





The continuous-play update passed 27 game unit tests, syntax/assets/SDK checks, the original game browser suites across regression and focused runs, and the additional continuous-play suite. Checks cover three consecutive no-menu advances, optional missed stars, all-star bonuses, one-time stickers, audible unclipped fanfares, automatic guidance, held-input isolation, foreground-only celebration timing, account/menu/blur suspension, device preferences, native fullscreen, reduced motion, 320px/390px portrait and short landscape layouts, the 6 × 6 cap and unavailable shared services. The manual game-over overlay was compacted so both choices fit in landscape.

All three real demo cloud suites passed, including automatic advancement while offline, reload and durable retry, automatic score delivery before a run is replaced, cross-device sticker restoration, cancelling pending celebrations on UID changes and restoring a completed run without duplicate rewards. Temporary demo profiles were removed. The new client remains compatible with the live version-4 backend and existing SDKs.

Release checks also passed all 307 root tests, all 88 shared account backend tests and all 49 shared browser checks. The account command was interrupted with exit 143 after the backend suite and 35 browser checks; the remaining 14 browser checks passed separately in fresh demo emulators. The scoped upload check staged 43 Meadow files, removed none and preserved all 3,660 other live files and Hosting settings.


The difficulty-selection fix reproduced the reported failure before changing the client: selecting Maze master and pressing the prominent Play action resumed an existing Tiny paws maze. Play now follows the new difficulty, while explicit Continue keeps the saved maze and restores its selection. Difficulty controls also restore from guest/cloud saves and follow identity-loading and overlay guards. All 27 game tests, 307 root tests, syntax/assets/SDK checks, eight browser suites and three real demo cloud suites passed. Focused regression checks cover every difficulty's dimensions, star count and challenge state, fresh level-one generation, retained rewards, reload, explicit Continue, automatic advancement, cancelled celebrations, lifecycle events, keyboard/touch input, fully reachable desktop/phone actions and unavailable shared services. Demo cloud checks additionally verify mode selection across identities and durable difficulty changes without losing earned scores. The final scoped upload check preserved 3,660 other files and all Hosting settings.

The difficulty fix was published on 2 November 2026 from `384d3f338e4634f69d2ca4f2a24e9d1a25abd201` as Hosting version `db300e84db45013c`. The verified game-only release contains 43 Meadow files and preserves all 3,660 other files, the arcade index and Hosting settings. Live desktop, 320px portrait and phone-landscape checks passed every difficulty's maze dimensions, stars, timer visibility, level-one start, restored selection and explicit Continue, plus exact app/style hashes and viewport bounds. Smoke browsers declined analytics and used guest play only; no production accounts or leaderboard scores were created. The shared Hosting lock was released after verification.

Midnight implementation checks passed 33 game unit tests and 307 root tests. All nine game browser suites passed, including real darkness pixel checks, facing at walls, fading/audio, pause/account/blur suspension, saved capture/retry, escaping a bounded chase, optional-star victory, next-level retention and narrow-phone/landscape play. The maximum-record graphics fixture was extended for the fifth mode. All four real demo cloud suites passed: version-5 explicit import, exact cross-device torch/facing/pursuit state, offline retry, automatic night/points projection with analytics declined, identity isolation and reset-retained bests. Local screenshots and test output remain ignored. Production publication is recorded below after verification.

Shared release validation also passed all 88 account backend tests and all 49 shared browser checks across the main run and a focused four-test leaderboard rerun. The only initial browser failure was the old five-board expectation; it now checks six boards and the Midnight option explicitly. All six shared automatic-score adapters passed with analytics declined. The intercepted production analytics checks and all six existing game adapters passed without sending production traffic; the Midnight browser also verifies one bounded start/lost event and audible, unclipped night music. Existing immutable artifacts were retained.

Midnight maze was published on 2 November 2026 from `55e173d2f8e4cd03e7391668b9a0655d69138213`. All twelve affected save/account/leaderboard/deletion Functions were verified ACTIVE; thirteen unselected Functions were unchanged. Shared artifacts were released as Hosting version `afc918db71e7c8f6` before the game. Game Hosting version `fede011ad6547db6` verified 60 Meadow files and preserved 3,676 other files and unrelated settings. Live desktop, 320px phone and phone-landscape checks verified changed-asset hashes, the five-mode picker, seven stars, actual pitch-black masking with a visible torch, timer pause, saved selection, victory after torch exhaustion, next-maze reset and capture/retry. Smoke browsers declined analytics, used only guest state, and created no production accounts or leaderboard records. Both Hosting leases were released after verification.


The softer-torch refinement passed all 33 game unit tests, asset/contract/immutable-SDK checks and all nine browser suites. Rendered checks on desktop, 320px portrait and phone landscape confirmed visible light a full square beyond a nearby wall, gradual distance and wall-spill falloff, black distant cells, and the unchanged tiny exhausted ember. Screenshots were inspected; a four-times CPU slowdown measured a 17.1 ms p95 for light-field rebuilds and 11.1 ms for cached draws. The small light field is cached between movement, turning, resize and 100 ms fade steps. This is a rendering change: existing saves, scores and analytics lifecycle events remain sufficient; no new telemetry, schema or immutable SDK release is needed.

The movement refinement passed all 38 game unit tests, asset/contract/immutable-SDK checks and all ten browser suites. Confirmed steps traverse their passage segments through rapid taps and reversals; torch rays use the moving character's fractional position and eased heading. Tests cover intermediate positions, shortest turns, paused/resumed motion, reduced motion, restored runs and exact endpoints. Live-rendered local checks captured the beam sweeping through a diagonal heading at a blocked wall, plus keyboard/touch steps on desktop, 320px portrait and landscape. Screenshots were inspected. A 120-frame movement/turn benchmark under four-times CPU slowdown measured 9.2 ms median and 11.3 ms p95 drawing time. Interpolation stays transient and uses existing lifecycle/score events; no save fields, backend or immutable SDK changes are required.
