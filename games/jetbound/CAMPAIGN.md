# Two Flashes Home

**Jetbound 2.0** adds nine playable levels after Kite Cove and Sun Strait. These are the original design briefs. See the [build notes](EXPANSION.md) for the finished campaign, changes and route times.

[Illustrated campaign book](../../build/dist/jetbound-campaign.html) · [Printable PDF](../../build/dist/jetbound-campaign.pdf) · [Level design guide](LEVEL_DESIGN.md) · [Concept sheet and prompt](campaign/ART.md)

## The journey

Pip catches the thief and discovers a parent searching for a missing child. Gale Ray stole the harbor's beacon stone to send a signal bright enough for Dot to see through a storm. Pip can take the stone straight home or help Gale get one answer first. Pip turns back for Gale. For once, getting there fast can wait.

![Nine color studies in campaign order, from an orchard to a sunlit beacon](campaign/places.png)

| Level and brief | Act one | Act two | Skill to master | Boss |
| --- | --- | --- | --- | --- |
| [02 · Windbreak Orchard](campaign/02-windbreak-orchard.md) | 03 Fruit Run | 04 Mill Race | Roll to lift a ramp | Marmalade |
| [03 · Lantern Reef](campaign/03-lantern-reef.md) | 05 Pearl Bay | 06 Bell Deep | Choose a lift exit | Bathys |
| [04 · Cinder Line](campaign/04-cinder-line.md) | 07 Ash Spur | 08 Kiln Pass | Transfer between moving cars | Iron Ram |
| [05 · Paper Moon](campaign/05-paper-moon.md) | 09 Fan Alley | 10 Sky Fair | Unfold a route in flight | The Silk Dragon |
| [06 · Rainbell Wood](campaign/06-rainbell-wood.md) | 11 Dew Drop | 12 Bell Root | Choose rebound height | Hushwing |
| [07 · Hourglass Sea](campaign/07-hourglass-sea.md) | 13 Sail Flats | 14 Sand Dial | Skim, then brake | Keelbreaker |
| [08 · Prism Reach](campaign/08-prism-reach.md) | 15 Blue Ice | 16 Star Lens | Switch bridges before jumping | Parallax |
| [09 · Tempest Fleet](campaign/09-tempest-fleet.md) | 17 Mast Walk | 18 Eye Wall | Read moving danger and find shelter | Thunderhead |
| [10 · The Dawn Engine](campaign/10-the-dawn-engine.md) | 19 Halo Rise | 20 First Light | Align rings and deliver the stone | The Last Keeper |

## Story direction

**Two short flashes mean “Where are you?” One long glow means “I'm here.”** Show the exchange in the locket before the first live reply. Let the pause between signals grow as the search gets harder. In the final shot Pip can answer too. Keep the family signal local to a fin, lens or mirror and separate from hazard warnings.

### Continuity

- **Levels 2–4 · The search.** Keep the original theft and four-hit Gale Ray fight. Begin on the grass after Sun Strait. Carry one large winged beacon stone, visually distinct from collectible sunstones. The locket establishes Dot's single lamp. The white kite emblem connects the train to the storm ship.
- **Levels 5–7 · Trust.** Pip returns the stone to Gale willingly. Gale gives it back. From the forest onwards show a shortened red scarf and the matching strip tied around Gale's fin. Keep the round pocket mirror introduced in the desert for the ending.
- **Levels 8–10 · Home.** Show Dot behind the glass, then let the player open the hatch. Give the rescue a quiet beat before showing the cost of the dark harbor. The Dawn Engine is the mechanism inside the original village beacon. Repeat the Level 1 camera angle as the boats turn home.

### On screen

Give each level one skippable eight-second opening in three shots, followed by a short visual handoff at the boss exit. Bridge the two acts through a shared landmark. Use the existing wordless poses and diagonal wipe. Hold the race clock until control returns. Start or Jump skips cleanly. Retries and resumes go straight to play. A direct act selection may replay the opening. Save completion before playing the exit, including the twelve-second final scene.

## Campaign structure

