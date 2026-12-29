extends "res://scripts/region.gd"
const J = preload("res://scripts/journey.gd")
const HUES = [
	"08e4f9",
	"ffa922",
	"35ebdc",
	"ff5726",
	"ff5381",
	"66ffa1",
	"ffbe42",
	"90ebff",
	"d6b5ff",
	"ffe483",
	"a86dff",
	"51eacb"
]
var z := 1
var tint := Color.WHITE
var night := false


func style():
	z = J.level(r.act)
	tint = Color(HUES[z - 1])
	night = z >= 11
	accent = tint
	theme = night
	if night:
		bank = preload("res://art/worlds/enamel.svg") if z == 11 else preload("res://art/worlds/ice.svg")
		shade = (
			[Color("d8c4ff"), Color("bda8ff"), Color("ffbfde"), Color("d3faff"), Color("ffdfac")]
			if z == 11
			else [Color("c9fbff"), Color("ffd4fb"), Color("99ceff"), Color("89bbff"), Color("fbf2ff")]
		)[(r.act - 31) % 5]
		metal = Color("3c2463") if z == 11 else Color("154269")


func begin():
	origin = v.origin
	t = r.time
	var progress: float = r.pos.x / r.course.finish
	if r.act > 20:
		v.draw_rect(Rect2(Vector2.ZERO, v.size), Color(tint, 0.06 + 0.05 * sin(progress * 7.0)))
	if r.run.quiet or v.light_scenery:
		return
	if z in [3, 4, 5, 6, 7, 8, 9, 11, 12]:
		for i in 37:
			var x := fposmod(i * 357 - origin.x * 0.74 - t * (57 + 8 * z), v.size.x + 300) - 150
			var y := (
				fposmod(
					188 * i - origin.y * 0.43 + t * (673 if z in [6, 9] else (-94 if z in [3, 4, 5] else 86)), 1040
				)
				- 40
			)
			if z in [6, 9]:
				bar(x, y, x - 8, y + 24, Color(white, 0.54), 2.2)
			elif z in [3, 12]:
				hoop(x, y, 4.0 + i % 6, Color(mint, 0.64), 2)
			elif z == 7:
				bar(x, y, x + 40, y, Color(white, 0.38), 2.1)
			elif z == 5:
				if i % 7 == 0:
					firework(x, y, i)
			else:
				disc(x, y, i % 4 + 1, Color(tint, 0.7))
	if not r.arena and z >= 2 and z < 10:
		var a := fposmod(r.pos.x, 26800)
		if a > 12400 and a < 17600:
			var p := Vector2(v.size.x + 245 - (a - 12400) * 0.5, 298 + 47 * sin(t * 3))
			v.ray(p, 0.52, 2, false)
			if z >= 6:
				v.draw_line(p + Vector2(-12, -19), p + Vector2(7, 6), Color("fa4156"), 9)
			if z > 6 and fposmod(t, 2.7) < 0.32:
				v.glint(p + Vector2(104, -47), 30, Color("ff8dbd"))


func firework(x: float, y: float, i: int):
	var age := fposmod(t + i * 0.346, 3.5)
	if age > 1:
		return
	for k in 17:
		var d := Vector2.from_angle(TAU * k / 17)
		var p := Vector2(x, y + 39 * age * age) + d * (132 * age)
		v.draw_line(p, p + d * 18, Color(tint if k % 2 else gold, 1 - age), 3.0)


