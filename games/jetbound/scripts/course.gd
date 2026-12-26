extends RefCounted
const Power = preload("res://scripts/powers.gd")
const GATE_HALF := 126.0
const GATE_HEIGHT := 445.0
const BREAK_TIME := 0.78
const REBUILD := 3.0
const Journey = preload("res://scripts/journey.gd")
var stage
var revision: int
var treasure: Array[Vector2] = []
var rails: Array[Vector3] = []
var portal := Vector2.ZERO
var walls: Array[Vector2] = []
var deluxe := false
var boxes: Array[Power.Box] = []
var title: String
var finish: float
var hills: Array[Vector2] = []
var stones: Array[Vector2] = []
var nearby: Dictionary = {}
var pads: Array[float] = []
var bots: Array[Vector3] = []
var checks: Array[float] = []
var ledges: Array[Vector3] = []  # left, wheel contact Y, length
var loops: Array[Vector2] = []
var springs: Array[float] = []
var gaps: Array[Vector2] = []
var gates: Array[float] = []
var spikes: Array[float] = []
var vents: Array[float] = []
var bridges := {}  # ledge index -> true for a breakaway span
var boosts := {}  # ledge index -> X of the express pad
var roofs := {}
var forks: Array[float] = []  # starts of the island staircases


func _init(act: int, edition := false, saved_revision := 0):
	revision = saved_revision if saved_revision else Journey.revision(act)
	deluxe = edition or act > 20
	if act == 1:
		cove()
	elif act == 2:
		strait()
	else:
		assert(act > 2 and act <= Journey.TOTAL)
		title = Journey.title(act)
		stage = load(Journey.script_path(act)).new()
		if act >= 21 and act <= 30:
			stage.original = revision == 1
		stage.construct(self, act)
	if deluxe:
		preload("res://scripts/deluxe/routes.gd").decorate(self, act)
	for x in gates:
		roofs[ledges.size()] = true
		ledges.append(Vector3(x - GATE_HALF, floor_y(x) - GATE_HEIGHT, GATE_HALF * 2))
	for ring in loops:
		for i in 12:
			stones.append(loop_center(ring) + Vector2.DOWN.rotated(-(i + 0.5) * TAU / 12) * (ring.y - 51))
	for i in ledges.size():
		if roofs.has(i) or (stage and stage.devices.has(i)):
			continue
		var l := ledges[i]
		for j in range(76, int(l.z) - 37, 115):
			if not boosts.has(i) or absf(l.x + j - boosts[i]) > 106:
				stones.append(Vector2(l.x + j, l.y - 65))
	for gap in gaps:
		if gap.y - gap.x < 850:
			arc(gap.x - 130, gap.y + 120, floor_y(gap.x))
		else:
			# Mark each landing separately. The low point of each arc
			# is on solid ground, including the short breakaway piers.
			var lip := Vector2(gap.x - 140, floor_y(gap.x))
			for l in ledges:
				if l.x > gap.x and l.x < gap.y:
					crossing(lip, Vector2(l.x + 125, l.y))
					lip = Vector2(l.x + l.z - 125, l.y)
			crossing(lip, Vector2(gap.y + 140, floor_y(gap.y)))
	for x in spikes:
		arc(x - 310, x + 310, floor_y(x))
	for crate in boxes:
		for i in stones.size():
			var delta := stones[i] - crate.base
			if absf(delta.x) < 104 and delta.y > -174 and delta.y < -10:
				stones[i].y = crate.base.y - 207 + absf(delta.x) * 0.28

	# A cell contains every stone within magnet reach of any point in it.
	# Keep IDs in insertion order for deterministic simultaneous pickups.
	for i in stones.size():
		var cell := floori(stones[i].x / 512)
		for j in range(cell - 1, cell + 2):
			if not nearby.has(j):
				nearby[j] = []
			nearby[j].append(i)


func crossing(left: Vector2, right: Vector2):
	for i in range(1, 6):
		var f := i / 6.0
		stones.append(left.lerp(right, f) - Vector2(0, 68 + 216 * sin(PI * f)))


func arc(left: float, right: float, base: float):
	for j in 7:
		var f := j / 6.0
		var p := Vector2(lerpf(left, right, f), base - 76 - 188 * sin(f * PI))
		var clear := true
		for l in ledges:
			if p.x >= l.x - 50 and p.x <= l.x + l.z + 50 and absf(l.y - p.y) < 140:
				clear = false
				break
		if clear:
			stones.append(p)


