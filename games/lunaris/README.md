# Lunaris

Strategy · Exploration — 41 structures · 5 worlds.

Build a moon town, hunt for ice in your buggy and intercept incoming meteors. Trade with Earth and settle Mars.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.lunaris.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/lunaris/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/lunaris
```

---

# Lunaris


## First landing

New players can choose **Start guided landing** or **Skip guide**. The guide introduces the lab, the first buggy survey and the reasons to collect ice, gas and artefacts. It follows all six missions through research, mining, meteor defence, crew deliveries and a sample return. A suggested site can be moved before placing a building. Select a marked deposit to drive there or steer yourself.

Choose **Full controls** whenever you want to explore on your own. Existing colonies can select **Guide my next step** in Settings or the mission log. **Landing briefing** replays the introduction. Reopening the guide uses the current colony and never restarts a mission. Creative mode and post-campaign play use all controls.

- Select **Build** and pick a structure to preview a site. The guide suggests a starting position. You can move it before pressing **Place**.
- Drag to pan, scroll to zoom and tap the radar to chart a course. **Space** pauses the game. The speed control cycles through 1×, 2× and 4×.
- Choose **Drive buggy** or press **R**. Scan with **R**, then tap a destination or steer with the arrow keys or WASD. Approach a marked deposit to start drilling. A surveyed vein remains available for an extractor. **Base** engages autopilot. **Escape** backs out of driving, construction and dialogs.
- Earth repeats your manifest every two minutes of colony time. A crew bay seats two and an alloy bay carries 28 units. New arrivals need beds and food. Every six people use one ice per 20 seconds. Build biodomes to feed the crew and recycle ice.
- Open **Missions** to see what each chapter pays. Fieldwork counts even when you do it early. Your colony keeps running after the campaign.

## Planning a settlement

Survival starts with 100 alloy and Hardcore with 80. The first lab costs 36. A buggy can recover 32 alloy from an orange ore deposit, and you can still install an extractor there afterwards.

1. Complete the lab and collect ice to earn 30 alloy and 12 science. Find gas and your first artefact for another 12 science and 20 credits.
2. Build an engineering bay and an extractor. Mine two different lunar ore deposits. The industrial mission pays 18 alloy and 18 science.
3. Build a weapons plant, power a defence battery and stock three interceptors to earn 25 alloy and 40 credits. **Safety** shows the next shower and the shots available. Lasers fire first. Each powered battery can stop two meteors per shower, using one interceptor per shot.
4. Dig a tunnel, survey a crater on foot and welcome 12 residents for 30 science and 10 gas. The starting outpost has ten beds. Expand housing and book the extra crew before the next flight.
5. Recover three lunar artefacts to unlock orbital flight research. Build a launch pad and keep 8 gas for lift-off. Returning an asteroid sample unlocks fusion research and earns four ship parts, one robot and 80 credits toward your first spacecraft.

Check **Colony** before sunset. A basic solar array produces 14 power during the day and 10 at night. Photovoltaics raises that to 21 and 15. The night forecast shows how much power you will have before batteries discharge. An extended blackout stops solar generation altogether.

In **Industry**, smelters gather two regolith every ten seconds and need four per batch. Foundries gather one silicon every 20 seconds and need two per batch. Feed these factories from extractors to keep them busy. Electrolysers leave a minute of drinking water for the crew.

In **Research programmes**, the first three ranks of each discipline need a working lab. Ranks 4–7 and 8–10 also require the facilities shown in that discipline. Each rank costs more science than the previous one. Completed advances keep working even if a facility is damaged.

## Work and travel

The timer on the map shows the current job and how long it has left. Select it or open **Colony → Activity** to check every crew, locate a site and review the last eight results of this session. Completion messages and sounds tell you when a job is ready. Close menus to resume work. Timers follow the simulation speed and pause while the game is hidden or unfocused.

- The first science lab takes six seconds. Watch the foundation, frame and hull go up before the crew tests the module. A site reserves its footprint and materials immediately. It starts providing power, services and connections once construction finishes.
- Up to three sites and three maintenance crews can work alongside research. The lab handles one project at a time. Research resumes automatically when power, life support and a working lab are restored. Industry and education advances shorten construction and research times.
- A radar sweep takes one second. The buggy brakes to drill for two seconds at an ordinary deposit. An excavator or a level 2 drill cuts this to one second. Hand samples and artefacts take longer. **Stop** or steer to interrupt collection. Tap the deposit to try again.
- The buggy follows a visible route home, then spends two seconds unloading and recharging. An empty battery switches the return trip to a slower reserve drive. Steer or choose **Stop** to regain control.
- Training, repairs, salvage, refits, freight, emergency responses, ship assembly and flights also take time. The game saves work in progress, so you can return later without paying twice.

## Placing buildings

Move the pointer across the terrain to preview the building. A green outline marks a clear site. A red outline means the site is blocked, with the reason shown beside **Place**. Click or tap to pin the preview. Drag the pinned outline or tap a new spot to move it. Drag elsewhere to pan.

- **Rotate** turns the building 90° clockwise. Use **R** or **E** to turn clockwise and **Q** to turn back. The arrow shows which way the building faces.
- **Snap** or **G** toggles alignment. Diamonds mark clear spots 6 m from working buildings and up to 12 m from tunnel shafts. Away from diamonds, buildings align to a 1 m grid where possible. Extractors snap to surveyed seams. Turn snapping off for precise placement.
- Check the dashed line and remaining grid power before confirming. Blue corridors, gold power cables and purple tunnels connect automatically. A matching diamond takes priority, followed by the nearest working building in range. Power is shared across the colony.
- **Place** or **Enter** starts construction. **Cancel** or **Escape** closes the preview for free. For a refund after starting construction or a technology discovery, choose **Cancel & refund** in **Activity**.

An ordinary building extends construction by 8 m. A tunnel shaft extends it by 14 m and protects a 6 m radius. Inspect a shaft, rail station or hub to send the vehicle underground.

## Exploring as an astronaut

Choose **Walk** at the base or **Get out** in a crewed vehicle. During a guided landing, build the first science lab to reveal these controls. **F** switches between walking and riding. Leave the uncrewed drone in the Garage and equip a crewed vehicle for a walk.

- Tap the ground to walk, drag to steer or use WASD and the arrow keys. **E** triggers the highlighted action. **Stop** cancels a route.
- Tap a building to walk up to its airlock and enter. You can also select **Walk inside** when inspecting it from the base. Walk around, use the console or select **Doors** to follow a corridor or tunnel. A first visit to each type earns 8 science and 10 credits. Go through the front airlock, choose **Outside** or press **Escape** to step out.
- **Scan** or **R** reveals nearby deposits. Tap a sample or use **Collect** within reach. Mineral samples collected by hand add 3 science and use the same cargo hold as the vehicle. The vehicle's mining and mobile lab bonuses apply when driving.
- **Crater** plots a walking route to the nearest unsurveyed core. **Expedition** lists nearby craters, distances and minerals. Survey a gold marker on foot to earn science and recover rare minerals, helium-3 or silicon. A flag marks each completed site. Try Echo crater just beyond the first ice deposit. There are 27 sites per colony.
- Tap the parked vehicle or choose **Find ride** to walk back and board. **Base** walks you back to your vehicle, boards it and drives you home. Walking uses no vehicle charge.

## Frontier

1. **Residents** shows skills, jobs, ambitions, friends and rivals. Train specialists and change assignments. Extra housing, meals, health care and recreation improve morale. Happy cities attract settlers up to a lunar population of 604.
2. **Expedition** charts a course to landmarks on a seeded 320 m square Moon. Scan the highlands for rare minerals, the eastern plains for silicon and the polar shelf for frozen lakes. Found a second town at least 24 m from the hub. Connect cargo drones or underground rail for recurring deliveries.
3. **Industry** lets you monitor and pause production. Electrolysis supplies oxygen and hydrogen, smelters make alloy, foundries fabricate chips, refineries convert helium-3 into fusion fuel and robotics plants make robots and ship parts. Place belts within 10 m for extra batches.
4. **Garage** equips the buggy, excavator, mobile lab, truck or survey drone. Improve range, cargo, handling, speed, radar and drilling. The drone surveys without collecting samples.
5. **The silent atlas** begins with three lunar artefacts. Follow the recording to an abandoned station and enter a lava tube to find the installation and the gateway. The gateway decision is permanent. Follow both branches of alien research.
6. **Safety** forecasts hazards and coordinates emergency response. Shelters, hospitals, batteries, repair stations and watch satellites mitigate different hazards. Repairs cost less with experienced engineers.
7. **Earth exchange** pays credits for six kinds of contract. Recruit specialists, buy equipment, expand to six cargo bays or stop regular supply flights to pursue independence.
8. **City** on the Build menu includes homes, education, entertainment, shops, health care and green spaces. Visit these modules on foot to use their services.
9. **Spaceflight** designs ships, loads propellant and selects destinations. Choose a captain under Residents. A landing needs 60 alloy, 5 oxygen and 3 ship parts. Establish a station in lunar orbit, settle an asteroid and then fly to Mars. The Settlement panel places modules automatically. Fleet routes consume fusion fuel to deliver credits and parts.
10. **Research programmes** offers ten disciplines with ten advances each. Build a space elevator, grand observatory or fusion dome. **Space race** tracks two simulated rival agencies, 15 achievements and 12 collectibles. A competitive season lasts ten simulation minutes. **New colony** offers Survival, Creative and Hardcore with a fresh seed. Confirming replacement overwrites the current colony. Creative provides unlimited materials and leaves competitive records unchanged.

## Specialising the colony

**Build** and **Research** share four branches. Each starts with one structure and has four more to unlock. The research cards show the fieldwork, earlier discoveries and science you need. Choose **Full controls** during a guided landing to see all the branches.

| Branch | Starting structure | Research unlocks |
| --- | --- | --- |
| Utilities | Ice condenser | Solar furnace, flywheel vault, heat well, stellarator |
| Living | Vertical farm | Crew lodge, reef pavilion, low-gravity arena, relic museum |
| Fabrication | Salvage mill | Crystal kiln, cold trap, orbital printer, plasma crucible |
| Deep space | Seismic array | Radio interferometer, meteor laser, particle collider, stellar beacon |

Watch the placement preview for a highlighted partner within 8 m. A solar furnace beside a solar array produces 10 extra power during daylight. A crystal kiln beside a chip foundry adds two chips every 10 seconds. Each new structure can earn its bonus once, even with several matching neighbours.

Inspect any building to pick one of two upgrade paths. For example, a lab can run an instrument suite for science or a patent office for credits. A working lab unlocks tier I for 16 alloy and 8 science. Add a working engineering bay to double the benefit at tier II for another 34 alloy, 30 science and 4 chips. Switching paths costs the tier I price and replaces the previous installation without a refund. Repairing a damaged building restores its upgrade.

## First Light

Build a science lab and a seismic array. Put them within 8 m for 3 extra science every 10 seconds. Choose **Walk**, open **Expedition** and survey a crater such as Echo on foot. In **Frontier → First Light**, spend 18 science to begin the first 20-second observation. The timer runs on the map and pauses if the colony loses power, life support or a required service.

Each of the six signals grants a permanent colony bonus. Later signals require a thriving population, advanced manufacturing and settlements in lunar orbit and on an asteroid. After contact, five rotating stellar surveys pay credits, science and robots.

## Integration and checks


Camera position, pause state and speed reset on load. Sound preferences use `lunaris:mix:v1`. The fallback guest key is `lunaris:guest-recovery:1`. Account bests for new settlers, relics and successful expeditions survive a reset.


Finished construction and upgrade installation use the existing build action and automatic score checkpoint. Completed discoveries use the research action. Starting, resuming and cancelling these jobs send no completion events. Starting an observation uses the mission action and completion uses the award event. Previewing, rotating and snapping send no additional events.

On foot, the player position, parked vehicle and first visits use the existing snapshot fields. Craters use discovery IDs 704–730. A save made inside a module resumes outside its airlock. Routes and room movement are temporary. Entering a room or switching transport uses the existing walk action. Successful surveys and sample collection use the discovery action and automatic score checkpoint. No route, room or crater details go to analytics.

Run `npm test` and `npm run check` here. With the demo arcade running, run `npm run test:browser` and `npm run test:cloud`. Set `ARCADE_TEST_URL` for a custom localhost port. Backend and platform support must be live before a scoped game release.

## Artwork and audio

The game includes the finished WebP artwork. To regenerate the models, use Python 3.11 with Blender's `bpy==4.3.0`, NumPy 1.x and `cwebp` on PATH. Run these commands from the game directory.

```sh
python -B scripts/models.py
python -B scripts/models.py --night
python -B scripts/models.py --turns
python -B scripts/models.py --night --turns
python -B scripts/surface.py
node scripts/terrain.mjs
```

Pass individual model names such as `hub`, `dome` or `stellarator` to a Python command to render a subset. The night pass renders illuminated structures. The `--turns` flag renders the three additional orientations of player-placeable structures. The 20 new structures have all four views in daylight and at night. The terrain script generates the lunar and Martian height fields, ice, crater and Earth textures. Lighting, wheel dust, impacts and flight effects run in the browser.

The surface script renders the eight-direction suit animation and six walkable cutaways. To regenerate them separately, use `python -B scripts/surface.py suit` and `python -B scripts/surface.py control living garden plant transit lab`.

**Earthrise** is the original Lunaris score. The four-minute piece opens with soft electric piano and strings. A plucked rhythm comes forward on foot and grows stronger in the buggy. Nightfall softens the strings and brings out the high harmonics. They linger during flights and off-world exploration. The accompaniment varies on each return to the main theme.

The browser synthesises the instruments, stereo reverb and echo locally with Web Audio. Music starts with the first interaction and keeps its tempo at all simulation speeds. Menus and pause lower the music. Switching away from the game or opening the shared arcade menu silences both music and effects. Use **Settings → Sound** for separate levels and mute.

The browser test measures the sound from both volume controls, checks gesture startup and verifies mute, saved levels, background silence and resume. Musical timing, arrangements and volume values stay out of analytics.

Space Grotesk and Orbitron are distributed with their SIL Open Font Licences in `dist/art/`.