func details():
	var c = r.course
	# Cliff ledges, hanging roots, drain outlets and riveted service hatches.
	for i in range(floori((origin.x - 140) / 394), ceili((origin.x + v.size.x + 140) / 394)):
		if v.light_scenery:
			break
		var x := i * 394 + 52 * sin(i)
		if c.water(x) or c.water(x + 69) or c.water(x - 69):
			continue
		var p := Vector2(x, c.floor_y(x)) - origin
		if p.y > v.size.y - 47:
			continue
		at(p, c.slope(x))
		if z in [1, 2, 3, 6, 7, 8, 12]:
			for k in 3:
				var f := float(k) * 43 - 51
				var h := 86 + 37 * sin(i * 25 + k * 2.1)
				var d := 10 * sin(t * 1.7 + i + k)
				if z in [3, 8, 12]:
					poly([f, 45, f + 27, 45, f + 17, h + 61], Color(tint, 0.74), 2)
					poly([f, 45, f + 10, 45, f + 17, h + 61], Color(white, 0.73))
				else:
					bar(f, 52, f + d, h + 44, Color("123348"), 6)
					for j in 4:
						var u := f + d * j / 4
						var y := 62 + j * h * 0.25
						var sign_x := -1 if j % 2 else 1
						# Two quads keep the dark rim without stroking a
						# separate antialiased polyline for every leaf.
						var a := Vector2(u, y)
						var b := Vector2(u + 22 * sign_x, y - 6)
						var c1 := Vector2(u + 17 * sign_x, y + 14)
						var e := Vector2(u, y + 20)
						var pad := Vector2(1.5 * sign_x, 2)
						var side := Vector2(1.5 * sign_x, -2)
						v.draw_primitive([a - pad, b + side, c1 + pad, e - side], [ink], [])
						v.draw_primitive([a + pad, b - side, c1 - pad, e + side], [Color("43b84c") if z != 7 else gold], [])
			if i % 4 == 0:
				spark(0, 55, 11, tint)
		else:
			rect(-47, 76, 94, 80, ink, 4)
			rect(-37, 83, 74, 66, Color("28385d"))
			for k in 4:
				bar(-33, 92 + k * 16, 32, 92 + k * 16, Color(tint, 0.71), 5)
			for k in [-1, 1]:
				stud(k * 45, 76, 0.75)
		reset()
	# The near plane always stays below the skates.
	if not r.run.quiet and not r.arena and not v.light_scenery:
		var dx := float(r.cam.x) * 1.28
		for i in range(floori(dx / 1150.0) - 1, ceili((dx + v.size.x) / 1150.0) + 1):
			var px := i * 1150 - dx
			at(Vector2(px, v.size.y + 40))
			for j in 5:
				var k := j * 41 - 82
				poly([k - 55, 0, k + 33, -115 + 35 * cos(i * 2.0 + j + t), k + 32, 12], Color("172751c7"))
			reset()
	for q in c.rails:
		if q.x - origin.x > v.size.x + 70 or q.x + q.z < origin.x - 70:
			continue
		at(Vector2(q.x, q.y) - origin)
		bar(0, 6, q.z, 6, ink, 28)
		bar(0, 0, q.z, 0, gold, 13)
		bar(0, -5, q.z, -5, white, 5)
		for k in range(55, int(q.z), 116):
			if k + q.x < origin.x - 45 or k + q.x > origin.x + v.size.x + 45:
				continue
			poly([k, 12, k + 32, 12, k + 20, 34, k - 12, 34], tint, 4)
		reset()
	for q in c.walls:
		if not v.visible_x(q.x, 74):
			continue
		at(q - origin)
		rect(-18, -355, 36, 355, ink, 4)
		for n in 5:
			poly(
				[
					-15,
					-n * 66 - 47,
					0,
					-n * 66 - 70,
					15,
					-n * 66 - 47,
					15,
					-n * 66 - 25,
					0,
					-n * 66 - 47,
					-15,
					-n * 66 - 25
				],
				gold
			)
		spark(0, -352, 17, mint)
		reset()
	for i in c.treasure.size():
		if r.run.shards & (1 << i):
			continue
		var q: Vector2 = c.treasure[i]
		if v.visible_x(q.x, 82):
			fragment(q - origin + Vector2(0, sin(t * 4) * 6), 1.0)
	if r.gates_enabled and not r.run.gate and c.portal != Vector2.ZERO and v.visible_x(c.portal.x, 192):
		at(c.portal - origin)
		disc(0, 0, 79, Color("172751d6"), 7)
		cog(0, 0, 88, t, gold)
		for i in 7:
			var p := Vector2.from_angle(t * 1.95 + TAU * i / 7) * 72
			spark(p.x, p.y, 12, mint)
		disc(0, 0, 46, ink, 5)
		v.label("UP", 0, 13, 36, white, v.F, true)
		reset()
	if r.run.hard:
		for gx in c.gates:
			if v.visible_x(gx - 789, 74):
				at(Vector2(gx - 789, c.floor_y(gx - 789)) - origin)
				cog(0, -47, 40, t * 4, red)
				spark(0, -47, 17, gold)
				reset()
	if r.act > 20:
		for point in s.hazards_x:
			if not v.visible_x(point.x, 117):
				continue
			at(point - origin)
			for d in [-1, 1]:
				bar(0, -36, 42 * d, -80, red, 14, 4)
			disc(0, -44, 46, tint, 6)
			eye(-6, -44, 1.29, red)
			reset()
		if s.chase_at(r) >= 0:
			chase()
	if r.arena and r.run.beat > 0:
		wave()


func fragment(p: Vector2, k: float):
	at(p, 0, k)
	v.halo(Vector2.ZERO, 102, Color("fff6adcf"))
	for d in [-1, 1]:
		poly([d * 16, -2, d * 64, -31, d * 45, 6, d * 18, 19], white, 5)
		bar(d * 21, 7, d * 45, -4, gold, 6)
	poly([0, -47, 29, 0, 0, 47, -29, 0], gold, 7)
	poly([0, -32, 20, 0, 0, 32, -20, 0], Color("d92964"))
	poly([0, -30, 0, 9, -18, 0], Color("ff9ebc"))
	spark(-9, -13, 14, white)
	reset()


