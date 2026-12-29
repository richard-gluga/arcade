# Sable Reach

**Open Channel · 0.6.4 · Open Slop Arcade**

A beacon that went dark generations ago is sending a pulse. Trace a lost fleet across six regions, recover its vaults and decide who should hear the beacon. Trade cargo between stars, tow lifeboats, hunt aces or lead a bomber wing against the dreadnought.

[Gameplay clip](store/trailer.mp4) · [Design and visual brief](PLAN.md) · [First flight](#three-knocks) · [First jump](#the-pale-meridian) · [Hidden planets](#the-veil) · [Enemy Intel](#enemy-intel) · [Radio log](#open-channel)

![Shrike approaching Ilex Exchange](store/screen_1.webp)

Sable Reach is an offline, single-player orbital sandbox. Its 49 charted systems and 48 hidden planets give you 97 jump destinations, eight flyable ships and a six-chapter expedition. Home has the Lantern rescue, two markets, eight chart locations, eight replayable sorties and six travel encounters. Outer and hidden destinations use seeded layouts, shared activity types, regional models and individual discovery notes. Exploration takes place in orbit. There are no surface landings.

## Three Knocks

Captain Vale promised to knock three times when she found a way home. Sixty-one years later, her granddaughter Mira has heard something at Tethra Buoy.

Select **Begin Story** with South or Enter. Each transmission waits for you. Press left to reread a line, or East (C) to skip the recording and take control. To start without guidance, use **Free flight** with East (C) on a fresh title screen. Either opening leads into the same career.

1. **Clear the jammer.** Mira holds you steady. Steer the crosshair onto Talon’s small mint lead circle and use R2 (Space). Hold North (T) for aim help. The bounty pays 105 CR.
2. **Recover the signal.** Face the gold marker and hold L1 (Shift) to boost, or use East (C) for autopilot. South (Enter) starts the survey. Let go of the stick and D-pad, then **hold R2 or R1** (Space or F) through all three diamonds. Mira lines up each echo. The mint ring and percentage show its progress. Steer to aim manually and release the controls to let Mira take over again.
3. **Make your first purchase.** The survey pays 215 CR. With your starting 80 CR, that makes 400 CR. West (Tab) opens the chart. Select Vesper Port at the top and confirm. Dock with South (Enter). Move right twice to Kits. The shield array costs 360 CR and raises the Shrike’s shield from 60 to 105. You can also keep your money.
4. **Choose your next job.** Select **Next job** or press East (C). Follow the story to the Kestrel, mine the belt, hunt the remaining raiders, jump to Ilex or browse **Dispatch**. You can back out to port before launch. In open flight the ship moves forward on its own. Use L2 (Ctrl) to brake. North brings a target into view and leaves the final aim to you.
5. **Take a contract.** Dispatch opens on Cinder sprint. Fly through ten gates for 240 CR plus up to 160 CR for a medal, or pick another job. Compare pay and objectives, then press South (Enter) to accept and launch. West (Tab) shows your orders. After the report, press West to plot a course to port or West then right to find another job. West then left opens the galaxy.

Select **End guidance** on the pause menu to keep your earnings and go solo. A career saved during the lesson resumes from the last checkpoint. With an existing career outside the lesson, West (Tab) on the title screen runs **Practice first flight**. Practice uses your music, steering and display settings in a separate session. You can preview the job board. Leave from Pause or choose **Finish practice** to return to your untouched career.

## Play

Use Godot 4.8 from the arcade root. Start the desktop playtest with `./games/sable_reach/run.sh`. Use `./games/sable_reach/run.sh --full` for the Vulkan Mobile renderer. Add `-- --fresh` for an isolated flight that ignores and preserves the local profile. The Android build uses the physical controller. Face-button names below refer to positions on the diamond.

| Action | RG477V | Keyboard |
| --- | --- | --- |
| Begin, resume, confirm or interact | South | Enter |
| Pitch and yaw, navigate menus | Left stick or D-pad | WASD or arrows |
| Strafe vertically and horizontally | Right stick | IJKL |
| Guns, mining and work beam | R2 | Space |
| Alternate beam at Tethra Buoy and the Kestrel | R1 | F |
| Tap after gold lock for a missile | R1 | F |
| Boost | L1 | Shift |
| Brake and turn tighter | L2 | Ctrl |
| Tap to cycle, hold to face a target | North | T |
| Open chart or current mission orders | West | Tab or M |
| Switch between chart and Dispatch | Left or right on pad | Left or right arrow |
| Toggle automatic flight, back, launch from port | East | C or Backspace |
| Switch cockpit and chase cameras | Select | V |
| Toggle cruise drive | L3 | G |
| Activate hull ability | R3 | Q |
| Change dock tabs | Left or right on pad | Left or right arrow |
| Pause, controls and options | Start | Esc or P |
| Inspect an enemy while paused | North | T |
| Open the radio log while paused or docked | Select | V |

The ship flies forward at 62 m/s in the Shrike. Use the brake to hover. The left stick has a 0.15 radial deadzone, a soft centre and a fast outer turn. The D-pad gives full deflection. Digital triggers activate at 0.32. Start opens the flight manual, pitch inversion, steering sensitivity, graphics and music options.

**Try a drifting attack.** Hold L1 until you pass 100 m/s. Turn hard and release L1. For almost a second the ship carries on along its old path while you aim across it. Double-tap L2 within 0.31 seconds for a 180° reversal costing 18 boost. Skim a rock at speed for 16 boost or sidestep a seeker at the last moment for 29. In a Shrike, point the right stick and click it for an immediate dodge. A neutral click moves right.

## Open Channel

Listen for the knocks from the opening flight. When the guns fall quiet, pilots, dock workers and families call in about what you just did. Flying continues while the two lines play. Combat, urgent messages and active jobs take priority. The two most recent queued calls can play in flight. Every exchange you earn stays in the log.

**Start, then Select** opens the radio in flight. On keyboard, press **Esc, then V**. From a dock, a chapter, a discovery, a mission report or the flight log, press Select (V) directly. The shortcut appears after the first recording. Use up and down to browse, left and right to move through pages and East (C) to return. Reading keeps the simulation paused.

- The 48 written exchanges span separate careers. The Kestrel recorder, the fate of the Lantern and your decision about the Meridian each affect who calls and what they say. Chapter screens include a local exchange. Revisit the Meridian workshop after your final decision to see the fleet’s first orders.
- Look for stories on your own route. A rescue, a new ship, a rebuilt port, a rival bounty or a stronghold can each bring news. Some memories only make sense once you recover another artefact in a different region. You can find the clues in either order.
- **Porchlight** becomes available after bringing the Choir survivors to Vesper or Lumen. In the radio log, press North (T), choose a home port with left or right, then South (Enter) to send the crew. Watch for a white rescue tug with red bands and three gold lamps. Reassign it at any time for free. It flies a local patrol and reports over the radio. The existing emergency tow rules still apply.

Save format 5 has an optional channel section for recording order, unread calls, the next speaker and Porchlight’s assignment. Older careers receive an archive based on completed actions without replaying old calls in flight. Exchanges are subtitled and use the existing sound effects.

## The Pale Meridian

**First jump.** In free flight, press **West, then left** or **Tab, then left**. Pick Ilex and confirm with South or Enter. Jumping is free. The first eight destinations are open from the start. Select Tethra at the top of any region to return home. You can jump away from the opening skirmish. Finish a local job or cancel it through orders first. Dispatch and the active Lantern rescue also require resolution before jumping.

**First vault.** In Ilex, open the local chart with West. Mine a seam at the Lode, map the Array and complete the Dash. You can substitute the lifeboat tow or blockade for any of those. After three different successes, a seventh destination appears. Open it for a regional relic. Try the same route in Fallow for a flying trial or go to Pyre for a battle. Two recovered vaults in a region unlock the next chapter. You can finish the entire six-chapter search without a kill.

| Control | RG477V | Keyboard |
| --- | --- | --- |
| Browse regions in atlas or log | L1 / R1 | Shift / F |
| Switch between known stars and hidden planets in the atlas | Select | V |
| Open contracts and story log from atlas | North | T |
| Locate the highlighted contract in the atlas | South | Enter |
| Track a signal or reread notes on an outer chart | North | T |
| Turn toward a tracked signal | Hold North | Hold T |
| Catalogue within 250 m | South | Enter |
| Cancel tracking | East | C |
| View orders or withdraw from a job | West | Tab |
| Workshop at any dock | North | T |
| Switch between the workshop and Veil Forge | Select | V |

### What to do at each star

Plot a course, then press South or Enter within range to start. The Lode uses the mining beam directly.

| Site | Flight task |
| --- | --- |
| Harbour | Repair, buy local freight and equipment or rebuild the port after finding its vault. |
| Lode | Extract nickel or opal with a timed release. Each successful extraction also gives alloy. |
| Array | Track three moving echoes with the work beam. Mapping an orbit supplies research data. |
| Lifeboat | Boost to the gold port marker. Offset your course to avoid proximity mines. The tether has its own integrity and time limit. |
| Watch | Engage the blockade. Lead the targets, clear the whole wing and stay within 2.9 km of the marker. |
| Dash | Cross five to eight gates in order. Each gate restores 24 boost. A personal best adds 120 CR. |
| Vault | Charge five mint seals, defeat a warden and escorts, or race eight gates. A wrong seal costs two seconds. Watch for a double missile salvo when the warden sheds its armour. |

A new field site grants an extra data unit and reputation. Repeat jobs pay 48% of the base credit award and keep giving materials. Ore sales and extraction have their own rates. Free flight continues after the story. The final choice in **Workshop → Meridian** is permanent. Refuge increases interstellar sale prices by 35% of base value and vault pay by 20%. Citadel adds 20 hull to every ship.

![Taking a lifeboat through the minefield](store/screen_4.webp)

### Uncharted signals

Every outer system has a discovery away from the marked routes. On the local chart, press North or T. Hold North to turn toward the bearing. Once lined up, click L3 or press G to cruise. You can keep holding North for steering assistance. The drive slows as you approach. Press South within 250 m to record the find for 650 CR, 3 data, 2 alloy and 1 reputation. A dot beside a star marks a recorded signal. The chart lets you reread its field note. Each of the 48 notes pays once and unlocks a hidden route.

Find three signals in a region for the first mastery bonus. Find all eight to double that bonus. The corresponding ship benefits whenever you fly it.

| Region | Discovery | First mastery bonus | Vault relic |
| --- | --- | --- | --- |
| Ember Gulf | Sun forge | Shrike side kick restores 18 boost | Fireheart vents heat and restores boost on kills |
| Glass Sea | Crystal helix | Wayfarer turret lasts 4 s longer | Ice mirror doubles shield recovery |
| Viridian Shoals | Sailback | Osprey afterburner lasts 1 s longer | Wild seed repairs 6 hull per kill |
| Rust March | Generation ark | Bastion torpedo deals 80 more damage | Long arm adds 32% gun range |
| Violet Veil | Dark lens | Wraith ambush gains another 2× base damage | Quiet star cuts ability cooldowns by 30% |
| Pale Meridian | Solar garden | Hive drone fire rate increases 25% | Dawn engine cuts boost consumption by 40% |

### Equipment and trade

- **Research** costs credits, alloy and data. Six levels each improve hull, shields, gun damage, cooling, boost efficiency, missiles, cargo capacity and survey tools. All 48 levels apply across the fleet.
- **Relic socket** cycles through recovered relics. The first charted vault in each region grants its relic. Opening all 48 charted vaults unlocks a combined relic. Hidden planets have their own vault rewards.
- **Threat level** is voluntary. The first vault unlocks level one. Further levels open at 4, 8, 12 and 16 vaults. Each step raises base field pay by 45% and tightens deadlines or strengthens opponents. Return to zero at a workshop.
- **Freight** sells automatically at another star's harbour. The Cargo tab shows the best unlocked buyer. With freight aboard, the atlas quotes the selected destination. Local demand shifts every three interstellar sales. For 2,400 CR and 6 alloy, rebuilding a harbour adds solar wings, extra traffic and a 45% base-value premium on imports.
- **Guild contracts** are always active. Fulfil one to earn the posted credits, 2 alloy and 1 data. A replacement appears immediately. Every four completions earn one rank, up to five. Each Cartographer rank speeds the beam by 7%, Lifeline adds 8% of base value on interstellar sales and Vanguard adds 3% gun damage.

The atlas uses a fixed layout per star. System jumps switch local space. Home patrols and ore depletion wait for your return. Outer deposits refresh on re-entry. The pilot keeps ship damage, cargo, chapter progress, records and upgrades. The galaxy runs offline without daily resets.

## The Veil

A landing strip is burning on a world missing from every chart. Someone has kept the lights on for sixty-one years.

1. **Find a passage.** Take the Ilex departure after flight school or use **West → Left → Ilex** in free flight. Open the local chart with West, then press North to track the unknown signal. Catalogue it and choose **Cross the Veil**. On later visits press Select in the galaxy atlas to see the routes. An unknown entry points to the star where you can find its signal. Old discoveries already open their passages.
2. **Follow the clue.** Each planet has a harbour, five field jobs and a vault. At Ashwake, press West then North to highlight the Array. Plot a course with South, interact on arrival and survey its three echoes. Alternatively, complete any two different field jobs. West then North now tracks the artefact.
3. **Align the astrolabe.** Face the signal, cruise and press South within 250 m. Tap R2 or Space when the gold spark crosses the mint arc. Release between taps. Align three to five rings. Take as long as you need. A miss costs the perfect bonus. You earn 900 CR, 2 reputation, one prism and a permanent fleet bonus. A clean solve awards a second prism. Each artefact holds a different memory.
4. **Strengthen the find.** Clear three different field sites and open the planet’s vault. Its artefact becomes **Rare** even if you found the vault first. At any dock press **North → Select** to open the Veil Forge. Spend four prisms to make a Rare artefact **Mythic**. Each tier adds one more copy of its original effect. Bonuses stack automatically with research and your equipped relic.
5. **Hunt for lost weapons.** After recovery, the local chart names a paying job. Repeat it even if the row says DONE. Each completed hunt changes the next target across the Veil. A hunt pays one prism, plus two on every fourth hunt and one more at Threat 2 or higher. The first five hunts in a region each have a one-in-eight chance of finding its weapon blueprint. The sixth guarantees it. Check progress in the Forge and equip one weapon modification at **Custom → Weapon tech**.

| Hidden region | Local effect in orbit | Fleet bonus per tier | Weapon blueprint |
| --- | --- | --- | --- |
| Ember Gulf | Boost vents gun heat | +2% gun damage | Flare lance deals 65% more damage within 250 m |
| Glass Sea | Braking recharges shields | +3 shield | Frost siphon turns 12% of gun damage into shields |
| Viridian Shoals | +1 ore per seam | +4 hull | Living alloy repairs hull for 4% of gun damage |
| Rust March | +3 alloy per blockade | +2% gun range | Siege lens deals 65% more damage beyond 450 m |
| Violet Veil | Boost doubles power recharge | −2% power cooldown | Rewind cuts cooldown by 1 s per 50 gun damage |
| Pale Meridian | Boost energy recovers twice as fast | −2% boost cost | Sunburn deals 70% more damage when firing on boost |

Claim **Kite** for free at Fleet after three finds. **Eclipse** needs twelve finds and three Mythics. At 24 and 48 finds, Kite gains 24 pulse damage and Eclipse gains 1.5 seconds of Overdrive each time. At 24 Mythics every ship gains a utility slot. At 48 Mythics each kill restores one missile up to the magazine limit.

### Choosing a fight

Check the local chart before you plot a Watch or Warden course. It compares your current ship with the encounter and shows **Favourable**, **Matched**, **High risk** or **Outmatched**. A warning never locks you out. The rating estimates firepower and remaining hull and shields. Check your active ship’s rating at Fleet after repairing or changing gear.

Try Ilex’s blockade in the Shrike. Before Pyre’s Warden, a shield array and rail lance give you more room for mistakes. Later wings fire faster and lead their shots more closely. Strafe through volleys, watch for the double salvo and break away to recover shields. If you need an easier route, cycle **Workshop → Threat level** back to zero. You can complete each chapter through survey, mining and flying trials.

The opening tutorial keeps its original tuning. Home patrols keep their original armour and burst timing. On the frontier and in Dispatch, some enemies gain a limited amount of armour against powerful weapons. Your upgrades still give you an advantage. Defensive modules, cargo, bank balance and reputation do not make fights harder. A stronger loadout never shortens mission timers.

**Elite strongholds** are six optional Warden vaults, one per hidden region. They have fixed defences for the selected Threat level. Two sentries reduce incoming damage to the Warden by 75%. Take them out first. Destroying the second disrupts enemy weapons for at least 3.5 seconds. Incoming missiles already in flight remain dangerous. The first victory at each stronghold adds four prisms and 1,200 CR to the vault rewards.

Press East or West during the fight and choose **Abandon job** to withdraw. You keep completed field sites and the revealed vault. You can recover the local artefact before winning the battle, then come back with a stronger ship to make it Rare.

## Enemy Intel

Press **Start, then North** or **Esc, then T**. The guide opens on your current enemy. Selecting a deck gun, relay or reactor during the siege brings up the entire Dreadnought. Time stands still while you read. Switch groups with left and right, choose a ship with up and down, and use South (Enter) to stop or start the rotation. East (C) takes you back to Pause.

Watch the third shot. The red **Talon** fires another standard round. A **Lancer** sends a fast blue shot down its twin rails. The green **Mantis** dives in for a close hit. **Maul** fires from two gun pods and **Viper** can cut your thrust with a violet bolt. The gold **Sentry** protects a stronghold. A **Drone** flies with Mother Nine. A **Relay** calls for help, a **Runner** escapes with the bounty and a **Shadow** matches your velocity before an ambush. The four [rivals](#dispatch) each have their own hull and escorts.

Each region has a Warden design. A bar above your sights fills as the Warden prepares its third shot. In a stronghold the gold ring around the Warden vanishes when its last sentry falls. Use that opening to hit the exposed ship.

| Region | Warden | How to dodge |
| --- | --- | --- |
| Ember Gulf | Furnace | Climb or dive through the horizontal fan. |
| Glass Sea | Prism | Change direction just before the blue lance fires. |
| Viridian Shoals | Orchid | Turn away from the slow cluster of green spores. |
| Rust March | Bastille | Reverse your strafe before the shells cross. |
| Violet Veil | Spectre | Spend your missile lock before the pulse hits. |
| Pale Meridian | Corona | Fly through the opening in the wheel of fire. |

## Dispatch

In flight, press **West, then right** or **Tab, then right**. Choose a job and press South or Enter. Clearing the opening patrol also offers a lead into Break the line. Finish active work or the Lantern rescue before launching a sortie. West during a job shows orders and an option to withdraw.

| Job | How to play |
| --- | --- |
| Break the line | Clear three scouts. Destroy the uplink in 12 seconds to prevent reinforcements. Catch the courier in 30 seconds. Bank the bounty or stake it on a duel for double. A lost duel costs the whole stake. |
| Rival bounty | Press North or T on this row to pick an ace. Stop them escaping, then finish their wing. Earn 720 CR plus a medal bonus and learn their weapon tech. |
| Cinder sprint | Fly ten gates in order. Each gate restores 18 boost. Beat your best time to replace your local ghost. Circle back and cross a missed gate from the starting side. |
| Needle flight | Centre the ship through eight narrow gates. A hit costs five accuracy points. |
| Blitz | Score kills in 60 seconds. Clearing a wave supplies two missiles and up to 32 shield. |
| Last stand | Survive escalating waves. Press South in a four-second break or extract via orders after a completed wave. Each wave pays 155 CR. A tow keeps the wave record and forfeits the pay. |
| Cold freight | Deliver coolant through six gates. Speed preserves the cargo. Impacts spoil it. |
| Dreadnought | Earn 9 reputation and defeat any rival to unlock the assault. Victory pays 2,600 CR plus the medal bonus. |

Bronze, Silver, Gold and Ace are worth one to four points. The best medal in each row counts toward unlocks. A successful run pays 40 CR per point earned on that run. Equip the Sunset livery at one point, Ember jets at three and Gold canopy at six. Ten points unlock Overclock, which gives 48% more damage for 32% more heat per shot. Use **Custom** at either dock to equip one weapon modification and toggle individual cosmetics.

### Rival tactics

An ace below one-third health makes a break for it. Finish the chase in 14 seconds and stay within 1,350 m. Escaped aces can ambush you with reinforcements on a long crossing. Retry the bounty directly from Dispatch to avoid that ambush. Only victories increase the difficulty of later bounties against the same rival, up to four wins.

In Last stand, enemy volleys get faster and hit harder after the first three waves. The increase stops after ten completed waves. Use the break between waves to bank your earnings.

| Ace | Watch for | Recovered tech |
| --- | --- | --- |
| Vex | Gets behind you. Reverse and strafe to keep the nose on target. | Arc lightning chains hits to a second ship. |
| Mother Nine | Three drones and repeated lock jamming. Save missiles for a clear lock. | Tractor beam slows the target and delays its guns. |
| Undertaker | Long-range fire that disrupts engines. Close between volleys. | Piercing shot does extra damage to aces and ship systems. |
| Ashfall | The guards absorb part of the damage. Clear them first. | Proximity mines drop behind you as you fire. |

### Assault route

Clear the fighter screen and silence both swivelling deck guns. Fly level beneath the upper deck on the open side. Fire on the two blue relays from inside the trench. Back out and intercept the fighters attacking the bomber wing. When the orange reactor opens, destroy it, then boost beyond 1,250 m in 16 seconds. Watch for flying armour plates.

![Inside the trench facing a shield relay](store/screen_3.webp)

### On the way home

Long plotted flights can pick up a signal. Press South to inspect it or keep flying. At a **Black box SOS** or **Navy cache**, get within 117 m and press South before the 24-second timer expires. Caches can award weapon tech. Fight a **Pirate toll** or pay one freight crate to skip up to 9.2 km. **Civilian escort** gives you 28 seconds to save a transport. Take three gates through a **Rift shortcut** to skip up to 18 km. A **Silent shadow** matches your speed before revealing a rival.

Sorties and detours take place in a separate battle area near Aurelia. The sector's contacts and patrol clock wait while you fly. Returning restores your departure position and plotted route, with any shortcut applied. Incoming shots clear at the transition. Hull damage and spent ammunition carry over. Return to a port to repair and reload.

## First flights

- **Fight at Tethra.** Hold North to bring a raider into view. Steer the crosshair onto the small mint lead circle and fire in bursts. Dodge when the brackets turn gold. Rocks stop shots. Fill the gold lock ring and tap R1 for a missile. The cockpit scope shows relative bearings with short stems for height. Clearing the lane earns 400 CR and 4 reputation. Freighters move in until the next patrol arrives 270 flight seconds later from another direction.
- **Fly to Aurelia.** West opens the chart and pauses the action. Choose Lumen Quay and confirm. Plotted flight turns, accelerates to as much as 2,300 m/s and brakes on arrival. Steer, strafe, brake, boost or press East to take over. L3 engages cruise on a manual heading. Brake or boost to cut cruise. The flight boundary is 98 km from the origin.
- **Answer the Mayday.** Approaching within 1,150 m of Lantern starts a 95-second rescue. Protect the moving freighter from both attackers before its hull fails. Saving Lantern earns 410 CR and 4 reputation plus the two bounties. It also raises the price Vesper pays for fuel. If Lantern is lost, Lumen urgently needs water.
- **Mine the Cinder Belt.** Brake within 350 m and aim at a marked seam. Hold R2, then release in the mint band. Nickel has a broad early window. Gold-marked opal needs a longer charge and tighter timing. Overloading forces a retry. Seams recover separately after 135–190 flight seconds. A launch preserves depletion.
- **Find the Kestrel.** At Tethra Buoy, press South to steady the ship. Track each of three moving diamonds with the beam for 0.76 seconds to earn 215 CR and 2 reputation. Cut the two clamps at the wreck. Broadcasting the log pays 125 CR, 4 reputation and a permanent 14 CR mineral premium. A private sale pays 460 CR and 1 reputation. The choice is permanent.
- **Follow the signal.** The buoy and recorder together reveal Choir Vault. Let the plotted course line you up, release it with East and fly through the three rings in order. Replot to line up a missed ring. The beacon pays 820 CR and 6 reputation. Approach the refuge with two free cargo bays to pick up the survivors. Bringing them to either port earns another 680 CR and 3 reputation.

![Investigating a dark lens near Parhelion](store/screen_6.webp)

## Trade and refit

Start with 80 CR. Dock to sell minerals and any freight from the other port. Repairs and rearming are free. Deliveries and mineral sales earn reputation. Use the Cargo tab to buy one crate at a time. Selling at the point of origin is disabled.

| Cargo | Buy or extract | Sell | Changed price |
| --- | --- | --- | --- |
| Water cells | 42 CR at Vesper | 112 CR at Lumen | 160 if Lantern is lost |
| Helium fuel | 74 CR at Lumen | 146 CR at Vesper | 189 if Lantern survives |
| Nickel | Cinder Belt | 65 CR at Vesper, 95 at Lumen | +14 for a public log |
| Opal | Cinder Belt | 130 CR at Vesper, 160 at Lumen | +14 for a public log |

| Item | CR | Reputation | Fitting |
| --- | ---: | ---: | --- |
| Twin pulse | Included | 0 | Balanced volleys, 640 m |
| Rail lance | 530 | 2 | Fast projectile, 935 m |
| Flux repeaters | 710 | 4 | Rapid fire, 455 m |
| Shield array | 360 | 0 | +45 shield |
| Vector jets | 420 | 0 | Longer and faster boost |
| Heat sink | 510 | 3 | 32% less heat per volley |
| Core drill | 460 | 2 | Wider mining windows and double yield |
| Cargo pods | 580 | 4 | +3 cargo bays, 10% slower turns |

| Hull | CR | Rep | Hull / shield | Bays / missiles / utility slots | R3 or Q |
| --- | ---: | ---: | --- | --- | --- |
| Shrike | Included | 0 | 100 / 60 | 4 / 5 / 1 | Directional side kick |
| Wayfarer | 2,180 | 9 | 155 / 90 | 8 / 8 / 2 | Auto turret for 9 seconds |
| Bastion | 3,000 | 12 | 175 / 85 | 3 / 12 / 2 | Heavy homing torpedo within 1.3 km |
| Osprey | 3,950 | 19 | 85 / 50 | 2 / 10 / 1 | Afterburner for 3.4 seconds |
| Wraith | 4,200 | 17 | 80 / 65 | 3 / 4 / 1 | Cloak for 6 seconds. Fire while cloaked for a quadruple-damage shot. |
| Hive | 5,800 | 23 | 188 / 95 | 6 / 6 / 2 | Three attack drones for 11 seconds |
| Kite | 3 finds | 0 | 118 / 80 | 5 / 7 / 2 | Arc pulse restores boost and hits visible enemies within 580 m for 72 damage |
| Eclipse | 12 finds and 3 Mythics | 0 | 210 / 125 | 4 / 12 / 2 | Overdrive vents heat and fires roughly 1.8× as fast for 5 seconds |

The Yard sells the Wayfarer and Osprey. Fleet sells the Bastion, Wraith and Hive. Installing a utility when full stores the oldest one. Owned gear and hulls can be switched for free. Select the active purchased hull to return to the Shrike. A refit cannot strand cargo.

## Consequences and saves

A tow returns you to the closer port. It costs your cargo and 12% of your balance, rounded up and bounded to 35–280 CR or your remaining credits if lower. A rescue pod returns to the refuge. You retain purchases, reputation, survey progress, depleted seams and the outcome of the distress call.

One local profile lives at `user://sable.json`. Flight saves on key events, purchases, launch, pause, focus loss, suspension, close and every 12 seconds in flight. Shots, enemy positions, the convoy timer, incomplete scans, camera, active job, rival history, medal records and best race ghost survive a reload. Saving flushes a temporary file before replacing the previous snapshot. Saves from 0.1, 0.2 and 0.3 import on first load. The optional first-flight phase defaults to off in an existing 0.4 save. A completed 0.1 wreck counts as a public log. Owned shield and jet modules fill available slots in that order, and surplus modules go into storage. A fresh desktop sandbox uses `-- --fresh` and leaves the profile alone.

Save format 5 extends the existing charts and preserves your equipment, signals and story choices. It tracks hunt and blueprint progress, planetary vaults, forged tiers and partial astrolabe alignments. Keep a copy of an older save if you plan to return to an earlier game version.

## Production notes

- `scripts/radio.gd` pairs two voices per checkpoint using stable keys. Most calls are mutually independent. The flight recorder, convoy and Meridian choices select distinct recordings. A three-knock signal and a fourth reply tie the family scenes together. `radio_ui.gd` places two-line subtitles above the reticle and uses the original flight models in the archive. The first HUD pass moved the panel away from the sector name. The new rescue tug in `models.gd` has two insulated pods and three roof lights. `traffic.gd` moves it around the assigned port using flight time.

- The flight review began with Furnace against Pyre’s bright limb. Its paired exhaust stacks and hot split prow set the scale for the Wardens. Each class has its own silhouette, from the hooked wings of the Mantis to the five rotating pods of Orchid. Strongholds add a separate gold shield ring. Enemy Intel uses the same geometry as combat, including the carrier sections, batteries and relays.
- `scripts/hostile_models.gd` builds 19 original hulls and retains the original Talon from `models.gd`. Each mobile hull has one opaque surface, built at setup and shared by ships of that class. Five pooled contacts cover the biggest wings. `scripts/contacts.gd` resolves identities from existing encounter data, so older saves need no new class IDs. Save format 5 preserves active projectile patterns.

- The Veil uses emissive contours and a regional tint to separate a hidden planet from its parent system. A segmented astrolabe rotates in world space. The spark and mint target arc are drawn at HUD resolution. Kite has swept mint wings and a single engine. Eclipse has two broad gold outriggers. The Forge shows only one regional collection at a time and marks progress with 24 segments.
- `scripts/veil.gd` pairs 48 planet names, artefacts and memories in save order. The second atlas layer uses destination IDs 49–96. The simulator loads one orbit at a time. Fleet bonuses are recalculated when a collection changes or a system is loaded.

- Three Knocks uses the real Kestrel, Vesper and buoy models in the home sector. Camera moves run on a separate clock so reading a transmission never advances a fight. Three timed knocks, synthesized with the existing sound bank, match the pulse rings at the receiver. The reply cuts to the pilot’s own ship. The music is the existing score.
- The guide occupies the gap between the hull and weapon panels. It uses one amber action, a secondary hint and a mint objective. The centre stays clear for the lead circle and moving echoes. The text and effects stay at display resolution. The first HUD review led to wider station and buoy shots, a separate reply angle and more space around the ship’s wings.

- The initial playable 0.4 shot framed the Shrike between Ilex's volcanic limb and the port. The first review prompted new segmented port silhouettes, civilian traffic and folding solar panels. The next pass moved the tow into view and added a visible cable. The camera keeps the ship in frame in the outer showroom. Each region has a port geometry and light colour. Each system chooses a body type, rings, a moon, a distant giant, a course and a discovery location from a stable seed. The dark lens combines a shadow sphere, bright rim and inclined flowing disc. A mint sonar arc guides tracking.
- `scripts/atlas.gd` owns the galaxy layout, guilds, trade and research. `frontier.gd` runs the local jobs and jump transitions. `horizon.gd` reuses the same planet, moon, port, rock, gate, mine and traffic instances between jumps. `outposts.gd` builds the station variants and six discovery meshes. `echoes.gd` holds the 48 field notes. The home sector and original sortie arena remain separate. Saving retains the current position, active challenge, trade origin, field notes, unlocked chapters, port investment, guilds, equipment and final choice.

- The carrier pass started with the approach, a gun emplacement and a relay under the deck in a playable HUD view. Graphite split keels frame ceramic armour and warm windows. Blue conduits lead to protected relays. The exposed core pulses orange. Early firing tests led to dimmer deck lights and an explicit requirement to get inside the trench. The three new hulls use broad orange bomber pods, a purple swept wing and an armoured drone carrier silhouette. The ghost is translucent mint. Flight instructions, power cooldown and wing health stay at display resolution.
- `scripts/sortie.gd` manages departure, records and courses. `operations.gd` runs timed jobs and rivals, `dreadnought.gd` handles collision and assault phases, and `drive.gd` handles manoeuvres, abilities and weapon tech. `fleet_models.gd` and `fleet.gd` build and animate the ship sections, battery mounts, gates, wing and fragments. The escape uses the same trajectories for 26 flying plates in simulation and rendering.

- The 0.2 art pass began with a playable patrol and a close-range salvo in chase and cockpit views. The lead cue now uses the gun direction in both views. The canopy frames the ship-relative radar, with the flight instruments at screen resolution. Eight rock meshes, hull panel seams, hot debris and coloured blast light add depth. Rotating gantries identify the ports, solar sails distinguish Lumen and three pearl crescents mark the hidden refuge. The last gate activates civilian traffic. The sky over Aurelia uses a tilted ring plane and banded cloud shader.
- `scripts/gunnery.gd` solves projectile intercepts and collision. `sector.gd` tracks the rescue, discovery and resource state. `traffic.gd` moves the civilian and escort models on local schedules. Ambient traffic is decorative. The Lantern rescue has its own damage and survival simulation.

- The design plan came first. The first art gate used the playable Shrike, bandits, HUD, planet and rocks at launch and in a close salvo. Reviewing a smaller image led to stronger red brackets, moving the waypoint off the target and a clearer missile prompt. A rear-facing view exposed a seam in the sky. Matching the periodic wave at the back fixed it. The dock preview camera now keeps both wing tips inside the frame. The busier exchange prompted differentiated attack patterns and heat management.
- `scripts/flight.gd` simulates the local sector at 120 ticks per second. `port.gd` owns progression and prices. `space.gd` presents the world, `hud.gd` projects the fire, impacts and instruments. The fixed physics rate is independent of the 60 FPS rendering target.
- The full-size HUD uses a central 1280 × 960 safe area. Vertical view is fixed on TV. A wider viewport reveals extra space on the sides. The game uses Godot Mobile, backface culling, one merged hull surface per ship, sector-based MultiMesh rocks, baked textures and a static sky. Auto evaluates frame times over roughly 450 ms. It reduces 3D scale from 100% through 85% to 70%, with fewer dust streaks. It needs six good seconds to increase detail. HUD, aim, shots and impacts stay at display resolution. MSAA is fixed on startup. Full or Ultra pins full scale and 2× MSAA. Minimum starts at 70% with MSAA off. Software Vulkan in Auto skips MSAA.
- Artwork and implementation were developed with Codex. The interceptor, hauler, raiders, station, salvage ship, satellite and terrain use original geometry in `scripts/models.gd`. The emblem is an original SVG. The panorama, globe and rock textures were generated from seeded, warped value noise using NumPy and Pillow. All three are included in the project. The panorama and Tethra globe use ASTC on Android and BPTC on desktop. The sky samples the base level. The globe and grayscale surface detail use mipmaps.
- The sound bank is synthesized once on startup and reused. Sound generated the original score for a brief of a steady 100 BPM analog sequencer, plucked strings, sustained low bass, floating pads, orchestral horns and a restrained percussion build for dangerous orbital exploration. The 72-second take was trimmed to 58 seconds, faded and encoded to looping Vorbis.
- Bundled fonts are Rajdhani Bold ([license](art/Rajdhani-OFL.txt)) and Noto Sans Display Bold ([license](art/OFL.txt)), from the arcade's existing open font assets. First-party code and assets follow the arcade's MIT license. No network, ads, paid content or analytics.


## Reproduce the checks

Run from the repository root.

```bash
(
  set -eo pipefail
  scratch=$(mktemp -d)
  trap 'rm -rf -- "$scratch"' EXIT
  export XDG_DATA_HOME="$scratch" XDG_CONFIG_HOME="$scratch/config" SABLE_TEST_ROOT="$scratch"
  mkdir -p "$XDG_CONFIG_HOME"
  ./games/sable_reach/run.sh --headless --audio-driver Dummy --import
  for suite in first_flight check routes dispatch atlas_routes expedition veil difficulty contacts radio
  do
    ./games/sable_reach/run.sh --headless --audio-driver Dummy --script "res://tests/$suite.gd" 2>&1 | tee "$scratch/report"
    if grep -Eq 'SCRIPT ERROR|^ERROR:' "$scratch/report" ; then exit 1 ; fi
  done
  ./games/sable_reach/run.sh --headless --audio-driver Dummy --script res://tests/atlas_routes.gd -- --veil
  ./games/sable_reach/run.sh --headless --audio-driver Dummy --script res://tests/difficulty.gd -- --matrix
)
./games/sable_reach/run.sh --headless --audio-driver Dummy --script res://tests/balance.gd
./games/sable_reach/run.sh --debug --resolution 1280x960 --audio-driver Dummy --script res://tests/profile.gd -- --patrol
./games/sable_reach/run.sh --debug --resolution 1280x960 --audio-driver Dummy --script res://tests/profile.gd -- --frontier
export CAPTURE_DIR="$PWD/build/dist/_captures/sable_reach"
./games/sable_reach/run.sh --full --quality=full --resolution 1280x960 --audio-driver Dummy --script res://tests/opening_view.gd
./games/sable_reach/run.sh --full --quality=full --resolution 1280x960 --audio-driver Dummy --script res://tests/review.gd -- --scenes --orbit
./games/sable_reach/run.sh --full --quality=full --resolution 1280x960 --audio-driver Dummy --script res://tests/siege_view.gd
./games/sable_reach/run.sh --full --quality=full --resolution 1280x960 --audio-driver Dummy --script res://tests/atlas_view.gd
./games/sable_reach/run.sh --full --quality=full --resolution 1280x960 --audio-driver Dummy --script res://tests/veil_view.gd
./games/sable_reach/run.sh --full --quality=full --resolution 1280x960 --audio-driver Dummy --script res://tests/difficulty_view.gd
./games/sable_reach/run.sh --full --quality=full --resolution 1280x960 --audio-driver Dummy --script res://tests/contacts_view.gd -- --all
./games/sable_reach/run.sh --full --quality=full --resolution 1280x960 --audio-driver Dummy --script res://tests/radio_view.gd
./build/record_trailer.sh sable_reach --seconds 15 --size 960x720 --bitrate 3200 -- --rendering-method gl_compatibility -- --demo --quality=debug
./build/build_apk.sh sable_reach --release --clean-cache
python3 ./build/validate_repo.py sable_reach
python3 ./build/validate_repo.py
python3 ./build/build_catalog.py
```

Use `--quality=auto` and `--quality=minimum` for the other capture sets and `--resolution 1920x1080` for TV framing. The review freezes physics while Auto reacts to the initial scene in real time, then positions the same subjects at that tier. It converts HDR readbacks to sRGB. The timed pilots run separately with live simulation and no capture. These scripts isolate player progress.

### Guided survey review · 0.6.4

The tutorial keeps the amber instruction below the sights. It confirms the beam is on while searching and shows the echo number and percentage once the mint ring starts filling. Only the guided survey follows diamonds automatically. In free flight, aim at each diamond yourself.

On Linux with Godot 4.8, a 0.5.0 save made after five seconds of off-target fire resumed at Tethra Buoy. With steering centred, simulated R2 axis, Android R2 button, R1, Space and F each completed the three echoes in 2.97 simulated seconds from that checkpoint. Each run ended with 400 CR and five missiles. The first-flight test also checked nonzero controller slots, L2, releasing the beam, manual steering and resuming after the first echo.

Desktop captures on llvmpipe covered the jammer, approach, survey prompt, tracking, half-filled ring and restored signal. Checked OpenGL Compatibility Debug at 1280 × 960 and Vulkan Mobile Full, Auto and Minimum at 1280 × 960 and 1920 × 1080. Full used native 3D with 2× MSAA. Auto and Minimum used 70% with MSAA off. Physical RG477V input, readability and frame pacing remain unverified.

### Open Channel review · 0.6.3

Godot 4.8 headless on Linux reached all 48 exchanges across complementary pilot histories. Checks covered opposite recorder, convoy and ending outcomes, two discovery orders, message interruption and resumption, quiet import of an older save, all subtitle widths, controller input, preserving a dock selection and assigning Porchlight at both ports. The guided opening, contact roster, all Dispatch missions, six chapters, 728 routes, 128 courses, 48 forged artefacts and 251 simulated engagements passed.

Reviewed the Kestrel flyby with incoming messages, a combat interruption, the crew’s return, the dock and pause shortcuts, the radio log, assigning the tug, its patrol at Lumen, a chapter, a paired discovery and both endings. Desktop previews used OpenGL Compatibility Debug at 1280 × 960 on Mesa virgl with Radeon 780M, then Vulkan Mobile on llvmpipe at 1280 × 960 and 1920 × 1080. Full ran at native 3D scale with 2× MSAA. Auto and Minimum ran at 70% with MSAA off. The captures are visual checks. Physical RG477V controls, audio and sustained frame pacing remain untested.

The local arm64 APK is version 0.6.3, Android version code 10. The package and script checks passed. The existing development certificate verified with v2 and v3 signatures. No Android permissions are requested. AAPT2 still flags the unused themed launcher icon reference in the template.

### Enemy Intel review · 0.6.2

The headless Godot 4.8 suite reached every mobile class, compared geometry, sampled 24 angles per hull and checked the Dreadnought preview from a live gun target. It tested the five fighter weapons, six Warden attacks, save and resume during each special salvo, the sentry shield, controller navigation and return to flight. A close interceptor beside Vex initially overwhelmed the starter ship. With a medium-range escort the scripted pilot cleared that bounty in 15.8 seconds. All four bounties, the full siege, the guided opening, the expedition, 728 approaches, 128 courses, the 48 hidden artefacts and 251 simulated combat scenarios passed. These runs use scripted input.

Reviewed the 21 entries at 1280 × 960 in OpenGL Compatibility Debug on Mesa virgl with Radeon 780M. Desktop Vulkan Mobile on llvmpipe covered 1280 × 960 and 1920 × 1080 at Full (native 3D, 2× MSAA), Auto and Minimum (both 70%, MSAA off). Checked the countdown with missile lock, Furnace at range and up close, the explosion, Corona with and without the sentry shield, Pause and six inspection entries spanning all five groups. Physical RG477V input and frame pacing remain untested.

The local arm64 package is version 0.6.2, Android version code 9. Its v2 and v3 signatures match the existing development certificate. The package has no Android permissions. The template still reports an unused themed launcher icon reference.

### Combat balance review · 0.6.1

Godot 4.8 headless on Linux. The difficulty suite ran 251 simulated engagements. The comparison used five loadouts from a stock Shrike to an Eclipse with advanced research and Mythic artefacts. Three pilots used different reaction times and amounts of strafing. An additional pilot corrected aim every 100 ms with steering error. Each test started at the fight with a serviced ship and used the 120 Hz flight model. These scripted runs measure progression and difficulty spikes. They cannot predict human win rates.

| Encounter | Pilot and equipment | Result | Lowest combined hull and shield |
| --- | --- | --- | --- |
| First Warden at Pyre | Delayed corrections, stock Shrike | Won in 13.9 s | 50% |
| Same Warden | Delayed corrections, shield and rail lance | Won in 9.9 s | 71% |
| Alba Warden | Moderate strafe, mid-career Bastion | Won in 15.7 s | 55% |
| Same Warden | Moderate strafe, late Eclipse | Won in 8.4 s | 91% |
| Reliquary stronghold | Moderate strafe, mid-career Bastion | Disabled after 15.3 s | 0% |
| Same stronghold | Moderate strafe, late Eclipse | Won in 22.7 s | 45% |
| Same stronghold at Threat 5 | Heavy strafe, late Eclipse | Won in 37.4 s | 28% |

At normal Threat the moderate pilot failed all six strongholds in a stock Shrike and cleared all six in the highest equipped Eclipse. The last stronghold is deliberately optional. The pilot can withdraw, earn more equipment and return. Checks also covered a save after the first sentry fell, the attack window, duplicate payouts, repeat bounty attempts, Last stand’s difficulty ceiling and the effect of noncombat investments. The tutorial, campaign, Dispatch, 56 home routes, 672 outer and hidden approaches, 128 gate courses and all 48 artefact upgrades passed.

The initial HUD review showed bright terrain behind the new warning and a vault ring in the firing lane. A dark panel now backs the warning and the ring opens outwards at launch. Reviewed the approach, local chart, sentry targets, disruption countdown, double salvo and Fleet rating at 1280 × 960 in OpenGL Compatibility Debug on Mesa virgl with Radeon 780M. Reviewed those views at 1280 × 960 and 1920 × 1080 in Vulkan Mobile on llvmpipe. Full used native 3D and 2× MSAA. Auto and Minimum ran at 70% scale with MSAA off. Physical RG477V controls, readability and frame pacing remain untested.

The local 0.6.1 arm64 APK has Android version code 8. Packaged scripts and v2 and v3 signatures passed verification with the existing development certificate. No Android permissions are requested. AAPT2 still reports the template’s unused themed launcher icon reference.

### The Veil review · 0.6.0

Godot 4.8 on Linux. A fresh Shrike pilot flew from Tethra to Ilex, Pyre and Fallow, tracked their signals and crossed into three hidden orbits. It earned three artefacts, two hunt payouts and a Mythic, reloaded at each port and flew the Kite home with zero kills. The route took 356.1 seconds of simulated flight at 120 Hz. This excludes menus, reading and retries.

Both atlas layers passed 336 of 336 entry approaches and 64 of 64 gate courses each. The slowest hidden approach took 59.1 seconds at a 30 Hz test step. An additional collection test flew to all 48 hidden artefacts and aligned their rings at 120 Hz. It simulated field job completions to check vault upgrades, 65 hunts, forging all 48 Mythics, both new ships and fleet bonuses. Separate checks covered all six weapon drops and effects, regional flight rules, controller navigation, duplicate claims, save migration and a mid-alignment reload. The tutorial, 56 home routes, Dispatch jobs and original expedition passed.

| Desktop preview | Views checked |
| --- | --- |
| 1280 × 960, OpenGL Compatibility, Mesa virgl on Radeon 780M, Debug | Ashwake flight with HUD, passage, hidden atlas, clue, astrolabe, artefact record, Forge, Custom and both ship previews |
| 1280 × 960 and 1920 × 1080, Vulkan Mobile, llvmpipe, Full, Auto and Minimum | Ashwake arrival, alignment, Solis blockade, clue, artefact record, Forge, Kite and Eclipse |
| Both Vulkan sizes, Full | Passage, unknown destination, hunt and blueprint. Also checked all six regional arrivals at 1280 × 960. |

Full used native 3D and 2× MSAA. Auto and Minimum ran at 70% scale without MSAA. These are desktop visual checks. Physical RG477V play and frame timings remain pending.

The local arm64 APK reports 0.6.0, Android version code 7. Archive integrity, packaged game scripts and v2 and v3 signatures passed verification. It uses the same development certificate as the previous download and requests no Android permissions. AAPT2 still reports the template’s unused themed launcher icon reference.

### First jobs review · 0.5.1

Godot 4.8 on Linux. Simulated controller inputs covered the story, partial survey recovery, the shield purchase, backing out of Dispatch, a locked contract, launching Cinder sprint and checking orders. The test pilot flew the course, received one payout including the medal bonus, found the board again through the chart and docked with the shield fitted. A separate branch kept the 400 CR and took Cold freight. Browsing rivals in practice left a pre-introduction save byte-for-byte unchanged. The flight, route, Dispatch, atlas and expedition suites also passed.

| Desktop preview | Views checked |
| --- | --- |
| OpenGL Compatibility on virgl, Debug at 1280 × 960 | Keyboard prompts, title, transmission, firing, survey, chart, refit, job board and debrief |
| Vulkan Mobile on llvmpipe, Full, Auto and Minimum at 1280 × 960 and 1920 × 1080 | Controller prompts, gunfire and bounty with HUD, scan beam, reply, shield preview, departures, Dispatch and first race gate |

Full used native 3D with 2× MSAA. Auto reached 70% scale and Minimum ran at 70%, both without MSAA. Physical RG477V testing and device frame timings remain pending. The local arm64 APK is version 0.5.1, Android code 6. It requests no permissions. Its v2 and v3 signatures use the existing development certificate. The previous themed launcher resource warning remains.

### First flight review · 0.5.0

Godot 4.8 on Linux. The controller test covers reading and skipping the prologue, pausing, aim assistance, boost and automatic approach, reloading a partial survey, choosing a route, docking, buying the shield and all four departures. The practice test restores a pre-introduction save with its original settings and compares the file before and after practice. The flight, dispatch and expedition checks also passed, including all 56 home routes, 336 outer approaches, 64 gate courses and 48 signals.

| Desktop preview | Views checked |
| --- | --- |
| Debug, OpenGL Compatibility on virgl, 1280 × 960 | Transmissions, intercept, boost prompt, survey, chart, refit and next job |
| Vulkan Mobile on llvmpipe, 1280 × 960 and 1920 × 1080 | Kestrel, buoy, aim and gunfire with HUD, beam, reply, chart, shield and departure at Full, Auto and Minimum |

Full used native 3D with 2× MSAA. Auto settled at 70% and Minimum started at 70%, both without MSAA. These are visual checks only. No new frame timings or physical RG477V measurements were taken. The arm64 release build reports 0.5.0, Android version code 5. Its v2 and v3 signatures verify with the same certificate as the 0.4.0 download. It requests no Android permissions. The launcher resource warning described below also appears on this build.

### Development report · 2026-12-28

Build 0.4.0, Godot 4.8 stable on Linux. The flight tests run in an isolated user directory. Controller events are simulated. Gameplay timings use simulated flight time and exclude menus. The automated pilot uses precise stick inputs.

| Gameplay check | Result |
| --- | --- |
| Outer navigation | 336/336 entry-to-site approaches across 48 systems at a 30 Hz test step. The slowest took 59.2 s. The first test caught a double stopping offset before slipstream vaults. The campaign test caught a last gate inside a planet. The layout now leaves clearance. A 120 Hz pilot finished all 48 local races and all 16 slipstream vault courses in the starting Shrike at base threat. |
| Peaceful expedition | A fresh Shrike pilot mined, mapped, raced and unlocked two vaults in each region. Reached all six chapters with zero kills in 2,142.7 s of simulated flight at 120 Hz. Reloaded during events and at chapter breaks, bought upgrades with earnings and returned to the original patrol. This automated timing omits menus, reading and retries. |
| Frontier jobs | Completed the tow, blockade, warden, cipher and slipstream trials. Checked tow expiration, rescue, returning from Dispatch, trade in both directions, port investment and research caps. Tracked all 48 signals, verified both mastery levels and rejected duplicate rewards. |
| Simulated controls | Tested entry into the atlas, a locked jump, locating a guild contract, leaving Tethra, tracking and cancelling an unknown signal, researching plating and committing to Citadel only once. |
| Starting career | Began with 80 CR in a Shrike. Cleared the patrol, Cinder sprint, Needle flight, Cold freight, Break the line and Vex. Reached 3,877 CR, 14 reputation and 18 medal points by 134.7 s. Purchased the Bastion and rail lance, reloaded at port and beat the dreadnought at 206.9 s without a tow. |
| Dispatch and detours | Completed all eight jobs and six detours with an in-flight save and restore. Flew the assault from its normal launch in 74.3 s with a pre-equipped Bastion and rail lance. Four rival wins took 15.8–25.1 s with a Shrike. |
| Outcomes | Checked the missed uplink, banking and doubling, repeat payout protection, rival escape and return, lost bomber wing, blast tow, protected relays, persistent ghost, ship abilities, tech, drift, reversal, skim and seeker dodge. |
| Opening patrol | Holding locate, guns and missile got one kill in 65 s with zero missiles fired. A pilot steering to lead, dodging and tapping on lock cleared all three in 8.22 s and used all five missiles. A separate run saved Lantern. |
| Navigation | Passed all 56 directed approaches between eight sites at a 30 Hz test step with enemies off. Slowest took 46.5 s. Active flight uses 120 Hz. |
| Civilian career | Surveyed Tethra, broadcast the recorder, flew the rings, delivered the crew and traded four water crates. Bought the Wayfarer after 182.7 s. The fixture aligns the work beam directly. |
| State and controls | Passed cover, heat, collision, resource depletion, both recorder choices and convoy outcomes, towing, 0.1, 0.2 and 0.3 save migration, gear capacity, digital triggers, chart, Dispatch navigation, launch, R3, withdrawal, camera, docking, suspend and Android back checks. |

| Desktop view | Renderer and settings | Views inspected |
| --- | --- | --- |
| 1280 × 960 and 1920 × 1080 | Vulkan Mobile, Mesa llvmpipe, Full at native 3D with 2× MSAA | Ilex approach, lifeboat tow, cockpit race, cipher lock, warden and dark lens with HUD. Also checked the atlas, local chart, cargo, workshop and field notes at 16:9. Checked the title, home patrol, chart and dreadnought approach at 4:3. |
| Both sizes | Vulkan Mobile, llvmpipe, Auto reached 70%, Minimum pinned 70%, MSAA off | Compared the same six flight scenes. The 896 × 672 and 1344 × 756 internal buffers soften distant ships. Markers and instruments stay at output resolution. Repeated TV Auto after window focus loss paused two shots. |
| 1280 × 960 | OpenGL Compatibility, Mesa virgl on Radeon 780M, Debug, 100% scale, no MSAA | Initial Ilex flight and port close-up, six regional skies, six types of uncharted discovery, mining, survey, tow, blockade, cockpit course, cipher, warden, atlas, log, workshop, ending and dock preview. |
| 960 × 720 | OpenGL Compatibility, desktop Debug | Reviewed the patrol, jump, cockpit course, warden and lens in the [15-second trailer](store/trailer.mp4). The reel cuts between staged starts. Store stills use the in-game renderer. |

Desktop update intervals include scheduler waits and the 60 FPS cap. Each pass warms up for one simulated second and records 9.2 real seconds without captures. Patrol uses the starting Shrike and switches to the cockpit at 4.25 s and back at 8.5 s. Frontier measures Pyre's warden and escorts in a Bastion with a rail lance. A strict miss counts any interval over 1/60 second. The pause screen reports up to 600 intervals.

| Debug at 1280 × 960 | Samples | Mean FPS | Median ms | p99 ms | Worst ms | Misses | Longest run |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Patrol, initial batch | 551 | 60.0 | 16.7 | 17.4 | 34.5 | 279 | 6 |
| Patrol | 551 | 60.0 | 16.7 | 20.5 | 36.7 | 273 | 4 |
| Patrol repeat | 552 | 60.0 | 16.6 | 19.9 | 29.3 | 264 | 6 |
| Frontier | 552 | 60.0 | 16.7 | 17.5 | 30.1 | 284 | 4 |
| Frontier repeat | 552 | 60.0 | 16.7 | 17.3 | 17.4 | 272 | 4 |

The initial benchmark batch stopped after the first measurement. Both pairs completed on rerun. The longest patrol interval occurred near the first cockpit switch. Desktop timings describe engine updates. Handheld presentation timing requires a physical test.

The Android builder produced `build/dist/sable_reach-rg477v-debug.apk` with debug signing because no release keystore was configured. The signed arm64 build reports version 0.4.0 and Android version code 4. Signature, archive integrity, SHA-256, ASTC textures and packaged font licenses passed inspection. The tested APK has SHA-256 `9eeb59ec3191faa7cdce2a5e526221b9d88c49555169da00637de064ff0d61a6`. Godot replaces the adaptive launcher XML with its themed version. Android AAPT2 reports a remaining reference to the unused template name. The packed adaptive icon has background, foreground and monochrome resources.

**Physical RG477V verification is pending.** Check controller feel and vibration, 4.7-inch text and markers, sleep and resume, first-use shader hitches, audio latency and presentation timing at 60 and 120 Hz. Compare the same patrol and carrier battle cold and after 15 minutes, recording power and fan settings, then repeat over USB-C. The FPS target is 60.
