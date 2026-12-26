# RetroDesk 3.1 Simulator

Simulation · Retro desktop — 21 programs · 30 games.

Open Game Packs to ski the slopes, play chess or solve a puzzle. Double-click to open a program, or tap once on a phone.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.retro_desk_31.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/retro_desk_31/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/retro_desk_31
```

---

# RetroDesk 3.1 Simulator


This browser simulation uses original icons, sound, card artwork and game implementations. The inventory follows the [RetroDesk 3.1 default groups](https://jeffpar.github.io/kbarchive/kb/084/Q84773/). It includes the eight Main tools, thirteen Accessories, Klondike Solitaire and a mine survey game with a sonar scan. FreeCell and Reversi are extras. All four work by tapping.

## Game Packs

Double-click Game Packs in the Games group or run WEP. Choose Pack 1 through 4, then click a game. Each volume has seven entries based on the [Windows Entertainment Pack inventory](https://en.wikipedia.org/wiki/Microsoft_Entertainment_Pack#List_of_games). Minesweeper and FreeCell also have desktop shortcuts. That gives the simulator 30 different games, including Solitaire and Reversi.

The 26 additions are original browser games with custom rules, artwork and boards. Familiar titles in the catalog identify their inspirations. For example, SKIFREE opens Snowline, CHIPS opens Key Courier and JEZZBALL opens Ball Corral. F1 shows rules, F2 restarts and Escape pauses. Games stop advancing behind other windows, menu overlays or an inactive tab. The desktop soundtrack and effects use the existing Sound settings.

Victories count toward the existing cumulative Wins board. New games and completed rounds checkpoint the shared scores. The catalog, pauses and completed rounds do not count as active play. Pack sessions reuse the registered desktop lifecycle. No new analytics event is needed for switching programs. Letters and board positions stay out of analytics and saves. Closing a window ends that round.

Parlor Chess uses chess.js for move legality and an original computer opponent. Letter Sprint uses a reduced SCOWL dictionary for 30 racks. See dist/vendor/CHESS-LICENSE.txt and dist/vendor/SCOWL-LICENSE.txt for attribution.

### Ball Corral


In Together mode, build walls to capture 75% while keeping all the balls in one room. A divider that would separate them retracts. Mode → Land Grab starts a new run where separate rooms are allowed. Each round adds a ball up to six and speeds up play. An unfinished wall costs a shield if hit. Each cleared round earns one Win. Next round keeps the chosen mode and resets shields and Freeze.

Tap or click to place a wall, or aim with the arrows and press Enter. Use the direction buttons, right-click or Space to turn. Freeze or F stops the balls for three seconds once per round. The game pauses in the background and behind dialogs. npm test covers wall growth, impacts, both modes, rebounds, freeze and round progression. The pack browser suite checks links, search and controls.

## Scope and storage

It cannot run Windows binaries or access the host command line. The DOS prompt implements a subset of commands, Terminal connects to a simulated local BBS, Recorder captures program launches, and Setup, PIF Editor and Object Packager operate on simulated settings and files. Media Player plays browser-supported audio. Sound Recorder asks for microphone access only on Record. Print Manager previews documents and hands off to browser printing.

The virtual C drive uses browser storage, separated by guest or signed-in account and respecting session-only sign-in. Documents, appointments and index cards stay on the device. File Manager can export text and Paintbrush pictures. WRI and BMP are simulator formats using formatted HTML and PNG internally. Sound and desktop settings belong to the device. Keep copies of important files elsewhere. Game records sync through the arcade, while open windows and unfinished deals last for the running session. Shared analytics tracks foreground desktop sessions and settings, never documents or typed commands.

## Verification

Run npm test and npm run check from this workspace. Run npm run test:packs to open all four volumes on desktop and both phone orientations, play through the courier puzzles, and verify a win, pause, reset, undo and chess response. The browser and cloud tests use ARCADE_TEST_URL pointing to a local demo arcade. Browser coverage includes desktop, portrait and landscape interaction, app launch and close, document saving, File Manager, DOS, drawing and undo, gameplay, timing, sound output, saved levels and background and overlay silence. Cloud coverage includes offline scores, cloud restore, reset, identity isolation and deletion with analytics declined. The root publisher and ./deploy.sh preserve other games and Hosting configuration.
