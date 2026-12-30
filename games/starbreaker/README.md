# STARBREAKER: Hyperion Vanguard

Starbreaker is a vertical arcade shooter built in Godot 4.8 for the [Anbernic RG477V](../../dev_notes/ANBERNIC_RG477V.md) and desktop Linux. The handheld layout uses the 1280 × 960 display. A docked 16:9 TV shows more scenery at the sides while the flight corridor and controls stay centered.

## Build your ship

The first **Power Core** flies to you about two seconds into a sector. Drone support follows on wave 5, a missile swarm on wave 10 and a repair cell with the final guard. Destroy enemy carriers and gold couriers for more drops. Hold **Focus** while collecting a weapon capsule to upgrade the gun you're using.

**Field refits** pause combat twice per campaign sector. Choose one free module from three after wave 3 and another one wave after the elite squadron. In Sector 1 that means after waves 3 and 8. Your choices last through the boss. The right instrument rail shows installed modules. Checkpoints remember both the choices you made and any offer still on screen.

| Path | Possible modules |
| --- | --- |
| Firepower | Seekers adds three homing missiles per salvo. Wingman adds a drone and enables interception. Hot Guns adds 30% damage at the cost of 25% slower shield recharge. |
| Survival | Relay fills the shield and speeds recharge by 70%. Breaker cuts dash cooldown by 45% and clears nearby bullets on dash. Salvager repairs 20 hull immediately and two per kill. |
| Chrono | Time Well extends the burst to 4.5 seconds. Fast Clock cuts the cooldown to eight seconds. Surge adds 60% damage during the burst and grants 20% Overdrive on activation. |

**Upgrade Shop** opens the carrier Hangar. Spend Aether Shards on permanent upgrades across all three ships. A new profile has 85 shards, enough for hull, thrusters or the tractor field. Respec refunds the eight base systems. Research purchases stay unlocked. From pause, banking shards at the shop ends the sortie. Use **Save & Exit** to continue your run later.

**Endless** gives you seven waves and one refit per sector. **Boss Rush** skips refits and heads straight to each boss. All four modes support Chrono.

## Research, chassis and evolutions

Open **Upgrade Shop** and press **Y** on the controller or **Tab** on the keyboard. Cycle through Research, Chassis & paint, Evolutions and Shop. Use the D-pad to select, the south face button to confirm and the east face button to return to the shop. You can also tap any tab or item.

[Research](../../build/dist/starbreaker-preview/expansion/research.png) costs 60, 145 and 240 shards for successive tiers of each branch. The third tier consumes a matching boss core. You can fit **two projects**. Confirm a fitted project to remove it for free. Your active sortie keeps its launch configuration when you resume.

| Branch | Projects in order | Campaign boss drops | Tier 2 chassis |
| --- | --- | --- | --- |
| Weapons | Ricochet, Explosive crits, Orbital cannon | Ion core in 1, 4, 7, 10 | Lancer gains one starting weapon level and loses 20% shield capacity. |
| Defence | Reflect shield, Repair drones, Fortress mode | Aegis core in 2, 5, 8 | Bastion gains 35% hull and loses 12% speed. |
| Temporal | Chrono cell, Echo drive, Time reversal | Phase core in 3, 6, 9 | Slipwing gains a second of Chrono and loses 15% hull. |

Use [Chassis & paint](../../build/dist/starbreaker-preview/expansion/customize.png) to apply a chassis to any of the three ships and preview hull paint and engine trails independently. Discover an evolution to unlock Lagoon. A daily clear earns Ember. One flawless campaign boss unlocks Aurora and ten unlock Gold.

The [evolution catalogue](../../build/dist/starbreaker-preview/expansion/evolutions.png) tracks **20 combinations**. Each starts with one ingredient hidden. A discovery stays on your profile. Its effect requires the matching weapon and refits during flight. You can stack multiple effects. Try Laser with Wingman for tracking beams, then add Breaker and dash to summon [two armed echoes](../../build/dist/starbreaker-preview/expansion/squadron.png). Seekers and Time Well bank missiles during Chrono and release them together when normal speed returns.

## Campaign routes and field objectives

