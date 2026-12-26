extends "res://scripts/region.gd"

const lilac = Color("7460c1")
const navy = Color("243066")
const snow = Color("eaffff")
const cyan = Color("32dffb")


func style():
	theme = true
	bank = preload("res://art/worlds/ice.svg")
	shade = Color("9192ec") if s.second else Color.WHITE
	metal = navy
	accent = cyan


func lens(p: Vector2, z: float, turn: float):
	at(p, turn, z)
	rect(-103, -29, 217, 58, gold, 6)
	rect(-91, -19, 208, 11, white)
	rect(64, -41, 203, 82, orange(), 6)
	rect(70, -35, 203, 29, gold)
	rect(227, -55, 47, 110, navy, 6)
	rect(259, -57, 22, 114, mint, 5)
	spark(272, -24, 22, white)
	reset()


func orange() -> Color:
	return Color("ae572b")


func distant(p: Vector2, i: int, j: int):
	if j:
		at(p)
		disc(0, 0, 179, lilac * shade)
		disc(-10, -15, 162, snow * shade)
		hoop(0, 0, 150, gold, 7, PI, TAU)
		rect(-45, -177, 90, 184, navy)
		rect(-195, 0, 390, 741, Color("95a4e6") * shade)
		rect(-218, 0, 436, 53, snow * shade)
		rect(-218, 26, 436, 10, gold)
		for n in 5:
			disc(-152 + n * 76, 112, 24, lilac)
			rect(-176 + n * 76, 112, 48, 86, navy)
		lens(p + Vector2(0, -73), 0.95, -0.41 + 0.25 * sin(t * 0.41 + i))
	else:
		at(p)
		poly([-253, 651, 0, -191, 152, 651], Color("8882da87"))
		poly([-56, 23, 0, -191, 82, 271, 0, 151], Color("e6fffbb4"))
	reset()


func drift():
	for j in 42:
		var a := Vector2(fposmod(j * 352 - origin.x * 0.83 - 102 * t, v.size.x), fposmod(j * 281 + t * 121, 960))
		v.dot(a, 3 + 2 * sin(t * 3 + j), snow)
		if j % 3 == 0:
			v.glint(a, 10, white, 0.1)


func plant(p: Vector2, i: int, k: float, x: float):
	at(p, 0, k)
	for j in 4:
		var a := j * 53 - 86
		var h := -102 + 61 * cos(2 * j + i)
		poly([a - 28, 6, a - 31, h * 0.68, a, h, a + 24, h * 0.8, a + 28, 6], blue, 4)
		poly([a - 31, h * 0.68, a, h, a + 3, -5], mint)
		poly([a - 31, h * 0.68, a, h, a + 22, h * 0.79, a + 3, h * 0.54], snow)
		bar(a, h + 8, a + 4, -1, cyan, 6)
	reset()


func arch(p: Vector2, l: Vector2, i: int):
	var z := l.y / 250
	at(p, 0, z)
	for j in range(-6, 7):
		var h := -334 + 96 * sin(j * 748)
		var dx := j * 66
		rect(dx - 33, h, 66, 650, Color("557ad989"))
		bar(dx - 9, h, dx - 23, 300, Color("9af6ff66"), 23)
		poly([dx - 34, h, dx + 41, h + 8, dx, h + 125], snow)
	hoop(0, 0, 301, navy, 137)
	hoop(0, 0, 301, snow, 113)
	hoop(0, 0, 310, lilac, 74)
	for j in 24:
		var a := Vector2.from_angle(j * PI / 12)
		var b := a.rotated(PI / 12)
		v.polygon([a * 269, a * 357, b * 283], mint)
		v.polygon([b * 347, a * 357, b * 287], cyan)
		spark(a.x * 353, a.y * 353, 13, snow)
	hoop(0, 0, 259, navy, 12)
	for j in [-1, 1]:
		plant(p + Vector2(j * 362, 255) * z, i, 1.97 * z, l.x)
	reset()


func crystal(p: Vector2):
	at(p)
	poly([-45, 0, 0, -62, 45, 0, 0, 61], gold, 7)
	poly([-34, 0, 0, -44, 31, 0, 0, 43], lilac, 4)
	poly([-34, 0, 0, -44, 0, 0, 0, 43], mint)
	spark(0, -36, 24, white)
	reset()


func device(i: int):
	var a: Vector3 = r.course.ledges[i]
	var p := Vector2(a.x, a.y) - origin
	var q: Vector2 = s.devices[i].gem - origin
	if r.deck(i).z > 0:
		v.draw_line(q, p, ink, 14, true)
		v.draw_line(q, p, white, 8, true)
		beam(p, a.z, mint)
		at(p)
		for j in range(42, int(a.z) - 38, 79):
			poly([j, 32, j + 25, 30, j + 13, 63], cyan, 3)
		reset()
	else:
		v.draw_dashed_line(p, p + Vector2(a.z, 0), Color("15184fb3"), 8, 29)
		v.draw_dashed_line(p, p + Vector2(a.z, 0), white, 3, 29)
	crystal(q)


