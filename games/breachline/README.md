# Breachline

An original, single-player WebGL2 action strategy game by Open Slop Arcade.

## Visual brief

After the opening flyover, find the ivory hull with its yellow recognition stripe, follow the gold diamond up the cracked highway, then read the red sentries between the barricades. Look for the instant recoil of the long gun and dust rolling off the tracks. The gate approach is the reference for scale and the two fuel racks for peak impact contrast.

Frame a grounded alpine battlefield in late afternoon. Layer fractured granite, irregular evergreen branches, sunlit grass, worn asphalt and weathered concrete. Cast shadows to screen right. Separate warm direct sunlight from cool reflected light, and keep optical bloom tight enough to preserve the sight picture. Use chamfered plating, black chevrons, cool glass and warm muzzle flashes. Keep red for threats, ice blue for systems and marigold for orders. Avoid floating labels on every soldier. Heavy condensed type carries the orders, with tabular numerals on instruments.

Give each route a recognizable silhouette. Use cranes and striped quays in the port, illuminated towers in the city, hangars along the runway and cold stone in the glacier passes. Cut away foreground rock over the hull. Let the suspension settle after braking and leave scorched rubble where a building falls.

The orthographic camera holds the hull near centre. At 1280 × 960 keep the middle 900 × 640 clear for sight lines, with orders and radar above and hull and hardpoints below. Aim for a 135–180 px tank, 35–50 px infantry and buildings up to 220 px. A 1920 × 1080 window adds flank space. Short and portrait frames rearrange instruments.

Use original, instanced 3D geometry for all playable subjects, jointed weapons and articulated legs. Build the Vanguard around a long sloped glacis, low swept turret, a single dominant cannon, exposed road wheels and recessed optics. Keep its paint chipped at edges and split large surfaces with inset panels, maintenance hatches and field gear. Read the enemy through swept, dark armor and lit sensor strips. Stage the same meshes up close on a floodlit maintenance deck. Blend detailed local materials over a seeded terrain map. Aim for 60 FPS, with a performance setting that reduces scene resolution while preserving native instruments, warnings, aim and contact shadows. Check the gate approach and fuel chain in both formats.

For Black Sites, keep the gold order diamond in the pilot’s sight line. Four low lamps mark a drive-through objective. Reserve violet for cipher cases and show the same color on radar. Reveal the chassis first through a cyan plan view on the research screen. Distinguish the four separated track pods and plow, swept skimmer nacelles and articulated four-legged drone carrier at combat zoom. Reuse the actual chassis and weapons in the garage, on patrol and during the recovery fights.

## Launch