After each of the first nine campaign bosses, [choose between two destinations](../../build/dist/starbreaker-preview/expansion/routes.png). The choice determines the approach scenery for three waves, an opening objective and a benefit or tradeoff. Paths rejoin for the same ten campaign bosses. Route equipment lasts through the upcoming boss.

| Destination | What to expect |
| --- | --- |
| Haven docks | Fully repair hull and shields, then survive a meteor storm. |
| Razor keep | Defeat an escorted dreadnought for 55 flight shards and an orbital cannon. |
| Smuggler’s quay | Buy a mortar or seeking blades in the [black market](../../build/dist/starbreaker-preview/expansion/market.png) for 20 or 35 flight shards, or keep the shards. Intercept a convoy on departure. |
| Beacon nine | Protect a transport from interceptors for nine seconds. Three hits destroy it. Success earns a repair drone and 40 flight shards. |
| Silent archive | Borrow the project shown on the route card and hunt an ace for an extra core. |
| Gravity scar | Deal 40% more damage while hostile shots fly 25% faster. Dodge the meteor storm. |

Wave five adds one of five timed encounters. Destroy a [flagship](../../build/dist/starbreaker-preview/expansion/flagship.png), break three convoy vaults, catch an ace, evade meteors without damage or defend a transport. Chrono also slows the mission clock. Missing a field objective costs its bonus and the main flight continues.

## Daily challenge

Choose [Daily Challenge](../../build/dist/starbreaker-preview/expansion/daily.png) under **Mission Type**. Every UTC day uses one seed for a Sector 1 flight in a standard Valkyrie on Vanguard difficulty. Upgrades, research and chassis bonuses stay in the Hangar. The game records a local daily best and awards 120 permanent shards for the first win each day. Daily checkpoints restore score and progress together at the start of a wave or boss. Suspended dailies expire at midnight UTC. The challenge works offline.

* **Time Lord** halves Chrono cooldown.
* **Glass Cannon** triples damage with one hull point and no shield.
* **Drone Commander** replaces the main gun with six drones. Weapon capsules upgrade their bolts.
* **Bullet Hell** doubles hostile shots and triples graze points.

## Chrono slow motion

Tap **Select**, **R3** or **R** for three seconds of slow motion. Enemy ships, hostile fire, boss attacks and environmental hazards run at 30% speed. Your controls, shots and pickup collection stay at full speed. The 12-second cooldown starts when the burst ends. Pause and refit screens freeze both timers. When another slow effect is active, the strongest one applies to each threat.

**Perfect Chrono** triggers when a hostile shot is on course to hit within 0.18 seconds. It adds one second to the burst and halves its cooldown. Dash through fire for a counterattack once per dash. Graze five shots with no more than two seconds between them for three seconds of Overclock. Clear a wave with a kill and no damage to gain two flight shards and a one-in-three chance of a rare pickup from the next carrier. A flawless campaign boss earns a mastery star.

The left rail shows the remaining burst or recharge time. The scene cools to blue and the edges of the playfield count down while bullets and telegraphs keep their usual colors. The effect uses the existing landscape shader. The field refit panel uses the Hangar's instrument lettering and symbols, with current hull and shield readings above the three options.

## Graphics and performance

The [art brief](../../dev_notes/STARBREAKER_ART_DIRECTION.md) guides the overhead 2.5D flight scenes. Each sector, the title and the hangar use individual 1536 × 1024 paintings. The flight shader combines terrain scrolling with camera bank, surface lighting and independently moving weather. In Stratosphere Dawn, watch for the ferry wakes under the suspension bridge. In the trench, jellyfish bells pulse above the shafts of light. See the [artwork, prompts and font licenses](art/ARTWORK.md).

The 3D fleet uses mirrored armor plates, glass, metallic trim and illuminated parts on one indexed surface per model. Three Scout Viper silhouettes share the original behavior and collision bounds. Engine plumes on the enemy formation share a single instanced draw. Distant scenery uses a separate vertex shader. The HUD keeps the precision marker above explosions, uses segmented instruments, and moves pickup notices to the left rail.

Combat uses a **1.2× closer view** of the terrain, fighter, light enemies and incoming shots. Both edges of the flight corridor stay visible. The flight limits leave room for the wings and tail beside the instruments. The cockpit marker shows the vulnerable spot at its original size and stays sharp at every quality level.

