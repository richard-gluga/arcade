# Haven

Creative · House design — 9 locations · 2,368 pieces.

Build a dream home in 3D, furnish every room and plant a garden. Take your time and change anything, with no budget or deadlines.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.haven.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/haven/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/haven
```

---

# Haven


## Switching homes

Choose **My homes** or tap the current house name. Select a numbered slot to switch to that home. **New home** uses the first free slot. You can also pick an empty slot directly. Name the design and start on an empty meadow or with a furnished house. **Duplicate home** opens an independent copy in the first free slot, including terrain, residents, pets and weather settings. Each open design keeps its own undo and redo history until reload or a save restore. Placing a piece updates your placement record. Copying a house and switching slots award no placements.

Your original homes stay in slots 1–3. **Start over on this plot** replaces just the open design. For slots 4–8, **Delete this home** frees the slot after confirmation. This deletion cannot be undone. Export a copy first if you want to keep it. Resetting progress from the account menu resets all eight slots.

Guests save in this browser. Verified accounts sync the original three homes and last-open selection together, with a separate cloud save for each additional home. Resolve choices for the original group in Account and individual extra homes in My homes. Wait for sync before moving to another device. A slot choice never shares a name, preview or design with analytics. Switching ends the previous editing session and checkpoints scores. The next editing action starts a session. There is no separate analytics event for managing saves.

## First-person walks

Choose **Walk** or press **F** to enter at a door. For an upstairs start, choose the storey in Interior first. Hold WASD, the arrow keys or the movement pad to walk. Hold Shift to speed up. Drag to look around or use IJKL. On a phone, steer the pad with one thumb and look around with the other.

Aim at something nearby and press **E** or select the action prompt. You can also tap the object directly. Open a door to go through, turn around to close it, switch lights or the TV, sit, lie down or swim. Use **Stand up** to return beside the furniture or pool. Stairs need clear landings at both ends. Use the prompt near a landing to change floors. An elevator with no floor outside it lets you ride back. **Build** or **Esc** returns to the editor.

Say hello to a resident, chat or ask for a design idea. Pet an animal, play or offer a treat. Sleeping residents rest undisturbed. Everyone returns to their routine after a short visit. Switches and doors save with the active design. Greetings, camera positions and poses are temporary. Walking uses the existing creative play session and foreground timer. Interactions add no placement points or analytics events.

## A first design

1. Select Meadow Plot, then the **Studio** layers button beside Interior. Pick a setting under **World**. Your layout survives moves between the meadow, ocean cliffs, mountains, cherry valley, tropical island, woodland lake, vineyard, penthouse and desert oasis.
2. Open **Draw & build**. Choose a storey, ceiling height, wall type, floor and cover. For an enclosed room, tap at least three corners and tap Finish or return to the first corner. The walls, floor, ceiling and roof can be moved independently. A glazed cover doubles as the ceiling. Straight walls take two taps. Curved walls use start, control and end points. Measurements follow the pointer. Rooms show their floor area in drawing mode.
3. Pick a window or door in **Build** and tap a wall section to replace it. Select Interior to work through the basement and three upper levels. Switch between cutaway, full walls and low walls. A quick 4 × 6 m room is available through **Build → + Room**.
4. Choose **Collections** to browse ten coordinated furniture collections. Styles → Show all styles restores the full catalogue. Search includes item, family, collection and category names. Select a style's Restyle button to change the selection or floor after reviewing the count.
5. Select an object and tap the paint roller for **Materials**. Pick one of 12 surfaces and 20 colours. Choose a component or use Individual part and Paint by touch for a single visible detail. Save swatches on this device. The eyedropper copies a finish to subsequent targets. The sliders button adjusts dimensions, rotation, lift, arbitrary colour and lamp brightness.
6. Open **Landscape**. Drag a brush to sculpt terrain, carve water, lay surfaces or scatter trees and flowers. The height grid samples every metre. Use curved paths, driveways, streams, retaining walls and the outdoor catalogue to finish the garden. Sculpting moves outdoor objects with the ground. Buildings remain level, so flatten a building pad before construction.
7. Open **Organise** to toggle pieces or select opposite corners of a rectangle. Group, ungroup, align, space, mirror, rotate, move or copy the selection. Combine parts from **Build → Workshop** to make furniture. Save any selection as a reusable gallery template.

## Gardens on buildings

Keep the magnet on, choose a plant and tap a balcony, deck, terrace, floor or flat roof. In **Interior**, choose the storey first. Plants stay on the selected level while you browse. Small pots also snap to tables. New plants can shrink to fit a balcony or the space beneath a ceiling. Turn off the magnet for free placement.

For a larger garden, choose **Garden → Plant a garden** and tap the surface. You can also select the surface and choose **Garden**. Add grass alone or a planted border in one of four styles. **Wildflowers** and **Fern garden** add flower beds and foliage. **Kitchen garden** includes herbs and vegetables. **Courtyard** uses leafy pots and succulents. On pitched or glass roofs, the menu explains that choosing a layout converts the roof to a flat green roof. One undo restores the original roof and removes the new planting.

Each plant is individually editable. With the magnet on, moving or rotating the surface takes its plants along. Resizing the surface adjusts their spacing. **Remove grass** restores the underlying finish and keeps the plants. Covered plants stay sheltered from weather. Rooftop plants disappear with the roof in Interior view.

A grass finish uses no placement slots. Each new plant counts as one piece. Applying a layout uses a single undo step and the existing `garden` analytics event, with no design data.

## Luxury

The diamond tab adds 48 pieces. Choose **Luxury → Signature** for a furnished room or court. Each suite is a single movable, paintable assembly. Select **Focus** to frame the whole room. **Fitness**, **Motor club**, **Nightlife** and **Retreat** offer 32 individual pieces for custom layouts. Pick the four-car garage for an instant collection, or the showroom garage for four empty bays. With the magnet on, each vehicle snaps to the nearest bay. Group your cars with the showroom before moving them together.

Place the glass elevator, select **Ride elevator** and choose a destination. Adding a stop places another cabin at the same coordinates and takes you into the first-person view at that floor. Each stop counts as a piece and can be undone. Leave room for the 2 × 2 m cabin at every destination. The editor leaves existing floor slabs intact. The ride changes floors directly.

Select compatible pieces or open **Studio → Relax** to roll the bowling ball, reset the pins, open garage doors, start the disco lights and music, switch the cinema screen, start the helicopter rotor or enjoy the spa. The sports courts, gym equipment and vehicles are for designing the property. Bowling is a repeatable animated strike. Reduced motion shows the result immediately. The mixer, focus and mute settings apply to the new sounds.

Luxury placements use the registered build action in home_design and the existing placement record. Using an installed feature does not award extra placements. Room choice, controls, coordinates and finishes stay out of analytics.

## Household

Open **Household** from the people button or **Studio**. Each plot has room for 12 residents and pets in total. An empty household offers three ready-made groups. You can also add people or pets individually, select a portrait to change their name, appearance or personality, or choose **Move out**. The eye follows one household member. Drag to orbit, zoom to look closer and close the name banner to return to building. Everyone chooses their own actions.

Try placing a sofa facing a TV, leaving space along the edge of a swimming pool, or adding a pet bed. People chat, offer treats and pet their companions. Pets explore, play together or follow someone around the house. Interests, weather and the time of day influence activities. Connect rooms with doors and floors with stairs or elevator stops. Leave clear paths around furnishings. The simulation estimates clearance, so very tight or overlapping builds can block access.

New games start with households at Rosehill Cottage and the Lake House. Meadow Plot and previously saved homes keep their original occupants, including pets chosen under **World**. Editing the household brings those pets into the same list. The household is saved with its plot, including names in shared files, so consider using nicknames. Activities and positions start fresh when you reopen a home. Household edits and routines award no placement points and send no household details or activity events to analytics.

## Weather and daylight

Select the sky icon to see the current time, conditions, sunrise, sunset and next forecast. **Pause clock** holds the light at the current minute. The four lighting presets also hold time. In **World & weather**, choose a 3, 8 or 18 minute day, move the time slider, then choose **Apply world**. Summer brings earlier sunrises and longer evenings. A new plot starts with an eight-minute day and automatic weather.

Choose **Automatic** for passing showers, thunderstorms, rainbows, mist, snow, high winds and snowstorms. Try winter or the mountains for more snow. Choose a specific weather setting to keep that instead. Rain darkens the ground and ripples water. Snow builds up and thaws on the lot, garden and roofs. Open windows close temporarily in rough weather. Lamps brighten in storms and at dusk, and indoor lighting dims late at night. Individual lamp settings take priority.

Provide connected rooms, beds and pet beds for the household. In bad weather swimmers leave the water and residents and pets seek shelter. Bedtimes vary with age. If beds are busy, residents look for seats or a quiet spot. The simulation treats floor pieces as shelter, including uncovered decks, and needs a reachable path. Weather never damages a build.

Each plot saves its chosen starting time, speed and weather mode. Reopening a home starts a fresh forecast and resets temporary effects. Weather and time advance while you play. Menus and focus loss pause them. Reduced motion suppresses flashes and flying particles. The effects slider controls wind, rain and thunder. Applying world settings uses the existing landscape action. The forecast, clock ticks and household reactions create no analytics events, placement records or automatic save writes.

## Controls and relaxation

- Drag to orbit, scroll or pinch to zoom. Shift-drag, right-drag, two fingers, pan mode and arrow keys pan. The plan icon looks straight down. The focus icon resets the camera.
- Choose a piece, then tap to place repeatedly. Press Escape or close the floating controls to finish. R rotates, G toggles snap and Ctrl/⌘ Z undoes a change. Add Shift to redo. History keeps up to 400 edits on the open plot until reload or a plot switch.
- **Studio → Relax** lists activities around the property. Choose a spot to jump there or use **Free walk** to explore on foot.
- **World** also controls the location, season and an extra dog or cat. Music and sound effects start after a gesture. The mixer and mute are device settings.
- **Photography** controls field of view, focus distance, blur and exposure. Capture a PNG at screen width, 1,920 or 3,840 pixels wide, subject to a 4,096-pixel long edge. Add views from different positions to create a camera path. Fewer than two views create an orbit. Play it back or record a silent video in browsers supporting canvas capture and MediaRecorder. Video uses the 3D canvas at viewport resolution. The overlay particles and controls stay out of the video.

## Smart placement

The magnet starts on and remembers your preference on this device. Press M or tap it to toggle. Hold Alt to release it temporarily. The grid (G) is independent. A ring marks the joint and reports the length in metres. Tap the end of a wall or fence to continue it, or rotate with R and connect a corner. Draw & build also catches wall ends, square corners and the first point in a room.

Place furniture against a wall or beside another piece. Tap a table or counter with a small decoration to rest it on top. Moving, rotating or resizing a table carries supported objects with it. Select a piece and use the down arrow over a line (End) to set it on the surface, or Shift and the arrow keys to nudge it 5 cm. On touchscreens drag the preview to position it before releasing. Snapping uses approximate footprints, so turn off the magnet to nest furniture, overlap decorations or build a custom arrangement. Manual lift is available in the size editor.

## Rivers and mountains

Open **Sculpt** in Garden or Landscape, or choose **Studio → Landscape**. Set the width and depth of a river or the size of a mountain. Draw rivers, ridges and canyons with successive taps, check the preview, then choose **Finish**. Use **Back** to adjust a bend. Mountains, lakes, hills, terraces and islands take a single tap. The default protection keeps existing ground-floor walls and floors level. Each feature makes one undo step. Smooth or paint the same terrain with the regular brushes. The original height field stores the result, so these features use no catalogue slots.

Completed landscape edits reuse the existing landscape action in home_design. Placement keeps its category action. Previews, magnet state, joint coordinates, measurements and terrain choices send no new analytics events.

## Save boundaries

Each 40 × 40 m plot supports 1,200 pieces and a 171,000-character serialized design. Highly detailed custom finishes can reach the serialized limit first. Each additional slot has the same independent building limit. The original 256 IDs remain valid. There are 64 additional standalone pieces and 2,000 procedurally built furniture and decor designs across ten styles, forty families and five formats. The Luxury collection occupies IDs 2320 through 2367. Never renumber saved IDs.

**My gallery** stores explicit snapshots and reusable templates for the current profile in this browser's IndexedDB until removed or browser storage runs out. These local copies are separate from autosaves, stay on this device through a plot reset and can be deleted individually. A comparison renders a saved design and the current plot from the same angle. Restoring a snapshot can be undone. To share, choose **Share a home**. The browser offers its native file picker or downloads a Haven JSON file. The recipient opens **My homes → Import plot** and confirms which plot to replace. Only the selected plot and file version are exported. A new copy belongs to its recipient.

## Development

The authored static modules live in dist. Run `npm run engine` after changing src/engine.js. Run `node scripts/render.mjs` to generate ten catalogue sheets and the arcade cover from real models. The `--cover` option refreshes the original sheet and cover. Use `--luxury` to render just the last sheet. Retain the Three.js and Nunito licences. Keep the server contract in functions/src/contracts/haven.js and the game copy dist/contract.js byte-identical. Deploy server support before releasing the client and updated arcade listing.

Run `npm test` and `npm run check` in this workspace. With the local demo arcade running, run `npm run test:browser`, `npm run test:studio` and `npm run test:cloud`. Set ARCADE_TEST_URL for a non-default port. The account browser suite uses port 4174 for its own independent test server.
