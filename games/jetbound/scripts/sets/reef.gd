extends "res://scripts/region.gd"

const pink = Color("fd4378")
const brass = Color("dc7336")


func style():
	bank = preload("res://art/worlds/aqueduct.svg")
	theme = true
	metal = Color("145672")
	accent = gold
	shade = Color("7299e1") if s.second else Color.WHITE


func bubbles(p: Vector2, count: int):
	at(p)
	for j in count:
		var u := fposmod(t * 90 + j * 157, 414)
		var x := 53 * cos(j * 72 + u / 76.0)
		var k := 5 + 6 * (1 + cos(j * 91))
		disc(x, -u, k, Color("54ffff40"))
		hoop(x, -u, k, Color("bffff8b0"), 2)
		disc(x - k * 0.38, -u - k * 0.49, k * 0.22, white)
	reset()


func distant(p: Vector2, i: int, j: int):
	if not j:
		for a in 9:
			at(p + Vector2(163 * cos(a * 16 + i) + 66 * sin(t * 0.96), 76 * sin(a * 3.7 + t)), 0.16 * cos(t + a))
			poly([-27, 0, -8, -10, 14, -4, 27, -10, 27, 12, 14, 4, -9, 9], Color("baf9ffd8") * shade)
	else:
		at(p, 0, 0.79)
		bar(0, 0, 0, -1450, Color("254467"), 12)
		disc(0, 0, 140, Color("c6713b") * shade)
		disc(-11, -13, 120, Color("ffc975") * shade)
		rect(-139, 0, 278, 109, brass * shade)
		rect(-162, 94, 324, 36, gold * shade)
		disc(0, -4, 74, metal)
		disc(0, -4, 61, Color("29c8f3") * shade)
		hoop(0, -4, 49, white, 7, -2.7, -1.4)
		bubbles(p, 10)
	reset()


func plant(p: Vector2, i: int, k: float, x: float):
	at(p, sin(i + 2 * t) * 0.051, k)
	for j in 5:
		var a := j * 33 - 70
		var h := 90 + 61 * sin(j * 14 + i)
		var d := 1 if j > 1 else -1
		var c := pink if j % 2 else Color("ff8161")
		bar(0, 4, a, -h * 0.61, Color("971b59"), 19, 4)
		bar(a, -h * 0.58, a, -h, c, 17, 3)
		disc(a, -h, 9, c)
		bar(a, -h * 0.64, a + d * 21, -h * 0.79, c, 10)
		disc(a + d * 21, -h * 0.79, 6, white)
		bar(a - 4, -h, a - 4, -h * 0.69, Color("ffe4be"), 4)
	poly([-92, 5, -67, -32, -21, -29, 10, -58, 54, -38, 72, 3], metal, 5)
	poly([-64, -27, 12, -52, 52, -32, 12, -38], mint)
	reset()
	if i % 4 == 0:
		bubbles(p, 5)


func arch(p: Vector2, l: Vector2, i: int):
	var z := l.y / 250
	at(p, 0, z)
	for a in [-1, 1]:
		poly([a * 496, 263, a * 304, -129, a * 195, -155, a * 141, 256], metal, 8)
		bar(a * 340, -33, a * 410, 269, brass, 34, 6)
	hoop(0, 0, 300, ink, 120)
	hoop(0, 0, 301, gold, 101)
	hoop(0, 0, 301, metal, 83)
	hoop(0, 0, 303, Color("2de3e1"), 59)
	hoop(0, 0, 280, white, 9)
	for j in 16:
		var d := Vector2.from_angle(j * PI / 8)
		bar(d.x * 252, d.y * 252, d.x * 352, d.y * 352, brass, 29, 6)
		stud(305 * d.x, 305 * d.y)
	for j in 7:
		var a := t * 1.8 + j * 0.189
		var d := Vector2.from_angle(a) * (190 - j * 9)
		at(p + d * z, a + PI / 2, z)
		poly([-25, -12, -7, -6, 11, -12, 30, 0, 10, 12, -9, 7, -25, 12], white, 3)
		disc(13, -1, 3, blue)
	for j in [-1, 1]:
		plant(p + Vector2(j * 271, -176) * z, i, 1.22 * z, l.x)
		plant(p + Vector2(j * 395, 261) * z, i + 4, 1.67 * z, l.x)


func device(i: int):
	var l: Vector3 = r.deck(i)
	if l.z <= 0:
		return
	var p := Vector2(l.x, l.y) - origin
	var base: float = r.course.ledges[i].y - l.y + 72
	at(p)
	for j in [73, l.z - 73]:
		rect(j - 47, 14, 94, base + 12, Color("29f7ff5e"))
		for a in [j - 45, j + 45]:
			bar(a, 21, a, base + 11, white, 6, 3)
		rect(j - 66, base, 132, 29, brass, 5)
		var n: float = s.lift(r, i, t)
		for a in 3:
			disc(j - 29 + a * 29, base + 13, 10, mint if 3 * n > a else ink, 3)
	for j in [73, l.z - 73]:
		bubbles(p + Vector2(j, base), 9)
		arrow(p + Vector2(j, -46), -PI / 2, mint)
	beam(p, l.z, mint)


