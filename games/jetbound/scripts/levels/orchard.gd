extends "res://scripts/stage.gd"


func sorter(x: float, rise: float, height := 0.0, width := 764.0):
	device(x, c.floor_y(x) - height, width, "sorter", {"rise": rise, "base": height})


func layout():
	if second:
		mill_race()
	else:
		fruit_run()


func fruit_run():
	terrain(
		[
			760,
			680,
			1910,
			871,
			3010,
			835,
			9250,
			835,
			10530,
			580,
			11440,
			580,
			12660,
			920,
			14800,
			920,
			16000,
			540,
			20000,
			540,
			21200,
			855,
			27100,
			855,
			28400,
			505,
			31300,
			505,
			32500,
			924,
			34400,
			924,
			35700,
			650,
			39700,
			650,
			41000,
			860,
			46800,
			860,
			48000,
			545,
			48900,
			545,
			49900,
			840,
			52200,
			840,
			53100,
			660,
			57500,
			660
		],
		56500
	)
	scatter(
		[2800, 9370, 15160, 20700, 27500, 32000, 35220, 40380, 46750, 52450],
		[2460, 8980, 15160, 20200, 26900, 31600, 39500, 46940, 54250],
		[5550, 10060, 15870, 23150, 27900, 34900, 43300, 47730, 55120],
		[7770, 25600, 45540, 49050],
		[
			1220,
			3060,
			5130,
			8280,
			11420,
			14660,
			16290,
			20640,
			22690,
			25840,
			31170,
			34850,
			38400,
			39960,
			42600,
			46140,
			49250,
			51910,
			56000
		],
		[6420, 9800, 19600, 25220, 29100, 36100, 44980, 53200]
	)
	# The packing sheds. Try the lever under an orange cart before the first inlet.
	split(3696, 4960)
	sorter(3696, 191)
	walk(3696, [Vector3(888, 196, 1090), Vector3(2290, 183, 1520), Vector3(4120, 208, 585)])
	walk(3696, [Vector3(926, 362, 628), Vector3(1720, 526, 1450), Vector3(3560, 465, 866)], 1, Power.MAGNET)
	gap(6240, 512)
	arch(13780, 244)
	gap(16560, 384)
	inlet(17440, 1696, [Vector3(516, 65, -516)])
	# The terrace ramp carries a second trip plate on its upper ledge.
	split(21600, 4950)
	sorter(21600, 178)
	sorter(22496, 166, 314, 830)
	walk(21600, [Vector3(938, 177, 1220), Vector3(2520, 217, -702), Vector3(3510, 193, 930)])
	walk(21600, [Vector3(2010, 633, 1110), Vector3(3470, 556, 922)], 0, Power.DASH)
	gap(23712, 576)
	c.springs.append(28730)
	c.ledges.append(Vector3(29270, 109, 800))
	gap(29840, 432)
	arch(33560, 261)
	inlet(36112, 2160, [Vector3(418, 44, 604), Vector3(1490, 92, -391)])
	# The last chute has an early upper exit, a fragile middle line and a late water jump.
	split(41504, 4810)
	sorter(41504, 201)
	walk(41504, [Vector3(870, 198, -808), Vector3(1980, 178, 1160), Vector3(3510, 203, 771)])
	walk(41504, [Vector3(950, 387, 724), Vector3(1870, 575, 970), Vector3(3280, 580, 985)], 1, Power.GLIDE)
	gap(44224, 615)
	arch(51120, 240)
	gap(53072, 530)
	crates(
		[
			1530,
			Power.DASH,
			10640,
			Power.ARC,
			15650,
			Power.TIDE,
			27410,
			Power.MAGNET,
			35180,
			Power.GUARD,
			48100,
			Power.GLIDE,
			54560,
			Power.ARC
		]
	)
	lines(
		[
			517,
			1850,
			2730,
			4530,
			7670,
			9510,
			10920,
			11740,
			14070,
			16040,
			19210,
			20950,
			22120,
			25350,
			27860,
			30530,
			31960,
			34300,
			35500,
			38730,
			39990,
			41970,
			45920,
			48240,
			49330,
			51740,
			52430,
			54430,
			55580
		]
	)


