extends "res://scripts/region.gd"

const rust = Color("b94c21")
const turquoise = Color("0aa7a2")


func style():
	theme = true
	metal = Color("702c48")
	accent = gold
	bank = preload("res://art/worlds/dunes.svg")
	shade = Color("ffae9c") if s.second else Color.WHITE
	dust = gold


func skiff(p: Vector2, k: float):
	at(p, 0.06 * sin(t * 4), k)
	poly([-147, 0, 135, -15, 81, 23, -79, 35], rust, 6)
	bar(-125, 1, 121, -10, gold, 11)
	bar(0, 0, -56, -229, metal, 8, 5)
	poly([-47, -209, 92, -97, 116, -35, 15, -32], white, 4)
	poly([-45, -189, -95, -73, -105, -17, -9, -25], white, 4)
	poly([-40, -191, 100, -81, 113, -35, 57, -96], turquoise)
	bar(-119, 44, 99, 38, metal, 9, 4)
	reset()


func distant(p: Vector2, i: int, j: int):
	if j:
		var q := p + Vector2(121 * sin(t * 0.58 + i), sin(t + i) * 15 + 58)
		at(q)
		poly(
			[-537, 386, -338, 224, -189, 84, -63, 54, 141, 57, 336, 106, 532, 243, 659, 523, -537, 651],
			Color("e56735") * shade
		)
		poly([-488, 343, -184, 81, -63, 50, 147, 56, 385, 132, 175, 102, -42, 89], Color("ffc14c") * shade)
		for m in 11:
			var a := fposmod(m * 0.41 + t, 1)
			disc(-73 - a * 164, 50 - 84 * sin(2.4 * a), 17 - 12 * a, Color("ffdfa1a0"))
		skiff(q, 1.19)
	else:
		at(p)
		for n in 3:
			var a := n * 118
			var y := -115 * cos(n * 3 + i)
			disc(a, y, 63, turquoise * shade)
			hoop(a, y, 52, mint, 7, -2.9, -1.77)
			bar(a, y - 93, a, y - 57, gold, 8)
			disc(a, y - 97, 10, white)
			rect(a - 60, y, 120, 507, Color("ffbc74") * shade)
			rect(a - 65, y, 130, 28, rust * shade)
			rect(a - 65, y, 130, 7, white * shade)
			rect(a + 35, y + 25, 24, 466, Color("c36647") * shade)
			for h in 3:
				disc(a, y + 82 + h * 155, 29, metal * shade)
				rect(a - 29, y + 82 + h * 155, 58, 57, metal * shade)
	reset()


func plant(p: Vector2, i: int, k: float, x: float):
	at(p, 0, k)
	for a in 5:
		var dx := a * 47 - 96
		var h := 76 + 56 * cos(a + 3 * i)
		poly([dx - 16, 0, dx - 18, -h, dx + 17, -h - 5, dx + 33, 8], rust, 3)
		poly([dx - 16, -h, dx + 14, -h, dx + 8, -h * 0.61, dx - 8, 4], gold)
		bar(dx - 16, -h, dx + 19, -h - 4, white, 6)
	if i % 3 == 0:
		bar(-20, -26, -37, -236, turquoise, 21, 5)
		for j in range(-2, 3):
			var dx := 68 * j
			poly([-37, -212, dx - 24, -289, dx + 9, -229], leaf_color(j), 3)
	reset()


func leaf_color(j: int) -> Color:
	return mint if j % 2 else turquoise


func arch(p: Vector2, l: Vector2, i: int):
	var z := l.y / 250
	at(p, 0, z)
	for j in [-1, 1]:
		poly([132 * j, 259, 323 * j, -171, 518 * j, 259], rust, 7)
		bar(301 * j, -96, 440 * j, 267, gold, 24, 4)
		rect(365 * j - 33, -257, 66, 455, Color("ff9941"), 6)
		rect(365 * j - 57, -291, 114, 44, metal, 8)
		disc(365 * j, -319, 42, turquoise, 6)
		spark(365 * j, -336, 34, white)
	hoop(0, 0, 307, metal, 143)
	hoop(0, 0, 305, gold, 113)
	hoop(0, 0, 314, rust, 67)
	for j in 20:
		var q := Vector2.from_angle(j * PI / 10)
		var a := q.rotated(PI / 20)
		var b := q.rotated(-PI / 20)
		v.polygon([a * 316, q * 355, b * 316, q * 272], turquoise if j % 2 else gold)
		stud(q.x * 314, q.y * 314)
	hoop(0, 0, 251, white, 14)
	for j in [-1, 1]:
		poly([-175, j * 184, 175, j * 184, 0, 0], Color("ffea9b52"), 6)
		bar(-183, j * 191, 183, j * 191, metal, 25)
	poly([-136, -151, 136, -151, 0, 0], gold)
	poly([-122, 181, 0, 127, 122, 181], gold)
	for j in 14:
		disc(4 * cos(t * 8 + j), fposmod(t * 168 + 13 * j, 133), 5, gold)
	reset()


