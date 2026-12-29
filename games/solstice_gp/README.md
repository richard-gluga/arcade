# Solstice GP

**Solstice GP** is a **Vibrant 80s-Retro 3D Drift Arcade Racing Game** built in Godot 4.8 (Vulkan Forward Mobile) and optimized for the **Anbernic RG477V** (`1280x960` 4:3 display, Hall-effect sticks, digital triggers, and 120 Hz responsiveness).

It features a **Live 3D Auto Dealership (`SOLSTICE AUTO PLAZA`) with 8 completely unique high-polygon 3D cars** spanning `0 CR` to `95,000 CR`, a **5-League Motorsport Career Event Hall (`20` Signature Events across `9` Special Race Formats)**, **12 visually distinct 3D environments**, a **Live 3D Neon Showroom & Tuning Shop** where earned **Career Credits (`CR`)** buy independent per-car upgrades that transform **both 120 Hz driving performance and custom-fitted 3D bodywork/stance/wheels/paint/underglow**, **5 playable modes** (`CAREER GT LEAGUE`, `ARCADE GP`, `TIME TRIAL + GHOST`, `DRIFT STYLE TRIAL`, and 4-race `GRAND PRIX CUP`), and dynamic per-biome synth-fusion/cyber-wave/eurobeat music.

---

## Visual brief for 1.5

On the grid, read the next bend, the pack and then the instruments. Keep the chase camera and clear central sight line from the Kyoto tunnel and Amalfi pack scenes. In the paddock, the first read is the focused action, followed by the event or car and the cost or entry rule. Use a solid amber selection with dark ink, a directional marker, near-white labels on opaque midnight panels and lighter blue-grey supporting text. Reserve italic Noto Sans Display for race headings and numbers. Keep paint colours in swatches and use a white circuit outline with an amber start marker. Use the existing bundled fonts and procedural 3D previews.

Centre the menus in 1280 × 960 with room for the orbiting circuit or showroom car. Wider screens expand the scenery. Keep menu text at native resolution on every tier, simplifying 3D detail first to target 60 FPS.

## 3D Auto Dealership (`SOLSTICE AUTO PLAZA`) & 8 Unique Cars

Implemented in `scripts/car_catalog.gd` (`CarCatalog`), `scripts/car_models_3d.gd` (`CarModels3D`), `scripts/pixel_art_3d.gd`, `scripts/car_physics.gd`, `scripts/car_upgrades_3d.gd`, `scripts/career_data.gd`, `scripts/world_view_3d.gd`, `scripts/game.gd`, and `scripts/hud.gd`:

- **Dedicated 3D Luxury Dealership Showroom:** Accessible from the **GT Career & World Tour Hub (`DEALERSHIP [Y]` card or `V / Tab`)**, **3D Tuning Shop (`[Y]`)**, **Pause Visor**, **Post-Race Results**, or `--dealership`. Every machine rotates `360°` on a **2-tier Champagne-Gold & Obsidian Showroom Pedestal** beneath a floating halo chandelier, paired with a live **5-Bar Comparative Scouting Dossier** comparing any Dealership machine against your active Garage car (`PI` delta, top speed, redline RPM, drivetrain, and engineering notes).
- **Zero Shared Body Shells & Independent Per-Car Garage Builds:** Every car (`0..7`) is sculpted from its own bespoke `27`-station 3D clearcoat hull (`5,940–7,308` smooth-shaded vertices), bespoke smoked-mirror greenhouse/canopy, bespoke headlamps & grille, bespoke rear wing, bespoke exhaust array, bespoke brake-lamp glow mesh, bespoke `512×512` motorsport livery style, bespoke engine harmonic synthesis pitch, and independent **per-car Tuning Shop builds** (`car_builds[car_id]`) with custom-anchored Stage `1–4` bodykits:

