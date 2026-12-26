extends "res://scripts/region.gd"

const jade = Color("00ac87")
const coal = Color("41314c")
const hot = Color("ff7121")


func style():
	bank = preload("res://art/worlds/rail.svg")
	theme = true
	metal = Color("13495b")
	accent = mint
	shade = Color("ff9b91") if s.second else Color.WHITE
	dust = gold


func distant(p: Vector2, i: int, j: int):
	at(p, 0, 1.25 if j else 0.6)
	if j:
		for a in 4:
			var dx := 240 * a - 480
			var col := Color("66304ce2")
			rect(dx, 51, 32, 922, col)
			rect(dx, 51, 240, 32, col)
			for n in 3:
				bar(dx, 50 + n * 240, dx + 240, 290 + n * 240, col, 21)
				bar(dx + 240, 50 + n * 240, dx, 290 + n * 240, col, 21)
	else:
		poly([-96, 900, -54, -215, 57, -215, 120, 900], Color("813450"))
		for n in 4:
			rect(-66, -260 + n * 86, 130, 38, Color("a85353"))
		for n in 13:
			var a := fposmod(n * 76 + t * 145, 900)
			disc(a * 0.45 + 22 * sin(a * 0.024), -309 - a, a * 0.13 + 47, Color("ffa17d93"))
	reset()


func plant(p: Vector2, i: int, k: float, x: float):
	at(p, 0, k)
	for n in 3:
		var u := n * 44 - 72
		var y := -91 + 65 * sin(i * 8 + n * 2)
		poly([u - 17, 12, u + 2, y, u + 29, y - 11, u + 45, y * 0.75, u + 36, 12], coal, 4)
		poly([u + 2, y, u + 27, y - 9, u + 9, y * 0.63, u - 16, 9], hot)
		bar(u + 3, y, u + 27, y - 9, gold, 4)
	if i % 3 == 1:
		rect(56, -168, 23, 188, metal, 5)
		rect(35, -206, 65, 96, coal, 5)
		disc(68, -178, 18, mint, 4)
		disc(68, -135, 11, red, 4)
		spark(68, -178, 22, mint)
	reset()


func drift():
	for j in 23:
		var a := fposmod(j * 149 + t * 133, 881)
		var u := fposmod(j * 303 + a * 0.44 - origin.x * 0.74, v.size.x)
		v.glint(Vector2(u, 894 - a), 5 + 4 * cos(t * 7 + j), gold, 0.38, 2.25)


func arch(p: Vector2, l: Vector2, i: int):
	var z := l.y / 250
	at(p, 0, z)
	for a in [-1, 1]:
		bar(a * 208, -201, a * 428, 291, metal, 99, 10)
		bar(a * 208, -201, a * 428, 291, jade, 30, 7)
		for j in 4:
			stud(a * (259 + j * 48), -104 + j * 108, 1.9)
	cog(0, 0, 216, t * 1.41, coal)
	disc(0, 0, 137, metal, 9)
	hoop(0, 0, 119, hot, 9)
	cog(0, 0, 66, -t * 4, jade)
	hoop(0, 0, 296, ink, 115)
	hoop(0, 0, 291, mint, 88)
	hoop(0, 0, 299, metal, 77)
	for n in 24:
		var a := Vector2.from_angle(n * TAU / 24) * 305
		disc(a.x, a.y, 15, red, 6)
		spark(a.x, a.y, 13, gold)
	var pin := Vector2.from_angle(t * 1.41) * 87
	bar(pin.x, pin.y, pin.x + 437, 87, white, 31, 9)
	stud(pin.x, pin.y, 2.56)
	rect(360, 47, 215, 93, jade, 9)
	rect(360, 49, 214, 18, mint)
	for j in [-1, 1]:
		plant(p + Vector2(400 * j, 254) * z, i + 4, 1.65 * z, l.x)
	reset()


func truck(p: Vector2, w: float, z: float):
	at(p)
	rect(9, 10, w - 18, 64, coal, 6)
	rect(26, 9, w - 52, 48, jade, 3)
	for j in range(48, int(w) - 63, 107):
		bar(j, 49, j + 71, 17, metal, 8)
	for a in [91, w - 91]:
		for j in [-1, 1]:
			disc(a + j * 35, 73, 30, coal, 6)
			hoop(a + j * 35, 73, 19, red, 5)
			stud(a + j * 35, 73)
		bar(a - 35, 73 + 8 * sin(z), a + 35, 73 + 8 * sin(z), gold, 7, 3)
	beam(p, w, mint, false)


func device(i: int):
	var l: Vector3 = r.deck(i)
	if l.z <= 0:
		return
	var p := Vector2(l.x, l.y) - origin
	var rail: float = r.course.ledges[i].x - origin.x - 109
	at(Vector2(rail, p.y + 107))
	rect(0, 0, l.z + 218, 8, metal, 3)
	for j in range(8, int(l.z + 213), 56):
		rect(j, 2, 19, 14, coal)
	truck(p, l.z, t * 7 + i)


func water(p: Vector2, w: float) -> bool:
	if r.powers.has(s.Power.TIDE):
		return false
	at(p)
	rect(0, 94, w, 950, red)
	rect(0, 79, w, 93, hot)
	for j in range(32, int(w), 63):
		var h := 87 + 13 * sin(t * 6 + j)
		disc(j, h, 33, hot)
		hoop(j, h, 35, gold, 10, -PI, 0)
		if j % 2:
			spark(j, h - 29, 18, gold)
	reset()
	return true


