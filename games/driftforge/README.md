# Driftforge

Adventure · Space mining — 72 missions · 12 bosses · 3 ships.

Mine rare crystals, outfly pirates and take on the Hollow Fleet. Will you repair your ship or double the bounty on your next fight?

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Artwork generation prompts documented in [ARTWORK.md](ARTWORK.md).
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.driftforge.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/driftforge/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/driftforge
```

---

# Driftforge


- Tap an asteroid to fly into range and start mining. Tap empty space to fly, or steer with WASD and the arrow keys. Space mines the selected rock. Steer to dodge while cutting. Drifting out of range costs progress, and interrupted cuts slowly fade.
- Let a cut finish, or tap Mine again when the marker is in the gold band. Tapping early stalls the cutter. A perfect cut is worth 50% more. Three consecutive perfect cuts double the price of all newly mined ore for 12 seconds. Chain breaks within eight seconds for an additional bonus.
- Scan with Q. Rich rocks marked ×2 pay double. This multiplier and the perfect streak multiplier share a cap of ×2. Tap the signal to approach a discovery.
- Tap Sell (R) for a quick trade. Tap the cargo readout (M) to see a breakdown or route to the station for an automatic sale at a 25% premium. Upgrade your fleet at the Shipyard (U). Open the Galaxy map (G) to unlock sectors or return to familiar ones for free.
- All four discoveries open the next galaxy. Ship ownership, modules, credits, contracts and lifetime records carry over. Sector permits and signal benefits reset. New galaxies have different fields and a price bonus up to 350% of the original price.
- Escape pauses and opens audio, help, privacy and rankings. Use the account menu for sign-in, save choices, home and progress reset.

## Competing for ore

- Rival miners follow valuable rocks and drill them with green beams. Their green ring shows progress. Finish first for a 25% bonus or lose the rock.
- Pirates attack in the belt while you mine. Keep cutting, tap a pirate or Fight (F) to divert power to weapons, or Boost (Shift) to escape. Tap ore to switch back. Use asteroids as cover and dodge red firing lines.
- Win for a core and 60% more cargo value. A defeat halves cargo value. Ships, gear and banked credits are safe. During pursuit the market and jump drive are jammed. Escape by staying more than 620 m clear for 1.2 seconds or reaching the station. Tap Cargo (M) to head there.
- Opening a saved pursuit keeps your cargo and hull damage. The patrol returns at full strength. Drift, partial cuts, rival positions and projectiles are temporary.

## The Hollow Fleet

Open Campaign (C). If carrying ore, sell and launch with a single tap. Each of the 12 chapters contains six missions and ends with a flagship. Missions combine nine objectives across 409 stages. Chapter rewards, weapons and refits carry over between fights.

- Weapons fire automatically. Tap a ship to focus fire, steer away from red sights, use Dash (Shift) to dodge and Pulse (Space) to clear incoming fire. Guide (E) flies toward the objective.
- After five seconds the next stage starts with a 42% repair. Choose Repair (Space) to skip the wait or ×2 (R) to take a harder fight for double the next bounty without repairs. Pause stops the countdown. Extract early to bank 65% of the pot. A defeat costs 35% of unbanked credits. Reloading restarts the current stage with the same stakes.
- After an ordinary mission the campaign button launches the next mission directly. Chapter endings include the story and unlocked blueprint.

## Saving and tests

A flight resumes at its saved position with its field seed, ore replacements, cargo value and purchases. Flight orders, partially cut rocks, vent timers, scanner effects and streaks are temporary. Guest play uses the shared local store. The optional standalone guest fallback uses only driftforge:guest:v1. Sound preferences use driftforge:audio:v1. The shared SDK manages account namespaces, conflicts and retries. Best earnings, sale, tonnage and surveys are player-reported account records.

Run npm test for simulation and progression and npm run check for assets, syntax, contract parity and pinned releases. With the demo arcade running, npm run test:browser exercises real controls, sound, menus and restoration. npm run test:combat covers encounters, risk choices, stage restoration, touch controls and refits. npm run test:field checks live pursuits, escaping, quick trading and automatic repairs. npm run test:cloud uses temporary demo identities to test offline upgrades, automatic rankings, cross-browser restore, reset and deletion. Set ARCADE_TEST_URL to the local origin for an alternate demo port.

The existing mining_action event records patrol start, victory, loss and safe passage (choices 0–3). Restoring the patrol does not emit a new start. Rival activity and individual shots are simulation details and generate no events. The existing automatic scores still checkpoint at encounters, stages, sales and departures.

The renderer uses Canvas 2D and the soundtrack uses Web Audio. [Artwork and prompts](ARTWORK.md) document the original visual assets.
