# Breaktide

An original six-button fighting game by Open Slop Arcade. Start with twelve fighters. Win six trophies and defeat Regent to complete the 19-fighter roster. Fight across eleven arenas.

## Play

Use **Up / Down** on the title screen. Confirm with **Enter**, **B** on RG477V or **A** on Xbox. Start also accepts the highlighted mode here. **Esc**, **A** on RG477V or **B** on Xbox goes back. The first choice is **Tournament** on a new profile and **Continue** when a run is in progress.

**New to fighters?** Open **Fight School**. Play six short lessons as Flint. Land a jab, block high and low, throw a guarding rival, link two attacks and finish with Sunbreaker. Follow the buttons above the fighters. The game remembers the next lesson. Finish the sixth to replay from the start. Pause to retry, check the command list or leave.

**Options** includes control style, button labels, effects, camera shake, music, fighter voices and credits. Preferences, lesson progress, scores, tournament checkpoints and unlocks stay on the device. Breaktide keeps the preceding save as a backup and checks for a complete temporary file after an interrupted write. If the profile uses a different version or recovery fails, a message warns that new progress cannot be saved.

**Choose your controls.** On fighter select press medium punch (I, X on RG477V, Y on Xbox) to switch both players between Modern and Classic. The setting saves locally. Modern adds shortcuts for specials. Classic uses motions and button pairs. Both schemes use the same attack values. Keyboard examples below use Modern.

**Try a fighter combo.** Pick Practice, pause and open **Training Lab**. Choose **Drill**, switch to **Fighter combo** and confirm. For Mako, land K and press J as the first kick connects. For Rook, land I then use Bear Trap. The gold line on each fighter’s special moves page explains their combo and its reward. Press the second button during the first move’s last clean impact. Blocking the opener denies the extra link.

**React to repeated attacks.** Contender and Ace remember the last nine moves started by the opponent. They can change guard, jump a grab, punish a miss or dash through an ordinary shot. Mix up the timing and use a close strike to catch a dash. Repeated projectiles and traps have longer recovery. Use another move or stay ready for a second to reset it.

**Learn a fighter.** Choose **Command List** on the title screen or fighter select, or open **Pause → Command List** during a match. Tab on keyboard, Select on RG477V and View on Xbox open the list directly. In Local VS, player two can use the numeric keypad minus key to see their own controls.

* **Up / Down** browses all 19 fighters, including locked rivals. Looking at a fighter leaves your picks and unlocks intact.
* **Left / Right** switches between special moves and standing attacks. Read the arrows facing right and mirror them when you face left. The standing page shows effects, startup frames and base damage.
* **Enter**, **B** on RG477V or **A** on Xbox starts a looping demonstration. Use Left / Right for the next move and Up / Down for another fighter. Each fighter has three specials, a Surge, an Ultimate, six standing attacks and a throw. Watch the directions light up in order.
* **I**, **X** on RG477V or **Y** on Xbox jumps straight to the Ultimate demo. Press Up or Down to compare all 19.
* **Esc**, **Start** or **Menu** returns to the list. Press it again to return to fighter select, Pause or your match. The silent demonstration runs in a separate fight, so the clock, health and Surge meter stay frozen.

**Land an Ultimate.** Start Practice, walk within punching distance and press **F**. With a gamepad, press medium punch and medium kick together. In a match, you need a full Surge meter and both feet on the ground. Each fighter gets one attempt per round. A miss, interruption or successful block spends the attempt. Practice gives you unlimited tries.

A clean opener stops the clock and deals **500 of 1,000 HP** across the sequence, even during a combo. After the opener lands, enter the direction shown above the fighters before the last strike. Nyx can swap sides, Rook can carry a rival to the corner and Briar can leave a patch of binding thorns. Release the controls for the standard finish. Sumi can also counter a melee strike on startup frames 5 through 10. A correct guard takes no damage. Hold down and back for a low, stand and hold back for an overhead, or use either guard for a mid. The gold cue appears above the attacker. Surges still use the same meter, and only a Surge counts toward Luma’s Moon Strike trophy.

**Try the new fighting styles.** In Practice, start with these three exchanges.

* With **Kite**, use Q to plant your hands and vault. On contact, tap K for a second kick in the air. With **Mako**, L commits to a two-foot dropkick. A hit or a block springs you back out of range.
* With **Vex**, press Q to pounce. Watch for three slashes above your opponent. Land K or L before the mark expires to recover 34 health. With **Flint**, land I or L and fire Q while your gloves burn to punch through one ordinary shot.
* With **Hex**, tap J, recover, then press Q. The double will aim low. Tap U before your next Q and the double will attack overhead instead. With **Coral**, use Q to plant a bubble pool. Jump onto it for a second launch or let a rival walk into it.

