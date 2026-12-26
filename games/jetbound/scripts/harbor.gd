extends "res://scripts/motion.gd"

const SLUICE := preload("res://art/sluice.svg")


func sluice(p: Vector2):
	# The amber lamps turn cyan as Pip rolls under the warning bar.
	draw_set_transform(p)
	var through := r.rolling and absf(r.pos.x - origin.x - p.x) < 295
	var light := Color("45fff7") if through else Color("ff8d18")
	for x in [-101, 101]:
		draw_rect(Rect2(x - 15, -255, 30, 257), Color("2a5c75"))
		draw_rect(Rect2(x - 12, -255, 6, 257), Color("86d4d7"))
		draw_rect(Rect2(x - 25, -19, 50, 21), INK)
		draw_rect(Rect2(x - 21, -16, 42, 10), Color("58afba"))
	sprite(SLUICE, Vector2(0, -272), Vector2(268, 360))
	label("ROLL", 28, -249, 55, Color("70fcff") if through else WHITE, F, true)
	for side in [-1, 1]:
		var lamp := Vector2(side * 106, -159)
		dot(lamp, 17, INK)
		dot(lamp, 12, light)
		dot(lamp - Vector2(2, 2), 6, WHITE)
		halo(lamp, 47 + 10 * cos(9 * r.time), Color(light, 0.73))
	draw_set_transform(Vector2.ZERO)
	garden(p + Vector2(-74, -439), 0.42, 5)
	ivy(p + Vector2(114, -432), 0.46, 6)
	streamer(p + Vector2(100, -445), 1, 3)


func jetty(i: int):
	var beam := r.course.ledges[i]
	var fragile: bool = r.course.bridges[i]
	var p := Vector2(beam.x, beam.y) - origin
	var w := beam.z
	var age: float = r.time - r.collapse[i] if r.collapse.has(i) else 0.0
	var fall := age - Race.Course.BREAK_TIME
	if fall > 0.48:
		return
	if age > 0:
		p.x += sin(age * 54) * 4.5
		p.y += 5 * sin(age * 38) + pow(maxf(fall, 0), 2) * 2000
	draw_set_transform(p)
	# Short painted floats, cables and planked decks keep the space
	# under each one-way platform clear for the runner.
	var accent := Color("ff5535") if fragile else Color("0acec7")
	for edge in [44, w - 44]:
		draw_rect(Rect2(edge - 34, 23, 68, 33), INK)
		draw_rect(Rect2(edge - 28, 26, 56, 25), accent)
		draw_rect(Rect2(edge - 12, 26, 24, 25), WHITE)
		draw_rect(Rect2(edge - 25, 48, 50, 5), Color("136c89"))
		draw_rect(Rect2(edge - 8, -45, 16, 54), INK)
		draw_rect(Rect2(edge - 5, -38, 10, 36), WHITE)
		dot(Vector2(edge, -45), 10, INK)
		dot(Vector2(edge, -45), 7, accent)
	var count := ceili(w / 58)
	var step := w / count
	draw_rect(Rect2(0, -3, w, 39), INK)
	for j in count:
		var x := j * step
		var sag := maxf(0, age * 14 - 5) * (0.5 + 0.5 * sin(j * 13.8))
		draw_rect(Rect2(x + 1, sag, step - 2, 29), Color("d86134") if fragile else Color("946044"))
		draw_rect(Rect2(x + 1, sag + 2, step - 2, 19), Color("ffc178") if fragile else Color("ffd28b"))
		draw_rect(Rect2(x + 1, sag, step - 2, 8), WHITE)
		draw_rect(Rect2(x + 6, sag + 12, step * 0.43, 3), Color("dd9056"))
		dot(Vector2(x + step - 9, sag + 15), 3, INK)
		if fragile:
			line([Vector2(x + 9, sag + 2), Vector2(x + 16, sag + 13), Vector2(x + 10, sag + 24)], INK, 5)
			if age > 0:
				var f := fposmod(age * 2 + j * 0.919, 1)
				draw_rect(Rect2(x + 15, 37 + f * f * 109, 9, 6), Color("e49345"))
	draw_rect(Rect2(3, 27, w - 6, 6), accent)
	if fragile:
		for x in [w * 0.5 - 27, w * 0.5 + 27]:
			var a := Vector2(x, 42)
			line([a + Vector2(-15, 0), a + Vector2(0, 11), a + Vector2(15, 0)], INK, 12)
			line([a + Vector2(-15, 0), a + Vector2(0, 11), a + Vector2(15, 0)], GOLD, 6)
	draw_set_transform(Vector2.ZERO)


