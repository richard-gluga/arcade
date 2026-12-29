extends "res://scripts/region.gd"

const plum = Color("593263")
const rose = Color("ec2952")
const orange = Color("ff782d")


func style():
	bank = preload("res://art/worlds/tiles.svg")
	theme = true
	metal = plum
	shade = Color("a1a3fb") if s.second else Color.WHITE
	dust = Color("ffe889")


func lamp(p: Vector2, z: float):
	at(p, 0, z)
	rect(-26, -51, 52, 107, ink)
	disc(0, 0, 46, rose, 5)
	disc(0, 0, 34, orange)
	for j in range(-2, 3):
		bar(-35, 14 * j, 35, 14 * j, rose, 4)
	bar(0, 53, 7 * sin(t * 4), 98, gold, 7, 4)
	spark(0, 0, 33, gold)
	reset()


func distant(p: Vector2, i: int, j: int):
	if j:
		at(p, 0, 0.93)
		rect(-132, 67, 264, 715, Color("482357") * shade)
		for a in 4:
			for n in 6:
				rect(n * 40 - 116, 76 + a * 169, 32, 77, Color("ff965e") * shade)
			var h := a * 169
			poly(
				[-216, h + 46, -134, h + 46, 0, h - 51, 131, h + 46, 216, h + 46, 186, h + 73, -186, h + 73],
				plum * shade
			)
			bar(-207, h + 62, 207, h + 62, orange, 7)
	else:
		for a in 3:
			lamp(p + Vector2(100 * a - 90, 396 - fposmod(t * 42 + 80 * i + a * 324, 810)), 0.47)
	reset()


func plant(p: Vector2, i: int, k: float, x: float):
	if i % 3 == 2:
		at(p)
		bar(0, 0, 0, -214 * k, plum, 13, 5)
		bar(-20, -210 * k, 87, -214 * k, gold, 12, 4)
		lamp(p + Vector2(61, -156 * k), k)
	at(p, 0, k)
	for j in 7:
		var a := j * 32 - 102
		var h := -41 - 33 * sin(j + i * 36.0)
		bar(0, 0, a, h, plum, 7)
		for n in 5:
			disc(a + 13 * cos(n * 1.267), h + 12 * sin(n * 1.267), 14, Color("ffbdd5") if j % 2 else rose)
		disc(a, h, 8, gold)
	reset()


func arch(p: Vector2, l: Vector2, i: int):
	var z := l.y / 250
	at(p, 0, z)
	for a in [-1, 1]:
		rect(a * 281 - 34, -301, 68, 569, plum, 7)
		rect(a * 281 - 31, -265, 11, 511, rose)
		rect(a * 281 - 64, -271, 128, 40, gold, 5)
	poly([-471, -411, -315, -352, 0, -371, 315, -352, 471, -411, 413, -292, 0, -289, -413, -292], plum, 9)
	bar(-418, -303, 418, -303, rose, 12)
	hoop(0, 0, 301, ink, 136)
	hoop(0, 0, 298, gold, 109)
	for n in 48:
		var a := Vector2.from_angle(n * TAU / 48)
		var b := a.rotated(TAU / 48)
		v.polygon([a * 265, a * 344, b * 344, b * 265], rose if n % 2 else orange)
		v.polygon([a * 338, b * 338, a * 273], white if n % 2 else Color("ffbd67"))
		v.draw_line(a * 249, a * 354, ink, 4, v.aa)
	hoop(0, 0, 254, gold, 12)
	for j in [-1, 1]:
		lamp(p + Vector2(j * 404, -229) * z, z * 1.15)
		plant(p + Vector2(j * 347, 253) * z, i, 1.5 * z, l.x)
	reset()


func device(i: int):
	var d: Dictionary = s.devices[i]
	if d.kind == "roof" and (not r.arena or d.side != s.dir(r)):
		return
	var a: Vector2 = d.cord - origin
	var l: Vector3 = r.course.ledges[i]
	var f: float = s.progress(r, i, t)
	if f < 1:
		at(a, sin(t * 4) * 0.07)
		bar(0, -440, 0, -36, gold, 6, 4)
		for j in 6:
			bar(6 * j - 15, 0, 11 * j - 28, 69, rose if j % 2 else gold, 10, 3)
		disc(0, -19, 37, mint, 6)
		poly([-17, -11, 0, -28, 17, -11, 0, -17], ink, 5)
		spark(0, -47, 14, white)
		reset()
	var p := Vector2(l.x, l.y) - origin
	at(p)
	if f > 0:
		for n in 14:
			var left := n * l.z * f / 14
			var right := (n + 1) * l.z * f / 14
			poly([left, 2, right + 1, 2, l.z * f * 0.5, 130], orange if n % 2 else rose)
			bar(left, 0, l.z * f * 0.5, 130, plum, 5)
		stud(l.z * f * 0.5, 128)
		rect(0, 0, l.z * f, 13, white if f >= 1 else gold, 5)
	else:
		bar(0, 0, 88, 41, rose, 19, 5)
		stud(0, 0)
	reset()