The six standing buttons are light, medium and heavy on each row. The same input can be a strike, a grab or a weapon attack. Each fighter keeps their standing heavy signature. Most crouching and jumping light attacks, movement inputs and basic throws still share the original controls.

**Hear the new special moves.** In Practice, press Q as Mako to hear Sky Cutter turn back, or try Brass and listen for the chain before Depth Charge fires. Press Space as Flint for Red Horizon. Turn off **Voices** in the pause menu to keep the effects and music without the calls. This setting applies to both fighters and saves locally when you resume.

**Try each fighter’s signature move.** While standing, press **O** on the keyboard, **L1** on RG477V or **LB** on Xbox. The heavy punch button keeps its normal attack in the air and while crouching. Press **Tab** or **Select** for the move list and a tip on fighting back. For a quick comparison in Practice, try Rill against a standing guard, then Rook against a low guard.

**Desktop animation studies.** All normal modes use the same layered 2D artwork. On desktop, launch `./games/breaktide/run.sh -- --mako --quality=full` to compare Mako’s original and alternate key poses from Pause. Use `./games/breaktide/run.sh -- --flint --quality=full` to inspect Flint’s experimental frames against Rook. Pause for a larger view and frame number. Both studies stay in the source project and are disabled in the Android release.

Run `./games/breaktide/run.sh` from the repository root with Godot 4.8 installed. It starts the OpenGL Compatibility preview with Light effects. Use `./games/breaktide/run.sh -- --quality=full` for all the effects on OpenGL or `./games/breaktide/run.sh --full` for Vulkan Mobile with the saved setting. The first-launch Mobile default is Full. On a phone, connect a gamepad or keyboard.

Fighter select starts with Mako against Brass. Move left or right to pick a fighter. Tab or Select opens the highlighted fighter’s command list. Use Up or Down to switch modes without going back to the title screen. In CPU Duel, Local VS and Practice, confirm your fighter, choose a rival and confirm again to preview stages. In CPU Duel the second selection also lets you pick a difficulty. First to two rounds wins. A draw repeats the fight with the score unchanged. Practice provides unlimited Surge and automatic health recovery after a combo. Pause to set the dummy to stand, block, guard low or spar.

| Action | Keyboard | RG477V | Xbox |
| --- | --- | --- | --- |
| Move, jump or crouch | WASD or arrows | D-pad or left stick | D-pad or left stick |
| Standing guard | Hold A facing right or D facing left | Hold back | Hold back |
| Crouching guard | Hold S + A facing right or S + D facing left | Hold down-back | Hold down-back |
| Punch from light to heavy | U I O | Y X L1 | X Y LB |
| Kick from light to heavy | J K L | B A R1 | A B RB |
| Throw or break a normal throw | U + J | Y + B | X + A |
| Modern specials in command list order | Q E R | L2 R2 R3 | LT RT RS |
| Classic Surge | O + L | L1 + R1 | LB + RB |
| Surge at full meter | Space | L1 + R1 | LB + RB |
| Ultimate at full meter | F or I + K | X + A | Y + B |
| Confirm | Enter | B | A |
| Command list | Tab | Select | View |
| Pause or back | Esc | Start | Menu |

Press O or the left shoulder on fighter select to change pad lettering. Pause also lets you change labels, effects, shake, music and voices. The game saves preferences and your wins against the CPU locally. Losing focus or disconnecting a controller pauses the bout, including the countdown. Quitting ends the current fight.

In Local VS, use two gamepads or use WASD and the regular keys for player one with arrows and the numeric keypad for player two. Keypad 4 5 6 punch, 1 2 3 kick, 7 8 9 perform specials, 0 activates Surge, and the decimal key or 5 + 2 activates an Ultimate. For a mixed match with one pad, use the keyboard to confirm the first fighter to give the pad to player two.

## Blocking

Hold **away from the opponent** on the ground. Hold left when the opponent is on your right, or right when they’re on your left. Add down for a crouching guard. At a distance, holding back walks you away. A nearby attack makes you plant your feet and brace. If your opponent crosses over, reverse direction.

| Incoming attack | Standing guard | Crouching guard |
| --- | --- | --- |
| Overhead or jumping strike | Blocks | Hit |
| Mid that reaches you | Blocks | Blocks |
| Low kick or sweep | Hit | Blocks |
| Throw or command grab | Grabbed | Grabbed |

Keep holding back through every hit. Down alone only crouches. Jumping, dashing or starting an attack gives up your guard. Ordinary blocked strikes and blocked Ultimate openers deal no damage. Specials and Surges can deal chip damage, which leaves at least 1 HP.

