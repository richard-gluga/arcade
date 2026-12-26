extends "res://scripts/trail.gd"


func layout():
	if second:
		kiln()
	else:
		spur()


func wagon(dx: int, dy: int, length: int, shift: float):
	device(x + dx, y - dy, length, "car", {"phase": shift})


func freight(k: int, bonus: int):
	var n := 5310 + 185 * k
	fork(n)
	wagon(37, 172, 858, k * 1.42)
	wagon(976, 352, 914, k * 1.42 + 2.3)
	wagon(1440, 142, 862, k * 1.42 + 0.88)
	road([V(2500, 176, 944), V(3710, 216, 830 + k * 113)])
	if k == 1:
		road([V(1960, 531, 1518), V(4020, 518, 914)], 0, bonus)
	else:
		road([V(2050, 510, 1145), V(3650, 486, 1272 + 120 * k)], 0, bonus)
	if k % 2 == 0:
		c.spikes.append(x + 977)
	else:
		fly(945, 295)
	crawl(1780)
	c.spikes.append(x + 2250)
	gap(x + 3060, 543)
	fly(3360, 226)
	c.vents.append(x + 4290 + k * 110)
	end_road(n)


func spur():
	start(Dash)
	tunnel()
	hill(928)
	freight(0, Arc)
	tunnel(1568, Pull)
	wheel(242)
	flag()
	hill(482, 1550, false)
	teeth()
	# Keep the crossing clear. An early jump used to bounce off the flier
	# halfway across and carry Pip over both lips without a takeoff cue.
	fly(253, 270)
	gap(x + 660, 610)
	straight(2014)
	c.row(x - 574, 4)
	teeth(671, 1810)
	hill(897, 1520)
	wheel(281)
	tunnel(1570, Sun)
	freight(1, Sail)
	tunnel()
	flag()
	hill(508, 1470)
	prize(Tide)
	sound([V(419, 65, 524), V(1328, 110, -476)], 2055)
	teeth()
	hill(777, 1290)
	springboard(890, 877, 412)
	prize(Arc)
	freight(2, Dash)
	tunnel(1620)
	hill(903)
	wheel(267)
	flag()
	pool(601)
	tunnel(1840, Pull)
	teeth()
	goal()


func kiln():
	start(Pull)
	hill(910)
	wheel(249)
	tunnel(1660)
	teeth()
	pool(548)
	flag()
	hill(548, 1400)
	tunnel(1510, Dash)
	hill(841)
	freight(1, Sun)
	tunnel(1530, Arc)
	wheel(263)
	flag()
	hill(505, 1240)
	sound([V(480, 48, -540), V(1440, 49, 418)], 2190)
	pool(436)
	tunnel(1590, Sail)
	hill(928, 1400)
	freight(3, Dash)
	tunnel(1610)
	flag()
	teeth()
	wheel(288)
	prize(Tide)
	hill(537, 1560, false)
	sound([V(562, 69, -481)], 1740)
	hill(893)
	freight(2, Sun)
	tunnel(1560, Pull)
	flag()
	wheel(230)
	hill(736)
	pool(599)
	tunnel(1600, Arc)
	teeth()
	goal(2620)
	device(x - 2227, 618, 552, "flatbed", {"phase": 0.0})


func surface(r, i: int, time: float) -> Vector3:
	var l: Vector3 = r.course.ledges[i]
	if devices[i].kind == "flatbed":
		if not r.arena:
			l.z = 0
		l.x += 64 * sin(time * 2.3) + 30 * (3 - r.boss_hp)
		l.z -= 75 * (3 - r.boss_hp)
	else:
		l.x += 106 * sin(time * 1.82 + devices[i].phase)
	return l


func phase(t: float, i: int) -> float:
	return fposmod(t + i * 0.331, 2.31)


func enemy_position(course, i: int, time: float) -> Vector2:
	var b: Vector3 = course.bots[i]
	var f := phase(time, i)
	if b.z == 0:
		return Vector2(
			b.x, course.floor_y(b.x) - 38 - 69 * smoothstep(0.7, 0.94, f) * (1 - smoothstep(1.26, 1.51, f))
		)
	return Vector2(b.x + 45 * cos(time * 4 + i), course.floor_y(b.x) - b.z + 17 * sin(time * 5))


func pellet(course, i: int, time: float) -> Vector2:
	var b: Vector3 = course.bots[i]
	var f := phase(time, i)
	return Vector2(b.x, course.floor_y(b.x) - 33 - b.z * (1 - smoothstep(1.13, 1.64, f)))


func hazards(r):
	for i in r.course.bots.size():
		var a: Vector3 = r.course.bots[i]
		if a.z == 0 or absf(a.x - r.pos.x) > 48 or r.broken.has(i):
			continue
		var f := phase(r.time, i)
		if f > 1.22 and f < 1.88 and absf(r.pos.y - 47 - pellet(r.course, i, r.time).y) < 51:
			r.hurt(a.x)


func pin(r) -> Vector2:
	return Vector2(center(r) + 103 + 41 * sin(3 * r.boss_time), 468)


func steam_open(r) -> bool:
	return fposmod(r.boss_time, 2.64) > 1.02


func hint(r) -> String:
	return "Break the coupling!" if steam_open(r) else "Board the car • wait for steam"


func encounter(r):
	var a := pin(r)
	if r.dock >= 0:
		r.local.board = r.time
	if (
		not r.grounded
		and r.vel.y >= 0
		and absf(r.pos.x - a.x) < 110
		and absf(r.pos.y - a.y) < 54
		and steam_open(r)
		and r.time - r.local.get("board", -2) < 1.5
	):
		r.strike(a)
		r.vel.x = -487
		r.boss_flash = 1.2
	elif r.boss_flash <= 0 and r.pos.x > a.x + 67 and r.pos.y > 502:
		r.hurt(a.x + 462)
