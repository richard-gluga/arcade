# Breaktide

An original six-button fighting game by Open Slop Arcade. Start with twelve fighters. Win six trophies and defeat Regent to complete the 19-fighter roster. Fight across eleven arenas.

## Play

**Try the new sprites.** Choose any fighter to see the changes to the layered 2D art. In Practice, choose Flint as player one to see his rendered sprite frames. On desktop run `./games/breaktide/run.sh -- --flint --quality=full` to start against Rook. Walk in and press **O** for a heavy punch or **L** for a high kick. Press **Space** for Red Horizon. Try Pause → Dummy → Spar to test defense and knockdowns.

**Inspect a pose.** In Flint’s Practice match, press **Esc** or **Start** to see an enlarged view of the current sprite, the action and the frame number. Resume to continue on the same tick.

Run `./games/breaktide/run.sh` from the repository root with Godot 4.8 installed. It starts the OpenGL Compatibility preview with Light effects. Use `./games/breaktide/run.sh -- --quality=full` for all the effects on OpenGL or `./games/breaktide/run.sh --full` for Vulkan Mobile with the saved setting. The first-launch Mobile default is Full. On a phone, connect a gamepad or keyboard.

A new game opens on Mako against Brass. Move left or right to pick a fighter. Tab or Select opens the highlighted fighter’s move list. Press Up from CPU Duel for [Tournament](#tournament). Press Down to cycle through Local VS and Practice. In those modes and CPU Duel, confirm your fighter, choose a rival and confirm again to preview stages. In CPU Duel the second selection also lets you pick a difficulty. First to two rounds wins. A draw repeats the fight with the score unchanged. Practice provides unlimited Surge and automatic health recovery after a combo. Pause to set the dummy to stand, block, guard low or spar.

| Action | Keyboard | RG477V | Xbox |
| --- | --- | --- | --- |
| Move, jump or crouch | WASD or arrows | D-pad or left stick | D-pad or left stick |
| Punch from light to heavy | U I O | Y X L1 | X Y LB |
| Kick from light to heavy | J K L | B A R1 | A B RB |
| Throw up close | U + J | Y + B | X + A |
| Surge at full meter | Space | L1 + R1 | LB + RB |
| Confirm | Enter | B | A |
| Move list | Tab | Select | View |
| Pause or back | Esc | Start | Menu |

Press O or the left shoulder on fighter select to change pad lettering. Pause also lets you change labels, effects, shake and music. The game saves preferences and your wins against the CPU locally. Losing focus pauses the bout. Quitting ends it.

In Local VS, use two gamepads or use WASD and the regular keys for player one with arrows and the numeric keypad for player two. Keypad 4 5 6 punch, 1 2 3 kick, 7 8 9 perform specials, and 0 activates Surge. For a mixed match with one pad, use the keyboard to confirm the first fighter to give the pad to player two.

## Tournament

1. Press **Up** from CPU Duel and pick a fighter. Confirm with **Enter**, **B** on RG477V or **A** on Xbox. Choose a difficulty with left or right and confirm to begin.
2. Beat five different challengers, first to two rounds each. Follow the gold frame from Lantern Quay through Neon Koi, Aurora Pass, Sky Armada and Cinder Forge. Blue WIN markers track your victories.
3. Face **Regent** at Moonveil Keep. He starts the match with half a Surge bar. Win to unlock him permanently on this local profile. Confirm on the champion screen to select him immediately. Both players can pick him in any mode that supports two players. His regular form starts with the same meter as other fighters.

Rookie steps up to Contender for the final. Contender opens with a Rookie, then four Contenders and an Ace boss. Ace uses Ace opponents throughout. All three levels award the same unlock. Replay as Regent to face his alternate costume in the final.

**Continue and retry** as often as you like. A checkpoint remembers your fighter, level, opponents and next bout. It saves the win on the deciding hit. Pause and choose **Save and exit** to return to fighter select. After quitting, confirm the preselected fighter and choose **Continue** to restart the unfinished bout from round one. Other modes leave this progress intact.

**New run** appears on a saved ladder. Use O, L1 or LB to draw new opponents, or choose a different fighter at Tournament select. You can back out safely until you confirm **Replace save**. Titles and the roster unlock survive a new run.

## Trophy Trials

Choose **Tournament** and confirm a fighter. On the ladder press **I** on the keyboard, **X** on RG477V or **Y** on Xbox. Browse with left and right, then confirm a one-round side battle. Win and meet its goal in the same round. The tracker between the Surge bars shows your progress. A blocked hit does not count.

| Rival | Opens after | Trophy | How to win |
| --- | --- | --- | --- |
| Zeph | Available immediately | High Flyer | Land a rising special. Try E up close. |
| Coral | Bout 1 | Triple Threat | Land a combo of three or more hits. Try light punch, medium punch and a rising special. |
| Crag | Bout 2 | Heavy Lift | Land a throw. Press light punch and light kick together at close range. |
| Luma | Bout 3 | Moon Strike | Hit with a Surge. You start with a full gauge. |
| Briar | Bout 4 | Evergreen | Keep at least 40% of your health. Block Root Sweep low. |
| Hex | Bout 5 | Speed Run | Win in 20 seconds or less on the fight clock. |

Your best tournament run determines which rivals you can challenge. A previous title opens all six. Try them in any order, retry without losing progress, or return to the ladder with Back. Each trophy permanently unlocks its fighter on this profile. Press O, L1 or LB on an earned trophy to try that fighter in Practice. The main tournament checkpoint is unchanged.

## Choose a stage

After locking in both fighters, use left and right to browse the live previews. Press **O** on the keyboard, **L1** on RG477V or **LB** on Xbox for a random pick. Confirm to fight or go back to change your rival. The game remembers the last arena you confirmed. New profiles start at Lantern Quay.

Use **Pause → Change stage** to resume the current fight in another location. Both players keep their positions, health, combos, meter and score. Back cancels the preview. After a match, **Rematch** keeps the same arena and **Change stage** lets you play the same matchup somewhere else.

| Arena | Setting and motion |
| --- | --- |
| Lantern Quay | The original sunset pier with drifting maple leaves and sparkling water |
| Neon Koi | A rooftop below a holographic fish, with rain and spreading puddle rings |
| Aurora Pass | A frozen mountain pass under northern lights, with snow kicked up on landing |
| Cinder Forge | A foundry with glowing iron, flying embers and a pulsing furnace |
| Petal Gate | A lakeside shrine framed by falling cherry blossoms |
| Abyss Station | An underwater window onto a whale shark, schooling fish and rising bubbles |
| Sunken Dynasty | A desert terrace by the pyramids, with gusts of sand |
| Sky Armada | An airship landing strip above the clouds, with small aircraft flying in formation |
| Moonveil Keep | A castle in moonlight, with circling bats and drifting fog |
| Titan Grove | A jungle ruin with fireflies and a giant machine whose eye still glows |
| Carnival Hill | A beachside plaza with mosaic waves and falling confetti |

The artwork and effects are cosmetic. All stages have the same playable width, hitboxes and timing. Watch the [20-second tour](store/trailer.mp4) or run `./games/breaktide/run.sh -- --tour --quality=full` for a looping exhibition. Press Esc or Start to quit the exhibition.

## First combo

Start Practice as Flint. Walk into close range. Tap U, then I as the jab lands, then E when the second hit connects. Look for a three-hit count and a rising finish. The game remembers attacks for seven simulation frames and accepts input during the impact freeze. A double-tap during the freeze carries into the first unfrozen tick. Attack buttons and jump take priority over a pending dash. You can cancel a connected normal into a stronger normal or a special. Spend a full gauge on Surge.

Hold away from the rival to block. Down-back blocks lows. Stand to guard jumping attacks. Double-tap forward as a projectile approaches to dash through it. This works against ordinary shots, so watch for a rival switching to a punch or a Surge. Forward and back reverse after you cross sides. Try a crouching heavy kick for a knockdown.

| Motion facing right | Keyboard shortcut | Action |
| --- | --- | --- |
| ↓ ↘ → and punch | Q | Projectile |
| → ↓ ↘ and punch | E | Rising attack |
| ↓ ↙ ← and kick | R | Rush |
| ↓ ↘ → ↓ ↘ → and punch | Space | Surge |

A missed rising attack leaves you open as you land. If you’re pinned in a corner by repeated jabs, hold back after the first hit. Multi-hit specials build meter according to their damage, and a Surge spends the entire bar. See the [roster playtest](BALANCE.md) for the changes and matchup results.

The quarter-circle motions also accept a quick roll through the two cardinal directions. A double tap down and a punch gives another way to perform the rising attack.

| Fighter | Projectile | Rising attack | Rush | Surge |
| --- | --- | --- | --- | --- |
| Flint | Sun Cannon, a straight fireball | Burning Mast | Cinder Heel, a double kick | Red Horizon |
| Rill | Rip Current, a low wave | Riptide | Reef Slide, a low sweep | Great Deluge |
| Rook | Iron Bell, a short-range shock | Sky Hammer | Breakwater, an armored charge | Landslide |
| Nyx | Twin Stars at two heights | Black Needle | Phase Shift, invulnerable on approach | Nightfall |
| Kite | Gale Disc, a rising arc | Skyhook | Pinwheel, an overhead kick | Eye of the Storm |
| Vex | Foxfire, a weaving flame | Ghost Fang | Raking Claw, a double strike | Nine Lives |
| Mako | Sky Cutter hits again on return | Jet Stream | Backdraft steps back before the kick | Tailwind |
| Brass | Depth Charge sinks, then fires | Ballast Lift | Hull Clamp grabs through a guard | Crush Depth |
| Peony | Petal Fan spreads across three heights | Ribbon Lift | Silk Wheel kicks overhead | Full Bloom |
| Volt | Amp Spark accelerates | Live Wire | Short Circuit slips through shots | Overdrive |
| Sumi | Ink Seal absorbs a regular shot | Rising Reed | Still Water counters an early melee hit | Final Stroke |
| Taiga | Ice Fang bounces off the pier | Snow Break | Wild Pounce leaps into an overhead strike | Avalanche |
| Regent | Undertow dips then rises | Crown Break, a two-hit launcher | Royal Charge strikes twice | King Tide, a four-hit advance |
| Zeph | Dive Feather sinks as it flies | Updraft | Talon Dive leaps overhead | Jet Flock |
| Coral | Air Pearl grows as it floats | Reef Hook | Drum Roll delivers three punches | Riptide Rush |
| Crag | Fault Line hits low at short range | Stone Horn | Ram Wall absorbs a hit late in the windup | Caldera |
| Luma | Twin Moons cross in flight | Halo Lift | Veil Step slips through ordinary shots | Total Eclipse |
| Briar | Thorn Seed climbs after rolling | Wild Vine | Root Sweep hits low | Overgrowth |
| Hex | Bit Skip moves in bursts | Overclock | Frame Shift stalls between hits | System Crash |

Try Mako’s Sky Cutter from midrange. Follow it in and attack as it comes back. As Sumi, start Still Water just before a punch lands. A throw beats the counter. Taiga can throw from a little farther away than anyone else.

## Visual brief

In the opening exchange, read the two guards first, the stretch of boards between the fighters second and the opposing life gauges third. Aim for the decisive anticipation poses of a hand-inked arcade fighter and the hard edge light of a sunset anime film. Use this game's neutral, rising strike and projectile clash frames as the visual references for further work.

Lantern Quay is the visual reference for the new stages. A molten sun against blue peaks lights the fighters from behind. Use blue-black contour ink, sharply grouped cel shadows, a bright strip on the upper edges and big cuffs and shoes. Repeat the tapered crest of a wave in hair, belts, attack trails and the slant of the heavy italic type. Moving cloth follows the hips, then overshoots on impact. Avoid a constant haze of glow around idle players.

For the second six, pair an unmistakable silhouette with a distinct projectile. Mako’s goggles and long scarf echo the arc of her cutter. Brass carries a round lamp and a toothed depth charge. A folding fan and pink petals signal Peony’s range. Volt fights behind bright gloves and a zigzag spark. Sumi wears a string of beads and draws expanding rings of ink. Taiga has a striped tail and a six-point ice crystal. Two costumes per fighter keep mirror matches readable.

For Tournament, frame the next opponents against their arena and show all six rivals beneath them. Gold marks the current stop, with a word and a raised card to distinguish it without color. Echo the diamond on Regent’s horned mask in his breastplate, Undertow and the champion’s crown. Separate the red mane, gold armor and cape from Moonveil Keep’s violet sky. Keep the boss label between the Surge bars during play.

Use two centered rows of portraits for the expanded roster. Keep each locked fighter visible behind a gold padlock. Repeat the gold trophy on completed trials and pair every objective color with text. Emphasize Zeph’s wing feathers, Coral’s gloves, Crag’s horn, Luma’s halo, Briar’s leaf armor and Hex’s visor. Echo those shapes in their strikes.

At 1280 × 960 keep life, portraits and clock in the upper 150 units, feet near 790 and charge in the bottom 90. Standing figures should span roughly 360–440 units. Keep the middle clear for a leap and reserve the outer edges for scenery. At 1920 × 1080 open the view horizontally without changing reach or the allowed separation. Use a painted backdrop, custom articulated animation with key poses for guard, footwork, air, strikes, recoil and falls, plus reusable light and spark shapes.

Read the push from the floor through the belt, ribs and shoulders before the striking limb extends. Give the ribs and hips different angles. A trailing hand should keep moving when the lead hand stops. Keep the head focused on the rival through a turn, with a shorter recoil than the shoulders. Use a planted boot as the reference for weight, a bent knee for takeoff and a short compression on landing. Avoid straight swings around a fixed waist and visible seams through the elbows or knees.

For the move animation, start with a readable weight shift. Chamber the knee before a kick, turn the shoulders into a cross and fold the leg on recovery. Give the active attacker priority over the defender at close range. Swing trails behind the silhouette, then put the contact flash above it. Keep a block hollow and a grab ringed so players can recognize the outcome without reading a label. Reserve the widest streaks for Surges. Use the fighter’s last four ticks of movement for afterimages and the shot’s own path for its wake.

Target 60 simulation ticks and 60 displayed frames per second. Preserve timing, silhouettes, contact shadows, attack shapes and HUD at every setting. Thin decorative particles and reflections first. Review idle spacing and a full-power exchange at both aspect ratios before expanding the cast.

See [stage art and prompts](STAGES.md) for the ten new environments and [artwork and audio notes](ARTWORK.md) for the generation prompts, licenses, animation technique and source for the texture atlas.

### Flint prototype

The [editable source and export guide](authoring/flint/README.md) accompanies the [Blender project](authoring/flint/Flint.blend). Use the shoulder crossing the chin and the sash carrying through a frozen punch to judge motion. Compare the same attack with the original renderer using the commands below. Keep combat-time sampling and effects landmarks together so both quality levels show the same contact.

## Sprite-only release in 0.9.1

The game uses 2D images in every mode. The Blender scene and offline tools stay in the authoring folder for future sprite revisions. The runtime model, shaders and live comparison have been removed. The headless suite passed 4,220 checks including the Practice menu, sprite frame selection, hit timing, Tournament progression and all 361 CPU pairings.

## Sprite movement in 0.9.0

The original layered art covers all 19 fighters, including Flint outside the player one Practice slot. The shoulders and wrists now move independently. Look for the back heel lifting as a straight goes out, the knee leading the boot and the different arcs on attack and recovery. During a hit, the head and clothing follow through while the striking hand or foot holds its position. Move timing, controls, damage and match rules are unchanged.

Flint in Practice defaults to 760 rendered frames from the editable rig, with 40 new drawings to start a stride or plant the feet. Rebuild the 25 texture pages from [the authoring guide](authoring/flint/README.md). All 31 actions are editable in the Blender project.

Godot 4.8 passed 4,258 headless checks, including the planted foot, chambered knee, wrist rotation, shoulder motion, hit stop and all 361 seeded CPU matchups. The largest discrepancy between a projected bone and its rounded sprite landmark was 0.71 logical pixels across 3,800 samples. Disabling key removal in the model importer keeps that error below one pixel.

### Desktop review for 0.9.0

With the HUD visible, checked guard, heavy punch, high kick and Red Horizon at 1280 × 960 and 1920 × 1080 in Full and Light on Godot 4.8 Vulkan Mobile via Mesa llvmpipe. The silhouettes and timing match at both levels. Light reduces reflections and trailing effects. On OpenGL Compatibility at 1280 × 960 Full, reviewed walking, jumping, attack and recovery clips and the heavy punch, high kick, rush and rising specials for all 19. The comparison video uses fixed 60 FPS captures with matched inputs.

For timing, the desktop ran CPU sparring on Lantern Quay with the HUD visible at 1280 × 960. Godot 4.8 used OpenGL Compatibility on Linux via Mesa virgl on Radeon 780M. The target was 60 FPS with 100% scale and fixed quality. Each run counts 1,200 engine frame intervals after a 90-frame warm-up. Misses count intervals over 16.67 ms and the last column records the longest sequence of misses. A run can average close to 60 FPS and still show individual stalls. These are desktop measurements. Device presentation timing, thermals and physical RG477V play remain unverified.

| Fighter art | Effects | Mean FPS | Median ms | p99 ms | Worst ms | Misses | Longest streak |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Layered roster | Full | 59.53 | 16.64 | 34.15 | 46.56 | 585 | 5 |
| Layered roster | Light | 59.86 | 16.69 | 27.45 | 43.92 | 609 | 7 |
| Practice sprites | Full | 59.84 | 16.66 | 26.75 | 50.09 | 593 | 7 |
| Practice sprites | Light | 59.33 | 16.68 | 33.43 | 72.06 | 604 | 10 |
| Practice sprites, repeat | Full | 60.00 | 16.64 | 21.39 | 32.73 | 585 | 6 |
| Practice sprites, repeat | Light | 59.92 | 16.67 | 23.30 | 44.04 | 603 | 6 |

### Review commands

For matched HUD screenshots, set `CAPTURE_DIR` to an existing absolute directory. From the game folder run the following. Pass `--original` after the argument separator to compare with the layered fighter. Choose a different capture folder for each run.

```sh
./run.sh --headless --import
./run.sh --headless --audio-driver Dummy --script tests/check.gd
./run.sh --full --resolution 1280x960 --script tests/flint.gd -- --quality=full
./run.sh --debug --resolution 1280x960 --audio-driver Dummy --script tests/profile.gd -- --flint --quality=full
```

## Verification for 0.7.0

* The headless suite passed 4,163 checks. New coverage includes region bounds, all 28 animation clips, standing, crouching and airborne contact, special strengths, landing, pinned gloves and boots during impact, and restoring the original renderer outside Practice.
* In a temporary copy of the Blender file, changing the right forearm at Heavy frame 12 changed the punch image while frames 11 and 13 stayed byte-identical. Five sampled poses rendered identically in reverse clip order. The master file's checksum stayed the same.
* Reopening the saved Blender file and running the export again produced byte-identical PNGs and frame data for 720 frames in 24 pages. The 7/8-scale sheets occupy approximately 91 MiB in ASTC or BPTC block storage, down from 361 MiB of uncompressed RGBA. These estimates cover sprite data only. Pages load when entering Practice with Flint as player one.
* With the HUD on, reviewed guard, heavy punch, high kick and Red Horizon at 1280 × 960 and 1920 × 1080 in Full and Light on desktop Vulkan Mobile with Mesa llvmpipe. On OpenGL Compatibility with Mesa virgl on Radeon 780M at 1280 × 960 Full, checked footwork, jumps, contact, crouching sweep, launch and rushing attack, and compared two takes of the same inputs. RG477V hardware testing is pending.

From the game directory, set `CAPTURE_DIR` to an existing absolute directory and use the following review commands. For a comparison recording, append `--original` after the user arguments and choose a different movie path.

```sh
./run.sh --headless --audio-driver Dummy --script tests/check.gd
./run.sh --full --resolution 1280x960 --script tests/flint.gd -- --quality=full
./run.sh --debug --resolution 1280x960 --fixed-fps 60 --write-movie "$CAPTURE_DIR/flint.avi" --quit-after 690 --script tests/flint.gd -- --quality=full --reel
./run.sh --debug --resolution 1280x960 --audio-driver Dummy --script tests/profile.gd -- --flint --quality=full
```

### Desktop timing for 0.7.0

Godot 4.8, OpenGL Compatibility, Mesa virgl on Radeon 780M, 1280 × 960, VSync off, 60 FPS cap, dummy audio. For each run the CPU controlled both fighters in Practice. Each row covers 1,200 intervals after 90 warmup frames. Append `--original` to the profile command for the original renderer and change `--quality=full` to `--quality=light` for Light. A miss counts any interval over 16.667 ms, including small deviations around the frame cap. Both renderers occasionally took longer than two frames. The fixed-rate comparison movie shows animation timing and cannot measure real-time frame pacing.

| Renderer | Effects | Mean FPS | Median ms | p99 ms | Worst ms | Misses | Longest streak |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Original | Full | 59.05 | 16.74 | 35.96 | 66.89 | 628 | 6 |
| Sprites | Full | 58.06 | 16.69 | 42.60 | 79.84 | 603 | 5 |
| Sprites | Light | 59.00 | 16.64 | 38.18 | 64.99 | 587 | 5 |

## Verification for 0.6.0

The 4,093 checks include all 19 fighters walking forward and backward, taking off, landing and recovering from heavy attacks. A planted boot must stay within 0.01 logical pixels between steps. Checks on 437 attack sequences cover limb visibility during folds, extension at first contact, hit freeze and return to guard. The tournament, trophy, input and combat checks still run in the same suite.

For a repeatable animation review, set `CAPTURE_DIR` to an existing absolute directory and run this from the game folder.

```sh
./run.sh --debug --resolution 1280x960 --fixed-fps 60 --write-movie "$CAPTURE_DIR/flow.avi" --quit-after 690 --script tests/flow.gd -- --quality=full
```

The four exchanges use the same inputs each time with camera shake off. The recording covers footwork, a heavy punch and high kick, an air attack, a rush, a combo, a launcher, a Surge and a knockdown. On Linux desktop with Godot 4.8, reviewed the sequence, the timing of Flint’s attacks and contact sheets for all 76 specials and Surges on OpenGL Compatibility at 1280 × 960 Full. Also checked the trial HUD, selector and unlock screens at 1280 × 960 Light. On Vulkan Mobile with Mesa llvmpipe, reviewed the HUD in stance, high kick and Surge scenes at both 1280 × 960 and 1920 × 1080 using Full and Light.

The ten-stage desktop tour used the same setup and interval measurement as the [earlier timing run](#desktop-timing-for-032). A miss counts any interval over 16.667 ms, including small fluctuations around the frame cap.

| Effects | Frames | Mean FPS | Median ms | p99 ms | Worst ms | Misses | Longest streak |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Full | 1,200 | 60.02 | 16.67 | 19.69 | 24.00 | 609 | 7 |
| Light | 1,200 | 60.00 | 16.69 | 17.69 | 25.31 | 674 | 8 |

Physical RG477V performance and control feel remain unverified.

## Test commands and previous reviews

* Run `./games/breaktide/run.sh --headless --audio-driver Dummy --script tests/check.gd` for the full suite using temporary save profiles covering all fighters, motions in both directions, simulated controller events, dual inputs, shortcuts, collision, combos, a rematch, saves, stage selection, the tour, changing stages while paused, projectile deflection, corner escapes, rising attacks at all strengths and all 361 seeded CPU pairings. Pose checks follow 437 standing, crouching and airborne attacks through startup, contact, hit stop and recovery. Input checks include quick press-and-release chords and buffered double-taps.
* The checks include a full CPU playthrough using the live game loop. Mako won six bouts in ten attempts. A second pilot used Volt to earn all six trophies in reverse order, then resumed the original Regent fight. Separate tests force round timeouts to check draws, retries, interrupted runs, save compatibility, changing fighters, unlock timing and a post-relaunch mirror match.
* See the [roster playtest](BALANCE.md) for results from 36,936 matches and repeated inputs with the new fighters.
* In 0.5.0, used `tests/trials.gd` on Linux desktop with Godot 4.8. Inspected the roster, trial board, unlock and live objective HUD at 1280 × 960 and 1920 × 1080 on Vulkan Mobile with Mesa llvmpipe, Full and Light. Checked all 24 new specials and Surges at 1280 × 960 Full and the trial screens and HUD on OpenGL Compatibility at 1280 × 960 Light. Physical testing remains pending.
* In 0.4.0, for the tournament capture sequence, use `./run.sh --resolution 1280x960 --script tests/cup.gd -- --quality=full` with `CAPTURE_DIR` set as below. The review bypasses profile reads and writes. On Linux desktop with Godot 4.8 Vulkan Mobile and Mesa llvmpipe, checked the ladder, boss fight with HUD and champion screen at 1280 × 960 and 1920 × 1080 with Full and Light effects. Also checked those views at 1280 × 960 with Light effects on OpenGL Compatibility. Inspected the locked and unlocked selector, move list, mirror costumes, Surge close-up and save replacement warning at 1280 × 960 Full.
* For captures, set `CAPTURE_DIR` to an existing absolute output directory. From the game folder run `./run.sh --resolution 1280x960 --script tests/review.gd -- --quality=full --stages`. Repeat with `1920x1080` and `light`. The harness captures a fixed sequence without advancing wall-clock gameplay. Omit `--stages` for the character and control review.
* For the move review, substitute `tests/motion.gd` for `tests/review.gd` and `--roster` for `--stages`. Add `--specials` to limit the run to the 76 specials and Surges. Use `--timing` instead of `--roster` to follow Flint’s attacks at six points in each animation. Use `--highlights` for a shorter review including right-side attacks, guard and air contact.
* In 0.3.2 on Linux desktop, inspected all 132 standing move frames with the HUD on OpenGL Compatibility at 1280 × 960, Full. On Vulkan Mobile with Mesa llvmpipe, reviewed the 48 specials and Surges across Lantern Quay and Neon Koi at 1280 × 960, Full. Checked the standing pair, charge, guard, sweep, air kick, launcher, moving shots and Surge overlap with the HUD at both 1280 × 960 and 1920 × 1080 on Full and Light. Light omits the translucent trailing fighter and keeps the core special effects, hit sparks and projectile paths.
* For 0.3.1, reviewed the move list, ready stances, Peony deflecting Sun Cannon, Volt landing all three hits of Live Wire, the Tailwind cut-in and its impact with the HUD at Lantern Quay. Checked Full and Light at 1280 × 960 and 1920 × 1080 on Linux desktop with Godot 4.8 Vulkan Mobile on Mesa llvmpipe.
* In 0.3.0 on Linux desktop with Godot 4.8 Vulkan Mobile on Mesa llvmpipe, checked the stage chooser, standing pairs and Surge impacts with the HUD at 1280 × 960 and 1920 × 1080 on Full and Light. Reviewed melee contact at 1280 × 960 and camera travel to the arena edges at 1920 × 1080. The landmarks remain recognizable under the HUD. Light keeps all artwork and reduces decorative particles, glints and afterimages.
* The trailer shows one two-second exchange in each of the ten new stages, captured at 1280 × 960 in OpenGL Compatibility with Full effects and a fixed 60 FPS, then encoded at 960 × 720 and 30 FPS. Each side opens with a scripted input and CPU play takes over. Use `--showcase` for the three original exhibition pairings on Lantern Quay or `--demo` to watch a continuous match.

### Desktop timing for 0.3.2

Ran the ten-stage tour on Linux desktop with Godot 4.8 OpenGL Compatibility, Mesa virgl on Radeon 780M, 1280 × 960, VSync off, a 60 FPS cap and dummy audio. From the game folder run `./run.sh --debug --resolution 1280x960 --audio-driver Dummy --script tests/profile.gd -- --tour --quality=full`, then repeat with Light. Each sample tracks engine update intervals after 90 warm-up frames, separately from screenshots. A miss is any interval over 16.667 ms, including normal scheduling variation around the cap.

| Effects | Frames | Mean FPS | Median ms | p99 ms | Worst ms | Misses | Longest streak |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Full | 1,200 | 60.00 | 16.70 | 18.11 | 21.22 | 651 | 8 |
| Light | 1,200 | 59.46 | 16.69 | 17.83 | 224.89 | 667 | 7 |
| Light repeat | 1,200 | 59.55 | 16.67 | 17.87 | 187.98 | 608 | 6 |
| Light repeat | 1,200 | 60.00 | 16.69 | 17.98 | 28.84 | 653 | 8 |
| Light, three consecutive tours | 3,600 | 60.00 | 16.68 | 17.71 | 19.73 | 1,908 | 9 |

Two long stalls occurred in separate Light passes, at Petal Gate on tick 384 and Sky Armada on tick 807. Neither reproduced in the third pass or the 60-second run. For the longer run the same profile script sampled three loops in one session. A separate process also watched for scheduling gaps above 35 ms during that run and saw none. The cause of the two stalls remains undetermined.

Physical RG477V verification is pending. These desktop intervals cannot establish display pacing, thermal behavior, pad feel, audio latency or readability at actual handheld size. Input checks used synthetic keyboard and pad events. Two-person playtesting remains pending.

### Android package check

The Android package `com.opensloparcade.breaktide` has version 0.9.1, code 12, arm64-v8a libraries, valid v2 and v3 signatures and no requested Android permissions. The APK contains 25 ASTC sprite pages. It excludes the model, tests, store media and authoring assets. Godot copies the themed icon data into the active `icon.xml` resource. AAPT2 warns about the unused template entry for `themed_icon.xml`. Inspection of the packaged manifest and active icon XML confirmed the foreground, background and monochrome references. This build has yet to run on a device.