func device(i: int):
	var l: Vector3 = r.course.ledges[i]
	var p := Vector2(l.x, l.y) - origin
	if s.devices[i].kind == "bait":
		if r.deck(i).z > 0:
			beam(p, l.z, gold)
		return
	var open: bool = r.local.get(i, true)
	at(p)
	if open:
		rect(0, 0, l.z, 22, turquoise, 5)
		rect(0, 0, l.z, 7, white)
	for n in range(3, int(l.z - 48), 54):
		var y: float = 0 if open else 97 + 65 * cos(n * 3.0)
		poly([n, y + 10, n + 44, y + 7, n + 33, y + 25, n + 7, y + 33], mint if open else gold, 2)
	if open:
		for j in 3:
			arrow(p + Vector2(144 + j * 60, -54), 0, mint)
	reset()


func extra():
	if r.grounded and absf(r.vel.x) > 380:
		at(r.pos - origin, r.angle, 1, r.facing)
		for n in 22:
			var a := fposmod(5 * t + n * 0.71, 1)
			disc(-a * 248, -sin(a * PI) * (28 + 24 * cos(n)), 6 * (1 - a), white if n % 2 else gold)
		reset()


func foe(p: Vector2, i: int):
	if r.course.bots[i].z == 0:
		at(p)
		for j in [-1, 1]:
			bar(j * 20, 4, j * 48, 32, rust, 11, 4)
			disc(j * 41, 29, 14, turquoise, 4)
		disc(0, -2, 43, rust, 6)
		disc(0, -6, 35, gold)
		hoop(0, -6, 27, ink, 6)
		at(p, sin(5 * t + i))
		poly([-58, 0, 5, -13, 31, 0, 4, 9], red, 4)
		eye(0, 0, 0.86)
	else:
		at(p, 0.28 * sin(t * 4 + i))
		var w := 34 + 30 * sin(t * 4 + i)
		poly([0, -75, -w, -13, 0, 4, w, -17], white, 5)
		poly([0, -71, w, -15, 4, 6], red, 4)
		poly([-60, 0, 64, -11, 36, 22, -16, 29], turquoise, 6)
		eye(-21, 9, 0.85)
		bar(-56, 34, 42, 31, gold, 6, 3)
	reset()


func boss():
	var p: Vector2 = s.anchor(r) - origin
	var lock: bool = r.local.has("lock")
	at(p)
	bar(0, -89, 0, -11, white, 19, 6)
	hoop(0, -102, 22, ink, 21)
	hoop(0, -102, 22, gold, 13)
	hoop(0, -69, 58, ink, 25, 0.29, 2.85)
	hoop(0, -69, 58, gold, 13, 0.29, 2.85)
	for j in [-1, 1]:
		poly([j * 62, -84, j * 26, -45, j * 61, -28], gold, 5)
	spark(0, -102, 24, mint)
	reset()
	var a := Vector2(r.local.get("fin", p.x + origin.x) - origin.x, 724 - origin.y)
	var f := clampf((t - r.local.get("lock", t)) / 0.76, 0, 1)
	if lock:
		a.y = lerpf(a.y, p.y - 58, smoothstep(0.66, 1, f))
	at(a)
	poly([-102, 0, -72, -45, 6, -81, 112, -38, 183, 0], turquoise, 7)
	poly([-4, -66, 26, -151, 89, -32], rust, 8)
	poly([9, -64, 29, -122, 55, -54], gold)
	eye(-36, -45, 1.43, red)
	for n in 6:
		poly([n * 33 - 94, -6, n * 33 - 76, -29, n * 33 - 61, -6], white, 4)
	hoop(14, -10, 104, red, 13, -PI, -PI + maxf(0.01, f * PI))
	reset()
	arrow(p - Vector2(0, 169), PI / 2, red if lock else mint)


func scene(b, u: float, end: bool):
	var x: float = b.mid
	b.runway(Vector2(x + 516, 714), 1.34)
	if end:
		b.mirror(Vector2(x - 291, 544), 2.04)
		b.pulse(Vector2(x - 291, 544), u - 0.21, true)
		b.beam(Vector2(x - 291, 544), Vector2(x + 396, 211), smoothstep(1, 2.3, u))
		at(Vector2(x + 396, 211), -0.1 - 0.47 * smoothstep(2, 3.56, u))
		disc(0, 0, 91, white, 8)
		rect(-205, -44, 251, 86, blue, 6)
		rect(-223, -63, 46, 126, gold, 8)
		spark(-218, 0, 46, mint)
		reset()
		return
	skiff(Vector2(x - 404, 415), 1.41)
	var f := smoothstep(5.12, 6.75, u)
	b.pip(Vector2(x - 236 + 96 * f, 603 - 106 * sin(PI * f)), 1.37, -0.26, 0.0, 0.0, f > 0.3)
	b.gale(Vector2(x + 56 + 76 * f, 548 - 118 * f), 1.47, -0.22 * f)
	var q := Vector2(x - 125 + 99 * f, 513 - 82 * sin(u * 1.2) + 76 * sin(PI * f))
	b.mirror(q, 1.06)
	b.pulse(q, u - 2.04)
	b.pulse(Vector2(x + 359, 365), u - 5.02, true)