func claw(x: float, y: float, d: float):
	bar(0, 14, x, y, brass, 12, 5)
	disc(x, y, 23, red, 4)
	poly([x - 17, y, x - 21, y - 42, x + 5, y - 17, x + 27, y - 37, x + 20, y], pink, 4)
	stud(x, y)


func foe(p: Vector2, i: int):
	var f := fposmod(t + i * 0.63, 2.1)
	at(p)
	if r.course.bots[i].z == 0:
		for j in [-1, 1]:
			for a in 3:
				bar(j * 16, 0, j * (26 + a * 16), 34 - 6 * sin(15 * t + a), brass, 9, 4)
		claw(-49, -12 - 24 * sin(f * 2.95), -1)
		disc(0, 0, 32, red, 5)
		hoop(0, 0, 22, gold, 6)
		eye(1, -7, 1.16)
		bar(12, -20, 22, -40, brass, 9, 3)
		disc(22, -40, 10, gold, 4)
	else:
		var a := 23 + 17 * sin(f * PI / 2.1)
		poly([18, 0, 73, -a, 63, 0, 75, a], red, 5)
		poly([-82, 0, -29, -9, 1, -30, 42, -4, 38, 14, 0, 23, -30, 8], blue, 5)
		poly([-72, 0, 37, 1, 2, 19, -25, 6], white)
		bar(-2, -16, 9, 17, pink, 9)
		eye(-17, -2, 0.96, gold)
		if f < 0.72:
			spark(-72, 0, 14, red)
	reset()


func boss():
	var p: Vector2 = s.lamp(r) - origin
	var vent: bool = r.local.has("vent")
	at(p)
	for i in [-1, 1]:
		for n in 3:
			bar(i * 72, 58, i * (72 + 45 * n), 163 + 7 * sin(n + t * 9), red, 25, 6)
	disc(9, 23, 153, brass, 8)
	disc(-6, 2, 132, gold)
	hoop(0, 12, 113, white, 10, -2.8, -1.28)
	rect(-169, 31, 341, 65, brass, 7)
	for n in 7:
		stud(n * 51 - 151, 62)
	disc(7, 68, 84, metal, 8)
	disc(7, 68, 65, red)
	eye(-21, 67, 1.7)
	eye(36, 67, 1.42)
	claw(-130, 132, -1)
	claw(119, 124, 1)
	if vent:
		rect(-154, -148, 314, 171, ink)
		disc(-3, 34, 73, Color("00bbba"), 6)
		spark(0, 0, 66, mint)
	else:
		for n in 3:
			var a := n * 114 - 142
			var lit: bool = n == r.boss_hp - 1
			bar(-277, a, -102, a, metal, 54, 7)
			disc(-270, a, 45, gold if lit else metal, 7)
			disc(-270, a, 32, mint if lit else ink)
			if lit:
				spark(-270, a, 27, white)
	if vent:
		arrow(p - Vector2(0, 137), PI / 2, mint)
	else:
		arrow(s.port(r) - origin - Vector2(96, 0), 0, mint)
	reset()


func scene(b, u: float, end: bool):
	var x: float = b.mid
	b.runway(Vector2(x + 573, 694), 1.2)
	if end:
		var a := Vector2(x + 1190 - 530 * u, 315)
		at(a)
		rect(-390, -118, 780, 276, metal, 8)
		rect(-380, -111, 760, 54, red)
		for j in [-1, 1]:
			disc(232 * j, 163, 70, ink)
			cog(232 * j, 163, 42, -u * 8, gold)
		b.kite(a + Vector2(0, 31), 1.29)
		b.gale(Vector2(x + 34 + 190 * smoothstep(2, 3, u), 585), 1.14, 0.26 * sin(u * 4))
		b.pip(Vector2(x - 248, 592), 1.28, -0.15, 0.0)
		return
	if u < 2 or u > 5:
		var a := smoothstep(0, 1.57, u)
		b.pip(Vector2(x - 270, 583), 1.33, 0.0, 0.0)
		b.gale(Vector2(x + 248, 515), 1.25, -0.12)
		b.locket(Vector2(x - 127 + 391 * smoothstep(5, 6.65, u), -80 + a * 613 + 62 * smoothstep(5, 7, u)), 1.4)
		if u > 5:
			bubbles(Vector2(x + 223, 807), 19)
	else:
		at(Vector2(x, 486))
		disc(0, 0, 344, brass, 13)
		disc(0, 0, 327, gold)
		disc(0, 0, 299, ink)
		reset()
		b.gale(Vector2(x + 141, 483), 1.1, 0.18)
		b.dot_ray(Vector2(x - 174 + 131 * smoothstep(3, 4.7, u), 520), 1.16)
		b.pulse(Vector2(x + 147, 441), u - 2.05)
		b.pulse(Vector2(x - 136, 502), u - 3.28, true)