| # | Machine & Price | Base -> Max `PI` | Drivetrain & Powerplant | Bespoke 3D Silhouette & Visual Signature | `120 Hz` Driving Dynamics & Audio |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **01** | **`#86 HACHIROKU GT-APEX`**<br>**`STARTER (0 CR)`** | `PI 440 -> 820` | `FR` • `1.6L 16V TWIN-CAM` | Boxy 80s JDM fastback liftback, open flip-up rectangular pop-up headlights, two-tone panda beltline, ducktail lip, twin left exhausts & Sprinter grid lamps | `226 km/h` stock (`7,800 RPM`, `1.10×` twin-cam zing), featherweight **`1.16×` hairpin turn-in** & **`1.18×` fastest Drift-Nitro charge** |
| **02** | **`#14 STRATOS DELTA HF`**<br>**`6,500 CR`** | `PI 495 -> 875` | `AWD` • `2.0L TURBO RALLY` | Upright Group-B box-flared rally hatchback, quad round rally lamps + yellow fogs, louvered hood bulge, high roof-edge gurney wing & red rally mudflaps | `235 km/h` stock (`7,400 RPM`, `0.95×` turbo growl), **`1.11×` launch torque** & **`0.56` AWD off-track/kerb resilience** |
| **03** | **`#76 KAMATA SOLIS GT`**<br>**`12,500 CR`** | `PI 540 -> 920` | `MR` • `3.0L V6 TWIN-CAM` | Balanced mid-engine 80s *Ridge Racer* touring wedge, louvered fastback engine deck, twin side strakes & curved swept GT wing with quad-ring lamps | `245 km/h` stock (`8,200 RPM`, `1.00×` balanced V6 reference baseline), crisp trail-brake rotation & smooth mid-corner slides |
| **04** | **`#55 THUNDER V8 DAYTONA`**<br>**`19,000 CR`** | `PI 585 -> 965` | `FR` • `5.7L V8 SUPERCHARGED` | Mile-long-hood rear-cab American Trans-Am muscle bruiser, towering hood cowl + **chrome 3-barrel supercharger blower scoop**, chrome side pipes & 6 vertical tri-bar lamps | `256 km/h` stock (`6,500 RPM`, deep **`0.72×` V8 rumble**), monster **`1.18×` torque**, heavier `0.91×` turn-in & `0.93×` braking requiring early entry |
| **05** | **`#32 SKYLINE APEX GT-X`**<br>**`28,000 CR`** | `PI 635 -> 1015` | `AWD` • `2.6L I6 TWIN-TURBO` | Muscular 3-box JDM notchback GT-R coupe, exposed silver front intercooler mouth, pedestal trunk wing, oversized right cannon exhaust & 4 stove-burner round taillights | `261 km/h` stock (`8,300 RPM`, `1.04×` I6 scream), **`1.13×` twin-turbo pull**, **`1.10×` AWD corner-exit grip** & highway stability |
| **06** | **`#84 SYNTH RAGGIO V12`**<br>**`42,000 CR`** | `PI 690 -> 1070` | `MR` • `4.9L FLAT-12 DOHC` | Ultra-wide (`2.18 m`) razor-low Miami exotic, flying-buttress C-pillars framing 12 chrome velocity stacks, 5-blade Testarossa side strakes, Countach delta wing & louvered neon visor | `269 km/h` stock (`8,600 RPM`, **`1.18×` Flat-12 wail**), **`1.14×` wide-track cornering grip** & low `0.94×` aero drag |
| **07** | **`#40 ROSSO CORSA F88`**<br>**`62,000 CR`** | `PI 750 -> 1130` | `MR` • `2.9L TWIN-TURBO V8` | Plunging NACA-duct carbon-kevlar homologation supercar, integrated fender-pillar rectangular hoop wing, Lexan V8 showcase window, **center triple exhausts** & twin round Corsa lamps | `276 km/h` stock (`8,800 RPM`, `1.15×` twin-turbo V8 shriek), explosive **`1.22×` boost torque** & **`1.18×` race brakes/turn-in** |
| **08** | **`#01 SOLSTICE 787XLM`**<br>**`95,000 CR`** | `PI 825 -> 1205` | `MR` • `2.6L 4-ROTOR GROUP-C` | Le Mans Group-C closed-cockpit hyper-prototype, narrow fighter-jet bubble canopy between raised catamaran pontoon fenders, roof snorkel + dorsal fin, endplate Le Mans wing & FIA rain strobe | **`286 km/h` stock (`321+ km/h` Stage-4)**, **`9,400 RPM` `1.34×` 4-rotor shriek**, **`1.26×` ground-effect grip** & `-4.60 s/lap` faster stock than `#86` |

---

## Gran Turismo Career Event Hall & 3D Tuning Shop

Implemented in `scripts/career_data.gd` (`CareerData`), `scripts/car_upgrades_3d.gd` (`CarUpgrades3D`), `scripts/car_physics.gd`, `scripts/race_sim.gd`, `scripts/world_view_3d.gd`, `scripts/game.gd`, and `scripts/hud.gd`:

### 1. 5 Gran Turismo Event Leagues & 20 Career Events (`Mode.CAREER`)
Players begin Career Mode with a **`3,500 CR`** signing bonus in the **Sunday League** and earn **Gold / Silver / Bronze Trophies** plus **Career Credits (`CR`)** across **5 escalating Event Halls** (including **Entry Regulations** with 1-button **Auto-Fit / Power-Restrictor** when switching One-Make machines or detuning below Street `MAX PI` caps):