func box(kind: int, x: float, ledge := -1):
	var y := floor_y(x) if ledge < 0 else ledges[ledge].y
	boxes.append(Power.Box.new(kind, Vector2(x, y)))


func pier(x: float, y: float, width: float, fragile := false) -> int:
	var index := ledges.size()
	bridges[index] = fragile
	ledges.append(Vector3(x, y, width))
	return index


func express(x: float, y: float, width: float, skill: int):
	var index := pier(x, y, width)
	boosts[index] = x + width - 125
	box(skill, x + width - 400, index)


# A short climb gives a choice at each landing. Running off the second
# step lands on the middle walk. Jumping again reaches the fast lane.
func stairs(x: float, height: float):
	forks.append(x)
	pier(x, height - 196, 655)
	pier(x + 828, height - 389, 610)
	for i in 3:
		stones.append(Vector2(x - 270 + 93 * i, height - 72 - 66 * i))


func vent_height(x: float, time: float) -> float:
	var phase := fposmod(time + x * 0.013, 2.8)
	return 296 * smoothstep(1.49, 1.76, phase) * (1 - smoothstep(2.28, 2.79, phase))


func cove():
	title = "KITE COVE"
	finish = 52000
	hills = [
		Vector2(-800, 680),
		Vector2(620, 680),
		Vector2(1550, 920),
		Vector2(2330, 590),
		Vector2(2850, 590),
		Vector2(3450, 865),
		Vector2(4660, 865),
		Vector2(5600, 530),
		Vector2(6680, 770),
		Vector2(7810, 815),
		Vector2(8600, 630),
		Vector2(10050, 630),
		Vector2(10900, 870),
		Vector2(16500, 870),
		Vector2(17600, 520),
		Vector2(21000, 520),
		Vector2(22400, 955),
		Vector2(24100, 955),
		Vector2(25100, 550),
		Vector2(25900, 760),
		Vector2(27500, 760),
		Vector2(28800, 450),
		Vector2(29900, 905),
		Vector2(35500, 905),
		Vector2(36900, 590),
		Vector2(41100, 590),
		Vector2(42300, 930),
		Vector2(44200, 930),
		Vector2(45200, 530),
		Vector2(46000, 715),
		Vector2(52500, 715)
	]
	loops = [Vector2(4080, 238), Vector2(23300, 264), Vector2(43400, 250)]
	pads = [3280, 22450, 42450]
	springs = [5940, 24960, 45080]
	checks = [4960, 7780, 10560, 17230, 21900, 25400, 29520, 35760, 41400, 45750, 49300]
	gates = [2600, 16210, 21090, 26960, 35200, 41120, 47640]
	spikes = [6680, 13200, 20280, 26190, 31940, 40100, 46640, 50360]
	vents = [15340, 27720, 34280, 51440]
	gaps = [
		Vector2(9168, 9504),
		Vector2(14080, 14624),
		Vector2(18240, 19824),
		Vector2(32800, 33360),
		Vector2(37376, 39456),
		Vector2(48304, 48912)
	]
	ledges = [
		Vector3(6400, 256, 720),
		Vector3(7370, 350, 540),
		Vector3(25400, 260, 680),
		Vector3(26300, 210, 660),
		Vector3(45500, 196, 640),
		Vector3(46290, 245, 765)
	]
	bots = [
		Vector3(1140, 66, 0),
		Vector3(3070, 65, 0),
		Vector3(5350, 123, 0),
		Vector3(7060, 97, 157),
		Vector3(8230, 84, 0),
		Vector3(10070, 86, 0),
		Vector3(11930, 85, 0),
		Vector3(15100, 85, 190),
		Vector3(17060, 104, 0),
		Vector3(21500, 80, 0),
		Vector3(24600, 92, 0),
		Vector3(27380, 95, 205),
		Vector3(28700, 100, 0),
		Vector3(29130, 98, 0),
		Vector3(31090, 102, 0),
		Vector3(33780, 110, 180),
		Vector3(36220, 92, 0),
		Vector3(39820, 92, 177),
		Vector3(41980, 90, 0),
		Vector3(44680, 105, 0),
		Vector3(47020, 76, 176),
		Vector3(49810, 103, 0),
		Vector3(51020, 89, 0)
	]
	for x in [
		554,
		1790,
		4750,
		6170,
		7250,
		8510,
		9660,
		11380,
		13480,
		15560,
		16680,
		17530,
		21000,
		21770,
		23800,
		25140,
		28030,
		30200,
		31100,
		33540,
		34510,
		36430,
		41300,
		43800,
		45250,
		45780,
		47780,
		49560,
		50760
	]:
		row(x, 5)
	box(Power.DASH, 1490)
	boxes.append(Power.Box.new(Power.GUARD, Vector2(4860, 648)))
	box(Power.MAGNET, 6960, 0)
	# Cliff gardens. Three lanes over the first reef. The high lane
	# earns a tide crossing. The center is a gentler chain of landings.
	stairs(11360, 870)
	pier(12920, 655, 1060)
	pier(14320, 627, 1380)
	express(13030, 295, 1240, Power.TIDE)
	pier(14840, 286, 940)
	# First broken causeway. One landing, then take off from the far end.
	pier(18800, 455, 480, true)
	box(Power.GLIDE, 24410)
	box(Power.ARC, 26630, 3)
	# A broken middle deck and a shorter second high jump.
	stairs(30160, 905)
	pier(31730, 686, 770)
	pier(32840, 654, 590, true)
	pier(33740, 710, 740)
	pier(31880, 332, 690)
	express(32940, 309, 1050, Power.DASH)
	# Falling stair and return jump. Leave the last launch late.
	pier(37880, 491, 422)
	pier(38840, 546, 470, true)
	box(Power.MAGNET, 44340)
	box(Power.GLIDE, 46800, 5)