Hold **Focus** with **L1**, **Shift** or **K** to turn the center marker pink and show the graze ring. Focus reduces camera shake and slows the ship to 43% of normal speed. Release the stick or movement keys while holding Focus to stop immediately between shots.

Route cards crop the destination paintings to show where you are headed. Gold rings mark priority targets, cyan marks the escort, and the mission clock sits below any hazard warning. The paint preview uses the same lit airframe as gameplay. The shader preserves the glass, lights and metallic detail. Echoes and the rescue ship reuse three preallocated meshes.

The target is **at least 30 FPS** during play, with a budget of **33.33 ms per frame**. Gameplay follows display vsync. Menus are capped at 60 FPS. The renderer checks frame times in 450 ms windows and drops one quality level if the mean exceeds 27 ms or at least a quarter of frames exceed 27 ms. It waits for six seconds of headroom before restoring detail.

| 3D scale | 3D MSAA | Directional shadows | Other effects |
| --- | --- | --- | --- |
| 100% | 4× | 1024 px | Full |
| 85% | 4× | 1024 px | Full |
| 72% | 4× | Off | Fewer explosion lights and particles |
| 60% | 4× | Off | Glow off, six scenery instances where used and 88 atmospheric particles |

The sample count stays fixed to avoid compiling extra Vulkan pipelines during quality changes. The HUD, projectiles and weapon effects stay at display resolution. The simulation, collision bounds and enemy count are unchanged across quality levels. Audio synthesis runs on a separate thread where available.

## Checking frame times

On the RG477V, play a dense wave and a boss encounter after the device has warmed up. Press **Start** immediately after each sequence. The pause screen shows the last 600 gameplay intervals or the available sample count for a shorter run. It reports average FPS, 99th-percentile and worst frame times, and the 3D scale at pause. The second line counts intervals over the 30 FPS budget, the longest consecutive run of misses and the worst interval over the entire current sortie, excluding pauses. The numbers measure elapsed time between game updates, including waits. Use an Android frame trace for exact display presentation timing.

The Linux check uses a disposable profile. It exercises all ten sector routes, the three alternate modes, evolution recipes, timing bonuses, research, mission outcomes, route purchases, save recovery, menu input, quality changes and pausing. Run these commands from the repository root.

```bash
# Exercise combat without graphics and print CPU-side timing statistics.
./games/starbreaker/tests/check.sh

# Render a short pass and save screenshots, including the lowest 3D scale.
CAPTURE_DIR=/tmp/starbreaker-preview FRAMES_PER_SECTOR=12 \
  ./games/starbreaker/tests/check.sh --resolution 1280x960
```

The commands above use a fixed simulation step. For real-time visual review, run the following from the repository root.

```bash
# Compare the same simulation state under automatic, full and minimum detail.
VISUAL_REVIEW=1 CAPTURE_DIR=/tmp/starbreaker-handheld ./games/starbreaker/tests/check.sh --resolution 1280x960
VISUAL_REVIEW=1 CAPTURE_DIR=/tmp/starbreaker-tv ./games/starbreaker/tests/check.sh --resolution 1920x1080

# Default interactive local playtest (gl_compatibility on virgl GPU + --disable-vsync + --quality=debug; ~102 FPS uncapped / 60 FPS paced vs 6.0 FPS on Vulkan llvmpipe)
./games/starbreaker/run.sh

# Launch with full shipping Vulkan Mobile RG477V settings, or pin full/minimum detail
./games/starbreaker/run.sh --full
./games/starbreaker/run.sh -- --quality=full
./games/starbreaker/run.sh -- --quality=minimum
```

The review script runs with a disposable save. It samples automatic quality, stops gameplay at four checkpoints and changes only the rendering settings between captures. Shader clocks and particles can continue to advance. Desktop captures show visual differences. Use the [RG477V performance test guide](../../dev_notes/RG477V_PERFORMANCE.md) for sustained frame-rate checks on the handheld.

### Combat review on 30 December 2026

