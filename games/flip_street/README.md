# Flip Street

Strategy · Real estate — 5 neighborhoods · 6 landmarks.

Start with $125,000. Remodel homes in 3D, hire crews and build a property empire from a haunted mansion to a whole town.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.flip_street.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/flip_street/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/flip_street
```

---

# Flip Street

Start with $125,000, inspect seven homes per market, negotiate directly or beat three rival bidders. Run two projects at once, or three with a permanent construction team. Keep up to three rentals. Profitable auction sales unlock Pine Ridge, Coral Bay, Crown Heights and Aspen Falls at 2, 6, 12 and 20 wins. Legend requires wins in the original four districts and a million-dollar sale. Aim for Empire at 40 profitable sales with wins in all five. Markets keep generating afterward.

## Play

Drag the diorama to rotate and tilt. Tap the home or use the job list to choose work. The camera controls change lighting, zoom and angle. Interior shows the four furnished rooms. Garden turns the model around to reveal the three building plots. Preview work without charging or changing the save. Complete seven types of optional DIY puzzles for reduced costs or hire a crew. Each job has three material levels. Site decisions appear after 3, 7 and 11 jobs.

Choose Walk to explore the interior. Drag to look around and use WASD, arrow keys or on-screen controls to move. Search the kitchen, lounge and bedroom for clues to a secret room. Keep a find for the collection or trade it against prior spending. Tools lets you place and rotate up to 24 individual pieces, change partitions, pressure-wash the drive, scrub the kitchen, preserve original features or modernize. Repair the structure to combine adjacent lots. Story offers three chapters per contact across five returning characters. Keeping promises or backing out changes their influence on future projects.

Each buyer group has favorite jobs, garden amenities and a furnishing collection. A private tour can boost offers. A timed buyer brief rewards fast work. Choose an advertising package and pitch, then take the winning bid, risk a counteroffer or decline up to twice. Purchase, inspections on that home, renovations, marketing, holding charges, loan fees and commission all count against profit. Other inspections are sunk costs. The ledger retains 30 sales.

Open Manage to borrow once per project or keep an unfinanced home in at least 70% condition as a rental before the first auction. Borrowed principal and fees are repaid from proceeds. Set a rent level and resolve vacancies, repairs and disputes yourself or hire help. Each auction settlement pays rent with half deducted for maintenance on every fourth payment. Investor buyouts are fixed when the lease starts. Buyouts and rent stay separate from auction scores. Side jobs from Budget below $65,000 provide recovery funds.

## City and company

Open Office to switch sites, hire permanent staff or assign a crew to a prepaid job. All projects share one calendar, including holding costs and deadlines. Market cycles change demand as you finish projects. City keeps the last 144 new designs, including leased homes, with before and after views. Older sales remain in the ledger until they age out. The game retains block improvements and council projects even after a design leaves the album.

Office → Landmarks offers six commercial campaigns. Moonfall Manor, Pelican Key, Cobalt Keep, Arcadia Plaza, Meridian Tower and Briar Valley unlock at 1, 3, 6, 10, 16 and 24 profitable flips. Each has a deed, six wings or districts, four work orders per wing and a choice of development plans. Quality affects income after opening. A completed landmark pays an opening award and recurring revenue on future auction sales. Revisit the deed to replay its transformation.

## Source and platform

The authored static app lives in dist. The economy is pure JS. A market seed, project, bids, crew, portfolio and log form one save. Unfinished DIY and landmark boards restart on reload and unfinished sales replay from their last saved bid. Guest progress uses the shared local save store with a game-specific fallback on SDK failure. Preferences stay on the device. Both SDKs are pinned to 0.97.0. The cloud contract in functions/src/contracts/flip-street.js migrates version 1 and 2 careers without changing the envelope version. New project fields default to no loan, improvements, tour, decisions or counteroffer.

The renderer in dist/diorama.js shares geometry across instances and draws on demand. Regenerate dist/engine.js and its Three.js license via npm run engine after changing src/engine.js. Devices without WebGL 2 use the illustrated elevation and room views with the same economy and job lists. Original artwork was created using OpenAI image generation. Map, icon, yard, room, portrait, catalog and logo images are local WebP files. Fredoka and Nunito include their SIL Open Font Licenses. The soundtrack and effects use Web Audio.

## Checks


The browser suite covers desktop and phone layouts at 1366×768, 390×844, 844×390 and 320×568, gameplay and the actual music and effects buses. It checks peaks, focus, account silence, independent volume controls, mute persistence, all seven DIY activities, 3D selection, free previews, tours and rentals. It also exercises the walkthrough, hidden room, cleaning strokes, furniture planner, contracts, crew jobs, property album, council and all six landmark openings. Demo accounts exercise offline changes, automatic projection of all four scores with collection disabled, second-device restore with 144 archived homes, UID isolation, reset retention and deletion. The deterministic economy tests cover five districts, legacy auctions, all project costs, tenant issues, switching sites, all 144 puzzle solutions and a full career.