In Practice, pause and change **Dummy** to **High guard** or **Low guard**. Try Rook’s Bell Drop and Rill’s Keel Sweep with heavy punch. As Hex, use Frame Trap to see why the defender needs to start low and stand up for the second hit.

**Escape a grab.** Keep walking back during a grab windup or jump. Press both lights together as a normal throw arrives. A throw input from a ready stance opens an eight-frame break window. Command grabs still beat the break.

**Parry or roll.** Tap forward just before a melee hit, or down-forward against a low. The three-frame window grants 15 meter and leaves the attacker open. Shots, grabs, Surges and Ultimates bypass this defense. While down, press a horizontal direction and a kick early to roll that way. A root prevents rolling.

## Training Lab

From Practice, pause and select **Training lab**. Use Up and Down to choose a row and Left or Right to change the drill. Confirm to start it at close range. Switching the regular dummy setting exits the drill.

* **Input history** shows the last six commands in facing-relative keypad notation. 6 is forward, 4 is back, 2 is down and 5 is neutral.
* **Hitboxes** show the body in blue, active strikes in red and pending traps or invulnerable bodies in gold. The display is a guide to range. Grab eligibility, facing, overheads, projectile interactions and dodge states also affect contact.
* **Frame data** keeps the last attack’s startup, active and recovery counts. The signed result measures the difference between the fighters regaining control after contact. Positive favors player one.
* **Record dummy** puts player two under your controls for up to five seconds. Pause and return to the lab to stop earlier. **Loop playback** repeats your inputs relative to the dummy’s facing. Recordings stay in memory for this session.
* **Whiff punish** asks you to land a strike during the dummy’s recovery. **Wake-up reversal** checks a Rise as you get up. **Guard after hit** lets the dummy stand-block as soon as a gap appears.

## Arcade records

Choose a mode with Up or Down on fighter select. Each fight lasts one round. The game saves your best result in each mode on this device. Retry restarts a run. Tournament progress stays intact.

* **Survival** carries health and meter between fights, restores 135 HP on a win and increases difficulty every three wins up to Ace.
* **Time Attack** times five wins against a fixed Contender lineup. Only live match ticks count, including hit stops and Ultimates.
* **Challenges** gives you 30 seconds to win and accomplish a goal in each fight. Land a throw, make a three-hit combo, land a Rise, complete your fighter combo and land a Surge.

## Tournament

1. Choose **Tournament** and pick a fighter. Confirm with **Enter**, **B** on RG477V or **A** on Xbox. Choose a difficulty with left or right and confirm to begin.
2. Beat five different challengers, first to two rounds each. Start at Lantern Quay. Four more arenas are drawn without replacement. Your personal rival challenges you in bout three. Blue WIN markers track your victories.
3. Face **Regent** at Moonveil Keep. He starts the match with half a Surge bar. At half health he calls down a crown on a marked strip of floor. Move clear or stand-block the drop. Win to unlock him permanently on this local profile. Confirm on the champion screen to select him immediately. Both players can pick him in any mode that supports two players. His regular form starts with the same meter as other fighters.

Rookie steps up to Contender for the final. Contender opens with a Rookie, then four Contenders and an Ace boss. Ace uses Ace opponents throughout. All three levels award the same unlock. Replay as Regent to face his alternate costume in the final.

**Continue and retry** as often as you like. A checkpoint remembers your fighter, level, opponents, venues and next bout. It saves the win on the deciding hit. Pause and choose **Save and exit** to return to fighter select. After quitting, choose **Continue** on the title screen and confirm on the ladder to restart the unfinished bout from round one. Other modes leave this progress intact.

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
| ↓ ↘ → and punch | Q | Fighter special |
| → ↓ ↘ and punch | E | Rising attack |
| ↓ ↙ ← and kick | R | Rush |
| ↓ ↘ → ↓ ↘ → and punch | Space | Surge |
| Medium punch + medium kick | F | Ultimate |

Rook, Brass, Sumi, Crag, Regent and Luma stay on the ground during their rising attacks. The other fighters can be punished when they land. If you’re pinned in a corner by repeated jabs, hold back after the first hit. Multi-hit specials build meter according to their damage, and a Surge spends the entire bar. See the [roster playtest](BALANCE.md) for the changes and matchup results.

The quarter-circle motions also accept a quick roll through the two cardinal directions. A double tap down and a punch gives another way to perform the rising attack.