For 1.2.0, a script flew a starter Valkyrie through Sector 1 on Vanguard using the same 15 seeds before and after tuning. Both flight patterns used autofire with damage enabled and chose the first refit each time. With no directional input or abilities, wins fell from 14 to 1. Weaving through the waves, tracking the boss with Focus and using Chrono and Overdrive cleared all 15 both times. Median time from boss arrival to defeat in those active runs rose from 4.5 to 8.2 seconds. These scripted runs measure how much movement and abilities help in the opening sector. Hangar upgrades can still make a replay easier.

On Linux, Godot 4.8 Vulkan Mobile with llvmpipe rendered the opening, focused crossfire, Sector 5 weapons and Sector 10 beams with the HUD at 1280 × 960 and 1920 × 1080. Full, automatic and minimum detail kept the marker within one pixel of the cockpit. Automatic reached 60% 3D scale at all eight checkpoints. At minimum detail the wings soften slightly while the shots and marker stay sharp. Full detail at 1280 × 960 also covered the strike warning, Sky Sovereign and all three fighters at the lower corner.

The headless test measured 2,370 CPU-side intervals with a median of 1.07 ms, p99 of 4.93 ms and maximum of 7.23 ms. This excludes rendering. RG477V performance and the feel of the controls on hardware still need a device test.

### Expansion review on 23 December 2026

Of 15 damage-enabled starter Valkyrie runs on Vanguard, 14 reached the Sector 1 boss in 62–83 seconds of active play (median 68 seconds) with 25–41 pickups. One stationary run ended in wave combat. The script used five seeds, three movement and Chrono patterns, and immediate refit choices. Separate invulnerable simulations completed ten sectors with each ship and one boss with each daily rule. Those runs check progression and do not measure player difficulty.

Linux Vulkan Mobile on llvmpipe was used to check the daily title, Hangar tabs, route and market choices, convoy, escort, flagship, echoes and refits at 1280 × 960 full and minimum detail and 1920 × 1080 minimum detail. A short adaptive pass covered all ten sectors and the pause readout at 1280 × 960. The software renderer exceeded the 33.33 ms budget. No RG477V was attached for this review.

### Earlier progression review on 23 December 2026

In 15 scripted Sector 1 runs with damage enabled, a starter Valkyrie on Vanguard reached the boss after **64–89 seconds** of active play (median 72 seconds). It collected 22–30 pickups before the boss. These runs used five seeds with three flight patterns, including one that triggered Chrono whenever ready after the opening. Refits were selected immediately. Treat these results as a pacing check. Human players may take different routes or spend longer choosing modules.

The [gameplay preview](../../build/dist/starbreaker-preview/Starbreaker-Chrono.mp4) cuts from the opening flight to the first refit and a late boss encounter. The footage uses Godot Movie Maker at a fixed 30 FPS with scripted controls. On Linux Vulkan Mobile with llvmpipe, the shop, homing supply, both refit screens, Chrono and recharge HUD were checked at full and minimum detail at 1280 × 960, and at minimum detail at 1920 × 1080. Sustained frame rates on RG477V hardware still need a device test.

### Earlier graphics review on 23 December 2026

The [interactive comparison](../../build/dist/starbreaker-preview/flight/index.html) and [gameplay recording](../../build/dist/starbreaker-preview/flight/Starbreaker.mp4) are local build artifacts. The four before-and-after comparisons use the same simulation steps, seed and inputs at full detail. In the opening comparison, firing starts after the scouts arrive so all five aircraft are visible.

| Check | Result |
| --- | --- |
| Linux rendering | Godot 4.8 Mobile, Vulkan, llvmpipe software rendering. Reviewed the launch screen, hangar, pause, debrief and all ten sectors at 1280 × 960. |
| Quality and layout | Compared the opening, Sector 05 pickups and Sector 10 beams at 1280 × 960 and 1920 × 1080. Automatic detail reached 60% at all six checkpoints. The full and minimum captures retain the same flight bounds. Fine wing edges soften at minimum detail. |
| Simulation | The headless regression sampled 2,370 intervals with a fixed step. Median CPU-side interval was 0.49 ms, p99 was 1.01 ms and the longest was 1.47 ms. This excludes rendering. |
| Playback | The 19-second preview uses Godot Movie Maker at a fixed 30 frames per second, full detail and scripted flight. The desktop software renderer took longer than real time. |
| Android | Verified signed ARM64 release and debug builds. The release uses the local development key for sideloading. The APK includes twelve ASTC scenery textures. |
| RG477V | Hardware test pending. Verify the 33.33 ms frame budget in a release build after thermal warm-up, including the first use of each major weapon and the final boss. |