Serve the repository root with `python3 -m http.server 8000` and open [Breachline](http://127.0.0.1:8000/games/breachline/). Use a modern browser with WebGL 2 and hardware acceleration enabled. The source game uses the public arcade SDK two directories above it. The local release copy in `build/dist/Breachline.html` embeds the modules, fonts, artwork, score and licenses for direct offline play.

Choose **Campaign → Training** for eight hands-on exercises with stock vehicles. Training leaves campaign progress alone.

Start the evacuation with **Campaign → Breaker Pass → Deploy**. Destroy the gate gun with Vanguard or use Jackal to cloak and hack it. Capture the landing zone and stay within 13 meters while the uplink connects. A friendly gate gun speeds up the link. Call down a fresh hull for a 250 CR bonus, cut power at the turbine and breach the command center. Each sector has its own medal time on the war map.

## Controls

On a laptop, drive with **WASD** and tap **R** once. The turret tracks a nearby enemy and fires the primary weapons when lined up and in range. The cyan sight shows the current lock. The weapon panel shows whether auto fire is on. Tap **L** to cycle targets and **K** to use the secondary group. Auto fire pauses while cloaked or holding the hack key. Tap **R** again to switch it off. Clicking a mouse button in battle takes over aiming and switches off auto fire.

| Action | Keyboard and mouse | Standard gamepad |
| --- | --- | --- |
| Navigate and drive | WASD or arrows | Left stick or D-pad |
| Aim turret | Mouse | Right stick |
| Primary and secondary | J and K or Z and X with assisted aim, or left and right mouse | R2 and L2 |
| Toggle automatic primary fire | R | — |
| Cycle target | L | — |
| Active abilities | Q and E | L1 and R1 |
| Boost or jump | Space | Bottom face |
| Hack | Hold F | Hold left face |
| Swap on a captured pad | 1, 2, 3 | Top face cycles vehicles |
| Signal convoy | G | Select |
| Confirm and back | Enter and Esc | Bottom and right face |
| Pause | Esc or P | Start |

On touch screens, drag on the left to drive and on the right to aim and fire. Tap or hold the contextual buttons for the other actions. Landscape provides more lateral visibility. Settings includes screen or tank steering, corner assist, music, effects, camera shake, graphics, field tips, larger instruments, radio, flyovers and RG477V or Xbox lettering.

## Operations

Each theater opens with one sector, splits into two routes, then converges on a fourth sector and a boss. The two optional routes influence neighboring defenses. Completing an intel sector unlocks the regional countermeasure forecast. Select a cleared sector for stackable contracts. In Iron Tide, extract after any wave or take an upgrade and keep fighting with your surviving hull integrity.

- The primary goal is marked in gold. The charge rings show time to impact. Orange cables connect Directorate assets and cyan tethers link the Aegis network. Cut power to silence high-energy defenses and slow production.
- Hacking a turbine starts a four-second fuse. A factory sends three units to fight for you. Turrets change sides for 30 seconds. Refineries supply salvage and concealment. Recon and APC hulls halve channel time.
- Clear enemies within eight meters of a landing zone and hold position for 1.7 seconds. Swaps take four seconds. Each chassis keeps its own hull and shield damage.
- Close kills, streaks, crushing infantry and successful hacks earn promotions. Momentum starts to decay seven seconds after the last qualifying action. Keep frontal plates facing enemy fire.
- Switch vehicles, weapons, actives and modules in Strike Bay. Every build must fit tonnage, reactor and thermal caps. Weapon mastery unlocks mod slots at ranks three and seven. Exotic mounts come from ace and boss bounties. Each set of three medals unlocks another finish until all five are available.
- Black Box Eject keeps all pilot XP, blueprints, scouted landmarks, mastery progress and 70% of salvaged credits. Progress is checkpointed after settlement and loadout changes. Esc pauses a live sortie in memory. Eject through the pause menu before closing the tab to retain the run's rewards. The standalone file and arcade site use their own browser storage. Browsers that block storage can still play for the current session.

## Black Sites and research

There are 15 campaign sectors, nine optional Black Sites and the endless Iron Tide. Clear Breaker Pass for the first branch. Each later branch opens after clearing the first sector in that theater or recovering the previous prototype. Open **Black Sites** on the main menu or campaign map.

| Theater | Field assignments | Research |
| --- | --- | --- |
| Iron | Rescue three rail crews and sabotage a forge | Heat sink and the heavy Rivet gun |
| Obsidian | Intercept transmissions and race a fuel clock | Ghost relay and the light Razor fan |
| Aegis | Ground lightning and attack a shielded port | Flux loop and the Gravity well for medium or utility sockets |

- Read the cipher clue in either field briefing. Drive through the violet case and finish or eject. The case is retained even on a loss. Clear both field assignments to access the classified mission. Disable its prototype, then hold at the wreck to earn a permanent chassis.
- First clears grant two bonus blueprints. Develop a weapon or protocol in **Research**. One protocol applies to all three equipped vehicles. Switching between developed protocols is free. Recover all three prototypes to claim Phoenix.
- Select **Strike bay → Change chassis** to deploy a captured vehicle. Use **Armament** to install developed weapons. All ten chassis and seventeen weapons use the existing budgets and mastery rules.

## Implementation

The browser version uses JavaScript and a purpose-built orthographic WebGL 2 renderer. The simulation runs in 1/60-second steps. A grid search routes ground units around intact structures and water, and rebuilds after structures fall. Each campaign sector has a road plan, deployment points, terrain and mission-specific landmarks. The game generates the meshes and terrain layout locally and loads the material atlas from the game bundle. It uses no remote assets, third-party analytics, billing or ads.

| File | Responsibility |
| --- | --- |
| `data.js`, `field.js`, `sectors.js` | Vehicle and equipment tables, map construction, route search and deployment |
| `vault.js`, `blacksites.js` | Campaign branches, research requirements, objective interactions and prototype encounters |
| `battle.js`, `combat.js`, `operations.js` | Steering, abilities, enemy simulation, hacking, damage and objectives |
| `gpu.js`, `lighting.js` | Instanced drawing, shadow maps, material response, contact shading and antialiasing |
| `meshes.js`, `armor.js`, `scene.js` | Mesh generation, vehicle assemblies, fortifications, water, vegetation and road markings |
| `clouds.js`, `math.js` | Procedural smoke and fire, camera projection and spatial helpers |
| `hud.js`, `menu.js`, `style.css` | Native-resolution instruments, theater map and garage |
| `main.js`, `controls.js`, `sound.js` | Browser lifecycle, gamepad polling, touch, keyboard and mix |
| `progress.js` | Validated saves, merge rules, rewards and high score |

## Artwork and audio

All original game work is credited to Open Slop Arcade. The cover comes from an ImageGen illustration requested as a widescreen graphic military science-fiction painting of an ivory and marigold tank at sunset, with a dark alpine cliff on the left, cyan optics, twin VTOL escorts, gravel and orange sparks. Text and menu controls are separate live elements. The second ImageGen brief requested a square grid of four equally sized, top-down material studies under even light. The four surfaces are alpine meadow, cracked unmarked asphalt, fractured granite and scuffed gray steel. The shader projects the local WebP atlas over the meshes and blends soil with asphalt using the road map. All models use original procedural geometry. The five store screenshots are browser captures.

Full quality renders extra samples up to 1.55 times the canvas dimensions, with a 3.1-million-pixel ceiling on extra sampling. It resolves the result to the display canvas. The shadow map is 2048 × 2048, or 1024 × 1024 on Performance. A screen pass uses opposing depth samples for contact shading. Instrument and aim overlays stay at display resolution in both modes.

Sound generated the 96-second instrumental score from a brief for an urgent industrial breakbeat, analog bass, strings, low brass, metallic drums and quieter stealth passages. The browser copy has short entry and exit fades. Weapon, engine, alarm and interface effects use local Web Audio synthesis. Barlow and Barlow Condensed come from the repository's bundled fonts under the [SIL Open Font License](assets/Barlow-OFL-LICENSE.txt).

Sound also generated three original 48-second instrumental cues for the Directorate, the Lattice and high-pressure combat, plus 15 spoken lines for Kestrel. The original theme plays in the menus and Obsidian theater. The mix ducks music during transmissions and crossfades during combat. Radio captions stay visible when speech is disabled.

## Play checks • 1.4.0 • 2027-01-02

The 40 automated tests include legacy record upgrades, save merges, cipher persistence, research costs, loadouts, new weapons, vehicle abilities, objective completion and failure conditions. Old saves retain their sector and equipment indices. Iron Tide remains at index 15.

Desktop Chromium checks covered the nine new briefings, opening views and combat HUD at 1280 × 960 Full. A scripted keyboard run at 1366 × 768 Auto cleared Breaker Pass and Last Freight, collected a cipher, researched Heat sink and restored the progress on reload. A completed test profile exercised the full lab, three prototype loadouts and reloading. Simulated touch checks used 390 × 800 and 720 × 326 frames.

Driving and firing in Nine Lives at 1280 × 960 averaged 60 FPS over 240 frames per quality after a one-second warm-up. Full and Auto used native resolution, Performance used an 858 × 643 scene canvas. Median, p99 and worst intervals were 16.7, 16.8 and 16.8 ms in each run. Full, Performance and Auto had 145, 148 and 147 intervals above 16.67 ms, with longest streaks of five, four and four. None exceeded 20 ms. These short samples do not measure physical handheld performance or establish human difficulty.

## Play checks • 1.3.0 • 2027-01-02

Run `node --test games/breachline/tests/*.test.js` from the repository root. The 30 tests include the old rush route, fuel damage, the uplink, a complete training run, objective placement, legacy saves and timed medals. A scripted keyboard run in Chromium cleared Breaker Pass in 45 seconds and another completed all eight training steps without changing the campaign save. These runs establish reproducible routes. Human difficulty and full-campaign completion times remain unmeasured.

Desktop Chromium checks included all 15 campaign openings and Iron Tide at 1280 × 960 Full, combat at 1280 × 960 Performance with an 858 × 643 scene canvas, and the first mission and training at 1366 × 768 Auto. Simulated touch previews at 390 × 800 and 720 × 326 covered training prompts and touch controls. No physical handheld measurements were taken for this revision.

## Laptop controls • 1.2.0 • 2027-01-02

Desktop Chromium with ANGLE OpenGL ES and Mesa virgl on Radeon 780M ran the gate approach, auto fire, target cycling, manual takeover, pause, field manual and resume. The opening HUD was checked at 1280 × 960 Full, 1920 × 1080 Performance (1286 × 724 canvas) and 1366 × 768 Auto (native canvas). A 120-frame Auto sample while driving and shooting averaged 60.0 FPS. Median, p99 and worst intervals were 16.7, 16.8 and 16.8 ms. Of 71 samples over 16.67 ms, the longest consecutive group was four.

The offline HTML and sandbox both ran. Input tests used synthetic keyboard, pointer, touch and gamepad events, including pointer movement during a lock, a controller in slot two and phone previews at 390 × 800 and 720 × 326. Physical laptop trackpad ergonomics and handheld performance remain unverified. The 24 automated tests include the gate route, switching and losing targets, firing arcs, cloak and hack suppression.

## Verification • 1.1.0 • 2027-01-02

From the repository root run `node --test games/breachline/tests/*.test.js`, `python3 build/validate_repo.py` and `python3 build/build_catalog.py`. The automated suite exercises steering, damage, abilities, subversion, the complete landing-zone exchange, both victory routes at the first outpost, scenario resolution in all sectors, gauntlet continuity, ace adaptation, profile validation, save merging controller mapping, mesh normals, armor transforms and projection round trips. Objective tests for later sectors set up specific battlefield states. They do not establish human clear rates.

The browser checks used desktop Chromium via Playwright on Linux. The GPU route used ANGLE OpenGL ES with Mesa virgl on AMD Radeon 780M Graphics.

- Reviewed the title, tactical chart, all seven chassis in the garage, pilot tree, loadout changes, first drop, HUD, pause, settings, ejection and results. Tested the standalone HTML offline and the module build inside a sandbox allowing scripts and pointer lock with connect-src disabled.
- Matched Full and Performance scenes at 1280 × 960 and 1920 × 1080 with the standard orthographic camera. Checked the highway approach, turbine fight, Covenant stalker and Aegis carrier. Performance uses 67% per dimension for 3D and a smaller shadow map. The instrument layer stays at display resolution. Full retained crisper mesh edges. Auto was also exercised in live play at both sizes.
- Checked the HUD, pause, settings, back controls and deployment in 390 × 800 portrait and 720 × 326 landscape previews. Tested keyboard, mouse, simulated pointer touches and a virtual controller at a nonzero slot. The native controller and a physical RG477V remain unverified.
- Short desktop samples below use requestAnimationFrame intervals. The 120-frame runs started after a 900 ms warm-up and held assisted fire on the gate approach. The 900-frame run included moving and firing through the crossroads. Screenshots were taken outside sampling windows. The 16.67 ms threshold counts intervals rounded to 16.7 ms by the browser. The Full sample had one 33.3 ms interval. The two moving samples had zero and one interval over 20 ms.

| Quality | Viewport → canvas | Frames | Mean FPS | Median / p99 / worst ms | Over 16.67 ms / longest streak |
| --- | --- | ---: | ---: | --- | --- |
| Full | 1280 × 960 native | 120 | 59.5 | 16.7 / 16.8 / 33.3 | 76 / 3 |
| Performance | 1280 × 960 → 858 × 643 | 120 | 60.0 | 16.7 / 16.8 / 16.8 | 71 / 3 |
| Auto | 1280 × 960 native | 120 | 60.0 | 16.7 / 16.8 / 16.8 | 74 / 4 |
| Auto | 1920 × 1080 native | 120 | 60.0 | 16.7 / 16.8 / 16.8 | 73 / 4 |
| Auto, moving | 1280 × 960 native | 900 | 59.9 | 16.7 / 16.8 / 33.3 | 558 / 5 |
| Auto, moving repeat | 1280 × 960 native | 900 | 60.0 | 16.7 / 16.8 / 16.8 | 558 / 5 |

The first moving sample preceded the final aircraft mount and hit-flash adjustments. These measurements describe the desktop preview. Sustained handheld frame pacing, thermals, audio latency, physical button labels and external blind playtesting remain pending.
