extends RefCounted
const P = preload("res://scripts/powers.gd")
const J = preload("res://scripts/journey.gd")


static func start() -> Dictionary:
	return {
		"hero": 0,
		"paint": 0,
		"skates": 0,
		"shake": true,
		"trail": 0,
		"assist": false,
		"hard": false,
		"quiet": false,
		"contrast": false,
		"damage": 0,
		"streak": 0,
		"best": 0,
		"last": -4.0,
		"shards": 0,
		"gate": false,
		"drop": 0.0,
		"aim": 0,
		"hop": false,
		"flip": -1.0,
		"wall": -1.0,
		"dive": false,
		"rail": false,
		"land": -1.0,
		"idle": 0.0,
		"hp": 0,
		"beat": 0.0,
		"phase": 0,
		"counter": 0,
		"perfect": -1.0,
		"before": false,
		"smash": 0,
		"gift": false,
		"found": 0,
		"flash": 0.0,
		"save": 0.0,
		"warning": false,
		"tired": 0.0,
		"off": false,
		"safe": false
	}


static func combo(r):
	var a: Dictionary = r.run
	a.streak = (a.streak + 1) if r.time - a.last < 4.5 else 1
	a.best = maxi(a.best, a.streak)
	a.last = r.time
	if a.streak >= 3 and not r.arena and r.time - a.perfect < 0.65:
		r.vel.x += r.facing * minf(42 * a.streak, 210)
		r.boosting = maxf(r.boosting, 0.18)
		r.cue.emit("combo")


static func before(r, axis: float, jump: bool, _held: bool, down: bool, up: bool):
	var a: Dictionary = r.run
	r.shake = maxf(0, r.shake - r.DT)
	a.flash = maxf(0, a.flash - r.DT)
	r.horizontal = axis
	a.idle = a.idle + r.DT if r.grounded and not axis and not down else 0.0
	a.hp = r.boss_hp
	var sliding: bool = r.grounded and r.vel.x * axis < -225
	if sliding and not a.off:
		r.cue.emit("skid")
	a.off = sliding
	if not a.warning or r.time >= a.tired:
		a.warning = false
		if r.grounded and down and absf(r.vel.x) > 750 and J.level(r.act) == 7:
			r.cue.emit("gravel")
			a.tired = r.time + 1.2
			a.warning = true
		elif not r.arena:
			for jet in r.course.vents:
				if absf(jet - r.pos.x) < 288 and r.course.vent_height(jet, r.time) > 89:
					r.cue.emit("steam")
					a.warning = true
					a.tired = r.time + 1.1
					break
	a.before = r.grounded
	a.smash = r.broken.size()
	if r.grounded:
		a.hop = false
		a.dive = false
		a.aim = 0
		a.flip = -1.0
		if r.trick and r.dock >= 0 and not r.arena:
			r.vel.x = r.facing * maxf(absf(r.vel.x), 1090)
		return
	if r.ring_id >= 0:
		return
	if r.trick:
		a.perfect = r.time
		if r.time - a.wall > 0.32:
			for post in r.course.walls:
				if absf(r.pos.x - post.x) < 136 and r.pos.y > post.y - 500:
					r.vel = Vector2(-760 if r.pos.x < post.x else 760, -1210)
					a.wall = r.time
					a.hop = false
					r.jump_start = r.time
					r.cue.emit("kick")
					combo(r)
					return
		if a.flip < 0 and r.vel.y < 250 and r.time - a.wall > 0.38:
			a.flip = r.time
			r.cue.emit("trick")
	# Let go of either button to abort, including on the final airborne tick.
	a.drop = minf(0.34, a.drop + r.DT) if down and r.tricks_held else 0.0
	if (
		down
		and jump
		and a.hero == 1
		and not r.tricks_held
		and r.vel.y > 0
		and not a.dive
		and not r.powers.has(P.DASH)
		and r.coyote <= 0
	):
		a.dive = true
		r.vel = Vector2(1150 * r.facing, 1090)
		r.cue.emit("rush")
	if (
		jump
		and not a.dive
		and r.coyote <= 0
		and not a.hop
		and (a.hero == 2 or r.powers.has(P.WING))
		and not (r.powers.has(P.DASH) and not r.air_spent)
	):
		r.vel.y = -980
		r.jump_start = r.time
		r.cuttable = true
		a.hop = true
		r.cue.emit("hop")
	if a.hero == 1 and up and r.vel.y > 0 and r.gliding:
		r.vel.x = move_toward(r.vel.x, r.facing * 1010.0, 6)


