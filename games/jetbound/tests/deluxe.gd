extends SceneTree
const Race = preload("res://scripts/race.gd")
const Tour = preload("res://tests/tour.gd")
const Coast = preload("res://tests/pilot.gd")


func _initialize():
	run.call_deferred()


static func advance(r: Race, lane := 0):
	var x := r.pos.x
	var c := r.course
	var t: float = r.run.beat
	if t > 0:
		var kind := r.Skills.pattern(r)
		var axis := Tour.steer(r, c.finish - 820 + (-335 if kind == 2 else 0))
		r.step(axis, kind == 0 and t > 1.02 and t < 1.16 and r.grounded, true, kind == 1 and t > 0.86)
		return
	if r.act <= 2:
		Coast.advance(r, lane)
		return
	if r.act <= 20:
		Tour.advance(r, lane)
		return
	var axis := 1.0
	var jump := false
	var roll := false
	if r.arena:
		var s = c.stage
		var p: Vector2 = s.spot(r)
		var phase: float = s.gate_time(r)
		axis = Tour.steer(r, p.x)
		if phase < s.windup(r) + 0.16:
			var left: float = s.windup(r) - phase
			var center: float = s.center(r)
			match s.attack(r):
				s.Cast.PRESS, s.Cast.WIND:
					axis = 0.0
					roll = left < 0.44
				s.Cast.SINK, s.Cast.FIN, s.Cast.BOLT:
					var toward := 1 if x >= s.target_x(r) else -1
					if absf(s.target_x(r) - center) > 125:
						toward = 1 if s.target_x(r) < center else -1
					axis = Tour.steer(r, center + toward * 394)
				s.Cast.MIRROR, s.Cast.STEAM:
					axis = Tour.steer(r, s.target_x(r))
				_:
					jump = r.grounded and left > 0.30 and left < 0.49
		elif s.rolling_target(r):
			roll = absf(x - p.x) < 106 and r.grounded
		else:
			jump = r.grounded and absf(x - p.x) < 275
	elif r.grounded and r.ring_id < 0:
		if r.dock >= 0:
			var l := r.deck(r.dock)
			if l.z < 2190:
				jump = x > l.x + l.z - 152
		else:
			for g in c.gaps:
				if x < g.x and x > g.x - (99 if g.y - g.x < 840 else 145):
					jump = true
			for p in c.spikes + c.vents:
				if x > p - 368 and x < p - 135:
					jump = true
			for obj in c.bots:
				if obj.z == 0 and absf(obj.x - x) < 220:
					roll = true
			if lane:
				for f in c.forks:
					if x > f - 231 and x < f - 66:
						jump = true
				for wire in c.rails:
					if x > wire.x - 280 and x < wire.x - 70:
						jump = true
			for h in c.stage.hazards_x:
				if absf(x - h.x) < 198:
					roll = true
			if r.run.hard:
				for g in c.gates:
					if absf(x - g + 789) < 122:
						roll = true
			if r.near_gate(194):
				jump = false
				roll = true
	r.step(axis, jump, true, roll)


func run():
	var issues := 0
	for id in range(1, 41):
		if OS.has_environment("IDS") and not str(id) in OS.get_environment("IDS").split(","):
			continue
		for lane in [0, 2]:
			if OS.has_environment("LANE") and lane != int(OS.get_environment("LANE")):
				continue
			var r := Race.new(id, true)
			r.run.hero = int(OS.get_environment("HERO"))
			r.run.hard = OS.has_environment("HARD")
			var ready := false
			var last := 0.0
			var stuck := 0
			var hits := []
			for tick in 120 * 310:
				var hearts := r.hearts
				advance(r, lane)
				if hearts > r.hearts:
					hits.append(int(r.pos.x))
				if (
					OS.has_environment("TRACE")
					and r.pos.x > float(OS.get_environment("FROM"))
					and (tick % 20 == 0 or hearts != r.hearts)
				):
					print(
						(
							"%d %d %d vel%s g%s dock%d hp%d time%.2f"
							% [tick, r.pos.x, r.pos.y, r.vel.round(), r.grounded, r.dock, r.boss_hp, r.boss_time]
						),
						r.powers.keys(),
						r.local.get("wave")
					)
				if r.pos.x > last or r.arena:
					last = r.pos.x
					stuck = 0
				else:
					stuck += 1
				if r.finished or r.recover > 0 or stuck > 293 or r.boss_time > 66:
					break
				if not ready and r.time > 3:
					ready = true
					var s = Race.restore(bytes_to_var(var_to_bytes(r.snapshot())))
					if not s or r.snapshot() != s.snapshot():
						issues += 1
			if not r.finished:
				issues += 1
			print(
				(
					"%02d L%d %s %.2fs x%d/%d hp%d dmg%d shards%d hit"
					% [
						id,
						lane,
						"OK" if r.finished else "FAIL",
						r.elapsed,
						r.pos.x,
						r.course.finish,
						r.boss_hp,
						r.run.damage,
						r.run.shards
					]
				),
				hits
			)
	print("Issues ", issues)
	quit(int(issues > 0))
