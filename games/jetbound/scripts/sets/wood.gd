extends "res://scripts/region.gd"

const bark = Color("5e3041")
const leaf = Color("0c9872")
const petal = Color("3d80fa")


func style():
	grass = true
	theme = true
	metal = bark
	accent = Color("bafa42")
	shade = Color("5984c6") if s.second else Color("c6f7fa")


func bloom(p: Vector2, k: float, a: float):
	at(p, a, k)
	disc(0, 22, 31, petal, 6)
	poly([-31, 17, -20, -10, 20, -10, 31, 17, 58, 67, 17, 56, 0, 70, -17, 56, -58, 67], petal, 5)
	poly([-20, 8, 17, 6, 1, 28, -33, 56], Color("53e6ff"))
	poly([-43, 14, -15, -23, 12, -27, 41, 8, 9, 1, 0, 19, -16, 6], leaf, 4)
	disc(0, 68, 14, mint)
	spark(0, 69, 32, mint)
	reset()


func distant(p: Vector2, i: int, j: int):
	if j == 0:
		for n in 3:
			var q := p + Vector2(n * 94, 107 * sin(2 * i + n) - 243)
			v.draw_line(q, q - Vector2(16, 961), leaf, 8)
			bloom(q, 1.68 - 0.3 * n, 0.18 * sin(t * 1.36 + i + n))
	else:
		at(p)
		bar(-83, 728, 37, -1361, Color("135965ab"), 216)
		bar(-30, 532, 146, -616, Color("135965b2"), 72)
		bar(-85, 91, 258, -187, Color("135965ab"), 69)
		v.sprite(preload("res://art/worlds/cottage.svg"), Vector2(-9, 0), Vector2(307, 307), shade)
		spark(-6, 45, 29, gold)
	reset()


func drift():
	if s.second:
		dust = mint
		super.drift()
	else:
		for j in 67:
			var p := Vector2(fposmod(j * 234 - origin.x * 0.69 - t * 71, v.size.x), fposmod(t * 824 + j * 133, 990))
			v.draw_line(p, p + Vector2(-2, 33), Color("e9fffe65"), 2, true)


func plant(p: Vector2, i: int, k: float, x: float):
	v.garden(p, k * 0.84, i, 0)
	var a := -114 + 81 * sin(4 * i)
	at(p, 0, k)
	bar(0, 0, 26, a, leaf, 15, 5)
	bar(26, a, 72, a + 13, leaf, 14, 5)
	bloom(p + Vector2(70, a + 11) * k, k, 0.28 * sin(t * 2.5 + i))


func arch(p: Vector2, l: Vector2, i: int):
	var z := l.y / 250
	at(p, 0, z)
	for j in [-1, 1]:
		for a in 4:
			bar(j * 214, -188, j * (278 + a * 87), 262, bark, 100 - 13 * a)
			bar(j * 214, -188, j * (278 + a * 87), 262, Color("954f42"), 20)
	hoop(0, 0, 316, bark, 145)
	hoop(0, 0, 331, leaf, 89, PI, TAU)
	hoop(0, 0, 336, accent, 18, PI, TAU)
	for n in 9:
		var a := Vector2.from_angle(n * 0.71) * 317 * z
		v.ivy(p + a, z, 7 + n)
	at(p, 0, z)
	v.draw_mesh(v.turf, bank, Transform2D.IDENTITY, shade)
	for j in [-1, 1]:
		bloom(p + Vector2(229 * j, -276) * z, z * 1.36, j * 0.42)
		plant(p + Vector2(j * 425, 257) * z, i, 1.56 * z, l.x)
	reset()


func cap(p: Vector2, w: float, h: float):
	at(p)
	rect(-36, 21, 72, h, bark, 6)
	rect(-25, 21, 42, h, Color("d7aba1"))
	var a := w / 2
	poly([-a, 35, -a + 43, 2, a - 43, 2, a, 35, 54, 87, -54, 87], leaf, 6)
	for j in 12:
		var dx: float = w * (j / 12.0 - 0.46)
		bar(dx, 29, dx * 0.41, 64, mint, 7)
	rect(-a, 0, w, 28, petal, 6)
	rect(-a, 0, w, 8, white)
	for j in 9:
		disc(-a + 34 + j * (w - 68) / 8, 14, 8, mint)
	spark(0, 4, 21, mint)
	reset()
	arrow(p - Vector2(0, 45), -PI * 0.5, mint)