func foe(p: Vector2, i: int):
	var f: float = s.pulse(i, t)
	if r.course.bots[i].z == 0:
		var h := sin(PI * smoothstep(0.1, 0.91, f))
		at(p)
		for j in [-1, 1]:
			var x: float = j * (53 - 31 * h)
			bar(0, 0, x, -27 - 44 * h, gold, 7, 4)
			disc(x, -27 - 44 * h, 12, white, 4)
		disc(0, 0, 41, rose, 6)
		hoop(0, 0, 31, white, 7)
		eye(-5, 0, 1.28, gold)
		if f > 0.82 and f < 1.55:
			var a := 224 * (f - 0.82)
			hoop(-a, 43, 32, ink, 23, -PI, 0)
			hoop(-a, 43, 32, orange, 13, -PI, 0)
			spark(-a, 11, 18, gold)
	else:
		at(p, -0.33 * sin(f * PI))
		var a := 78 - 54 * smoothstep(0.41, 0.78, f)
		poly([-65, -4, -21, -11, 48, -a, 28, -9, 62, 2, 1, 22], white, 6)
		poly([-18, -8, 48, -a, 9, -5, 31, 29], rose, 3)
		poly([-32, 4, 41, 17, 2, 32], orange, 4)
		eye(-26, -3, 0.74)
	reset()


func dragon(p: Vector2, k: float):
	var tail := PackedVector2Array([p])
	for i in 22:
		var swing := sin(t * 2.74 - i * 0.24) * 1.11
		tail.append(tail[i] + Vector2.from_angle(swing - PI / 2) * 30 * k)
	for j in range(22, 0, -1):
		var a := tail[j]
		var angle := (a - tail[j - 1]).angle() + PI / 2
		at(a, angle, k * (1.0 - j * 0.023))
		if j == 22:
			for m in [-1, 0, 1]:
				poly([-27, 6, m * 85, -174 + abs(m) * 33, 25, -44, 35, 5], orange if m else mint, 6)
		v.sprite(preload("res://art/worlds/scale.svg"), Vector2(-16, -17), Vector2(160, 150))
	at(p, 0.13 * sin(t * 5), k)
	for j in [-1, 1]:
		poly([j * 26, -27, j * 99, -117, j * 97, -54, j * 68, -27, j * 113, -35, j * 68, 14], gold, 6)
	disc(0, -21, 77, rose, 7)
	for j in [-1, 1]:
		eye(j * 38, -28, 1.54, gold)
		bar(j * 7, -34, j * 79, -64, mint, 11, 5)
		var points := PackedVector2Array([Vector2(j * 56, 14)])
		for u in 16:
			var next := Vector2(j * (58 + u * 11), 22 + sin(t * 5 + u * 0.48) * 29 + u * 2.9)
			points.append(next)
		v.line(points, ink, 11)
		v.line(points, gold, 6)
		spark(points[-1].x, points[-1].y, 13, mint)
	rect(-72, 8, 144, 35, orange, 6)
	for j in 4:
		poly([j * 37 - 67, 42, j * 37 - 41, 42, j * 37 - 52, 68], white, 4)
	reset()


func boss():
	var p: Vector2 = s.jaw(r) - origin
	var q: Vector2 = s.knot(r) - origin
	at(p)
	rect(-95, 154, 190, 9, red, 4)
	reset()
	dragon(p, 1.0)
	at(q)
	bar(0, -500, 0, 24, mint, 7, 4)
	poly([0, -47, 32, 0, 0, 43, -32, 0], mint, 6)
	spark(0, 0, 24, white)
	reset()


func scene(b, u: float, end: bool):
	var x: float = b.mid
	b.runway(Vector2(x + 533, 711), 1.31)
	if end:
		dragon(Vector2(x + 375 - 336 * u, 297 - u * 77), 0.65)
		b.airship(Vector2(x + 365, 254), 0.32, 0.0)
	else:
		var a := Vector2(x + 311, 297)
		b.airship(a, 0.67, 0.37)
		var f := smoothstep(5.8, 7.26, u)
		at(a)
		v.halo(Vector2.ZERO, f * 484, Color("ffae50d1"))
		reset()
		for j in 4:
			lamp(Vector2(x - 516 + 275 * j, 358 - 66 * sin(t + j)), 0.78)
	b.pip(Vector2(x - 260, 586), 1.41, -0.1, 0.0)
	b.gale(Vector2(x + 159, 523 + 18 * sin(t * 4)), 1.38, -0.32 * sin(t * 2.32))
	var f := 1 - smoothstep(0.5, 2.8, u) if end else smoothstep(4.7, 6.23, u)
	b.gem(Vector2(x - 147 + 273 * f, 537 - 139 * sin(PI * f) - 108 * f), 114)
	if not end:
		b.pulse(Vector2(x + 161, 462), u - 2.24)
		b.pulse(Vector2(x + 146, 420), u - 6.17, true)