func wave():
	var k: int = r.Skills.pattern(r)
	var p := Vector2(r.course.finish - 820, 720) - origin
	var warning: float = r.run.beat
	if warning > 1.67:
		return
	var box: Rect2 = [Rect2(-601, -93, 1202, 93), Rect2(-601, -644, 1202, 543), Rect2(-205, -690, 410, 690)][k]
	box.position += p
	var active: bool = warning >= 1.39
	v.draw_rect(box, Color(red, 0.47 if active else 0.11))
	v.draw_rect(box, gold if active else red, false, 7)
	for j in 10:
		var a := box.position + Vector2((j + 0.5) * box.size.x / 10, box.size.y * 0.5)
		arrow(a, [-PI / 2, PI / 2, PI if j < 5 else 0.0][k], white if active else gold)
	if not active:
		v.draw_rect(Rect2(p.x - 190, 165, 380, 12), ink)
		v.draw_rect(Rect2(p.x - 190, 165, 380 * minf(1, warning / 1.39), 12), gold)


func chase():
	var x: float = r.local.get("wave", -5000) - origin.x
	if x < -230:
		return
	var y: float = r.course.floor_y(r.pos.x) - origin.y
	at(Vector2(x, y))
	if z == 2:
		for j in 12:
			var a := t * 1.3 + j * PI / 6
			var u := Vector2(-338, -232) + Vector2.from_angle(a) * 376
			bar(-338, -232, u.x, u.y, Color("934624"), 33, 7)
			at(Vector2(x, y) + u, a)
			rect(-48, -99, 85, 198, Color("dd692a"), 8)
			rect(12, -92, 18, 183, gold)
			stud(-10, -64, 1.5)
			stud(-10, 64, 1.5)
			reset()
			at(Vector2(x, y))
		hoop(-338, -232, 341, ink, 37)
		hoop(-338, -232, 341, gold, 22)
	elif z in [1, 3, 7, 8, 12]:
		var col: Color = [Color("2383de"), Color("da8332"), Color("95cdff")][1 if z == 7 else (2 if z == 8 else 0)]
		for n in 15:
			var a := 67 * sin(t * 4 + n * 0.46) + 33 * cos(t * 2 + n * 0.83)
			rect(-610, -738 + n * 76, 610 + a, 102, col)
			disc(a, -677 + n * 76, 74, white)
			disc(a - 23, -651 + n * 76, 63, tint)
			disc(a - 46, -641 + n * 76, 54, col)
			spark(a + 77, -640 + n * 76, 11, white)
		if z == 8:
			for i in 11:
				var u := fposmod(i * 92 + t * 530, 955)
				var xx := 56 + 67 * cos(i + t * 3)
				poly([xx - 88, u - 798, xx + 32, u - 773, xx, u - 708, xx - 65, u - 732], Color("9bc8ff"), 4)
				poly([xx - 88, u - 798, xx + 32, u - 773, xx - 44, u - 760], white)
		if z == 7:
			for i in 5:
				var yy := -769 + i * 177 + 28 * sin(t * 4 + i)
				rect(-141, yy, 161, 162, Color("a34934"), 6)
				poly([-21, yy + 16, 16, yy + 86, -21, yy + 135, -61, yy + 86], gold, 5)
				eye(-18, yy + 82, 1.23)
		if z == 3:
			for i in 5:
				bar(-16, -248 - i * 49, 104 + 37 * sin(i + t * 5), -237 - i * 49, metal, 31, 6)
			hoop(-11, -219, 52, ink, 38)
			eye(4, -218, 3.2, red)
	elif z == 4:
		rect(-690, -276, 730, 246, Color("294155"), 8)
		rect(-71, -322, 84, 91, ink, 5)
		for j in 6:
			disc(-16 - 23 * j, -342 - 54 * j + 32 * cos(t * 7 + j), 45 + 7 * j, Color("efe0ccb8"))
		for j in 7:
			bar(-75, -234 + j * 27, 69, -234 + j * 27, red, 12)
		for j in 5:
			cog(-18 - 114 * j, -39, 55, t * 8, gold)
		spark(59, -189, 63, gold)
	elif z == 5:
		for j in 7:
			var h := -764 + j * 136 + 35 * sin(t * 3 + j)
			var u := 22 + 43 * cos(t * 3 + j)
			bar(u, h - 99, u, h + 99, gold, 7, 4)
			disc(u, h, 70, red, 7)
			for i in range(-2, 3):
				bar(u - 53, h + i * 20, u + 53, h + i * 20, Color("ab3543"), 6)
			disc(u, h, 49, Color("ff8a2ae3"))
			spark(u, h, 43, gold)
		for j in 4:
			firework(165 + 37 * j, -560 + 90 * j, j)
	elif z == 6:
		for j in 18:
			var yy := -733 + 55 * j
			var u := 47 * cos(t * 3 + 0.56 * j)
			bar(u - 215, yy, u, yy + 14, Color("358475"), 89, 5)
			poly([u - 31, yy, u + 56, yy - 81, u + 39, yy - 12, u, yy + 13], Color("8ade4a"), 5)
			if j % 3 == 0:
				disc(u - 4, yy, 34, Color("ea4169"), 5)
				disc(u - 4, yy, 17, gold)
	elif z == 9:
		var drift := 34 * sin(t * 5)
		poly([-450, -456, 73, -398 + drift, 4, -179 + drift, -430, -97], Color("663c57"), 12)
		for j in 3:
			bar(-237, -403 + 65 * j + drift, 44 - 15 * j, -382 + 65 * j + drift, gold, 13, 4)
		hoop(-46, -334 + drift, 39, mint, 12)
		for j in 3:
			var h := (-1 if j == 0 else 1) * 165 * sin(t * 13 + j * PI)
			bar(58, -221 + drift, 58, -221 + h + drift, white, 13, 4)
		disc(58, -221 + drift, 34, red, 6)
		for j in 12:
			var dy := fposmod(t * 196 + j * 173, 859)
			bar(-16, -707 + dy, 67, -725 + dy, Color(mint, 0.78), 5)
	elif z == 10:
		disc(-302, -273, 336, ink)
		for i in 6:
			hoop(-302, -273, 371 - i * 50, gold if i % 2 else mint, 13, t + i, t + i + 4.7)
		for i in 16:
			var a := t + i * TAU / 16
			var u := Vector2(-302, -273) + Vector2.from_angle(a) * 338
			disc(u.x, u.y, 34, gold, 6)
			spark(u.x, u.y, 27, white)
	else:
		cog(-370, -198, 417, t * 0.65, tint)
		cog(-204, -87, 235, -t * 1.15, gold)
		for j in 11:
			spark(26 + 25 * sin(t * 11 + j), -515 + j * 70, 12, white)
	reset()


