extends RefCounted
const Race = preload("res://scripts/race.gd")


# A controller replay. Intent is expressed as presses, never position or immunity.
static func steer(r: Race, target: float, stop := true) -> float:
	var dx := target - r.pos.x
	if not stop:
		return signf(dx)
	if absf(dx) < 20 and absf(r.vel.x) < 280:
		return 0.0
	return clampf((dx - r.vel.x * 0.128) / 87, -1, 1)


static func advance(r: Race, lane: int):
	var c := r.course
	var s = c.stage
	var x := r.pos.x
	var v := absf(r.vel.x)
	var axis := 1.0
	var jump := false
	var down := false
	var up := false
	var held := true
	var on_track := r.grounded and r.dock < 0 and r.ring_id < 0
	var split := -1.0
	var reach := clampf(v / 900, 0.95, 1.72)
	for a in s.forks:
		if x >= a.x - 440 and x < a.y:
			split = a.x
			break
	if split > 0 and lane == 0 and r.jump_start >= 0 and not c.water(x):
		held = r.time - r.jump_start < 0.085
	if on_track:
		for g in c.gaps:
			var before := 77 if g.y - g.x < 840 else 144
			if g.x - x > 0 and g.x - x < before * reach:
				jump = true
		for spike in c.spikes:
			if x > spike - 355 * reach and x < spike - 104:
				jump = true
		for jet in c.vents:
			if x > jet - 395 * reach and x < jet - 338 * reach:
				var arrival := r.time + (jet - x) / maxf(450, v)
				if c.vent_height(jet, arrival) > 190:
					axis = -1.0
			if x > jet - 335 * reach and x < jet - 68:
				jump = true
		for bot in c.bots:
			if bot.z == 0 and absf(x - bot.x) < bot.y + 141:
				down = v > 260
		for g in c.gates:
			if r.run.get("hard", false) and absf(g - 789 - x) < 125 and not jump and v > 300:
				down = true
			if absf(g - x) < 228:
				down = true
				jump = false
	if r.dock >= 0:
		var p := r.deck(r.dock)
		var room := p.x + p.z - x
		if c.roofs.has(r.dock):
			jump = room < 100
		for g in c.gaps:
			if p.x > g.x and p.x < g.y and g.y - g.x >= 850:
				jump = room < 145
		if split >= 0:
			jump = room < (52 if c.boosts.has(r.dock) else 138)
	if split > 0:
		if s.act <= 4:
			if lane == 2:
				for i in s.devices:
					var l: Vector3 = c.ledges[i]
					if x > l.x - 190 and x < l.x + (604 if s.devices[i].base > 0 else 281):
						down = true
				if r.dock >= 0 and s.devices.has(r.dock):
					var second: bool = s.devices[r.dock].base > 0
					jump = x > c.ledges[r.dock].x + (725 if second else 445)
			if lane == 1 and on_track and x > split + 640 and x < split + 752:
				jump = true
		if s.act in [5, 6]:
			if on_track and x > split - 321 and x < split - 176 and lane > 0:
				jump = true
			if r.dock >= 0 and s.devices.has(r.dock):
				jump = lane == 2 and x > c.ledges[r.dock].x + 716
				if lane == 1:
					jump = false

		if s.act in [7, 8]:
			if on_track and lane > 0 and x > split - 289 and x < split - 140:
				jump = true
			if r.dock >= 0 and s.devices.has(r.dock):
				jump = lane == 2 and x > c.ledges[r.dock].x + 708
				if lane == 1 and x > split + 1730:
					jump = x > split + 2090

		if s.act in [9, 10]:
			if on_track and lane > 0 and x > split - 251 and x < split - 155:
				jump = true
			if lane < 2 and r.dock >= 0 and x > split + 3660 and not jump:
				down = true
			if lane == 1 and x < split + 1390:
				if r.dock >= 0 and x < split + 1060:
					jump = x > split + 848
				if x > split + 860:
					held = false

		if s.act in [11, 12]:
			if lane > 0 and on_track and x > split - 334 and x < split - 219:
				jump = true
			if s.devices.has(r.dock):
				jump = (
					lane == 2
					and (
						s.devices.size() < 2
						or c.ledges[r.dock].x > split + 420
						or not s.devices.has(r.dock + 1)
						or c.ledges[r.dock + 1].x > split + 1700
					)
					and not r.local.has(r.dock)
				)

	if r.act in [11, 12] and lane > 0 and on_track and v > 922 and not down:
		for a in s.forks:
			if x > a.x - 765 and x < a.x - 354:
				axis = -1
	if split > 0:
		if s.act in [13, 14]:
			if lane == 0 and x < split + 16 and v > 560:
				axis = -1
			if r.dock >= 0 and s.devices.has(r.dock):
				jump = (
					(lane == 2 and x > c.ledges[r.dock].x + minf(935, c.ledges[r.dock].z - 120))
					or (lane == 1 and x > split + 903)
				)
			if lane == 1 and x > split + 917 and x < split + 1400:
				held = false

		if s.act in [15, 16]:
			if on_track and lane == 2 and x > split - 302 and x < split - 154:
				jump = true
			if on_track and lane == 1 and x > split - 69 and x < split + 119:
				jump = true
			if lane == 1 and x > split and x < split + 390:
				held = false
			if r.dock >= 0 and not jump:
				down = true

		if s.act in [17, 18]:
			if on_track and lane > 0 and x > split - 281 and x < split - 122:
				jump = true
			if r.dock >= 0 and s.devices.has(r.dock):
				jump = (lane == 2 and x > c.ledges[r.dock].x + 657) or (lane == 1 and x > split + 2115)
			if r.dock >= 0 and not jump and x > split + 3450:
				down = true
	if r.act in [17, 18] and on_track:
		for rod in s.rods:
			if absf(rod.y - c.floor_y(x)) < 40 and x > rod.x - 377 and x < rod.x - 190:
				jump = true

	if split > 0:
		if s.act in [19, 20]:
			var dx := x - split
			if lane == 2:
				down = (dx > -213 and dx < 224 or dx > 639 and dx < 1089) and r.grounded
				if on_track and dx > 214 and dx < 326:
					jump = true
				if r.dock >= 0 and s.devices.has(r.dock):
					jump = (dx > 1085 and dx < 1380) or dx > 2110
			if lane == 1 and on_track and dx > 733 and dx < 832:
				jump = true
			if dx > 5030 and r.dock >= 0 and not c.boosts.has(r.dock):
				jump = false

	if r.arena:
		var target: float = s.center(r)
		up = false
		down = false
		jump = false
		held = true
		if r.act == 4:
			var side := 1 if r.boss_hp % 2 else -1
			if r.local.has("jam"):
				axis = steer(r, target + side * 268)
				jump = r.grounded and absf(x - target - side * 268) < 386
			else:
				axis = steer(r, target - side * 267)
				down = (
					(
						absf(x - target + side * 267) < 188
						or absf(x - (target + side * 370 * cos(2.2 * r.boss_time))) < 172
					)
					and v > 300
				)
				if absf(x - target + side * 267) < 130:
					down = true
		if r.act == 6:
			if r.local.has("vent"):
				axis = steer(r, target + 265)
				jump = r.grounded and absf(x - target - 265) < 391
			else:
				axis = steer(r, target - 213)
				if r.grounded and r.dock < 0 and x < target - 190:
					jump = true
				var desired: float = s.port(r).y + 43
				if (
					r.dock >= 0 and r.pos.y < desired + 63 and r.pos.y > desired - 45
					or x > target - 179 and x < target + 49 and r.vel.x > 189 and r.boss_flash <= 0
				):
					axis = 1.0
					down = x > target - 165 and v > 234
		if r.act == 8:
			var depart := fposmod(r.boss_time, 2.64)
			axis = steer(r, target - 258)
			if r.grounded and r.dock < 0 and x < target - 59:
				jump = true
			if r.dock >= 0 and depart > 0.67 and depart < 1.78 and r.boss_flash < 0.44:
				jump = true
				axis = 1
			if not r.grounded and r.time - r.local.get("board", -3) < 0.98 and r.boss_flash < 0.45:
				axis = steer(r, s.pin(r).x + 31)
		if r.act == 10:
			var side: int = s.dir(r)
			axis = steer(r, target + side * 289)
			jump = r.grounded and (r.dock >= 0 or absf(x - target - side * 289) < 311)
			if r.dock >= 0 or r.local.has("roof"):
				axis = steer(r, s.knot(r).x)
			if absf(x - s.jaw(r).x) < 155 and v > 310 and not jump:
				down = true
		if r.act == 12:
			axis = steer(r, target)
			if r.grounded and r.dock < 0:
				jump = true
			if r.dock >= 0:
				jump = s.high(r) and not r.local.has("prime")
		if r.act == 14:
			var p: Vector2 = s.anchor(r)
			axis = steer(r, p.x)
			if r.local.has("lock"):
				jump = r.grounded and r.time - r.local.lock > 0.19
			elif p.y < 680 and r.grounded and r.dock < 0 and absf(p.x - x) < 438:
				jump = true
		if r.act == 16:
			var q: Vector2 = s.prism(r)
			axis = steer(r, q.x)
			if r.grounded:
				if r.local.has("beam"):
					jump = absf(s.ram(r).x - x) < (495 if r.boss_hp == 1 else 403)
				else:
					jump = absf(q.x - x) < 212 and r.boss_flash < 0.14
		if r.act == 18:
			if r.local.has("aim"):
				axis = steer(r, target)
				jump = r.grounded and r.dock < 0
			else:
				axis = steer(r, s.target(r))
		if r.act == 20:
			if r.boss_hp == 3:
				axis = steer(r, target - 221)
				down = x > target - 420 and v > 157
			elif r.boss_hp == 2 or (r.grounded and r.dock < 0):
				axis = steer(r, target - 225)
				if r.grounded:
					jump = absf(x - target + 225) < 83 and v < 258
				else:
					axis = steer(r, target + 136)
			else:
				axis = steer(r, target - 268)
				jump = r.grounded and x < target + 129
	r.step(axis, jump, jump or (held and (r.cuttable and r.vel.y < 0 or r.jump_buf > 0)), down, up)
