# Breaktide

An original six-button fighting game by Open Slop Arcade. Start with twelve fighters. Win six trophies and defeat Regent to complete the 19-fighter roster. Fight across eleven arenas.

## Play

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

For the move animation, start with a readable weight shift. Chamber the knee before a kick, turn the shoulders into a cross and fold the leg on recovery. Give the active attacker priority over the defender at close range. Swing trails behind the silhouette, then put the contact flash above it. Keep a block hollow and a grab ringed so players can recognize the outcome without reading a label. Reserve the widest streaks for Surges. Use the fighter’s last four ticks of movement for afterimages and the shot’s own path for its wake.

Target 60 simulation ticks and 60 displayed frames per second. Preserve timing, silhouettes, contact shadows, attack shapes and HUD at every setting. Thin decorative particles and reflections first. Review idle spacing and a full-power exchange at both aspect ratios before expanding the cast.

See [stage art and prompts](STAGES.md) for the ten new environments and [artwork and audio notes](ARTWORK.md) for the generation prompts, licenses, animation technique and source for the texture atlas.

## Verification for 0.5.0

* Run `./games/breaktide/run.sh --headless --audio-driver Dummy --script tests/check.gd` for 3,523 checks using temporary save profiles covering all fighters, motions in both directions, simulated controller events, dual inputs, shortcuts, collision, combos, a rematch, saves, stage selection, the tour, changing stages while paused, projectile deflection, corner escapes, rising attacks at all strengths and all 361 seeded CPU pairings. Pose checks follow 437 standing, crouching and airborne attacks through startup, contact, hit stop and recovery. Input checks include quick press-and-release chords and buffered double-taps.
* The checks include a full CPU playthrough using the live game loop. Mako won six bouts in ten attempts. A second pilot used Volt to earn all six trophies in reverse order, then resumed the original Regent fight. Separate tests force round timeouts to check draws, retries, interrupted runs, save compatibility, changing fighters, unlock timing and a post-relaunch mirror match.
* See the [roster playtest](BALANCE.md) for results from 36,936 matches and repeated inputs with the new fighters.
* In 0.5.0, used `tests/trials.gd` on Linux desktop with Godot 4.8. Inspected the roster, trial board, unlock and live objective HUD at 1280 × 960 and 1920 × 1080 on Vulkan Mobile with Mesa llvmpipe, Full and Light. Checked all 24 new specials and Surges at 1280 × 960 Full and the trial screens and HUD on OpenGL Compatibility at 1280 × 960 Light. Physical testing remains pending.
* In 0.4.0, for the tournament capture sequence, use `./run.sh --resolution 1280x960 --script tests/cup.gd -- --quality=full` with `CAPTURE_DIR` set as below. The review bypasses profile reads and writes. On Linux desktop with Godot 4.8 Vulkan Mobile and Mesa llvmpipe, checked the ladder, boss fight with HUD and champion screen at 1280 × 960 and 1920 × 1080 with Full and Light effects. Also checked those views at 1280 × 960 with Light effects on OpenGL Compatibility. Inspected the locked and unlocked selector, move list, mirror costumes, Surge close-up and save replacement warning at 1280 × 960 Full.
* For captures, set `CAPTURE_DIR` to an existing absolute output directory. From the game folder run `./run.sh --resolution 1280x960 --script tests/review.gd -- --quality=full --stages`. Repeat with `1920x1080` and `light`. The harness captures a fixed sequence without advancing wall-clock gameplay. Omit `--stages` for the character and control review.
* For the move review, substitute `tests/motion.gd` for `tests/review.gd` and `--roster` for `--stages`. Add `--specials` to limit the run to the 76 specials and Surges. Use `--timing` instead of `--roster` to follow Flint’s attacks at six points in each animation. Use `--highlights` for a shorter review including right-side attacks, guard and air contact.
* In 0.3.2 on Linux desktop, inspected all 132 standing move frames with the HUD on OpenGL Compatibility at 1280 × 960, Full. On Vulkan Mobile with Mesa llvmpipe, reviewed the 48 specials and Surges across Lantern Quay and Neon Koi at 1280 × 960, Full. Checked the standing pair, charge, guard, sweep, air kick, launcher, moving shots and Surge overlap with the HUD at both 1280 × 960 and 1920 × 1080 on Full and Light. Light omits the translucent trailing fighter and keeps the core special effects, hit sparks and projectile paths.
* For 0.3.1, reviewed the move list, ready stances, Peony deflecting Sun Cannon, Volt landing all three hits of Live Wire, the Tailwind cut-in and its impact with the HUD at Lantern Quay. Checked Full and Light at 1280 × 960 and 1920 × 1080 on Linux desktop with Godot 4.8 Vulkan Mobile on Mesa llvmpipe.
* In 0.3.0 on Linux desktop with Godot 4.8 Vulkan Mobile on Mesa llvmpipe, checked the stage chooser, standing pairs and Surge impacts with the HUD at 1280 × 960 and 1920 × 1080 on Full and Light. Reviewed melee contact at 1280 × 960 and camera travel to the arena edges at 1920 × 1080. The landmarks remain recognizable under the HUD. Light keeps all artwork and reduces decorative particles, glints and afterimages.
* The trailer shows one two-second exchange in each of the ten new stages, captured at 960 × 720 in OpenGL Compatibility with Full effects and a fixed 30 FPS. Each side opens with a scripted input and CPU play takes over. Use `--showcase` for the three original exhibition pairings on Lantern Quay or `--demo` to watch a continuous match.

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

The 0.4.0 local debug build for `com.opensloparcade.breaktide` has version 0.4.0, code 6, arm64-v8a libraries, valid v2 and v3 signatures and no requested Android permissions. Godot copies the themed icon data into the active `icon.xml` resource. AAPT2 warns about the unused template entry for `themed_icon.xml`. Inspection of the packaged manifest and active icon XML confirmed the foreground, background and monochrome references. This build has yet to run on a device.