func strait():
	title = "SUN STRAIT"
	finish = 63520
	hills = [
		Vector2(-800, 680),
		Vector2(920, 680),
		Vector2(2000, 395),
		Vector2(3170, 1030),
		Vector2(5500, 1030),
		Vector2(6550, 770),
		Vector2(7380, 835),
		Vector2(8300, 545),
		Vector2(9900, 545),
		Vector2(11050, 965),
		Vector2(16800, 965),
		Vector2(17800, 595),
		Vector2(21700, 595),
		Vector2(22800, 995),
		Vector2(24500, 995),
		Vector2(25400, 524),
		Vector2(26600, 840),
		Vector2(32700, 840),
		Vector2(33900, 495),
		Vector2(38200, 495),
		Vector2(39400, 925),
		Vector2(41000, 925),
		Vector2(42000, 470),
		Vector2(43400, 770),
		Vector2(48800, 770),
		Vector2(50200, 400),
		Vector2(51400, 825),
		Vector2(56550, 825),
		Vector2(57400, 420),
		Vector2(58900, 720),
		Vector2(65000, 720)
	]
	loops = [Vector2(3980, 215), Vector2(4900, 280), Vector2(23600, 252), Vector2(40200, 285)]
	pads = [2920, 4460, 22800, 39400, 57800]
	checks = [5650, 7460, 10600, 17230, 21500, 25200, 26340, 32900, 38720, 42300, 48600, 51050, 56580, 59000, 61600]
	springs = [1260, 6120, 25230, 41950, 56900]
	gates = [3360, 8520, 16440, 21480, 32440, 38150, 48360, 56280, 59400]
	spikes = [7050, 13280, 15730, 18090, 20600, 27200, 30460, 37120, 43940, 46860, 50800, 55320, 58340, 61060]
	vents = [10980, 14630, 22040, 28580, 33500, 42700, 47500, 51930, 58740]
	gaps = [
		Vector2(9072, 9568),
		Vector2(13760, 14304),
		Vector2(18688, 20016),
		Vector2(29424, 30000),
		Vector2(34240, 36576),
		Vector2(45120, 45760),
		Vector2(52544, 54400),
		Vector2(60128, 60768)
	]
	ledges = [
		Vector3(1610, 166, 635),
		Vector3(6570, 450, 620),
		Vector3(7520, 350, 530),
		Vector3(25600, 234, 660),
		Vector3(26400, 281, 650),
		Vector3(42400, 171, 700),
		Vector3(43270, 243, 530),
		Vector3(57300, 154, 770)
	]
	bots = [
		Vector3(1020, 92, 0),
		Vector3(2340, 115, 170),
		Vector3(2710, 78, 0),
		Vector3(5730, 92, 0),
		Vector3(6790, 117, 153),
		Vector3(7530, 84, 0),
		Vector3(8190, 102, 223),
		Vector3(9800, 84, 0),
		Vector3(10360, 91, 0),
		Vector3(12160, 110, 0),
		Vector3(14990, 91, 0),
		Vector3(17010, 109, 0),
		Vector3(22310, 64, 0),
		Vector3(22630, 65, 0),
		Vector3(24820, 110, 0),
		Vector3(26480, 100, 170),
		Vector3(28010, 82, 0),
		Vector3(31300, 110, 0),
		Vector3(33110, 95, 172),
		Vector3(36840, 45, 0),
		Vector3(39090, 98, 0),
		Vector3(41430, 105, 0),
		Vector3(43360, 92, 0),
		Vector3(46480, 105, 200),
		Vector3(49020, 115, 0),
		Vector3(49490, 85, 0),
		Vector3(51300, 113, 0),
		Vector3(55640, 52, 0),
		Vector3(56510, 78, 0),
		Vector3(59760, 88, 179),
		Vector3(61460, 93, 0)
	]
	for x in [
		500,
		1630,
		2380,
		5290,
		6280,
		7400,
		9780,
		10460,
		11500,
		12220,
		15090,
		16700,
		17300,
		21600,
		22200,
		24100,
		25850,
		27650,
		28920,
		30800,
		32300,
		33700,
		38200,
		40980,
		42200,
		43000,
		46060,
		49100,
		49500,
		51400,
		55070,
		56580,
		57150,
		59520
	]:
		row(x, 5)
	box(Power.MAGNET, 717)
	box(Power.GLIDE, 2120, 0)
	boxes.append(Power.Box.new(Power.GUARD, Vector2(5690, 810)))
	# East wind. The middle bridge buckles, then climbs back to safety.
	stairs(11520, 965)
	pier(13160, 740, 750, true)
	pier(14200, 705, 680)
	pier(15180, 776, 720)
	pier(13280, 384, 660)
	express(14300, 332, 1090, Power.TIDE)
	pier(19180, 455, 360, true)
	box(Power.ARC, 21800)
	box(Power.MAGNET, 26790, 4)
	# Lighthouse steps. The full climb starts after the first reef.
	stairs(27500, 840)
	pier(29020, 626, 910)
	pier(30280, 585, 1170, true)
	express(29200, 266, 1010, Power.GLIDE)
	pier(30820, 300, 730)
	pier(34680, 368, 360, true)
	pier(35650, 457, 498)
	box(Power.DASH, 38670)
	box(Power.TIDE, 42820, 5)
	# Last split. Reach the upper lane over a broken middle jetty.
	stairs(44260, 770)
	pier(45800, 542, 690, true)
	pier(46880, 586, 870)
	pier(45980, 213, 630, true)
	express(46980, 222, 940, Power.ARC)
	pier(53000, 690, 352, true)
	pier(53970, 748, 395, true)
	box(Power.GLIDE, 57590, 7)
	boxes.append(Power.Box.new(Power.GUARD, Vector2(61950, 514)))


