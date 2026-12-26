# Orbital Bastion

Ship building · Orbital tower defense — 8 story levels · 40 waves + Endless.

Defend Aegis through an eight-level story campaign. Mount fifteen turret types, research 77 technologies, summon fighters, repair crews and shields, and risk Overdrive against evolving capital ships.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.orbital_bastion.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/orbital_bastion/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/orbital_bastion
```

---

# Orbital Bastion

A stationary battleship builder and vertical space tower-defense game. Defend Aegis through **Operation First Light**, an eight-level story campaign with forty waves, then keep the watch indefinitely. **Endless Watch** can also start directly from the title screen.


## Surface war on Aegis

Small, scattered bombardments now play across the planet beneath the battle: descending ordnance, brief surface laser exchanges, flattened impact rings, orange embers and faint smoke. Impacts occupy tiny local patches and fade over several seconds; only two or three can be present at once. Performance/phone settings use fewer events and omit smoke. These distant effects are silent and never shake or flash the screen.

Activity follows the existing visual clock and freezes with menus, pause and focus loss. Cinematic motion off or the operating system's reduced-motion setting removes it. Effects use the planet's existing feathered horizon mask, work with the procedural fallback, and remain behind ships and weapons. Cosmetic randomness is independent of combat; damage, difficulty, scores and saves are unchanged. Analytics assessment under `slop-analytics`: no new event is useful for ambient surface effects, and existing foreground-play tracking remains unchanged. **Not deployed.**


## Research during a wave

Open **Research** (or press **R**) during an active wave to start or cancel a project. You can spend salvage earned in that wave, and start the next technology as soon as its prerequisites finish. The atlas pauses combat, research and audio while you choose; close it to continue. The existing one-project limit, prices, durations and full cancellation refunds still apply. Construction stays dockside, and completed combat upgrades take effect at the next launch so the current wave's difficulty and weapon stats remain consistent.

Research progress, purchases and refunds survive retry and reload. Recovery credits use launch credits minus the net new research investment, with a zero minimum and an upper bound of the actual current balance; research already paid for using earned salvage is retained, while unspent salvage rolls back. Completing a project does not charge again. Cancelling a purchase within the same wave reverses its payment exactly, even if it temporarily cost more than the launch credits. A retained active project can be refunded once after restoration.

Analytics assessment under `slop-analytics`: reuse the existing successful research start/cancel/complete events. Opening the atlas remains outside active foreground play; retry/reload creates no extra campaign lifecycle events. Save v11, the server validation schema and immutable SDKs are unchanged. The shared research helper remains byte-identical on client and server; no backend release is required. **Not deployed.**


## Automatic station force field

Every wave begins with a free **two-hit force field**. Incoming shots, beam strikes, mines and ship collisions each consume one charge and deal no hull damage. The cyan enclosure cracks and turns amber after the first hit, then shatters and goes offline after the second. Its outline follows the ship's hull and rotation; the HUD shows remaining charges and the recharge countdown.

**Four active seconds without a station hit restore both charges**, including a partially damaged field. Further hits restart the wait. Pausing, menus and hidden/unfocused tabs freeze it; 2× combat still requires four active seconds. Planet breaches remain dangerous, and Overdrive fires bypass the field and interrupt recharge. Researched barriers and the summoned Bulwark remain additional defensive layers. Enemy budgets are unchanged, making this a direct increase in survivability.

Impact, collapse and restoration have distinct sound cues. Reduced-motion mode keeps the intact/damaged/offline states legible without animated ripples or fragments. Field state is temporary combat state; retry/reload starts a fresh field at wave entry without changing save v11 or the immutable SDKs. Analytics assessment under `slop-analytics`: automatic interceptions and recharge need no new events; existing lifecycle and foreground-play tracking remain sufficient. **Not deployed.**


## Retry a defeated wave

After hull or planetary defeat, **Retry Wave** returns to engineering at the start of that wave. Repair the station or planet, replace weapons, expand the hull, upgrade turrets or adjust research before launching again. The next assault recalculates its adaptive budget from the refitted ship and keeps the defense's selected difficulty. This works in both campaign and Endless Watch.

Recovery restores the launch loadout, hull, planet shield, run score, kills and support cooldowns. Credits account for retained research purchases and refunds. Destroyed turrets return, combat hazards clear, and unspent earnings from the failed attempt are discarded. Research progress and completed technologies are retained, as with mid-wave reloads; best scores remain independent. Repairs and refits cost their normal prices and become the next attempt's checkpoint.

The docked recovery checkpoint is saved automatically after defeat, locally or through the shared cloud adapter. Returning to the title or reopening the game resumes there. Dismissing results leaves Retry Wave in the main command bar; starting a new defense remains available inside the results panel. Older terminal defeat saves cannot reconstruct a missing launch checkpoint and still offer a new defense.

Analytics assessment under `slop-analytics`: retry continues the same defense without an extra campaign start/end. Abandoning it to build a new bastion closes that run. Existing wave, engineering, research and active foreground-play events remain sufficient; no new telemetry or immutable SDK release is needed. Save v11 and the server contract are unchanged. This feature is local and has **not been deployed**.


## Easier defenses and closer battle view

Easy now gives every enemy **50% of Normal's adaptive HP**, including bosses, carrier reinforcements and Splitter fragments. Existing Easy saves use the new modifier at the next wave launch; Normal and Hard retain their budgets. The selectors and field manual show 50%.

Battles open in a closer **Combat view**, keeping turrets, ships and weapon effects readable instead of fitting the entire approach area. The view stays centered on the command core through station rotations. **Overview** fits the whole arena, and **Combat View** or **0** returns to the action. Drag, wheel, pinch and zoom buttons remain available. Very long wings can extend offscreen in the close view; pan or use Overview to inspect the full ship. Counted edge arrows show offscreen enemies and highlight boss contacts without revealing cloaked ships. View changes also work while paused and after resizing, with no changes to physical spacing, range, movement, wave plans or saves.


Analytics assessment: these balance and presentation changes reuse existing game-start, wave and foreground-play events. Camera gestures, view modes and enemy markers need no new telemetry or SDK release. Cloud-save contracts and automatic scoring are unchanged. Published on 2026-10-27; the live checks also verify these controls and difficulty choices against the public site.

## Vertical research atlas

The atlas grows **downward through the tiers**, with one to three columns of full-size technology cards. Upgrade icons are 66px, weapon portraits are 76px, and the selected blueprint gets a larger preview. Tier rows wrap to the actual map width; short landscape views use compact horizontal cards. Locked technologies retain readable artwork, names, costs and explicit status labels.

Selecting a technology illuminates its prerequisite path. Cross-branch requirements still navigate through the detail panel. **Jump to tier** reaches advanced technologies directly, **Find selected technology** recenters the selection, and **Fit width** restores readable 100% scale without shrinking the entire tree. Phones retain separate tree/detail panes; keyboard order follows the tiers and an open atlas reflows when resized. All 88 technologies, costs, combat-time research, cancellation/refunds and save contracts are unchanged by this presentation update.

Analytics assessment under `slop-analytics`: existing successful research start/cancel/complete events cover the actions. Scrolling, tier jumps, zoom, selection and prerequisite navigation need no new telemetry. Foreground-play boundaries, shared opt-outs and automatic scores remain unchanged. Published on 2026-10-27 after verifying the compatible v11 backend; see the current release above.


## Selectable difficulty

New campaigns and direct Endless Watch runs offer **Easy**, **Normal** (default) and **Hard** before starting. Their enemy hull health is **50%**, **100%** and **130%** of the existing adaptive wave budget. Normal retains the previously published balance exactly. Bosses, carrier reinforcements and Splitter fragments use the same health modifier; shields, damage, spawn counts/timing, rewards, fleet DPS and adaptation remain unchanged. The wave freezes its selected modifier at launch.

The choice belongs to the saved defense. Resume, wave-entry recovery and campaign-to-endless continuation retain it; changing the title's selector affects only a new run. Results offer another choice when building a new bastion. The resume button, command menu, wave intel and account save summary identify the saved difficulty. Native radio controls support touch and keyboard input, with compact layouts for portrait and landscape phones.

Save **v11** requires `run.difficulty` (`easy`, `normal`, `hard`). Versions 1–10 remain strictly validated and migrate to Normal without resource or layout changes; older saves cannot replace v11. Client and Functions contracts are identical. The game supplies its v11 validator/merge adapter to the existing immutable saves **0.60.0**, so no new SDK is needed. **Publish the v11 Functions contract before this client.** Published on 2026-10-27 with the compatible v11 Functions contract deployed before the client.

Analytics assessment under `slop-analytics`: existing successful campaign/endless start, end, wave and foreground-play events cover the feature. Selector changes and restores emit no new events; no difficulty parameter or save data is added to telemetry. Existing shared opt-outs and automatic score checkpoints remain unchanged. Account bests continue using the existing shared score and cleared-wave boards across all difficulties, without a new score multiplier.


## Engineering command bar and guided start

The game replaces the scrolling engineering sidebar with six labelled icon buttons: **Build, Hull, Research, Repair, Intel and Map**. Launch/pause stays visible. Build opens an illustrated catalog filtered to unlocked weapons; All, Capital and Support filters expose the rest, and locked blueprints open their technology in the atlas. Choose a blueprint to enter placement mode, then use **Done** or **Esc** to leave it. A bare ship tap inspects without spending. Click an installed turret to upgrade, change targeting or salvage; click an empty section to build, refit or salvage hull. Repair and threat readiness have their own workbenches. EMP is directly available on the battlefield.

On phones, the research atlas switches between **Technology tree** and **Selected technology**, giving each enough room for its graphics and controls. Selecting a node opens its details; branch buttons return to the tree. Desktop retains the side-by-side atlas. All workbenches use native focus-trapped dialogs and suspend combat, timed research and audio. Placement cancels before the Escape key opens the pause menu.

**Guided start** is enabled for a first new campaign and begins after its opening transmission. Seven short steps introduce real building, upgrades, hull kits, timed research, repairs and battle controls. Next and Skip are always available; no credits, research, weapons or rewards are granted. Finish/skip turns off automatic guidance on this device; the title checkbox enables it again. **Pause menu / Field manual → Replay guided start** restarts the tour between waves. Reload, resume, reset and identity changes clear transient guidance and workbenches. This changes no save schema or immutable SDK.

Analytics assessment: successful purchases and research continue using their existing bounded engineering/research events. Tutorial steps, filter choices, dialog opens and device preferences send no new telemetry. Real foreground combat remains the active-time signal; reading a workbench pauses it. Best-score checkpoints remain automatic and independent of analytics consent.



## Hull section types

Choose a section in **Hull**, then **Place hull** to connect it to the ship. The three kits are available from the start:

| Section | Added hull | Relative price | Purpose |
| --- | ---: | ---: | --- |
| Weapon deck | 32 | 100% | Standard turret hardpoint; neighboring decks support capital weapons. |
| Scaffolding | 8 | 35% | Open metal trusses for bridges, long spines, wings and outriggers. No weapon mounts. |
| Armored deck | 64 | 180% | Reinforced plating with a full turret hardpoint. |

Prices retain the existing size progression and logistics discount. Truss beams connect to neighboring sections and leave visible space between pods; armored decks have heavier plating. All kits share the 1,024-section connected-layout limit. Every square under a capital weapon must be a weapon or armored deck; mixing those two is allowed.

Select an empty section and another kit to convert it in place without disconnecting a wing. Conversion quotes the replacement price after a 65% trade-in. Salvage and trade-ins are capped by the original purchase basis and current replacement price, so adding cheap scaffolding cannot inflate older armor refunds. Legacy sections use a conservative construction-order estimate. Covered weapon tiles and the command core cannot be converted; salvage must preserve five connected sections. Hull changes preserve existing damage where possible, with at least one hull point remaining when downsizing. Enemy damage pressure uses actual maximum hull capacity and freezes at wave launch.

Save **v10** adds optional section kind and purchase-cost fields. Versions 1–9 migrate with their exact existing layout and resources; sections without a kind remain weapon decks. The server validates mount support, weighted hull capacity and bounded prices. The existing 128 KiB slot holds a maximum-size typed ship. Deploy the v10 Functions contract before publishing this client. Saves **0.60.0** accepts the game's supplied v10 validator/merge adapter; its immutable exported v9 contract and analytics **0.55.0** remain unchanged. Successful construction/refits/salvage reuse expand/upgrade/sell engineering events with type `none`; no layout, section kind, prices or palette clicks enter telemetry.


The browser regression run completed its construction, endless, difficulty, Overdrive, rotation, hull, capital, summons, audio, campaign, enemy, research and weapon-effects groups before the process received SIGTERM during the final graphics group. The remaining graphics group passed in a separate focused run, including rendering/simulation isolation, bounded effects, pause and reduced motion. The dedicated hull-section browser run also completed independently with no page errors.

## Endless Watch

Choose **Endless Watch** on the title screen to start a fresh station at wave 1, or **Keep the watch** after the forty-wave campaign to carry your existing ship, research, cooldowns and resources forward. There is no final-wave victory. Engineering opens after every successful defense. Standalone endless runs do not unlock campaign transmissions; campaign veterans retain their earned scenes.

The first forty waves retain their existing combat progression. Later waves cycle five three-wave doctrines: Brood tide, Iron procession, Ion blockade, Ghost flank and Siege constellation. Each changes the roster and formation, with modest health, shield or count modifiers. All eight capital bosses continue rotating every fifth wave. The illustrated Endless Watch panel shows aggregate turret DPS, the adaptive multiplier, scheduled assault size, doctrine advice and capital contacts; it pauses combat like the other intel views.

Wave budgets freeze at launch. Actual installed weapon output, levels, completed research, area/control effects, repairs, interception, sustainable Overdrive and researched summons contribute to the existing sublinear adaptive response. Hull damage pressure still accounts for expanded stations. Neglect cannot remove the wave floor. Beyond wave 40, combat progression uses `40 + 20 * log2(1 + (wave - 40) / 20)` rather than quadratic raw-wave growth. Scheduled regular enemies remain capped at 120 plus a possible boss; reinforcement, projectile and effect caps are retained. Rewards and EMP damage use the same compressed progression. Rendering never changes the encounter seed.

Endless Watch introduced save **v9**; current saves are **v10** with hull section metadata. `run.mode` records whether the run began as `campaign` or `endless`; campaign-origin continuation is endless when its wave exceeds 40. Versions 1–9 migrate without resource grants or module changes. An old wave-99 victory becomes a docked wave-100 checkpoint. Historical validators retain their former caps and field sets. Scores/kills have a numeric ceiling of one trillion; wave counters use JavaScript's largest safe integer. At that unreachable-in-practice counter ceiling, combat remains playable and counters saturate instead of ending or overflowing. Conflict resolution chooses one coherent run and merges only independent best records.

**Publication prerequisites:** deploy the v10 Functions contract, expanded existing score-board bounds, and the earlier scoped hull serializer limits; publish immutable analytics **0.55.0**, then this game with saves SDK **0.60.0**. Both SDK artifacts were built from clean isolated source commit `749c6ec4eb1595d93d3c29bc2614c98c4ce4371f` on `release/orbital-endless-sdk`; retain all older releases and push that provenance before publication. These supersede the historical feature release prerequisites below. This feature is not deployed.

Analytics reuses successful `game_start`/`game_end`, `orbital_wave` and foreground play-time events. The existing `endless` mode now also applies to direct starts at wave 1; restores and migrations never emit a start. Wave events accept positive safe integers. No new event, ship layout, DPS, doctrine or research snapshot is transmitted. Existing score/wave board IDs and player-reported metric meanings are retained; the new SDK accepts the raised bounds in samples and server acknowledgements.




## Play


Choose a turret and tap an empty hardpoint. The two starting pulse cannons fire automatically. Spend salvage on twenty-one turret types, two upgrades per turret, connected hull expansion, station repairs and planetary shield restoration. The ship can grow to 1,024 connected sections in any direction; mount position changes coverage. Select a turret to change targeting priority or salvage it for 65% of its current discounted investment.

### Freeform hull construction

The former 9×5 grid and 25-section cap are gone. Build wings, rings, branching decks, long keels and asymmetric stations using **up to 1,024 orthogonally connected sections**. There is no fixed rectangular build area. The core stays at (0,0); section kits add 8, 32 or 64 hull. Existing escalating prices and the logistics discount remain in effect, with 65% empty-section salvage capped by purchase basis. Capital weapons can mount anywhere with a complete, empty footprint of weapon/armored decks. Removal must preserve five connected sections.

Drag with mouse or touch to pan; use the wheel, pinch, **+/−** buttons or keys to zoom. **Fit Ship / 0** restores automatic framing. Arrow-key selection follows sockets beyond the old boundaries. A drag or pinch never purchases a section. View controls work during combat and keep the simulation running. Camera state is not saved; reload and phase changes restore the overview. Detailed machinery returns when zoomed in, while strategic zoom uses a fast hull silhouette with weapon lights. Perimeter art uses bounded reusable tiles rather than one potentially enormous raster.

Combat retains actual grid spacing and weapon ranges. Expanded ships receive approach lanes over their forward hull columns, and bosses hold relative to those lanes. Rotated collision geometry, projectile retention, summoned fighters and the planet-breach boundary use the expanded arena. Raiders that have passed their approach and left weapon coverage accelerate through empty space, keeping very long wings from stalling wave completion. Large empty sections do not reduce the existing DPS-based threat. Above 1,040 maximum hull, incoming enemy hull damage scales by `(maxHull / 1040)^0.35`, frozen at launch; hull capacity grows faster, so armor investment still helps. Thermal self-damage is unchanged. Very long or sparse ships need coverage along their hull; distant mounts cannot protect every approach.

Client and server share `orbital-hull.js` and linear connectivity/footprint validation. The hull expansion introduced state **v8**, migrating v1–v7 without moving hull or changing resources; current v10 also preserves these layouts. Historical saves retain their original 25-section/9×5 bounds. The registered slot allows 128 KiB and 1,024 array entries; other games keep their existing array limits. Hashes and immutable retries remain identical for existing data. The scoped save serializer limits remain a publication prerequisite alongside the v10 contract and SDK versions listed under Endless Watch. The hull feature itself needed no additional SDK release. Successful expansions and salvage reuse the bounded engineering events; view gestures send no analytics.


### Capital weapons

Six installations occupy actual squares of built hull. Select an unlocked blueprint, then choose the **top-left corner** of an empty 2×2, 3×3 or 4×4 area. The footprint preview shows missing or occupied space; the command core cannot be covered. Any covered section selects the whole weapon. Mounting, two upgrade levels, targeting, 65% turret salvage, heat, jams and burnout apply once per installation. Hull collision still covers every physical tile. Large weapon origins, drones, coolant and repair crews follow the center of the installation through rotation.

| Weapon | Footprint | Base DPS | Mount cost | Behavior |
| --- | --- | ---: | ---: | --- |
| Helix accelerator | 2×2 | 540 | 1,440 | Two particle lances split between targets or converge on one. |
| Tempest cathedral | 2×2 | 550 | 1,560 | Armor-bypassing lightning chains through seven ships, or nine with Arc propagation. |
| Hiveforge carrier | 2×2 | 540 | 1,680 | Six reusable gunships; existing fighter upgrades add ships, damage and twin shots. |
| Starfall arsenal | 3×3 | 1,320 | 3,600 | Five independently guided antimatter warheads with area explosions. |
| Riftsun engine | 3×3 | 1,400 | 4,200 | Immediate area implosion followed by four seconds of gravitational fire. |
| Dawnstar annihilator | 4×4 | 3,600 | 10,800 | Charges a broad stellar lance that pierces armor and erases hostile fire along its corridor. One per station. |

DPS is level-one paper damage before research, additional chain targets, splash or residual fields. The strongest standard single-target gun is the prism lance at 87.5 base DPS: every 2×2 weapon exceeds six times that output (and about fifteen times the starter pulse cannon). The shipyard shows actual researched DPS, including salvo/fighter counts and nearby support. Adaptive wave budgets account for that output, area coverage, control and sustainable Overdrive; the budget remains frozen after launch. The ultimate remains vulnerable to poor coverage, jams and risky Overdrive. Its charge accelerates with firing boosts and stops on burnout.

Eleven timed technologies extend the atlas to **88 nodes and eleven tiers**: Capital hardpoints, six weapon blueprints, Capital capacitors (+15% capital damage), Titan foundry, Distributed loading (+12% capital fire rate) and Stellar containment. Capital weapons connect the existing branches; Dawnstar requires research from all four. Its final project costs 1,600 credits and takes five minutes of base combat time, affected by laboratory upgrades. Research stays paused at the dock and in menus, persists between waves and applies to combat at the next launch.

To refit an existing ship, open **Hull**, switch expansion off and select an empty section. **Salvage hull** returns 65% of the current marginal section cost and frees room under the 1,024-section budget. Removal must preserve at least five connected sections and cannot remove a tile covered by a weapon. This allows a fully built station to make space for a capital installation without restarting.

The capital footprint representation retains the original module fields: only the top-left anchor stores a weapon, and covered hull cells remain empty records. The identical client/server geometry contract validates complete, non-overlapping footprints. Versions 1–7 migrate without moving existing hull or spending credits; pre-7 snapshots cannot contain capital research, and older clients cannot overwrite current v9 saves. Combat uses the existing wave-entry rollback. Burnout empties the full installation; a reconstruction crew restores one whole blueprint at level one.

The capital feature introduced immutable analytics **0.52.0**, built from clean isolated commit `b7d18f71290f22eda6c12cf27cb4987b0aae7d6d` on local branch `release/orbital-capital-sdk`. Existing bounded engineering and research events cover these features; hull salvage uses `sell` / `none`. No footprint, positions or DPS enter telemetry. That feature used saves **0.56.0**; current publication uses the newer contract and SDK versions listed under Endless Watch. Preserve prior SDK releases and publish the provenance branch with the release. This feature has not been deployed.


### Music and sound

The original procedural soundtrack now has **eight sector themes**, progressing from First Light through Embers in Orbit, Silent Frequencies, Hold the Dawn, Aurora Glass, Storm Circuit, Hollow Signals and Crownfall. Each has its own key, chord sequence, melody, bass rhythm and percussion pattern. Four eight-bar arrangements alternate space, tension and fuller passages; later cycles vary the melodic entry rather than repeating one short phrase. Title, engineering and story views use slower, sparse arrangements. Live capital ships add an urgent bass layer; low hull or planetary shields add a restrained tension pulse. Endless play revisits the themes. Music follows real time, independently of 2× simulation speed.

Theme changes happen at bar boundaries, fading the old musical layer as the next arrives. All twenty-one turret types now have layered sound signatures: rail cracks and low recoil, flak bursts, missile exhaust, crystalline cryo, smooth prism tones, Tesla crackle, siege/artillery impacts, plasma, gravity, drones, interception, nanites and coolant hiss. Firing sounds use the actual weapon's horizontal position, including during rotation. Repeated shots vary slightly without consuming combat randomness. Explosions, hull hits, thermal warnings and summons combine tones and filtered noise; important cues briefly lower the music.

Per-effect rate limits, a burst limit, an 80-voice ceiling, restrained stereo width and compression keep dense battles controlled. Finished sources, filters and panners are disconnected; faded music layers are released. Pausing, losing focus, account overlays and mute stop voices and pending music, with no catch-up burst on resume. Existing saved mute and separate volume settings remain compatible. Audio still starts only after a gesture and remains optional if unavailable.


### Battle summons

Nine new timed technologies bring the atlas to **77 nodes** and unlock three active support abilities. Use their battlefield buttons or **Q / E / F**. Each has a long cooldown measured in combat time; docking, menus, account overlays and loss of focus pause it. Cooldowns carry between waves and 2× speed advances them with combat. A living flight, working crew or active shield cannot be stacked. Completed research takes effect at the next launch.

| Ability | Base effect | Base cooldown | Further research |
| --- | --- | --- | --- |
| **Q · Valkyrie flight** | Three independent fighters leave the station, pursue enemies and fire homing weapons. Each has 60 HP; enemy shots and collisions can destroy them. Survivors fight until docking. | 110 s | Armored auxiliaries adds 50% HP; Ace flight command adds a fourth fighter, stronger shots and a 90 s cooldown. |
| **E · Repair crew** | Two service craft spend up to 10 s repairing hull (90 HP maximum), cooling hot turrets, extinguishing fires and clearing jams. No charge is consumed if nothing needs repair. | 105 s | Rapid response teams raises duration to 12 s, hull repair to 140 HP and cooling; Battlefield reconstruction restores one burned turret at level 1 and reduces cooldown to 90 s. |
| **F · Bulwark generator** | A deployed projector protects the station for up to 8 s, absorbing at most 180 damage before breaking. It does not protect the planet or helper fighters. | 90 s | Fortress capacitors raises protection to 270 damage / 11 s; Emergency relay lattice extends it to 12 s and lowers cooldown to 75 s. |

Autonomy, engineering and energy each gain an illustrated three-node support path, with existing prerequisites and cross-branch dependencies. Unlocks cost 180–190 credits and take 50–55 combat seconds; later upgrades cost 270–420 credits and take 75–110 seconds. They compete with ordinary weapon purchases and research. The flight has a finite roster with no automatic replacements; repair capacity and shield absorption are capped. Docking recalls all temporary entities.

Difficulty includes conservative summon DPS and defensive duty-cycle estimates in the frozen launch budget, retaining the sector floor and sublinear response. It never reacts to the current cooldown, live helper count, remaining shield, damaged hull or use of an ability. Funded forty-wave strategies are tested with and without summon research; a neglected two-gun station still loses wave 21 even while using all three.

State version **6** stores only three bounded remaining cooldown counters alongside the existing coherent checkpoint. Versions 1–5 migrate with all cooldowns ready; older versions reject support research, and version downgrades are rejected. Settled cooldowns survive saves and the next launch. During combat, reload restores the complete wave-entry loadout and entry cooldowns, discarding combat gains and damage as before. Fighters, work targets, repair progress and shield fields are never persisted. Automatic score checkpoints remain independent.

Analytics assessment using `slop-analytics`: successful casts emit only `orbital_support` with the fixed ability enum `wing`, `repair` or `shield`; attempts, timers, targets, positions, repair amounts and damage emit nothing. Existing bounded research events include all nine IDs. Shared default collection, saved opt-outs, foreground play accounting and collection failure behavior remain unchanged.

Battle summons introduced the version-6 Functions validator and immutable analytics **0.51.0**, built from source `aecbab8c1f856916a7405cc207fc1d8434fbcc4c`. Preserve those published artifacts. The current combined source requires the version-8 Functions contracts and analytics **0.52.0** publication order documented under Capital weapons; saves stays on **0.56.0**.

### Station rotation

Press **T** or tap **Rotate 180°** during an active wave to turn the complete station clockwise over **four active seconds**, with smooth acceleration and deceleration. Guns keep tracking and firing, drones keep fighting, and enemies keep advancing throughout. Combat speed remains independent: a turn still takes four active seconds at 2×. The control shows remaining time and turn progress; maneuvering thrusters mark the rotation. Turn again as soon as it finishes, with no charge cost or additional cooldown. Repeated input during a turn does not queue extra turns.

Hardpoints, weapon origins, targeting ranges, drone homes, cooling sprays, thermal damage and hull collisions follow the actual orientation. Enemy beams and jammers fire at their telegraphed world positions, so turning an exposed hardpoint away can evade a marked strike; a different section moving onto that mark can still be hit. Existing projectiles continue on their own trajectories. The station core stays fixed, and the battle camera allows room for expanded hulls to turn.

Pause, menus, focus loss and account overlays freeze rotation with combat. Reduced motion retains this player-controlled maneuver because orientation affects gameplay. Attitude belongs only to the active wave: docking and wave-entry restoration return the station to its original construction orientation, preserving module coordinates, research and resources. There is no save-schema change. Fleet estimates remain frozen at launch and use the same loadout, with positioning still affecting actual coverage.

Analytics assessment under `slop-analytics`: existing wave outcomes and active foreground play measure the maneuver's gameplay context. No new event is useful for individual turns, angles or progress frames; these values are not sent. Existing opt-outs, score checkpoints and lifecycle boundaries are unchanged.


### Fleet-scaled waves

The combat-readiness panel shows aggregate sustained DPS, estimated fleet impact and the incoming assault class before launch. Sustained DPS sums actual upgraded damage divided by firing interval, including every deployed drone fighter and twin-wing shots. Fleet impact also estimates range uptime, splash, rail penetration, lightning jumps, persistent fields, control and specialist research. Repair output is shown internally as healing, never raw damage; support contributes at most 18% of offensive impact, and crowd control at most 24%. These estimates cannot guarantee hits: placement, armor, shield counters and target priority still decide the battle.

`difficulty.js` calculates a deterministic budget at launch. The sector reference is `90 + 20 × (wave − 1)^1.4` impact; fleets above it attract a response of `(impact / reference)^0.65`. Below it, the threat multiplier remains 1. Enemy count, entry cadence, hull and shields increase, while each fifth-wave boss receives the same fleet response on its own rising hull baseline. Counts cap at 120 scheduled escorts plus one boss. The sublinear response preserves an advantage for investment instead of matching every added point of damage one-for-one. Enemy attack timings, telegraphs and per-hit damage retain their existing behavior.

Damaged hull, depleted planetary shields, credits, past wins/losses and empty expansion sockets do not lower the wave budget. Repairs and defensive research therefore remain useful, and a neglected station can lose even after repairs. The displayed forecast and threat archive use the exact scheduled fleet; both it and enemy scaling stay fixed through combat, including research completion. Reload derives a fresh launch from the saved entry loadout and latest saved research, as before. No transient difficulty fields enter progress, and existing score records are retained.

Analytics assessment using `slop-analytics`: existing bounded engineering, EMP Surge, wave outcome, run lifecycle and active foreground play events cover the rebalance. No new event is useful for recalculated DPS, loadouts, forecasts or warnings; none of those values are transmitted. Shared saves, accounts, consent and scoring remain unchanged.

Initial difficulty verification, before the thermal update (2026-10-26): all 66 game tests, source/asset/contract checks and the full browser suite pass. Tests cover all fourteen weapon estimates, research/adjacency, bounded support, the sector floor, sublinear response, launch freezing, exact forecasts, deterministic restoration, maximum/endless fleets, neglected defenses and an economy-funded twenty-wave victory. The same seed-123 purchasing strategy incurred 2,934 hull damage across waves 11–20 versus 158 before the rebalance; it still won with repairs. Other sampled seeds can lose at the first boss. A separate four-weapon wave-10 fixture loses at level 1 and wins at level 3 despite increased enemy pressure. These are deterministic calibration cases, not player win-rate estimates. Desktop/phone checks at 1440×1000, 390×844, 320×640 and 844×390 verify warnings, DPS updates, frozen research effects, archive counts, pause and viewport bounds; existing campaign, audio, telemetry and graphics checks also pass. This change is local and has not been published.

### Overdrive and thermal damage

Press **O** or the battlefield **Overdrive** button during combat for **50% faster fire**, including drone fighters and point defense. It has no charge or cooldown gate. **Space / EMP Surge** retains the separate charged projectile clear, interrupt and temporary boost; the two boosts stack. Repair bays and suppression arrays do not overheat.

Weapons start heating after **2.5 combat seconds**. Their heads gradually turn red, heat bars rise, smoke appears above 45% heat, and ignition becomes possible above 60%. Ignition risk doubles per additional ten heat points and continues increasing after heat saturates. Burning weapons damage the hull, then face an exponentially growing explosion hazard. Both hazard rates cap at four per second; seeded integrated hazards avoid frame-rate-dependent dice rolls. A burnout destroys the mounted weapon and its upgrades, removes its drone fighters, and damages the hull, leaving an empty connected section to rebuild after the wave.

Switching off immediately cools weapons at 16 heat points per combat second, reduces fire exposure, and extinguishes fires below 25% heat. Repeated toggles cannot reset heat or reroll hazards. The button shows heat/fire status on phones as well as desktop; the combat dock adds a full heat meter. Fires, coolant sprays, charred mounts and thermal audio cues follow pause, foreground, motion and volume settings. Heat and the toggle reset for each new wave; destroyed weapons remain empty in settled progress. Reload during combat restores the coherent wave-entry layout as with existing battle damage.

Eight timed technologies extend the four atlas branches:

| Branch | Technology | Effect | Base research |
| --- | --- | --- | --- |
| Ballistics | Vented barrel jackets | 20% slower heating | 35 s |
| Ballistics | Refractory chambers | Half ignition hazard | 70 s |
| Energy | Overdrive couplers | 65% faster fire instead of 50% | 50 s |
| Energy | Radiative recovery | 40% faster cooling after shutdown | 80 s |
| Autonomy | Fire suppression array | Unlock a nearby cooling / firefighting turret | 30 s |
| Autonomy | Smart suppressant foam | 25% more cooling, one extra target, 35 extra range | 65 s |
| Engineering | Thermal reservoirs | Extend the heat-free burst to four seconds | 30 s |
| Engineering | Fireproof bulkheads | Half explosion hazard and burnout hull damage | 75 s |

Suppression arrays cost 160 credits and prioritize burning turrets within range. At level 1 they cool one target at 18 heat/second; upgrades add targets, range, cooling and faster extinguishing. Sustained coverage extinguishes a fire in about 1.5 seconds at level 1, faster when upgraded. Positioning matters: distant weapons receive no cooling. The arrays consume useful hardpoints and do no offensive damage.

Difficulty estimates installed Overdrive potential using a conservative short-burst allowance, heat research and reachable cooling coverage. It does not assume uninterrupted boosted DPS. The launch budget stays frozen when Overdrive is toggled, when research finishes, or when guns burn out; deliberately overheating cannot weaken the enemy wave. Raw sustained DPS remains visible separately from estimated fleet impact. The funded forty-wave balance fixture uses four-second bursts every twelve seconds while enemies are present, alongside purchases and repairs.

Persistence now uses state version 6, with identical game/server validators and version-1/2/3/4/5 migrations. Thermal technologies retain their version-4 introduction boundary. Heat, random fuses, fires and live toggle state never enter progress. The shared saves client stays **0.56.0**. Analytics **0.50.0** adds only bounded `orbital_thermal` enable/disable actions; existing research and engineering events accept the new IDs. Heat, damage, turret locations and calculated DPS are excluded. Automatic score and identity boundaries remain unchanged.

The thermal feature originally required analytics **0.50.0**; the current battle-summon release prerequisites above supersede that pin. The immutable analytics bundle was built from clean local source commit `c05466992508a90392d59ce4ccfd7875528bc325`; historical releases were preserved. Its local source branch is `release/orbital-thermal-sdk`; publish and verify that source provenance with the eventual release. This feature has not been deployed.


### Operation First Light

**Begin campaign** opens a short transmission from the crew before entering the shipyard. Each level contains five waves and ends with a capital ship. Defeating it opens the next level’s story; the final victory opens an epilogue before the results screen. Next/previous controls let you read at your own pace, and Skip or Escape returns to the shipyard (or final results). The station remains on guard as its orbit passes over different fronts.

| Level | Waves | Mission |
| --- | --- | --- |
| The Outer Picket | 1–5 | Protect the evacuation corridor and defeat the Iron Dreadnought. |
| The Cinder Ring | 6–10 | Break the breeding fleet and defeat the Brood Sovereign. |
| The Silent Meridian | 11–15 | Restore orbital communications and defeat the Eclipse Citadel. |
| The Last Dawn | 16–20 | Stop the planetary harvest and defeat the Void Harvester. |
| The Glass Aurora | 21–25 | Reopen the polar relays through shield networks and flanking formations; break the Glacier Ark. |
| The Ion Tempest | 26–30 | Keep the defense grid online against jammers and energy siphons in three approach lanes; silence the Storm Conductor. |
| The Hollow Tide | 31–35 | Fight converging fleets and projectile-deflection fields at the invasion gate; destroy the Hollow Maw. |
| The Broken Crown | 36–40 | Break spearhead formations and shifting armor at the command lattice; defeat the Crown of Silence. |

The **level card above Launch**, or **Command deck → Campaign & transmissions**, opens an illustrated orbital route with level insignia, boss portraits, cleared-wave indicators and locked/current/secured states. Unlocked transmissions can be reread without restarting battles or changing rewards. Commander Vale, engineer Iona and civilian pilot Mara follow the defense from the first evacuation through the northern relays, ion storm, invasion gate and final command assault. Each front has a distinct color treatment; the Cinder Ring adds distant debris and the Silent Meridian darkens the orbital scene. Later fronts add aurora ribbons, charged storm filaments, a dark orbital gate and a geometric command lattice, with a distinct insignia and three-part crew transmission for each level.

Your hull, planet shield, station layout, credits and research carry between every level. There is no free refill or hidden chapter reward. Campaign position and unlocked scenes derive from the existing wave/cleared checkpoint, with no separate chapter counter. State version 5 changes the campaign victory boundary to wave 40; older completed wave-20 saves resume at the wave-21 shipyard with all resources, modules, research and records intact. Older in-progress checkpoints continue at their saved wave; no rewards are replayed. Endless play now begins at wave 41. No shared saves SDK update is needed. Completion is persisted before a story opens. Reloading during a transmission resumes the next level’s shipyard; reread the scene from the map. A saved campaign victory opens the results, with access to the epilogue and optional endless play. Loss does not advance or unlock a level.

Story scenes pause combat, research and active-play accounting. Quiet foreground music accompanies the radio dialogue; mute and independent audio settings still apply, and hidden/unfocused/account states silence it. Other dialogs retain their existing audio pause behavior. Story panels scroll internally on short screens and support keyboard, touch, replay and skipping.

Campaign analytics assessment: the existing bounded `orbital_wave` completion events and defense/endless lifecycle already cover these eight five-wave levels; no additional event is useful. Story text, speakers, scene navigation, map views and chapter-derived display state are not sent. Replays/restores emit no run start, completion or reward. Automatic signed-in score checkpoints still occur at the real wave boundary before the interlude and remain independent of collection preferences.

### Campaign expansion verification · 2026-10-26

Operation First Light now spans **eight levels and forty waves**, with six new escort types, four new capital ships, four new approach formations, four illustrated fronts and twelve new crew exchanges before the revised epilogue. The original first twenty waves keep their encounter selection; later levels use distinct rosters and introduce their specialists gradually. Fleet-scaled difficulty and Overdrive support remain active throughout.

All **89 game tests**, **270 shared tests**, source/asset/contract checks and the complete standalone browser suite pass. The forty-wave balance fixture spends only earned credits on timed research, expanded hull, upgrades, repairs and defensive support, using short Overdrive bursts and EMP Surge interrupts. Its older weapons-only strategy stalls in the extension; the successful strategy adds barrier research, interceptors and nanite repair. This is deterministic balance evidence, not a guarantee of player victory.



### Technology atlas

Open **Technology atlas** in the engineering/combat dock, press **R**, or select a locked weapon. The graphical laboratory has 88 technologies across four branches (19 ballistics, 24 energy, 22 autonomy and 23 engineering nodes), eleven tiers, prerequisite connections, custom SVG icons, completion states, progress bars, zoom/fit controls and a detail panel. Drag empty map space with a mouse, scroll/swipe to explore, or use Tab/Enter. Selecting a prerequisite jumps to that node, including dependencies in another branch. Specialist nodes have distinct icons and a highlighted upper edge. Branches fork and reconverge; mastery requires multiple earlier technologies.

| Branch | Turrets and upgrades |
| --- | --- |
| Ballistics | Railgun, guided missiles, heavy siege lance, persistent plasma mortar and orbital artillery; kinetic damage, fire rate and blast radius upgrades |
| Exotic energy | Cryo, chain-lightning Tesla generator, prism lance and gravity wells; extra arc jumps, stronger slows, energy damage and a second EMP Surge charge |
| Autonomous systems | Pursuing drone fighters, projectile interceptors and nanite repair bays; larger swarms, better targeting, salvage recovery and faster research |
| Station engineering | Cheaper construction and repairs, armor, per-wave hull recovery, an absorption barrier, faster research, stronger EMP Surge and planetary shield regeneration |

Research costs credits up front and runs one project at a time. Base projects take **20–130 combat seconds**, with long paths spanning multiple waves. The clock advances only during active combat; 2× combat speed accelerates it. Docking, pauses, menus, hidden/unfocused tabs and account overlays stop it. Engineering and autonomy upgrades can raise research speed to 1.6×. Cancel at the dock to refund the project cost and discard elapsed work. Completed weapons can be mounted between waves; combat passives apply from the next wave. Research belongs to the current defense and resets with a new bastion.

Drone hangars launch two reusable fighters (up to four with research); Tesla arcs jump between four ships (six with research). Siege lances pierce columns and armor. Plasma pools damage ships over time; gravity wells pull and slow them. Interceptors prioritize hostile shots, nanite bays restore hull, and artillery deals large-area damage. A station needs at least one offensive turret to launch.

Every fifth wave brings a capital ship. The fleet includes eighteen scheduled escort types, spawned shard fighters, and eight bosses. Once per wave, EMP Surge clears hostile projectiles and mines, damages and slows the enemy fleet, exposes cloaked ships, interrupts charged attacks and accelerates turret fire for six seconds. Kill salvage is collected automatically. Wave stipends include a bonus for keeping the planet undamaged. Station hull or planet shield reaching zero ends the defense.

Mouse and touch share the same controls. Arrows select a ship socket; Enter inspects or places the armed blueprint; 1–6 arm unlocked weapons; U upgrades; R opens research; B opens the hull workbench; Space launches or triggers EMP Surge; O toggles Overdrive; T rotates the station; P pauses; Esc cancels placement before opening the menu; M mutes. A 2× speed button accelerates combat. The viewport has no document scroll. A compact command bar opens focused workbenches; only long catalogs, technology details and reference views scroll internally. Construction zooms into the ship; combat restores the full approach view.

## Hostile fleet and capital ships

Open **Threat archive** from the wave-intel panel, Command deck or Field manual. Select a wave-intel chip to inspect that ship directly. The illustrated archive includes incoming-wave, capital-ship and all-signature filters, the actual ship portraits, introduction waves, attack behavior and suggested countermeasures. Opening it pauses combat, research and audio.

| Specialist | First wave | Behavior and counter |
| --- | --- | --- |
| Rammer | 3 | Marks a hardpoint, then charges along its lane; cryo slows the dash and EMP Surge cancels its charge-up. |
| Splitter | 5 | Releases three fragile shard fighters when destroyed; flak and Tesla catch the fragments. Fragments never split again. |
| Wraith | 7 | Cloaks for two seconds of each six-second cycle and breaks target locks; area damage remains effective, while slowing or EMP Surge reveals it. |
| Repair tender | 9 | Repairs up to three nearby escorts every three seconds; cannot repair itself, dead ships or capital ships. |
| Minelayer | 11 | Deploys pairs of drifting mines with a visible arming period; interceptors and EMP Surge remove them. |
| Lancer | 13 | Marks a hardpoint before firing a direct beam; destroy it or interrupt the warning with EMP Surge. Interceptors cannot block beams. |
| Aegis Weaver | 21 | Restores bounded shields on up to three nearby escorts; prioritize the weaver and use shield-breaking fire. |
| Rift Skipper | 23 | Telegraphs a short forward/lateral phase jump; EMP Surge interrupts it, and homing weapons reacquire it. |
| Nullcaster | 26 | Telegraphs a targeted four-second hardpoint jam that halves firing speed; destroy it or interrupt with EMP Surge. |
| Siphon barge | 28 | Charges a barrier drain, or damages the planet when no barrier remains, healing only from stolen energy; interrupt the charge. |
| Vortex shepherd | 31 | Bends each friendly projectile once within its visible field; beams and rails bypass it, while guided weapons can reacquire. |
| Prism Mantle | 36 | Alternates energy-resistant violet armor and kinetic-resistant gold armor every three seconds; mixed batteries retain coverage. |

| Capital ship | Campaign wave | Second phase, below half hull |
| --- | --- | --- |
| Iron Dreadnought | 5 | Widens its aimed salvos from three shots to five and fires faster. |
| Brood Sovereign | 10 | Replaces launched drone escorts with rammers and summons more frequently; at most twelve of its escorts remain alive at once. |
| Eclipse Citadel | 15 | Loses its current shield, then charges restoration more often and fires wider salvos. EMP Surge interrupts recharge; shield strength remains capped. |
| Void Harvester | 20 | Its three-hardpoint beam volley charges faster and hits harder while it continues sowing minefields. |
| Glacier Ark | 25 | Shields its escorts and launches Rift Skippers more frequently, up to eight living reinforcements. |
| Storm Conductor | 30 | Jams three hardpoints instead of two, charges faster and widens its rotating salvos. |
| Hollow Maw | 35 | Accelerates its charged siphon while continuing to deflect projectiles and deploy mines. |
| Crown of Silence | 40 | Adds siphons to its jam/beam cycle, accelerates charges and switches reinforcements from Weavers to Prism Mantles; at most six remain alive. |

All eight capitals rotate again on every fifth wave after the campaign. The wave preview counts scheduled ships; spawned escorts appear in the live hostile count. Reinforcements and hostile projectiles have separate bounds, summons use the battle's deterministic random stream, and all warning/phase timers stop with combat. New enemy behavior lives in `enemy-doctrines.js`; `render-invasion.js` owns their distinct silhouettes, fields, jam markers and cached front artwork. Live jams, charge timers, armor cycles and summons are never saved. Saved stations resume their wave-entry checkpoint with the appropriate encounter roster; state version 5 handles the longer campaign boundary.

Enemy-feature analytics assessment: existing bounded `orbital_wave`, `orbital_overdrive`, run lifecycle and foreground-play transitions cover these encounters. Ship appearances, attacks, phase timers, threat-archive filters and portrait renders emit no new analytics events. Automatic signed-in scores continue through the existing wave checkpoint path, independently of analytics preferences.

## Persistence and shared platform


The protocol schema-1 `orbital-bastion/progress` slot accepts state versions 1–10. Version 10 stores one coherent station with typed hull sections, purchase bases, validated capital footprints, a strict 88-ID research graph, one bounded research timer, three bounded summon cooldowns, and independent best score/wave records. Versions 1–5 receive ready summon cooldowns. Versions 1–4 migrate without changing resources or modules; a historical wave-20 victory becomes a docked wave-21 checkpoint, and the new campaign victory is wave 40; historical version-2 saves cannot contain specialist IDs and pre-version-4 saves cannot contain thermal IDs or cooling arrays. Version-1 saves migrate without losing money, modules or records; existing weapon unlocks acquire their prerequisite closure. Downgrades from version 10 are rejected. Purchases, repairs, wave entry and wave completion checkpoint automatically. Active combat is deliberately not serialized: reload resumes the entry loadout and balances, while independently earned best scores and the latest saved research progress remain. Research checkpoints every five foreground seconds, at completion, and when opening menus or suspending. These checkpoints copy only the latest research/unlocks into the wave-entry station; combat income, damage, movement and purchases never leak across that boundary. Currency and loadouts are never max-merged. Unknown formats remain preserved. Guest fallback uses only `orbital-bastion:guest:v1`; the shared SDK owns account namespaces, explicit guest imports, cloud choices, immutable retries, revision checks and deletion. Construction is gated during identity loading and reset.

Saves SDK **0.60.0** supplies native Auth, the account/reset menu, automatic `createGameScores` checkpoints and leaderboards. Registered fields are `score` (0–1,000,000,000,000) and `waves` (0–9,007,199,254,740,991), independent of analytics preferences. Score samples reflect active earned progress, checkpoint at every wave and before replacing/resetting a run, and retain account bests through progress reset. Account deletion removes both boards.

Analytics **0.55.0** uses the shared default-enabled optional npm client, saved opt-outs and foreground-play accounting. Registered modes are `defense` and `endless`. Bounded engineering action/type, research start/cancel/complete (catalogue ID and branch), completed-wave, successful EMP Surge, Overdrive enable/disable and fixed-enum support-cast events accompany real lifecycle transitions. Restores do not start runs; no player identity, layout, currency or save payload enters telemetry. Local builds only capture demo events.

The scene combines an AI-generated orbital matte painting with original Canvas ship models and SVG interface icons. Layered hull plating, exposed machinery, glass bridges, independently rotating weapons, recoil, opening hangars, engine plumes and energy mechanisms animate the station. Twenty-seven enemy hulls have distinct silhouettes, engines, shields and hit feedback. Cloaks, repair links, charge indicators, marked hardpoints, armed mines and two-phase boss HUDs make specialist behavior visible. Combat adds missile trails, sparks, expanding shockwaves, smoke, tumbling debris, rail collars, branching lightning, gravity rings and capital-ship destruction. Weapon portraits in the dock and atlas share the actual rendered models. See [ART.md](ART.md) for the generated asset, exact prompt and provenance.

Each weapon now has its own firing treatment: pulse tracers, brass flak airbursts, rail shock collars, faceted frost charges, guided rocket exhaust, layered prism beams, twin drone needles, branching lightning, heavy siege wakes, molten plasma pools, swirling gravity wells, green interception flashes and nanite swarms. Muzzle flashes align with barrel tips, impacts inherit the weapon color, and projectile trails follow their actual flight path. Cached sprites and the existing particle budgets keep the effects bounded. Weapon rendering does not alter damage, targeting or fire rates.

Open **Command deck → Sound & graphics** for automatic/high/performance quality and cinematic motion controls. Automatic uses fewer particles and a lower pixel density on narrow or short viewports; performance caps density at 1× and particles at 220. High allows 2× and 850 particles. Launch easing, impact shake and planetary animation respect the operating system's reduced-motion preference. The planet has slow surface drift beneath a fixed horizon, independently drifting cloud highlights, and a faint atmospheric shimmer; Performance omits the extra cloud layer. Planet rasters are cached with the sky and use visual time independently of combat speed. Visual time and particles stop during pauses, menus and foreground loss. Preferences use only `orbital-bastion:graphics:v1`, persist through progress resets, and never enter account progress. Cached models and background lighting avoid rebuilding static art. Unchanged paused scenes reuse their last frame, and bounded particles stay separate from deterministic combat. A procedural space backdrop remains playable if the image fails to load.

The soundtrack uses the eight original sector scores and adaptive arrangements described above. All fifteen weapon types have distinct layered stereo cues, alongside impacts, construction, thermal hazards, support casts, EMP Surge and outcomes, with rate limits and compression. Audio starts after a gesture and stops in hidden/unfocused tabs and shared menus. `orbital-bastion:audio:v1` retains mute and separate music/effects levels through reload/reset. Barlow and DM Sans fonts retain their OFL licenses in `assets/`.

Graphics analytics assessment: these changes reuse the existing bounded `feature_used: settings` transition. Frames, particles, camera motion, graphics preferences and performance measurements produce no telemetry. Default collection, saved opt-outs, foreground play tracking and automatic score checkpoints retain their shared implementations.

## Checks

- `npm test`: 113 tests covering funded 40-wave campaigns with and without summons, finite helpers/repairs/shields, cooldown persistence, eight sector scores and fifteen weapon cues, plus all offensive/support turret mechanics, timed research and cancellation, branching prerequisites, combat perk boundaries, strict schemas, legacy migration and downgrade protection, specialist enemy mechanics, attack interruption, bounded reinforcements and deterministic boss phases.
- `npm run check`: source syntax, assets, identical browser/server contract and immutable SDK checksums.
- `npm run test:browser`: real pointer/keyboard/touch construction, upgrades/research/repairs, wave completion, exact wave-entry restoration, desktop/320px/390px/landscape layouts, title/pause/help/settings/results, no page overflow, optional-service failure, all eight campaign transitions, story replay/skip, chapter locks, interlude reload, epilogue/endless continuation, analytics and captured audible Web Audio with persisted controls. Graphics checks exercise saved quality/motion preferences, reduced motion, pause/blur freezes, missing-image fallback, pixel-verified planet drift with a fixed distant sky and sealed edges, all fifteen portraits and distinct firing signatures, cached muzzle/projectile art, static decorative effects under reduced motion, recoil, bounded effects and a 25-section/60-enemy stress scene at high and performance quality. Rendering is compared with an identical unrendered simulation to catch accidental gameplay changes.
- Root `tests/emulator/orbital-bastion.test.mjs` exercises real callable snapshots, retries, validation, automatic scores, retained reset records and deletion in demo emulators. `tests/browser/orbital-bastion.spec.js` exercises the real shared adapter, cloud choice, account changes and gameplay with analytics declined.


### Original release verification · 2026-10-25

The 266 shared unit tests, ten game tests, immutable artifact checks and standalone browser suite passed. Browser coverage includes 1440×1000, 390×844, 320×640 and 844×390, real touch/keyboard building, all six weapons, repairs/research/upgrades, both result states, exact wave-entry reload, and optional-service failure. Additional checks verified 25-section stations with maximum HUD values, fullscreen entry/exit and zero document overflow. The captured Web Audio mix was non-silent and unclipped; mute, independent levels, reload persistence and pause/account silence passed.

The full account command passed all 67 backend tests, including this game's real save/score/reset/deletion callables. Its browser run passed 38 of 44 cases, including Orbital Bastion's real account adapter. Four leaderboard cases used a stale 20-game mock; that fixture now includes Orbital Bastion and all four passed on rerun. Two existing account cases exceeded their short asynchronous waits during the initial run and both passed unchanged on retry. All 44 browser cases therefore passed across the full run and focused reruns; the initial command itself was not green.

Scoped game and platform `--check` runs verified complete staged manifests, preserved other games/settings and removed their unpublished candidates. These checks did not release Hosting or deploy the backend. The standalone preview is guest-only; production publication remains pending.


### Research expansion verification · 2026-10-25

The expansion passes 267 shared unit tests, 22 game tests, syntax/asset/contract checks, and the browser suite at 1440×1000, 390×844, 320×640 and 844×390. Tests exercise real research purchases/cancellation, prerequisite navigation, paused combat clocks, timed completion, mid-wave reload without restoring elapsed research, touch/keyboard map controls and research analytics. Actual late-game rendering was inspected with a 20-section station using all fifteen turret types and all 36 technologies. Web Audio capture remains non-silent and unclipped, with saved mute and independent music/effects levels.

The full `npm run test:accounts` run passes all **67 backend tests and 44 browser tests** in one run. Orbital tests verify partial research through real cloud callables, strict duration/ID bounds, downgrade rejection, migration of an existing version-1 account save, restored research after combat/account menus, automatic scores with analytics declined, UID isolation, resets and account deletion. No production data or analytics were used.


### Graphics overhaul verification · 2026-10-25

All 22 game tests, syntax/asset/contract checks and the standalone browser suite pass. Actual title, shipyard, combat, settings and research screens were inspected at desktop and phone sizes. The browser suite covers 1440×1000, 390×844, 320×640 and 844×390, saved audio and graphics settings, reduced-motion overrides, pause/blur freezes, missing-image fallback, and touch/keyboard construction. Captured Web Audio is non-silent and unclipped.


This change does not require a save schema, shared SDK or backend release. No Hosting publication was performed.

### Enemy expansion verification · 2026-10-25

All **35 game tests** and the full standalone browser suite pass. Simulation checks cover the six specialists, non-recursive Splitter fragments, cloak targeting and exposure, repair bounds, mine arming/interception, interruptible beam and shield charges, each boss's second phase, reinforcement limits, deterministic combat, and the complete twenty-wave campaign funded by ordinary play.

Browser checks inspect all seventeen distinct ship portraits, filter the archive, open individual forecast entries, and verify scrolling and close controls at 1440×1000, 390×844, 320×640 and 844×390. A live wave-20 Harvester charges its three-beam volley, remains frozen while the archive is open, and is interrupted through the actual EMP Surge button; reload restores the same wave-entry station. Each capital's second-phase presentation and specialist warning lines were captured and visually inspected. The new warning, hostile-fire, deployment and phase cues render non-silent, unclipped Web Audio. Existing music, mute/volume persistence, optional analytics, account adapter boundaries and bounded graphics stress checks remain intact. The source/asset checks pass, including byte-identical save/research server contracts and immutable SDK pins. No production analytics or Hosting deployment was used.

### Campaign verification · 2026-10-25

All **38 game tests**, source/asset/contract checks and the complete standalone browser suite pass. The funded twenty-wave simulation reaches the three level interludes and final epilogue in order. Existing version-1 and version-2 checkpoints recover the correct chapter without changing currency, layout, research or records; failed bosses and endless waves do not advance campaign scenes.

Browser coverage verifies all four actual boss-to-story transitions, reading backward/forward, skipping, Escape, keyboard focus restoration, locked chapters, replay without rewards, research/combat pause while reading, reload during an interlude, saved victory and continuation into endless play. Campaign/story screens were inspected at 1440×1000, 390×844, 320×640 and 844×390 with no document overflow. Story music renders audible, unclipped Web Audio and silences under the browser visibility contract. Saved analytics denial remains playable; replay/restoration adds no lifecycle or completion events. Existing construction, research, enemy, audio and deterministic graphics stress checks also pass. One earlier full test process was interrupted; the final complete run exited successfully.

No save-format, immutable SDK, backend or Hosting release was required or performed. The authored changes are available in the local preview.

### Cinematic visual pass · 2026-10-26

The title now fills the available viewport with original battleship key art, with responsive resume/new-campaign controls and a direct Sound & graphics button. Original cinematic crew portraits carry the same visual style into transmissions. The two new, unmodified generated PNGs and exact built-in imagegen prompts are documented in `ART.md`; vector portraits and the procedural planetary background remain available when images fail.

`render-cinema.js` adds a cached connected keel with angular perimeter armor, radiators, hazard markings and navigation lights. Animated reactor arcs, engineering projection rings, a cratered moon, Cinder Ring asteroid debris, distant orbital traffic, hexagonal shields, capital-contact banners, expanding explosion shock fronts and horizontal light streaks add depth to the battlefield. `cinematic.css` refines command panels, weapon cards, lighting and typography. The fully covered title canvas suspends animation, and the static hull raster rebuilds only when its layout changes. Cosmetic effects remain outside combat randomness and saves.

Validation: all 38 game tests, source/asset/contract checks, and the complete browser suite passed. Additional title/resume/settings/focus and three-portrait checks passed at 1440×1000, 390×844, 320×640 and 844×390 without document overflow or JavaScript errors. Audio capture was audible and unclipped. Dense combat retained identical simulation state, froze on suspension, and respected 850/220 particle budgets; the hull raster was built once over 150 animated frames. Software-rendered stress averaged approximately 106 ms per draw at desktop High and 4.55 ms at phone Performance; this does not establish real-device frame rates.

Analytics assessment under `slop-analytics`: artwork and cosmetic animation need no new events. The title settings button uses the existing bounded `feature_used/settings` action. The shared stream, consent behavior, immutable client, foreground play-time predicate, campaign events and automatic scores are unchanged. Automated checks used local capture or blocked remote collection. No backend or Hosting publication was performed for this visual pass.

### Specialist research expansion · 2026-10-26

Twenty-four additional technologies extend the atlas from 36 to 60 nodes. Earlier research prices, durations, requirements and turret unlocks are unchanged. New specialist research takes 35–120 combat seconds and shares the existing one-project clock, cancellation/refund rules and wave-entry activation boundary.

| Branch | Six new technologies |
| --- | --- |
| Ballistics | Flechette sabots (two-ship pulse penetration), Fragmentation warheads (three secondary fragments), Linked fire control (adjacent kinetic batteries), Armor fracture (temporary armor removal), Execution solutions (low-hull finishing shots), Echo detonators (delayed fourth-impact explosions) |
| Exotic energy | Ion suppression (weapon/charge jamming), Cryo embrittlement (kinetic combos), Prismatic reflections (secondary beam target), Event horizon (gravity implosions), Shield cascade (bounded lightning on shield breaks), Reactor corona (four EMP Surge aftershocks) |
| Autonomous systems | Spectral scouts (cloak detection), Twin-wing fighters (paired guided rounds), Energy reclamation (interception barriers), Maintenance flights (idle drone repairs), Hunter designation (damage marks), Tactical uplink (24-kill EMP Surge recharge, once per wave) |
| Station engineering | Reactive bulkheads (45-hull hit cap), Nanofluid cooling (nanite adjacency), Shield harmonics (quiet-time regeneration), Nanite overflow (excess healing becomes shields), Phoenix protocol (one fatal-hit rescue), Sanctuary veil (one protected planetary breach) |

Cooling and overflow bridge to autonomous nanite research. Their prerequisite buttons navigate to the other branch instead of drawing misleading lines to unrelated nodes. Combat status shows barrier capacity and whether Phoenix, Sanctuary and Tactical uplink are ready or spent. Jamming, armor fractures, target marks, echo blast warnings and implosions have distinct combat cues. `research-combat.js` owns the bounded per-wave systems; none of its timers, charges, marks or deferred explosions are saved.



The new analytics bundle was built using the release script from isolated source checkpoint `6b658a0ef6ac2e5a65283007eb592ec52dd130ff` on local branch `release/orbital-specialist-sdk`; its manifest records that source and verifies every artifact hash. Earlier bundles are retained. Canonical edits remain in this workspace. The final browser run also verifies the repaired endless-mode sky fallback and confirms deterministic combat, bounded particles, paused effects and audible unclipped audio. Backend and Hosting publication remain pending.


### Summons and audio verification · 2026-10-26

All **113 game tests**, **271 shared unit tests**, the source/asset/identical-contract checks and the complete standalone browser suite pass. Economy-funded forty-wave strategies complete both with and without summon research; a two-gun station using all three abilities loses the late-wave neglect fixture. Unit coverage includes finite helper HP, targeted hostile fire, progressive capped repairs, one-turret reconstruction, shield capacity/expiry, frozen wave budgets, deterministic combat and state-version-1–5 migrations.

Desktop and touch coverage at 1440×1000, 390×844, 320×640 and 844×390 verifies the illustrated 77-node atlas, Q/E/F controls, non-stacking, recharge displays, paused cooldowns, mid-wave research boundaries and coherent reload. Real saves SDK 0.56.0 preserves nonzero cooldowns locally. The targeted demo-emulator callable test also round-trips cooldowns through Functions, rejects invalid counters and downgrades, retains scores across reset and deletes the test account. No production accounts or collection were used.
