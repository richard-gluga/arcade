# Crownfall

Strategy · Tower defense — 7 lands · 4 heroes.

Design a 3D castle, dig a moat and line the walls with archers. Research frost magic and cannon upgrades before the Ash King arrives.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.crownfall.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/crownfall/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/crownfall
```

---

# Crownfall


## Explore in 3D

The game uses WebGL 2. Hardware acceleration is recommended. Drag to pan, pinch or scroll to zoom, and twist two fingers or Shift-drag to orbit. Right-drag also orbits. Move vertically while orbiting to change the pitch. The castle button moves in for a close view of the keep. The crosshair restores the overview. Keyboard controls are Q and E to rotate, + and − to zoom, and Home to reset.

Your device remembers the graphics setting. Auto starts at up to 2× density with a 4.2 million pixel limit, or 1 million with software rendering. During sustained slowdowns, it can reduce the 3D buffer to 86% and then 72% of its original width and height. It steps back up after a longer stretch of fast frames. The HUD and controls stay sharp throughout. Balanced uses a fixed density of up to 1× and 1.6 million pixels. Ultra requests at least 1.5× and caps the buffer at 8,294,400 pixels, equivalent to 4K UHD.

The renderer keeps a copy of the lit terrain and finished masonry, including depth, while the camera is still. That lets troops, animated water, flags and projectiles pass behind solid objects without redrawing the castle every frame. Repeated troop parts share draw calls. Walking cycles follow distance traveled, and flying creatures bank into turns and fold their wings as they land.

## Choose a siege

**Build Castle** starts a twelve-wave siege. Use **All 7 lands** for the full terrain list. All four heroes are available here.

**Campaign** starts with a four-wave defense of Mountain Pass. Reclaim seven territories to unlock heroes, architecture and finally endless survival on any territory. Later opponents have more health. Each victory earns a crown. Finish with at least 90% keep health and 150 gold in reserve for two more. You can earn missing crowns on a replay.

| Territory | Campaign waves | Terrain |
| --- | ---: | --- |
| Mountain Pass | 4 | One bottleneck. Guard it with a portcullis and a cauldron. |
| River Valley | 6 | Two bridges split the attack between opposite shores. |
| Coastal Cliffs | 7 | Ships unload groups of six across two beaches. Watch the landing countdown. |
| Enchanted Forest | 8 | Magic hits 30% harder and each wave grants one extra lore. Three ambush routes start in the trees. |
| Open Plains | 9 | Four exposed approaches. Each farm level yields 14 food. |
| Frozen Tundra | 10 | Snow slows ground troops by 20%. Water moats freeze. Oil still burns. |
| Volcanic Rift | 12 | Invaders burn in lava. A warning ring marks the next eruption that threatens nearby buildings. |

## Build and fight

Select the keep to move it before the first wave or open **Design** for colors and unlocked architecture. Choose a building and tap an open tile. Select a structure to inspect its range, upgrade, repair or sell it. Undo reverses planning changes until you start a wave, resolve a council decision or leave the map.

* **Defense** includes archers, cannon, walls, moats, frost spires and ballistas. Dotted routes show how ground troops weigh walking around defenses against breaching them. Stone walls make adjacent towers fire 25% faster. Archers favor flying enemies. Ballistas hunt siege engines. Cannonballs deal double damage to chilled targets.
* **Village** gives you farms, barracks, forges and markets. A farm produces eight food per level outside the plains. Five workers share one food and each fed worker earns two gold. Barracks train two guards per level, each costing two food per battle. Unfed guards stay home. Forges improve allied weapons. Markets pay gold after surviving a wave.
* **Traps** includes oil moats, boiling cauldrons, retractable spikes, collapsing drawbridges and portcullises. Ignite oil with volleys, fire arrows, fireballs or cauldrons. Portcullises expose tunneling sappers and stop ladder goblins.
* **Hero** lets you choose a champion before wave one and set a rally point. A Paladin blocks and heals. The Ranger targets priority enemies and fliers. The Archmage chains lightning and hurls fireballs. The Necromancer raises fallen enemies. Defeats earn XP. Choose one talent at level two and buy a weapon or charm with gold.
* **Research** spends limited lore across Military, Engineering and Arcane discoveries. The branches show prerequisites. Council decisions can trade supplies, workers, health and knowledge.

Tap the wave name for enemy counters, weather, food balance and campaign goals. Fog shortens tower range. Storms boost magic and slow fliers. Rain slows ground troops and shortens fires. During combat, tap the map for an arrow volley every seven seconds. Select the hero ability first to aim it instead. Use the speed button to cycle through 1×, 2× and 3×.

Bosses change tactics during a fight. The Elder Wyrm circles the keep breathing fire, then lands with a tail sweep. Ground cannons can hit it after it lands. Defeating bosses grants relics for the current siege. Discoveries remain in the collection on the campaign map.

Wave five introduces a wraith and wave six adds a fire drake. Both fly straight for the keep in wave seven. The first trebuchets arrive on wave eight. Watch the countdown and aim for the crew. They move closer between shots, giving shorter-range towers a second chance. The crews on wave ten hold their ground. Research Longbows and then Ballistics in time to build a ballista.

Use 1 through 6 for tools in the selected tab, arrow keys to aim and Enter to place, inspect or shoot. Space starts or pauses a wave with the map focused. Escape clears a selection, closes a dialog or pauses.

## Saves and records

The game stores one castle between waves. Reloading during combat returns to the last planning checkpoint. An unresolved council decision persists. Version 1 castles migrate with their defenses, research, economy and records intact. Conflicts keep the chosen castle and combine earned crowns, discovered relics and personal bests. Reset clears progress while preserving signed-in bests. Castle colors and sound settings stay on the device.

The seven terrain boards record points up to 1,000,000 each. Campaign crowns cap at 21. Endless survival records completed waves separately with a storage limit of 99,999. Scores update during play and checkpoint at wave endings, navigation, reset and replacement. Defeating enemies far from the keep and preserving its health earn extra points.

The shared analytics client tracks new sieges, endings, active combat and up to 30 seconds of planning after input. Pauses, overlays, hidden tabs, unfocused windows and results are excluded. The custom event `siege_action` carries a bounded action and wave number. Account data, placements and save state stay out of events. Resuming emits no new start.

## Difficulty playtests

Run these commands in the Crownfall workspace. The optional arguments are mode, seed count, plans, lands and heroes. For a quick comparison, run `npm run balance -- siege 2 guided,builder pass,plains paladin`. Set `BALANCE_JSON=1` for individual results. The simulator runs locally without a browser, analytics or account writes.

```sh
npm run balance -- siege 8
npm run balance -- campaign 8
npm run balance -- endless 3 active,veteran
```

The comparison used the same plans and seeds before and after tuning. Each run uses the game's placement rules, gold, research, cooldowns and combat simulation at 60 steps per second. Separate random streams control planning, aim and rewards. The report counts how many runs reached each wave, enemies getting within two tiles, damage to the keep, low health and losses. These scripted scenarios cannot measure enjoyment or predict human win rates.

### Twelve-wave siege

Each plan played all seven lands with all four heroes and eight seeds, for 224 runs per plan. The plans use fixed building slots around the default keep.

| Plan | Actions | Wins before | Wins after |
| --- | --- | ---: | ---: |
| `opening` | Two archers and a cannon, no further purchases or commands | 0 | 0 |
| `casual` | One purchase or upgrade per round, occasional research and volleys | 0 | 0 |
| `guided` | Light spending plus counters to forecast threats, a talent and occasional hero attacks | 165 | 84 |
| `archers` | Spend on archers, Longbows and Fire arrows, no combat commands | 110 | 4 |
| `builder` | Mixed towers, keep repairs and upgrades, frequent volleys, no hero ability | 193 | 105 |
| `active` | Mixed towers, research, upgraded keep, geared hero and targeted attacks | 224 | 218 |
| `veteran` | Add trade, markets, walls, forges, council decisions and timed abilities | 224 | 224 |

The light-spending plan lost 178 runs on wave seven before tuning and 24 afterward. Wave eight remains its biggest hurdle with 99 losses. The guided plan reached wave nine in every run. The builder plan won 28 of 32 on Mountain Pass and 5 of 32 on Open Plains. A strong economy and accurate commands can still dominate a standard siege.

### Campaign and endless

Each plan played the 21 chapter and hero combinations available on a first campaign, with eight seeds per combination. The guided plan cleared 124 of 168 chapters and the active plan cleared 160. In endless, each of the two stronger plans ran 84 times with a 30-wave cutoff. The median waves held changed from 30 to 20 for the active plan and from 30 to 27 for the veteran plan. Three veteran runs reached the cutoff after tuning.

## Verification

Run `npm test` in this workspace for battle simulations, then `npm run check` for script syntax, assets, mirrored contracts and verified SDK files. Run `npm run test:browser`, `npm run test:render` and `npm run test:cloud` against the demo arcade. Set `ARCADE_TEST_URL` to use a different local port.

The browser tests cover desktop and phone layouts, camera movement, placement after orbit and zoom, saved resolution, touch and keyboard, hero selection, a complete campaign chapter, a council reload, progression, sound output, gesture startup, saved mute and independent volumes, focus loss, account overlays, analytics opt-out and play without Web Audio. The render test checks a 3840 × 2160 WebGL buffer, late-wave combat across the terrain set and scene reuse before and after a two-finger camera gesture. The unit tests also cover stride timing, turns and landing, attack motion, army batching and adaptive resolution. It writes previews to the ignored local test directory. The cloud test checks automatic signed-in scores, offline research, restore, account isolation, reset retention and deletion using temporary demo accounts.

## Assets

The [art notes](ART.md) document the generated terrain textures, campaign map, portraits and illustrations. The landscapes, buildings, characters, weather, lighting, resource icons and soundtrack are authored in code. Run `node scripts/models.mjs` here to bake the building and enemy thumbnails from the meshes with Playwright Chromium. The static distribution includes the two ES modules and MIT license from Three.js 0.180.0. Cinzel SemiBold, Alegreya ExtraBold and Nunito Sans SemiBold are Latin WOFF2 subsets from Fontsource 5.3.1. All three SIL Open Font License files are included in `assets/`.