---


## Dynamic 3-Act Stages, Physical Structures & Live Environmental Events

Stages evolve dynamically from high-altitude reconnaissance into banking canyon slaloms, interactive physical obstacles, and live battlefield weather events:
* **3-Act Flight Camera & Lighting Choreography:** Stages transition smoothly from **Act I High-Altitude Cruise** into **Act II Canyon Banking Slaloms & Supersonic Low-Altitude Dives** (`1.55×` terrain velocity, banked 3D shaders, diagonal speed streaks, and shifting 3D lighting) before escalating into **Act III Boss Phase Alert Moods**.
* **Physical 3D Stage Structures & Objectives:**
  * **Armored Gantry Bridges & 360° Surface Rotary Turrets:** Scrolling 3D steel truss spans create canyon chicanes carrying 360°-tracking twin-barrel **Surface Rotary Turrets** and **Armored Supply Vault Pods**; clearing every mounted target on a span triggers **`★ GANTRY CLEARED +1,500! ★`** + bonus Shards (and Phase-Dash/Overdrive lets you boost over low-altitude spans).
  * **Destructible Rotating Laser Windmills:** Octagonal 3D Reactor Hubs scroll down the corridor while sweeping `2` or `3` radial HDR laser arms—fly rhythmically inside safe quadrants, Phase-Dash across a beam (`+500`), or focus-fire the Reactor Hub to shatter the entire Laser Mill early!
  * **Holographic Slipstream Overclock Conduits:** Scrolling neon-mint speed highways (`^ ^ ^` chevrons) that reward aggressive positioning with **`+42%` Weapon & Drone Fire Rate, `+18%` Flight Agility, and `+3.8%/sec` Overdrive Reactor charge**.
  * **Telegraphed Orbital Bombardment Zones:** Shrinking circular artillery reticles (`1.32s` countdown) that detonate for massive environmental splash damage against **any enemy squadrons lured inside** (as well as careless pilots!).
  * **Armored Supply Convoy Trains:** 3-pod cargo convoys delivering guaranteed tactical Power-Ups when intercepted.
* **10 Live Per-Sector Atmospheric & Physics Events:**
  1. *Stratosphere Dawn* — **Jetstream Crosswind Squall** *(lateral high-altitude gusts; holding Focus locks thrusters steady)*
  2. *Neon Kowloon Abyss* — **Cyber-Grid EMP Blackout** *(canyon walls arc EMP lightning directly into enemy ships, stunning weapons)*
  3. *Abyssal Biolume Trench* — **Abyssal Riptide Current** *(sweeps floating Sonar Depth Mines across enemy lanes for chain blasts)*
  4. *Shattered Kuiper Ring* — **Crystal Meteor Cross-Shower** *(diagonal high-speed crystal meteoroids streaking across lanes)*
  5. *Dreadnought Graveyard* — **Orbital Artillery Broadside** *(background capital ships shell battlefield target reticles)*
  6. *Magma Foundry Core* — **Volcanic Updraft Overcharge** *(supercharges Overdrive Reactor gain + sequential thermal geysers)*
  7. *Verdant Xeno-Hive* — **Biolume Spore-Wind Bloom** *(drifts Volatile Bio-Spore Pods into alien packs for acid chain reactions)*
  8. *Cryo-Aurora Citadel* — **Diamond-Dust Blizzard Squall** *(diagonal sub-zero gale banking through the glacial canyon)*
  9. *Chrono-Matrix Core* — **Data-Slipstream Overclock** *(projects high-speed Slipstream Boost Conduits down the AI core)*
  10. *Hyperion Singularity* — **Coronal Solar Flare Surge** *(passive Overdrive surge + relativistic solar bombardment strikes)*

---

## Upgradable Striker Ships & Hangar Workshop

Collect magnetized **Aether Shards (`◆`)** from destroyed enemies, Golden Aether Couriers, Gantry Clears, crystal asteroids, bullet-cancels, and `S / A / B / C` Sector Clear Medals to upgrade **8 persistent ship systems (`Lv 1 → Lv 6` each, with free Respec/Refund)** and pilot **3 distinct Striker Airframes**:

| Striker Ship | Unlock | Role & Handling | Signature Overdrive Superweapon (`L2`) |
| :--- | :---: | :--- | :--- |
| **VX-01 VALKYRIE** | Starter | Balanced forward-swept interceptor | **Solar Aegis Lance:** Screen-piercing prismatic mega-beam + bullet-vaporizing shield |
| **VX-02 PHANTOM** | Clear Sector 03 or `450 ◆` | High-speed stealth delta-dart, tight hitbox & wide Graze field | **Chrono-Blade Storm:** Dilates enemy bullets to `28%` speed + launches 20 homing quantum blades |
| **VX-03 HYPERION** | Clear Sector 06 or `900 ◆` | Heavy twin-boom armored gunship, `+24%` weapon damage | **Supernova Orbital Barrage:** Thermobaric orbital carpet-bombing + 360° reflective dome |

### 8 Persistent Hangar Upgrade Systems (`Lv 1–6`)
1. **Main Cannon Core** — Adds 22% base damage and 6% base fire rate per tier.
2. **Reactive Hull Armor** — Expands Max Hull Integrity (`+34 HP` per tier).
3. **Aegis Hex Shield** — Adds 26 shield and 2.4 base recharge per second per tier.
4. **Wingman Drone Pods** — Deploys a drone at tiers 2 and 4. Every tier above 2 adds 20% base drone damage. Two drones can intercept light bullets.
5. **Seeker Missile Bay** — Auto-fires salvos of `2–6` curved homing micro-missiles with splash warheads.
6. **Vector Phase Drive** — Boosts flight agility and reduces **Phase-Dash** invulnerability cooldown.
7. **Graze & Tractor Field** — Widens Aether Shard magnetic pull range and **Bullet-Graze** combo/Overdrive harvest halo.
8. **Overdrive Reactor** — Adds 15% starting charge and 0.45 seconds to full Overdrive per tier.

---

## 4 Primary Weapon Systems & 11 Tactical Power-Ups (`15` Total Pickups)