func moving(i: int):
	if s.devices[i].kind == "swell":
		breaker(i)
		return
	var l: Vector3 = r.deck(i)
	var p := Vector2(l.x, l.y) - origin
	var w := l.z
	beam(p, w, tint)
	for a in [85, w - 85]:
		at(p + Vector2(a, 49))
		match z:
			2, 4, 10, 11:
				cog(0, 0, 37, t * 4, gold)
			5:
				bar(0, -74, 0, -144, ink, 5)
				disc(0, -148, 38, red, 6)
				hoop(0, -148, 26, gold, 7)
				spark(0, -152, 24, gold)
			6:
				bar(0, 0, 0, 524, Color("228175"), 22, 6)
				poly([0, 53, 74, 16, 62, 62, 0, 82], Color("aade49"), 6)
			_:
				disc(0, 4, 27, ink, 6)
				spark(0, 9, 17, tint)
				if z == 9:
					poly([-42, 19, 0, 65 + 11 * sin(40 * t), 42, 19], gold)
		reset()


func guardian():
	var p: Vector2 = s.spot(r) - origin
	var f: float = s.gate_time(r)
	var soft: bool = s.exposed(r)
	var light := gold if soft else mint if f < 0 else red
	if f >= 0 and not soft and r.run.beat <= 0:
		cast_warning(f)
	at(p, 0.09 * cos(t * 3), 1.16 if night else 1.0)
	for d in [-1, 1]:
		var flap := sin(t * 5 + d * 0.15)
		match z:
			1, 3, 12:
				for i in 4:
					var a := Vector2(d * (43 + i * 25), 54)
					for j in 6:
						var b := Vector2(d * (65 + i * 20 + 26 * cos(j * 0.8 + i + t * 6)), 64 + j * 27)
						bar(a.x, a.y, b.x, b.y, tint, 15, 3)
						disc(b.x, b.y, 6, white)
						a = b
			2, 6, 8:
				poly([22 * d, -48, 131 * d, -169 + 32 * flap, 104 * d, -29, 161 * d, -4, 46 * d, 25], tint, 7)
				poly([58 * d, -42, 105 * d, -112 + 15 * flap, 91 * d, -25], gold)
			4, 7, 11:
				cog(91 * d, 16, 52, -t * d * 2, tint)
				cog(125 * d, 61, 28, t * d * 5, gold)
			5, 9, 10:
				for i in 4:
					poly(
						[
							d * 54,
							22,
							d * (207 - i * 22),
							-102 + i * 36 + 45 * flap,
							d * 128,
							12 + i * 15,
							d * 44,
							58
						],
						gold if i % 2 else tint,
						6
					)
	match z:
		1:
			for j in [-1, 1]:
				poly([0, -36, 133 * j, -78, 96 * j, -16], Color("fff4a1"), 6)
				disc(j * 69, -57, 16, white, 5)
		2:
			poly([-6, -49, -17, -142, 69, -134, 26, -87], Color("94d330"), 6)
			hoop(0, 0, 92, Color("f89327"), 25)
		3:
			hoop(0, 0, 105, metal, 33)
			for n in 12:
				var u := Vector2.from_angle(n * TAU / 12) * 103
				stud(u.x, u.y, 1.1)
		4:
			rect(-79, -140, 48, 84, metal, 6)
			rect(-94, -152, 78, 22, red, 6)
			for i in 4:
				disc(-60 - 19 * i, -171 - 36 * i + 13 * sin(t * 6 + i), 22 + i * 6, Color("fffad680"))
		5:
			for j in [-1, 1]:
				poly([11 * j, -48, j * 101, -148, j * 94, -4], white, 7)
				poly([35 * j, -47, j * 87, -111, j * 78, -39], red)
				for i in 4:
					var xx: float = j * (145.0 + i * 29)
					var yy := 33 + 31 * sin(t * 7 + i * 0.72)
					poly([xx, yy, xx + 23, yy - 19, xx + 42, yy + 10, xx + 14, yy + 22], gold if i % 2 else red, 4)
		6:
			disc(0, -62, 104, red, 6)
			for i in range(-2, 3):
				disc(35 * i, -131 + 11 * i * i, 15, white)
		7:
			for j in [-1, 1]:
				poly([j * 21, -69, j * 59, -155, j * 93, -125, j * 66, -34], gold, 7)
				bar(j * 40, -67, j * 80, -117, mint, 14, 4)
		8:
			for i in 9:
				var a := Vector2.from_angle(i * TAU / 9 + t * 0.44)
				var u := a * 153
				var b := a.orthogonal() * 39
				v.polygon([u, a * 72 + b, a * 52, a * 72 - b], white)
				v.polygon([u, a * 72 + b, a * 52], tint)
		9:
			for j in [-1, 1]:
				var offset := sin(t * 23) * 109
				bar(119 * j, -89, 119 * j, 0, metal, 15, 4)
				bar(119 * j - offset, -96, 119 * j + offset, -96, white, 13, 4)
		10, 11:
			for i in 2:
				hoop(0, 0, 119 + i * 52, gold, 8, t + i, t + 5.92 + i)
				var u := Vector2.from_angle(t + i) * (119 + i * 52)
				disc(u.x, u.y, 21, tint, 6)
				spark(u.x, u.y, 16, white)
			if z == 11:
				observatory(216, 0.66)
		12:
			disc(0, -17, 146, Color("b8fff1a5"), 6)
			hoop(0, -17, 135, white, 8, -2.74, -1.62)
			for j in range(-3, 4):
				disc(j * 41, 68 + 14 * sin(t * 5 + j), 29, Color("eb91da"), 5)
	disc(0, 0, 87, ink, 3)
	disc(0, -7, 79, tint)
	hoop(0, -7, 67, white, 8, -2.86, -0.92)
	disc(0, 4, 54, Color("223163"), 6)
	for d in [-1, 1]:
		eye(25 * d, 1, 1.26, light)
		bar(4 * d, -13, 47 * d, -29, ink, 10)
		stud(d * 61, 10)
	poly([-44, 41, 0, 81, 44, 41, 0, 54], gold, 4)
	hoop(0, -4, 94, light, 8, -2.73, -0.42)
	for j in 3:
		disc((j - 1) * 31, -85 + abs(j - 1) * 8, 11, light, 4)
	spark(0, -85, 19, light)
	reset()
	if soft:
		if s.rolling_target(r):
			arrow(p + Vector2(0, 73), PI / 2, gold)
		elif s.air_target():
			hoop_at(p, 105)
		else:
			arrow(p - Vector2(0, 126), PI / 2, gold)
	elif f < 0:
		hoop_at(p, 103 + (f + 0.65) * 125)


