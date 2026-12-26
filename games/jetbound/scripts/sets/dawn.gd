extends "res://scripts/region.gd"

const amber = Color("d36529")
const enamel = Color("17667e")
const rose = Color("b32b43")


func style():
	bank = preload("res://art/worlds/enamel.svg")
	theme = true
	metal = enamel
	shade = Color("9c9adc")
	dust = gold


func background():
	if s.second:
		shade = Color("c49fc1").lerp(Color.WHITE, smoothstep(0.12, 0.85, r.pos.x / r.course.finish))
	super.background()
	v.sunlight = shade


func distant(p: Vector2, i: int, j: int):
	if j:
		at(p)
		for n in [-1, 1]:
			bar(n * 115, 590, n * 72, -730, Color("976557b9"), 34)
			bar(n * 112, 590, n * 69, -730, Color("ffcf7ecf"), 13)
		cog(0, 0, 162, t * 0.34, amber * shade)
		disc(0, 0, 78, enamel * shade, 4)
		hoop(0, 0, 63, white, 9)
		cog(151, 170, 78, -t * 0.68, gold * shade)
	else:
		at(p, 0.39 * sin(t * 0.37))
		hoop(0, 0, 298, Color("e78845cc"), 26)
		hoop(0, 0, 279, Color("ffe4a8cc"), 15)
		for n in 12:
			var a := Vector2.from_angle(n * TAU / 12 + t * 0.15) * 290
			disc(a.x, a.y, 12, white)
	reset()


func plant(p: Vector2, i: int, k: float, x: float):
	for a in s.forks:
		if x > a.x - 275 and x < a.x + 2454:
			return
	at(p, 0, k)
	rect(-59, -70, 118, 78, white, 5)
	rect(-69, -81, 138, 32, amber, 5)
	cog(0, -74, 48, t * (1 + i % 3), gold)
	if i % 3 == 0:
		for j in [-1, 1]:
			poly([0, -71, j * 103, -178, j * 83, -75], white, 6)
			bar(0, -71, j * 87, -158, gold, 7)
		spark(0, -77, 35, white)
	reset()


func arch(p: Vector2, l: Vector2, i: int):
	var z := l.y / 250
	at(p, 0, z)
	for j in [-1, 1]:
		poly([j * 134, 281, j * 288, -231, j * 476, 252], white, 9)
		bar(j * 288, -194, j * 419, 264, amber, 32)
		cog(383 * j, 161, 106, t * (-1.1 if j < 0 else 1.1), gold)
	hoop(0, 0, 310, ink, 136)
	hoop(0, 0, 309, gold, 112)
	hoop(0, 0, 303, enamel, 76)
	for n in 36:
		var a := Vector2.from_angle(n * TAU / 36)
		bar(a.x * 273, a.y * 273, a.x * 343, a.y * 343, white if n % 3 else gold, 15)
		if n % 3 == 0:
			disc(a.x * 314, a.y * 314, 21, amber, 6)
			spark(a.x * 314, a.y * 314, 9 + 16 * maxf(0, cos(n * 0.1745 - t * 2.15)), gold)
	at(p, t * 0.29, z)
	for n in 2:
		v.draw_set_transform(p, t * 0.91 + n * 1.57, Vector2(1, 0.38) * z)
		hoop(0, 0, 245, ink, 18)
		hoop(0, 0, 245, gold, 11)
	at(p, 0, z)
	disc(0, 0, 67, amber, 7)
	disc(-4, -6, 55, gold)
	spark(-17, -16, 54, white)
	reset()


func pad(p: Vector2, on: bool):
	at(p)
	rect(-93, -14, 186, 28, ink, 4)
	for n in 5:
		var a := n * 36 - 87
		poly([a, -9, a + 22, -9, a + 15, 9, a - 6, 9], mint if on else gold)
	bar(-103, 0, -103, -114, white, 8, 4)
	rect(-175, -162, 143, 53, ink, 5)
	v.label("ROLL", -102, -124, 32, mint if on else gold, v.F, true)
	reset()


