extends "res://scripts/region.gd"

const steel = Color("50446b")
const rope = Color("ae6f47")
const live = Color("ff503a")


func style():
	bank = preload("res://art/worlds/hull.svg")
	theme = true
	shade = Color("ffda9f") if s.second else Color("939cdf")
	metal = steel
	accent = gold


func pennant(p: Vector2, z: float):
	at(p, 0, z)
	var a := 14 * sin(7 * t)
	poly([0, -40, -83, -26, -150, a - 63, -129, a - 21, -177, a + 12, -62, 28, 0, 34], red, 5)
	poly([-17, -36, -41, -30, -44, 27, -18, 31], white)
	reset()


func distant(p: Vector2, i: int, j: int):
	if j == 0:
		for n in 5:
			at(p + Vector2(n * 126 - 282, 93 * cos(i + n * 1.7)))
			disc(0, 0, 97, Color("ffcbdc50") * shade)
	else:
		at(p, 0, 0.82)
		for d in [-1, 1]:
			bar(0, -248, 285 * d, 373, steel, 9)
			bar(0, -186, 201 * d, 427, steel, 6)
		rect(-27, -280, 54, 1080, steel)
		rect(-16, -280, 12, 1080, rope)
		rect(-112, -212, 224, 43, steel)
		disc(0, -280, 39, gold)
		spark(0, -280, 39, white)
		pennant(p - Vector2(20, 99), 0.96)
	reset()


func plant(p: Vector2, i: int, k: float, x: float):
	at(p, 0, k)
	rect(-61, -53, 122, 67, steel, 5)
	rect(-48, -48, 93, 11, rope)
	for j in [-1, 1]:
		stud(j * 34, -19)
	if i % 3 == 0:
		bar(0, -53, 0, -206, white, 9, 5)
		pennant(p - Vector2(0, 151 * k), 0.79 * k)
	else:
		at(p - Vector2(0, 54) * k, t * 3, k)
		for j in 4:
			var a := Vector2.from_angle(j * PI / 2) * 58
			bar(0, 0, a.x, a.y, rope, 23, 5)
		disc(0, 0, 19, live, 6)
	reset()


func arch(p: Vector2, l: Vector2, i: int):
	var z := l.y / 250
	at(p, 0, z)
	for d in [-1, 1]:
		bar(292 * d, -184, 490 * d, 279, steel, 137, 7)
		bar(291 * d, -171, 490 * d, 259, red, 21)
		bar(0, -318, 543 * d, 206, ink, 14)
		bar(0, -318, 543 * d, 206, rope, 6)
	hoop(0, 0, 296, ink, 126)
	hoop(0, 0, 302, steel, 91)
	hoop(0, 0, 265, live, 21)
	hoop(0, 0, 244, white, 8)
	for j in 28:
		var a := Vector2.from_angle(j * PI / 14)
		bar(278 * a.x, 278 * a.y, 346 * a.x, 346 * a.y, ink, 6)
		if j % 2:
			disc(a.x * 312, a.y * 312, 23, gold, 5)
			spark(a.x * 312, a.y * 312, 19, white)
	at(p, -t * 2, z)
	for j in 6:
		var a := Vector2.from_angle(j * PI / 3)
		v.polygon([a * 26, a.rotated(-0.41) * 183, a * 224, a.rotated(0.1) * 48], Color("514061ce"))
		v.draw_line(a * 196, a.rotated(-0.33) * 165, gold, 9)
	disc(0, 0, 49, red, 7)
	stud(0, 0, 2.1)
	pennant(p - Vector2(0, 323 * z), 1.14 * z)
	reset()


func device(i: int):
	var l: Vector3 = r.deck(i)
	if l.z <= 0:
		return
	var p := Vector2(l.x, l.y) - origin
	at(p)
	if s.devices[i].kind == "spar":
		for x in [31, l.z - 31]:
			bar(x, -12, x - 172, -895, ink, 9)
			disc(x, 3, 19, gold, 5)
	rect(0, 0, l.z, 54, rope, 6)
	rect(0, 0, l.z, 9, gold)
	for j in range(22, int(l.z - 18), 72):
		rect(j, -3, 23, 61, white, 3)
		stud(j + 11, 35)
	reset()


func bolt(p: Vector2, z: float):
	at(p, 0, z)
	poly([-83, 0, 18, -255, 6, -143, 89, -169, 17, 2, 24, -96], gold, 7)
	bar(4, -173, -31, -89, white, 14)
	spark(0, 0, 31, white)
	reset()


func rail(p: Vector2, age: float, delay: float):
	var f := clampf(age / delay, 0, 1)
	var on := age >= delay and age <= delay + 0.47
	at(p)
	rect(-136, -5, 272, 23, ink, 4)
	for j in 8:
		rect(j * 33 - 128, -6, 18, 17, live if on else gold)
	for d in [-1, 1]:
		bar(115 * d, -3, 115 * d, -53, steel, 15, 4)
		for j in 3:
			rect(115 * d - 26, -14 - 22 * f - j * 14, 52, 9, white, 3)
		if age > 0 and age < delay:
			spark(115 * d, -36 - 184 * (1 - f), 18, gold)
	if on:
		rect(-135, -54, 270, 48, Color("fa472ac9"))
		for i in [-1, 0, 1]:
			bolt(p + Vector2(81 * i, -3), 0.55)
	elif age > 0 and age < delay:
		bolt(p - Vector2(0, 51), 0.41)
	reset()