func distant(p: Vector2, i: int, j: int):
	if j == 0:
		at(p, 0, 0.71)
		if z == 11:
			disc(0, 0, 115, Color("f7debc80"))
			for d in [-1, 1]:
				hoop(18 * d, 0, 118, Color("fff4db71"), 5)
			bar(-251, 71, 251, -71, Color("ffca8f91"), 26)
		else:
			for n in 5:
				var px := sin(t + n * 2) * 57 - 134 + n * 92
				var py := cos(t * 0.82 + n) * 67
				poly([px, py, px - 39, py - 16, px - 37, py + 16], Color("8bf5fa88"))
				disc(px + 7, py, 15, Color("87ffdb88"))
		reset()
	else:
		at(p, 0, 0.8)
		if z == 11:
			bar(0, 0, 0, 691, Color("4932849d"), 61)
			cog(0, 0, 117, t * 0.2, Color("fbc576"))
			cog(181, 47, 71, -t * 0.35, Color("d17aae"))
		else:
			v.sprite(v.ISLET, Vector2.ZERO, Vector2(441, 322), Color("908fd6"))
		reset()


func foe(p: Vector2, i: int):
	at(p, 0.14 * sin(i + t * 9))
	for d in [-1, 1]:
		if z == 11:
			cog(39 * d, 0, 22, t * 4 * d, gold)
			poly([21 * d, -17, 64 * d, -48 + 20 * sin(t * 9), 59 * d, 9, 21 * d, 16], tint, 5)
		else:
			for segment in 3:
				bar(
					d * 22,
					6,
					d * (47 + segment * 9),
					23 - 15 * segment + 7 * sin(t * 11 + segment),
					Color("ee6699"),
					9,
					4
				)
			disc(d * 23, -25, 15, white, 5)
			disc(d * 24, -24, 8, ink)
	disc(0, 0, 34, metal, 5)
	eye(-3, 1, 1.35, gold)
	reset()