func device(i: int):
	var d: Dictionary = s.devices[i]
	var l: Vector3 = r.course.ledges[i]
	var p := Vector2(l.x, l.y) - origin
	var f: float = s.amount(r, i, t)
	match d.kind:
		"catch":
			if r.boss_hp == 1 and r.arena:
				beam(p, l.z, gold)
		"ring":
			var q := Vector2(d.trigger, d.contact) - origin
			if f < 1:
				v.draw_dashed_line(p, p + Vector2(l.z, 0), ink, 9, 34)
				v.draw_dashed_line(p, p + Vector2(l.z, 0), gold, 6, 34)
			at(p)
			cog(112, 109, 75, f * 1.57, amber)
			cog(237, 107, 49, -f * 2.31, gold)
			reset()
			beam(p + Vector2(0, 126 * (1 - f)), l.z * (0.5 + 0.5 * f), gold if f == 1 else Color("a0929d"))
			if f < 1:
				at(p + Vector2(0, 140 * (1 - f)))
				bar(211, -23, 269, 29, red, 10, 4)
				bar(211, 29, 269, -23, red, 10, 4)
				reset()
			pad(q, f > 0)
		"fan":
			if f > 0:
				at(p)
				for a in 12:
					var w := l.z * f / 12
					poly([a * w, 0, (a + 1) * w, 0, l.z * f * 0.5, 135], red if a % 2 else gold, 2)
				reset()
				beam(p, l.z * f, gold)
			else:
				at(p - Vector2(208, 95))
				bar(0, -135, 0, 51, gold, 9, 5)
				disc(0, 0, 42, mint, 6)
				spark(0, 0, 37, white)
				reset()
		"lift":
			p.y = r.deck(i).y - origin.y
			at(p)
			for a in [77, l.z - 77]:
				rect(a - 29, 0, 58, r.course.floor_y(l.x) - p.y - origin.y, Color("77edff7a"), 4)
				for j in 3:
					disc(a, 54 + 29 * j, 10, mint if f > j * 0.32 else blue, 3)
			beam(p, l.z, mint)
			arrow(p + Vector2(68, -42), -PI / 2, mint)


func foe(p: Vector2, i: int):
	if r.course.bots[i].z == 0:
		at(p, t * 3.6 + i)
		poly([-22, -11, 46, -11, 88, 0, 46, 11, -22, 11], red, 4)
		disc(0, 0, 38, enamel, 6)
		hoop(0, 0, 29, gold, 8)
		eye(0, 0, 1.13, red)
	else:
		at(p)
		for d in [-1, 1]:
			for j in 4:
				var q := Vector2.from_angle(j * 0.56 - 0.91 + 0.3 * sin(t * 7)) * 85
				bar(d * 22, 14, q.x * d, q.y, white if j % 2 else gold, 14, 5)
		disc(0, 0, 44, rose, 5)
		for d in [-1, 1]:
			eye(d * 21, -7, 1.14, gold)
		poly([-11, 12, 14, 12, 0, 34], gold, 4)
	reset()


func keeper(p: Vector2):
	var n: int = 3 - r.boss_hp
	for side in [-1, 1]:
		for j in 3:
			var angle := j * 0.46 - 0.43 - 0.34 * n + 0.12 * sin(t * 4 + j)
			at(p, angle * side, 1, side)
			poly([0, -64, 214, -91, 381, -147, 312, -23, 107, 42], enamel, 8)
			poly([18, -54, 203, -82, 347, -126, 281, -49, 174, 0], white, 4)
			bar(63, -34, 298, -80, gold, 11, 4)
			cog(132, -47, 26, t * (j + 1), amber)
			stud(286, -76, 1.51)
	at(p)
	disc(0, 8, 111, amber, 8)
	cog(0, 9, 92, t * 0.56, gold)
	disc(0, 10, 68, enamel, 7)
	hoop(0, 9, 54, mint, 7)
	spark(0, 5, 33, gold)
	bar(35, -51, -23, -157, white, 68, 8)
	disc(-27, -137, 65, white, 8)
	poly([-62, -144, -206, -105, -77, -96, -42, -119], gold, 7)
	poly([-16, -188, 135, -206, -4, -152], rose, 6)
	eye(-43, -149, 1.69, mint if n else red)
	reset()


func boss():
	var center := Vector2(s.center(r), 720) - origin
	var a := center - Vector2(225, 0)
	var q: Vector2 = s.pin(r) - origin
	var dest: Vector2 = s.socket(r) - origin
	keeper(center + Vector2(139, (-223 if r.boss_hp == 3 else -193) + 12 * sin(4 * t)))
	if r.boss_hp == 3:
		pad(a, false)
		arrow(a - Vector2(72, 237), PI / 2, gold)
	else:
		at(a)
		poly([-142, 0, -109, -38, 102, -38, 142, 0], enamel, 7)
		bar(-121, -27, 121, -27, mint, 13)
		spark(0, -37, 26, mint)
		arrow(a - Vector2(0, 91), -PI / 2, mint)
		v.sprite(v.RAY, a + Vector2(34, -153), Vector2(165, 110))
		if r.boss_hp == 2:
			at(q)
			rect(-204, -4, 408, 36, gold, 7)
			rect(-192, 0, 384, 13, white)
			for j in range(-2, 3):
				stud(80 * j, 24)
			spark(0, 0, 33, gold)
			arrow(q - Vector2(0, 90), PI / 2, gold)
		else:
			at(dest)
			disc(0, 0, 108, amber, 9)
			disc(0, 0, 91, enamel, 6)
			hoop(0, 0, 73, gold, 9)
			v.sprite(v.STAR, Vector2.ZERO, Vector2(103, 110))
			spark(0, -36, 34, white)
			reset()
			for j in 5:
				var f := float(j + 1) / 7
				var path := q.lerp(dest, f) - Vector2(0, 113 * sin(PI * f))
				v.glint(path, 10 + 6 * sin(6 * t + j), gold)
			v.sprite(v.RAY, q + Vector2(150, -57), Vector2(107, 72), gold)
			arrow(dest + Vector2(147, -14), PI, mint)
	reset()


