extends "res://scripts/trail.gd"


func layout():
	if second:
		deep()
	else:
		pearl()


func column(pair: bool, offset: int, bonus: int, drop := 0):
	var span := 5390 + offset
	fork(span)
	device(x, y - 99, 861, "grate", {"rise": 328.0})
	if pair:
		device(x + 1030, y - 275, 774, "grate", {"rise": 314.0})
		road([V(1930, 183, 702), V(3010, 209, -737), V(4060, 176, 804 + offset)])
		road([V(1940, 666 - drop, 1495 + offset), V(4020 + offset, 615 - drop, 858)], 0, bonus)
	else:
		road([V(1130, 191, 976), V(2380, 173, -820), V(3560, 206, 1190 + offset)])
		road([V(953, 532 - drop, 1360 + offset), V(2820 + offset, 575 - drop, 1560)], 0, bonus)
	c.spikes.append(x + 1610)
	crawl(966)
	gap(x + 2470 + offset, 540)
	if second:
		c.vents.append(x + 3880 + offset)
	else:
		c.spikes.append(x + 4130 + offset)
	fly(4290 + offset)
	end_road(span)


func pearl():
	start(Tide)
	hill(874)
	tunnel(1620)
	column(false, 140, Pull)
	tunnel(1510, Dash)
	hill(570, 1280)
	flag()
	sound([V(520, 83, -540)], 1720)
	teeth()
	hill(948, 1400)
	wheel(257)
	flag(-295)
	tunnel(1660, Sail)
	hill(825, 983)
	column(false, 320, Arc, 34)
	tunnel(1630, Sun)
	hill(941, 1290)
	wheel(230)
	flag()
	hill(577, 1450, false)
	springboard(868, 768, 401)
	teeth()
	prize(Tide)
	sound([V(438, 42, 581), V(1450, 85, -388)], 2130)
	tunnel(1590)
	hill(878, 1090)
	column(true, 28, Dash, 54)
	tunnel(1750, Arc)
	flag(-660)
	wheel(278)
	pool(588)
	goal(1170)


func deep():
	start(Arc)
	tunnel()
	hill(930, 1270)
	wheel(274)
	teeth()
	prize(Dash)
	column(true, 224, Pull)
	tunnel(1660, Sail)
	flag()
	hill(480, 1610)
	sound([V(460, 73, -489), V(1388, 83, -490)], 2230)
	tunnel(1540, Sun)
	hill(923, 1350)
	wheel(282)
	column(false, 362, Tide)
	tunnel()
	flag(-330)
	hill(717, 1160)
	teeth()
	prize(Arc)
	tunnel(1730)
	hill(931)
	wheel(259)
	flag()
	pool(589)
	tunnel(1620, Dash)
	column(true, 415, Sail, 19)
	tunnel(1550, Pull)
	hill(554, 1490)
	flag()
	sound([V(508, 57, -406), V(1410, 73, -431)], 2180)
	hill(885)
	wheel(235)
	flag(-160)
	tunnel(1600, Arc)
	teeth()
	goal(2560)
	device(x - 2150, 684, 353, "pump", {"rise": 274.0})


func lift(r, i: int, time: float) -> float:
	if devices[i].kind == "pump":
		return (
			smoothstep(0.36, 1.6, fposmod(time - r.local.get("pump", time), 3.2))
			* (1.0 - smoothstep(2.07, 3.02, fposmod(time - r.local.get("pump", time), 3.2)))
		)
	if not r.local.has(i):
		return 0
	var clock := fposmod(time - r.local[i], 2.8)
	return smoothstep(0.21, 0.77, clock) * (1 - smoothstep(1.53, 2.43, clock))


func surface(r, i: int, time: float) -> Vector3:
	var l: Vector3 = r.course.ledges[i]
	if devices[i].kind == "pump" and not r.arena:
		l.z = 0
	l.y -= lift(r, i, time) * devices[i].rise
	return l


func tick(r, _jump: bool, _held: bool, _down: bool):
	for i in devices:
		if devices[i].kind == "pump":
			continue
		var dx: float = r.pos.x - r.course.ledges[i].x
		if (r.dock == i or dx >= -32 and dx < 152 and r.pos.y < r.course.ledges[i].y - 64) and not r.local.has(i):
			r.local[i] = r.time
			r.cue.emit("lift")
		elif (dx < -280 or dx > 1320) and r.local.has(i):
			r.local.erase(i)


func enemy_position(course, i: int, time: float) -> Vector2:
	var a: Vector3 = course.bots[i]
	var f := fposmod(time + i * 0.63, 2.1)
	var px := a.x + a.y * (smoothstep(0.38, 0.81, f) - smoothstep(0.87, 1.96, f)) * 1.9 - a.y
	if a.z == 0:
		return Vector2(px, course.floor_y(px) - 38)
	return Vector2(
		a.x + 145 - 290 * smoothstep(0.72, 1.11, f) + 290 * smoothstep(1.3, 2.1, f), course.floor_y(a.x) - a.z
	)


func port(r) -> Vector2:
	return Vector2(center(r) - 8, 626 - (3 - r.boss_hp) * 114)


func lamp(r) -> Vector2:
	return Vector2(center(r) + 263, 540)


func hint(r) -> String:
	return "Jump onto the lamp" if r.local.has("vent") else "Roll off the lift into the lit plug"


func encounter(r):
	var dx: float = r.pos.x - center(r)
	if not r.local.has("pump"):
		r.local.pump = r.time
	if r.local.has("vent"):
		var a := lamp(r)
		if not r.grounded and r.vel.y > 0 and absf(r.pos.x - a.x) < 118 and absf(r.pos.y - a.y) < 56:
			r.strike(a)
			r.boss_flash = 1.32
			r.local.erase("vent")
			r.local.pump = r.time - 2.26
		elif r.time - r.local.vent > 4.0:
			r.local.erase("vent")
	elif (
		r.boss_flash <= 0
		and absf(dx + 32) < 108
		and absf(r.pos.y - port(r).y - 46) < 59
		and (r.rolling or not r.grounded)
	):
		r.local.vent = r.time
		r.cue.emit("lift")
	elif r.boss_flash <= 0 and dx > 136 and r.pos.y > 620:
		r.hurt(center(r) + 430)
