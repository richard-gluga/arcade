# Cold Trace · Stealth systems plan

**Give the player a reason to want a guard in the room.** A patrol can catch you. That same patrol can open a locked door, walk past a listening device or discover a false trail you laid in the snow. Watching one full patrol should suggest a plan. Watching a second should suggest a better one.

This is the original design catalogue. Version 2.0 implements a selection of these ideas in 36 missions. See the [campaign guide](CAMPAIGN.md) for playable rules and actual loadouts. Values below are starting points for playtests unless marked **Pier**.

[Field rules](#field-rules) · [Availability](#availability) · [Gadgets](#gadgets) · [Items](#items) · [Places](#places) · [Opposition](#opposition) · [Objectives](#objectives) · [Variety](#variety) · [Build order](#build-order)

## Field rules

**Keep the language of Pier 09.** White hood and cyan ring locate the courier. Amber points to the current task. Red sight sectors stop at cover. A question mark means investigation. An exclamation mark means direct attention. The radar shows current positions and sight sectors. A new information tool needs to reveal something extra, such as an intention, identity or connection.

**Give the frozen setting a job.** Distinguish what a guard can see now, what they just heard and what they can discover later. Fresh prints, a missing seal and a wedged door are evidence. A guard has to encounter evidence to react. Only explicitly marked snow, seals and doors produce it. Ordinary scenery stays quiet.

**Keep mistakes playable.** Suspicion is a chance to improvise. Keep capture on contact or a full detection meter. Use a missed handoff, spent item or interrupted operation to change the next decision. Keep direct confrontation rare and nonlethal. A player who never incapacitates anyone should be able to finish every required objective.

### What already works

| Pier 09 rule | Consequence for new designs |
| --- | --- |
| Walking covers 4.25 m/s. Sneaking covers 2.25 m/s. Ordinary footsteps carry 3.5 m. | Compare a short exposed dash with a longer quiet path. Sneaking still leaves the courier visible. |
| A guard sees up to 7.1 m. Clear sight fills the meter in roughly 0.72 s walking or 1.18 s sneaking from empty. | A two-second job needs real cover or a diversion. Rendered darkness alone grants no protection. |
| Guards can notice someone within 0.88 m even behind them. Contact inside 0.73 m with a clear line catches the player. | Give rear interactions a safe working distance of 1.1–1.6 m and a visible valid arc. Never require brushing a guard. |
| A decoy travels up to 7 m. Its impact attracts guards within 9 m. It recharges in 6 mission seconds. | One throw can pull several people. Guards approach in a straight line, stop at obstructions and retrace their steps. They never abandon direct sight to chase sound. |
| Use reaches the current objective within 1.65 m. The sequence is power, cipher, boat. | Preserve this mission. Future interactions also check the accessible side of a fixture and an unobstructed line to its handle. |

### Controls that fit the handheld

| Action | RG477V / keyboard | Proposed behaviour |
| --- | --- | --- |
| Move and sneak | D-pad or left stick / arrows or WASD. East or L1 / Shift or Z | Keep movement screen-relative. Let the player sneak while using the shoulder shortcut for a gadget. |
| Use | South / E, Space or Enter | Tap for a prompt such as **Knock**, **Take** or **Send**. Hold for a visible progress ring on exposed jobs. Release or move to stop. |
| Gadget | West or R1 / X or C | Hold for a preview, steer with movement, release to commit. Keep Pier's stationary aim at one-fifth mission speed. Show targets, range, cost and who will react. |
| Cancel | South while aiming / E | Cancel without interacting. Releasing on an invalid target also costs nothing. Offer a return-to-self cancel zone for one-thumb aiming with thrown tools. |
| Swap | North / Q | New binding. Toggle between two equipped tools outside aim. Hide this prompt if there is only one. Never cycle through keys or quest items. |
| Review | Start or Android Back / Esc or P | Pause to see the objective, known clues, kit, local rules and optional challenges. Pause or sleep cancels an uncommitted action. |

Show one contextual verb, selected by facing, accessible side and distance. Keep focus steady while holding. Place competing handles apart. Separate **Extract** from other uses and require a short confirmation hold if optional work remains. Reserve the active diamond for one target. Show alternative targets in the paused briefing and on the radar with hollow symbols.

Use the existing 4:3 HUD space for a tool silhouette plus pips or a recharge arc. A sound gets a visible ripple, a timed effect gets a shrinking border, and a hazard gets a distinct outline. Essential feedback must survive muted audio, reduced snow and disabled shadows. No touch, right-stick aim, button mashing or inventory wheel is required.

## Availability

**Pack for the problem.** At most two active gadgets, one passive item and one bulky load. Small credentials, clues and objective pieces have their own automatic pockets. Briefings show what is issued, what can be found and which items must come home. A player can finish with the default issue on a fresh save.

| Supply method | When to use it | Example decision |
| --- | --- | --- |
| Fixed issue | Introduce a verb with a safe rehearsal. Leave the second slot empty. | Learn when to use a survey lens without managing other gear. |
| Choose one | Offer two approaches before entry. Keep the other slot fixed or empty. | Bring a smoke capsule for a crossing or a delay clip to move a shutter from cover. |
| Field loan | Mark a locker or workbench. Return swapped gear to the same locker. | Borrow a winch, retrieve a parcel, then decide whether to keep the winch. |
| Scavenged | Place finite supplies on visible detours, with their effects clear before collection. | Spend time collecting a spare capsule to make the return easier. |
| Local equipment | Attach a capability to a particular fixture. It occupies no slot. | A dispatch board changes a worker's route even in an empty-handed assignment. |
| Restricted issue | State the restriction before entry and give an equivalent environmental opportunity. | Without a decoy, use a pipe knock, a scheduled bell or a deliberate footstep. |

New tools enter the pool after a clear introduction. Later briefs can bring back an old tool in a new context, lend a specialist item for one assignment or allow a choice among familiar tools. Keep charges and credentials local to each attempt. Record discoveries, best results and unlocked practice options across missions. Avoid permanent speed, invisibility or detection upgrades that invalidate a solved puzzle.

**No dead ends.** If a tool is essential, issue it or guarantee a reachable loan. Provide a refill, recall or reusable alternative wherever it can be spent or lost. Keep an empty-charge solution for every optional pick. Show where bulky objects can be set down and how to recover them. Restart restores the same equipment, patrol timing and evidence state.

## Gadgets

**Pier** means playable now. **Core** is the first group worth trying together. **Later** expands a proven rule. **Trial** needs a separate playtest before a mission depends on it. All times below use mission seconds. Previewing a tool slows patrols and timers equally. A timed operation runs at normal speed once committed.

### Observation and deception

| Gadget | Player action and effect | Limit and counterplay | Priority |
| --- | --- | --- | --- |
| Decoy | Throw at a point. Nearby guards turn and investigate the impact. | Six-second recharge. It can pull the wrong guard into the route. | Pier |
| Survey lens | Hold a clear view for one second to read a badge, cargo seal or the next two scheduled stops of a patrol. | Reusable. One pinned reading at a time. A diversion invalidates the forecast. Required evidence stays in the journal. | Core |
| Trail tag | Stick a tag to a marked satchel or crate from within 4 m. Follow its identity through swaps and log readers it passes. | One live tag. Reassigning it ends the old trace. A tagged object can change hands. | Later |
| Contact microphone | Place on a marked partition. Collect a conversation while hiding on the other side. | One recoverable unit with a 4 m listening circle. Machinery drowns it out. A missed exchange repeats. | Later |
| Badge sampler | Match pace behind a staff member in the rear arc for one second to borrow their badge symbol. | One stored use at a matching reader. A turn breaks sampling. Returning to the carrier allows another try. | Later |
| False seal | Aim at a marked cabinet or parcel to leave a convincing replacement after a swap. | Two seals. A close inspection by an auditor exposes the copy. | Later |

### Sound, sight and tracks

| Gadget | Player action and effect | Limit and counterplay | Priority |
| --- | --- | --- | --- |
| Smoke capsule | Throw a 2 m cloud that cuts ordinary vision for four seconds. Show exactly where the red sectors stop. | Two capsules. Fans clear it, thermal scanners see through it, and footsteps and close contact still matter. | Core |
| Wind-up runner | Send a small clicking toy along a previewed straight path. The sound moves with it until it hits cover or travels 6 m. | One toy. It can draw a patrol across a lane. Pick it up or recall it with a noisy chirp. | Later |
| Glint pin | Aim at a reflective sign. A guard who can see it turns toward the flash for 1.5 seconds and stays on post. | Recharges in eight seconds. Screened eyes and active tracking ignore it. No guard walks over. | Later |
| Hush mat | Lay a short sound-absorbing strip over rattling grating. Anyone crossing it stays quiet. | One recoverable strip. It also hides the audible warning of a returning patrol. Pressure plates still register weight. | Later |
| Print roller | Draw a short false trail from the courier's position across marked snow, pointing toward a chosen dead end. | Two runs of up to 5 m. A tracker must see the trail. Fresh snowfall erases both real and false prints. | Trial |
| Folding screen | Deploy a standing fabric screen across a marked open strip. Break optical sight while leaving a walkable gap at either end. | One recoverable screen. A patrol that reaches it folds it down to investigate. Its placement cannot seal a route. | Trial |

### Access, timing and contact

| Gadget | Player action and effect | Limit and counterplay | Priority |
| --- | --- | --- | --- |
| Delay clip | Fit to an eligible switch. Release to queue its normal action six seconds later, then move into position. | One pending command. Cancel at the switch, or recover the charge when it fires. A lost power supply cancels and refunds it. | Core |
| Door wedge | Prop an already open door. Retrieve the wedge to allow it to close. | One wedge. Anyone can use the opening. An auditor removes it and leaves it at the threshold. | Later |
| Pocket winch | Aim at a marked ring, then reel a loose case or low trolley up to 4 m toward the courier. | Reusable. Needs a clear lane. A scrape makes noise, and the object stops safely at people or obstacles. | Later |
| Freeze clamp | Lock a moving mechanical fixture at its current stop for five seconds. | One rechargeable clamp, ten seconds between uses. It holds the existing position, even if that position is inconvenient. | Later |
| Loop patch | Apply to a camera's service pad to repeat its last empty view for eight seconds. | One live patch. The real camera resumes its current sweep on expiry. A local warning marks the last two seconds. | Later |
| Stun cuff | Commit from the marked rear arc of an unaware guard for 0.8 seconds. They sit out for eight seconds, then search locally. | One charge. Another guard can wake them. No effect on machines. Losing the arc aborts the action. Never required. | Trial |

A gadget earns a slot by changing a decision. A decoy **moves** someone, a glint **turns** them and a runner **leads** them. If playtests use all three in exactly the same way, keep the most readable one. Give delays, smoke, screens and freezes a clearly marked end. Reapplying the same effect replaces it without stacking time.

## Items

### Worn gear

Issue at most one. Each item changes a route or trade-off. Display its effect in the briefing and show a small cue when it matters.

| Item | Advantage | Trade-off |
| --- | --- | --- |
| Felt soles | Walk quietly over ordinary grating. | Alarm plates still register weight. They offer no protection from tracks. |
| Snow gaiters | Sneaking leaves no prints on marked snow. | Walking still leaves a trail. Moving slowly costs a patrol window. |
| Insulated gloves | Hold a frozen valve or carry an ice core without periodic warming stops. | The gloves occupy the slot that could quiet a crossing. |
| Load harness | Keep normal walking speed with bulky cargo. | The load still prevents vent travel and gadget use. |
| Staff jacket | Walk through striped public lanes under casual observation. | Sneaking, using gadgets, restricted doors and close badge checks break the cover. Preview the protected area. Trial only. |

### Things found, borrowed or carried

| Item | How it enters play | How it changes the puzzle |
| --- | --- | --- |
| Shift pass | Find in a locker or receive from a worker. | Reusable at one family of matching shapes. A borrowed pass may need returning for a clean exit. |
| Route slip | Read a duty board or overhear a dispatch. | Pins a scheduled movement or handoff to the journal. The player can plan ahead or change the schedule. |
| Fuse | Remove from a marked pair of sockets. | Only one linked circuit can run at a time. The empty socket remains reachable. |
| Service crank | Borrow from a bench. | Opens manual controls during a blackout. Operation is slow and noisy. |
| Spare charge | Collect from a marked supply box. | Restores one pip to the pictured tool, up to its limit. Leave it available if full. |
| Dispatch token | Take from a ticket rack. | Send one request to a matching worker station. The rack issues another once the request ends. |
| Original and replica | Find or receive a matched pair of marked objects. | Swap them at a pedestal. The original goes into the objective pocket. A missing replica leaves a detectable gap. |
| Cipher case | Take the archive case in Pier 09. | The current version advances the objective immediately. Keep small documents hands-free in later missions. |
| Bulky crate | Lift at a handle. Put down on a marked safe patch. | Slows movement and blocks gadget use and vents. Can hold a floor plate down or become cover. |
| Ice core | Lift from a chilled cabinet. | A warmth gauge rises away from chill points. Rechill at any cabinet if it warms up. The sample never becomes permanently unusable. |
| Dead-drop envelope | Receive from a contact or cache. | Leave it with the correct recipient or in the matching chute. A wrong chute returns it visibly. |
| Optional evidence | Photograph or collect a hidden discrepancy. | Adds a new deduction or a debrief entry. Never locks the main route or a later required tool. |

## Places

Give each location one recognizable piece of working equipment. Let the player see an ordinary cycle, interfere with it, then exploit the changed state. These are independent possibilities for future briefs. Moving mechanisms stay on the same gameplay plane. A vent or lift connects two marked endpoints.

### Access and cover

| Fixture | How the player interacts | What else changes |
| --- | --- | --- |
| Cargo and pipework | Hide behind solid freight. At a marked hollow pipe, tap **Knock** to make a 4 m sound at its far end. | Pier cargo already cuts sight and movement. A paired pipe lets the player make a sound somewhere they cannot throw. |
| Staff door | Use a pass, borrow a badge or follow a staff member through. | The closing arc appears on the floor. An occupied threshold stays open. A wedge leaves visible evidence. |
| Shutter | Operate a wall switch locally or with a delay clip. | A closed shutter blocks movement and sight for both sides. Opening a shortcut can expose a previously safe crossing. |
| Inspection glass | Draw a blind from its accessible side. | Clear glass blocks bodies and thrown objects but passes sight. A shut blind stops both sides watching a handoff. |
| Service duct | Preview the far grille, enter hands-free and choose whether to emerge. | Bypasses a checkpoint. A blocked exit allows retreat. A rattling grille warns nearby patrols on emergence. |
| Freight lift | Call the platform, ride it or send an object unattended. | Stops and arrival chime are predictable. A remote delivery can release a pressure plate. Call it back from either end. |
| Floor plate | Stand on it or put a load on it. | Its linked fixture stays active while weighted. A passing patrol can also provide the weight. |
| Turntable | Use a crank to rotate a large solid load between marked stops. | Trades one sight screen for another. A blocked sweep refuses the move and outlines the obstruction. |

### Power, weather and noise

| Fixture | How the player interacts | What else changes |
| --- | --- | --- |
| Twin-fan relay and laser grid | Pier's **Cut power** stops the fans and opens the grid. | Future switchable versions can share a circuit with a helpful door. Mark those versions distinctly. Pier's cut remains permanent. |
| Fuse board | Move a fuse between two labeled sockets. | Preview exactly which lights, reader, fan or pump each position powers. Provide a manual return path. |
| Searchlight | Turn the beam with a wheel, interrupt power or cross between sweeps. | Only a striped, sensor-linked pool can spot a player. Decorative lights and guard flashlights keep their current role. |
| Steam valve | Open a vent or time a crossing with a pressure release. | A short visible plume blocks ordinary sight. The hiss covers footsteps within its ring. The gauge announces clearing. |
| Extraction fan | Change airflow at the switch. | Clears smoke and steam in the striped lane. Its noise masks normal footsteps while running. |
| Bell and stamping press | Ring the bell to call staff or time a noisy action with a press stroke. | The bell summons a role. A press stroke masks one scrape. A visible pendulum provides timing without audio. |
| Fresh snow and blower | Cross a drift, plant false tracks or run the blower to clear them. | Prints persist for 12 seconds or until the next marked gust. A blower draws attention to the cleared patch. |
| Rattling grating | Creep, lay a mat or cross loudly on purpose. | Ordinary movement makes a 6 m sound, sneaking makes a 2 m sound. A boot symbol and expanding rings distinguish this from Pier's silent sneak. |
| Chiller | Rest a core in a cold drawer or restore its power. | Restores the warmth budget. A running compressor masks a nearby exchange. It stops audibly and visibly when full. |

### Traffic, people and information

| Fixture | How the player interacts | What else changes |
| --- | --- | --- |
| Rail trolley | Push between stops, reel by its ring or release the brake and shadow it. | Moving cover exposes the place it just left. End stops clang. A person in the path pauses travel. |
| Conveyor fork | Flip the diverter before a parcel reaches the split. | A wrong turn sends the parcel around a visible return loop. A reader records the route. |
| Container crane | Choose one of two landing pads and confirm the footprint. | A slow transfer opens one view and blocks another. Clear occupied pads first. The motor masks footsteps. |
| Work order board | Spend a token to post a repair or collection request. | The named worker travels between scheduled stops. A posted job can create access or take a needed worker away. |
| Radio booth | Listen for call signs or use a matching token to sound a recall. | Only the pictured duty group returns to its post. The call light shows how long they will stay. |
| Duty roster and clock | Read together to identify a uniform, route or shift change. | Adds a fact to the journal. Repeated events show the next occurrence. No code memorization required. |
| Inspection bench | Compare real markings with a manifest, copy a seal or swap a parcel. | An auditor checks the bench on their next pass. Restoring the seal buys time. |
| Locker and return hatch | Borrow gear, refill a specified charge or recover an inaccessible load. | The locker remembers the item left inside. The hatch moves the original object back to safety and clears its old plate. |
| Intercom and refuge | Call a contact to a marked safe point. Tap **Wait** or **Go** at a post. | Preview the next segment. A threatened contact retreats to the last refuge. The player can scout ahead alone. |
| Mooring and signal mast | Use the boat in Pier. Elsewhere choose a signal, call transport or send only a parcel. | A departure can close the contract, deliver one item or start a visible boarding window. Missed rides circle back. |

**Show cause before commitment.** Focus a control to highlight its partner and preview both states, including which side remains accessible. Use matching shapes on the switch, connected object and radar. A timer needs a winding hand, falling bars or another readable countdown. Show a crossed-out prompt with the specific reason if a move is blocked.

## Opposition

### What the player can do to a patrol

| Approach | How to do it | What can go wrong |
| --- | --- | --- |
| Slip past | Read the next turn, move through the vacated lane and stop behind hard cover. | Another sector may already cover the destination. |
| Turn or pull | Flash a sign for a quick turn. Knock, step loudly or throw a decoy to pull someone off route. | A second listener may arrive. Someone already watching the courier keeps tracking. |
| Borrow access | Trail a courier through a door or place a load while a guard weights a plate. | An early diversion takes the source of access away. |
| Learn a routine | Follow at a distance, observe a handoff or record two stops with the lens. | Interfering with a routine can postpone the event being observed. |
| Approach from behind | Sneak into the marked arc to sample a badge, attach a tag or use a cuff. | A turn cancels the action. Contact remains dangerous. Show the next turn and required hold together. |
| Send on an errand | Request a repair, present a parcel for inspection or issue a recall. | A technician might restore a device the player wanted disabled. |
| Leave a false story | Arrange prints toward a dead end or replace an original with a sealed copy. | Evidence works only when discovered. An auditor can expose it. |
| Separate partners | Lead the mobile guard away while blocking the radio operator's view. | A completed call brings the pair together at the last reported spot. |
| Recover | Break sight, switch direction behind a screen and let the meter drain. | Hiding beside the first place a guard will inspect is risky. A clear path out is worth more than a deep corner. |

### Human roles

One visible prop and one changed behaviour per role. Let players recognize a role before entering range. All mobile staff keep their regular schedules until something happens that they can perceive. Give each a solution with empty gadget slots.

| Role and cue | What changes | Exploit without a gadget |
| --- | --- | --- |
| Pier patrol · red visor | Follows waypoints, checks sounds and retraces the clear path. | Cross after a turn, or deliberately step loudly on the far side of cover. |
| Lookout · long lamp | Turns to inspect sound from a fixed post. Never follows it. | Knock to turn the lamp, then cross behind. |
| Key courier · swinging pass | Opens staff doors and exchanges a satchel. Resumes missed handoffs on the next loop. | Follow through a closing gate or read the recipient's emblem. |
| Technician · tool pack | Visits a marked fault after a visible delay. Repairs only devices with a wrench mark. | Create a fault to open the service path or let them restore a needed circuit. |
| Auditor · clipboard | Checks seals, missing cargo and props on doors, then heads to the reporting desk. | Replace the original before inspection or take advantage of the walk to the desk. |
| Tracker · split snowshoes | Follows the direction of the freshest print they actually see to its last mark. | Lead them off course, then leave the snow for steel or trigger the blower. |
| Dispatcher · tall aerial | Starts a two-second local call on seeing an intruder or damaged seal. | Break sight before a sight call completes. A seal call can be preempted by restoring the seal before discovery. |
| Paired escort · linked insignia | One guard checks a noise while the other faces the shared charge. They exchange jobs at a posted stop. | Time the role exchange or redirect the parcel they protect. Trial only. |

### Machines

| Threat and cue | What it detects | How to deal with it |
| --- | --- | --- |
| Sweep camera · pivoting lens | Ordinary optical sight, with visible stops at the ends of its arc. | Cross behind the sweep, block it with freight or smoke, loop it or cut its marked feed. |
| Thermal scanner · hatched sector | Warm bodies inside its sector, even through smoke. | Cargo and shutters block it. Show the solid remaining sector through any cloud. |
| Pressure strip · ribbed border | Weight regardless of speed or stealth. | Cross by another route, isolate its circuit or send a trolley over it to divert staff. |
| Sound sensor · pulse rings | A sound inside its marked radius during an active listening beat. | Wait for the inactive beat, mask a scrape or trigger it from afar. |
| Inspection drone · moving floor reticle | Sweeps a fixed rail and pauses above mismatched cargo. Ignores ordinary noise. | Send a suspect parcel down a side branch, use roofed cover or interrupt its dock. Trial only. |

### Predictable reactions

1. **Routine.** Read the route, service stop or scan. A forecast represents the current schedule. It clears immediately if that schedule changes.
2. **Suspicion.** A question mark points at the sound, discovered object or footprint. Give an investigator a finite destination. It cannot infer the courier's new position through a wall.
3. **Exposure.** Direct sight overrides investigation. Human sight fills the shared detection arc at Pier rates. Overlapping observers keep the highest rate. A camera can fill the same arc. A plate or sound sensor sends an investigation to its own position.
4. **Local response.** On missions with dispatchers, a completed call redirects one existing responder to the reported spot for six seconds. Show the route on the radar. Never spawn someone behind the player. A call by itself cannot fill detection.
5. **Recovery.** Once clear, detection drains at Pier's 0.8 per second. Finish a finite check, then retrace or rejoin at a reachable waypoint. If blocked, turn back or wait at a marked post. No walking through a closed door.
6. **Capture.** Full detection or unprotected physical contact ends the attempt. Name the cause on the retry screen. Keep retry immediate and the opening pattern deterministic.

When several events coincide, resolve clear sight first, then a completed dispatch, fresh physical evidence, an intentional lure and finally incidental steps. Break ties by proximity and stable actor order. A guard acknowledges the chosen target before moving. A missed routine resumes on a visible cycle. Pier keeps its existing simpler responses.

## Objectives

Choose the decision the player should remember. Use one primary goal, at most two supporting conditions and an optional challenge. A door is generally an obstacle. It deserves a task diamond when the interesting decision is how, when or for whom to open it.

### Find out something

| Task | Completion test | If the opportunity passes |
| --- | --- | --- |
| Identify | Match two independent details such as a seal and the handler's badge, then mark the correct parcel. | A wrong choice highlights the conflicting clue. The parcels remain in circulation. |
| Witness | Keep a handoff in clear view for one continuous second, or record it from an authorized listening point if the brief allows sound. | Participants repeat it. Show the next meeting time. |
| Shadow | Observe the same person at two different route stops without interrupting either exchange. | Keep verified stops. The target resumes their circuit after investigating. |
| Trace custody | Follow the object as it changes hands. Prove the final recipient by logging a tag read or watching the delivery. | Read the dispatch ledger to resume from the last known carrier. |
| Map a system | Confirm which of several switches feeds the marked machine by inspecting links or testing changes. | Record each eliminated possibility. Allow the original state to be restored. |
| Document | Capture two distinct pieces of evidence from useful angles. Show the required framing before committing. | Duplicate views do not count. Keep good evidence and mark the missing angle. |

### Change what happens

| Task | Completion test | Recovery or cost |
| --- | --- | --- |
| Disable | The specified hazard is off when the protected line is crossed. Pier's relay stays off once used. | If a repairable device restarts, use another opening or repeat the cut. |
| Restore | Bring a service online and let one full operating cycle complete. | Restore interrupted power and resume at the start of that cycle. |
| Divert | Have the correct load pass the reader on the chosen branch. | A wrong load loops back. The reader shows its identity. |
| Synchronize | Make two named states overlap for two seconds. A delay, staff routine or weight can maintain the first. | Both states can be reset nearby. Show their timers together. |
| Substitute | Put the replica in the original's place and carry away the original before the next check. | If discovered, retrieve both at inspection and retry on a later cycle. |
| Plant | Leave an item on a specified moving carrier and let it cross a boundary. | Before the boundary, recover a mistake. Wrong deliveries return to a rack. |
| Stage a discovery | Get the designated observer to inspect a prepared clue. Completion occurs when they act on it. | A different finder moves it to lost property. Retrieve it or prepare another. |
| Intercept | Stop a marked consignment before dispatch and remove its payload. | Missed loads go to a return bay. The detour costs distance. |
| Leave no trace | Complete the intervention, return borrowed items and restore all pictured fixtures. | A checklist points to outstanding changes. Inspectors can complicate the return. |

### Move, protect or escape

| Task | Completion test | Recovery or cost |
| --- | --- | --- |
| Retrieve | Take a specific item and bring it to the stated endpoint. | Dropped bulky loads remain marked. Use a return hatch if stranded. |
| Deliver | Put the right item into the right hands. A remote delivery can end the mission at confirmation. | A wrong recipient refuses it and gives a distinguishing clue. |
| Escort | Get a contact between refuges and into safety. The courier may travel separately. | The contact waits or returns to the last refuge when threatened. |
| Keep clear | Let an ally or parcel traverse a marked stretch without inspection. | An interrupted crossing returns to the near post for another signal. |
| Protect a process | Keep a receiver powered for six accumulated seconds while free to leave the panel and manage patrols. | Outages pause progress. A staffed shutoff must be reopened. |
| Recover a sample | Deliver a chilled sample within its temperature range. | A warm sample needs a detour to a chiller. |
| Escape | Reach one valid exit after a change of state. Allow an early difficult exit or a slower safe departure. | Missed transport returns. Always preserve a reachable exit. |
| Break contact | Once the main task is done, reach an unobserved refuge with an empty meter and no active calls. | Switch refuge or wait out the search in cover. A clean approach can finish immediately. |

### Structure and scoring

| Structure | What it changes |
| --- | --- |
| Ordered chain | One event enables the next. Pier 09 establishes this with relay, cipher and boat. |
| Any order | Two simultaneous leads. Doing one changes how the other is approached. Show both in the briefing. |
| Either method | Satisfy the same outcome by two distinct means, such as seeing an exchange or recording it. Close the redundant task on success. |
| Choose a subset | Recover any two of three records. The third is optional and can support a separate challenge. |
| Maintain a state | Keep a condition true through a named event. Show exactly when it will be evaluated. |
| Return changed | Revisit a familiar object after a transfer, repair or patrol change. The way back asks a different question. |

Choose the ending independently. Finish on confirmed proof, correct delivery, an ally reaching safety, restored operations, a clean disappearance or physical extraction. Announce the ending in the briefing. A last-second choice between leaving now and earning an extra distinction needs the same warning in play.

Award a clear for completing required work. Offer one or two **independent** replay distinctions, each recorded across attempts. Examples include **Unseen** (never watched), **Quiet** (no player-caused investigations), **Untouched** (no incapacitation or badge sampling), **Light pack** (no expendables used), **Restored** (all linked fixtures returned), **Witness** (optional evidence) and a tested time target. Mark a lost distinction immediately without stopping the attempt. Never pair Quiet with a required diversion or Unseen with compulsory exposure. Track fastest clear separately from completion.

## Variety

### Reuse a rule, reverse the incentive

| Familiar rule | First use | A different reason to care |
| --- | --- | --- |
| A guard goes to a sound. | Pull them away from an entrance. | Bring the only authorized person to a staff door or make them notice a planted parcel. |
| The amber relay powers machinery. | Kill power to block a sensor. | Keep power on so a belt carries evidence past a reader. |
| Smoke blocks sight. | Disappear through a watched gap. | Keep the air clear until a witness has seen a swap. |
| Snow holds tracks. | Erase the trail to safety. | Draw a trail an investigator will follow toward a clue. |
| A trolley is solid. | Walk in its shadow. | Park it on a plate, sacrificing moving cover for access. |
| A technician repairs faults. | Delay the repair to keep a path open. | Summon help to restore a machine on the far side of a barrier. |
| A bell changes the duty roster. | Send an inspector away. | Bring the correct recipient back before releasing a package. |
| A shutter blocks both sides. | Close it to work unseen. | Open it to observe a handoff from a safer distance. |

### Vary what comes in the bag

These combinations illustrate how to test **the same problem** with different permissions. Each row offers a fallback that can be built into the surroundings.

| Decision | One possible issue | Change the available tools | No-charge alternative |
| --- | --- | --- | --- |
| Get through a staffed door | Decoy plus wedge | Badge sampler alone makes proximity valuable. | Trail the courier through the door. |
| Cross a watched lane | Smoke plus felt soles | A delay clip rewards planning the shutter cycle. | Shadow the moving trolley. |
| Identify a parcel after a swap | Trail tag | Survey lens plus a route slip rewards reading the handoff. | Compare the bench seal and manifest. |
| Hold a passage open | Freeze clamp on a linked mechanism | A winch moves a load onto the linked plate. | Time a guard's stop on the plate. |
| Leave a misleading clue | Print roller | A false seal lets the player choose which cabinet looks untouched. | Lure the auditor to the marked open cabinet. |
| Send a load past a listener | Hush mat | A runner attracts the listener to another lane. | Release the brake on the loud press stroke. |

### Keep a short record for each future brief

- **Decision.** Write one sentence beginning “I'm choosing between …” If the answer is merely which identical switch comes first, change the problem.
- **Difference.** Record the principal verb, loudest threat, most useful fixture, gear restriction, source of pressure and ending. Change at least three from the previous brief. Avoid repeating the same primary verb and ending together across three consecutive briefs.
- **Pace.** Alternate observing, acting and recovering. Follow a narrow timing challenge with a deduction or routing problem. Keep ordinary missed opportunities on short, visible loops. Start with a maximum 12-second wait for another try.
- **Learning.** Introduce one unfamiliar rule at a time, demonstrate it safely and then reverse its value. A familiar object should keep its shape and rules across locations. Restrict a new puzzle to one new specialist or sensor family.
- **Proof.** Write two credible solutions that diverge in how the player thinks. Test every offered kit. Include a route with all optional charges spent, a recovery after suspicion and one reason to replay.

| Baseline | Principal verb | Main threat | Key fixture | Issued kit | Pressure | Ending |
| --- | --- | --- | --- | --- | --- | --- |
| Pier 09 | Retrieve | Crossing patrols | Relay and grid | Decoy | Sight windows | Boat extraction |

## Build order

1. **Keep Pier 09 as the reference.** Record the existing clean route, blocked sight, HUD and resume behaviour. Keep its layout, timings and controls intact. Separate what completes a task from what changes a fixture before adding alternate outcomes.
2. **Try sound and timing first.** In an isolated test space, try a paired pipe, shutter, lookout and delay clip with the current decoy. Prove that moving a guard, turning a guard and moving a barrier feel different. A blocked shutter must never trap a person.
3. **Test information and visibility.** Try a survey lens, route slip, key courier, camera and smoke separately. Verify an observation goal can end immediately, a handoff can repeat and both the radar and sight checks agree when smoke clears.
4. **Test the frozen setting.** Add a small marked drift and one tracker. Try real prints, then a blower, then false prints. Keep this system only if players can predict the tracker's next destination with sound muted.
5. **Expand selectively.** Test moving loads and paired circuits before an escort or coupled patrol. Try disguises, incapacitation and mobile drones last. Cut a tool that routinely solves several unrelated problems or has no clear advantage over a simpler one.

### Checks before designing around a mechanic

- Keep movement, visibility, sound and weight as separate properties. Glass, steam and plates need different combinations. Use the same state for simulation, danger overlays, forecast, interaction prompt and radar.
- Test a reachable default solution and an alternate one from reset. Try a missed cycle, a jammed route, every charge spent, a key item across a closed gate and two actors reaching one stop together. Check that any witness, document or required tool remains obtainable.
- Resolve a tick in a fixed order. Apply committed controls and fixture changes, move actors, evaluate sight and capture, then award surviving completions. Save mission and equipment IDs, claims on objects, device states, pending events, evidence, patrol return paths and remaining mission time on timers. Suspending mid-effect must never duplicate gear or advance a clock in the background.
- Test the full sequence on D-pad alone and left stick alone with the normal face buttons. Check a one-handled prop beside a guard, a turning courier during aim and a shutter reopening under two overlapping sectors.
- Review the playable HUD at 1280 × 960 and 1920 × 1080 in Ultra, Auto and Software Playtest, plus the Linux Debug preview. Check full and reduced effects with audio muted. Record performance separately on a release build on RG477V against the 60 FPS target.

### Source of the baseline

The [game brief and controls](README.md), [mission simulation](scripts/mission.gd), [input and save flow](scripts/game.gd) and [HUD](scripts/hud.gd) define Pier 09. The [hardware guide](../../dev_notes/ANBERNIC_RG477V.md) and [performance guide](../../dev_notes/RG477V_PERFORMANCE.md) cover handheld checks. The campaign guide tracks which proposals have shipped.