| Fighter | Fighter special | Rising attack | Rush | Surge |
| --- | --- | --- | --- | --- |
| Flint | Sun Cannon spends a lit glove for more power | Burning Mast | Cinder Heel, a double kick | Red Horizon |
| Rill | Rip Current drags ankles toward you | Riptide | Reef Slide, a low sweep | Great Deluge |
| Rook | Bear Trap grabs through guard and slams down | Sky Hammer | Breakwater, an armored charge | Landslide |
| Nyx | Back Stitch appears behind a nearby rival | Black Needle | Phase Shift, invulnerable on approach | Nightfall |
| Kite | Sky Vault chains into an air attack on contact | Skyhook | Pinwheel, an overhead kick | Eye of the Storm |
| Vex | Blood Mark sets up a life drain | Ghost Fang | Raking Claw, a double strike | Nine Lives |
| Mako | Sky Cutter hits again on return | Jet Stream | Backdraft steps back before the kick | Tailwind |
| Brass | Depth Charge sinks, then fires | Ballast Lift | Hull Clamp grabs through a guard | Crush Depth |
| Peony | Petal Fan spreads across three heights | Ribbon Lift | Silk Wheel kicks overhead | Full Bloom |
| Volt | Arc Fence reaches a fixed distance and can cancel into a dash | Live Wire | Short Circuit slips through shots | Overdrive |
| Sumi | Ink Seal absorbs an ordinary shot | Rising Reed | Still Water counters an early melee hit | Final Stroke |
| Taiga | Ice Fang bounces off the pier | Snow Break | Wild Pounce leaps into an overhead strike | Avalanche |
| Regent | Undertow reels them in with a trident | Crown Break, a two-hit launcher | Royal Charge strikes twice | King Tide, a four-hit advance |
| Zeph | Downburst can dive once per jump | Updraft | Talon Dive leaps overhead | Jet Flock |
| Coral | Spring Pool juggles a rival or launches Coral | Reef Hook | Drum Roll delivers three punches | Riptide Rush |
| Crag | Fault Line sends up a row of low pillars | Stone Horn | Ram Wall absorbs a hit late in the windup | Caldera |
| Luma | Starfall marks a spot for an overhead column | Halo Lift | Veil Step slips through ordinary shots | Total Eclipse |
| Briar | Thorn Seed plants a low trap that stops jumps and dashes | Wild Vine | Root Sweep hits low | Overgrowth |
| Hex | Ghost Input echoes a punch high or a kick low | Overclock | Frame Shift stalls between hits | System Crash |

Hold down-back against Rip Current, Fault Line and Thorn Seed. Stand to guard Starfall, or move out of its footprint before the column falls. Jump a command grab. Watch which side Nyx lands on before choosing a guard. Her blink leaves her in front when there is no space behind you.

Try Mako’s Sky Cutter from midrange. Follow it in and attack as it comes back. As Sumi, start Still Water just before a punch lands. A throw beats the counter. Taiga can throw from a little farther away than anyone else.

### Ultimates

| Fighter | Move | Opening | Finish |
| --- | --- | --- | --- |
| Flint | Sunbreaker | Mid | Punch through a blazing solar disc and launch the rival high. |
| Rill | Undertow Spiral | Low | Drag the rival up through a twisting waterspout. |
| Rook | Titan Press | Mid | Crush the rival between two steel pistons. |
| Nyx | Night of Knives | Mid | Call two doubles to cross their blades inside a ring of knives. |
| Kite | Jade Cyclone | Overhead | Spin into a rising kick inside a spiral of paper kites. |
| Vex | Devour the Sun | Mid | Close a spectral beast’s jaws beneath nine burning tails. |
| Mako | Mach Eclipse | Mid | Fly through a jet formation with a horizontal dropkick. |
| Brass | Deep Six | Low | Cross two chains around the rival and sink them with an anchor. |
| Peony | Thousand Petals | Overhead | Unfold twin fans and scatter a spinning flower into petals. |
| Volt | Grid Overload | Mid | Connect a charged fist to the sky and bring down a thunderbolt. |
| Sumi | Seal of Silence | Low | Enclose the rival in a brush circle and stamp the paper red. |
| Taiga | Absolute Zero | Mid | Flip the rival upside down and shatter an ice cage. |
| Regent | Thronefall | Mid | Drive a crowned trident down through the palace. |
| Zeph | Heaven’s Talon | Overhead | Spread a pair of bladed wings and dive through the rival. |
| Coral | Prism Lagoon | Mid | Lift the rival in a rainbow bubble and pop it above the reef. |
| Crag | Caldera Maw | Mid | Close two rows of molten fault lines around the rival. |
| Luma | Moon Collision | Overhead | Orbit two crescents until they collide in an eclipse. |
| Briar | Venus Flytrap | Low | Snap a giant carnivorous bloom shut around the rival. |
| Hex | Hard Reset | Mid | Split the rival into colored echoes and scatter the reset symbol into pixels. |

