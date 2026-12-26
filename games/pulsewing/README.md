# Pulsewing

Pulsewing — zero-install open-source browser game on Open Slop Arcade.

Pulsewing — zero-install open-source browser game on Open Slop Arcade.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.pulsewing.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/pulsewing/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/pulsewing
```

---

# Pulsewing

One-button flight across four selectable sectors, each with branching passages and a distinct three-stage boss before a 90-second shutdown. The original Reactor 136 BPM Web Audio soundtrack layers kick, snare, hats, bass, chords and arpeggios as the run builds, then adds combat percussion and a darker meltdown progression. All music and pickup, shield, missile, beam and explosion effects are synthesized locally.

| Sector | Theme and encounters | Music | Finale |
| --- | --- | --- | --- |
| Neon Reactor | Neon circuitry, drift/iris gates and beam locks | Transmission 001 · 136 BPM techno | Warden |
| Glacier Relay | Aurora ribbons, destructible crystal walls, falling ice, frost bands | Polar Current · 164 BPM liquid drum & bass | Prism Archon |
| Cinder Foundry | Molten factory, piston presses, furnace vents, ricocheting slag | Iron Pressure · 148 BPM industrial techno | Furnace Titan |
| Void Cathedral | Orbital ruins, gravity wells, phase gates and optional rift jumps | Midnight Singularity · 122 BPM cosmic bass | Null Seraph |

All sectors are available immediately. Each has its own backdrop, palette, percussion/bass/lead arrangement, hazard effects, boss attacks, scoreboard and medals. A clear earns bronze; 25,000 earns silver; 40,000 earns gold. The result screen offers the next sector or a replay. Rifts award points once and refuse an exit inside a gate wall.

Tap Space, W, arrow up or the playfield to rise; hold to climb, release to fall. Controller A/right trigger also rises. Escape/P/Start pauses. Three shields, post-hit protection and roomy introductory gates help players learn. Encounter transitions at 22, 44 and 64 seconds restore one missing shield. Perfect centers and riskier edge grazes earn extra points; clean passes raise a multiplier to ×8 and charge automatic six-second triple-shot overdrive. The same encounter sequence makes retries learnable.

Focus is a rechargeable precision ability available in every sector: **F / Shift**, the on-screen **FOCUS** button, or controller **LB** activates three seconds of real foreground time. World motion, enemy fire, weapons, warning countdowns, powers and the level clock run at 32% speed. The ship responds at 65% speed with smaller taps, softer gravity and lower held-climb speed. The scene becomes grayscale with a smooth 5.5% zoom and a focus reticle; reduced motion skips zoom and shake. Music drops in pitch/tempo with a low-pass sweep, then recovers. Damage still applies.

Each run starts full. After Focus ends, active play refills it in 18 seconds; clean gates add 10% and capsules add 15%. Recharge cannot accumulate during Focus. Pauses, menus and hidden tabs freeze both its duration and refill. A visible meter and countdown show its state. Repeated/held activation cannot spend another charge. Temporary charge stays out of cloud saves; records and leaderboards keep their existing meanings. Focus can lengthen a run's wall-clock duration because the 90-second encounter clock slows.

**Boost** adds a forward dash in every sector: press **D / →**, tap **BOOST**, or use controller **RB**. The ship accelerates 140 scaled world units forward, holds that position for the rest of its 1.1-second thrust, then drifts back more slowly than the corridor scrolls. Vertical steering, automatic fire and collisions remain active. A long amber exhaust, speed streaks, thruster sweep and charge meter mark activation; reduced motion removes streaks and keeps a steady short exhaust. Focus slows the dash and its recovery along with the world, allowing precise combined maneuvers.

Boost starts full and recharges in 10 seconds of real active play after thrust ends. Clean gates replenish 12%; capsules replenish 20%. It cannot recharge during thrust, repeated activation cannot spend twice, and pause/menu/hidden states freeze it. Retry resets both abilities. Forward movement checks collisions at 120 Hz even when a caller supplies a larger step. Recovery cannot bring a passed gate back across the ship, and entered/count flags keep route and gate rewards single-use. Boost charge and uses are transient and do not change save contracts or score metrics.

Four forks each offer two physical passages with a solid divider. The wider upper Arsenal supplies offensive power-ups; the tighter lower Salvage supplies utility powers and an extra 150 base points for a clean exit. Pickups sit in the safe passages. Weapon effects stack, repeated pickups refresh their bounded durations, and the HUD shows remaining time and shield charges:

| Capsule | Effect |
| --- | --- |
| Prism | Three-way spread fire for 9 seconds |
| Seeker | Homing micro-missiles for 10 seconds |
| Aegis | Two additional absorbed hits, lasting up to 14 seconds |
| Chrono | Slows enemies and hostile projectiles for 8 seconds; player controls and the shutdown clock keep their normal speed |
| Arc Lance | Piercing, double-damage bolts for 8 seconds |
| Nova | Instant drone/mine/hostile-shot/security-laser clearance, reactor damage and overdrive energy |

Drifting gates, breathing iris shutters, rotating destructible mines, updrafts/downdrafts, shooting sentries and lasers vary the flight corridor. Beam warnings lock to a visible height before firing; their countdown and hazard position remain visible with reduced motion enabled.

Enemy waves now escalate from three drones every 2.85 seconds to four every 2.55 seconds, then five every 2.25 seconds. Every sector schedules 92 enemies before its boss (previously 51). Staggered, alternating formations spread across different heights. Fast lime interceptors weave through the formation; aimed gunners alternate with amber three-shot sentries, with occasional second gunners in the final stretch. Pink diamond patrols return fire from the very first wave after a 0.85-second target lock. Amber triangular minelayers deploy one fragile, shootable mine after a 0.8-second warning; the mine has another 0.8 seconds of harmless arming time. Lime interceptors slow down, hold their altitude and mark a target for 0.9 seconds, then commit to a 0.65-second dive without tracking subsequent movement. Specialist shooters retain their 0.7-second target lock. Each action has a distinct visible label, charging ring and synthesized sound; destroying an attacker cancels its pending attack. They cannot shoot from offscreen or at point-blank range. Enemy travel and shot speeds adapt to narrow flight fields to preserve reaction time. Focus and Chrono slow movement and charge warnings, and reduced motion retains all warning cues. Interceptors and patrol drones stay fragile; late-sector gunners and sentries carry two-hit armor.

At 64 seconds the Warden clears the corridor for its arena. Destroy both glowing shield satellites to expose the core, dodge fan volleys and targeted beam locks, then finish its low-health meltdown phase. Damaging the shielded core cannot skip the satellites. A successful kill clears enemy fire and ends with a brief destruction sequence; surviving the timer alone is not a victory. Strong route/loadout choices allow faster clears. Existing high-score and gate-count records remain retained, with the same bounded casual scoring metrics.

The game fills the browser viewport on the title screen and during play. Sector selection overlays the live scene; the flight HUD sits at the screen edges, with settings, the flight guide and native fullscreen available from pause. The four backgrounds add flowing circuit packets and rotating power couplings, aurora curtains and layered snow, moving factory pistons with lava and smoke, and accretion streams with orbital debris. Scenery follows the world clock, freezes on pause, slows with Focus and becomes still with reduced motion. Canvas resolution is capped at three million pixels for large and high-density displays. These are presentation changes: no additional analytics events, save fields or scoring metrics are introduced.

The DOM-free deterministic engine uses a 120 Hz simulation and swept projectile collisions. Canvas effects have bounded particle counts and a reduced-motion option. Music and effects can be disabled independently. Hidden tabs and focus loss pause play and music. Desktop, portrait phone, landscape and fullscreen layouts are supported.


Records use the registered `pulsewing/progress` envelope schema 1, profile version 2. Legacy version 1 migrates its best/gates/clears to Reactor and receives a bronze medal if previously cleared. Each sector independently bounds best (10,000,000), gates (40), clears (1,000,000), and medal (0–3, requiring a clear). Conflict merges retain maxima. Server downgrade guards reject a version-1 overwrite after version 2. Flights are transient. Shared saves SDK 0.27.0 owns UID isolation, explicit guest import, revision conflicts, retries and resets. Automatic score checkpoints capture each sector's score/gates during active play, boss entry, each boss phase, core destruction and before terminal/restart/navigation transitions. Eight separate boards preserve Reactor's original IDs. Account bests survive progress reset; account deletion removes them. No manual score submission or analytics consent dependency.

Analytics assessment: optional bridge 0.27.0 records loaded/start/end, completed/lost outcomes and real foreground active time for bounded `reactor`, `glacier`, `foundry`, `void` modes. These lifecycle events cover destination participation and completion; menu/settings/leaderboard/challenge actions reuse approved events. Temporary combat details, including Focus and Boost activation and enemy spawning, return fire, mine drops and committed dives, need no additional telemetry. The enemy behavior update uses existing sector start/end outcomes and active play time; it does not create new modes, progress fields or score metrics. Both abilities remain inside the current run and count real foreground play time through the existing shared tracker; neither emits extra start/end events. Default-on production collection respects saved opt-outs and is disabled in local previews. Browser tests verify sector transitions, four medals, separate records and old guest migration; cloud tests verify independent boards and reset-retained scores with analytics declined.

Publish through `./deploy.sh`; the arcade card lives only in `apps/arcade/index.html`. Deploy the backward-compatible server contracts/boards, then the new immutable analytics assets through the platform publisher, then this game. Retain older immutable SDK releases and vendored pins. Fonts are vendored with their OFL licences; artwork is original SVG and Canvas geometry.
