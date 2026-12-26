# Sunset Slipstream

Arcade racing · Coastal road trip — 18 tracks · 16 cars · 8 championships.

Race 18 circuits with original 16-bit soundtracks through an eight-championship career. Buy 16 cars, tune 14 part categories through five stages, earn licenses and chase your ghosts. Choose Rookie, Sport or Pro; play with keyboard, controller or touch.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.sunset_slipstream.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/sunset_slipstream/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/sunset_slipstream
```

---

# Sunset Slipstream

An original 16-bit pseudo-3D racer with a camera behind the car, momentum-based steering, recoverable slides, visible rear-quarter turning, tyre smoke/squeal and procedural FM/chiptune music. The arcade sprint and untimed Free Drive follow three connected coastal stages. The expanded career offers 18 circuits, 16 purchasable cars and 33 rounds across eight championships.


## Career and balance

| Championship | Rounds | Laps per race | Prize multiplier |
| --- | --- | --- | --- |
| Coastal Club | 3 | 2 | 1 |
| Highland Tour | 3 | 2 | 2 |
| Sunset Masters | 3 | 2 | 3 |
| Valley Invitational | 4 | 2 | 4 |
| All Weather Cup | 4 | 2 | 5 |
| International GT | 5 | 3 | 7 |
| Peak Endurance | 5 | 3 | 9 |
| World Tour Finals | 6 | 4 | 12 |

Five named rivals race at a fixed pace appropriate to each championship. Rookie reduces that pace to 88%; Sport is the default; Pro raises it to 110%. Difficulty freezes in each new race and changes apply only to future starts. Rivals do not become faster because the player buys upgrades, and new races remove the gap-triggered catch-up burst. Rivals choose an evasive line near the player to reduce repeated contact. Original in-flight races retain their old behavior.

Finish positions score 10 / 7 / 5 / 3 / 2 / 1 championship points. A top-three cup finish unlocks the next tournament. Ties use wins, summed places, latest round and grid order. Completed cups can be replayed without entry fees. Returning players who already earned a Sunset Masters podium immediately unlock Valley Invitational; this access repair grants no duplicate money or titles. New races pay $1,200 / $700 / $350 / $180 / $120 / $80 times the cup multiplier; retirements pay nothing. Cup podium bonuses are $3,000 / $1,800 / $900 times the multiplier. All difficulties pay equal prizes. Results and rewards settle exactly once, before the ceremony. A perfect first career earns $376,200, with repeat cups, licenses and Club events providing further income for collecting cars.

The original eight cars remain, joined by Mica Sprint Cup, Boreal Trail X, Vandal Cobra, Zephyr Feather, Aurora Vector, Vesper V12, Solstice RSX and Kestrel Apex LM. Fourteen part categories have five purchased/refittable stages: engine, turbo, transmission, tires, brakes, suspension, differential, weight, aero, nitro recovery, exhaust, ECU, cooling and chassis. Works stage four unlocks after Sunset Masters; Prototype stage five after All Weather Cup. Previous stage prices stay unchanged. Exhaust adds power while removing mass; ECU adds power and reduces turbo lag; cooling extends boost and improves recovery at a weight cost; bracing sharpens response and steadies the rear with extra mass.

Eight setup controls, four presets, paint, graphics, wheels, race numbers and three private named setup slots belong to each car. Performance ratings guide cup preparation. A free test drive on any circuit previews a car, part or tune without changing saved races, buying anything or awarding records. In-flight builds lock garage writes. Garage comparisons show actual computed effects; traction control, ABS and driving assists support learning.

## Circuits and original music

Each circuit has a unique continuous road and original 32-bar arrangement, including opening riff, two themes, breakdown and reprise. A final-lap part starts on the actual final lap. Coast, canyon, forest, alpine and neon scenery now include harvest fields/windmills, wet docks/coast, volcanic ridges and northern lights. Rain reduces available grip; rough roads reward appropriate suspension tuning.

| Circuit | Original score |
| --- | --- |
| Palm Coast Circuit | Saltwater Circuit |
| Copper Canyon | Redline Mesa |
| Harbor Lights | Afterglow Avenue |
| Pinecrest Rally | Canopy Chase |
| Alpine Skyline | Above the Clouds |
| Golden Bay | Golden Hour Grand Prix |
| Mirage Speedway | Heatwave Overdrive |
| Midnight Express | Neon Velocity |
| Sunset Crown | Crown of the Coast |
| Verdant Valley | Harvest Horizon |
| Stormbreak Docks | Rain on Chrome |
| Cedar Switchbacks | Cedar Rush |
| Glacier Run | Crystal Altitude |
| Cinder Peak | Magma Redline |
| Starlight Ring | Orbital Disco |
| Windmill Plains | Fields of Gold |
| Tempest Coast | Thunder Tide |
| Aurora Summit | Northern Crown |

The bounded Web Audio synth uses original FM instruments and synthesized percussion, with no remote samples. Music/effects volumes and mute persist separately. Audio starts after a gesture and falls silent in menus, account/privacy overlays, hidden tabs and unfocused windows. Reduced motion retains useful steering cues without camera shake. The bundled Barlow font retains its OFL license.

## Club, controls and saves

Motorsport Club includes six loaner license tests, once-only bronze/gold prize cars and liveries, five rival rematches, four rule-based championships and standing-start ghost laps on all 18 circuits. A ghost retains its exact 129 distance-indexed `{t,x}` samples, two splits, time and frozen build. Ghost conflicts choose the minimum completed time and keep that entire record together.

Keyboard, standard gamepad and simultaneous phone pedals are supported. Controls & Accessibility offers remapping, sensitivity/deadzone, steering/braking/auto-throttle assists, HUD/touch sizing, mirrored pedals, high contrast and reduced motion. Disconnecting a controller pauses play. Menus scroll internally without document overflow. Introductions and result ceremonies are skippable and pause with the game.

Version 7 progress keeps independent arcade, career and Club runs. The complete `sunset-slipstream-v6/` dependency closure freezes v1–v6 validators, catalogues, physics and AI. Migration adds empty new car/part/cup/ghost slots and expands notebook entries, preserving historical runs and ghost builds byte-for-byte, cash and paid receipts. New `season:2` races use the expanded rules and frozen per-race difficulty. Wallet, garage, settings, rewards and championships follow one coherent chosen snapshot; wallet and hardware are never independently max-merged. The game-only registered progress limit is 128 KiB, covering all 16 builds, 48 full names, 18 ghosts and separate active races. Downgrades are rejected.



## Validation and publication

Run `npm test` and `npm run check`, then `test:browser`, `test:career-browser`, `test:garage-browser`, `test:music-browser`, `test:club-browser`, `test:polish-browser`, `test:polish-audio`, `test:handling-browser` and `test:expansion-browser`. Browser commands default to the local guest preview and accept `ARCADE_TEST_URL`. They cover keyboard/touch/controller flows, four viewports, complete rendered songs and loop seams, all circuit rendering, new car/part purchases, difficulty freeze, variable-lap HUD, paused sound and exact resume. Unit checks cover 33 settled rounds, balance simulations, all stages, every historical migration, malformed saves and maximum snapshot size.

`test:club-cloud` requires the demo emulator arcade. It exercises a save larger than 64 KiB with 18 full ghosts and 48 setups, a fresh-browser restore, once-only prize refunds, automatic scores with analytics declined, reset retention, UID isolation and account cleanup. Root `npm test` covers backend/schema/analytics/publisher behavior.