func player_fx(p: Vector2):
	var a: Dictionary = r.run
	var center := p - Vector2(0, 53)
	if a.contrast:
		v.draw_arc(center, 72, 0, TAU, 52, Color("fffdad"), 4, true)
	if r.powers.has(8) or r.powers.has(7):
		var b := mint if r.powers.has(8) else Color("e9bbff")
		v.dot(center, 86, Color(b, 0.18))
		v.draw_arc(center, 86, 0, TAU, 52, b, 6, true)
		v.draw_arc(center, 76, -2.73, -1.77, 21, white, 7, true)
	if r.powers.has(9) and r.rolling:
		v.halo(center, 139, Color("ff7244bd"))
	if a.rail or r.horizontal * r.vel.x < -240 and r.grounded:
		for i in 7:
			var u := fposmod(5 * t + i * 0.149, 1.0)
			var q := p - Vector2(r.facing * 133 * u, 64 * sin(u * PI) * absf(sin(i)))
			v.glint(q, 14 - 10 * u, gold if i % 2 else white, t + i)
	if a.drop > 0.03 or (a.flip >= 0 and t - a.flip < 0.5):
		for i in 3:
			var u := i * TAU / 3 - t * 11
			v.draw_arc(center, 66, u, u + 1.29, 19, gold, 6, true)
			v.glint(center + Vector2.from_angle(u) * 66, 15, mint, t)


func bird(p: Vector2, k: float, perched: bool):
	at(p, 0, k, 1.0 if perched else r.facing)
	var flap := 0.0 if perched else 21 * sin(t * 21)
	poly([-12, 3, -51, -7, -37, 8, -48, 22, -9, 16], gold, 4)
	disc(0, 4, 23, Color("ffe34d"), 4)
	disc(5, 11, 14, white)
	disc(12, -11, 19, gold, 4)
	poly([26, -8, 43, -1, 25, 4], red, 3)
	disc(17, -12, 6, ink)
	disc(15, -14, 2, white)
	poly([-4, 4, -38, -9 + flap, -26, 10 + flap, -6, 15], tint, 4)
	reset()


func observatory(radius: float, speed: float):
	for j in 3:
		var a := j * 1.97 + t * speed
		var d := Vector2.from_angle(a)
		var old := d * radius
		for n in range(1, 49):
			var f := n * TAU / 48
			var u := d * radius * cos(f) + d.orthogonal() * radius * 0.32 * sin(f)
			bar(old.x, old.y, u.x, u.y, Color("ffe5b9cf") if j else gold, 4)
			old = u
		disc(old.x, old.y, 21, gold, 5)
		disc(old.x - 4, old.y - 4, 13, white)


func coral(x: float, y: float, i: int):
	var col: Color = [Color("f55689"), Color("ff9170"), Color("5cffe5")][posmod(i, 3)]
	var height := 121 + 55 * sin(i * 7)
	for k in [-1, 1]:
		var u: float = x + 47 * k
		bar(x, y, u, y - 49, col, 19, 5)
		bar(u, y - 49, u, y - height * 0.74, col, 16, 4)
		disc(u, y - height * 0.74, 10, white, 3)
	bar(x, y, x + 11, y - height, col, 22, 5)
	bar(x - 4, y - 4, x + 6, y - height, Color("fff5c595"), 4)
	disc(x + 10, y - height, 14, white, 4)


func plant(p: Vector2, i: int, k: float, x: float):
	if r.arena or v.crowded(x):
		return
	at(p, 0, k * 0.77)
	if z == 11:
		rect(-43, -64, 86, 78, metal, 5)
		rect(-61, -54, 120, 24, tint, 5)
		cog(0, -65, 41, t * 1.76, gold)
		if i % 2:
			poly([-23, -71, 5, -175, 27, -67], white, 5)
			disc(5, -164, 22, gold, 5)
			spark(5, -164, 17, white)
	else:
		coral(0, 0, i)
	reset()


