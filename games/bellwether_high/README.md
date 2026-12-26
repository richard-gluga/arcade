# Bellwether High

School-life sim · Everyday adventures — Four seasons · Keyboard & touch.

Bellwether High — zero-install open-source browser game on Open Slop Arcade.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.bellwether_high.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/bellwether_high/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/bellwether_high
```

---

# Bellwether High

An original, cozy top-down school-life simulation set on a leafy city campus. Find your people, make a little home, grow a very opinionated radish, and investigate why the school goose has a bigger budget than the student council.

## Play locally


WASD or arrow keys move, Shift runs, and E/Space interacts. Click an open space to walk there, or choose a map destination for a route around obstacles. Moving cancels the route. Phones have a movement stick and interaction button. J opens the planner, B the backpack, F friendships, M the map, C the calendar, V weather and surprises, L the four-year life journal, K the Curiosities notebook, O Unexpected affairs, and Escape pauses or closes a menu.

## Getting started and action feedback

A fresh story offers an eight-step guided first day: move, meet someone, look after needs, learn, inspect a project, tend the garden, read the calendar and sleep. The guide follows actual play and offers routes to people, study tables, garden and bed. Players may keep a snack for later, pause, skip a step or replay without resetting their story or earning extra rewards. Existing players can use **Learn the basics** on the campus, **How to play → Guided introduction**, or the planner. The guide cursor persists in the existing account-bound `life.tutorial` field; the existing tutorial field and immutable SDK remain unchanged. Active cursors are 1–8, completion is 9, paused cursors are 11–18 and declining is 20; legacy 0 stays free exploration until requested.

Every menu action has a persistent receipt inside the dialog showing the reply, actual resource changes and elapsed game time. It remains visible while scrolling the menu and announces updates to assistive technology. Failed actions explain the next step, and repeated free conversation explicitly has no additional reward. Social options show costs, daily limits and unmet conditions, with numeric friendship and progress between hearts. Refreshing an action preserves keyboard focus; unavailable actions carry visible explanations. Snack previews show restoration after the 100-point cap. The first project and longer school-year goals are explained in the guide and planner.

Analytics assessment: the guide accompanies the real career, so ordinary gameplay retains the existing `school_progress` categories, automatic scores and foreground play-time gating. Reading, navigating, pausing, skipping and replaying the guide introduce no events, starts, scores or rewards. Repeated chats with unchanged state do not produce progress events. Action receipts are transient presentation data and are never saved or transmitted. Tutorial text, choices, character names and story data are never telemetry. All reading menus pause world time and audio; existing saved analytics opt-outs remain respected.


## A little life

- A walkable campus and Old Town with twelve furnished interiors: school hall, library, science wing, arts clubhouse, gym, apartment, café, shop, arcade, conservatory, observatory and clothing shop. Outside are a fountain courtyard, garden, rooftop hangout, park, canal, bus stop and a self-appointed goose principal.
- Four 28-day seasons, weekday lessons, weekends, rain, snow, drifting petals, sunsets, night lighting and a persistent calendar. Characters follow morning, school, afternoon and evening schedules. Nothing progresses while the game is closed.
- Three weekday lessons with rotating questions and partial credit for trying. Knowledge, creativity and fitness develop through lessons, homework, research, science projects, art, rehearsal and training.
- Eight classmates with distinct writing, favourite gifts, daily conversations, after-school hangouts, personal stories at three hearts and optional dance invitations at six. Friendship is retained as part of the coherent life snapshot.
- Pocket money, daily café shifts, chores, food, cooking, energy, hunger and mood. Room upgrades improve morning learning, rest and mood. A home wardrobe and two clothing shops offer outfits and accessories.
- Six growing plots: plant, water over three nights, harvest, cook, gift or sell. Rain waters crops. Fishing, basketball and arcade timing challenges have real time/resource costs and rewards.
- Ten persistent projects, daily delivery requests, science fairs, midterms, a night market, a dance and end-of-term reports. Projects unlock rewards and the rooftop. A bad day never ends the story; midnight brings a tired, late morning.
- Original smooth 2D illustrations, detailed character portraits, vector interface art, a procedural piano/plucked accompaniment, night variations and distinct effects. Mute and independent music/effects volumes persist on the device.

## Illustrated world

The renderer uses smooth curves and unrounded camera movement, with high-density cached scenery, foliage and portraits. Eight classmates have individual hairstyles, faces, outfits and accessories, with directional walking and backpacks. Buildings have shaded roofs, brickwork, glazed windows, awnings and flower boxes. Trees, planted beds, canal water, street furniture, cars and the goose share the same illustrated style. Twelve interiors have distinct materials, wall art, furniture and floor details. Campus improvements and all four practical activities use the same palette and drawing system.

Sunset colour, warm window and lamp glow, rain, snow, petals and moving water remain tied to the existing world. High-density map and activity canvases scale to phones. Rendering coordinates stay independent of backing pixels, preserving collision, navigation, interaction and all saved progress. This presentation change introduces no new analytics events or save fields; existing lifecycle and progress tracking remain in use.

## Solid scenery and city traffic

Cars, benches, planters, lamps, bicycle racks, growing beds, pavement tables, the campus wall and other fixtures now have solid ground footprints. Player and classmate movement checks the space travelled, so running or a slow frame cannot skip through an object. Click-to-walk and quest routes use the same boundaries, approach the edge of clicked furniture, and find another path when a moving car blocks a route. Furnishings beside the old stairs, campus cat and café trolley have been spaced to retain access; the garden and noticeboard have clear front approaches.

The street continues across the expanded map, with lamps beside the lanes and cars entering or leaving beyond the world edges. Cars use their actual simulated positions for drawing and collision, yield to pedestrians, show brake lights while stopped and resume when the way is clear. Traffic pauses in menus and when play loses focus. Passing behind or in front of a car draws the character in the correct order. Drivers do not damage players or change resources.

Approach scenery and press **E** or the phone interaction button for a contextual description. Benches, the fountain and café tables offer a **30-minute breather** using the existing rest rules and numeric outcome receipt. Raised community beds also open the existing gardening actions. Quest destinations and conversations keep interaction priority. Older saves that place someone inside newly solid furniture resume on nearby clear ground, preserving their resources and story; traffic positions are transient and add no save fields.

Analytics assessment: collisions, driver jokes and scenery inspections add no events or scores. A completed timed rest uses one existing bounded `school_progress` activity event. Active foreground walking continues through the shared tracker; object IDs, locations and descriptions are never telemetry. Collisions add no save fields; automatic scoring and immutable shared clients are unchanged.


## Wardrobe and clothing shops

Walk to the wardrobe beside the mirror in your apartment and press **E** or the phone interaction button. The home desk also offers **Go to your wardrobe**. Six everyday shirts and an everyday backpack are yours from the start. Choose outfits, headwear, glasses, neckwear and bags separately; accessories can also be removed. Clothing changes preserve skin tone and hairstyle.

**Second Bell Threads** is an enterable secondhand shop in Old Town, south of the apartment. It sells varsity jackets, hoodies and overalls ($18–28), plus hats, round glasses, a scarf and a satchel ($8–20). **Lantern Label** has a fitting point at its storefront in Lantern Quarter, reached through the normal regional bus routes and travel conditions. It sells dresses, blazers and raincoats ($42–55), plus bows, sunglasses, headphones and a star backpack ($16–32). Wardrobe route buttons guide players to either shop. There are **12 outfits and 10 accessories** in total, including the free starter items.

Select a card to see a full character preview and turn around to inspect all four directions. On a phone, selection brings the preview into view. Previewing or closing a fitting room never spends money or changes the saved look. **Buy** charges the displayed price once and keeps the piece; **Wear this** is a separate, free action. Owned clothes can be changed at home or either fitting point. Clothes appear during walking, portraits and relevant activities; all pieces are cosmetic and have no skill or friendship bonuses.

Profile **9** saves ownership and equipped pieces together with the wallet and the rest of the story. Older profiles 1–8 migrate without changing earlier progress. Conflict resolution chooses one complete story, never combines clothing purchases from conflicting wallets, and older clients cannot replace a newer profile. The existing immutable generic saves client uses the game-supplied validator; released SDK files remain untouched. **Publish the updated Functions contract before releasing this client to Hosting.** This feature has not been deployed.

Analytics assessment: browsing, trying on, rotating, removing and equipping clothes produce no progression events or scores. A successful purchase emits one existing bounded `school_progress` activity event. Clothing IDs, appearance and ownership are never telemetry. Foreground play time, saved opt-outs, menu/account pause and automatic scoring retain their shared behaviour.


## A school that remembers

Open **Planner → Adventures / Campus / Mysteries** for the new features.

- **School antics:** a stolen exam, a robot rumour, a club rivalry and a student election become available on term days 2, 4, 8 and 15. Decide at the noticeboard, then read the consequences next morning. The election sets weekly seed or arts grants; each term starts another round.
- **Eight friendship adventures:** one heart unlocks a choice of plans with each classmate. Meet at the named venue after 3 pm within three days, then return another afternoon for the ending. Friends remember choices and promises. Missed appointments can be repaired with an apology and an extra cookie. Sixteen endings provide memories and practical perks: equipment, discounts, grants of items, activity bonuses or new clues.
- **Four playable activities:** café order juggling (1–3), five-shot basketball (Space to aim/release), three-lane band practice (D/F/J or 1–3), and lab recipe memory (1–3). All have touch buttons, five skill levels, best results and equipment unlocked at level 2. Band notes have original synchronized musical cues. Time and energy are charged at entry; quitting earns no result. Foreground time alone advances a challenge.
- **A campus you change:** choose a rooftop theme, paint portraits or a goose dragon on the clubhouse, build a greenhouse that waters crops overnight, and furnish a music den or maker space. A mural adds daily creativity; the club boosts activity XP. Friends visit the finished rooftop on weekends, with gatherings from 4–7 pm.
- **Four city mysteries:** investigate the library hatch, vending machine, curious shutter and reader statue. Clues and the calendar show the next opening window. Discoveries depend on weekends, rainy Thursdays, evenings or term dates, and unlock a secret passage, a curiosity shop and a readers’ circle.

## More city life

Open **Planner → City life**. Each venue also offers its local activities. Route buttons show where to go, and disabled actions explain the required time, resources or preparation.

- **18 daily outings:** debate, chess, open-mic poetry, volunteering, skating, morning stretching, coding, improv, newspaper reporting, peer tutoring, deliveries, rooftop astronomy, canal clean-up, thrift hunting, dog walking, birdwatching, karaoke and games night. Each has two authored choices and outcomes, opening hours, resource costs and rewards. They connect to friendships, spending money and learning.
- **12 seasonal festivals:** three different events per season, on days 5, 12 and 24, in addition to the four recurring school events. Join a poetry slam, picnic, film night, cardboard regatta, block party, meteor watch, harvest potluck, costume day, makers fair, lantern walk, repair café or paper-snowball cup. Each offers two roles and returns next year. Calendars, noticeboards and morning reports point to the event; bunting and signs decorate the venue.
- **Six recipes and crafts:** make lunchboxes, fish noodles, study-group cookies, zines, goose pins and seed packets. Gather ingredients from the garden, canal and shops, then cook at home or craft at the studio/garden. Recipes produce usable backpack items and never consume resources when the whole output will not fit.
- **Photography and lost property:** track a moving subject and take three pictures using arrows/WASD, Space or touch controls. Eight places and time windows fill an illustrated album; average 55% composition to collect a page. The library offers a daily six-pair memory challenge with 45 seconds and 18 guesses. Both charge time/energy at entry, pause when unfocused and reward completion only.
- **Four neighbourhood stories:** start a radio show with Ash, build a book exchange with Bea, repair a canal installation with Jun or organise inclusive sports with Leo. Choose a direction, prepare through other activities, then meet over at least three days. Completed stories grant lasting perks and visible additions to the city or interiors.
- **Five city-passport goals:** earn one-time rewards for trying varied outings, making different recipes, attending festivals, completing the album and finishing neighbourhood stories. These reward school spirit alongside the original ten projects.

## Beyond the main path

The world is now **2,880 × 2,048 units**, twice its original area. All existing locations keep their coordinates. Walk east beyond Willow Park or south past the apartments, or open **Planner → Explore** for routes and a persistent field notebook.

- Seven new destinations: Founders’ Quadrangle, Starling Observatory, the Glasshouse, East Athletics Grounds, Reedwater Boardwalk, the Forgotten Orchard and Sunken Garden Theatre. The observatory and conservatory have furnished, enterable interiors.
- Seven daily activities include sketching ivy cloisters, astronomy, propagating cuttings, running a relay, keeping a wetland journal, gathering vegetables and rehearsing outdoors. First visits earn a one-time exploration reward. Classmates visit the new grounds on weekend afternoons.
- Eight hidden discoveries require looking around: stone inscriptions, an ivy puzzle, a seed-library cupboard, a telescope chart, a maintenance entrance, a caretaker’s hideaway, fireflies and a graduating class’s time capsule. Morning shadows, clear evening skies, small gifts and three collected rubbings create reasons to return. Clues persist and explain each condition; wrong guesses never permanently block progress.
- Uninspected secrets stay off the map. Inspecting an object reveals its marker and notebook clue. Two discoveries open two-way, ten-minute shortcuts between the athletics grounds and old gym, and between the orchard and apartments.
- Visiting all seven destinations and discovering all eight secrets earns a campus-cartographer reward and a visible plaque. Rewards cannot be claimed twice.

The new terrain includes cloisters, a glass roof and observatory dome, painted athletics lanes, an actual water obstacle with a walkable timber bridge, community growing beds, orchard paths, theatre seating, night lamps and fireflies. A* navigation uses cached collision grids for the larger world; the static ground buffer stays near 12 million pixels rather than growing unchecked with the map.

## Weather and little surprises

Open the weather icon, press **V**, or use **Planner → Weather** for today's conditions, a three-day morning/afternoon/evening forecast, encounters and a scrapbook. Each new story gets a saved weather seed; forecasts and choices do not reroll on reload. Older saves receive a stable seed during migration. Day one stays clear, and every fourth evening offers clear skies for astronomy.

- Eight seasonal conditions: clear, overcast, showers, thunderstorms, mist, blustery wind, hot sunshine and snow flurries. Forecast periods change at noon and 6 pm. Rain/snow/storms during any period water crops overnight; rainy fishing catches a bonus fish when there is room. Outdoor rain costs a little mood, rough weather costs a little extra energy, and heat uses hunger faster. Shelter stops these extra costs.
- A permanent **$18 all-weather kit at Bits & Bobs** prevents the outdoor penalties. The character carries an illustrated umbrella in wet or snowy weather. Rain and wind ambience use the saved effects volume and stop with menus, account overlays, hidden tabs and lost focus.
- Up to two optional encounters appear after day one, at 10:30 am and 4:30 pm; some slots stay quiet. Twelve scenarios include an umbrella lending union, a runaway kite, snow-goose sculptures, melting ice pops, a collapsed book cart, airborne homework, a glasshouse cat, a seed swap, emergency student radio, an over-authorised goose, lantern rehearsals and a broken arcade cabinet. Each has two choices with displayed costs and rewards. Join at the venue before 10:30 pm, or let it pass without penalty. Replays cannot repeat rewards.
- Encounter signs and local interaction menus point to nearby happenings. Memories persist, and selected encounters grant 90 minutes of faster walking. Winds carry leaves and paper, fog drifts over the campus, sunshine after wet weather can reveal a rainbow, and occasional clear nights have shooting stars. Weather particles respect reduced motion; storms use no lightning flashes.

## Four school years and a wider world

Press **L**, use **Planner → A bigger life**, or follow the noticeboard link. The journal has five tabs. Existing saves keep all progress and receive the new chapters automatically.

- **A four-year campaign:** freshman through senior year, each lasting 112 days. Enrol in a yearly elective at the main hall, attend focused sessions at its venue, and present a branching capstone. Later projects draw on clubs, hidden-city discoveries, travel and tournament medals. Sophomores can take paid downtown internships; seniors can choose a dance or quiet after-party. From day 448, complete all four capstones and choose a future in study, arts, community leadership or exploration. Keep playing after graduation; missed earlier work remains available.
- **Five student ventures:** found a record label, robotics team, independent newspaper, rooftop restaurant or community arcade. Enter the Student Union beside the Arts & Clubhouse. Recruit classmates as leader, treasurer and maker, manage a separate club budget, hold meetings and play the club’s activity. Choose a construction project, wait two days, then open a permanent addition to campus. Weekly public events earn money and reputation; teammates gain friendship and ambition progress.
- **A connected hidden city:** the old stairs beside the library lead to the Boiler Walk, Platform Zero, Rooftop Ribbon, Yesterday Arcade and the Thirteenth Floor. Walk between them through physical passages, collect notes, operate valves and solve five mechanisms. A knowledgeable friend can repair a relay, afternoon sunlight aligns a mirror, and thunderstorms wake a secret elevator. Four keepsakes and two lasting endings reward exploration. The station can become a student museum. Wrong guesses never permanently lock the route.
- **Relationships with history:** family, younger sibling Kit, careers mentor Ms. Vale and rival Rowan each have three chapters with two distinct choices and outcomes. Past choices remain in the journal; family projects change the apartment. Eight classmates pursue personal ambitions over time, with daily support and three shared milestones. Friends send weekly invitations; accepting creates a promise, and missed plans leave room for an apology. Invite a friend with 20 friendship to accompany regional expeditions and make challenges more forgiving.
- **A weekend world:** take the bus to Saltglass Harbour, Pineglass Camp, Moonwheel Fair, Lantern Quarter or Northbank Academy. Explore eleven new illustrated areas including the Union and hidden city, with their own local maps and collision routes. Play six distinct activities: three-lane skate tricks, canoe slalom with a changing current, ordered cooking, timed musical notes, robot programming and sonar treasure hunting. Earn mastery, buy two equipment upgrades, and enter weekly bronze/silver/gold tournaments. Collect destination postcards. After the 8 pm bus, help a night crew recover an urgent biscuit parcel and stay in a free guest bunk, or call home for a free lift.

Trips run on weekends and Friday after school; some destinations unlock through earlier trips, school years or relationships. Sophomores can visit downtown on weekdays. Outbound buses end at 6 pm. Press **M** inside any regional area for a local map with walking routes; press **E** at signs, clues and activities. All six activities support keyboard and on-screen controls. Canoe controls can be held; treasure squares can be tapped. Costs save when an attempt starts, rewards arrive on completion, and activity clocks pause on blur or Account. Quitting or reloading cannot grant completion rewards or another free attempt.

## Small wonders and the Lost & Found trail

Press **K**, choose **Planner → Curiosities**, or read the campus noticeboard. Fourteen new discoveries hide in scenery across the campus, city and regional destinations. The notebook offers an overheard rumour each day; inspecting an object reveals its real name and keeps its clue. Undiscovered outdoor objects stay off the map. Known objects can be walked to from the notebook, and the rotating trolley’s marker follows its current stop.

- Find a school cat with faculty privileges, a library book that remembers fog, a mural revealed by rain, paper-boat messages, a snowy deputy principal, a clear-night rooftop radio and a gathering of moths at Pineglass.
- Play three-note clues at the Glasshouse frog’s flowerpots and the Boiler Walk’s pipes. The buttons work with touch or keyboard focus, play distinct sound-effect notes, and explain the sequence in words. Wrong guesses allow another try; leaving a puzzle clears unfinished notes.
- Follow three lost-property claim tickets from Bits & Bobs, through Platform Zero, to Moonwheel Fair. Their key opens an unnumbered door in Yesterday Arcade. Explore the furnished **Room 0**, meet its archivist, and choose a lending library or a time capsule. The room, its changed sign and its return doorway remain available.
- Look for a lost-property trolley from 8–11 pm. Its three possible stops follow a stable daily rotation; chalk marks and the notebook point to tonight’s stop. Choose which wonderfully unclaimed object to adopt.
- Every discovery adds a permanent keepsake to your apartment shelf. Befriending Professor Purr adds a sleeping visitor beside the sofa. Discoveries grant school spirit and small stat benefits once; restoring or revisiting cannot collect them again.

Clues can be collected before the right weather or time. The forecast helps plan return visits, and wrong answers never lock a secret. These are optional discoveries: they do not block the existing school-year campaign or older exploration trails.

## Source and persistence

`dist/` is authored source. `core.js` contains pure simulation rules; `world.js` owns locations, collision and route finding; `content.js` owns the cast, lessons and projects; `art.js` composes the world at native display density (capped at 2×); `paint.js`, `characters.js`, `environment.js` and `interiors.js` provide curved drawing primitives, individual character designs, cached seasonal scenery and furnished rooms; `ui.js` renders bounded menu content; `audio.js` owns the soundtrack and audio lifecycle; `app.js` connects input, scenes and the shared platform. `campus.js` owns the new story and improvement rules; `campus-ui.js` presents them; `campus-art.js` draws the changes; `practice.js` implements four distinct interactive activities. `leisure-content.js` holds the city catalog; `leisure.js` owns its pure rules; `leisure-ui.js` presents the planner/local options; `pastimes.js` and `pastime-view.js` implement the two new challenges; `leisure-art.js` draws festivals and finished neighbourhood projects.

`saga-content.js` defines the larger campaign and eleven regions; `saga.js` owns the pure progression rules; `saga-ui.js` presents the journal, maps and local interactions; `saga-art.js` and `saga-scenery.js` draw regional scenery, residents and persistent changes; `adventure-games.js` and `adventure-view.js` own the six transient interactive activities.

`curios-content.js` defines the fourteen secrets, rotating trolley stops and Room 0; `curios.js` owns proximity, clue, weather/time, puzzle, reward and doorway rules; `curios-ui.js` presents the notebook and interactions; `curios-art.js` draws the objects, keepsakes, adopted cat and secret-room furnishings. Musical-note previews use the existing effects volume and foreground/audio lifecycle.

`weather.js` derives forecasts and encounter schedules; `surprises.js` validates and resolves choices; `weather-ui.js` presents forecasts and choices; `weather-art.js` draws weather, encounter signs and umbrellas.

The backend contract is `functions/src/contracts/bellwether-high.js`, copied exactly to `dist/progress.js`. Profile 9 adds bounded clothing ownership, five equipped slots and the Second Bell Threads interior. Profiles 1–8 migrate to six free classic outfits and the everyday backpack, retaining the previous shirt colour and identity. Equipped pieces must be owned and match their slot. Profile 8 adds bounded goose-court evidence and verdicts, the paper double’s appointment and ending, and Crumborough’s circuit, charter and delivery dates. Profile 7 migrates to an empty oddities chapter. Profile 7 adds a bounded curiosity chapter with fourteen known clues, discoveries and coherent choices. It validates the three-ticket prerequisite chain and only permits Room 0 coordinates after that chain is complete. Profile 6 migrates to an empty curiosity notebook without changing earlier chapters. Profile 6 adds bounded campaign choices/credits, club rosters/budgets/construction, regional visits/puzzles/relics, relationship history/invitations/ambitions, trip postcards/night stories and six activity records. It allows coordinates in the eleven new regions and migrates profile 5 with an empty larger-life chapter. Profile 5 preserves all existing life, school, city and exploration progress. It adds a permanent weather seed, reusable kit, bounded daily encounter announcements/choices, a twelve-entry memory collection, capped participation count and an expiring walking boost. Profile 4 introduced the exploration chapter. It adds bounded visited places, clues, discoveries, daily field activities and the exploration-trail reward, with larger outdoor coordinates and two new rooms. The city chapter retains bounded outing counts/daily limits, recipe counts, album pages, festival attendance by year, four neighbourhood story choices and steps, two challenge bests and earned passport stamps. Profile 1 adds an empty school chapter before migration; profile 2 adds an empty city chapter; profile 3 adds an empty exploration notebook; profile 4 adds deterministic weather and an empty encounter journal. Historical coordinate and room bounds remain enforced for older profiles. Existing currency, relationships, choices and records stay intact. Older profiles cannot replace a newer profile. Conflict resolution selects one coherent story, including choices and purchases. Device audio preferences live separately under `bellwether-high:audio:v1`; the optional standalone fallback uses `bellwether-high:guest:v1`. Invalid or newer fallback saves are preserved and play becomes session-only. Opening the title screen never stages an empty/default career.

The shared saves SDK **0.53.0** supplies native accounts, UID-bound storage, import/conflict choices, revision checks, immutable retries, session-only storage, deletion and the account/arcade menu. A cloud candidate is applied only through the shared explicit choice flow; it returns the game to its title screen. One `createGameScores` tracker records bounded school spirit (0–999999), friendships (0–8) and finished projects (0–10), periodically during foreground play and immediately at activity, project and day/term boundaries. Account bests survive progress reset; deletion removes them. There is no leaderboard opt-in or analytics dependency.

The expansion reuses the existing bounded `school_progress` categories for successful friendship, activity, project and event actions. First curiosity discoveries reuse `school_progress: event`; inspections and unsuccessful puzzle attempts use `activity`. Clue text, object IDs, choices and sequences stay out of telemetry. It adds no personal or narrative telemetry and requires no shared SDK behaviour change. Shared analytics **0.44.0** registers `school-life` and bounded class/friendship/garden/project/activity/day/event transitions. Loaded, new-term start, completed-term end and active foreground time use the shared lifecycle. Resume and restore do not create starts. No dialogue, identities, inventory, save data or coordinates enter telemetry. Local builds disable production collection; shared saved opt-outs remain respected.

The schema-2 registration, workspace, deploy wrapper and one central arcade card are included. Publish through `./deploy.sh`; deploy any updated backend save contract before publishing the client. The game vendors its immutable SDK, so a scoped game release preserves the arcade and all other games.


## Three unexpected extracurriculars

Press **O**, open **Planner → Oddities**, or use the noticeboard’s **Unexpected affairs** link. These optional stories are playable immediately, and progress is saved between sessions.

- **Goose traffic court:** a tiny court east of the courtyard goose accuses you of occupying its future parking space. Find three physical clues, use them in three hearings, then turn the court into a crossing patrol or picnic mediation service. Wrong answers can be retried. Both verdicts grant a permanent free local bus pass and change the scenery.
- **Your photocopied double:** press the forbidden copier button inside the Science Wing. Your paper self walks to a library or art appointment over 30 game minutes. Meet them, help with their crisis of originality, then return to the copier to choose an origami pen pal or study buddy. Both unlock a daily apartment session. A double left out overnight can be reprinted with the same assignment; panels, blur and account menus pause the clock.
- **Crumborough:** ring the tiny service hatch beside the vending machine east of the gym. Explore a 1024 × 768 city of tin-can buildings, bottlecap residents and copper-wire railways. Physically visit three relays to solve the tram circuit, choose a sardine-tin community garden or matchbox concert hall, and return for a seeded daily delivery. The southwest return chute and local map always provide a way out. No coins or consumable keys required.

The profile-8 contract migrates profiles 1–7 without changing their older chapters. Court progress, the double’s appointment and ending, circuit state, charter and delivery dates travel with the selected story. Rewards are once-only or explicitly once per game day. Both contract copies stay identical; save transport schema 1 and existing automatic score metrics are unchanged. Meaningful completions use the existing bounded `school_progress: event`; evidence, conversation, relay and delivery actions reuse `activity`. No names, puzzle inputs or story state enter analytics.

Saves SDK **0.53.0** was built from clean source commit `3361bb3d168f773b0391ad183bbee0d2d1e1419b`, retained at `refs/codex/bellwether-high-oddities-source`, whose parent preserves the 0.52.0 source. Retain this history with the next publication. Earlier immutable SDK releases are unchanged. Deploy the updated backend contract before any future client publication.

## Verification



Initial game verification on 24 October 2026: all 260 platform unit tests, nine original game tests, the gameplay/touch/audio checks, and the real demo cloud scenarios pass. The account run passed all 65 emulator cases and 26 browser cases; its four leaderboard cases exposed the older game-list fixture. After adding Bellwether and its three boards to that fixture, all four targeted leaderboard cases pass. The scoped `./deploy.sh --dry-run` and `./deploy.sh --check` both pass: 25 game files staged, 1,909 unrelated live files and all Hosting settings preserved, and no live release changed. Production cloud availability has not been claimed or tested; this game and its new backend registration have not been deployed.


Visual refresh verification: all 17 game tests, source/asset/SDK checks, gameplay browser tests, expansion browser tests, art browser tests and audio checks pass. The rendered gallery was inspected for all seasons, warm night lighting, campus construction, character portraits and interiors. Actual world and map targets remain correct at 1×, 2× and capped 3× display density after resizing and phone rotation. Narrow-phone activity labels received an additional readability pass. Saved progress, rules and backend contracts are unchanged by the visual refresh; no production release was made.









## Engagement and pacing review

The daily actions, ten projects, relationships, skill games, club economy, four-year career, exploration, weather, curiosities and oddities were reviewed together. The main problems were disconnected menus, invisible payoffs, harsh retry gates and a 448-day calendar that could outlast its meaningful chapter requirements.

| Area | Change and player benefit |
| --- | --- |
| Choosing what to do | The planner opens to Today, with an immediate goal, a longer chapter and discoveries. Suggestions use actual resources, progress, time, deadlines and known clues. Every card has a route or opens the relevant controls. |
| Projects | Show completion percentage, rewards, spending and an exact next step. Follow a project for the current play session; it guides the HUD until completion. Identity changes and new stories clear the focus. |
| Progress becoming useful | Action receipts announce newly available adventures, companions, recruitment, project rewards, equipment and tournament access. Fitness at 25/60 cuts running energy cost by 25%/50%. |
| Recovery and economy | Free food at home, the main hall and library restores hunger to 65 and up to 12 energy in 15 minutes when hunger is below 45. It grants no item, money or spirit. A harvest returns one seed if there is room. Bus rides no longer award repeatable spirit. |
| Participation | School events keep their larger qualified rewards; anyone can instead help for 45 minutes and 4 energy, earning $8 and 25 spirit. One role/reward per event. |
| Practice and mastery | Six regional activities offer unlimited free rehearsal with real controls and no progress or resource changes. Failed/abandoned tournaments can be retried at the normal entry cost; a won prize uses the weekly slot. Equipment, companions and daily scored practice remain useful. |
| Four-year pacing | Completing the current and earlier capstones unlocks an optional previewed calendar jump at home or the school office. It advances to the next year, or day 448 for the final ceremony. Outstanding classmate promises, invitations and the paper-double appointment must be handled first. Players can also retain the original full calendar pace. |
| Time and discovery | Sleep previews flag promises, dry plots, ready rewards and today's school event. Morning offers a concrete next step. Known curiosity clues become suggestions when their time/weather conditions are met; undiscovered solutions stay hidden. |

Calendar jumps retain progress, spendable resources and choices. Only one night of crop growth/recovery and arrival-morning effects runs; skipped days grant no wages, elective credits, training or repeated daily payouts. Existing profile-8 saves, server contracts and immutable SDKs remain unchanged. Seasonal events return, unfinished projects remain and graduation leaves the city playable.

Analytics assessment: successful resource/progress actions reuse the existing bounded `school_progress` categories. The year jump records one actual day transition, not every skipped date. Guidance, focus selection and reward-free rehearsals do not fabricate progress events; real foreground rehearsal time still uses the shared play-time tracker. Duplicate class, timing-game, project, construction and school-event progress events were removed. The engagement browser suite captures the real shared local analytics client to check exact categories, single emissions and no fake rehearsal/calendar-preview progress. Automatic scores continue through the existing shared tracker, independently of analytics consent.



## Quest book and orientation

Press **Q** or choose **Quests** to open a journal of projects, school-year goals, friendship stories, daily favours, discovered unexpected affairs and discoveries whose clues you have found. Each quest explains its purpose, reward, completed requirements and next step. Track any quest to keep it on the HUD. Completed quests move to the archive; rewards still use the original once-only rules. The selected quest is remembered on this device, separately for each account/guest and story seed. Tracking preferences remain device-only; wardrobe progress uses cloud profile 9.

The HUD shows the active quest, checklist progress, the next action and a rotating compass. **Walk to next step** follows the walking paths; manual movement stops walking while keeping the compass. Navigation points to the current room's exit, the destination door, then its interaction point. Regional journeys use connecting passages and transit signs, retaining fares, schedules and puzzle requirements. Arriving does not automatically spend resources: interact or choose the next action yourself. Selecting another quest pauses an active first-day guide, which can be resumed from the HUD/help.

The north-up area minimap stays visible during play, including inside buildings and regional areas. Coral marks the player, gold the next objective, green places and purple classmates. **M** opens Area, Campus & town and World views. The world view shows regional connections, current location, locked destinations and travel conditions; its markers and destination buttons support pointer, touch and keyboard selection. Unknown discoveries and secret regions stay off the maps until their clues or visits are recorded. Map pins can temporarily guide an outing; **Resume tracked quest** restores quest directions.

Analytics assessment: the book, pinning and map previews only present existing progress. They add no progression event, run start or score. Real actions retain existing bounded school-progress events, active foreground walking and independent automatic score checkpoints. Menus pause the clock, music and foreground play time. The shared analytics version, opt-outs, server schema and immutable SDK releases are unchanged. The engagement browser suite checks that pinning and map browsing emit no fabricated progress.



Automatic routes finish each waypoint before turning, preventing frame-dependent snags at building corners. Regression tests walk the home-to-library route at five frame rates, both walking and sprinting, and check collision-safe arrival and short final steps.
