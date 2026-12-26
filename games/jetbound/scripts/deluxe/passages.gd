extends "res://scripts/trail.gd"

# Revision 1 courses still reconstruct from SCORE in routes.gd. The new middle
# acts thread each region's own devices through approach, climb and payoff.
const CHAPTERS = [
	"HTDF GABD SLTA RFDH CPLG WBFE DATV FHLC GREA",
	"DTFA HDBG LTFD ARCL WHEF TLBG DSAE FCET",
	"BDHF RSDL VCTF GLAD WHLE AHFG RBCT EDVP",
	"DGTA FBRD GCAL TVLF DGRE HAWC EFTG LBDR",
	"SDWA FGLD HBFE SCLT WBDL FASH EWRL GTEA",
	"HDLS BWFD PVGL CARE LSFB HDSA LCFD WRGE",
	"HTDG ADFH GBLD TPLF DCAR HTGE FDLW HALG",
	"DFWB SDGH LBFD AEWC RHLB GDFV LEWA BCET",
	"RDGB WDFH LCRG VDLT FGER BWLF CDRG HEVA",
	"ATDF BWDL AHFG ELCS TDBE LFRA GHLD WECT",
]
const CALLS = [
	"Roll on blue to ride the crest",
	"Roll on the striped plate",
	"Ride the bubbles, then jump",
	"Jump between freight cars",
	"Jump through the tassel",
	"Jump on the cap for height",
	"Keep speed over glass",
	"Jump into the prism",
	"Wood shields you from bolts",
	"Roll over the brass switch",
]
var original := false
var lessons: Array[Vector2] = []
var mechanism
var sections: Array[Vector3] = []


func prepare_region(zone: int):
	if zone > 1:
		mechanism = load(preload("res://scripts/journey.gd").script_path(zone * 2)).new()
		mechanism.act = zone * 2
		mechanism.second = true
		mechanism.forks = forks


func lesson(r) -> String:
	for p in lessons:
		if r.pos.x >= p.x - 1170 and r.pos.x < p.y:
			return CALLS[act - 21]
	return ""


func passage(letter: String, area: int):
	var variant := "DLE".find(letter)
	assert(variant >= 0)
	var from := x
	straight(1480)
	lessons.append(Vector2(x, x + 380))
	var first: int = c.ledges.size()
	match area:
		1: surf(variant)
		2: mill(variant)
		3: dive_bell(variant)
		4: express(variant)
		5: festival(variant)
		6: canopy(variant)
		7: causeway(variant)
		8: mirrors(variant)
		9: rigging(variant)
		10: movement(variant)
	if mechanism:
		for i in range(first, c.ledges.size()):
			if devices.has(i):
				mechanism.devices[i] = devices[i]
	sections.append(Vector3(from, x, variant))


func surf(k: int):
	# Two entry speeds, a braking lane and a high spray crossing. The water
	# ramp is only solid for the courier who caught it on the striped lip.
	var width := 1180 + 184 * k
	var rise := 181 + 44 * k
	device(x, y, width, "swell", {"rise": rise})
	road([V(width - 15, rise - 8, 1610 + k * 160)], 0, [Pull, Dash, Arc][k])
	c.spikes.append(x + width + 525)
	if k == 1:
		road([V(width + 1850, 123, 1140), V(width + 2040, 408, 1325)])
		gap(x + width + 2190, 566)
	elif k == 2:
		c.vents.append(x + width + 2240)
		road([V(width + 2080, 178, -916), V(width + 2365, 459, 1507)], 1, Sail)
		crawl(width + 3350)
	straight(width + 3380 + k * 820)
	c.row(x - 630, 5)


func passage_surface(r, i: int, time: float) -> Vector3:
	if mechanism:
		return mechanism.surface(r, i, time)
	var l: Vector3 = r.course.ledges[i]
	if r.local.has(i):
		l.y -= devices[i].rise * smoothstep(0, l.z - 130, r.pos.x - l.x)
	else:
		l.z = 0
	return l