| League (Unlock Gate) | Signature Career Events (`4` per League = `20` Total) | Special Formats & Entry Regulations |
| :--- | :--- | :--- |
| **1. Sunday League**<br>*(Open at Start)* | **01. Sunday Cup: Harbor Breeze** (`Route 86`, 2 Laps)<br>**02. Sunday Cup: Lagoon Sprint** (`Atoll 04`, 2 Laps)<br>**03. Hachiroku 86 One-Make** (`Canyon 66`, 3 Laps)<br>**04. B-License Super-Lap: Amalfi** (`Amalfi 33`, 2 Laps) | Breezy 2-lap Open Sunday Cups (`4,200–4,500 CR`), 6-car identical `#86 Hachiroku GT-Apex` **One-Make Spec Trophy**, and Street-capped (`MAX PI 580`) **Gold/Silver/Bronze Super-Lap License Test** (`<= 0:33.80` Gold) |
| **2. Clubman & Street**<br>*(2+ Career Medals)* | **05. Street 620 Regulation Cup** (`Valley 24`, 3 Laps)<br>**06. Mission: Route 86 Overtake** (`Route 86`, 2 Laps)<br>**07. Kyoto Touge Drift GP** (`Touge 77`, 2 Laps)<br>**08. Sunset Clubman Series** (`3-Race Cup`, 2 Laps/Race) | Street PI-cap cup (`MAX PI 620`), **Rolling-Start @ 145 km/h Overtake Driving Mission** (pass 5 cars staggered up to `148 m` ahead), **Touge Drift GP** (`>= 3,400 PTS` Gold), and a **3-Race Points Championship** (`+9,000 CR` Series Cup Purse) |
| **3. Special Events**<br>*(5+ Career Medals)* | **09. 1v1: Wangan Midnight King** (`Wangan C1`, 3 Laps)<br>**10. Caldera Knockout Sprint** (`Magma 06`, 3 Laps)<br>**11. Festival Italia: Raggio Cup** (`Amalfi 33`, 3 Laps)<br>**12. A-License Super-Lap: Glacier** (`Aurora 09`, 2 Laps) | **1v1 Boss Showdown** vs `#32 Skyline GT-X "MIDNIGHT KING"` (`MIN PI 590`, live split-gap HUD), **Knockout Eliminator** (last place eliminated every `17.5 s`), Dealership-gated 6-car `#84 Synth Raggio V12` **One-Make**, and Polar **A-License Super-Lap** (`<= 0:35.40` Gold) |
| **4. Pro GT & Turbo**<br>*(9+ Career Medals)* | **13. Twin-Turbo Sports Cup** (`Alpine 11`, 3 Laps)<br>**14. GT Widebody Aero Trophy** (`Spaceport`, 3 Laps)<br>**15. Mission: Dam Supersonic Pass** (`Valley 24`, 2 Laps)<br>**16. 1v1: Kyoto Touge Emperor** (`Touge 77`, 3 Laps) | Hardware-gated engineering cups (**`REQ: ENGINE STAGE 2+`** Twin-Turbo, **`REQ: AERO STAGE 2+`** Widebody/Canards, **`REQ: CHASSIS STAGE 2+`** Coilovers/Slicks), **`165 km/h` Rolling Overtake Mission** (`MIN PI 680`), and 1v1 Touge Duel vs `#40 Rosso Corsa F88 "TOUGE EMPEROR"` |
| **5. Extreme & Works**<br>*(13+ Career Medals)* | **17. Hyper-Nitro Eliminator** (`Aurora 09`, 3 Laps)<br>**18. S-License Super-Lap: Helios** (`Helios 12`, 2 Laps)<br>**19. Helios 5-Lap Endurance** (`Helios 12`, 5 Laps)<br>**20. Solstice GT World Series** (`3-Race Works Cup`) | **`REQ: NITRO STAGE 3+`** `16.0 s` Hyper-Eliminator, Works **S-License Super-Lap** (`MIN PI 800`, `<= 0:37.00` Gold), **5-Lap Grand Endurance Marathon** (`26,000 CR` + `12,000 CR` bonus), and the **3-Race Works World Championship** (`MIN PI 840`, `+30,000 CR` Grand Cup Purse) |

- **Prize Purse Breakdown:** Every event awards its placement/medal purse (`4,200 CR` in Sunday Cup up to `26,000 CR` in 5-Lap Endurance), **First-Time Medal Bonus** (`+2,000` to `+15,000 CR`), **Championship Series Trophy Bonus** (`+9,000` / `+30,000 CR`), **Drift Style Bonus** (`up to +3,600 CR`), and **Track Record Lap Bonus** (`+1,000 CR`). Free-play modes (`ARCADE GP`, `GRAND PRIX CUP`, `TIME TRIAL`, `DRIFT TRIAL`) stay 100% unlocked across all 12 tracks and earn `45%` pocket purses.

