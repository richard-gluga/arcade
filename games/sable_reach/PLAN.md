# Sable Reach · design and production plan

An independent pilot works a failed evacuation corridor. The fleet pays for clean kills. The station needs ore, wreck coordinates and a working weather buoy. Those incentives collide on the same flight path. The long game is to give the pilot enough influence over the corridor to decide which ports survive.

**Build status · 0.6.4.** [Open Channel](README.md#open-channel) adds a persistent radio log and a rescue crew. [Enemy Intel](README.md#enemy-intel) covers 20 mobile enemies and the Dreadnought. [Three Knocks](#first-light--opening-flight) introduces the lost crew and takes a pilot through the first paid flight, refit and choice of contract. [The Pale Meridian](#04--the-pale-meridian) opens 48 systems around the home sector and carrier assault. [The Veil](README.md#the-veil) adds 48 hidden planetary orbits, a second atlas layer and long-term fleet upgrades. The [flight manual and test report](README.md) cover the current controls, economy, locations and measurements. The early tuning targets below describe the original prototype.

## 0.6.3 · Open Channel

Carry the three knocks from the first flight into the lives of the people at the other end of the radio. In quiet flight let the player see the sender, a short line and its reply. Use the top strip between the ship instruments, well above the gunsight. Leave jobs, threats, navigation and urgent transmissions in charge. Start with the Kestrel recorder over the bright home planet and check a crowded fight before adding more exchanges.

Keep the navy cut corners, mint transmission bars, gold selection and existing fonts. Frame a slowly turning 3D subject from the encounter beside the saved exchanges. Reuse actual flight geometry. Hold type at native resolution inside the central 1280 × 960 on both screens. Check flight, dock, discovery and the longest message in Full, Auto and Minimum, targeting 60 FPS on the handheld.

## 0.6.2 · Hostile fleet

Read the incoming hull first, its illuminated weapon second and the lead circle third. Start with an Ember Gulf Warden framed against a bright planet in a real chase view. Give Furnace two furnace stacks, a split prow and bands of incandescent armour. Test the dark underside against the sky before building the fleet. Give each attack a recognisable firing pattern and a movement cue. Keep the existing warm key light, dark outlines and upright flight instruments.

Build original geometry with the game's hull tools. Use broad gaps and distinct profiles in plan and from the side. Keep one opaque mesh per ship and reuse a model across members of its class. A close inspection view in Pause shows what each class does and how to counter it. Check silhouettes and HUD prompts at 1280 × 960 and 1920 × 1080 in Full, Auto and Minimum. Preserve native HUD resolution at every tier and target 60 FPS on the handheld.

## 0.6.1 · Combat balance

Preserve early victories and let experienced pilots feel the benefit of returning in a better hull. Increase late pressure through enemy aim, volley timing and a capped armour response to offensive gear. Keep defensive investments fully effective. Avoid increasing ordinary bounty difficulty after losses. Compare the same encounters before and after upgrades, including a pilot that makes slower, imperfect corrections.

Reserve the six strongholds for pilots who want to push their ships. Fix their opposition at each Threat level so a refit makes a measurable difference. Keep the artefact and main story accessible independently. Show a plain-language risk assessment before entry. Put the warning on a dark panel above the chart button, open the ring clear of the reticle at launch and show a countdown when the sentries fall.

## 0.6 · The Veil

**Discovery.** Each of the 48 existing signal logs opens a passage. Keep the destination name secret until the pilot finds the source. Reward returning pilots for discoveries they already made. Offer a direct crossing from the log and let the pilot choose any unlocked route in the atlas. The new vaults leave the six original chapters and their ending intact.

**Flight.** Reuse the active orbit renderer and seed each local layout separately. Show the glow of buried structures on the planetary limb. In the first Ashwake flight, check that the rotating brass astrolabe and its mint timing arc clear the chase hull. Use the regional colours on both the map and the Forge. Keep local effects visible on the chart and end them when leaving orbit.

**Progression.** Let a named job or two alternatives reveal the artefact. A patient pilot can align each ring without a timer. Pay an extra prism for precision. Weave the mystery of the lit house through 48 memories. Make the first find useful immediately. Let vaults and repeatable hunts strengthen it. Give the pilot a guaranteed path to each rare weapon and a choice of combat styles in Custom. Recognise large collections with two original ships, ability mastery, another equipment slot and missile replenishment.

**Checks.** Fly all 336 charted approaches and 64 courses in the new layer. Check each signal, astrolabe and weapon, cross back home, reload in orbit and migrate a partly explored galaxy. Compare the two hull silhouettes, flight, combat, chart and Forge at both aspect ratios. Measure sustained performance on the handheld separately.

## What has to feel good first

1. **Fly by hand.** A gentle stick correction should settle on a bounding light. Pulling hard should turn a ship around quickly enough to follow a passing attacker. Preserve momentum just long enough to read a turn. Release input without fighting camera drift. Flying past hull plates and jagged rock at boost speed should be a pleasure on its own.
2. **Read the fight.** See where a raider is heading, where its guns are firing and when to dodge. The little circle is the gun solution. A hit confirms immediately. A second weapon rewards sustained tracking. Incoming fire should cross the canopy slowly enough to sidestep.
3. **Choose a living.** A peaceful first purchase should be possible. Fly the survey route, break ore free or hunt ships. Get to shelter, cash out risky cargo, compare trade-offs and launch in a visibly different craft. Keep the same world when opening a map or docking.
4. **Build attachment.** Name and re-use places. A return trip should be legible from the sky and the silhouettes. Later, a port saved during a story mission should offer a new route or repair option.

## Milestones in order

| Gate | Playable work | How to decide to continue |
| --- | --- | --- |
| A · Flight study | Rear chase camera, one bespoke ship, a lit planet and belt, HUD, steering, collision, boost and braking. Then an armed pass with a bandit and effects. | Compare ordinary play and impact with identical camera poses at 4:3 and 16:9, full, automatic and minimum. Check the silhouette, range, orientation, reticle and threats before adding more ships or menus. |
| B · First patrol | One continuous volume, a station, ore belt, survey buoy, wreck, patrol. Navigation computer with optional approach, a fight with multiple attack passes, destruction and recovery. | Reach every point from launch. Win without missiles. Avoid the fight. Test evasive inputs, missed shots, collision damage, depleted boost, losing sight and disengagement. |
| C · First paycheck | Bounties, sale of ore, exploration rewards. Dock, refit, swap weapons, buy a second hull, launch, save and return. | Spend a first payout in a few minutes. Afford the second hull within a short session. Attempt duplicate sales, failed purchases and a resume during combat. Test a complete loop with deterministic inputs. |
| D · Handheld tuning | Verify the APK, profile real flight and tune stick curves, damage, assist and text on the device. | A fresh player can get a kill or survey payout, reach the port and use an upgrade without help. Repeat after 15 minutes warm and after suspend. |
| E · A route worth travelling | A second system with a different sun, planet approach, orbital settlement, cargo prices, jump route and a choice of escort or smuggling work. | A player can plan a profitable two-stop run and articulate the threat. Move remote simulation to coarse ticks. Test old saves before adding more systems. |
| F · Campaign pilot | A small authored cast, wing orders, carrier sorties, a civilian rescue that changes a later port, mission debriefs and one branching consequence. | Test both branches, including withdrawing and returning to freelance work. Author faction rules and a story state graph only after the first route works. |
| G · Expansion | More regions, ship classes and hull-specific fittings, persistent markets, derelict interiors, orbital descents, optional landings, multi-stage fleet battles. | Each region needs a unique navigation challenge, earning route, skyline and narrative consequence. Budget the densest battle on the smaller handheld before scaling up. |

The first build targets A–C and the development checks for D. Only orbital exploration belongs in this pass. Future story, surface play and sector travel remain open until an actual handheld flight review.

## First light · opening flight

A transmission from a missing ship should feel like a person trying to get through. Open on the wreck of the Kestrel, watch the signal reach Vesper, then put the pilot alongside the buoy. Move the camera past the existing hulls in real 3D. Three taps on the hull repeat in the signal display, in the sound effects and in the three playable echoes. Give every line a manual advance and a skip. Keep the first exchange about the people on the other end of the radio.

In flight, show one action at a time. Start with one moving target and a stopped ship. Teach the lead circle, boost, work beam and chart before putting a price on the lost crew's route. Keep normal controls and payouts. During the lesson, Mira can steady the ship and help track a target. Let the pilot see what their first two jobs buy and choose where to go next. Leave the existing opening patrol available for free flight.

At Vesper, keep the first payday above the ship preview. Show the bounty, survey pay, shield change and money left before purchase. Leave the Kestrel selected for the story and offer Dispatch alongside the four destinations. Use the regular job board with pay in amber and the in-flight shortcut in mint. Keep the ship docked until the pilot accepts a job.

Use the central 1280 × 960 area for the radio transcript and instruments. Keep the centre free of long captions during combat. Use the existing Rajdhani and Noto faces, amber objectives, mint signals and squared navigation marks. At 16:9 the extra width belongs to the planet and debris. Reuse existing meshes, lights and sky. The signal and tutorial remain at native resolution even when Auto lowers the internal resolution. Compare the Kestrel, the intercept, the buoy and refitting on the way to the 60 FPS target.

## First sortie

- **0–15 seconds.** Begin facing a moving patrol with a planet off the nose and a port to starboard. Ease into cruise automatically. Tap the gun and see a pair of bright tracers converge. A short hint gives the next control. Start pauses and explains bindings.
- **15–90 seconds.** Break toward a pirate, keep it in the gunsight and hold fire or track for a missile. Brake for a tighter turn. Boost to escape or cut across a pass. A small amount of magnetic aim should help near the sight. Never silently rotate the player's ship in manual mode.
- **Next few minutes.** Select a route from the chart. The computer can fly the approach and slow at the destination. Manual steering overrides. Shoot marked seams for cargo, survey a weather station or strip a wreck. The hull can be lost. Rescue at port costs loose cargo, keeps purchases and banked credits, and always leaves a flyable ship.
- **At port.** Sell the hold and replenish. Choose raw gun power, better shields, boost endurance or a different hull. Revisit the same route to feel the difference. Respawn patrols and depleted seams on launch. Keep survey discoveries permanent.

### Initial balance hypotheses

Use short distances in metres. Cruise around 60 m/s, boost beyond 150 m/s, a half turn in about 1.5 s. Make a typical gun pass last 3–6 seconds. Keep at least a second of warning for long-range incoming shots. A shield absorbs a bad pass and starts recharging after a few clean seconds. Refilling missiles requires a return to port. Start with a few credits, aim for 100–200 per activity, 200–400 per fitting, about 800 for the second hull. No paid currency or time gates. Playtest how often a player abandons an interesting route because a turn, a fight or an empty hold feels tedious.

## Design for growth

- Simulate one local Cartesian space with a fixed step and local orientation. Separate input sampling, simulation, model construction, projected instruments and save boundaries. Keep a single authority for item prices and derived ship stats. Use stable IDs for sites and purchases. Save a versioned snapshot including active flight and records. Write atomically on transitions, background and close.
- Future systems can each own a seed, sites, encounter table and resident prices. Change the active local frame at a jump. Keep the player's inventory, completed jobs, discovery flags and faction standings global. Delay streaming and distant AI until a second system demonstrates the need.
- Author radio and mission events against simulation outcomes such as reaching scan range, surviving a pass or docking with cargo. Test payout idempotence before introducing branching. No network requirement.
- Review controls on both thumb zones. Left stick or D-pad steers, right stick translates, all continuous combat actions use shoulders. Use position labels for the face diamond. Offer steering sensitivity and pitch inversion. Preserve the ability to fly the whole route on a keyboard.

## Visual brief

The first read is the player's swept ivory interceptor and paired ion plumes, then the reticle and hostile silhouette, then the size of the planet and the industrial port. Aim for the sense of crossing a sunlit mural in motion. Study the opening frame for spacing, the first broadside for shot timing and the approach to the port for scale. All are frames of this project.

- Sculpt a split tail, orange-red racing bands, a smoked canopy, layered graphite engine bells and thin lit strips. Repeat interrupted circles on the station and reticle. A warm grazing key strikes one side of the rocks. Cold blue fill and atmospheric scattering push distant surfaces away. Let gold guide navigation, mint mark usable energy and red chevrons indicate danger. Avoid evenly lit grey geometry and an always-on wall of labels.
- At 1280 × 960 keep the sight near (640,480), ship around (640,680) spanning roughly 300–440 px, central 600 × 400 clear for aim. Small fighters need brackets down to a few pixels. Hold 32 px outer margins. Bottom corners carry ship and target state. Extend the side view on TV. Keep the same vertical field of view and instrument spacing. Use bold condensed type for callsigns and high contrast values.
- Model the hero, pirate and station individually. Bake fine star clouds, planetary terrain and cloud layers into textures. Instance the field. Move plume length, near dust and banking with the controls. Keep pursuit marks, impact feedback and projectiles readable at every detail setting. Make a close view for the shipyard.
- Target 60 FPS (16.67 ms). Reduce decoration and 3D scale first, retain full-size instruments and the same simulation. Check repeated flybys, a full turn, the brightest limb, a salvo at contact, the chart and a docked refit. Compare scaled stills and real motion. Profile separately from captures. A desktop pass leaves handheld pacing, thermals and physical readability pending.

## 0.2 · The Lantern Run

Turn the review into observable outcomes. Keep the same controls on both thumb zones and bring existing profiles forward.

1. Reproduce the three held buttons that took 7.43 seconds. Pursuit should help locate a fighter. The pilot must line up its future position and time missile launches. Reward a clean dodge and a break behind cover.
2. Build a distant inhabited orbit in continuous space, visible before it is reachable. Give travel a spool, a sense of speed and an approach. Let a pilot break away at any point.
3. Bring civilians into view, put a convoy under fire and let the player intervene. Show the result in traffic, radio and prices.
4. Let a pilot choose between freight, mining equipment and combat fittings. Make shipyard purchases require experience as well as credits.
5. Let pilots search for a lost transmission by hand, disarm a wreck, choose what to do with the recorder and follow the signal. Reward heat control and choosing a mineral.
6. Keep the ivory fighter, directional warmth and native instruments. Check cockpit sightlines, lead cue, projectiles, textured rocks, blast lighting and debris in the home fight before extending them. Use copper ribs and inset glass displays, a clear central cone, and cool luminous panel edges. Compare against the orange sun. Reserve a pearl and violet banded giant with tilted rings for the remote port.
7. Preserve kills, scars on the belt and the fate of the freighter across launch, rescue and reload. Rescue should cost something without trapping a broke pilot.

Test a scripted skilled pilot against the stationary input case. Fly between all chart sites, check the two outcomes of the distress call and migrate an earlier save. Repeat the 4:3 and TV checks and re-profile separately. Real handheld verification still requires the RG477V.

## 0.3 · The Dreadnought

Keep the established 120 Hz flight model and short, resumable sessions. Give pilots three ways to pursue a goal. West opens navigation and left or right turns to a dispatch board. Long flights offer a voluntary detour. After a patrol, let a pilot follow the lead immediately. Dispatch saves the departure and returns to that position on extraction. Keep the cargo, damage and tow rules relevant. Bank an escalating bounty or risk it against a named rival. Let their escapes and the player's victories shape the next meeting. Unlock the fleet battle through pilot reputation and a rival victory.

Build the capital ship as a kilometre-long split hull near Aurelia, with an open trench the player can fly through. Use graphite keels, ceramic deck armour, warning stripes, warm cabin windows, red turret motors and cold blue power conduits. Keep the player's ship and sight visible against the dark deck. Show a single current objective, elapsed time or threat, and the hull power on the flight HUD. Check the assembled carrier and guns in play before applying that design to new ships. Keep collision and objectives identical on every quality setting.

Test the boost slide and reversal, energy awards, six ship abilities, four rival abilities and drops, optional travel branches, bank and loss, six medal challenges, personal ghost replay, save migration and the full fighter-to-escape sequence. Review matched 4:3 and 16:9 flight frames in Full, Auto and Minimum. Check the APK and measure desktop updates separately from handheld play.

## 0.4 · The Pale Meridian

**Scope.** The pilot keeps the home sector, fleet, Dispatch and all prior progress. West then left opens a star map. Jump into any open system from free flight. The original sector stays intact. Load one deterministic local layout at a time and share the flight, economy, collision, damage and save code. Keep a free way home. The journey runs offline with no calendar or attendance requirements.

**The route.** Across six regions, recover a lost expedition by opening two vaults per region. Each of the 48 new stars has a dock, an ore field, an orbital survey, a rescue tow, hostile patrols, a timed course and a hidden vault. Discover any three field sites to reveal the vault. Alternate spatial locks, defended vaults and flying trials. Give noncombat pilots a way through each chapter. Save individual charts, best times, recovered logs and a permanent final choice. Let the player continue after the ending.

**Reasons to return.** Make a cross-system sale, fulfil a guild contract, invest in a port, fit recovered relics and research persistent improvements to every hull. Increase rewards and difficulty together on voluntary repeat runs. Give a player with ten minutes a clear next goal in the chart, a local completion checklist and a visible next purchase. Avoid an economy that requires every pilot to grind identical battles.

**Art gate.** Start with a molten world above a working station, framed by the wing tips in playable flight. Review the HUD, approach legibility, ship silhouette and limb before extending the visual language. Use ink blue cartography, illuminated routes, warm selected stars, engraved port collars, mineral spires and regional light. Hold silhouettes, projected targets and collision steady across quality tiers. Check both aspect ratios in Full, Auto and Minimum.

**Verification.** Generate all layouts, fly local routes, test each activity, save halfway through work and on return, progress from an old pilot to the ending, verify the market and ability effects, then measure frame times independently of still capture. Build the Android package, verify its contents and regenerate store media.
