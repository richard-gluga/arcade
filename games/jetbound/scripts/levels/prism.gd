extends "res://scripts/trail.gd"


func layout():
	if second:
		lens()
	else:
		ice()


func pair(dx: int, lower: int, upper: int, width: int, gem_y: int, invert := false):
	for side in 2:
		var above := side == 1
		device(
			x + dx,
			y - (upper if above else lower),
			width,
			"ray",
			{"upper": above, "default": above == invert, "gem": Vector2(x + dx - 255, y - gem_y)}
		)


func dome(k: int, bonus: int):
	var n := 5600 + 183 * k + (707 if k == 2 else 0)
	fork(n)
	pair(284, 72, 178, 866, 283)
	pair(1625, 149, 375, 797, 244 if k == 2 else 442, k == 2)
	if k % 2:
		road([V(2550, 549, 1344), V(4300, 477, 983)], 0, bonus)
	else:
		road([V(2510, 527, 740), V(3490, 552, 1298)], 1, bonus)
	road([V(2580, 191, -811), V(3657, 129, 1140 + k * 137)])
	c.spikes.append(x + 1050)
	crawl(661)
	gap(x + 2144, 557)
	fly(2561, 313)
	c.spikes.append(x + 3257)
	c.vents.append(x + 4590)
	fly(4017, 186)
	end_road(n)


func ice():
	start(Arc)
	hill(891)
	tunnel(1670, Pull)
	straight(634)
	dome(0, Sail)
	tunnel(1620)
	wheel(267)
	flag()
	pool(548)
	hill(458, 1530)
	teeth()
	tunnel(1690, Sun)
	hill(914)
	wheel(228)
	flag()
	sound([V(498, 77, -456)], 1650)
	dome(1, Dash)
	tunnel(1660, Tide)
	flag()
	hill(679, 1170)
	pool(599)
	springboard(820, 883, 407)
	teeth()
	hill(920, 1370)
	prize(Arc)
	dome(3, Pull)
	tunnel(1670)
	wheel(278)
	flag()
	hill(527, 1510)
	tunnel(1710, Sail)
	sound([V(508, 46, -520), V(1469, 97, -411)], 2210)
	goal()


func lens():
	start(Sun)
	tunnel()
	hill(948, 1280)
	wheel(266)
	flag()
	teeth()
	dome(1, Pull)
	tunnel(1680, Tide)
	hill(540, 1470)
	sound([V(413, 64, 519), V(1288, 74, -469)], 2080)
	flag()
	hill(911, 1510)
	wheel(263)
	tunnel(1470, Arc)
	straight(486)
	dome(2, Dash)
	tunnel(1790)
	flag()
	hill(566, 1440)
	teeth()
	sound([V(554, 36, -481)], 1712)
	hill(955, 1370)
	tunnel(1650, Sail)
	wheel(281)
	flag()
	springboard(760, 802, 432)
	dome(3, Sun)
	tunnel(1610, Pull)
	hill(627)
	flag()
	pool(629)
	teeth()
	hill(923)
	wheel(218)
	tunnel(1560, Dash)
	goal(2420)


func surface(r, i: int, _time: float) -> Vector3:
	var l: Vector3 = r.course.ledges[i]
	if devices[i].default == r.local.has(i):
		l.z = 0
	return l


func tick(r, _jump: bool, _held: bool, _down: bool):
	for i in devices:
		if devices[i].upper:
			continue
		var q: Vector2 = devices[i].gem
		if r.pos.x < q.x - 387:
			r.local.erase(i)
			r.local.erase(i + 1)
		if not r.grounded and not r.local.has(i) and (r.pos - Vector2(0, 42)).distance_to(q) < 99:
			r.local[i] = true
			r.local[i + 1] = true
			r.cue.emit("lift")


func enemy_position(course, i: int, time: float) -> Vector2:
	var a: Vector3 = course.bots[i]
	var f := fposmod(time + i * 0.559, 2.53)
	var k := smoothstep(0.87, 1.7, f)
	if a.z == 0:
		var px := a.x + a.y * (1 - 2 * k + 2 * smoothstep(1.7, 2.53, f))
		return Vector2(px, course.floor_y(px) - 38 - 183 * sin(PI * k))
	return Vector2(a.x + 101 * cos(2.2 * time + i), course.floor_y(a.x) - a.z - 86 * sin(PI * k))


func dir(r) -> int:
	return 1 if r.boss_hp % 2 else -1


func prism(r) -> Vector2:
	return Vector2(center(r) - dir(r) * (232 + 25 * r.boss_hp), 480)


func ram(r) -> Vector2:
	var age: float = r.time - r.local.get("beam", r.time)
	return Vector2(center(r) + dir(r) * lerpf(370, -389, smoothstep(0.75, 1.52 + 0.17 * r.boss_hp, age)), 647)


func hint(r) -> String:
	return "Jump over the charge!" if r.local.has("beam") else "Jump through the prism"


func encounter(r):
	var q := prism(r)
	if r.boss_flash > 0:
		return
	if not r.local.has("beam"):
		if not r.grounded and absf(r.pos.x - q.x) < 85 and absf(r.pos.y - q.y - 35) < 69:
			r.local.beam = r.time
			r.cue.emit("lift")
		return
	var a := ram(r)
	if absf(a.x - r.pos.x) < 99 and r.pos.y > 573 and not r.local.has("blocked"):
		r.hurt(a.x)
		r.local.blocked = true
	if r.time - r.local.beam > 1.5 + 0.17 * r.boss_hp:
		if not r.local.has("blocked"):
			r.strike(a, false)
		r.local.erase("beam")
		r.local.erase("blocked")