func extra():
	for i in s.rods.size():
		var p: Vector2 = s.rods[i] - origin
		if p.x > -170 and p.x < v.size.x + 170:
			rail(p, s.phase(r, i), s.delay(i))


func foe(p: Vector2, i: int):
	if r.course.bots[i].z == 0:
		var f := fposmod(t + i, 2.8)
		at(p)
		for j in [-1, 1]:
			disc(j * 32, 16, 19, steel, 5)
			stud(j * 32, 16)
			if f > 2.24:
				bar(j * 30, 5, j * 166, 20, gold, 11, 4)
		disc(0, -7, 38, red, 6)
		eye(0, 0, 1.32, mint)
		for a in 3:
			disc(a * 24 - 24, -40, 10, white if a * 0.74 > f else gold, 4)
	else:
		at(p)
		bar(0, -1200, 0, -41, ink, 5)
		hoop(0, 31, 25, ink, 17, -0.17, 4.7)
		hoop(0, 31, 25, gold, 9, -0.17, 4.7)
		var h := 51 + 21 * sin(t * 14)
		poly([-72, -21, -2, -46, 67, -h, 44, -17, 63, 2, -12, 8], white, 6)
		poly([0, -26, 65, -h, 23, -9], steel, 3)
		eye(-27, -19, 0.91, live)
	reset()


func boss():
	var x: float = s.target(r) - origin.x
	var f := clampf((t - r.local.get("aim", t)) / 1.29, 0, 1)
	var y := 720 - origin.y
	var d := 1 if r.boss_hp % 2 else -1
	var p := Vector2(x + d * (288 + 89 * cos(2 * t)) * (1 - f), y - 424 + 34 * sin(t * 4))
	at(Vector2(x, y))
	rect(-61, -22, 122, 29, live, 6)
	bar(0, -6, 0, -207, steel, 16, 7)
	for j in 4:
		rect(-39, -57 - 31 * j, 78, 18, white, 4)
	disc(0, -190, 31, gold, 6)
	spark(0, -190, 23, white)
	reset()
	for i in [-1, 1]:
		at(p, -0.22 * sin(t * 5) * i, 1, i)
		poly([17, 35, 119, -97, 287, -82, 489, -152, 367, -22, 403, -12, 244, 36, 292, 60, 107, 87], steel, 7)
		poly([46, 31, 141, -74, 281, -64, 408, -115, 279, -13, 167, -6], live, 4)
		for j in 5:
			bar(102 + 55 * j, -37, 82 + 48 * j, 40 - 8 * j, rope, 8, 3)
	at(p)
	disc(0, 0, 123, steel, 8)
	disc(0, -25, 92, white, 7)
	for j in [-1, 1]:
		eye(43 * j, -30, 1.83, red)
		bar(14 * j, -47, 84 * j, -69, ink, 16)
	poly([-50, 5, 53, 5, 21, 148, -37, 79], gold, 8)
	poly([-44, 15, -4, 10, 11, 117, -29, 66], Color("fa6921"))
	if f > 0:
		reset()
		v.draw_dashed_line(p + Vector2(0, 136), Vector2(x, y - 206), live, 10, 16)
		v.draw_arc(Vector2(x, y - 198), 44, 0, TAU * f, 38, live, 8, true)
	if t - r.local.get("bolt", -5) < 0.42:
		bolt(Vector2(r.local.point - origin.x, y - 12), 1.6)
	reset()


func scene(b, u: float, end: bool):
	var x: float = b.mid
	if end:
		var f := smoothstep(2, 4, u)
		var a := smoothstep(0, 1.39, u)
		b.gale(Vector2(x - 301 + 239 * a, 458 - 186 * f), 1.38, -0.21)
		b.dot_ray(Vector2(x + 325 - 253 * a, 458 - 178 * f), 1.23)
		b.pip(Vector2(x + 14, 776 - 318 * f), 1.05, -0.27, 0.4)
		b.pulse(Vector2(x + 104, 447 - 176 * f), u - 1.36, true)
		b.wash(Color("10162e", 0.6 * smoothstep(3.25, 4, u)))
		return
	var fall := smoothstep(0.71, 1.72, u)
	var q := Vector2(x - 294, 567 + 179 * fall)
	at(q, 0.15 * fall * sin(t * 3))
	bar(-91, -40, 113, -364, steel, 17, 4)
	bar(113, -364, 117, -1234 + 861 * fall, ink, 13)
	rect(-189, -13, 366, 71, rope, 7)
	reset()
	if u > 0.68 and u < 1.21:
		bolt(q - Vector2(0, 419), 1.0)
	b.airship(Vector2(x + 263, 278), 0.81, 1)
	b.dot_ray(Vector2(x + 280, 391), 1.08)
	var lift := smoothstep(5.26, 7.6, u)
	b.gale(Vector2(x + 63 + 125 * lift, 503 - 82 * lift), 1.2, sin(t * 5) * 0.38)
	b.pip(q + Vector2(363 * lift, -124 - 158 * sin(PI * lift)), 1.28, -0.33, lift)
	if u > 4.67:
		b.mirror(q + Vector2(133, -202), 0.93)
		b.pulse(q + Vector2(133, -202), u - 4.68, true)