func mill_race():
	terrain(
		[
			840,
			680,
			2140,
			955,
			4310,
			955,
			5490,
			672,
			7400,
			672,
			8610,
			911,
			15200,
			911,
			16400,
			560,
			20900,
			560,
			22300,
			870,
			24000,
			870,
			25400,
			819,
			31200,
			819,
			32600,
			488,
			37200,
			488,
			38500,
			930,
			40400,
			930,
			41800,
			847,
			48200,
			847,
			49500,
			536,
			54200,
			536,
			55300,
			892,
			57300,
			892,
			58700,
			720,
			65500,
			720
		],
		64640
	)
	scatter(
		[4610, 8270, 15400, 21200, 25100, 31980, 37750, 41370, 48050, 49150, 54700, 58300, 62800],
		[1580, 5310, 14520, 20810, 24600, 31140, 37780, 40960, 48190, 54480, 59040, 61600],
		[5860, 10780, 15500, 19840, 27200, 30050, 33160, 36940, 43840, 47200, 49060, 53520, 59900, 62300],
		[7430, 13040, 16700, 29200, 45500, 57600],
		[
			960,
			2060,
			4600,
			7720,
			9840,
			12860,
			15220,
			16800,
			20360,
			21600,
			24550,
			26590,
			30000,
			32690,
			36790,
			38080,
			40580,
			41530,
			43000,
			46880,
			48530,
			50220,
			53850,
			57370,
			59300,
			62810
		],
		[6700, 11080, 16300, 23400, 30800, 32200, 36570, 41450, 44950, 49950, 58480, 60840]
	)
	arch(3430, 226)
	gap(6528, 512)
	split(9120, 4930)
	sorter(9120, 179)
	sorter(10060, 167, 315, 840)
	walk(9120, [Vector3(905, 185, 995), Vector3(2200, 202, -785), Vector3(3350, 218, 850)])
	walk(9120, [Vector3(1920, 576, 1090), Vector3(3530, 568, 705)], 0, Power.TIDE)
	gap(11536, 592)
	inlet(17760, 1730, [Vector3(533, 86, -508)])
	arch(23180, 260)
	split(25760, 5040)
	sorter(25760, 188)
	walk(25760, [Vector3(850, 172, 639), Vector3(1800, 196, -1065), Vector3(3170, 186, 1230)])
	walk(25760, [Vector3(928, 343, 650), Vector3(1820, 539, 715), Vector3(2780, 570, 1310)], 2, Power.ARC)
	gap(27968, 590)
	inlet(34304, 2090, [Vector3(463, 56, -448), Vector3(1391, 93, -351)])
	arch(39480, 286)
	split(42240, 5060)
	sorter(42240, 201)
	sorter(43160, 150, 349, 790)
	walk(42240, [Vector3(826, 192, 1270), Vector3(2410, 193, 720), Vector3(3500, 208, -767)])
	walk(42240, [Vector3(1950, 625, 1100), Vector3(3610, 573, 1010)], 0, Power.DASH)
	gap(44592, 576)
	inlet(50704, 2290, [Vector3(568, 41, -382), Vector3(1472, 54, -401)])
	arch(56320, 251)
	gap(60592, 623)
	crates(
		[
			710,
			Power.MAGNET,
			4710,
			Power.DASH,
			14850,
			Power.GUARD,
			20220,
			Power.ARC,
			24850,
			Power.GLIDE,
			31380,
			Power.TIDE,
			40280,
			Power.MAGNET,
			48510,
			Power.GLIDE,
			54280,
			Power.GUARD,
			59340,
			Power.DASH
		]
	)
	lines(
		[
			510,
			1770,
			3870,
			4760,
			6020,
			7140,
			8230,
			9690,
			13000,
			14900,
			16600,
			19560,
			21310,
			23500,
			24900,
			26900,
			29300,
			31700,
			33220,
			37200,
			38240,
			40040,
			41200,
			42870,
			46200,
			48600,
			50020,
			53110,
			54570,
			57210,
			58250,
			60130,
			61990
		]
	)


func surface(r, i: int, _t: float) -> Vector3:
	var l: Vector3 = r.course.ledges[i]
	var d: Dictionary = devices[i]
	if r.local.has(i):
		l.y -= d.rise * smoothstep(0, (l.z - 50) * 0.62, r.pos.x - r.local[i])
	elif d.base == 0:
		l.z = 0
	return l


func tick(r, _jump: bool, _held: bool, down: bool):
	for i in devices:
		var l: Vector3 = r.course.ledges[i]
		if r.pos.x < l.x - 220:
			r.local.erase(i)
		var raised: bool = devices[i].base > 0
		if (
			r.pos.x < l.x
			or r.pos.x > l.x + (l.z - 150 if raised else 130)
			or not (down or r.rolling)
			or r.local.has(i)
		):
			continue
		if r.grounded and absf(r.pos.y - l.y) < 35 and (not raised or r.dock == i):
			r.local[i] = r.pos.x
			r.dock = i
			r.cue.emit("lift")


func enemy_position(course, i: int, t: float) -> Vector2:
	var b: Vector3 = course.bots[i]
	var phase := fposmod(t + i * 0.727, 2.4)
	if b.z == 0:
		var x := b.x + b.y * cos(PI * smoothstep(0.45, 1.25, phase)) + b.y * 2 * smoothstep(1.35, 2.4, phase)
		return Vector2(x, course.floor_y(x) - 44)
	return Vector2(
		b.x + b.y * cos(TAU * phase / 2.4),
		course.floor_y(b.x) - b.z + 100 * sin(PI * smoothstep(0.42, 1.45, phase))
	)


func press(r) -> Vector2:
	var dir := 1 if r.boss_hp % 2 else -1
	return Vector2(center(r) + dir * 268, 500 if r.local.has("jam") else 432 + 42 * sin(3 * r.boss_time))


func hint(r) -> String:
	if r.local.has("jam"):
		return "Jump onto the brass catch!"
	return "Roll across the striped plate"


func encounter(r):
	var x := center(r)
	var dir := 1 if r.boss_hp % 2 else -1
	var p := press(r)
	var target := x - dir * 267
	if r.local.has("jam"):
		if r.time - r.local.jam > 3.6:
			r.local.erase("jam")
		elif (
			r.boss_flash <= 0
			and not r.grounded
			and r.vel.y > 0
			and absf(r.pos.x - p.x) < 121
			and absf(r.pos.y - (p.y + 27)) < 54
		):
			r.local.erase("jam")
			r.strike(p)
			r.boss_flash = 1.22
	elif r.grounded and r.rolling and absf(r.pos.x - target) < 88:
		r.local.jam = r.time
		r.cue.emit("lift")
	elif (
		r.boss_flash <= 0
		and r.boss_time > 0.64
		and absf(r.pos.x - (x + dir * 370 * cos(2.2 * r.boss_time))) < 85
		and r.pos.y > 552
		and not (r.rolling and r.grounded)
	):
		r.hurt(p.x)
