extends "res://scripts/region.gd"
const TREE = preload("res://art/worlds/citrus.svg")
const wood = Color("9f4320")
const leaf = Color("31982f")
const peel = Color("ff8b0c")
const tin = Color("407285")


func style():
	grass = true
	shade = Color("ffcf93") if s.second else Color.WHITE
	dust = Color("ffe485")


func distant(p: Vector2, i: int, j: int):
	if j == 0:
		if i % 2 == 1:
			v.mill(p + Vector2(0, -116), 0.72, i)
			v.sprite(TREE, p + Vector2(-95, 153), Vector2(200, 205), shade)
	else:
		for a in 3:
			v.sprite(
				TREE,
				p + Vector2(187 * (a - 1), 99 + 34 * cos(a * 6 + i)),
				Vector2(239, 255),
				Color("cee7b4eb") * shade
			)
		at(p)
		rect(-324, 221, 650, 422, Color("32696f"))
		rect(-324, 212, 650, 16, Color("9ccb43"))
		for n in 13:
			bar(-310 + n * 51, 228, -305 + n * 51, 318 + 58 * cos(4 * n), Color("348284"), 28)
		reset()


func fruit(p: Vector2, k: float, a: float):
	at(p, a, k)
	disc(0, 0, 30, wood, 3)
	disc(-1, -4, 27, peel)
	hoop(0, 0, 23, Color("ffdc3f"), 5, -3.0, -1.25)
	disc(-12, -15, 5, white)
	poly([0, -29, 6, -47, 30, -46, 20, -32], leaf, 3)
	bar(2, -30, 21, -43, mint, 2)
	reset()


func plant(p: Vector2, i: int, k: float, x: float):
	if i % 3 == 1:
		v.plant(TREE, p, Vector2(304, 320) * k, x, 0, 0.24)
	else:
		v.garden(p, k * 0.68, i, 0)
		if i % 2 == 0:
			fruit(p + Vector2(-38, -39), 0.72, 0.15 * sin(t * 2.6 + i))


func device(i: int):
	var l: Vector3 = r.course.ledges[i]
	var p := Vector2(l.x, l.y) - origin
	var tab: Dictionary = s.devices[i]
	var active: bool = r.local.has(i)
	var hinge: float = r.local.get(i, l.x) - l.x
	var a := Vector2(hinge, 0)
	var rise: float = tab.rise if active else 0
	var b := Vector2(minf(l.z - 35, hinge + (l.z - 50) * 0.62), -rise)
	at(p)
	rect(3, 0, l.z - 6, 20, wood, 4)
	bar(a.x, 6, b.x, b.y + 6, ink, 26)
	bar(a.x, 6, b.x, b.y + 6, peel, 17)
	bar(b.x, b.y + 6, l.z, b.y + 6, peel, 17, 4)
	bar(b.x, 0, b.x, b.y, white, 7, 4)
	bar(l.z - 42, 0, l.z - 42, b.y, gold, 8, 4)
	stud(b.x, b.y + 10)
	rect(-29, -11, 181, 23, tin, 4)
	for n in 5:
		var u := n * 34
		poly([u - 15, -9, u + 3, -9, u - 9, 9, u - 27, 9], mint if active else gold)
	var signx := 0 if tab.base > 0 else -154
	bar(signx, 0, signx, -127, white, 9, 4)
	rect(signx - 68, -170, 136, 55, ink, 4)
	v.label("ROLL", signx, -132, 30, mint if active else gold, v.F, true)
	disc(signx, -98, 10, mint if active else gold, 4)
	reset()
	arrow(p + Vector2(signx + 91, -145), -0.64, mint)
	if i == 0 and not active:
		var u := fposmod(r.pos.x - l.x + 600, 1160.0)
		var f := minf(1, u / 520.0)
		fruit(p + Vector2(f * 540, -48 - 116 * sin(PI * f)), 1.2, u * 0.02)


func foe(p: Vector2, i: int):
	var phase := fposmod(t + i * 0.727, 2.4)
	if r.course.bots[i].z == 0:
		var k := smoothstep(0.1, 0.49, phase) * (1 - smoothstep(1.06, 1.55, phase))
		for d in [-1, 1]:
			at(p + Vector2(d * (34 - 16 * k), 22 - 15 * k), t * 7)
			disc(0, 0, 20, tin, 5)
			stud(0, 0)
		fruit(p, 1.36, t * 8 * k)
		at(p)
		rect(-40, -8, 66, 23, ink, 3)
		eye(-19, 4, 0.86)
		bar(10, -21, 47, -14, gold, 7, 3)
	else:
		var a := sin(phase * 4.7)
		at(p, -0.12 * a)
		for j in 2:
			var h := 34 + 14 * cos(t * 46 + j * 2)
			poly([-8, 0, 21 + j * 29, -h - 15, 43 + j * 28, -h, 28 + j * 14, 1], Color("cdfffcef"), 4)
		poly([-39, 15, -35, -18, 5, -30, 69, -9, 42, 18], gold, 6)
		for j in 2:
			bar(j * 20 + 8, -23 + j * 6, j * 20 + 18, 17, ink, 10)
		eye(-22, -5, 1.18, red)
		for j in [-1, 1]:
			bar(-20, 20, -79, 18 + j * (13 + 10 * sin(t * 22)), white, 7, 4)
		stud(-25, 19)
	reset()