## Visual brief

In the opening exchange, read the two guards first, the stretch of boards between the fighters second and the opposing life gauges third. Aim for the decisive anticipation poses of a hand-inked arcade fighter and the hard edge light of a sunset anime film. Use this game's neutral, rising strike and projectile clash frames as the visual references for further work.

Lantern Quay is the visual reference for the new stages. A molten sun against blue peaks lights the fighters from behind. Use blue-black contour ink, sharply grouped cel shadows, a bright strip on the upper edges and big cuffs and shoes. Repeat the tapered crest of a wave in hair, belts, attack trails and the slant of the heavy italic type. Moving cloth follows the hips, then overshoots on impact. Avoid a constant haze of glow around idle players.

Give each fighting style a readable silhouette and a characteristic line of attack. See the [weapon and trap brief](ARTWORK.md#distinct-fighting-styles-in-013). Mako’s goggles and long scarf echo the arc of her cutter. Brass carries a round lamp and a chain anchor. A folding fan and pink petals signal Peony’s range. Volt fights behind bright gloves and a zigzag spark. Sumi wears a string of beads and draws expanding rings of ink. Taiga has a striped tail and a three-pronged ice shard. Two costumes per fighter keep mirror matches readable.

For Tournament, frame the next opponents against their arena and show all six rivals beneath them. Gold marks the current stop, with a word and a raised card to distinguish it without color. Echo the diamond on Regent’s horned mask in his breastplate, Undertow and the champion’s crown. Separate the red mane, gold armor and cape from Moonveil Keep’s violet sky. Keep the boss label between the Surge bars during play.

Use two centered rows of portraits for the expanded roster. Keep each locked fighter visible behind a gold padlock. Repeat the gold trophy on completed trials and pair every objective color with text. Emphasize Zeph’s wing feathers, Coral’s gloves, Crag’s horn, Luma’s halo, Briar’s leaf armor and Hex’s visor. Echo those shapes in their strikes.

At 1280 × 960 keep life, portraits and clock in the upper 150 units, feet near 790 and charge in the bottom 90. Standing figures should span roughly 360–440 units. Keep the middle clear for a leap and reserve the outer edges for scenery. At 1920 × 1080 open the view horizontally without changing reach or the allowed separation. Use a painted backdrop, custom articulated animation with key poses for guard, footwork, air, strikes, recoil and falls, plus reusable light and spark shapes.

Read the push from the floor through the belt, ribs and shoulders before the striking limb extends. Give the ribs and hips different angles. A trailing hand should keep moving when the lead hand stops. Keep the head focused on the rival through a turn, with a shorter recoil than the shoulders. Use a planted boot as the reference for weight, a bent knee for takeoff and a short compression on landing. Avoid straight swings around a fixed waist and visible seams through the elbows or knees.

For the move animation, start with a readable weight shift. Chamber the knee before a kick, turn the shoulders into a cross and fold the leg on recovery. Give the active attacker priority over the defender at close range. Swing trails behind the silhouette, then put the contact flash above it. Keep a block hollow and a grab ringed so players can recognize the outcome without reading a label. Reserve the widest streaks for Surges. Use the fighter’s last four ticks of movement for afterimages and the shot’s own path for its wake.

Target 60 simulation ticks and 60 displayed frames per second. Preserve timing, silhouettes, contact shadows, attack shapes and HUD at every setting. Thin decorative particles and reflections first. Review idle spacing and a full-power exchange at both aspect ratios before expanding the cast.

See [stage art and prompts](STAGES.md) for the ten new environments and [artwork and audio notes](ARTWORK.md) for the generation prompts, licenses, animation technique and source for the texture atlas.

### Flint prototype

Use the shoulder crossing the chin and the sash carrying through a frozen punch to judge motion. Compare the same attack with the original renderer using the commands below. Keep combat-time sampling and effects landmarks together so both quality levels show the same contact.

### Console release candidate 1.0.0-rc.1

The Android arm64 candidate targets the RG477V. See [match and pressure results](BALANCE.md) and [menu and HUD direction](ARTWORK.md). Godot 4.8 passed 6,968 automated checks. They include both keyboard and Classic controller input events for Fight School, the tournament ending, all trophy rivals, profile recovery, disconnects and suspension. These tests use simulated inputs.

On Linux desktop, checked the title, mode changes, options, credits, quit prompt, Fight School guard and success states, fighter select, tournament continuation and a Cinder Forge exchange with both HUDs visible. Reviewed Full and Light at both 1280 × 960 and 1920 × 1080 on Godot 4.8 Vulkan Mobile using llvmpipe. Ten rapid stage-change and exit runs completed without a lingering music stream.

The following desktop update timings cover 1,200 intervals per setting across ten preloaded arenas. Linux, OpenGL Compatibility on Mesa virgl (Radeon 780M), 1280 × 960, VSync off, 60 FPS cap, dummy audio. A miss means an interval longer than 1/60 s. The cap puts many samples just above or below that threshold. These figures measure the application loop. Display pacing, device thermals and input latency require hardware testing.

| Effects | Mean FPS | Median ms | p99 ms | Worst ms | Misses | Longest run |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Full | 60.00 | 16.69 | 17.93 | 23.54 | 643 | 7 |
| Light | 60.00 | 16.68 | 18.33 | 21.03 | 638 | 8 |

One earlier Light pass overlapped another renderer and reached 107.75 ms. The sequential results above exclude concurrent capture. Reproduce the checks from the game directory with a separate data folder.

```sh
export XDG_DATA_HOME="$(mktemp -d)"
./run.sh --headless --audio-driver Dummy --script tests/check.gd
for effects in full light
do
  ./run.sh --debug --resolution 1280x960 --audio-driver Dummy --script tests/profile.gd -- --tour --quality="$effects"
  for size in 1280x960 1920x1080
  do
    export CAPTURE_DIR="$XDG_DATA_HOME/$size-$effects"
    mkdir -p "$CAPTURE_DIR"
    ./run.sh --full --resolution "$size" --audio-driver Dummy --script tests/console_views.gd -- --stills --quality="$effects"
  done
done
```

**Before final sign-off on the handheld**

* Check a clean install and an upgrade with a saved ladder. Confirm unlocks, settings, records, next opponent and retry after a forced close.
* Play the lessons with the built-in controls and Local VS with two controllers. Try disconnect, sleep, resume and Android Back at the countdown, mid-combo and during a victory.
* Check guard cues and Ultimate inputs on both effects settings, hear all eleven themes and check the first use of stage effects. Finish a tournament with side battles.
* Repeat a demanding fight after 10–15 minutes and compare frame presentation, button-to-display latency and thermal state with the first run. Record the display mode, device configuration and package checksum. Follow the [handheld performance guide](../../dev_notes/RG477V_PERFORMANCE.md).

### Arcade review in 0.17.0

At 1280 × 960 on Linux, checked Light on OpenGL Compatibility (Mesa virgl) and Full on Vulkan Mobile (llvmpipe). Views included fighter select, both Practice pause layouts, Training Lab, the live hitbox HUD, Sumi’s command list, the rival ladder, Regent’s second phase, a champion ending, the Challenges intro, Briar’s Ultimate and the results screen. The [roster tests](BALANCE.md) cover both sides, all levels and repeated inputs. These desktop captures do not measure Android frame pacing or controller latency.

Run from the game directory with CAPTURE_DIR set to an existing absolute folder. The reel uses one rendered frame per tick to compare Rook, Mako and Taiga against Flint before showing combo routes, a parry, optional finishes and the crown warning.

```sh
./run.sh --debug --resolution 1280x960 --audio-driver Dummy --script tests/arcade_views.gd -- --quality=light
./run.sh --full --resolution 1280x960 --audio-driver Dummy --script tests/arcade_views.gd -- --quality=full
./run.sh --debug --fixed-fps 60 --resolution 1280x960 --audio-driver Dummy --write-movie "$CAPTURE_DIR/arcade.avi" --script tests/arcade_reel.gd -- --quality=full
```

### Guard poses and review in 0.16.0

A standing fighter plants their feet and brings the hands up to the chin. Down-back lowers the hips and covers the leading knee. The guard indicator under the health bar points up or down. It changes from cyan GUARD to white BLOCK on contact, with a hollow crescent at the strike. The pose blends over three ticks. The held direction takes effect on the combat tick that resolves the hit.

On Linux desktop, reviewed standing and crouching blocks with the HUD for all 19 fighters at 1280 × 960 Full in OpenGL Compatibility. Checked Flint, Mako, Regent and Hex at 1920 × 1080 Light in OpenGL Compatibility and sampled guard contacts in the Vulkan Mobile renderer on llvmpipe at 1920 × 1080 Full. Also checked the Command List at 1280 × 960 Light. Physical RG477V controls and performance remain unverified.

Set `CAPTURE_DIR` to an existing absolute directory, then run the following from this folder.

```sh
./run.sh --debug --audio-driver Dummy --resolution 1280x960 --script tests/guards.gd -- --quality=full --roster
./run.sh --debug --audio-driver Dummy --resolution 1920x1080 --script tests/guards.gd -- --quality=light
```

### Ultimate direction and review in 0.15.0

The opener happens at playable range. Confirm contact before moving to a close view, and show the move name below the fighters. Frame the leading silhouette and the target inside the 4:3 safe area. Use the extra width for trails. The two layers of scenery surround the same fighter poses used in combat. Keep the face, guard cue and health bars readable over both dark and light effects. The [art notes](ARTWORK.md#ultimate-effects) cover timing and sound.

On Linux desktop, reviewed all 19 with the HUD at 1280 × 960 Full in OpenGL Compatibility and the reverse facing at 1920 × 1080 Light. Reviewed Flint’s impact, Kite’s controller guide and Peony’s demo at 1920 × 1080 Full in Vulkan Mobile on llvmpipe. Physical RG477V controls, performance, audio and thermals remain unverified.

Run from this folder with an existing absolute directory in `CAPTURE_DIR`. Omit `--stills` and add `--fixed-fps 60 --write-movie "$CAPTURE_DIR/ultimates.avi"` before `--script` to record the full Practice reel.

```sh
./run.sh --debug --audio-driver Dummy --resolution 1280x960 --script tests/ultimates.gd -- --quality=full --stills
./run.sh --debug --audio-driver Dummy --resolution 1920x1080 --script tests/ultimates.gd -- --quality=light --stills --duel --mirror
```

### Command list in 0.14.0

Use the existing portraits, slanted ink panels and gold highlights to identify the fighter first, then the active page and input. Direction arrows use drawn strokes so they stay legible without an external symbol font. The [command list](scripts/commands.gd) centers all prompts inside the 4:3 area. Demonstrations keep the opponent and weapon tips visible between the input strip and the explanation below the fighters.

On desktop, reviewed the fighter selector, pause menu, both list pages, motion demonstrations and the Practice HUD in Vulkan Mobile Full at 1280 × 960 on llvmpipe and OpenGL Compatibility Light at 1920 × 1080. Also reviewed the 1280 × 960 Full OpenGL preview. These are desktop captures with simulated pad prompts. Physical handheld controls and frame pacing remain unverified.

Run `./run.sh --debug --audio-driver Dummy --resolution 1280x960 --script tests/commands.gd -- --quality=full` with `CAPTURE_DIR` set to an existing absolute directory. The headless suite checks the inputs in both facing directions, all 228 demonstrations and preservation of an active match.

### Roster review in 0.13.0

[Standing techniques](scripts/arts.gd) drive [pose timing](scripts/art_poses.gd), displacement, contact and cancels. [Placed attacks](scripts/fields.gd) keep their world positions during hit stop. [Weapon drawings](scripts/implements.gd) track the hands. A single simulation step lasts 1/60 second. The guide reads startup and nominal damage from the combat data. Actual damage depends on guard, how many hits connect and combo scaling.

On Linux desktop, reviewed all 19 fighters with the HUD visible in OpenGL Compatibility at 1280 × 960 Full and 1920 × 1080 Light. Reviewed 76 medium, heavy kick and Surge contact frames at 1280 × 960 Light. At 1920 × 1080 Full in Vulkan Mobile on llvmpipe, checked Crag’s horn lift and charge, six Surges and Kite’s controller guide. These captures show desktop rendering. Physical RG477V timing, sound, controls and thermals remain unverified.

For a contact sheet, set `CAPTURE_DIR` to an existing absolute directory. From this folder run either command. To record the roster at one frame per tick, replace `--stills` in the first command with `--fixed-fps 60 --write-movie /tmp/breaktide.avi` placed before `--script`.

```sh
./run.sh --debug --resolution 1280x960 --audio-driver Dummy --script tests/disciplines.gd -- --quality=full --stills
./run.sh --debug --resolution 1280x960 --audio-driver Dummy --script tests/motion.gd -- --quality=light --techniques
```

### Fighter audio in 0.12.0

Each fighter has distinct sounds for the standing heavy, cast, rising attack, rush and Surge. The voice starts as the fighter winds up. The release plays on the first active frame, even on a miss. A clean final hit adds a short accent from that fighter. Blocks and grabs have their own sounds. Mako’s turning blade, Brass’s delayed launch, Taiga’s bounce, Sumi’s reflection and additional signature strikes follow events in combat.

The two players have independent voice channels. Each has a short cooldown during combos. A Surge can interrupt a grunt, and repeatedly pressing Surge in Practice gives the first call time to finish. Sound follows the fighters when they switch sides. [Audio notes](ARTWORK.md#fighter-recordings) describe the editable banks.

Run the [sound reel](tests/soundstage.gd) from the repository root to record one attack per fighter with the HUD visible and music muted.

```sh
./games/breaktide/run.sh --debug --fixed-fps 60 --resolution 1280x960 --audio-driver Dummy --write-movie "$PWD/build/dist/soundstage.avi" --script tests/soundstage.gd -- --quality=full
```

Desktop review used Godot 4.8 OpenGL Compatibility at 1280 × 960. Checked the Practice HUD, Flint and Mako layouts, standard Practice and Tournament pause menus in Full and Light. Checked the 19-fighter reel in Full and simultaneous attacks with music in Light. Physical RG477V playback, speaker balance and input-to-sound latency remain unmeasured.

### Fighting styles in 0.11.0

The character select screen shows the signature under the Surge name. The [combat profiles](scripts/styles.gd) set jump speed, dash travel, stride, follow-ups and how basic punches and kicks compare with the starting values. [Pose drawings](scripts/style_poses.gd) control individual guards, windups, contact and recovery. A Rill player should recognize the low slide from a seated silhouette and a water trail. Rook’s raised fists and descending chevrons warn of an overhead. Draw the strike trails behind the bodies so both the hands and the defender stay visible. A snared fighter can walk, attack and guard while green rings around the boots signal the temporary loss of jump and dash.

On desktop, reviewed the HUD and signature poses for all 19 fighters on Lantern Quay at 1280 × 960 Full and 1920 × 1080 Light with OpenGL Compatibility. Checked the selector, move list and grounded anti-airs, including keyboard and RG477V labels. Also checked Rill and Rook in stance, signature and Surge views on Vulkan Mobile with software rendering at those two settings. These are visual checks. Handheld performance has not been measured.

To record a full-speed reel of the signatures across the eleven stages, run the following from the repository root. For the [matchup results and commands](BALANCE.md), use the headless tests.

```sh
./games/breaktide/run.sh --debug --fixed-fps 60 --resolution 1280x960 --audio-driver Dummy --write-movie "$PWD/build/dist/signatures.avi" --script tests/showcase.gd -- --quality=full
```

### Mako motion study in 0.10.0

Mako fights from a compact guard with the rear glove up. On a cross, watch the back heel pivot and the belt turn before the shoulder. The high kick folds under a raised knee, arcs up and circles back before the foot lands. Sky Cutter swings overhead and releases at chest height. The returning blade can still hit a second time.

[The pose drawings](scripts/mako.gd) give the torso, head, elbows, gloves, knees and boots shared key times, with smooth interpolation between poses. The existing 2D costume and portrait art, contact effects and 60 Hz combat clock are unchanged. Only player one in Practice can opt in. Stance, steps, crouching, the six standing strikes and all three strengths of Sky Cutter use the new poses. The other moves transition to the existing animation system.

On desktop with Godot 4.8 and OpenGL Compatibility, reviewed the Practice HUD on Lantern Quay at 1280 × 960 Full for movement, the six standing attacks, hit reactions and Sky Cutter. Also inspected the pause switch, stance, heavy punch, high kick and Sky Cutter at 1920 × 1080 Light. This was a visual review. Device performance on the RG477V has not been measured for this build.

To compare the same inputs, run the following command from the game directory and repeat with `--original` after `--quality=full`, using a different output filename. The silent comparison uses the two recordings at combat speed and replays the heavy punch, high kick and Sky Cutter at one third speed.

```sh
./run.sh --debug --resolution 1280x960 --audio-driver Dummy --fixed-fps 60 --write-movie ../../build/dist/mako.avi --script tests/keyframes.gd -- --quality=full
```

## Sprite-only release in 0.9.1

The game uses 2D images in every mode. The Blender scene and offline tools are archived separately for future sprite revisions. The runtime model, shaders and live comparison have been removed. The headless suite passed 4,220 checks including the Practice menu, sprite frame selection, hit timing, Tournament progression and all 361 CPU pairings.

## Sprite movement in 0.9.0

The original layered art covers all 19 fighters, including Flint outside the player one Practice slot. The shoulders and wrists now move independently. Look for the back heel lifting as a straight goes out, the knee leading the boot and the different arcs on attack and recovery. During a hit, the head and clothing follow through while the striking hand or foot holds its position. Move timing, controls, damage and match rules are unchanged.

Flint in Practice defaults to 760 rendered frames from the editable rig, with 40 new drawings to start a stride or plant the feet. The [frame table](art/flint_cels/frames.gd) maps the 31 actions to 25 texture pages. Keep this table and the pages together when changing the sprites.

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
