extends "res://scripts/deluxe/passages.gd"

# Routes are read left to right. Every section starts and ends on level ground.
# F = fork, G = grind, A = arch, B = bridge, S = spring, T = sluice,
# P = precision jump, H = hill, V = vent, R = relay, W = wall, C = pursuit.
const SCORE = [
	"THFA GPBT SWHA RFTB HPSG CVFH ABRW TGHB SGPA RFHT BPCG AWFT",
	"HSTA BWFT HRAP CGHB FSTV WGPF RBAS TFHG AWTV FCPS RHBW GTFA",
	"PSFB VHTG WBAR FSCB HTVR ABPF GRHT SFWB RPTA HBGV CFST BAWR",
	"GTFB APHG TGFR CGBS VHPW RFTG BAPB HGFT RCPS WBGH PVGR BFTG",
	"SHFA SWRG PFTH ABSC WGFH RABT HSFP WCVG BRAW PSTG ASFH BRFS",
	"WBHS RFPV WSBG AHFT CRSB WAPH GFBV RTWS AHPR BSFW VHAG CFWS",
	"TPGH FTVA BRCP HTGW SPFA GTHR BWPV AGFT HCRB TAFS HPVG ARFG",
	"HTAP GCFH BTRP WVBA FGHS CPFT BRGW HATG FSPB GRTV WFHB CPGS",
	"BGSH FTVR WGBS HAPF BCSG RWTV FHSB ARGW BFPT CSBH RFGS ABVW",
	"RAHF VGBS WTPC RFAH GPAW BSTR HCVF AWRP GSBA FRHT WBRG CAFP",
	"FAGB HSWR TAFP BGSC WFRH ABTG",
	"WBHT SGAF RWPV BTCR FSWH BRGA",
	"TGAG BFRG CVPB GTAS RGFW HPGB",
	"HSVC PFWA RCTG ABFS PWHT VGSC",
	"RVHA FCGB WPSA TRHF CGSV AWPB TFRG",
	"SBTG HAFW PSTV RGFB AHBP GTSH",
	"PHGF ASBR WBPV SFTG AHWC GRFS",
	"WRBP VTFG HWAS BRPF VCRH WSGB",
	"GSHR BWCT FATG PSHG BCRW FGSP",
	"HFBA WTVR GSPH CAFB WGRS VHTF ARPC"
]
var regions: Array[Vector2] = []
var hazards_x: Array[Vector2] = []
var zone := 1
var rods: Array[Vector2] = []


func layout():
	zone = act - 20 if act <= 30 else (11 if act <= 35 else 12)
	lives = 5 if act in [35, 40] else (3 if act <= 30 else 0)
	second = true
	start([Dash, Arc, Sun, Pull, Sail, Tide][(act - 21) % 6], 1780)
	var beat := 0
	var idx := 0
	var sequence: String = SCORE[act - 21]
	if not original and zone <= CHAPTERS.size():
		sequence = CHAPTERS[zone - 1]
		prepare_region(zone)
	for letter in sequence.replace(" ", ""):
		var n := (beat * 13 + act * 7) % 17
		if beat % 4 == 0:
			flag(100)
			straight(785)
		match letter:
			"H":
				hill(890 + n * 6, 1610, false)
				crawl(-177)
				straight(1060)
				hill(535 + n * 4, 1930, false)
			"F":
				branch(n, idx)
				idx += 1
			"A":
				wheel(208 + n * 5, 3220)
			"G":
				wire(n)
			"S":
				springboard(850, 993 + n * 21, 385)
				straight(629)
			"T":
				tunnel(1820, beat % 6)
				straight(799)
			"B":
				sound([V(466, 67, -528), V(1356 + n * 6, 94, 549)], 2301 + n * 4, 928, 1155)
			"P":
				teeth(734, 1800)
				gap(x + 594, 529 + n * 6)
				straight(2450)
			"W":
				c.walls.append(Vector2(x + 1070, y))
				road([V(1424, 229, 990), V(2750, 213, 721)], 0, Pull)
				gap(x + 2147, 601)
				straight(3960)
			"V":
				steam(937, 2120)
				crawl(644)
				straight(1520)
			"R":
				relay(n)
			"C":
				chase(n)
			_:
				passage(letter, zone)
		if beat % 5 == 2:
			prize([Sun, Tide, Arc, Pull, Sail, Dash][(beat + act) % 6], -148)
		beat += 1
	hill(720, 1620, false)
	straight(1720)
	flag()
	straight(2470)
	c.finish = x
	c.row(x - 526, 5)


