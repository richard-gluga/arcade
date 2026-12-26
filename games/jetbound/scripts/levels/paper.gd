extends "res://scripts/trail.gd"


func layout():
	if second:
		fair()
	else:
		alley()


func fan(dx: int, height: int, length: int, offset := 0):
	device(x + dx, y - height, length, "fold", {"cord": Vector2(x + dx - 174, y - height - 98 + offset)})


func parade(k: int, bonus: int):
	var n := 5130 + k * 218
	fork(n)
	fan(209, 177, 810, 32)
	fan(1275, 373, 739 + k * 36)
	if k % 2:
		fan(2220, 524, 1086, 33)
		road([V(3414, 514, 1320 + k * 91)], 0, bonus)
	else:
		road([V(2180, 564, 1250 + k * 55), V(4000, 486, 815)], 0, bonus)
	road([V(1150, 201, 928), V(2480, 208, -841), V(3670, 205, 916 + k * 111)])
	crawl(710)
	c.spikes.append(x + 1440)
	gap(x + 2115 + 114 * k, 501)
	crawl(3290)
	c.vents.append(x + 3920 + k * 157)
	fly(4100 + k * 160, 301)
	end_road(n)


func alley():
	start(Sail)
	hill(882, 1340)
	tunnel(1440)
	parade(0, Pull)
	tunnel(1684, Dash)
	teeth()
	wheel(256)
	flag()
	pool(604)
	hill(472, 1270)
	sound([V(506, 53, -537)], 1680)
	tunnel(1580, Arc)
	hill(919)
	parade(1, Tide)
	tunnel(1550, Arc)
	flag()
	wheel(281)
	pool(516)
	springboard(827, 946, 464)
	tunnel(1700, Sun)
	flag()
	hill(633, 1030)
	teeth()
	sound([V(432, 42, 529), V(1320, 79, -464)], 2100)
	hill(943, 1370)
	parade(2, Dash)
	tunnel(1410, Sail)
	wheel(231)
	flag()
	hill(646, 1290, false)
	pool(541)
	goal(1250)


func fair():
	start(Dash)
	tunnel(1712)
	pool(558)
	hill(881)
	parade(3, Arc)
	tunnel(1370, Pull)
	flag()
	wheel(262)
	tunnel(1640, Tide)
	hill(557, 1280)
	sound([V(479, 91, -521)], 1728)
	teeth()
	flag()
	hill(942, 1510)
	wheel(285)
	pool(475)
	tunnel(1650, Pull)
	parade(2, Sun)
	tunnel(1680)
	flag()
	prize(Dash)
	springboard(871, 911, 408)
	hill(523, 1270)
	sound([V(508, 61, -410), V(1374, 79, -510)], 2195)
	tunnel(1460, Sail)
	hill(862, 1190)
	wheel(247)
	parade(1, Dash)
	flag()
	hill(560, 1080)
	teeth()
	pool(614)
	tunnel(1700, Arc)
	hill(905)
	wheel(223)
	flag()
	prize(Sail)
	teeth()
	goal(2430)
	for side in [-1, 1]:
		device(
			c.finish - 820 + side * 266 - 188,
			560,
			376,
			"roof",
			{"side": side, "cord": Vector2(c.finish - 820 + side * 295, 498)}
		)


func dir(r) -> int:
	return -1 if r.boss_hp % 2 else 1


func progress(r, i: int, time: float) -> float:
	if not r.local.has(i):
		return 0
	return smoothstep(0, 0.19, time - r.local[i])


func surface(r, i: int, time: float) -> Vector3:
	var l: Vector3 = r.course.ledges[i]
	if progress(r, i, time) < 1:
		l.z = 0
	return l


func tick(r, _jump: bool, _held: bool, _down: bool):
	if r.grounded or r.ring_id >= 0:
		return
	for i in devices:
		var d: Dictionary = devices[i]
		if r.local.has(i) or (d.kind == "roof" and (not r.arena or d.side != dir(r))):
			continue
		if absf(r.pos.x - d.cord.x) < 119 and absf(r.pos.y - d.cord.y - 43) < 108:
			r.local[i] = r.time
			r.cue.emit("lift")


func pulse(i: int, time: float) -> float:
	return fposmod(time + i * 0.413, 2.04)


func enemy_position(course, i: int, time: float) -> Vector2:
	var b: Vector3 = course.bots[i]
	var f := pulse(i, time)
	if b.z <= 0:
		return Vector2(b.x, course.floor_y(b.x) - 44 + 7 * sin(time * 7))
	var a := smoothstep(0.47, 1.34, f) * (1 - smoothstep(1.45, 2.04, f))
	return Vector2(b.x + 116 - 222 * a, course.floor_y(b.x) - b.z + (0 if b.z > 380 else 116 * a))


func hazards(r):
	for i in r.course.bots.size():
		var a: Vector3 = r.course.bots[i]
		if a.z != 0 or r.broken.has(i) or absf(r.pos.x - a.x) > 220:
			continue
		var f := pulse(i, r.time)
		if (
			f > 0.82
			and f < 1.55
			and absf(r.pos.x - a.x + 224 * (f - 0.82)) < 45
			and r.pos.y > r.course.floor_y(r.pos.x) - 45
			and not r.rolling
		):
			r.hurt(a.x)


func knot(r) -> Vector2:
	return Vector2(center(r) + dir(r) * 57, 342)


func jaw(r) -> Vector2:
	return Vector2(center(r) + 443 * cos(r.boss_time * 2.7), 551 + 9 * sin(4 * r.boss_time))


func hint(r) -> String:
	return "Jump through the glowing string" if r.local.has("roof") else "Jump through the tassel"


func encounter(r):
	var q := knot(r)
	if r.dock >= 0:
		r.local.roof = r.time
	if (
		not r.grounded
		and r.time - r.local.get("roof", -2) < 1.28
		and absf(r.pos.x - q.x) < 98
		and absf(r.pos.y - q.y - 41) < 61
		and r.boss_flash <= 0
	):
		for i in devices:
			if devices[i].kind == "roof":
				r.local.erase(i)
		r.local.erase("roof")
		r.strike(q, false)
		r.boss_flash = 1.15
	elif (
		r.boss_time > 1
		and r.boss_flash <= 0
		and absf(r.pos.x - jaw(r).x) < 97
		and r.pos.y > 640
		and r.dock < 0
		and r.grounded
		and not r.rolling
	):
		r.hurt(jaw(r).x)
