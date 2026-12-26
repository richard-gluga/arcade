# Chrono Rift

Sci-fi action · Quantum roguelite — 4 Exo-Frames · 32 augments & evolutions · Rift Heat & Daily.

Pilot four unlockable Exo-Frames across deformable spacetime warp-grids. Engage Chrono-Dilation & Perfect-Timing slow-mo, fuse paired augments into 8 Evolutions, chart branching sector routes through Elite incursions, Rift Anomalies & the Quantum Bazaar, conquer five signature Dyson Titans, and push Rift Heat 1–10 or the seeded Daily Rift.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.chrono_rift.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/chrono_rift/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/chrono_rift
```

---

# Chrono Rift

A futuristic quantum sci-fi action-roguelite arena shooter built for the More AI Slop arcade. Pilot four unlockable **Exo-Frames** and eight specialized ships across a **deformable 3D spacetime warp-grid**, bend time with **Chrono-Dilation** and **Perfect-Timing** slow-motion, fuse cybernetic synergies into **8 Augment Evolutions**, chart branching sector trajectories through **Elite Incursions**, **Rift Anomalies**, and the **Quantum Bazaar**, and conquer five **Dyson Megastructure Titans**.


## Keyboard controls

Press **Enter** in the Hangar to launch or resume. Steer with **WASD** or the **arrow keys**. The ship turns and fires automatically, leading moving enemies and prioritizing boss weak points. Brackets show the target. A small arrow points toward targets outside the view.

| Keys | Action |
| --- | --- |
| `Space` or `E` | Use your skill. Valkyrie blinks in the direction of movement, or toward the target when stationary. |
| Hold `Shift` or `Q` | Slow time. Release to recharge Flux. |
| `T` / hold `J` | Toggle automatic fire for this session / fire manually. Aiming stays automatic. |
| `1–3` or arrows and `Enter` | Choose an augment or route. |
| `R` / `Tab` to Banish and `Enter` | Reroll the draft / replace one card. |
| `1–5` / `Esc` | Buy a numbered Bazaar offer / leave the shop. |
| `Esc` or `P` | Pause or resume combat. Use `Esc` to close a menu or return from the results screen. |
| `F` / `H` / `M` | Open the Foundry / open the field manual / mute or unmute. |

Use `Tab` and `Shift+Tab` to move between menu controls and `Enter` to activate them. Mouse movement and clicks have no effect on flight or weapons. Touchscreens retain the left movement stick, right aim and fire stick, skill and Chrono buttons, and a saved auto-fire preference.

## Orbital station and persistent campaigns

Press **O** in the hangar. Keys **1–5** switch tabs. Use **Tab** and **Enter** to select a control.

1. **Fleet** offers eight specialized ships. Thorn is available immediately. Select an original chassis in the hangar to return to its standard weapons.
2. **Systems** upgrades hull, flux and orbital support. Activate a skill inside a fracturing planet’s green circle to save it. Survivors send a turret. Shattered planets leave cover. Black holes consume neighbouring sectors and leave wrecks to salvage.
3. **Missions** offers an eight-wave weekly expedition with a fixed kit and rotating rules, plus four-wave prestige trials. A trial victory unlocks the selected chassis’s alternate skill. Launching a mission replaces the current checkpoint.
4. **Signal** records one coordinate per Campaign run after defeating a sector boss. Three coordinates unlock the Origin and four possible futures. A pending choice survives closing the results screen.
5. **Archive** tracks lost pilots, phenomena, legendary feats, mutations and five weapon blueprints. Pair the listed augments in a single run to activate an ultimate.

Fallen pilots retain their ship, wave and loadout. On the next ordinary run, press **1** to rescue a wingman or **2** to break the echo and claim an upgrade. During a fleet war, press **1** or **2** to help a faction, **3** to fight both or **4** to steal the reactor. Look for the green exit when the moon destabilizes.

Hold **C** or Chrono to face the Watcher. Flee the Devourer’s wall, leave the Silence’s field, evade the Infinite Serpent and keep your distance when the False Sun opens its eye. Enter a green breach while three horrors are present to earn a legend.

The schema-1 save slot accepts inner versions 1–3. Version 3 keeps the station, sector chart, ending decisions and three compact lost builds inside the existing private save. Weekly, trial and Origin runs use the Campaign lifecycle and its existing bounded frame, route, draft, wave and sector events. They award no Campaign wins or Heat unlocks. The five retained account metrics are unchanged.

## Surviving a rupture

The first wave opens two wormholes. Fly through either one for three seconds of overdrive. When a planet breaks apart, its shockwave clears incoming fire and leaves shards behind.

**Run from the hunters.** The Unwritten charges down the marked lane. The Missing Hour jumps to a projected position. They cannot be killed, so auto-aim keeps tracking ordinary enemies. Enter the green breach when it opens to restore shield and refresh your skill, or stay alive until the timer expires. Clearing the wave also ends the pursuit.

**Let the Colossi fight.** Each ship loses its armour when it fires its first lance. Dodge the dashed lanes, let the capitals hit each other and be ready for the survivor to turn on you.

| Signal | What to do |
| --- | --- |
| Black hole | Steer against the pull. Lead enemies into the dark centre, where ships and hostile shots disappear. |
| Neutron star | Watch the two sweeping jets. Slow time to slip between them. |
| Supernova | Keep ahead of the expanding ring or trigger a skill as it passes. |
| Time reversal | Your echo retraces your path and repeats shots while hostile fire reverses direction. |

These encounters appear in Campaign, Daily Rift, Endless Breach and Overclock Blitz. The simulation derives their order from the wave, route and Daily seed or Heat. Resuming combat restarts the wave with the same encounter order. Sector Titans keep their own attack patterns.

## Four Unlockable Exo-Frames, Mastery & Hull Paints

| Exo-Frame | Unlock | Primary Weapon | Signature Skill (`Space` / `E`) |
| --- | --- | --- | --- |
| **Valkyrie-X** | Standard Issue | **Twin Tachyon Rail-Lances** (overdrive pierce every 4th burst) | **Phase Blink & Echo Decoy** (quantum teleport + aggro decoy shattering into 8 homing shards) |
| **Aegis-9** | Defeat `SOL-ARCHON` or `⬡ 350` | **Ricochet Photon Chakrams** (multi-bounce energy discs) | **Aegis Reflector Pulse** (parries enemy projectiles back as hyper-velocity golden bolts) |
| **Spectre-Zero** | Defeat `CRYO-HYDRA` or `⬡ 650` | **Phase Tether & Void Bolts** (homing void bolts + locking resonance beam) | **Singularity Rift** (deploys a gravitational black hole that pulls swarms inward & detonates) |
| **Helios-Prime** | Defeat `PARADOX ENGINE` or `⬡ 950` | **Solar Cannon & Wing-Drones** (2 autonomous escort drones) | **Dyson Orbital Lance** (sweeps a colossal satellite laser beam across the arena) |

Each Exo-Frame earns **Mastery XP (Lv 0–10)** across runs, unlocking **5 cosmetic Hull/Beam/Thruster Paints** (*Factory Finish*, *Solar Gold*, *Void Violet*, *Crimson Nova*, *Prismatic White*).

## Spacetime Combat, Build Synergies, Routes & Modes

- **Chrono-Dilation, Perfect Timing & Overclock Tiers** — Hold `Shift` or `Q`, or tap `CHRONO` on touchscreens, to slow enemy ships and projectiles while a real-time Web Audio resonant low-pass filter warps the soundtrack. Trigger your Signature Skill right before impact for **Perfect Timing** (slow-motion surge, `+35` Flux, `50%` cooldown refund, `+2` combo). Push streaks through **OVERCLOCK (`×5`)**, **HYPERDRIVE (`×10`)**, **SINGULARITY (`×25`)**, and **TRANSCENDENT (`×50`)**.
- **32 Quantum Augments, Set Bonuses & 8 Evolutions**: Draft rarity-weighted augments (`Common` → `Legendary`) with **Reroll (`R`)** and **Banish** tokens. Stack 3 matching tags (`WEAPON`, `CHRONO`, `DEFENSE`, `OFFENSE`, `SKILL`) for build-defining **Set Bonuses**, or pair ingredient modules to unlock **8 Evolutions** (*Storm Lattice*, *Prism Storm*, *Event Horizon*, *Infinite Ricochet*, *Chronoshift*, *Aegis Eternal*, *Nanite Phoenix*, *Twin Paradox*).
- **Branching Routes, 6 Rift Anomalies & Quantum Bazaar**: Between waves, choose between **Standard Breach**, **Elite Incursion** (armored/swift/volatile/barrage elites + Rare+ draft), **Quantum Bazaar** (black-market augments, repairs & draft tokens), **Repair Dock**, and **Rift Anomaly** (*Gravity Storm*, *Prism Surge*, *Bullet Storm*, *Golden Swarm*, *Temporal Flux*, *Volatile Cores*).
- **Five Signature Megastructure Titans**:
  1. **SOL-ARCHON**: Orbiting reflective Solar Mirrors that shield the core until shattered.
  2. **CRYO-HYDRA**: Articulated sub-zero tail chain protecting the core + thruster-chilling frost bolts.
  3. **PARADOX ENGINE**: Manifests temporal Echo Clones that rewind boss damage until destroyed.
  4. **EVENTIDE LEVIATHAN**: Telegraphed Gravity Collapse followed by a `2×` damage Exposed Core window.
  5. **ARCHITECT PRIME**: Cycles through mimicking all four Exo-Frame Signature Skills, including a golden Reflector Shell.
- **Four Mission Modes & Rift Heat (`0–10`)**:
  - **Campaign**: 5 Dyson Sectors across 20 waves. Winning unlocks **Rift Heat 1–10** (`+15%` score & `+8%` shards per level).
  - **Endless Breach**: Infinite escalating waves cycling through all five megastructure biomes (supports Rift Heat).
  - **Overclock Blitz**: High-adrenaline 180-second arcade score-attack trial with instant level-up synergies.
  - **Daily Rift**: Shared 12-wave deterministic daily seed with a fixed Exo-Frame, starting augment, two Heat modifiers, and daily streak tracking.

## Verification & Checks

From this game directory, run `node scripts/balance-sim.mjs 16 campaign keyboard` to compare seeded runs across all four frames with eight-direction movement, a quarter-second reaction interval and no Foundry upgrades. Use `idle` in place of `keyboard` to measure how far automatic fire alone can carry a stationary ship. These simulations exercise the engine. The browser suite checks actual keyboard and touch input.

Keyboard actions use the same run lifecycle, active play timer and bounded `chrono_action` events as touch controls. Keys and targeting data stay local.