func arch(p: Vector2, ring: Vector2, i: int):
	var size := ring.y / 250
	at(p, 0, size)
	for side in [-1, 1]:
		if z == 11:
			poly([side * 163, 272, side * 306, -214, side * 475, 272], metal, 9)
			bar(side * 324, -113, side * 441, 272, gold, 17)
			cog(side * 387, 166, 87, side * t, gold)
			cog(side * 462, 78, 39, -2 * side * t, tint)
		else:
			poly([side * 145, 275, side * 353, -101, side * 546, 288], Color("13496a"), 8)
			for j in 4:
				disc(side * (264 + 51 * j), 91 + 46 * j, 113, Color("34828e"), 6)
				coral(side * (265 + 68 * j), 27 + 61 * j, i + j)
	if z == 11:
		hoop(0, 0, 303, ink, 122)
		hoop(0, 0, 303, tint, 103)
		hoop(0, 0, 309, metal, 63)
		for j in 30:
			var a := Vector2.from_angle(TAU * j / 30)
			bar(a.x * 284, a.y * 284, a.x * 338, a.y * 338, gold if j % 3 == 0 else tint, 13)
			if j % 3 == 0:
				stud(a.x * 320, a.y * 320)
		observatory(189, 0.28)
		disc(0, 0, 52, gold, 7)
		spark(0, 0, 52, white)
	else:
		for j in 26:
			var q := Vector2.from_angle(TAU * j / 26) * 323
			disc(q.x, q.y, 59 + 12 * sin(j * 11), Color("317985"), 5)
			disc(q.x, q.y - 9, 42, Color("52cdc7"))
			if q.y < -50 and j % 2:
				coral(q.x, q.y - 22, i + j)
		hoop(0, 0, 300, ink, 99)
		hoop(0, 0, 300, Color("23869e"), 89)
		hoop(0, 0, 264, mint, 17)
		hoop(0, 0, 255, white, 6)
		for j in 30:
			var q := Vector2.from_angle(TAU * j / 30) * 312
			disc(q.x, q.y, 16, gold if j % 3 else white, 4)
			if j % 3 == 0:
				spark(q.x, q.y, 20, mint)
	reset()


func breaker(i: int):
	var base: Vector3 = r.course.ledges[i]
	var rise: float = s.devices[i].rise
	var wet: bool = r.local.has(i)
	var p := Vector2(base.x, base.y) - origin
	at(p)
	var last := Vector2.ZERO
	for j in range(1, 21):
		var u := base.z * j / 20
		var h := -rise * smoothstep(0, base.z - 130, u)
		var b := Vector2(u, h)
		if wet:
			v.polygon([last, b, Vector2(u, 5), Vector2(last.x, 5)], Color("137abbe5"))
			v.draw_line(last, b, ink, 23)
			v.draw_line(last, b, mint, 15)
			v.draw_line(last, b, white, 6)

		else:
			disc(u, h + 4 * sin(t * 5 + j), 7, blue, 2)
			disc(u, h + 4 * sin(t * 5 + j), 4, white)
		last = b
	if wet:
		# Breaking lip and foam continue into the supports of the next pier.
		for j in 20:
			var u := base.z * (j + 0.5) / 20
			var h := rise * smoothstep(0, base.z - 130, u)
			if h > 50:
				disc(u, -h * (0.42 + 0.24 * sin(t * 6 + j)), 5 + j % 4, mint)
		for j in 9:
			var dx := base.z + 3 * j
			var dy := -rise + 15 + j * (rise - 22) / 8.0
			disc(dx, dy, 25, Color("1875b9"))
			disc(dx + sin(t * 7 + j) * 9, dy, 17, mint if j % 2 else white)
		for j in 8:
			disc(base.z + j * 21, -6 - 8 * sin(t * 5 + j), 26 - j * 2, white if j % 2 else mint)
	rect(-72, -12, 303, 36, ink, 5)
	for j in 6:
		var dx := -68 + 48 * j
		poly([dx, 18, dx + 15, -9, dx + 47, -9, dx + 32, 18], mint if wet else Color("2dccff"))
	hoop(42, -69, 37, ink, 18)
	hoop(42, -69, 37, gold if wet else mint, 10, -t * 2, TAU - 0.59 - t * 2)
	disc(42, -69, 20, white, 5)
	reset()


func hoop_at(p: Vector2, radius: float):
	at(p)
	for j in 4:
		var a := j * PI / 2 + 1.7 * t
		hoop(0, 0, radius, ink, 12, a, a + 0.87)
		hoop(0, 0, radius, gold, 6, a, a + 0.87)
	reset()