func device(i: int):
	var l: Vector3 = r.deck(i)
	if l.z == 0:
		return
	var p := Vector2(l.x + l.z * 0.5, l.y) - origin
	cap(p, l.z, r.course.floor_y(l.x) - l.y - 19)
	var f: float = t - r.local.get(i, -1)
	if f < 0.54:
		at(p)
		for j in 13:
			disc((j - 6) * f * 102, 821 * f * f - 395 * f, 6, mint)
		reset()


func foe(p: Vector2, i: int):
	var a: Vector3 = r.course.bots[i]
	if a.z == 0:
		at(p, t * 6.4 if p.y > r.course.floor_y(a.x) - origin.y - 66 else sin(t * 14) * 0.12)
		disc(0, 0, 41, bark, 6)
		hoop(0, 0, 32, gold, 9)
		poly([-41, -13, -39, -35, 2, -58, 36, -42, 44, -8], leaf, 4)
		bar(-9, -42, 16, -68, accent, 8, 4)
		eye(-6, 4, 1.11)
	else:
		at(p)
		bar(0, -1111, 0, 0, white, 3)
		for d in [-1, 1]:
			for n in 3:
				var h := sin(t * 14 + n) * 9
				bar(d * 22, -8, d * (41 + n * 12), -37 + h + n * 18, ink, 13)
				bar(d * (41 + n * 12), -37 + h + n * 18, d * (46 + n * 15), 6 + h + n * 16, petal, 7, 4)
		disc(0, 0, 36, leaf, 5)
		disc(0, -7, 26, ink)
		for j in [-1, 1]:
			eye(j * 14, -7, 0.75, red)
		poly([-21, 14, 5, 15, -3, 36], white, 4)
	reset()


func boss():
	var p := Vector2(s.center(r), 450) - origin
	at(p)
	for d in [-1, 1]:
		var a := Vector2(d * (314 + 49 * cos(t * 5)), 109 * sin(t * 5))
		bar(0, 0, a.x, a.y, leaf, 62, 6)
		for n in 2:
			var y := a.y + 246 * n - 123
			poly(
				[a.x - d * 95, y + 84, a.x + d * 190, y - 186, a.x + d * 132, y + 64, a.x, y + 204],
				Color("382167"),
				7
			)
			bar(a.x, y, a.x + d * 168, y - 169, mint, 14, 6)
			disc(a.x, y, 158 - n * 36, Color("4c356f"), 9)
			hoop(a.x, y, 139 - n * 36, mint, 14)
			hoop(a.x, y, 104 - n * 36, petal, 31)
			disc(a.x, y, 59 - n * 18, ink)
			hoop(a.x, y, 45 - n * 18, gold, 7)
			spark(a.x, y, 34, mint)
		bar(d * 45, -69, d * 111, -195, gold, 11, 5)
		disc(d * 111, -195, 25, mint, 6)
	disc(0, -24, 99, leaf, 7)
	for d in [-1, 1]:
		eye(42 * d, -36, 2.01, gold)
	disc(0, 21, 23, petal, 6)
	if r.boss_flash > 0:
		spark(0, -54, 73, white)
	var q: Vector2 = s.bell(r) - origin
	at(q)
	bar(0, -810, 0, 0, white, 7, 4)
	bloom(q - Vector2(0, 85), 1.37, 0.14 * sin(t * 8))
	arrow(q + Vector2(73, -9), PI, mint)


func scene(b, u: float, end: bool):
	var x: float = b.mid
	b.runway(Vector2(x + 512, 735), 1.21)
	if end:
		b.pip(Vector2(x - 241, 622), 1.37, -0.22, 0.0)
		b.gale(Vector2(x + 161 + 485 * sin(PI * u / 4), 501 - 252 * sin(u * PI / 4)), 1.34, -0.4 * sin(t * 3.14))
		return
	var f := smoothstep(0, 1.84, u) - smoothstep(2.37, 4.94, u)
	b.airship(Vector2(x + 189 + 137 * u, 172 - 19 * u), 0.43, 0)
	if u >= 4.7:
		cap(Vector2(x + 298, 300), 506, 390)
	b.gale(Vector2(x - 61, 443 + 181 * smoothstep(0.42, 2, u)), 1.28, 0.26 * sin(t * 6))
	b.pip(Vector2(x - 305 + 744 * f, 611 + 32 * smoothstep(4.72, 6, u)), 1.28, 0.32, 0.78 * f, 0.55 * (1 - f))
	var seed := Vector2(x + 153, 276 - 345 * absf(sin(maxf(0, u - 6.36) * 2)))
	b.gem(seed, 49)
	if u > 4.72:
		at(Vector2(x + 153, 280 * clampf((u - 5) / 1.4, 0, 1)))
		disc(0, 0, 13, mint, 4)
		reset()