func branch(n: int, k: int):
	var width := 6750 + n * 34
	# A loop exit can feed straight into the next fork. Move the patrol
	# before its flag so players can accelerate from rest after a retry.
	if not c.bots.is_empty() and c.bots[-1].x == x - 255:
		c.bots[-1].x -= 640
	fork(width)
	road([V(204, 155, 771), V(1100, 325, 868), V(2123, 173, 1188), V(3718, 162, -1146), V(5240, 172, 1184)])
	road([V(2150, 480, 1420), V(3980, 516, 981 + n * 12), V(5456, 411, 934)], k % 2, Dash if k % 2 else Arc)
	c.spikes.append(x + 1148)
	gap(x + 2827, 526 + n * 4)
	crawl(4268)
	c.spikes.append(x + 5532)
	fly(4792, 331)
	end_road(width)


func wire(n: int):
	# A wide lower catch permits a missed grind without a blind fall.
	var span := 2780 + n * 34
	var start_x := x
	c.rails.append(Vector3(x + 448, y - 168, span))
	c.pier(x + 448, y - 168, span, false)
	if zone == 1 and not original:
		# The spray deck can feed a long, fast jump just below the rail.
		c.pier(x + 360, y - 48, 1219, false)
	else:
		c.pier(x + 858, y - 48, 721, true)
	c.pier(x + 2066, y - 62, 837, false)
	gap(x + 538, span - 261)
	c.box(Sail, start_x + 898, c.ledges.size() - 3)
	straight(span + 1930)
	lines([x - 711])


func relay(n: int):
	var rise := 115 + n * 3
	device(x + 548, y - rise, 1010, "ferry", {"n": n})
	device(x + 1990, y - rise - 88, 1178, "ferry", {"n": n + 2})
	gap(x + 1004, 565)
	c.spikes.append(x + 2570)
	road([V(3310, 143, 825)], 0, Arc)
	straight(4930)
	c.row(x - 606, 4)


func chase(n: int):
	var elevation := y
	if zone == 6:
		hill(1390, 2300, false)
	flag(0)
	straight(870)
	var a := x
	regions.append(Vector2(a, a + 14040))
	for j in 4:
		var b := x
		match (zone + j + n) % 4:
			0:
				c.gates.append(x + 1090)
				crawl(2020)
			1:
				gap(x + 1257, 540 + n * 4)
			2:
				c.spikes.append(x + 1320)
				road([V(1900, 149, 965)])
			3:
				device(x + 931, y - 143, 1627, "ferry", {"n": n})
				gap(x + 1410, 515)
		if zone in [2, 3, 4, 5, 6, 7, 9, 10]:
			hazards_x.append(Vector2(b + 2780, y))
		if zone == 6:
			straight(3510, y - 277)
		elif zone == 7:
			straight(3510, elevation + 190 * sin((j + 1) * PI / 2))
		else:
			straight(3510)
		c.row(x - 661, 4)
	straight(1840, elevation)
	flag()
	straight(650)


func surface(r, i: int, t: float) -> Vector3:
	if devices[i].kind != "ferry":
		return passage_surface(r, i, t)
	var l: Vector3 = r.course.ledges[i]
	var f := float(devices[i].n) + t * 1.55
	match zone:
		2, 6, 7:
			l.y += sin(f) * 64
		3, 5, 10:
			l.y -= 55 + 52 * cos(f)
		_:
			l.x += cos(f) * 112
	return l


func phase(t: float, i: int) -> float:
	return fposmod(t + i, 2.4)


func pulse(i: int, t: float) -> float:
	return 0.5 + 0.5 * sin(i + t * 3.4)


func pellet(cour, i: int, _t: float) -> Vector2:
	return cour.bot_pos(i, _t)


func enemy_position(cour, i: int, t: float) -> Vector2:
	if mechanism and zone in [4, 5, 9]:
		return mechanism.enemy_position(cour, i, t)
	var b: Vector3 = cour.bots[i]
	if b.z >= 400:
		return Vector2(b.x, cour.floor_y(b.x) - 497 + 12 * sin(t * 2))
	var u := b.x + b.y * sin(t * 1.45 + i)
	return Vector2(u, cour.floor_y(u) - (44.0 if b.z == 0 else b.z + 48 * sin(t * 3.3 + i)))


func chase_at(r) -> int:
	for i in regions.size():
		if r.pos.x >= regions[i].x and r.pos.x < regions[i].y:
			return i
	return -1