func boat(p: Vector2, z: float):
	at(p, 0, z)
	poly([-82, -21, 76, -21, 44, 8, -58, 8], amber, 5)
	bar(0, -123, 0, -17, ink, 6)
	poly([0, -119, 74, -36, 0, -30], white, 4)
	poly([-7, -100, -59, -36, -7, -34], red, 4)
	bar(-112, 12, 89, 12, white, 6)
	reset()


func harbor(b, u: float, end: bool):
	var x: float = b.mid
	b.sea(44 * u, 462)
	b.island(Vector2(x - 597 + 24 * sin(u), 468), 0.66, true)
	b.island(Vector2(x + 649, 348 + 11 * sin(u)), 0.51, false)
	var f := smoothstep(0.31, 1.3, u) if end else 0.0
	b.wash(Color(0.13, 0.06, 0.34, 0.55 * (1 - f)))
	var eye_pos := Vector2(x + 170, 481)
	b.beacon(eye_pos, f)
	for j in 4:
		var pos := Vector2(x - 511 + 142 * j + 265 * f, 719 + j * 39 + 7 * sin(u * 4 + j))
		boat(pos, 0.75 + 0.1 * j)
	if end:
		b.gem(eye_pos - Vector2(0, 28), 127)
		b.beam(eye_pos, Vector2(x - 681, 603), f)
		var q := Vector2(x - 216 + 239 * u, 315 + 55 * sin(3 * u))
		b.gale(q, 1.16, -0.1)
		b.dot_ray(q + Vector2(102, 53), 0.83)
	else:
		b.gale(Vector2(x - 358, 294), 1.43, -0.13)
		b.dot_ray(Vector2(x - 177, 303), 1.0)
		b.pip(Vector2(x - 374, 185), 1.09, 0.04, 0.88)
		b.gem(Vector2(x - 281, 148), 80)


func scene(b, u: float, end: bool):
	var x: float = b.mid
	if end:
		if u < 3.1:
			harbor(b, u, true)
		elif u < 9.57:
			b.runway(Vector2(x + 526, 727), 1.32)
			var f := smoothstep(5.78, 6.56, u)
			b.pip(Vector2(x - 251, 606), 1.55, -0.28, 0.0, 0.14)
			b.pulse(Vector2(x + 336, 376), u - 4.11)
			if u > 5.78:
				b.mirror(Vector2(x - 71, 605 - 128 * f), 1.19)
				b.pulse(Vector2(x - 71, 477), u - 6.37, true)
			if u > 7.49:
				var q := smoothstep(7.5, 9.44, u)
				b.gale(Vector2(x + 686 - 578 * q, 277 + 157 * q), 1.14, -0.18)
				b.dot_ray(Vector2(x + 548 - 898 * q, 422 + 106 * q - 176 * sin(q * PI)), 1.09)
		else:
			var f := smoothstep(9.57, 11.23, u)
			var q := Vector2(x - 654 + 803 * f, 454 + 151 * f)
			at(Vector2(x, 703), 0.187)
			for j in [-1, 0, 1]:
				b.sprite(b.Art.BANK, Vector2(1024 * j, 512), Vector2(1024, 1024))
			reset()
			var scene_time: float = b.clock
			b.clock = minf(u, 11.23)
			b.pip(q, 1.49, 0.26, 1.0)
			b.gale(q - Vector2(217, 244), 1.33, 0.17)
			b.dot_ray(q - Vector2(127, 70), 0.96)
			b.clock = scene_time
			b.pulse(q - Vector2(105, 80), u - 9.66, true)
		return
	if u < 2.17:
		harbor(b, u, false)
		return
	var open := smoothstep(4.89, 6.48, u)
	var pass_gate := smoothstep(6.37, 7.88, u)
	b.runway(Vector2(x + 586, 728), 1.34)
	var a := Vector2(x + 134, 705 - 254 * open)
	at(a)
	rect(-141, -582, 282, 569, enamel, 8)
	for n in 6:
		rect(-131, -557 + n * 84, 262, 21, white)
	rect(-154, -72, 308, 66, gold, 8)
	cog(0, -226, 112, open * 1.65, amber)
	reset()
	b.gale(a - Vector2(212, 97), 1.07, 0.31)
	b.dot_ray(a + Vector2(175, -89), 0.99)
	b.pip(Vector2(x - 343 + 843 * pass_gate, 605 + 52 * pass_gate), 1.23, 0, pass_gate, 0.25, false, pass_gate)
	b.gem(Vector2(x - 234 + 806 * pass_gate, 562 + 18 * pass_gate), 79)
	if pass_gate > 0:
		b.beam(Vector2(x + 31, 638), Vector2(x + 498, 638), pass_gate)