func scene(b, time: float, end: bool):
	var x: float = b.mid
	b.runway(Vector2(x + 559, 696), 1.15)
	if end:
		b.pip(Vector2(x - 285, 580), 1.5, 0.16, 0.0)
		b.gale(Vector2(x + 55 + 400 * smoothstep(1, 4, time), 452 + 376 * smoothstep(2, 4, time)), 1.22, 0.25)
		b.locket(
			Vector2(
				x + 115 + 370 * smoothstep(0, 3, time), 550 - 135 * sin(time * 1.6) + 354 * smoothstep(1, 3, time)
			),
			1.03
		)
		return
	var f := smoothstep(0, 2, time)
	var reach := smoothstep(5, 6.5, time)
	b.pip(Vector2(x - 265 + 120 * reach, 582 + 32 * f), 1.44, 0.15 - 0.36 * reach, 0.0, 0.52 * f)
	b.gale(Vector2(x + 243, 610 - 76 * reach + 6 * sin(t * 5)), 1.43, 0.27 - 0.33 * reach)
	var point := Vector2(x - 516 + 354 * f + 242 * reach, 641 - 156 * reach - 61 * absf(sin(f * TAU)))
	b.gem(point, 101)
	b.pulse(Vector2(x + 216, 576), time - 2.51)
	b.pulse(point, time - 6.57)


func arch(p: Vector2, l: Vector2, i: int):
	var z := l.y / 250
	v.arch(p, l, i)
	for j in [-1, 1]:
		v.sprite(TREE, p + Vector2(237 * j, -226) * z, Vector2(183, 181) * z, shade)
	at(p, 0, z)
	hoop(0, 0, 233, wood, 19)
	hoop(0, 0, 226, gold, 5)
	for n in 10:
		var d := Vector2.from_angle(t * 0.57 + n * PI / 5)
		bar(0, 0, d.x * 233, d.y * 233, wood, 21)
		bar(0, 0, d.x * 226, d.y * 226, Color("de8a48"), 11)
		var q := d * 197
		rect(q.x - 32, q.y - 19, 64, 39, wood, 4)
		rect(q.x - 32, q.y - 15, 64, 9, peel)
		stud(q.x, q.y + 4)
	cog(0, 0, 75, t * 0.57, gold)
	disc(0, 0, 47, wood, 4)
	reset()
	fruit(p, 1.03 * z, 0)


func boss():
	var dir := 1 if r.boss_hp % 2 else -1
	var base := Vector2(s.center(r), 720) - origin
	var p: Vector2 = s.press(r) - origin
	var jam: bool = r.local.has("jam")
	var color := mint if jam else gold
	var a := base - Vector2(dir * 267, 0)
	at(a)
	rect(-97, -10, 194, 29, tin, 4)
	for n in 6:
		var u := n * 31 - 82
		poly([u, -8, u + 19, -8, u + 9, 17, u - 10, 17], color)
	if not jam:
		spark(0, -27, 18, gold)
	reset()
	if not jam:
		arrow(a - Vector2(0, 149 + 9 * sin(8 * t)), PI / 2)
	else:
		var f := clampf((r.time - r.local.jam) * 1.95, 0, 1)
		for j in 3:
			fruit(a.lerp(p, f) + Vector2(j * 53 - 53, -72 - 332 * sin(f * PI)), 1.2, f * 5)
	for j in [-1, 1]:
		var y := base.y - p.y
		at(p)
		bar(j * 70, 32, j * 139, 126, wood, 26, 5)
		bar(j * 139, 126, j * 108, y - 23, tin, 32, 5)
		stud(j * 139, 126, 2.2)
		rect(j * 108 - 53, y - 37, 106, 37, red, 6)
		rect(j * 108 - 53, y - 13, 106, 13, ink)
	if not jam:
		var q := base + Vector2(dir * 370 * cos(2.2 * r.boss_time), -174)
		at(q)
		bar(p.x - q.x, p.y - q.y, 0, 0, tin, 22, 5)
		for j in 5:
			bar(j * 32 - 64, 0, j * 32 - 64, 82, red, 17, 5)
		rect(-94, -18, 188, 39, gold, 6)
		stud(0, 1, 1.6)
	at(p, 0, 1, dir)
	cog(92, 4, 80, -2 * t, gold)
	disc(0, 13, 119, wood, 7)
	disc(-7, -2, 105, peel)
	hoop(0, 7, 91, white, 8, -1.32, -0.37)
	rect(-133, -5, 221, 59, ink, 6)
	eye(-78, 22, 1.54, color)
	eye(-2, 22, 1.54, color)
	bar(-115, -17, -56, -2, red, 14, 5)
	rect(-92, 68, 141, 34, tin, 5)
	for j in 5:
		rect(26 - j * 27, 68, 17, 27, white)
	if jam:
		rect(-105, -29, 210, 26, gold, 6)
		rect(-94, -23, 188, 11, white)
		spark(-9, -47, 32, mint)
	else:
		poly([-97, -48, -149, -145, 71, -145, 50, -51], red, 7)
		rect(-159, -159, 240, 34, gold, 6)
		for j in 5:
			stud(-128 + j * 45, -142)
	if r.boss_flash > 0.9:
		spark(0, 0, 91, white)
	reset()
	if jam:
		arrow(p - Vector2(0, 148 + 12 * sin(t * 8)), PI / 2, mint)