static func after(r, _axis: float, _jump: bool, _held: bool, _down: bool, up: bool):
	var a: Dictionary = r.run
	if r.broken.size() > a.smash:
		combo(r)
		if not a.gift and not a.safe and r.act <= 30 and r.pos.x < r.course.checks.back() - 1200:
			a.gift = true
			r.cue.emit("flap")
	if a.gift and r.checkpoint_flash > 1.48:
		a.gift = false
		a.safe = true
		a.save = r.time
		r.cue.emit("gem")
	if r.grounded and not a.before:
		a.land = r.time
		# A double trick can score twice on a landing, once per piece of ground.
		var advanced := absf(r.pos.x - a.get("trick_x", -1000.0)) >= 320
		if advanced and a.flip > 0 and r.time - a.flip > 0.29:
			a.trick_x = r.pos.x
			combo(r)
		if a.drop > 0.13:
			r.vel.x = r.facing * maxf(absf(r.vel.x), lerpf(960, 1490, a.drop / 0.34))
			r.dash_rolling = true
			r.rolling = true
			r.boosting = 0.48
			r.cue.emit("rush")
		elif r.time - a.perfect < 0.128:
			if advanced:
				a.trick_x = r.pos.x
				combo(r)
			r.vel.x *= 1.1
			r.cue.emit("land")
		elif r.vel.length() > 510:
			r.cue.emit("land")
		a.drop = 0.0
	var grind := false
	if r.grounded and r.dock >= 0:
		for rail in r.course.rails:
			if absf(rail.x - r.course.ledges[r.dock].x) < 0.1:
				grind = true
				if not a.rail:
					r.cue.emit("rail")
				if r.vel.x * _axis >= 0 and _axis:
					r.vel.x = r.facing * maxf(1240, absf(r.vel.x))
				break
	a.rail = grind
	if r.time - a.last > 4.5:
		a.streak = 0
	for i in r.course.treasure.size():
		if a.shards & (1 << i):
			continue
		var p: Vector2 = r.course.treasure[i]
		if (r.pos - Vector2(0, 44)).distance_to(p) < (124 if r.powers.has(P.MAGNET) else 74):
			a.shards |= 1 << i
			a.found = i + 1
			a.flash = 1.55
			combo(r)
			r.cue.emit("gem")
	if up and r.gate_in_view() and r.pos.distance_to(r.course.portal) < 230:
		a.gate = true
		r.cue.emit("gate")
	if r.time < 0.2:
		a.before = r.grounded


static func hard(r):
	if r.arena or r.recover > 0:
		return
	for p in r.course.gates:
		var dx: float = p - 789 - r.pos.x
		if absf(dx) < 61 and r.grounded and r.dock < 0 and not r.rolling:
			r.hurt(p - 789)


static func retry(r):
	var a: Dictionary = r.run
	a.drop = 0.0
	a.rail = false
	a.streak = 0
	a.beat = 0.0
	a.phase = 0
	a.counter = 0
	a.flip = -1.0
	a.aim = 0
	a.hop = false
	a.perfect = -1.0


# Keep the main guardians' mechanisms running between hits. Only the two
# hidden guardians have a shield break at half health.
static func phase(r):
	var a: Dictionary = r.run
	a.phase += 1
	a.counter = 0
	a.beat = 0.0
	r.shake = 0.19
	if r.act <= 30 or r.boss_hp != 2:
		return
	a.beat = 0.001
	r.cue.emit("warning")


static func pattern(r) -> int:
	var p: int = (J.level(r.act) + r.run.phase + r.run.counter) % 3
	# The center drum launches automatically, so a crouch there is impossible.
	if r.act == 12 and p == 1:
		return 2
	return p


static func period(r) -> float:
	return 2.0 if r.run.hard else 2.45


static func pulses(r) -> int:
	return 2 if r.run.hard else 1


static func interlude(r) -> bool:
	var a: Dictionary = r.run
	if a.beat <= 0:
		return false
	var dt: float = r.DT
	r.pos.x = clampf(r.pos.x, r.course.finish - 1340, r.course.finish - 300)
	a.beat += dt
	var k := period(r)
	if a.beat >= k:
		a.beat = 0.001
		a.counter += 1
		if a.counter >= pulses(r):
			a.beat = 0.0
			r.boss_flash = 0.22
			return true
		r.cue.emit("warning")
	var x: float = r.course.finish - 820
	var kind := pattern(r)
	if a.beat >= 1.39 and a.beat < 1.59:
		if (
			(kind == 0 and r.pos.y > 627)
			or (kind == 1 and not (r.grounded and r.rolling))
			or (kind == 2 and absf(r.pos.x - x) < 205)
		):
			r.hurt(x)
	return true