func advance_devices(r, jump: bool, held: bool, down: bool):
	if mechanism:
		mechanism.tick(r, jump, held, down)
		return
	for i in devices:
		if devices[i].kind != "swell":
			continue
		var l: Vector3 = r.course.ledges[i]
		var dx: float = r.pos.x - l.x
		if dx < -110 or dx > l.z + 95:
			r.local.erase(i)
		elif dx >= 0 and dx < 194 and not r.local.has(i) and r.grounded and (down or r.rolling) and r.vel.x > 210:
			r.local[i] = r.time
			r.dock = i
			r.vel.x = maxf(1200, r.vel.x)
			r.boosting = 0.5
			r.cue.emit("rush")


func mill(k: int):
	# Stay curled for a second lift or release at the first balcony.
	var up := 185 + k * 35
	device(x, y, 884, "sorter", {"rise": up, "base": 0})
	if k:
		device(x + 862, y - up, 1125, "sorter", {"rise": 215, "base": up})
		road([V(2130, up + 197, 1360), V(3840, 303, 1020)], 0, Pull if k == 1 else Sun)
		road([V(2110, 140, -975)])
		crawl(2830)
		if k == 2:
			gap(x + 3720, 536)
			c.vents.append(x + 5230)
	else:
		road([V(921, up - 16, 1554), V(2780, 316, 993)], 0, Dash)
		c.gates.append(x + 4860)
	c.spikes.append(x + 1455)
	end_road(5370 + 800 * k)


func dive_bell(k: int):
	# The second valve can be boarded from either the first lift or the catch.
	device(x + 67, y - 89, 1010, "grate", {"rise": 304.0 + k * 37})
	crawl(865)
	if k == 0:
		road([V(1260, 385, 1680), V(3342, 207, 1004)], 0, Tide)
	elif k == 1:
		device(x + 1260, y - 246, 1002, "grate", {"rise": 362.0})
		road([V(2482, 544, 798), V(3590, 624, 1496)], 1, Sail)
		crawl(3620)
	else:
		road([V(1162, 492, 1107)])
		device(x + 2414, y - 345, 934, "grate", {"rise": 283.0})
		road([V(3541, 615, 1287), V(5080, 450, 747)], 0, Pull)
		c.vents.append(x + 4620)
	road([V(1493, 88, 755), V(2584, 162, -767)])
	gap(x + 1840, 508 + 43 * k)
	c.spikes.append(x + 3220 + k * 1132)
	end_road(4880 + k * 921)


func express(k: int):
	# A shorter car passes beneath an opposing string of wagons.
	var length := 955 - k * 58
	for j in 3 + k:
		var offset := 95 + j * 1105
		var height := 142 + (j % 3) * (81 + 15 * k)
		device(x + offset, y - height, length, "car", {"phase": 2.53 * j + k})
		c.stones.append(Vector2(x + offset + length / 2, y - height - 65))
	if k:
		road([V(2440, 477, 1498), V(4330, 501, 1194)], 0, Dash)
		c.vents.append(x + 3370)
		crawl(4110)
	c.spikes.append(x + 775)
	gap(x + 1790, 492 + 44 * k)
	if k == 2:
		gap(x + 5060, 557)
	end_road(4976 + 1040 * k + (967 if k == 1 else 0))


func festival(k: int):
	# Each tassel grows the next fan just before the player's descent.
	var spacing := 1195 + 77 * k
	for j in 2 + k:
		var a := 346 + j * spacing
		var h := 176 + 116 * j
		device(x + a, y - h, 968, "fold", {"cord": Vector2(x + a - 162, y - h - 102)})
		c.stones.append(Vector2(x + a + 567, y - h - 66))
	road([V(420 + (2 + k) * spacing, 249 + k * 126, 1310)], 0, [Arc, Sail, Dash][k])
	c.spikes.append(x + 970)
	crawl(1654)
	if k == 0:
		c.gates.append(x + 2840)
	else:
		road([V(2031, 87, -622), V(3104, 168, 731)])
		gap(x + 2496, 568)
		crawl(4127)
	if k == 2:
		c.spikes.append(x + 5430)
	end_road(5194 + k * 1274)