func tick(r, _jump: bool, _held: bool, _down: bool):
	if not lessons.is_empty() and not r.arena:
		advance_devices(r, _jump, _held, _down)
	var index := chase_at(r)
	if index < 0:
		r.local.erase("pursuit")
		return
	if not r.local.has("pursuit"):
		r.local.pursuit = r.time
		r.cue.emit("rush")
	var p: Vector2 = regions[index]
	var rate := 462 if r.run.get("assist", false) else (698 if r.run.get("hard", false) else 590)
	r.local.wave = p.x - 1030 + (r.time - r.local.pursuit) * rate
	if r.local.wave > r.pos.x - 35:
		r.crash()
	if not r.grounded:
		if zone == 10 and r.vel.y > 0:
			r.vel.y *= 0.986
		if zone == 3 and r.vel.y > 0:
			r.vel.y *= 0.993
		if zone == 9 and r.vel.y > 0:
			r.vel.x = move_toward(r.vel.x, 1250, 2.5)
	if zone == 8 and r.grounded and r.rolling:
		r.vel.x = move_toward(r.vel.x, 1360, 3.4)


func hazards(r):
	if mechanism and zone in [4, 5, 9]:
		mechanism.hazards(r)
	for obj in hazards_x:
		if absf(r.pos.x - obj.x) < 72 and r.pos.y > obj.y - 133 and not r.rolling and r.grounded:
			r.hurt(obj.x)


func dir(r) -> int:
	return 1 if (r.boss_hp + zone) % 2 else -1


func spot(r) -> Vector2:
	var f: float = r.boss_time
	var dx := 235 * dir(r) + cos(f * 1.5) * 53
	var dy := 163 + 48 * sin(f * 2)
	match zone:
		1, 8, 11:
			dx = 331 * cos(f * (0.97 + zone * 0.019))
		2, 10:
			dy = 146 + 86 * cos(f * 2.6)
		3, 6, 12:
			dy = 211 + 72 * cos(f * 1.8)
		4, 9:
			dx = 305 * sin(f * 1.42)
		5, 7:
			dx = 288 * cos(f * 1.21)
	if rolling_target(r):
		dy = 105
	elif not air_target():
		dy = clampf(dy, 126, 198)
	return Vector2(center(r) + dx, 720 - dy)


# Guardian attacks progress from one clear tell to a contrasting final test.
# The collision, HUD, drawing and input replays share this time and geometry.
enum Cast { SURF, PRESS, SINK, STEAM, WIND, ROOTS, FIN, MIRROR, BOLT, GEAR }
const VOLLEYS = [
	[Cast.SURF, Cast.SURF, Cast.SINK],
	[Cast.PRESS, Cast.FIN, Cast.PRESS],
	[Cast.SINK, Cast.SURF, Cast.SINK],
	[Cast.STEAM, Cast.PRESS, Cast.STEAM],
	[Cast.WIND, Cast.BOLT, Cast.WIND],
	[Cast.ROOTS, Cast.SINK, Cast.ROOTS],
	[Cast.FIN, Cast.ROOTS, Cast.FIN],
	[Cast.MIRROR, Cast.SINK, Cast.MIRROR],
	[Cast.BOLT, Cast.WIND, Cast.BOLT],
	[Cast.GEAR, Cast.MIRROR, Cast.STEAM],
	[Cast.GEAR, Cast.PRESS, Cast.MIRROR, Cast.GEAR, Cast.STEAM],
	[Cast.SINK, Cast.SURF, Cast.BOLT, Cast.SINK, Cast.SURF],
]
const TELLS = [
	"JUMP the breaker", "ROLL under the press", "Escape the whirlpool",
	"Between the jets", "ROLL under the kites", "JUMP the thorns",
	"Evade the fin", "Find the lit mirror", "Dodge the lightning", "JUMP the cogs"
]
const WINDUP = [1.18, 1.31, 1.55, 1.34, 1.06, 1.26, 1.08, 1.58, 1.21, 1.14]


func attack(r) -> int:
	return VOLLEYS[zone - 1][clampi(lives - r.boss_hp, 0, lives - 1)]


func windup(r) -> float:
	return WINDUP[attack(r)] * (0.85 if r.run.hard else 1.0)


func window(r) -> float:
	return [2.22, 1.86, 2.08, 1.75, 1.83, 1.92, 1.71, 1.89, 1.82, 1.73, 1.62, 1.67][zone - 1]


func gate_time(r) -> float:
	return r.boss_time - r.local.get("cast_start", 0.0)