func foe(p: Vector2, i: int):
	var f: float = s.phase(t, i)
	at(p)
	if r.course.bots[i].z == 0:
		var h: float = r.course.floor_y(p.x + origin.x) - origin.y - p.y
		for j in [-1, 0, 1]:
			bar(j * 15, 0, j * 48, h - 6, gold, 9, 5)
		rect(-38, -24, 76, 48, red, 6)
		poly([-46, -16, -34, -40, 34, -40, 46, -16], metal, 5)
		eye(-9, 0, 1.12)
		for j in [-1, 1]:
			stud(j * 32, -17)
		if f < 0.7:
			spark(0, -40, 16, hot)
	else:
		for j in [-1, 1]:
			var h := 51 + 17 * sin(t * 20)
			poly([0, 0, 63 * j, -h, 53 * j, -9, 15 * j, 21], coal, 6)
			bar(18 * j, -9, 51 * j, -h * 0.66, hot, 6)
			bar(11 * j, 0, j * (22 + 19 * smoothstep(0.79, 1.23, f)), 26, gold, 12, 5)
		disc(0, -10, 26, metal, 5)
		eye(0, -10, 1, red)
		var q: Vector2 = s.pellet(r.course, i, t) - origin
		if f > 0.55 and f < 1.88:
			at(Vector2(q.x, r.course.floor_y(q.x + origin.x) - origin.y))
			bar(-31, -6, 31, -6, red, 12, 4)
			if f > 1.08:
				at(q)
				disc(0, 0, 21, hot, 4)
				spark(0, 0, 21, gold)
	reset()


func boss():
	var p: Vector2 = s.pin(r) - origin
	var open: bool = s.steam_open(r)
	at(p)
	for n in 3:
		var dx := n * 116 + 126
		disc(dx, 181, 64, coal, 6)
		cog(dx, 181, 43, -t * 4, red)
	bar(126 + 24 * cos(t * 4), 181 - 24 * sin(t * 4), 358 + 24 * cos(t * 4), 181 - 24 * sin(t * 4), gold, 16, 6)
	rect(91, 78, 419, 53, red, 7)
	rect(228, -171, 291, 238, jade, 9)
	rect(209, -200, 323, 44, metal, 8)
	rect(267, -141, 196, 92, ink, 7)
	eye(319, -92, 1.8, red)
	eye(401, -92, 1.6, red)
	bar(278, -135, 354, -113, gold, 12)
	rect(79, -57, 356, 118, metal, 9)
	rect(118, -159, 74, 98, jade, 6)
	rect(102, -186, 106, 32, hot, 6)
	for a in range(112, 443, 53):
		bar(a, -57, a, 62, gold, 12, 4)
	disc(94, 0, 83, jade, 9)
	disc(94, 0, 61, ink)
	hoop(94, 0, 51, gold, 8)
	spark(94, 0, 34, gold)
	bar(86, 21, 0, 21, metal, 43, 5)
	disc(0, 6, 44, mint if open else coal, 7)
	if open:
		for j in 12:
			var a := fposmod(t * 410 + j * 48, 465)
			disc(155 + a * 0.39, -181 - a, 17 + 0.18 * a, Color("fff7ef85"))
		spark(0, -3, 48, white)
		arrow(p - Vector2(0, 114), PI / 2, mint)
	else:
		stud(0, 5, 1.95)
	reset()


func scene(b, u: float, end: bool):
	var x: float = b.mid
	if end:
		b.runway(Vector2(x + 516, 744), 1.22)
		b.airship(Vector2(x + 451, 490 - u * 90), 0.67, 0.0)
		for j in 9:
			b.lantern(Vector2(x - 558 + j * 162, 775 - fposmod(u * 181 + 57 * j, 831)), 0.81)
		b.pip(Vector2(x - 201, 641), 1.34, -0.33, 0.0)
	elif u < 1.3:
		b.wash(metal)
		b.kite(Vector2(x, 463), 4.8 - 2 * u)
	elif u < 5.1:
		b.wash(Color("121436db"))
		var f := smoothstep(1.4, 3.49, u)
		var a := Vector2(x + 144, 359 - 625 * smoothstep(4, 5.2, u))
		b.airship(a, 1.12, 1 - smoothstep(3.48, 4.07, u))
		if u < 3.57:
			b.dot_ray(Vector2(x - 323 + 445 * f, 771 - f * 282), 1.19 - f * 0.53)
		b.gale(Vector2(x - 349 + 289 * f, 746 - 177 * f + 180 * smoothstep(4, 5.1, u)), 1.4, -0.37)
		for j in 75:
			var dx := fposmod(j * 719 - 540 * u, b.width)
			var y := fposmod(j * 167 + 1300 * u, 977)
			bar(dx, y, dx - 23, y + 43, Color("c7ecfc75"), 3)
	else:
		b.runway(Vector2(x + 531, 682), 1.25)
		b.airship(Vector2(x + 236, 268), 0.43, 0)
		b.pip(Vector2(x - 192, 579), 1.3, 0.14, 0.0)
		b.gale(Vector2(x + 220 - 176 * smoothstep(5.44, 7.34, u), 571), 1.2, 0.18)