func foe(p: Vector2, i: int):
	var a: Vector3 = r.course.bots[i]
	if a.z == 0:
		at(p)
		for j in [-1, 1]:
			bar(j * 11, 0, 27 * j, -71, white, 17, 4)
			bar(j * 11, 0, 27 * j, -71, lilac, 8)
			disc(j * 28, 22, 15, navy, 5)
		disc(0, 0, 36, gold, 6)
		rect(-35, -11, 69, 24, ink, 4)
		eye(-11, 0, 0.86)
		reset()
		v.draw_line(
			Vector2(p.x - 51, r.course.floor_y(p.x + origin.x) - origin.y),
			Vector2(p.x + 50, r.course.floor_y(p.x + origin.x) - origin.y),
			ink,
			7
		)
	else:
		for j in [1, 0]:
			at(p + Vector2(155 * j, 86 * j))
			var col := Color("d7f9ff5a") if j else snow
			poly([-60, -5, -6, -12, 51, -57 + 29 * sin(t * 13), 23, 6, 66, 9, 0, 27], col, 0 if j else 5)
			if j == 0:
				poly([-20, -3, 39, -27, 13, 2], lilac)
				eye(-26, 2, 0.83, red)
	reset()


func beast(p: Vector2, side: int, solid: bool):
	at(p, 0, 1, side)
	if not solid:
		poly(
			[-121, 12, -95, -73, -53, -61, -29, -137, 14, -129, -14, -65, 98, -35, 65, 22, 83, 62, -18, 65],
			Color("badcff75"),
			3
		)
		hoop(-83, -80, 54, Color("88fafd85"), 16, -PI, 1)
		reset()
		return
	for j in [-1, 1]:
		bar(j * 58, 5, j * 71, 59, gold, 19, 6)
		rect(j * 71 - 26, 47, 54, 24, navy, 5)
		for n in 5:
			var u := fposmod(3 * t + n * 0.24, 1)
			disc(j * 71 + u * 69, 57 - 38 * sin(PI * u), 8 * (1 - u), white)
	disc(0, -15, 76, lilac, 7)
	hoop(0, -15, 57, gold, 9)
	poly([-118, -69, -5, -92, -34, 20, -135, 6], gold, 7)
	hoop(-21, -98, 62, ink, 31, -PI, 1.55)
	hoop(-21, -98, 62, gold, 18, -PI, 1.55)
	hoop(-21, -98, 44, blue, 12, 1.47, 4.8)
	eye(-85, -34, 1.65, red)
	stud(22, -5, 1.81)
	reset()


func boss():
	var q: Vector2 = s.prism(r) - origin
	var a: Vector2 = s.ram(r) - origin
	var mid: float = s.center(r) - origin.x
	var side: int = s.dir(r)
	at(Vector2(mid - 407 * side, a.y - 45))
	rect(-35, -136, 70, 246, lilac, 6)
	rect(-23, -128, 34, 228, mint)
	bar(-23, -22, 16, -86, snow, 9)
	reset()
	if r.local.has("beam"):
		v.draw_line(Vector2(mid - 425, a.y + 65), Vector2(mid + 425, a.y + 65), mint, 18)
		arrow(a - Vector2(side * 195, 32), PI if side > 0 else 0, red)
	else:
		crystal(q)
		arrow(q - Vector2(0, 124), PI / 2, mint)
	beast(Vector2(2 * mid - a.x, a.y), -side, false)
	beast(a, side, true)


func scene(b, u: float, end: bool):
	var x: float = b.mid
	if end:
		b.airship(Vector2(x + 409, 158), 0.52, 1 - smoothstep(0.7, 2.5, u))
		bar(x - 528, 836, x + 425, 269, ink, 16)
		bar(x - 528, 828, x + 425, 261, gold, 6)
		lens(Vector2(x - 267, 588), 2.06, -0.36 - 0.77 * smoothstep(0, 3, u))
		b.pulse(Vector2(x + 415, 194), u - 0.12, true)
	elif u < 5:
		var q := Vector2(x, 485)
		b.wash(navy)
		b.airship(q, 1.0, 1)
		var f := smoothstep(1.44, 2.63, u)
		at(q + Vector2(0, 112))
		disc(0, 0, 36 + 168 * f, gold, 11)
		disc(0, 0, 23 + 163 * f, navy)
		reset()
		b.dot_ray(q + Vector2(0, 112), 2.22 * f + 0.01)
		b.pulse(q + Vector2(57, 88), u - 2.73, true)
		at(q)
		hoop(0, 0, 542, ink, 327)
		hoop(0, 0, 389, gold, 21)
		reset()
	else:
		b.runway(Vector2(x + 527, 722), 1.33)
		b.pip(Vector2(x - 311, 616), 1.36, -0.3, 0.0)
		b.gale(Vector2(x - 12, 510), 1.44, 0.02)
		lens(Vector2(x + 271, 426), 1.48, -0.49)
		b.dot_ray(Vector2(x + 61, 418 - 89 * smoothstep(5, 8, u)), 0.78)
