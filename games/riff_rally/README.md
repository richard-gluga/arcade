# Riff Rally

Arcade racing · Vehicular combat — 5 planets · 15 circuits.

Riff Rally — zero-install open-source browser game on Open Slop Arcade.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.riff_rally.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/riff_rally/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/riff_rally
```

---

> Monorepo: develop this game here; use [the current deployment guide](DEPLOYMENT.md). The shared repository owns source, dependencies and publication.

# Riff Rally

A complete, original isometric combat racing game for the browser, inspired by the arcade racing classics of the 1990s.

Race **18 circuits across six planets** against Dusty, Viper, and Roadkill. Each race is three laps. Fight with ten vehicle-specific weapons, hit boost pads, collect supplies, and spend your winnings on ten distinct machines and sixty upgrade stages.

New players enter through an illustrated splash, choose one of five homeworld drivers with a passive driving bonus, then claim a free Hellcat, Dust Devil or Needle. Driver bonuses apply to every car alongside upgrades; use the driver badge on the home screen to switch for free. Existing careers keep their winnings, upgrades and fleet when choosing a driver. Original intro artwork and generation prompts are recorded in [art/intro-prompts.json](art/intro-prompts.json).

Click a driver's portrait to hear their own greeting and voice; click again to replay. Greetings include subtitles, lower the music while speaking, and follow the sound/effects volume controls. The five voices are bundled for playback without a speech service. Regenerate them offline with [scripts/render-driver-greetings.py](scripts/render-driver-greetings.py), using the dialogue and voice casting in [src/driver-greetings.json](src/driver-greetings.json).

Your chosen driver now reacts during races in that same voice: settled overtakes, taking the lead, damage, recoveries, jumps and finishes. Nearby rivals occasionally open a short radio exchange, and your driver answers after their line ends. The 96-line offline radio pack includes two variants per event and all five champions plus Dusty, Viper and Roadkill. Character voices share the announcer’s playback channel and quiet intervals; important race calls take priority. Captions show the speaker’s portrait and exact dialogue. Turn **Driver & rival voices** off independently in settings; mute, effects volume, pause and restart also cancel dialogue. No audio service is needed during play.

Each driver has a distinct animated victory vignette: Roxy’s dust stars, Kira’s frost crown, Moss’s blooming leaves, Cinder’s forge sparks, or Jett’s neon encore. Reduced-motion preferences disable the animation. Voice casting and dialogue live in `src/race-radio-lines.json`; credits and regeneration flags are in `public/licenses/Race-Radio-NOTICE.txt`.

Random weather fronts build and clear across every world: sandstorms and dune winds on Aurelia, blizzards on Nivalis, glowing spore blooms on Verdant, ash and ember squalls on Pyrax, rain bursts or harbor fog on Neonova, and packet surges or signal drift on Axiom. Comets and meteor showers pass overhead, with glowing impacts beyond the road. These atmospheric events preserve driving grip, freeze when the race is paused, and use pooled GPU effects; reduced-motion settings soften storms and omit sky flybys.

## Run

Requires Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Use a browser with WebGL enabled. Audio starts after your first interaction.


```sh
npm run build    # Static production site in dist/
npm run preview  # Serve the production build
npm test         # Gameplay, campaign, graphics and touchscreen browser tests
npm run test:unit # Handling, 45 digital-driving runs, campaign, saves and purchasing
npm run test:campaign # 360 browser races: 18 tracks × 10 vehicles × stock/max upgrades
npm run test:handling # 540 physics races, including engine-only stage 6 with stock tires
npm run test:difficulty # 162 keyboard-driver races: stock versus affordable tuned builds
npm run test:performance # GPU workload audit; requires the dev server on port 5174
```

The test runner uses `/usr/bin/google-chrome` by default. Set `CHROME_PATH` to use a different Chromium executable.

The performance audit writes screenshots and measurements to `artifacts/performance/after.json`. It uses software WebGL with a synchronous GPU readback for repeatable comparisons; its timings are not device FPS. Set `PERFORMANCE_URL` to audit another running build.

## Task history and Git checkpoints

Existing game changelogs are retained as history. New changes use the root checkpoint script and changelog. A one-game deployment requires clean committed monorepo source; `../../deploy-all.sh` explicitly checkpoints all changes. See [deployment](DEPLOYMENT.md).

## Ten signature machines

Each chassis has a distinct 3D silhouette, passive power, weapon sound and firing pattern. **Space** (the weapon button on touchscreens) fires its primary weapon; **E** still activates a separate mystery item. Orange pickups reload three charges. A shot costs one charge, including multi-projectile weapons; magazine and weapon-core upgrades transfer across the fleet. Shields block weapon damage and debuffs. Solo time attacks and checkpoint sprints disable combat.

| Vehicle | Driving power / tradeoff | Signature weapon |
| --- | --- | --- |
| Hellcat · muscle car | Weapon hits restore 9 nitro; balanced chassis | Hellfire: short, wide flame burst |
| Dust Devil · buggy | Full dirt speed, sand immunity, light armor | Scrapshot: five-shell spread |
| Needle · motorbike | Narrow profile, rapid launch, only 55 base armor | Stinger: rear proximity mines |
| Bastion · tank | Spike-proof tracks, 240 base armor, half collision damage; slow | Siege Cannon: unguided explosive shells |
| Behemoth · monster truck | Crush spikes, full dirt speed, +24 nitro on jump landings | Seismic Stomp: radial damage and knockback |
| Dreadnaught · war rig | Slow acceleration; above 132 km/h, plow through spikes, mines and sand and ram racers | Chain Harpoon: slow a rival and surge forward |
| Afterburner · hover jet | Highest straight-line speed, persistent slides; brake to regain grip | Ion Lance: precise, piercing beam |
| Blackout · interceptor | High grip and 35% less frontal weapon damage | Blackout EMP: forward fan jams weapons and boost for two seconds |
| Phantom · hovercraft | Stable handling and generous boost reserves | Arc Conductor: lightning chains to nearby opponents |
| Vector · Axiom light cycle | Clean drift exits restore double nitro; narrow profile and light armor | Light Disc: a travelling energy ring pierces each rival once |

Both hovering machines ignore oil, ice, sand, spikes and pits; mines and weapons still damage them. The war rig cannot plow through track barriers, sinkholes or weapon shields. Its ram requires forward speed and a closing impact, with a one-second cooldown. The tank, jet and bike remain different at maximum upgrades: upgrades improve the build without removing its core tradeoff.

The dealer shows **Powers & Weapon → How to Play** for each vehicle, and the HUD displays the equipped weapon, ammunition, reload/jam state and passive power. AI selects attacks for each weapon's range and direction and avoids only hazards that affect its chassis. The opening grid uses a flame car, buggy and tank; later worlds introduce faster and more specialized opposition. A tuned Needle is a useful counter to Vesper's drafting tactic because its mines threaten pursuers.

Version 6 automatically exchanges older purchased cars: Switchback and Sidewinder become Needle, Nightshift and the old dragster become Afterburner, Badlander becomes Dreadnaught, and Ironclad becomes Bastion. Selected vehicles, upgrades and career progress carry over. Any retired purchase exceeding its replacement's historical version-6 price, or collapsing into an already exchanged vehicle, returns the difference to cash once. Those exchange credits stay fixed when dealer prices change. Existing career records remain; challenge/ghost rules are versioned separately, so old challenge codes are rejected and incompatible ghosts are not compared against the new handling.

Regenerate dealer portraits from the actual models with `npm run render:portraits`; Vite must be running on port 5174. Champion chassis portraits use `node scripts/render-champion-cars.mjs`.

## Controls

| Action | Keyboard |
| --- | --- |
| Accelerate | W / Up |
| Steer left / right | A / D or Left / Right |
| Brake / reverse | S / Down |
| Fire signature weapon | Space |
| Nitro | Hold Shift |
| Use mystery item | E / tap the item card |
| Automatic drift / exit boost | Steer at speed; release steering to regain grip and cash out |
| Extend a slide (optional) | Hold X; release it and steering to cash out |
| Reset to track | R |
| Pause | Escape / P |
| Mute audio | M |

Steering is relative to the driver's view and uses **36 fixed headings, 10° apart**. Tap A / D (or an arrow) to step one heading; hold to continue turning at a steady cadence. The smaller steps repeat more often to preserve the speed of a held turn. Release to hold the chosen heading. Even a very quick press between physics ticks is buffered, and engine upgrades don't change the size or timing of a turn. The car selects those exact headings while momentum carries it into a controlled slide. Release steering to plant most vehicles on their chosen heading; the Afterburner hover jet retains lateral momentum until you brake or it settles. Otherwise, the model turns smoothly into place over a few frames. Braking slows actual movement immediately. Rivals use the same direction system.

The original fifteen circuits are now **80% longer and twice their original width**, with wider grid spacing, bridge openings, boost pads and scenery clearance. Redrock is roughly 701 world units long and 27.2 wide. Cars keep their original dimensions. Old short-course times are archived separately (visible in the tour); cash, vehicles, upgrades, points and unlocks carry over.

**Corner braking assist** is on by default, including for existing saves. It looks ahead and eases the throttle / applies the brakes for tight bends; you always control steering. Switch it off under **How to Play → Corner braking assist** (also accessible from pause) for full pedal control. Tire and brake upgrades still improve cornering.

**Raised causeways and abyss jumps.** All 18 circuits run on thick road decks 18–28 world units above hostile terrain, with guardrails on both sides, exposed supports, amber safety beacons, and broken bridge edges. Aurelia has one 14-metre gap per circuit; later worlds have two progressively longer gaps, reaching about 22 metres on Axiom. Amber chevrons, speed signs, HUD warnings, and dashed minimap marks announce each breach. Carry the posted speed straight over the ramp to launch automatically; a slow approach falls short, costs armor, and recovers before the ramp without awarding progress. Every chassis, including hover vehicles, needs momentum over a full abyss. Successful landings earn jump rewards, and rivals use the same jump physics. Supplies and random hazards stay clear of the approaches. Existing careers retain their unlocks and upgrades; old circuit times are archived, and old-layout ghost challenges are rejected.

**Drifting is automatic while steering at speed.** Release steering to regain grip and launch a charged exit boost. X is optional: hold it to extend a slide after letting go of steering, then release it to cash out. The meter charges only during a moving slide on the road. Its first marker gives a small boost and 7 nitro; a full meter gives a longer boost and 14 nitro. Dirt, rail impacts, damage, resetting, or braking cancel the charge. A layered tire screech starts on the second consecutive turn notch (including rapid taps) and follows speed and tire slip. Single-notch corrections stay quiet; braking, stopping, dirt, jumps and pause silence the screech. Controlled drifts still earn clean-corner and clean-run rewards. Suspension lean, the steering indicator, and drift sparks follow the car's actual motion. The race camera looks diagonally across the track at 45°, with a low 30° elevation that reveals the cars' sides. Its closer framing spans 36 world units vertically on desktop and 43 on phones, with restrained look ahead, tighter phone tracking, and only three units of zoom-out at speed. Highlight replays share the same angle, and scenery cutaways follow the viewing direction.

Touchscreens have dedicated steering, throttle, brake, weapon, boost, and an optional **HOLD** slide button. Steering on touchscreens also drifts automatically. Difficulty, music volume, effects volume, and announcer controls are also in **How to Play** or the pause menu.

## Mystery boxes, hazards and Pit Radio

Every circuit has **four rows of three glowing question-mark boxes**. Drive through one to reveal a random item, then **press E or tap the item card** to use it. The card shows the item's name and icon. You can hold one item at a time; ordinary boxes never overwrite an occupied inventory. Each box returns after nine seconds of racing. Rivals collect and use the same items, and damaged or trailing cars have a small chance bias toward recovery items.

| Item | Effect |
| --- | --- |
| Triple Seekers | Three homing rockets, spaced to land separate hits, without spending normal ammunition |
| Amp Shield | Eight seconds of protection from weapons and all track hazards |
| Overdrive | Two-second boost plus 40 nitro |
| Pit Crew | Instantly repair 45% of maximum armor |
| Shockwave | Damage and briefly slow rivals within 16 world units |
| Backstage Mine | Drop a mine behind your car; arms after one second and expires after 25 seconds |

**Two extra legendary boxes** appear on alternate lines each race, away from hazards, supplies and ramps. They have gold star faces, rotating cages, orbiting halos, light columns and rising sparks. Gold diamonds on the minimap mark them; they charge up at **12 and 24 seconds**. Each can be claimed **once per race**, by you or a rival. Gold upgrades an ordinary held item, but never overwrites another legendary. Their exclusive rewards use the same **E / tap** control:

| Legendary reward | Effect |
| --- | --- |
| Nova Drive | Five seconds of shielded overdrive plus 25% armor repair; preserves normal steering and speed limits |
| Thundercall | Marks every unfinished racer ahead, then strikes after 1.25 seconds: 28% of maximum armor damage (capped at 40) and a two-second slowdown; shields block it |
| Phoenix | Full armor, nitro and ammunition; for 12 seconds, prevents one fatal hit, instantly restoring 65% armor and granting three seconds of protection without a rebuild or position change |

Race leaders roll Nova Drive or Phoenix. If you take the lead while holding Thundercall, using it keeps the item until there is someone ahead to target. Rivals seek available gold boxes and can answer a lightning warning with a held shield. Spent boxes stay gone until the next race; no reward can be farmed by circling back.

Hazard positions change each race. Aurelia starts with eight patches, increasing by two per planet to eighteen on Axiom. All six types appear, with clear space around each and protected starting grids, supplies, boost pads and jump ramps. **Spikes** cost armor and speed; **land mines** explode and then recharge; **sinkholes** damage armor and briefly recover your car onto a safe nearby lane without awarding progress; **oil** and **ice** retain sideways momentum until you brake or regain traction; **sand** slows you. Rivals can steer around hazards and suffer their effects too. Shields and airborne shortcuts provide ways through trouble.

**Pit Radio** provides short contextual control tips during the first three completed races: driving, nitro, signature weapons, using each mystery item, releasing a charged drift, recovering and pausing. Tips show touch labels on phones, can be dismissed, and never stop the race. Change **How to Play → Pit Radio coaching** to *Every race* or *Off* at any time; the preference saves with your career. A compact controls reminder stays on the HUD after coaching ends.

Boxes, hazard patches, spikes, mines, shields and shockwaves use shared GPU instance batches (13 draw calls, plus at most eight for legendary boxes and effects). Layout, pickup cooldowns, item rolls, lightning warnings and effect timers run in the fixed simulation and freeze on pause. Leaving or restarting a race disposes the effect geometry, materials and textures.

## Racecraft, rivals and side gigs

Follow a moving rival’s **blue slipstream** for 1.15 seconds to charge a draft. Pull out alongside them when the HUD says **PULL OUT TO PASS** for a free 1.15-second slingshot. Drafting also gives a modest straight-line speed advantage. No extra button is needed; rivals use the same system.

Precise driving earns nitro: **10 for a marked clean corner, 8 for a clean run, 8 for an overtake, and 20 for a clean lap**. Drifting keeps its existing rewards. Dirt and contact break the current clean run; previously completed challenges stay earned. Reversing over the same section cannot farm clean-driving or overtaking rewards.

Rivals now make persistent lane decisions. **Dusty** hunts apexes and picks passing lanes. **Viper** drafts before overtaking and fires more frequently when lined up. **Roadkill** defends a lane while leaving space to go around. Each planet has a fixed, stronger rival build; opponents never copy your purchases. Their speed controller uses real nitro, slipstream and pad boosts, and anticipates bends without applying a second arbitrary corner penalty. You start on the back row. Catch-up only nudges pedal targets by −1.5% to +2.5%; it never moves cars or increases their physical top speed. Their current tactic appears in the standings, including a brief **LOCKING ON** warning before firing.

Each circuit offers inside-line boost pads, outside-line repair pickups and a gold **jump shortcut**. Approach the ramp along its arrows at 120 km/h or faster: the car follows a continuous airborne path across the bend and lands for 12 nitro. Launch directions match the 36 steering headings. Gold shortcut lines also appear on the minimap; the main road remains available.

Three optional **side gigs** appear during each race (tap the header to expand them on phones): overtaking, a rotating driving challenge, and beating a named rival. They pay an additional $200–$350 each **only when you finish**. Each completed gig also earns a permanent star. At 3, 9 and 18 stars, unlock **Afterglow, Ultraviolet and Headliner underglow** for the whole fleet. New unlocks equip automatically; select any earned glow or Factory in the garage. Cash, stars and equipped glow survive reloads, and old careers migrate automatically.

The original rock score builds with extra guitar, percussion and final-lap drum fills during close battles, boosts and the last lap. Clean corners, passes, charged drafts and completed gigs each have a distinct sound cue. Existing music/effects controls, mute and pause apply to the new layers.

## The Interstellar Tour

Open **The Tour** to inspect every world and its three circuits. Locked planets can be explored in the atlas; racing them requires clearing all earlier worlds. Each finish awards **25 / 18 / 12 / 8 points** for first through fourth. Points stay on the planet where you earned them, and every gate also requires at least three completed races. Restarts and abandoned races award nothing.

| Planet | Theme and circuits | Clear this world | Prize multiplier |
| --- | --- | ---: | ---: |
| Aurelia | Desert: Redrock Raceway, Dust Devil Downs, Rustwater Run | 75 points → Nivalis | ×1 |
| Nivalis | Ice: Frostbite Fjord, Aurora Pass, Whiteout Station | 90 points → Verdant | ×1.3 |
| Verdant | Alien jungle: Glowroot Grove, Serpent Lagoon, Temple of Thorns | 105 points → Pyrax | ×1.7 |
| Pyrax | Volcanic foundry: Cinder Crucible, Furnace Run, Obsidian Rift | 120 points → Neonova | ×2.2 |
| Neonova | Neon city: Neon Switchback, Volt Harbor, Zenith Circuit | 150 points → Axiom | ×2.8 |
| Axiom | Digital world: Gridfall Speedway, Cipher Loop, Mainframe Nexus | 175 points → Tour champion | ×3.4 |

Rival equipment rises from engine stage 0 on Aurelia through stages 1, 2 and 3 to stage 5 on Neonova and stage 6 on Axiom, with stronger tires, brakes, nitro, armor and weapons along the way. Later grids also field faster chassis. The tour shows a suggested engine/tire range for each world; tuned performance cars and careful boost use matter in the final leagues. Easy mode gives rivals more conservative pace and attacks; Hard uses later braking, more boost and more frequent shots. These modes apply on every planet and can be changed in settings.

Every completed Aurelia race pays **$2,000 / $1,400 / $1,000 / $800** for first through fourth, plus earned combat, side-gig and style bonuses. Planet multipliers raise both winning and consolation purses. Bank several finishes for early tuning: the first engine stage costs $2,500 and tires cost $2,000. Four fourth-place purses cover the engine stage, before any bonuses. Non-winning finishes still advance the tour, and a win is never required to unlock the next world.

Paid chassis cost **$8,000–$84,000**. Even the cheapest takes at least three maximum-bonus regular Aurelia wins; specialist machines and the final tuning stages are long-term savings goals. Later planets pay more to support developed builds, reaching a $6,800 winning purse on Axiom. Existing cash, owned vehicles and purchased upgrades carry over unchanged.

You can replay unlocked circuits in any order. Circuit records, points, wins and selections save automatically. Previous single-circuit careers retain their cash, cars and upgrades; known wins count for 25 Aurelia points and other old finishes for 8. Ice and wet circuits have distinct grip, and later worlds bring stronger rival vehicles and upgrades.

Axiom adds an obsidian circuit grid, cyan and violet data towers, floating processor geometry, signal portals and an electronic arpeggio score. Its three circuits also form the Infinite Grid Cup. VECTOR is available in the dealer for $84,000, with two luminous hubless wheels, an enclosed canopy and energy rails. Existing saves retain all five-world progress and open Axiom once Neonova is cleared; new records start empty.

## Planet champions

The first five worlds each have an optional two-car, three-lap showdown after three regular tour finishes on that unlocked planet. Meet the champion from the home screen or Tour for their portrait, voiced introduction, signature machine, tactics, suggested upgrades, and prize. Sable cuts inside corners, Kelvin sets up precise apexes, Bloomfang takes jump shortcuts, Brimstone warns before three-rocket salvos, and Vesper charges a draft before pulling out to pass. Their equipment is fixed by planet and difficulty; it does not scale with your upgrades.

Winning pays $2,800 and finishing second pays $1,000, multiplied by the planet prize rate, plus earned combat and side-gig bonuses. There is no entry fee. Regular tour races still unlock worlds. First victory unlocks and equips that champion’s exclusive livery across your fleet; select it or Factory in the garage. Attempts, wins and best winning time persist. Pause/restart and rematch retain the showdown; the ordinary race button starts a regular grid.

Champion artwork and original generation prompts are in `public/champions/` and [art/champion-prompts.json](art/champion-prompts.json). Machine portraits render the actual 3D models and liveries; regenerate with `node scripts/render-champion-cars.mjs` while Vite is running on port 5174. Champion voice credits are in `public/licenses/Champion-Voices-NOTICE.txt`. The offline voice renderer accepts `--script src/champion-greetings.json --prefix champions --manifest src/champion-voice-cues.json`; it uses the same model setup as driver greetings.

## The Encore, style and time trials

Open **The Encore** from the home screen for three-race planet cups, elimination, checkpoint sprints and weapons-free time attacks. Cups save between rounds, allow garage upgrades, and pay their final bonus once. Elimination removes the last car every 25 seconds; sprints add time at eight gates over two laps. Solo event medals and records stay separate from tour progression.

Chain drifts, slingshots, passes, clean corners and jump landings to build a **ROCKSTAR combo**. Variety raises the payout; hard impacts lose the pending chain, while already banked style stays safe. Cash bonuses convert at 24 banked style points per dollar, capped at $350 per run. Cosmetic unlocks still use the full style score. Career style unlocks twelve body graphics, wheels, exhaust colors and wings in **Garage → Style Shop**. Preview any part on the actual 3D model, then equip earned parts across your fleet.

**Ghosts & Challenge Codes** in The Encore opens the Time Trial Club. Your best completed three-lap run becomes a non-colliding cyan ghost with live time differences. Comparisons match the circuit, vehicle, driver, ten upgrade levels, corner assist and hazard seed. The browser keeps the six most recently improved builds; changing equipment starts a fresh comparison.

Copy a challenge code or link to share that exact setup and your target time. A friend can borrow the car even on a locked world. Loaner runs save ghosts but award no career cash, style or tour points. Codes can be pasted into the club; copied links work under `/racing/` and wait for first-time driver setup. Ghosts stay local to the browser, and codes are friendly challenges rather than verified leaderboard submissions.

## The checkered flag

After finishing, a short skippable podium shows your driver, the actual customized car, earned trophy and an original guitar sting. Results include a selected pass, jump or close finish from the race. **Watch Replay** plays that moment in slow motion; **Save Video** downloads a short silent clip, and **Save Highlight Image** creates a 1200 × 750 shareable card. Video export uses browser recording support; image export is available independently. Keep the tab visible while recording.

Replays only animate captured poses and never change standings, physics or winnings. They last a few seconds and are kept only until the next race or leaving the results. Reduced-motion mode skips the automatic podium and waits for **Play Again** before moving the replay. Escape returns to results, and leaving stops any recording.

## The game

- Eighteen individually authored circuits with distinct layouts and landmarks: eroded canyons and wind farms, glaciers and auroras, luminous forests and lagoons, calderas and foundries, neon skylines and freight harbors. Animated scenery, local weather, planet-specific lighting and music. A rotating 3D planet atlas and previews rendered from the actual circuits.
- Living weather in the racing view: windblown sand and dust wisps on Aurelia, drifting snow on Nivalis (heavier in Whiteout), luminous spores and mist on Verdant, rising embers and ash haze on Pyrax, and slanted rain with expanding road ripples on Neonova. World-anchored, GPU-animated layers keep moving naturally as the camera follows the car, using just two or three extra draw calls per scene pass.
- Smooth rendering: spatially culled scenery and instanced props, lighter race geometry with full-detail showroom models, interpolated motion between 60 Hz physics steps, and antialiasing in the final output pass. The live view caps pixel workload on Retina/4K screens and adjusts resolution gradually under sustained load; the HTML HUD stays sharp. Minimap scenery is cached, and unchanged leaderboard rows are retained.
- Ten detailed 3D vehicles with continuous curved bodywork, clearcoat paint, reflective glazing, rounded tire profiles, machined rims, brake rotors, suspension, exposed engines, lights, decals, and animated steering. Soft dust, smoke, glowing sparks, holographic supply beacons, drift marks, shadows, exhaust flames, and a following isometric camera.
- Three AI opponents, three difficulty levels, local lap validation, positions, timing, minimap, and automatic recovery.
- Rockets with gentle target tracking; limited ammo; armor, wrecks, and respawns; regenerating nitro; free track boosts.
- Orange pickups give three rockets, green repairs 35 armor, and teal refills 50 nitro. Each completed lap repairs 20 armor and adds three rockets, rising to six with the ammo feed upgrade. Field repairs regenerate armor after five seconds without damage and reduce rebuild time.
- Base finishing prizes are $2,000 / $1,400 / $1,000 / $800, multiplied by the planet’s prize rate. Hits earn $50 each, up to $500 extra per race.
- Nine paid dealer vehicles alongside the free Hellcat, each with its own 3D model, driving stats, mass, sound, and strengths. Preview any car in the dealer; drag the showroom model or use the arrow buttons to inspect it from every angle. All 50 dealer portraits are rendered from the actual vehicles in their five paint finishes at 1920 × 1200 and reduced to sharp 960 × 600 WebP assets. Owned cars can be selected for free.
- Ten upgrade lines with six stages each: engine, tires, armor, nitro, gearbox, brakes, rocket warheads, ammo feed, boost cooling, and field repairs. All upgrades apply to your entire fleet. Five free paint colors.
- Winnings, vehicle ownership, selected vehicle, upgrades, paint, records, and preferences persist in local storage. Existing careers migrate automatically without losing winnings or the original upgrade stages.
- Original real-time Web Audio rock music: layered distorted power chords, bass, a melodic lead, and synthesized drums. Engine sound, rockets, explosions, pickups, race cues, and an optional deep male race announcer with 49 original voiced lines. Calls react to settled overtakes, lead changes, combat, big drifts, jumps, legendary pickups, laps and finishes. Brief music ducking, varied takes and cooldowns leave room for the race sounds.
- HDR lighting with restrained glow, reflective clearcoat and glass, camera-following shadows, projected night headlights and scenery cutaways that keep the player visible. The portrait and scene exporters use the same tone mapping and color management as the game.
- All graphics, music, and effects are generated locally. Fonts are bundled. There are no runtime CDN or external asset dependencies.

### Race announcer

The announcer uses a bundled ~987 KiB MP3 sprite, generated offline with [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M), using a naturally low male voice blend without pitch shifting. One download is decoded and reused through Web Audio; no speech model or third-party service runs during play. Music dips during calls and returns smoothly afterward. Normal calls leave 10–15 seconds of silence after each line; starts, laps, wrecks and finishes take priority. Stale calls expire instead of building up a queue. Pause, mute, restart and the announcer setting cancel speech immediately; the final call can finish over the results screen. Voice volume follows **Engines & effects**. A failed audio download never blocks racing and retries on the next audio interaction.

The original dialogue lives in `src/announcer-lines.json`. To regenerate it, follow the Python 3.12 setup in `scripts/render-announcer.py`, download the model/voices outside the repository, then run `python scripts/render-announcer.py --model-dir /path/to/models`. This produces the content-hashed MP3 and `src/announcer-cues.json`; commit both with any dialogue edits. Normal builds and `./deploy.sh` use the existing assets and need no Python setup. Attribution is in `public/licenses/Announcer-NOTICE.txt`.

## Vehicle dealer

Choose Hellcat, Dust Devil or Needle as your free first ride. The dealer lets you inspect every machine, read its powers and switch owned vehicles for free. Buying a vehicle selects it for the next race; previewing it does not. Permanent upgrades transfer automatically.

| Vehicle | Type | Dealer price |
| --- | --- | ---: |
| Hellcat | Flame muscle | Free |
| Dust Devil | Desert buggy | $8,000 |
| Needle | Attack motorbike | $12,000 |
| Bastion | Siege tank | $28,000 |
| Behemoth | Monster truck | $36,000 |
| Dreadnaught | Wasteland war rig | $45,000 |
| Afterburner | Anti-gravity jet | $54,000 |
| Blackout | EMP interceptor | $62,000 |
| Phantom | Lift-fan hovercraft | $72,000 |

## Upgrade shop

Each of the ten systems has six paid stages. Prices scale to 2.5× / 2.75× / 3× / 3.25× / 3.5× / 4× their previous stage prices, rounded up to the next $50. The engine starts at $2,500 and its final stage costs $38,000; early purchases stay reachable while a fully tuned build takes sustained racing. Filter the shop by Performance, Combat, or Boost. Every card shows the current effect and the next stage’s effect for your selected vehicle. Stages are permanent, apply to every owned vehicle, and cannot be purchased twice.

- **Power unit:** top speed and acceleration; the original first three stages retain their previous speed increases.
- **Traction system:** road grip, steering authority, and retained speed in dirt.
- **Battle armor:** maximum armor, up to 210 additional points.
- **Nitro system:** boost capacity and refill rate.
- **Race gearbox:** acceleration, up to 54% extra after engine improvements.
- **Ceramic brakes:** stopping power, up to 24 additional braking units.
- **Weapon core:** signature weapon damage, projectile speed and bonus seeker tracking.
- **Ammo feed:** starting charges, maximum capacity, lap reloads, and firing speed.
- **Boost cooling:** reduced nitro consumption, faster refill, and a higher boosted top speed.
- **Field repairs:** passive armor regeneration after five seconds without damage and faster wreck recovery.

## Project layout

- `src/catalog.js` — vehicle catalog, six-stage upgrade pricing, and shared gameplay/shop stat calculations.
- `src/vehicle-models.js`, `src/special-vehicle-models.js` — ten procedural chassis, signature equipment and race detail levels.
- `src/vehicle-powers.js`, `src/vehicle-weapons.js` — hazard immunities, momentum rams, distinct weapons and bounded effects.
- `src/scenery-art.js` — sculpted canyon geometry and procedural surface textures.
- `src/atmosphere.js` — planet-specific weather, wind wisps and road rain ripples.
- `src/render-quality.js`, `src/render-motion.js` — adaptive rendering resolution and fixed-step visual interpolation.
- `src/race-effects.js` — batched soft particles and holographic supply beacons.
- `public/vehicles/` — 45 locally rendered WebP dealer portraits.
- `src/garage.js` — vehicle preview, buying, selection, fleet filtering, and upgrade cards.
- `src/world.js` — scene lifecycle, showroom, cars, particles, cameras and preview capture.
- `src/presentation.js` — HDR rendering, quarter-resolution glow and color-managed output.
- `src/campaign.js`, `src/track.js` — planet gates, circuit records and independent road geometry.
- `src/circuit-scene.js`, `src/environments/` — themed circuit infrastructure, assets and atmospheres.
- `src/tour-scene.js`, `src/tour-menu.js`, `src/tour.css` — planetary atlas and responsive tour browser.
- `public/circuits/`, `public/planets/` — eighteen scene previews and six planet portraits.
- `src/engagement.js`, `src/engagement-ui.js`, `src/engagement-art.js` — drafting, clean-driving rewards, rival tactics, side gigs, earned cosmetics and their presentation.
- `src/track-features.js` — lane choices, marked clean corners and discrete-heading jump shortcuts.
- `src/handling.js`, `src/handling.css` — 36-direction steering, buffered taps, corner speed preview, drift rewards and driver feedback.
- `src/difficulty.js` — fixed planetary rival builds, driving modes, boost discipline and weapon cadence.
- `scripts/audit-difficulty.mjs` — independent keyboard-driver balance audit across all 18 circuits; writes `artifacts/difficulty-after.json`. Simulated results compare builds and driving styles, not human win rates.
- `src/race.js` — fixed-step vehicle physics, AI, racing, projectiles, pickups, and winnings.
- `src/audio.js` — music sequencer, instrument synthesis, sound effects, and engines.
- `src/storage.js` — validated local saves and upgrade transactions.
- `src/main.js` — menus, input, HUD, accessibility, and the game loop.
- `src/style.css` — responsive interface and touch layout.
- `tests/unit/handling.test.mjs`, `tests/handling.spec.js` — steering precision, grip recovery, engine-only upgrades, assist preferences, drift rewards, keyboard and touch controls.
- `tests/game.spec.js` — original gameplay, combat, persistence, and touch input checks.
- `tests/unit/signature-fleet.test.mjs`, `tests/signature-fleet.spec.js` — weapon behavior, immunities, ramming, old garage exchanges, keyboard firing and touch loadouts.
- `tests/fleet.spec.js` — purchases for all ten vehicles, 20 complete race simulations across stock/maxed builds, runtime upgrade effects, six-stage purchases, and mobile dealer checks.
- `tests/graphics.spec.js` — all portrait assets, paint matching, showroom interaction, camera startup, and shader/effect lifecycle checks.
- `tests/campaign.spec.js` — all worlds rendered, real races through the full tour, unlock celebrations, persistence, lock protection, resource lifecycle and mobile selection.
- `scripts/audit-campaign.mjs` — all 360 vehicle/upgrade/circuit combinations complete three laps; writes `artifacts/campaign-vehicle-audit.json`.
- `tests/unit/campaign.test.mjs` — circuit clearance, scoring, gates, records, championship completion and migration.
- `tests/unit/progression.test.mjs` — legacy save migration, ownership, affordability, six-stage progression, duplicate purchase protection, and malformed save handling.

The production build is a static website and can be hosted from any HTTP static file server. Save data stays in that browser and origin. Clearing site data resets your career.

## Credits

Game visuals, soundtrack, and interface are original to this project. No assets or music from Rock & Roll Racing are used. Rendering uses Three.js (MIT). Barlow and Barlow Condensed by the Barlow Project Authors are distributed under the SIL Open Font License; licenses are included in `public/licenses/`.

## Regenerating dealer portraits

The included portraits are ready to use. After changing a vehicle model or its studio lighting, run the dev server on port 5174, then `npm run render:portraits`. To render only selected models, pass their IDs, for example `npm run render:portraits -- buggy monster`. Set `PORTRAIT_URL` if the dev server uses a different URL, and `CHROME_PATH` for a different Chromium executable. This renders every vehicle in all five paints at 960 × 600 with 2× supersampling, with no external assets or services.

## Regenerating world previews

With Vite running on port 5174, run `npm run render:campaign` to export all eighteen 1024 × 640 circuit images and six 512 × 512 planet portraits. Pass a planet or circuit ID to regenerate a subset, or `planets` for only the globes. `PORTRAIT_URL` and `CHROME_PATH` are supported.

Set `PREVIEW_OUTPUT_DIR` when exporting world previews to a staging directory instead of `public/`.