func rolling_target(r) -> bool:
	return zone in [2, 4, 7, 10, 11] and r.boss_hp % 2 == 0


func air_target() -> bool:
	return zone in [3, 5, 9, 12]


func hint(r) -> String:
	if gate_time(r) < 0:
		return "Counter!" if r.local.get("countered", false) else "Direct hit!"
	if gate_time(r) < windup(r) + 0.16:
		return TELLS[attack(r)]
	if rolling_target(r):
		return "Roll through the gold core"
	return "Jump through the gold core" if air_target() else "Land on the golden crown"


func exposed(r) -> bool:
	return gate_time(r) >= windup(r) + 0.16 and r.boss_flash <= 0


func target_x(r) -> float:
	match attack(r):
		Cast.MIRROR:
			return center(r) + 269 * dir(r)
		Cast.FIN, Cast.BOLT:
			return r.local.get("sight", center(r))
	return center(r)


func threatened(r) -> bool:
	var distance := absf(r.pos.x - target_x(r))
	match attack(r):
		Cast.PRESS, Cast.WIND:
			return not (r.grounded and r.rolling)
		Cast.SINK:
			return distance < 202
		Cast.STEAM, Cast.MIRROR:
			return distance > 179
		Cast.FIN, Cast.BOLT:
			return distance < 148
		_:
			return r.pos.y > 623


func reset_cast(r, rest: float):
	r.local.cast_start = r.boss_time + rest
	r.local.erase("sight")
	r.local.erase("deflect")
	r.local.erase("resolved")


func encounter(r):
	var t := gate_time(r)
	if t < 0:
		return
	if not r.local.has("sight"):
		r.local.sight = clampf(r.pos.x, center(r) - 355, center(r) + 355)
		r.local.countered = false
		r.cue.emit("warning")
	var p := spot(r)
	var impact := windup(r)
	if t >= impact + window(r):
		reset_cast(r, 0)
		return
	if t < impact:
		# A single deliberate Trick on the bright final stripe counters the cast.
		if r.trick and not r.local.has("deflect"):
			r.local.deflect = t
		if attack(r) == Cast.SINK:
			r.vel.x = move_toward(r.vel.x, signf(center(r) - r.pos.x) * 335, 6.0)
		return
	if not r.local.has("resolved"):
		r.local.resolved = true
		if threatened(r):
			r.hurt(target_x(r))
		elif impact - r.local.get("deflect", -1.0) <= 0.24:
			r.local.countered = true
			r.strike(p, false)
			r.cue.emit("gem")
			reset_cast(r, 0.65)
		return
	if not exposed(r) or absf(r.pos.x - p.x) > 108:
		return
	var low := rolling_target(r)
	if low and r.rolling and r.grounded:
		r.strike(p, false)
	elif not low and not r.grounded and (
		(air_target() and absf(r.pos.y - 48 - p.y) < 86)
		or (r.vel.y > 0 and absf(r.pos.y - p.y + 42) < 60)
	):
		r.strike(p)
	else:
		if not low and r.grounded and p.y > 581:
			r.hurt(p.x)
		return
	reset_cast(r, 0.65)


static func decorate(course, id: int):
	# Preserve the original ledge, stone and pickup indexes, including on migration.
	var f: float = course.finish
	if id <= 30:
		var marks: Array = course.forks
		for i in 3:
			var a: float = marks[mini(i, marks.size() - 1)] if marks else f * (0.23 + i * 0.27)
			var pick := Vector2(a + 380, course.floor_y(a + 380) - 56)
			var highest := 0.0
			for n in course.ledges.size():
				var l: Vector3 = course.ledges[n]
				if l.x < a or l.x > a + 5100 or (course.stage and course.stage.devices.has(n)):
					continue
				var h: float = course.floor_y(l.x) - l.y
				if i == 1 and (h > 257 or h < 90):
					continue
				if i == 0:
					continue
				if id == 3 and i == 2 and l.x > a + 3000:
					continue
				if h > highest:
					highest = h
					pick = Vector2(l.x + l.z * 0.62, l.y - 64)
			course.treasure.append(pick)
		if id > 20:
			var x: float = course.checks[-2] + 393
			course.portal = Vector2(x, course.floor_y(x) - 188)
	for k in 4:
		var i := int((k + 0.38) * course.checks.size() / 4.0)
		var a: float = course.checks[i] + 195
		if course.water(a) or a > f - 2300:
			continue
		course.box(6 + k, a)
