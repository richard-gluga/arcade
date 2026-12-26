extends RefCounted

const DISTRICTS := ["North Quay", "Ember Works", "Glasshouse", "Kestrel Heights", "Aurora Array"]
const FIRST := [1, 8, 14, 20, 26]
const SHORT := 31
const COUNT := 36
const CELL := 2.0
const RANKS := ["S","A","B","C"]

# A single optional order per mission. These never gate campaign progress.
# Named fixtures get an extra outline on the map and in the world.
const BONUSES := [
	["Use at most one decoy","throws",1],
	["Collect the marked seal","include","3"],
	["Finish without an alert","alerts",0],
	["Use just one decoy","throws",1],
	["Keep both gadgets unused","gear",0],
	["Run the winch within 30 s","time",30],
	["Leave Pulse unused","tool_uses",0],
	["Take only silent steps","loud_steps",0],
	["Divert the pour within 28 s","time",28],
	["Pour on your first fill","retries",0],
	["Finish without an alert","alerts",0],
	["Cut the marked feed","include","2"],
	["Avoid resets and interruptions","retries",0],
	["Use at most one gadget","gear",1],
	["Restore water within 26 s","time",26],
	["Skip the decoys","throws",0],
	["Get both photos within 20 s","time",20],
	["Use just two throws","gear",2],
	["Use the marked cold store","include","3"],
	["Record both taps uninterrupted","retries",0],
	["Finish without an alert","alerts",0],
	["Use at most three pulses","tool_uses",3],
	["Use the marked mast","include","2"],
	["Leave Pulse unused","tool_uses",0],
	["Avoid resets and interruptions","retries",0],
	["Return within 30 s","time",30],
	["Fetch the marked cell first","first","1"],
	["Observe the marked stop","include","3"],
	["Retrieve the marked core","include","2"],
	["Sync on your first attempt","retries",0],
	["Escape without gadgets","gear",0],
	["Map the service tunnel","intel",true],
	["Cast on the first pour","retries",0],
	["Take the maintenance lift","vented",true],
	["Complete both links first try","retries",0],
	["Find the signed deposition","intel",true]
]

static func bonus_met(m) -> bool:
	var order: Array=BONUSES[m.id-1]
	match order[1]:
		"intel","vented": return m.get(order[1])
		"first": return (m.spent+m.done).begins_with(order[2])
		"include": return order[2] in m.spent+m.done
		"gear": return m.throws+m.tool_uses<=order[2]
		_: return m.get(order[1])<=order[2]

static func bonus_target(m) -> String:
	var order: Array=BONUSES[m.id-1]
	if order[1]=="include" or (order[1]=="first" and m.phase==0):
		return order[2]
	return ""

