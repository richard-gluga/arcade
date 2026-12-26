extends "res://scripts/trail.gd"


func layout():
	if second:
		dial()
	else:
		flats()


func crust(dx: int, h: int, w: int):
	device(x + dx, y - h, w, "glass")


func dune(n: int, skill: int):
	var w := 5872 + 114 * n
	fork(w)
	crust(0, 0, 1180)
	crust(1420, 189, 932 + n * 32)
	if n % 2:
		crust(2504, 373, 890)
		road([V(3515, 379, 1349 + n * 71)], 0, skill)
	else:
		road([V(2546, 387, 1264), V(4290, 318, 809 + n * 72)], 0, skill)
	road([V(1414, 4, 636), V(2417, -51, 1140), V(3844, -22, 1001)])
	fly(2025, 326)
	fly(4472, 168)
	var floor_h := y + 262
	straight(496, floor_h)
	c.spikes.append(x + 721)
	crawl(1253)
	gap(x + 1790 + n * 87, 558)
	c.vents.append(x + 2914)
	c.spikes.append(x + 4034 + n * 87)
	crawl(4560)
	straight(w - 496)
	c.row(x - 582, 4)


func flats():
	start(Sun)
	hill(655, 991, false)
	tunnel(1620)
	dune(0, Dash)
	tunnel(1630, Pull)
	wheel(270)
	flag()
	hill(483, 1440)
	pool(602)
	tunnel(1730, Tide)
	sound([V(469, 46, 458), V(1280, 69, -600)], 2160)
	flag()
	hill(634, 1110)
	dune(1, Arc)
	tunnel(1960)
	teeth(921, 1990)
	wheel(236)
	flag()
	hill(487, 1360)
	prize(Sail)
	springboard(754, 769, 427)
	pool(559)
	tunnel(1520, Sun)
	hill(684, 1470, false)
	dune(2, Pull)
	tunnel(1650)
	flag()
	wheel(276)
	hill(664, 1160)
	prize(Dash)
	sound([V(550, 48, -446)], 1640)
	teeth()
	goal()


func dial():
	start(Arc)
	hill(888)
	wheel(230)
	flag()
	hill(553, 1160)
	teeth()
	tunnel(1690, Sail)
	dune(1, Sun)
	tunnel(1490)
	hill(927, 1030)
	wheel(256)
	flag()
	pool(628)
	hill(528, 1420)
	sound([V(519, 49, -468), V(1398, 85, -484)], 2176)
	tunnel(1530, Dash)
	hill(649, 1050, false)
	dune(3, Pull)
	tunnel(1740, Arc)
	flag()
	wheel(285)
	hill(570, 1520)
	teeth()
	pool(523)
	hill(892, 1270)
	tunnel(1540, Sail)
	wheel(237)
	flag()
	hill(665, 1084)
	dune(2, Dash)
	tunnel(1600)
	flag()
	hill(508, 1560)
	prize(Tide)
	sound([V(455, 52, -493), V(1356, 42, 558)], 2309)
	tunnel(1490, Sun)
	teeth()
	goal(2550)
	device(c.finish - 682, 540, 356, "bait")


func surface(r, i: int, _time: float) -> Vector3:
	var l: Vector3 = r.course.ledges[i]
	if devices[i].kind == "bait":
		if not r.arena or r.boss_hp > 1:
			l.z = 0
	elif not r.local.get(i, false):
		l.z = 0
	return l


func tick(r, _jump: bool, _held: bool, _down: bool):
	for i in devices:
		if devices[i].kind != "glass":
			continue
		var a: Vector3 = r.course.ledges[i]
		var d: float = r.pos.x - a.x
		if d < -153 or d > a.z + 117:
			r.local.erase(i)
		elif not r.local.has(i) and d >= -16 and d < a.z:
			r.local[i] = absf(r.vel.x) >= 720
			if r.local[i] and r.grounded and r.dock < 0 and absf(r.pos.y - a.y) < 15:
				r.pos.x = maxf(r.pos.x, a.x)
				r.dock = i
				r.cue.emit("rush")


func enemy_position(course, i: int, time: float) -> Vector2:
	var a: Vector3 = course.bots[i]
	var f := fposmod(time + i * 0.84, 2.8)
	var u := a.x + a.y * (1 - 2 * smoothstep(0.8, 1.26, f) + 2 * smoothstep(1.59, 2.78, f))
	if a.z == 0:
		return Vector2(u, course.floor_y(u) - 43)
	return Vector2(u, course.floor_y(a.x) - a.z + (0 if a.z > 388 else 63 * sin(time * 3 + i)))


func anchor(r) -> Vector2:
	return Vector2(center(r) + [297, -266, 126][r.boss_hp - 1], 540 if r.boss_hp == 1 else 720)


func hint(r) -> String:
	return "Leap away!" if r.local.has("lock") else "Lure the fin to the anchor"


func encounter(r):
	var p := anchor(r)
	if r.boss_flash > 0:
		return
	if r.local.has("lock"):
		if r.time - r.local.lock > 0.76:
			r.local.erase("lock")
			if r.pos.distance_to(p) < 141:
				r.hurt(p.x)
			else:
				r.strike(p, false)
			r.local.erase("fin")
		return
	var f: float = move_toward(r.local.get("fin", center(r) + 484), r.pos.x, 5.3)
	r.local.fin = f
	if absf(f - p.x) < 67 and absf(p.x - r.pos.x) < 89 and absf(p.y - r.pos.y) < 31:
		r.local.lock = r.time
		r.cue.emit("rev")
	elif (
		absf(f - r.pos.x) < 57
		and r.grounded
		and r.boss_time > 1.85
		and cos(4 * r.boss_time) > 0.6
		and absf(f - p.x) > 182
		and not r.rolling
	):
		r.hurt(f)