func split_sign(p: Vector2):
	draw_set_transform(p)
	line([Vector2(0, 0), Vector2(0, -155)], INK, 13)
	line([Vector2(0, 0), Vector2(0, -155)], WHITE, 5)
	for lane in 2:
		var at := Vector2(0, -74 - lane * 81)
		draw_set_transform(p + at, -0.58 * lane)
		var panel: PackedVector2Array = [
			Vector2(-54, -29), Vector2(27, -29), Vector2(60, 0), Vector2(27, 29), Vector2(-54, 29)
		]
		polygon(panel, INK)
		polygon(
			Transform2D(0, Vector2.ZERO).scaled(Vector2(0.91, 0.83)) * panel, GOLD if not lane else Color("3cf8dd")
		)
		line([Vector2(-29, 0), Vector2(25, 0)], INK, 10)
		line([Vector2(4, -17), Vector2(25, 0), Vector2(4, 17)], INK, 10)
	draw_set_transform(Vector2.ZERO)


func reef(p: Vector2, angle: float):
	draw_set_transform(p, angle)
	for i in 5:
		var b := Vector2((i - 2) * 39, -5)
		var top := b - Vector2(0, 58 + 9 * (i % 2))
		var l := b - Vector2(22, 0)
		var h := b + Vector2(22, 0)
		polygon([l, top, h], Color("f33546"))
		polygon([l, top, b], Color("ff962a"))
		polygon([top, top.lerp(l, 0.5), top.lerp(h, 0.5)], WHITE)
		line([l, top, h], INK, 5)
	draw_rect(Rect2(-106, -17, 212, 21), INK)
	for j in 9:
		var v := Vector2(j * 22 - 98, -12)
		polygon([v, v + Vector2(13, 0), v + Vector2(6, 11), v + Vector2(-7, 11)], Color("ff4043"))
	draw_set_transform(Vector2.ZERO)


func blowhole(p: Vector2, x: float):
	var phase := fposmod(r.time + x * 0.013, 2.8)
	var h := r.course.vent_height(x, r.time)
	var charge := smoothstep(0.56, 1.48, phase) if phase < 2.72 else 0.0
	draw_set_transform(p)
	if h > 4:
		var wave := PackedVector2Array([Vector2(-53, 0)])
		for j in 7:
			wave.append(Vector2(-57 + j * 19, -h * (0.89 + 0.1 * sin(17 * r.time + j * 4))))
		wave.append(Vector2(53, 0))
		polygon(wave, Color("f04f47"))
		line(wave, INK, 6)
		for j in 6:
			var q := Vector2(-42 + j * 16, 0)
			line([q, q + Vector2(sin(r.time * 21 + j) * 6, -h * (0.72 + 0.16 * sin(j + 26 * r.time)))], GOLD, 10)
			var f := fposmod(j * 0.61 + r.time * 2, 1)
			glint(q + Vector2((j - 3) * f * 16, -h * (0.92 + 0.35 * f)), 15 * (1 - f), WHITE, f)
	elif charge > 0:
		for i in 6:
			var f := fposmod(i * 0.419 + r.time * 2.8, 1)
			var at := Vector2(-45 + i * 18, -25 - f * charge * 112)
			dot(at, 6, INK)
			dot(at, 4, GOLD)
		label("!", 0, -72 - 55 * charge, 48, INK, F, true)
		label("!", 0, -76 - 55 * charge, 43, GOLD, F, true)
	polygon([Vector2(-83, 3), Vector2(-65, -32), Vector2(65, -32), Vector2(83, 3)], INK)
	draw_rect(Rect2(-61, -26, 122, 12), Color("6c91a3"))
	var lit := Color("ff6332") if charge > 0 else Color("50ffe8")
	for j in 5:
		draw_rect(Rect2(-56 + 24 * j, -20, 16, 14), lit)
	if charge > 0:
		halo(Vector2(0, -31), 84, Color(lit, charge * 0.68))
	draw_set_transform(Vector2.ZERO)