# Short plans are 13 x 11. Two copies of a lowercase letter mark the ends of a
# patrol lane. Facing arrows are cameras. Capitals U D L R are lookouts.
# # = long cover, o = crate, | and - = powered barriers, @ = insertion.
# Task fields are verb, eligible map marks, order, prompt, optional quota.
# Reuse a mark to come back to a fixture. A star follows the gold officer.
const FILES := [
	{ "title":"Pier 09", "brief":"Cut the grid. Take the cipher. Escape by boat.", "kit":"" },
	{
		"title":"Split manifest", "kit":"",
		"brief":"Two seals prove the freight records were forged.",
		"map":"""
..o.......4..
....@....o...
.###..j##....
.....o....##.
...##..b...b.
##...U....o..
...o...#....3
.a....a#.###.
.......#.....
.###......zo.
..1...###..2.
""", "tasks":[
			["take","123","Take any two seals","Take seal",2],
			["hide","4","Lose sight at the ferry","Board ferry"]]
	},
	{
		"title":"Crosswind", "kit":"Smoke",
		"brief":"Stay wide of the lookout. Tap Smoke for cover.",
		
"map":"""
...#..1....#.
.2.#..##...#.
..z..a....a..
##.o.....##..
...#..o......
.b.#.....R..3
...#..##..##.
.b.o.....j...
.....##..o...
..##.....@...
4......#.....
""", "tasks":[
			["photo","123","Photo any two hulls","Take photo",2],
			["hold","4","Transmit the images","Link up"]]
	},
	{
		"title":"Bell buoy", "kit":"",
		"brief":"Land a decoy on the bell across the freight stack.",
		"map":"""
...##...#...3
.a...1a.#.##.
...####.|..z.
.#......#.o..
.#..o...#....
....b.....b..
##.....##..#.
..2j.#.....#.
.##..#..o....
....@.....##.
..o..........
""", "tasks":[
			["bell","1","Hit bell with decoy","Aim decoy"],
			["power","2","Drop the cordon","Cut power"],
			["take","3","Intercept shipment","Seize crate"]]
	},
	{
		"title":"Brass badge", "kit":"Smoke",
		"brief":"Follow the gold officer. Copy a badge out of sight.",
		"map":"""
..#..2....o..
..#.##.##....
...........#.
.k.......k.#.
..##..#..o...
......#....##
...a...o..#..
.o...#....#..
...a.#.##....
.##........@.
.1...#...o...
""", "tasks":[
			["badge","*","Scan the gold officer","Copy badge"],
			["take","2","Lift the ledger","Take ledger"],
			["hide","1","Reach the ferry","Slip away"]]
	},
	{
		"title":"Dead weight", "kit":"",
		"brief":"Move the heavy counterweight. You cannot throw.",
		
"map":"""
..#..2..|...3
1.#..##...z#.
..#......#.#.
.....a..a#...
.o...##..#...
...#.....#..o
.f.#.o.......
...#...###...
.f...oj....#.
..##....@..#.
......#......
""", "tasks":[
			["haul","1","Lift counterweight","Lift weight"],
			["drop","2","Balance the crane","Set weight"],
			["hold","3","Run the winch","Start winch"]]
	},
	{
		"title":"Last tide", "kit":"Pulse",
		"brief":"Black out the pier. Return the fuse after the swap.",
		"map":"""
.3.......@...
...##.##...o.
..o....#.j#..
d..d.#.1..#..
.....#....###
###....o.....
....#.a..a.#.
.o..#......#.
..#.|..#.<...
.z#.#..#..##.
2...#..#....4
""", "tasks":[
			["power","1","Steal the line fuse","Pull fuse"],
			["take","2","Retrieve the master","Take stamp"],
			["swap","3","Stamp the duplicate","Seal crate"],
			["restore","1","Restore surveillance","Fit fuse"],
			["hide","4","Board the icebreaker","Depart"]]
	},
	# Ember Works
	{
		"title":"Slag line", "kit":"Smoke",
		"brief":"Drain both furnaces. Valves attract nearby staff.",
		
"map":"""
##....3.....2
1z.#...##.##.
.#.#.a...a...
...#..#...#..
##....#...#..
...##...o..L.
...#..f...f..
.o.#....###..
.....##j...o.
..##.....#...
......@..#...
""", "tasks":[
			["noise","12","Vent both furnaces","Vent stack",2],
			["hold","3","Cool the casting","Cool mould"]]
	},
	{
		"title":"Casting call", "kit":"",
		"brief":"Draw a patrol to the plate. A decoy rings 9 m out.",
		
"map":"""
.....#.....2.
.##..#.o.##..
..#..#...#...
...a..1....a.
..##....#-...
.#...##....#.
.#.b.....b.#.
......#..o...
...o..##...##
..###....@...
3......#.....
""", "tasks":[
			["lure","1","Lure guard onto plate","Lure guard"],
			["take","2","Steal the pour key","Take key"],
			["swap","3","Divert the pour","Flip lever"]]
	},
	{
		"title":"Quick silver", "kit":"Pulse",
		"brief":"Run the crucible across in 14 s. Refill if it cools.",
		
"map":"""
.........@...
..###..#..o..
.......#.j..#
o..#a..a.##..
...#....o....
.##..##....o.
....<..d.#...
..#...#.##.#.
.z#...#....#.
2.#....d.#.1.
..#......#...
""", "tasks":[
			["start","1","Fill the crucible","Fill vessel"],
			["finish","2","Pour before it sets","Pour alloy"]]
	},
	{
		"title":"Hot stamp", "kit":"Smoke",
		"brief":"Copy the foreman’s badge. Switch the press dies.",
		
"map":"""
....#...1...#
.#..#..##z#..
.#....k....k.
...##...#.#..
..f...#.#...2
#...#...#..##
#.f.#.o......
....#...##.o.
.##...U.#j...
..3.#.....##.
....##..@....
""", "tasks":[
			["badge","*","Read foreman badge","Copy badge"],
			["haul","1","Lift a clean die","Lift die"],
			["drop","2","Install the decoy","Fit die"],
			["photo","3","Document the imprint","Take photo"]]
	},
	{
		"title":"Ground fault", "kit":"Pulse",
		"brief":"Break either feed. Keep the signal clear to upload.",
		"map":"""
..1..#...2...
.###.#.#.##..
...#...#.....
.d...d.#..<..
...#...###.#.
##.#..o..3.#.
...#.......#.
.a......a....
..##.##..o.##
.....#.......
4.o....@..#..
""", "tasks":[
			["power","12","Break either feed","Trip feed"],
			["hold","3","Copy plant telemetry","Connect"],
			["hide","4","Reach the tram unseen","Board tram"]]
	},
	{
		"title":"Red shift", "kit":"Smoke",
		"brief":"Sync both locks. The second must close within 14 s.",
		"map":"""
##..#...#..##
..3.#.4.#....
.o.z#...#.o..
...###-###...
.f.......f...
..##..D..##..
...1.#.#.2...
##...#.#...##
...b..j...b..
..o..###..o..
......@......
""", "tasks":[
			["start","12","Prime either lock","Prime lock"],
			["sync","12","Sync the other lock","Sync locks"],
			["take","3","Retrieve black box","Take box"],
			["hold","4","Transmit plant logs","Send logs"]]
	},
	# Glasshouse
	{
		"title":"Seed bank", "kit":"Smoke",
		"brief":"Take three strains. Use Smoke at the sequencer.",
		"map":"""
.1...#...#..2
.##..#.o.#.z.
...#.a.....a.
.b.#...#...##
...##..#.#..3
...5..L..#...
.b.##....##..
.#.j.#..#...o
.#.o.#..#.##.
...@........4
......##.....
""", "tasks":[
			["take","1234","Take three strains","Cut sample",3],
			["hold","5","Sequence samples","Sequence"]]
	},
	{
		"title":"Flood glass", "kit":"Pulse",
		"brief":"Rewire the pump, photograph the beds, restart flow.",
		"map":"""
...###...#@..
.d......d....
...o.#..#..##
##...#..#.<..
..#.##..#....
.3#...o....#.
..#a....a..#.
..#.###.##.#.
o...>.#....#.
..#...#..#.2.
..#.1...##...
""", "tasks":[
			["power","1","Isolate the pump","Stop pump"],
			["photo","23","Record both beds","Take photo",2],
			["restore","1","Restore water supply","Start pump"]]
	},
	{
		"title":"Green courier", "kit":"",
		"brief":"Change the route slip. Follow the courier west.",
		
"map":"""
#...1.....##.
..#...###....
..##..#...o..
.....k.....k.
.#..#....###.
.#..#..o.....
.f....##..#..
..#......R#z.
..#j.##...#.2
.f......#....
....@...#..o.
""", "tasks":[
			["badge","*","Log the first carrier","Scan pass"],
			["swap","1","Replace route slip","Swap slip"],
			["badge","*","Verify the new route","Scan again"],
			["hide","2","Slip into the reeds","Disappear"]]
	},
	{
		"title":"Night bloom", "kit":"Smoke",
		"brief":"Record both flowers during the light cycle.",
		"map":"""
...@.....#...
.o...##...o..
..j#..D.#..#.
.#.#....#..#.
.#...##....1.
.d.a...a#..##
#..o..#.#....
......#...#..
.d#..###..#..
..#..2....#z.
..#.....##..3
""", "tasks":[
			["noise","1","Start the grow lamps","Start lamps"],
			["cycle","23","Photo two lit blooms","Take photo",2]]
	},
	{
		"title":"Carrier wave", "kit":"Pulse",
		"brief":"Hit both receivers, then cross with the pollen tray.",
		
"map":"""
.1..#..3..#..
###.#.###.#z2
....#..v..###
..o.........o
...a.......a.
.#..###-###..
.#....#...#..
......#d..#..
##.j#.#...#.4
....#...o.#..
..@...#d.....
""", "tasks":[
			["bell","12","Ping both receivers","Aim decoy",2],
			["haul","3","Carry the pollen tray","Lift tray"],
			["drop","4","Pollinate the canopy","Dust trees"]]
	},
	{
		"title":"Cold graft", "kit":"Smoke",
		"brief":"A living sample lasts 14 s. Pick either cold store.",
		"map":"""
4.##....##.3.
.z.#..v.#..#.
.o...#..#..#.
.f.......f...
..#..#.##..##
1.#..#....2..
..##...###...
a....a....#..
...#...##j#o.
.o.#.#..#....
.....#....@..
""", "tasks":[
			["photo","1","Read the sample code","Read label"],
			["start","2","Cut a live graft","Take graft"],
			["finish","34","Chill in either store","Chill graft"],
			["hide","1","Return to the nursery","Check out"]]
	},
	# Kestrel Heights
	{
		"title":"Wiretap", "kit":"Pulse",
		"brief":"Eavesdrop at any two uplinks. Keep out of sight.",
		
"map":"""
..1.##....#..
.#.z..d....d.
.#.##....#..2
...#..##.#...
..>..o...##..
###....#....o
3..#..4#..#..
.#.#.##...#..
.#...aj....a.
...o...##..#.
##...@.......
""", "tasks":[
			["hold","123","Tap two uplinks","Record",2],
			["swap","4","Plant a false feed","Inject feed"]]
	},
	{
		"title":"Open channel", "kit":"Smoke",
		"brief":"Ring a rooftop bell. Draw a human to the antenna.",
		"map":"""
...##.....3..
.1...#.#.z###
##.o.#.#.....
...a..2....a.
.#...#.##..#.
.#...#....v#.
...#....##...
.b.#..o.#..o.
..##j...#....
.b...###..##.
...@.........
""", "tasks":[
			["bell","1","Signal the rooftop","Aim decoy"],
			["lure","2","Lure staff to aerial","Lure guard"],
			["photo","3","Read the broadcast","Read dial"]]
	},
	{
		"title":"Blind spots", "kit":"Pulse",
		"brief":"Switch to Pulse. Each marked lens stays offline.",
		
"map":"""
..#..v.#....3
..#.##...##..
.o...#.#...o.
....d.....d..
##.#...#..#..
...#..o#..#.<
.>.#.###..#..
.....a......a
...#...##..##
##...#....o..
...@.#..#....
""", "tasks":[
			["jam","!","Pulse all three lenses","Aim pulse",3],
			["hold","3","Erase the recordings","Wipe reels"]]
	},
	{
		"title":"High wire", "kit":"",
		"brief":"Lift the antenna. Install it at either mast.",
		"map":"""
..#...1...#..
2.#.#####.#.3
#z..a...a...#
..#...#...#..
..###.#.###..
..b...#....c.
#...o...o...#
..b.#.U.#..c.
.##.#.j.#.##.
..4..###..5..
......@......
""", "tasks":[
			["haul","1","Carry the aerial","Lift aerial"],
			["drop","23","Fit to either mast","Mount dish"],
			["syncside","45","Tune matching side","Tune radio"]]
	},
	{
		"title":"Ghost train", "kit":"Pulse",
		"brief":"Track the drone. Read its cargo at both terminals.",
		"map":"""
....#..@.....
..o......##..
##..#.jo....#
..f.#.#..#...
3...#.##.#.o.
..f.#....#...
#..o..#...###
......#..>...
.z##..#..##..
.2d.......d1.
.###..#...o..
""", "tasks":[
			["witness","12","Watch both drone stops","Log stop",2],
			["hold","3","Send the flight plan","Transmit"]]
	},
	{
		"title":"Black sky", "kit":"Smoke",
		"brief":"Borrow a badge. Line up both relays before reset.",
		
"map":"""
.#...3.|...#4
.#.##..#.#z#.
...f..f#.#...
##...###.#.##
.1..#....<...
.#..#..#..o..
.#...k.....k.
...o...#..##.
.###.#....#2.
....j#.##....
..@..#...o...
""", "tasks":[
			["badge","*","Copy the chief’s pass","Copy badge"],
			["start","12","Start either relay","Start relay"],
			["sync","12","Link the second relay","Link relay"],
			["hold","3","Shut down the tower","Shut down"],
			["hide","4","Reach the glider","Launch"]]
	},
	# Aurora Array
	{
		"title":"Ice echoes", "kit":"Smoke",
		"brief":"Wake both beacons and capture one aurora reading.",
		"map":"""
.....@.......
.4.#..###.o..
#..#.oj.#....
..f...f...##.
...#....#..U.
.o..###.#....
..#.#...#.3#.
..#...o.#..#.
...a....a..z.
###...#..###.
.1..##...#..2
""", "tasks":[
			["bell","12","Wake both beacons","Aim decoy",2],
			["cycle","34","Read either lit gauge","Read gauge"],
			["hide","@","Fade at insertion","Disappear"]]
	},
	{
		"title":"Long winter", "kit":"Pulse",
		"brief":"The first cell opens the habitat service gates.",
		
"map":"""
2..#....#.1..
.#z#.#..#..##
.#.d......d..
....-#..|..o.
..<..|..###..
#.##..3.#....
#....##....#.
..#a.....a.#.
o.#..o.j##...
....#.#....##
.##...#.@....
""", "tasks":[
			["haul","12","Retrieve either cell","Lift cell"],
			["drop","3","Supply habitat","Fit cell"],
			["remaining","12","Find the other cell","Lift cell"],
			["drop","3","Restore life support","Fit cell"]]
	},
	{
		"title":"Ice witness", "kit":"Smoke",
		"brief":"Watch a drone delivery and intercept its handler.",
		
"map":"""
##...#......2
.1.#.#..##z#.
.d.#....#..#.
..##.o..#....
.....k.....k.
.d##....#..#.
.3..#.###..#.
..#.#....o...
..#jf.....f..
..o....##.#..
....@.....#..
""", "tasks":[
			["witness","13","Record either stop","Log drop"],
			["badge","*","Trace the handler","Read badge"],
			["swap","2","Substitute a sample","Switch vial"],
			["hide","@","Leave no witnesses","Slip away"]]
	},
	{
		"title":"Pressure drop", "kit":"Pulse",
		"brief":"Flood the airlock, collect cores, restore the seal.",
		
"map":"""
.2.#.3..#..4.
.#...##.#.##.
...d......d..
###-####-####
.#...#....v..
..a....a...o.
.o..#.#...#..
..>.#1#.#.#..
.##.....#...5
....###...##.
...@...o.....
""", "tasks":[
			["power","1","Vent the airlock","Drain lock"],
			["take","234","Claim two cores","Lift core",2],
			["restore","1","Reseal the airlock","Restore"],
			["hold","5","Isolate the samples","Quarantine"]]
	},
	{
		"title":"Polar night", "kit":"Smoke",
		"brief":"Photograph the lit charts. Prime the two burners.",
		
"map":"""
......@......
##..##.##..##
..f...j...f..
5.#...o...#.4
..#.#...#.#..
#...###.#.##.
...#a.2...a..
#..#....#..##
.z..o...#....
.##...D.#.#1.
.3..##....#..
""", "tasks":[
			["cycle","123","Record two lit charts","Read chart",2],
			["start","45","Prime either burner","Prime"],
			["sync","45","Ignite second burner","Ignite"],
			["lure","2","Draw staff to chart B","Lure staff"]]
	},
	{
		"title":"Whiteout", "kit":"Pulse",
		"brief":"Publish the proof. Backup power covers the runway.",
		
"map":"""
.2...#....#.3
##.#.#.##.#z.
...#..d....d.
.#.##.###.#..
.#...k.....k.
...#..#.#..#.
##.#..#.#.##.
1..#.>...#..4
.#.f....f..#.
...###j###...
..5.@.<...o..
""", "tasks":[
			["badge","*","Identify the director","Read badge"],
			["power","1","Isolate command","Cut power"],
			["photo","23","Prove both transfers","Take photo",2],
			["hold","4","Publish the dossier","Go live"],
			["hide","5","Fly out undetected","Depart"]]
	},
	{
		"title":"Blue freight", "kit":"Pulse", "brief":"Stop the prisoner train. Watch for the crossing lights.",
		"band":8, "hazard":"Express crossing",
		"map":"""
.......#............4..
..###..#...###-#####-##
.3.....#..v.........oo.
....b.........b...z...s
###..#####..###...###..
.................<.....
...2.##..##..##..o..#5#
.......................
.......................
............k.......k..
#####...####....####...
.....i#.1.......6......
.a...a#......###....o..
.###..#.R.....c......c.
.........###.....###...
...jo.7................
.@...................8.
""", "tasks":[
			["take","1","Steal the wagon list","Lift list"],
			["badge","*","Copy the driver\u2019s pass","Copy pass"],
			["power","2","Isolate the sidings","Cut power"],
			["hold","3","Read the black box","Decode"],
			["swap","4","Divert prison cars","Switch rails"],
			["restore","2","Start the engine","Ignite"],
			["photo","5","Verify the passengers","Take photo"],
			["bell","6","Signal the crew","Aim decoy"],
			["take","7","Find the ferry keys","Take keys"],
			["hide","8","Board the rescue ferry","Board ferry"]]
	},
	{
		"title":"The crucible", "kit":"Smoke", "brief":"Steal the mould and cast a key. Belts reverse every 6 s.",
		"band":8, "hazard":"Reversing conveyor",
		"map":"""
.....#..........#........
..4..#z..o..##..#...###6.
.....#k........k#........
.###...#####....#.####...
............5...#d.....d.
####-####-####.##..o..###
..f.....f.2...^.....U....
s.###..#..##..####7...###
.........................
###.....#..o..###.####...
..3....>.........b.1...b.
.....#...a.....ao.....#..
.###.#...####.....###.#..
.....#.8.....i.......j#..
.9......................@
""", "tasks":[
			["noise","1","Bleed the pressure","Vent"],
			["photo","2","Read belt timings","Record"],
			["power","3","Trip the furnace grid","Trip grid"],
			["haul","4","Steal the master mould","Take mould"],
			["drop","5","Set up the forge","Fit mould"],
			["hold","6","Copy the key profile","Trace"],
			["start","7","Draw molten steel","Pour"],
			["finish","5","Cast before it cools","Cast key"],
			["restore","3","Restart the line","Restart"],
			["take","8","Collect the forged key","Lift key"],
			["hide","9","Leave on the ore tram","Board tram"]]
	},
	{
		"title":"Rain archive", "kit":"Smoke", "brief":"Follow the irrigation lines. Sprinklers hide movement.",
		"band":11, "hazard":"Sprinkler curtain",
		"map":"""
.....#.....#.....s
.....#.7...#......
.###.#.....#.o..##
.....#d.......d.6.
###..#.###..###...
.5........D.z.....
...#..9.o...#.....
...#.###......####
...#.b........b...
.####...###..o....
.k......k.....4.#.
................#.
.3###..###..###.#.
.....>..........#.
###-####-####-####
..a.........a.....
....##..o...##..2.
..#.......<i......
..#...####...####.
..#...f........f..
...jo....1.###....
.@.............8..
""", "tasks":[
			["bell","1","Ring the water bell","Aim decoy"],
			["power","2","Drain the lower lock","Drain"],
			["badge","*","Read the botanist\u2019s ID","Copy ID"],
			["take","34","Gather both samples","Cut sample",2],
			["cycle","59","Read both lit labels","Photograph",2],
			["hold","6","Sequence the evidence","Sequence"],
			["haul","7","Rescue the seed bank","Lift tray"],
			["drop","4","Load the seed vault","Store tray"],
			["restore","2","Flood the lower lock","Restore"],
			["hide","8","Escape through reeds","Take skiff"]]
	},
	{
		"title":"Skybridge", "kit":"Pulse", "brief":"Hijack the feeds. Sneak to brace against rooftop gusts.",
		"band":9, "hazard":"Crosswind",
		"map":"""
......#.................
..5##.#...o..###...###..
.f...........f....6..v..
.......####...#c......c.
###..o........#..##..###
...........L..#.....z...
s..####...##....o..##...
...3d........d<.....4...
.##..###..##..##..o..###
........................
####..###...####...##...
.......^.....b....i...b.
....#...o..###.#...####.
....#.1........#7.......
###.#..###..o..#.###....
.....a.......a......2...
...j###......###.....##.
.@.....................8
""", "tasks":[
			["take","1","Lift the glider chip","Take chip"],
			["hold","2","Hijack traffic control","Jack in"],
			["jam","!","Jam three roof lenses","Aim Pulse",3],
			["witness","34","Log a relay flyby","Log relay"],
			["start","56","Prime a broadcast mast","Prime"],
			["sync","56","Link the other mast","Link"],
			["bell","4","Spoof a landing tone","Aim decoy"],
			["hold","7","Transmit the testimony","Transmit"],
			["hide","8","Launch the glider","Launch"]]
	},
	{
		"title":"Open verdict", "kit":"Pulse", "brief":"Free the witnesses. Stand still under the moving scan.",
		"band":10, "hazard":"Motion scan",
		"map":"""
s........#........#........
..####...#..o.##..#..####..
...6.....#........#.....7..
##..###...####....#.o..##..
.....c........8.c...v......
.####..##..o..#####...#####
.....R...z.........b.....b.
..#...###..##..##..##..o..#
.4#..k...............k..5..
..#.###.....o..###...####..
...........................
####...####...##..o..######
...d....^.........d........
####-#######-#########-####
.......i.................3.
...####...###...##..o..###.
..1a......a....f.....f..<..
###...##..o..##.####...##..
..................j..o.2...
.............@............9
""", "tasks":[
			["take","12","Secure both court keys","Take key",2],
			["power","3","Cut the prison grid","Trip grid"],
			["badge","*","Steal Venn\u2019s clearance","Clone ID"],
			["bell","45","Signal both cell blocks","Aim decoy",2],
			["hold","6","Open the west cells","Free crew"],
			["photo","7","Photograph Venn\u2019s files","Copy files"],
			["hold","8","Open the east cells","Free crew"],
			["restore","3","Power up the runway","Restart"],
			["jam","!","Blind all three lenses","Aim Pulse",3],
			["hide","9","Evacuate on the tiltrotor","Fly out"]]
	}
]

static func district(id: int) -> int:
	if id>SHORT: return id-SHORT-1
	for i in range(FIRST.size()-1,0,-1):
		if id >= FIRST[i]: return i
	return 0

static func list_for(zone:int)->Array:
	var entries:=range(FIRST[zone],FIRST[zone+1] if zone<4 else SHORT+1)
	entries.append(SHORT+1+zone)
	return entries

static func story()->Array:
	var order: Array=[]
	for zone in 5: order.append_array(list_for(zone))
	return order