func floor_y(x: float) -> float:
	var first := 1
	var last := hills.size() - 1
	while first < last:
		var mid := (first + last) >> 1
		if hills[mid].x < x:
			first = mid + 1
		else:
			last = mid
	for i in range(first, first + 1):
		var b := hills[i]
		if x <= b.x:
			var a := hills[i - 1]
			return lerpf(a.y, b.y, smoothstep(a.x, b.x, x))
	return hills.back().y


func slope(x: float) -> float:
	return atan((floor_y(x + 2) - floor_y(x - 2)) / 4.0)


func water(x: float) -> bool:
	for g in gaps:
		if x >= g.x and x < g.y:
			return true
	return false


func loop_center(ring: Vector2) -> Vector2:
	return Vector2(ring.x, floor_y(ring.x) - ring.y)


func row(x: float, n: int):
	for i in n:
		var p := x + i * 86
		stones.append(Vector2(p, floor_y(p) - 76))


func bot_pos(i: int, t: float) -> Vector2:
	var b := bots[i]
	if stage:
		return stage.enemy_position(self, i, t)
	var x := b.x + sin(t * 1.9 + i) * b.y
	if b.z > 0:
		return Vector2(x, floor_y(b.x) - b.z + sin(t * 3 + i) * 53)
	return Vector2(x, floor_y(x) - 37)