Switch primary weapons anytime mid-flight (`North` / `Q` / `Tab`) or collect floating hexagonal Power-Up Capsules (tracked live on the Right Tactical HUD Rail's **ACTIVE SYSTEMS** panel):

* **Primary Weapons (`Lv.1 → Lv.5` + `HYPER OVERCHARGE`):** **`[V]` Vulcan Pulse**, **`[L]` Prism Laser**, **`[P]` Helix Plasma**, and **`[T]` Tesla Railgun**.
* **Tactical & Field-Construct Power-Ups:** **`[◎]` Orbital Glaive Ring** *(3 spinning bullet-shredding plasma saws)*, **`[❄]` Cryo Stasis Nova** *(frost blast + `50%` enemy Cryo-Dilation)*, **`[M]` Missile Swarm Pod** *(14-missile Macross circus salvo + rapid seeker overdrive)*, **`[◈]` Holo-Decoy Mirage** *(mirroring twin wingman firing `55%` synchronized weapons & drawing enemy fire)*, **`[◉]` Singularity Vortex Bomb** *(enemy-pulling mini black hole + supernova)*, **`[✚]` Aegis Nano-Matrix** *(nanite hull/shield regen + full-screen tractor magnet)*, **`[★]` Hyper Power Core**, **`[S]` Aegis Shield & Repair Cell**, **`[D]` Assault Drone Overclock**, **`[⚡]` Overdrive Reactor Cell**, and **`[×]` Chain Multiplier Gem**.

---

## 15 Enemy Combat Archetypes & 8 Interactive Battlefield Structures

* **15 Combat Ships:** **Scout Viper**, **Stealth Cyber-Dart**, **Twin-Rotor Gunship**, **Heavy Battle Frigate**, **Aegis Shield Cruiser**, **Siege Rail Barge**, **Cryo-Seraph Construct**, **Phantom Sniper Corvette** *(tracking-to-locked laser sightline)*, **Aegis Bulwark Vanguard** *(130° directional frontal riot-shield, vulnerable to flanking crits & piercing weapons)*, **Quantum Blink Stalker** *(lateral teleport assassin)*, **Swarm Carrier Drone-Mother** *(launches pairs of Micro-Swarmers)*, **Pyro-Lance Beamer** *(vertical molten plasma column)*, **Bio-Splitter Mitosis Wyrm** *(splits into 2 Micro-Swarmers on death)*, **Micro-Swarmer Interceptor**, and **Golden Aether Courier** *(high-speed treasure jackpot runner)*.
* **8 Interactive Stage & Arena Props:** **3D Gantry Spans**, **360° Surface Rotary Turrets**, **Rotating Laser Windmill Hubs**, **Armored Supply Vault Pods**, **Splitting Large & Medium Crystal Asteroids**, **Abyssal Sonar Depth Mines**, **Paired EMP Barrier Pylons**, and **Volatile Bio-Spore Pods**.

---

## 10 Unique Campaign Sectors & Colossal Boss Fights

| Sector | Waves | 3D Environment & Interactive Set-Piece | Soundtrack Genre | Colossal Sector Boss & Signature Mechanics |
| :---: | :---: | :--- | :--- | :--- |
| **01** | `14` | **Stratosphere Dawn** — Cloud-sea megacity, Gantries & Jetstream Squalls | Orbital Synth-Trance (`128 BPM`) | **Sky Sovereign: Valkyrie-0** *(2 Phases)* — Twin turbofan wings, interceptor deck scrambles & criss-cross Gatling sweeps |
| **02** | `14` | **Neon Kowloon Abyss** — 3D skyscraper canyon, Laser Mills & EMP Blackouts | Cyberpunk Darksynth (`118 BPM`) | **Kuro-9: Nexus Overlord** *(2 Phases)* — 3-lane dash-and-perch kinematics, lunging pincer claws & inward-scissoring cyber-lasers |
| **03** | `15` | **Abyssal Biolume Trench** — Sub-aquatic trench, Depth Mines & Riptide Currents | Sub-Aquatic Liquid Synth (`124 BPM`) | **Kraken-VII: Abyssal Leviathan** *(2 Phases)* — Serpentine figure-8 swim, segmented glowing hydro-tentacles, Depth Mine barrages & tidal rings |
| **04** | `15` | **Shattered Kuiper Ring** — Emerald nebula, Crystal Asteroids & Meteor Showers | Cosmic Arpeggio Breakbeat (`130 BPM`) | **Lithos Prime: Geode Behemoth** *(2 Phases)* — **360°-orbiting Crystal Satellites**, rotating Emerald Prism Triangle Laser Lattice & sweeping Prism Lances |
| **05** | `16` | **Dreadnought Graveyard** — 3D capital-ship wreckage, EMP Pylons & Flak Broadsides | Orbital Wrecker Industrial (`132 BPM`) | **Ironclad Prometheus** *(3 Phases)* — **Triple player-tracking Red Sniper-Railgun Lock Sights**, Paired EMP Barrier drops & flak salvos |
| **06** | `16` | **Magma Foundry Core** — Tectonic lava rivers, Gantries & Volcanic Updrafts | Molten Industrial FM & Taiko (`135 BPM`) | **Vulcanus: Forge Titan** *(3 Phases)* — Arena-flanking Twin Thermal Magma Geyser summons, piston-ramming slag crucibles & molten cluster waves |
| **07** | `17` | **Verdant Xeno-Hive** — Breathing Voronoi hive, Bio-Spores & Spore-Wind Blooms | Bio-Tribal Acid Psytrance (`138 BPM`) | **Xeno-Queen: Mycelia** *(3 Phases)* — Throbbing bio-spore sacs, Volatile Spore Blooms & intertwining Double-Helix DNA streams |
| **08** | `17` | **Cryo-Aurora Citadel** — Glacial mirrors, Laser Mills & Blizzard Squalls | Crystalline Melodic DnB (`142 BPM`) | **Borealis Seraph** *(3 Phases)* — **Quantum Phase-Blink Teleportation**, angelic outward-sweeping Frost Beams & 6-fold Snowflake Mandala |
| **09** | `18` | **Chrono-Matrix Core** — 3D AI circuit tunnel, Firewall Gates & Data-Slipstreams | Hyper-Digital Glitchcore (`145 BPM`) | **Archon Omega: Logic Core** *(3 Phases)* — Stepped grid-glide, **counter-orbiting Hexagonal Bit-Shields**, Firewall Gate summons & 90° Matrix Grid lanes |
| **10** | `18` | **Hyperion Singularity** — Black hole, Gravity Wells & Coronal Solar Flares | Euphoric Supersaw Finale (`148 BPM`) | **Emperor Hyperion** *(4-Phase Finale: `[OVERCLOCK II]` → `[RESONANCE III]` → `[SUPERNOVA IV]`)* — 3D elliptical-orbiting Dyson Pylons, Gravity Wells, Closing Solar V-Jaws Mega-Beams & Firewall Gates |

---

## Difficulty Progression & Anti-Frustration Design

On **Vanguard** and **Ace**, early enemies open fire sooner. Fast campaign and daily clears can draw a pair of flanking scouts. Watch the orange rings under their noses and sidestep the staggered shots. After the first refit, each heavy shot comes with two slower rounds. Red strike circles lock onto your position and detonate 1.32 seconds later. Move out early or lure enemies into the blast.

Steer toward loose pickups. Bonus drops are rarer, repair cells restore half a shield and 14% hull (at least 14 points), and Nano-Matrix heals more slowly. Scheduled supplies still come to you. **Pilot** keeps the gentler attack timing, wider tractor range and more generous repairs.

**Break either gold-marked wing** to expose the boss core. The gold arcs show remaining wing health. On Vanguard and Ace the core takes 45% damage while both wings protect it, then full damage once either breaks. Extra armor in the first three campaign sectors tapers off by Sector 4. On every difficulty, beams and vents deal a fixed hit on contact and respect the usual grace period.

* **3 Selectable Difficulty Presets:** **Pilot (Forgiving)** (`-28%` incoming damage, `0.84×` bullet velocity), **Vanguard (Balanced Default)**, and **Ace Overlord (`+35% ◆`)**.
* **Fairness & Anti-Rage Systems:** Safe Firing Envelope (`≥ 158–195 px` + `0.58s` entry warmup) & Pre-Fire Telegraphs; full-charge **Aegis Shield-Gating** (`≥ 92%` shield absorbs overflow + `115 px` shockwave); once-per-sortie `100%` Overdrive **Emergency Reactor Auto-Save**; preserved Sector Checkpoints with catch-up starting Weapon Power (`Lv.2–4`); **Tactical Salvage Shards** on defeat; and subtle **Adaptive Dynamic Rank & Retry-Streak Assist**.

---

## Running & Building

```bash
# Play locally on Linux (defaults to fast debug-playtest mode; pass --full for shipping Vulkan Mobile)
./games/starbreaker/run.sh

# Compile signed arm64-v8a Android APK for Anbernic RG477V
./build/build_apk.sh starbreaker
```

---

## Controls (Anbernic RG477V & Desktop Keyboard)

| Action | Anbernic RG477V | Desktop Keyboard |
| :--- | :--- | :--- |
| **360° Flight / Menu Navigate** | `D-Pad` or `Left Hall-Effect Stick` | `Arrow Keys` or `W A S D` |
| **Fire Weapons (Auto-Fire Toggleable)** | `South Face Button (A/B)` or `R2 Digital Trigger` | `Space`, `Z`, or `J` |
| **Focus Strafe (Precision Hitbox)** | `West Face Button (X/Y)` or `L1 Bumper` | `Shift` or `K` |
| **Phase-Dash (i-Frame Vector Boost)** | `East Face Button (B/A)` or `R1 Bumper` | `C` or `L` |
| **Overdrive Superweapon (`≥50%`)** | `L2 Digital Trigger` | `E`, `X`, or `F` |
| **Chrono** | `Select` or `R3` | `R` |
| **Cycle primary weapon** | North face button | `Q` or `Tab` |
| **Upgrade Shop from title** | North or west face button | `H` or `U` |
| **Hangar pages** | North face button or tap the page | `Tab` or `Q` |
| **Course and prototype shop** | D-pad, then south face button or tap a route or item | Arrow keys, then `Enter` |
| **Choose and install field refit** | Left or right, then south face button. Tap a card to install it directly. | Left or right, then `Enter` or `Space` |
| **Pause / Tactical Options** | `Start` | `Esc` or `P` |