func cast_warning(f: float):
	var mid := Vector2(s.center(r), 720) - origin
	var aim := Vector2(s.target_x(r), 720) - origin
	var cast: int = s.attack(r)
	var wait: float = s.windup(r)
	var k := clampf(f / wait, 0, 1)
	var hot := f >= wait
	var rim := white if hot else red
	var fill := Color(red, 0.31 if hot and not r.run.quiet else 0.13)
	match cast:
		s.Cast.PRESS, s.Cast.WIND:
			var h := -292 + 195 * k * k
			v.draw_rect(Rect2(mid.x - 562, mid.y - 487, 1124, 388), fill)
			for n in range(-4, 5):
				var q := mid + Vector2(n * 124, h)
				at(q)
				if cast == s.Cast.PRESS:
					# The press slides on enamel pistons below a shared axle.
					rect(-66, -266, 132, 34, ink, 4)
					rect(-28, -237, 56, 166, metal, 6)
					rect(-24, -230, 11, 136, mint)
					rect(10, -230, 13, 136, blue)
					cog(0, -240, 42, 2.5 * t * (1 if n % 2 == 0 else -1), gold)
					stud(0, -240, 1.51)
					rect(-43, -112, 86, 61, Color("a53b3c"), 5)
					rect(-41, -105, 82, 11, Color("ffa742"))
					for d in [-1, 1]:
						stud(d * 28, -73)
					rect(-60, -54, 120, 48, rim, 6)
					for j in 3:
						var u := j * 36 - 52
						poly([u, -12, u + 19, -46, u + 36, -46, u + 17, -12], gold)
				else:
					poly([-57, -54, -7, -129, 57, -59, 0, -3], white, 6)
					poly([-57, -54, 0, -63, 0, -3], rim)
					poly([0, -63, 0, -129, 57, -59], gold)
				reset()
			for j in [-1, 1]:
				arrow(mid + Vector2(347 * j, -48), PI / 2, mint)
		s.Cast.SINK, s.Cast.FIN, s.Cast.BOLT:
			var rad := 202 if cast == s.Cast.SINK else 148
			var box := Rect2(aim.x - rad, aim.y - 533, rad * 2, 533)
			v.draw_rect(box, fill)
			v.draw_rect(box, rim, false, 5)
			at(aim)
			if cast == s.Cast.BOLT:
				poly([-31, -241, 46, -241, 6, -165, 48, -165, -46, -43, -8, -130, -58, -130], gold, 6)
				if hot:
					for j in [-1, 1]:
						bar(j * 51, -491, -j * 84, -261, white, 14)
						bar(-j * 84, -261, j * 48, 0, white, 14)
			elif cast == s.Cast.FIN:
				var u := 90.0 - k * 170
				poly([u - 57, 0, u + 38, -48 - 107 * k, u + 52, -37, u + 99, 0], rim, 8)
				disc(u + 42, -34, 13, gold, 5)
			else:
				for j in 5:
					var a := t * 5 + j
					hoop(0, -48 - j * 46, 42 + j * 29, tint, 11, a, a + 4)
			reset()
			for j in [-1, 1]:
				arrow(aim + Vector2(j * (rad + 46), -64), 0 if j > 0 else PI, mint)
		s.Cast.STEAM, s.Cast.MIRROR:
			var start := mid.x - 564
			var end := mid.x + 564
			for box in [Rect2(start, mid.y - 459, aim.x - 179 - start, 459),
					Rect2(aim.x + 179, mid.y - 459, end - aim.x - 179, 459)]:
				v.draw_rect(box, fill)
				v.draw_rect(box, rim, false, 4)
				for j in range(48, int(box.size.x), 97):
					at(Vector2(box.position.x + j, mid.y))
					if cast == s.Cast.STEAM:
						rect(-38, -24, 76, 29, metal, 5)
						for n in 4:
							disc(11 * sin(n * 3 + t * 4), -41 - (n * 31 + 5) * (k + 0.4), 16 + n * 5, Color(white, 0.78))
					else:
						poly([-38, -41, 1, -154 * k - 25, 37, -33, 0, 0], rim, 5)
						poly([-38, -41, 1, -154 * k - 25, 0, -41], white)
					reset()
			v.draw_line(aim - Vector2(175, 4), aim + Vector2(175, -4), mint, 12)
			for j in [-1, 1]:
				arrow(aim + Vector2(j * 124, -65), PI if j > 0 else 0, mint)
		_:
			v.draw_rect(Rect2(mid.x - 560, mid.y - 97, 1120, 97), fill)
			for n in range(-6, 7):
				at(mid + Vector2(n * 88, 0))
				var h := 27 + 58 * k
				if cast == s.Cast.GEAR:
					cog(0, -h * 0.4, 46, t * 6, rim)
				elif cast == s.Cast.ROOTS:
					poly([-41, 0, 12, -h, 43, 0], rim, 6)
					poly([-38, -2, 12, -h, 0, -12], gold)
				else:
					disc(0, 3, h, blue, 4)
					hoop(0, 3, h, white, 12, -2.96, -0.19)
					hoop(0, 3, h * 0.64, mint, 11, -2.91, -0.3)
				reset()
			for j in [-1, 1]:
				arrow(mid + Vector2(j * 371, -133), -PI / 2, mint)