func canopy(k: int):
	device(x + 118, y - 128, 822, "cap")
	road([V(1193, 239, 1041), V(2630, 139, -823)])
	if k == 0:
		road([V(1403, 536, 1500), V(3318, 415, 814)], 0, Sail)
	else:
		device(x + 1440, y - 479, 783, "cap")
		road([V(2535, 712, 1440), V(4220, 536, 1036)], 0, Pull)
		c.spikes.append(x + 3900)
		if k == 2:
			device(x + 4045, y - 276, 772, "cap")
			road([V(5328, 665, 1140)], 0, Tide)
			gap(x + 5280, 545)
	c.spikes.append(x + 1247)
	gap(x + 2353, 501 + k * 30)
	end_road(5050 + k * 1420)


func causeway(k: int):
	# The glass holds a fast entry level over a real, playable sand trough.
	var height := y
	var length := 2760 + k * 420
	device(x, y, length, "glass")
	for j in range(3, 10):
		c.stones.append(Vector2(x + length * j / 10, y - 60))
	straight(828, height + 237 + 61 * k)
	crawl(476)
	if k:
		c.vents.append(x + 1330)
	straight(length - 1656)
	straight(828, height)
	if k == 1:
		road([V(462, 171, 1119)], 0, Arc)
	elif k == 2:
		c.gates.append(x + 801)
		gap(x + 2160, 564)
	else:
		teeth(841)
	end_road(2090 + k * 870)


func mirrors(k: int):
	for j in 2 + k:
		var a := 421 + j * (1240 + k * 56)
		var h := 191 + j * 119
		for upper in [false, true]:
			device(x + a, y - (h if upper else 68), 983, "ray", {
				"upper": upper, "default": upper == (j == 1 and k == 2),
				"gem": Vector2(x + a - 256, y - h - 91)
			})
	road([V(516 + (2 + k) * (1240 + k * 56), 310 + 117 * k, 1447)], 0, [Arc, Pull, Dash][k])
	c.spikes.append(x + 1266)
	gap(x + 2342, 503)
	if k:
		c.vents.append(x + 3744)
	if k == 2:
		crawl(5156)
	end_road(5291 + 1372 * k)


func rigging(k: int):
	# The first brass rod is an insulated demonstration. Remaining strikes
	# use the fleet's approach-triggered timing, including the charge signal.
	for j in 2 + k:
		var a := 114 + j * 1200
		var h := 149 + 124 * (j % 3)
		device(x + a, y - h, 980, "spar", {"amp": (57 + k * 15) * (-1 if j % 2 else 1)})
		mechanism.rods.append(Vector2(x + a + 525, y))
	if k == 1:
		road([V(2810, 519, 1168), V(4338, 422, 1040)], 0, Sail)
		crawl(3370)
	elif k == 2:
		road([V(3826, 518, 1773)], 0, Sun)
		gap(x + 4135, 499)
		crawl(5453)
	else:
		road([V(2780, 299, 1400)], 0, Pull)
	gap(x + 1043, 514)
	end_road(5040 + k * 1224)


func movement(k: int):
	device(x + 601, y - 152, 846, "ring", {"trigger": x, "contact": y})
	if k == 0:
		device(x + 1690, y - 281, 1005, "fan")
		road([V(3071, 407, 1377)], 0, Dash)
	else:
		device(x + 1561, y - 304, 816, "ring", {"trigger": x + 804, "contact": y - 152})
		device(x + 2498, y - 355, 1017, "lift")
		road([V(3850, 525, 1457)], 0, Sail)
		if k == 2:
			device(x + 5550, y - 437, 995, "fan")
			c.spikes.append(x + 5364)
		crawl(3807)
	c.spikes.append(x + 846)
	gap(x + 2127, 516 + 21 * k)
	end_road(5290 + k * 1234)