1. **Choose an act.** Pause, highlight row four, move left or right and press Jump. Start the expansion at 03 Fruit Run. Finishing First Light takes you to the harbor ending, then offers a replay from Kite Cove.
2. **Keep the original coast.** The first pair retains its physics, geometry, four-hit Gale Ray encounter and record slots. The registry in `scripts/journey.gd` gives each location two stable IDs and a shared name for its map, painting and cast.
3. **Save the run.** The profile carries the act, course revision, local mechanisms, arena state, records and sound preference. The game commits the result before playing the exit. Loading a completed run opens the result card.
4. **Show the decision.** Each new location has a painted panorama, two lighting treatments and foreground pieces that move with the mechanics. Its second act ends with an encounter built around the same action. Each boss gives a short action cue.
5. **Tell the story.** The game condenses the storyboards into eight-second openings and four-second handoffs. The last scene lasts twelve seconds. Action prompts and results stay outside the wordless scenes.

## Build each level

1. **Prove a short section.** Use the brief's first playable test. Build a safe demonstration, one complete three-way split, a missed landing and a retry flag. Include the HUD, a reactive landmark and one local enemy. Check a normal-speed run before extending the art.
2. **Finish the first act.** Teach the decision, vary its timing, then pay it off with a clear speed section. Keep a ground route, a forgiving middle catch and a faster high route. Use the [measured jump distances](LEVEL_DESIGN.md#jump-distances-and-timing) to size takeoffs.
3. **Finish the second act.** Combine the new idea with an earlier skill, show the boss cue in play, then give the player a flag and an uninterrupted arena. Telegraph every attack, provide a recovery window and support a win with no active power. Give all six boxes a purpose across each act. Place Tide Ride over actual water, including cisterns or rain channels where appropriate.
4. **Join and review.** Add the opening and exit once the locations and actors are stable. Record route times, changed assumptions, art sources and remaining checks. Mark the brief playable only after a complete run from the previous result screen through to its own result and back to chapter select.

## Quality checks

- **Artwork.** Keep the bold silhouettes, limited local colors and strong poses of an 8-bit adventure. Render at native HD with painted distance, clean inked foreground art, animated machinery and local reflections. Give each act a different lighting pass. Build each arch from local materials along the actual wheel path. The paintings are composition references. Leave quiet space behind jumps, enemy tells and the HUD.
- **Movement.** Keep the jump ball, variable jump, braking, six-tap spin dash, controls, hearts, pickups and six powers from Level 1. Maintain the 120 Hz simulation. Preserve time to react at the speed earned. The first pair's routes take about 55–60 s and 77–84 s in automated runs including Gale Ray. Use that scale to start tuning.
- **Playtests.** Use `tests/tour.gd`, `balance.gd` and `playthrough.gd` alongside the original `play.gd`. Prove each route without retries. Target a clean high route over two seconds faster than both alternatives. Recheck repeated jumps at 24 and 36 ticks, with and without automatic rolling. Retry every flag from rest. Test all boxes, active hazards, boss phases, pause, resume and skip. Replay all earlier levels.
- **Handheld.** Check full-detail play at 1280 × 960 and expanded 1920 × 1080, including the busiest collision, an inverted loop and the smallest warning. Aim for 60 FPS on RG477V. Keep desktop artwork review separate from [device measurements](../../dev_notes/RG477V_PERFORMANCE.md). Record actual renderer, quality, pacing and sustained results or mark hardware pending.

## Desktop results

All 60 route replays cleared without retries. All 18 new express runs cleared without damage or a gate stop and beat both other routes by more than two seconds. Each new boss was cleared from the last flag without a power-up at three entry timings.

The original Sun Strait run resumed inside a loop. The desktop run using exported scripts and assets advanced through all 20 results and back to Kite Cove. Full-detail reviews covered both display shapes. Human balance and physical RG477V measurements remain open.

## Maintaining the plan

Edit the individual briefs in `games/jetbound/campaign/`. Run `python3 games/jetbound/campaign/book.py` from the arcade root with the same Python Markdown package used by the level guide. Print the browser edition to PDF with background graphics enabled, page size from CSS and browser headers off. The campaign folder is excluded from Godot imports.