### 2. 3D Showroom Turntable & Upgrade Trees (Performance + Visuals)
Accessible from the **World Tour Hub (`TUNING SHOP` card)**, **Post-Race Results**, **Pause Visor**, or `--garage` (with context-aware exit labels returning cleanly to Hub, Results, or Paused Race, plus 2-press purchase confirmation on cars and Stage `3–4` parts). Your machine rotates live on an illuminated **3D Brushed-Titanium & Neon-Ring Showroom Turntable** framed on the unobstructed left side of the viewport, previewing each highlighted part in 3D alongside green **Dyno Stat Delta Bars** and firing a pitched afterburner rev burst on installation:

| Upgrade System | Stages & Costs (`Lv 1 -> Lv 4`) | `120 Hz` Performance Impact (`CarPhysics`) | Visible 3D Transformation (`CarUpgrades3D` + `WorldView3D`) |
| :--- | :--- | :--- | :--- |
| **Engine & Twin-Turbo** | `2,800` / `6,200` / `11,500` / `18,500 CR` | **`+35.3 km/h` natural redline** (scaled 6-speed gearbox hitting `99%` of each car's advertised redline RPM with shift hysteresis), **`+30%` engine torque**, & `+740 RPM` scream | **Lv1:** Flush carbon hood louvers (`FR`/`AWD`) or gold mid-engine plenum under smoked translucent glass • **Lv2:** Smoothly tapered roof ram-air snorkel & titanium tips (wastegate trumpets on `#01 787XLM`) • **Lv3:** Flush front FMIC core & blue couplers • **Lv4:** Swept downward-tapering LMP dorsal shark-fin + HDR laser spine |
| **Aero & Widebody Kit** | `2,500` / `5,800` / `10,800` / `17,500 CR` | **`+26%` high-speed cornering G cap**, **`+16%` drift bite**, **`-14%` straight-line drag**, **`+9.4 km/h` stronger slipstream tow** | **Lv1:** Contoured carbon chin splitter + chrome strut rods & side-skirt blades • **Lv2:** Twin front dive-plane canards & rear corner wake vanes • **Lv3:** 14-segment smooth-lofted widebody overfender flares (tucked seamlessly into body hull) & pipe-safe Venturi diffuser • **Lv4:** Towering Swan-Neck Group-C GT bi-wing (**cleanly replacing factory rear wing**) |
| **Chassis, Rims & Brakes** | `2,400` / `5,500` / `10,200` / `16,500 CR` | **`+34%` sharper turn-in rate**, **`+26%` carbon-ceramic braking deceleration**, **`-44%` off-track scrub**, **`-40%` body roll**, higher kerb grip | Progressive **`-16 mm` to `-44 mm` coilover ride-height drop**, **`+5.2 cm` widened wheel track + `2.9°` negative racing camber**, and **4 bespoke 3D forged wheel meshes**: Gold 10-spoke BBS mesh (`Lv1`), White 80s Group-C Aero Turbofans (`Lv2`), Gunmetal 6-split-spoke GT3 + orange carbon rotors (`Lv3`), Cyan-lip & Gold center-lock Works wheels (`Lv4`) |
| **Nitro & Neon Underglow** | `2,200` / `5,200` / `9,800` / `16,000 CR` | **`+44%` faster 3-stage Drift-Nitro charge**, **`+18 km/h` extra boost ceiling** (**`350+ km/h` uncapped hyper-surge**), **`+0.52 s` longer burn** (`2.34 s`) | **Lv1:** Electric cyan asphalt neon underglow decal & side-skirt LED tubes • **Lv2:** Twin anodized N2O pressure bottles seated inside the rear cabin below smoked glass + magenta glow • **Lv3:** `1.4×` longer plasma-violet afterburner cones & per-car taillight ribbons • **Lv4:** Twin gold booster nozzles (**6-pipe exhaust array**, outboard on `#40 F88`) + prismatic cyan/gold hyper-plumes |
| **Paint & Underglow Shop** | `5` Custom Metallic Clearcoats (`2,000–4,500 CR`) + `5` Underglow Colors (`1,200 CR`) | Personalizes any of the 8 Dealership machines (`#86..#01`) while preserving bespoke motorsport livery styles & door roundels | Custom `512×512` high-metallic liquid-clearcoat paints (*Midnight Wangan Purple*, *OutRun Corsa Scarlet*, *Cyber Liquid Chrome*, *Miami Vice Turquoise*, *Solstice 24K Obsidian*) & independent neon underglow colors (*Cyan*, *Flamingo Magenta*, *Solar Gold*, *Emerald Matrix*, *Plasma Violet*) |

---

## Console-Grade Physics, AI, Audio & Visual Architecture

- **120 Hz Physics, Gearbox & Barrier Dynamics (`CarPhysics`):** 6-speed mechanical pull ratios scaled per car so 6th gear naturally reaches `95–99%` of each engine's advertised redline (`6,500–10,140 RPM`) with upshift/downshift hysteresis (`0` boundary shift spam), oriented-bumper guardrail collision with frame-rate-independent `dt` rail-scrape friction (a `250 ms` `1.7°` wall brush at `234 km/h` retains `207.8 km/h` instead of sticky speed collapse), and tactile off-track gravel suspension chatter.
- **Multi-Car VFX, Botanical Flora & Sealed Curved Tunnels (`WorldView3D`, `PixelArt3D`, `BiomeLandmarks3D`):** Connected aerodynamic side-mirror stalks and smoked translucent cockpit domes across all 8 cars; sealed outer tunnel vaults (`tw = hw + aw + 0.34`) with flush 14-segment structural arch ribs, recessed ceiling luminaires, and wall-embedded neon speed-rails (zero sky-leak seams); textured multi-tier botanical cypresses, redwoods, conifers, and cacti; and multi-car per-taillight trails, per-axle tire skidmarks, drift smoke, sparks, and biome-tinted off-track dust/sand/snow puffs for both the player and nearby AI rivals.
- **Track-Adaptive AI, Rolling Super-Laps & Race Classification (`RaceSim`, `RaceHud`):** Track-adaptive corner curvature thresholds so AI rivals initiate counter-steered power-slides across all 12 circuits; upgrade-matched Free-Play AI builds + selectable **`AI DIFFICULTY` (`NOVICE` / `ARCADE` / `PRO`)** in the Race Visor; rolling flying-start launches (`165–238 km/h`) in Time Trial & B/A/S License Super-Laps with mid-lap ghost suspend persistence; Eliminator off-track apron pull-offs & retirement fade; full **Post-Race Classification & Split-Gap Standings**; and bit-for-bit mid-race Pause -> Career Hall -> Cancel state restoration.
- **PolyBLEP Bandlimited Engine & Stereo Rival Doppler Audio (`RaceAudio`):** `22.05 kHz` stereo synthesizer featuring a 2-point PolyBLEP bandlimited multi-harmonic engine oscillator with 1-pole resonant lowpass and per-sample pitch/gain smoothing, stereo-panned rival engine notes with acoustic Doppler pitch shift and close-overtake air whoosh, off-track gravel rumble, and phase-continuous menu/countdown chimes.

---

## 12-Circuit World Tour & 3 Grand Prix Cups

Every circuit in `scripts/track_catalog.gd` and `scripts/biome_landmarks_3d.gd` is a unique closed-loop 3D Catmull-Rom ribbon (`1.49–1.95 km`, `16.1–33.7 m` vertical relief, banked corners, tunnel/gallery sections, neon `150M / 100M / 50M` braking boards, and zero self-intersections):

### Cup 1 — Sunset Cup / Career Class B (Tracks `01–04`)
| # | Circuit & Route | Biome | Length / Relief | Signature 3D Landmarks, Shaders & Flora |
| :--- | :--- | :--- | :--- | :--- |
| **01** | **Solis Harbor Route 86** (`ROUTE 86`) | `riviera` | `1.68 km` / `21.4 m` | Sliced 80s sunset & turquoise Fresnel bay, Crimson Harbor Suspension Bridge, Striped Lighthouse + rotating searchlight, Art-Deco resort hotels, sailboats, Canary Date Palms & Umbrella Pines |
| **02** | **Neo-Bay Expressway** (`WANGAN C1`) | `cyber` | `1.73 km` / `18.4 m` | Midnight Cyber-Tokyo Wangan viaduct, twin-ring neon moon & 360° megacity, 14 plumb 3D skyscrapers + searchlight, Cable-Stayed Rainbow Harbor Bridge, wet-gloss (`0.30` roughness) asphalt |
| **03** | **Redrock Canyon 66** (`CANYON 66`) | `desert` | `1.76 km` / `27.2 m` | Mojave sunset & wind-rippled desert sand/mirage shader, Natural Red-Sandstone Arch over road, 3 Butcher-Knife Mesas, Route-66 Diner & Water Tower, 3 Wind Turbines (live rotating rotor), Saguaro Cacti |
| **04** | **Emerald Atoll Lagoon** (`ATOLL 04`) | `tropical` | `1.49 km` / `16.1 m` | Midday azure coral causeway & aqua lagoon, 5 overwater thatch bungalows on pilings, twin volcanic jungle sea-stacks + waterfall, 6 twin-hull catamarans, Coconut Palms & Tiki Torches |

### Cup 2 — Aurora Cup / Career Class A (Tracks `05–08`)
| # | Circuit & Route | Biome | Length / Relief | Signature 3D Landmarks, Shaders & Flora |
| :--- | :--- | :--- | :--- | :--- |
| **05** | **Valkyrie Alpine Pass** (`ALPINE 11`) | `alpine` | `1.70 km` / `33.7 m` | Alpenglow Aurora Borealis & snow-capped peaks, snowbank aprons, Swiss chalets, 4-tower aerial ski-gondola cableway, Silver Glacier Summit Observatory + searchlight, snow-dusted conifers |
| **06** | **Kyoto Autumn Touge** (`TOUGE 77`) | `kyoto` | `1.65 km` / `25.1 m` | 3 Giant Vermilion Shinto Torii Gate gantries, 5-Tier Vermilion & Gold Pagoda, Kyoto tea houses, arched Moon-Bridge, Crimson & Gold Momiji Maples, Stone Toro Lanterns |
| **07** | **Caldera Magma Core** (`MAGMA 06`) | `volcanic` | `1.76 km` / `26.6 m` | Ember ash sky & bubbling HDR molten magma crust shader, smoking conical volcano + 4 flank lava rivers, twin hyperbolic cooling towers, overhead steam pipelines, magma-veined obsidian spires |
| **08** | **Redwood Mist Valley** (`VALLEY 24`) | `redwood` | `1.74 km` / `22.5 m` | 190 m Concrete Hydroelectric Arch Dam + spillways along the high back straight, wooden Fire-Lookout Watchtower & Ranger Lodge, Steel Gorge Arch Bridge, 19 m Giant California Redwoods |

### Cup 3 — Solstice Cup / Career Class S (Tracks `09–12`)
| # | Circuit & Route | Biome | Length / Relief | Signature 3D Landmarks, Shaders & Flora |
| :--- | :--- | :--- | :--- | :--- |
| **09** | **Borealis Glacier Ring** (`AURORA 09`) | `arctic` | `1.85 km` / `18.6 m` | Polar Aurora Borealis sky, frozen mirror pack-ice & glowing cyan leads shader, geodesic polar domes, 3 giant parabolic radar dishes + searchlight, 74 m red polar icebreaker, blue iceberg spires |
| **10** | **Amalfi Cliffside GP** (`AMALFI 33`) | `amalfi` | `1.57 km` / `28.1 m` | Sunny Mediterranean coast plunging `28.1 m` from cliff viaduct to marina hairpin, classical marble portals, 3-tier pastel villas & Campanile bell-tower, Double-Tiered Roman Aqueduct, Italian Cypresses |
| **11** | **Orbital Launchplex 09** (`SPACEPORT`) | `spaceport` | `1.95 km` / `21.3 m` | Deep-space twilight runway & `+10°` centrifuge bowl, 78 m Heavy Orbital Rocket + boosters, flame trench & Red Umbilical Launch Tower + searchlight, hangars, spherical LH2 tanks, solar-wing pylons |
| **12** | **Helios Eclipse Citadel** (`HELIOS 12`) | `eclipse` | `1.89 km` / `31.2 m` | Total Solar Eclipse diamond-ring corona & billowing golden-violet cloud-sea below marble sky-viaducts, Pantheon colonnades, stepped Acropolis + 58 m rotating Golden Armillary Sundial, Marble & Gold Obelisks |

---

## Controls (RG477V Gamepad & Desktop Keyboard)

| Action | RG477V Handheld | Keyboard |
| :--- | :--- | :--- |
| **Steer Left / Right** | **D-Pad** or **Left Hall Stick** (`0.15` driving / `0.46` dominant-axis menu filter) + optional **Gyro** | `Left / Right` or `A / D` |
| **Accelerate (Throttle)** | **R2** or **South (`B` / Xbox `A`)** | `Up`, `W`, `Space`, or `Z` |
| **Brake / Reverse** | **L2** or **East (`A` / Xbox `B`)** *(instant throttle forward recovery + Reverse HUD warning)* | `Down`, `S`, or `X` *(in race)* |
| **Drift / Open Tuning Shop (in Hub)** | **L1**, **R1** *(in race)*, or **West (`Y` / Xbox `X`)** *(in menus)* | `Shift`, `C`, or `X` *(in menus)* |
| **Toggle Cam / Open Car Dealership** | **North (`X` / Xbox `Y`)** or **Select** *(per-car unobstructed Hood Cam)* | `V`, `Tab`, or `Y` *(in menus)* |
| **Menu Confirm / Cancel (Adaptive Badges)** | **South / East** *(toggle `RG477V (B/A/Y/X)` vs `XBOX (A/B/X/Y)` in Race Visor)* | `Enter / Space / Z` and `Esc / Backspace / B` |
| **Switch League / Cup / Rotate 3D Car** | **L1 / R1** | `Q / E` |
| **Pause / Race Visor** | **Start** or **Android Back** | `Escape` or `P` |

---

## Running, Testing & Building for RG477V

```bash
# Launch interactively into Career & World Tour Hub (fast local debug-playtest mode on desktop)
./games/solstice_gp/run.sh

# Jump directly into the 3D Car Dealership Showroom or 3D Tuning Shop
./games/solstice_gp/run.sh -- --dealership
./games/solstice_gp/run.sh -- --garage

# Jump directly into any Gran Turismo Career Event, circuit, mode, or Dealership car (0..7 or slug)
./games/solstice_gp/run.sh -- --event=wangan_midnight_duel
./games/solstice_gp/run.sh -- --car=solstice_787xlm --track=neo_bay --mode=0
./games/solstice_gp/run.sh -- --car=thunder_daytona --track=redrock --mode=0
./games/solstice_gp/run.sh --full -- --quality=ultra --track=11

# Run deterministic 12-track, 8-car Dealership, 20-event GT Career, Console QA & Overhaul verification suite (507 checks)
./games/solstice_gp/run.sh --headless --script tests/play.gd

# Capture 4:3 (1280x960) and 16:9 (1920x1080) visual review screenshots (Overhaul, 3D Dealership, all 8 cars, GT Career & all 12 tracks)
CAPTURE_DIR=/tmp/solstice_ov REVIEW_MODE=overhaul "${GODOT_BIN:-godot}" --path games/solstice_gp --windowed --resolution 1280x960 --script tests/review.gd
CAPTURE_DIR=/tmp/solstice_dealer REVIEW_MODE=dealership "${GODOT_BIN:-godot}" --path games/solstice_gp --windowed --resolution 1280x960 --script tests/review.gd
CAPTURE_DIR=/tmp/solstice_4x3 REVIEW_MODE=all "${GODOT_BIN:-godot}" --path games/solstice_gp --windowed --resolution 1280x960 --script tests/review.gd

# Build signed arm64-v8a debug APK for Anbernic RG477V
./build/build_apk.sh solstice_gp
```

---

## 1.5.0 handling and verification

The starter now takes up drive over 0.2 s on digital throttle. Upper gears pull progressively less as drag increases. Cornering uses some of the available traction, and steering responds to the suspension settling under braking. A glancing scrape preserves momentum, while a steep impact takes more speed and kicks the nose away. Rear impacts transfer speed between cars and scale the feedback with closing speed. Early Sunday Cup opponents turn in sooner and give up less pace when ahead. Novice gives more room to learn, and Pro rivals set up their slides earlier.

Godot 4.8 desktop checks for 1.5.0 covered the following.

- The stock #86 on a fixed straight sample reached 100 km/h in 3.95 s and 95% of its natural top speed in 12.04 s, up from 1.83 s and 7.01 s in 1.4.0. The same test driver on both builds won Harbor Breeze by 40 m in 1.5.0 and 285 m in 1.4.0 at default difficulty. Human finishing positions will vary.
- All 507 headless checks passed. The 36-lap, six-car benchmark averaged 185.1 µs per simulation tick in one run. It excludes rendering.
- Desktop Vulkan Mobile on Mesa llvmpipe, 1280 × 960 and 1920 × 1080. Reviewed Career Hall, a locked league, World Tour, dealership, tuning, paint, pause and results at Ultra. The Route 86 pack and chase views retained their HUD at Ultra (100%), Arcade High (82%), Turbo Saver (68%), PC playtest (45%) and Auto (100% at these fixed checkpoints). The showroom camera now leaves room for the full nose and rear wing. Reproduce with `REVIEW_MODE=menus` and the capture command above.
- The 60 FPS target, input feel and sustained frame pacing still need a physical RG477V run.

## Earlier verification and performance report

Following `dev_notes/RG477V_PERFORMANCE.md`, desktop previews and headless simulations are reported separately from physical RG477V handheld measurements:

| Environment | Renderer & Resolution Checked | Views & Quality Tiers Actually Checked | Measured Findings |
| :--- | :--- | :--- | :--- |
| **Desktop Headless Simulation** | Godot 4.8.stable (`Linux x86_64`, headless `SceneTree`) | `tests/play.gd` (**`499/499` checks passed, `0` failures, `0` C++/GDScript stderr errors**: all 8 bespoke Dealership 3D car geometries & removable factory rear wings (`6,120–7,308` verts, zero cloned hulls), custom-fitted Stage-4 3D bodykits & dynamic per-car Tuning Shop `KM/H` specs across all 8 cars, 6th-gear `>=95%` advertised redline RPM reach across all 8 engines + shift-hysteresis anti-spam (`<=1` upshift/s on boundary ripple), `250 ms` `1.7°` wall-brush momentum retention (`234 -> 207.8 km/h` vs old `52.0 km/h`), Works `#01 787XLM` `350+ km/h` uncapped Nitro+Draft headroom, rolling flying-start Time Trial/Super-Lap + mid-lap 20 Hz ghost suspend/restore, track-adaptive AI drifting on low-curvature circuits (`Alpine 11`), Eliminator off-track apron pull-off & retirement fade, upgrade-matched Free-Play AI + `Novice/Arcade/Pro` difficulty scaling, Post-Race 6-car Classification & Split-Gap table, Pause -> Career Hall -> Cancel bit-for-bit active race restoration, 2-press purchase/abort confirmation & `START` buy immunity, 100% consistent RG477V Nintendo `[B]/[A]/[Y]/[X]` regulation/shop prompts, stereo rival Doppler audio telemetry, all 12 circuits podium/wins, all 20 GT Career Events, and atomic v5 save/restore) | **`~114.0 µs` (`0.114 ms`) per 120 Hz tick** across all 12 circuits for 6 cars + per-car physics profiles + AI slipstream-overtaking/drifting + oriented barrier physics + collisions + ghost recording (~1.37% of an 8.33 ms 120 Hz tick). |
| **Desktop Visual Review & Playtest** | Godot 4.8.stable on `Mesa llvmpipe` Vulkan Forward Mobile (`1280x960` `4:3` & `1920x1080` `16:9`) + `virgl (AMD Radeon 780M)` OpenGL 4.3 (`run.sh` default `--quality=debug`) | **Overhaul & Full Multi-Resolution Visual QA (`1280x960` `4:3` & `1920x1080` `16:9` across `ULTRA HD`, `TURBO SAVER (68%)`, and `PC SW PLAYTEST`):** `#40 Rosso Corsa F88` & `#01 Solstice 787XLM` Stage-4 Works in 3D Tuning Shop (`ov_01_garage_f88_works_rear`, `ov_02_garage_787xlm_works_front` — verifying single replaced Bi-Wing, smooth 14-segment widebody flares, downward-tapered dorsal fin, zero duplicate Group-C parts, connected mirror stalks, smoked glass showing seated N2O bottles, outboard booster flames, and context-aware exit button), Amalfi Career Hall with botanical multi-tier Italian Cypresses, untruncated `ONE-MAKE: #84 RAGGIO V12`, and RG477V `[B]/[X]/[Y]` badges (`ov_03_career_hall_amalfi_rg477v`), playable HUD-visible curved tunnel scenes on `Kyoto Autumn Touge` across `ULTRA HD` (`1280x960`), `TURBO SAVER` (`870x653`), `PC SW PLAYTEST` (`576x432`), and `1920x1080` `16:9` (`ov_04..06`, `wide_16x9_ov_tunnel_race` — verifying watertight arch ribs, wall neon speed-rails, and zero sky cracks), 13-row Race Visor with `AI DIFFICULTY` (`ov_07_pause_visor_13rows`), multi-car Stage-4 pack VFX on `Amalfi` (`ov_08_race_amalfi_pack_vfx`), and 6-car Post-Race Classification & Split-Gap overlays at `1280x960` and `1920x1080` (`ov_09`, `wide_16x9_ov_results_classification`), plus all 8 Dealership cars and all 12 circuits | **Sustained `59.5–60.0 FPS` (`16.66–16.81 ms/frame`, locked to 60 Hz playtest pacer)** in default `./games/solstice_gp/run.sh` debug mode (`virgl` OpenGL + `--quality=debug`). Each 3D car renders in static shared/cached materials (body clearcoat, smoked glass, trim/lamps + removable factory wing / optional 2-surface upgrade kit) with zero extra per-car `OmniLight3D`s and deferred `ImmediateMesh` emission (zero empty-surface warnings). *(Desktop timings verify playtest smoothness, not Mali-G615 GPU limits.)* |
| **Anbernic RG477V Hardware** | Dimensity 8300 / Mali-G615 MC6 (`1280x960` @ 60/120 Hz, `arm64-v8a` Vulkan Mobile APK) | **Pending physical device `adb` run** (`adb shell dumpsys gfxinfo com.richard.arcade.solstice_gp framestats` + in-game Race Visor `FrameBudget` strip across Class S 6-car Works races & 3D Garage Showroom) | **Pending physical handheld measurement** — signed APK built and verified at `build/dist/solstice_gp-rg477v-debug.apk`. |
