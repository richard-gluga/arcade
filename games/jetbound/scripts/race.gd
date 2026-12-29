extends RefCounted

const Course = preload("res://scripts/course.gd")
const Power = preload("res://scripts/powers.gd")
const AIR_SPEED := 2040.0
const AIR_TIME := 0.20
const DT := 1.0 / 120
const TRAIL_STEPS := 32
const MAX_REVS := 6
const DASH_START_SPEED := 980.0
const REV_SPEED := 150.0
const Journey = Course.Journey
# Per-run device latches and encounter phases. Level definitions stay immutable.
var local := {}
var course: Course
var act: int
var pos := Vector2(358, 680)
var cam := Vector2(640, 480)
var vel := Vector2.ZERO
var grounded := true
var facing := 1
var angle := 0.0
var elapsed := 0.0
var time := 0.0
var stride := 0.0
var invulnerable := 0.0
var rolling := false
var jump_start := -1.0
var hearts := 3
var collected := {}
var broken := {}
var opened := {}
var powers := {}  # Skill -> expiry on the simulation clock, in pickup order.
var air_spent := false
var air_time := 0.0
var gliding := false
var pulled := {}  # Sunstone index -> position while flying to Pip.
var trail: Array[Vector2] = []
enum Effect { STONE, LIFT, IMPACT, BOSS, FINALE, LAND, LAUNCH, CHECK, BOX }


class Burst:
	var point: Vector2
	var kind: Effect
	var start: float
	var angle: float
	var skill := -1
	var arc_from: Vector2

	func _init(at: Vector2, event: Effect, t: float, tilt: float):
		point = at
		kind = event
		start = t
		angle = tilt


var bursts: Array[Burst] = []
var last_pickup := -1.0
var jump_buf := 0.0
var coyote := 0.0
var boosting := 0.0
var revs := 0
var last_rev := -1.0
var dash_rolling := false
var charge: float:
	get:
		return float(revs) / MAX_REVS
var started := false
signal cue(name: String)

const Skills = preload("res://scripts/deluxe/skills.gd")
var run: Dictionary = {}
var trick := false
var tricks_held := false
var gates_enabled := true
var wait_for_start := false
var ready_time := 0.0
var echo := PackedVector3Array()
var shake := 0.0
var horizontal := 0.0


func _init(which := 1, edition := false, saved_revision := 0):
	act = which
	course = Course.new(act, edition, saved_revision)
	if course.deluxe:
		run = Skills.start()
	if course.stage:
		boss_hp = course.stage.lives


func deck(i: int, at := -1.0) -> Vector3:
	if course.stage and course.stage.devices.has(i):
		return course.stage.surface(self, i, time if at < 0 else at)
	return course.ledges[i]


func follow_surface():
	var before := deck(dock, time - DT)
	var now := deck(dock)
	if now.z <= 0:
		leave_ground(false)
		coyote = 0.09
	else:
		pos.x += now.x - before.x
		pos.y = now.y


func strike(at: Vector2, bounce := true):
	if boss_flash > 0 or not arena or recover > 0:
		return
	boss_hp -= 1
	boss_flash = 0.86
	burst(at, Effect.BOSS if boss_hp else Effect.FINALE)
	cue.emit("hit" if boss_hp else "burst")
	if bounce:
		leave_ground(false)
		jump_start = time
		vel.y = -915
		air_time = 0
		gliding = false
	if boss_hp == 0:
		arena = false


func collect_boxes():
	var body := pos + Vector2(0, -48).rotated(angle)
	for box in course.boxes:
		if absf(box.base.x - body.x) > 85 or opened.has(box.base.x):
			continue
		var center := box.center(time)
		if absf(body.y - center.y) > 92:
			continue
		opened[box.base.x] = true
		powers.erase(box.kind)
		powers[box.kind] = time + Power.DURATION[box.kind]
		burst(center, Effect.BOX)
		bursts.back().skill = box.kind
		cue.emit("burst")


func air_dash():
	air_spent = true
	air_time = AIR_TIME
	vel = Vector2(facing * AIR_SPEED, 0)
	angle = 0
	jump_buf = 0
	jump_start = time
	cuttable = false
	boosting = 0.4
	burst(pos, Effect.LAUNCH)
	cue.emit("rush")


# Store one origin per event. All the fragments are sampled by the renderer
# at draw time, including when several physics steps precede one frame.
func burst(at: Vector2, event: Effect):
	bursts.append(Burst.new(at, event, time, angle))


func fx():
	while not bursts.is_empty() and time - bursts[0].start >= 0.65:
		bursts.pop_front()
	trail.push_front(pos + Vector2(0, -33).rotated(angle))
	if trail.size() > TRAIL_STEPS + 1:
		trail.pop_back()


var ring_id := -1
var phase := 0.0
var dock := -1
var collapse := {}  # Pier index -> first contact on the simulation clock.
var jammed := false
var last_check := 358.0
var checkpoint_flash := 0.0
var spring_lock := 0.0
var last_spring := -1
var cuttable := false
var finished := false
var recover := 0.0
var boss_hp := 4
var boss_time := 0.0
var boss_flash := 0.0
var arena := false
var restarts := 0


func step(axis: float, jump: bool, held: bool, down: bool, up := false):
	if finished:
		return
	if axis or jump or down:
		started = true
	if wait_for_start and not started:
		# Allow the HUD to coach an idle player without advancing a single hazard.
		ready_time += DT
		return
	time += DT
	if started:
		elapsed += DT
	for kind in powers.keys():
		if time >= powers[kind]:
			powers.erase(kind)
	if recover > 0:
		recover -= DT
		if recover <= 0:
			respawn()
		return
	if run:
		var diving: bool = run.dive
		Skills.before(self, axis, jump, held, down, up)
		if run.dive and not diving:
			jump = false
			jump_buf = 0
		if run.hard:
			Skills.hard(self)
	gliding = false
	for index in collapse.keys():
		if time - collapse[index] >= Course.REBUILD:
			collapse.erase(index)
	air_time = maxf(0, air_time - DT)
	invulnerable = maxf(invulnerable - DT, 0)
	boosting = maxf(boosting - DT, 0)
	spring_lock = maxf(spring_lock - DT, 0)
	checkpoint_flash = maxf(checkpoint_flash - DT, 0)
	coyote = 0.09 if grounded else coyote - DT
	jump_buf = 0.12 if jump else jump_buf - DT
	if course.stage:
		course.stage.tick(self, jump, held, down)
		if dock >= 0 and course.stage.devices.has(dock):
			follow_surface()
	if ring_id >= 0:
		ride_loop(axis, jump)
	else:
		move(axis, jump, held, down, up)
	if grounded:
		gliding = false
		if air_time > 0:
			rolling = true
			dash_rolling = true
		air_time = 0.0
		air_spent = false
	if revs > 0:
		stride += facing * (5 + revs * 2.4) * DT
	else:
		stride += vel.x * DT * 0.026
	interact()
	if run:
		Skills.after(self, axis, jump, held, down, up)
	if Journey.combat(act) and pos.x >= course.finish - 1330 and boss_hp > 0 and recover <= 0:
		arena = true
	if arena:
		if run and Skills.interlude(self):
			pass
		elif course.stage:
			boss_time += DT
			boss_flash = maxf(0, boss_flash - DT)
			pos.x = clampf(pos.x, course.finish - 1340, course.finish - 300)
			course.stage.encounter(self)
		else:
			encounter()
	if run and run.hp != boss_hp and arena:
		Skills.phase(self)
	if pos.x >= course.finish and not arena and recover <= 0:
		finished = true
		cue.emit("burst")
	fx()
	camera()


func gate_in_view() -> bool:
	if not gates_enabled or not run or run.gate or course.portal == Vector2.ZERO:
		return false
	var ahead := course.portal.x - pos.x
	return ahead >= -440 and ahead <= 1240


func wind_up(jump: bool):
	# A rev consumes the press, including at full charge. Never buffer it
	# as a jump for the first airborne frame after release.
	rolling = true
	dash_rolling = false
	vel.x = 0
	jump_buf = 0
	if jump and revs < MAX_REVS:
		revs += 1
		last_rev = time
		cue.emit("rev")


func launch():
	vel.x = facing * (DASH_START_SPEED + (revs - 1) * REV_SPEED)
	revs = 0
	jump_buf = 0
	rolling = true
	dash_rolling = true
	boosting = 0.45
	burst(pos, Effect.LAUNCH)
	cue.emit("rush")


func open_water(x: float) -> bool:
	return course.water(x) and not powers.has(Power.TIDE)


func submerged(index: int) -> bool:
	return collapse.has(index) and time - collapse[index] >= Course.BREAK_TIME


# The hanging timber is solid. A player can use the roof as a landing,
# roll underneath, or bump into the side and curl up without losing health.
func near_gate(extra: float) -> bool:
	for x in course.gates:
		if absf(x - pos.x) < Course.GATE_HALF + extra and pos.y > course.floor_y(x) - 110:
			return true
	return false


func stop_at_gate(prev: Vector2):
	if powers.has(Power.PHASE):
		jammed = false
		return
	var stopped := false
	for x in course.gates:
		var clearance := Course.GATE_HALF + 34
		if absf(pos.x - x) >= clearance:
			continue
		var roof := course.floor_y(x) - Course.GATE_HEIGHT
		if absf(prev.x - x) < clearance and absf(pos.x - x) > absf(prev.x - x):
			continue
		if pos.y <= roof or (prev.y <= roof and absf(prev.x - x) < clearance):
			continue
		if grounded and rolling and dock < 0:
			continue
		if not jammed and absf(vel.x) > 350:
			burst(pos, Effect.LAND)
			cue.emit("hit")
		pos.x = x + clearance * (-1 if prev.x < x else 1)
		vel.x = 0
		air_time = 0
		boosting = 0
		jump_buf = 0
		stopped = true
	jammed = stopped


func move(axis: float, jump: bool, held: bool, down: bool, up: bool):
	var speed := absf(vel.x)
	if dock >= 0 and submerged(dock):
		leave_ground(false)
		coyote = 0.09
	# Keep the roll until the tail clears the lintel. Down + forward
	# can also crawl through from a complete stop.
	var inside := grounded and not powers.has(Power.PHASE) and near_gate(34)
	if inside:
		down = true
		jump = false
		jump_buf = 0
	if grounded and down and axis and speed < 315 and revs == 0 and not jump and near_gate(170):
		vel.x = axis * 340
		speed = absf(vel.x)
	if grounded and down and (speed < 90 or revs > 0):
		wind_up(jump)
		return

	# Steering takes over after the launch. With neutral input Pip coasts
	# in a ball until the roll slows, and braking remains available.
	if speed < 500 or (axis and boosting <= 0):
		dash_rolling = false
	rolling = grounded and (down or dash_rolling)
	if revs > 0:
		launch()
	elif rolling and down:
		vel.x = move_toward(vel.x, 0, 110 * DT)
	elif dash_rolling and axis * vel.x >= 0:
		vel.x = move_toward(vel.x, 0, 850 * DT)
	elif axis:
		var target := axis * 900
		if axis * vel.x < 0 or speed < absf(target):
			var accel := 1700 if grounded else 980
			vel.x = move_toward(vel.x, target, (3000 if vel.x * axis < 0 else accel) * DT)
		else:
			vel.x = move_toward(vel.x, target, 310 * DT)
	elif grounded:
		vel.x = move_toward(vel.x, 0, 1200 * DT)
	if grounded and (axis or rolling or absf(vel.x) > 10):
		vel.x += sin(angle) * (2450 if rolling else 1250) * DT
	vel.x = clampf(vel.x, -1770, 1770)
	if absf(vel.x) > 15:
		facing = signf(vel.x)
	if not grounded and coyote <= 0 and jump and not air_spent and powers.has(Power.DASH):
		air_dash()
		if run:
			run.aim = -1 if up else (1 if down else 0)
	elif coyote > 0 and jump_buf > 0:
		vel.y = -1110 + minf(vel.x * sin(angle), 0) * 0.52
		vel.x *= cos(angle)
		if dock >= 0 and course.stage and course.stage.devices.has(dock):
			var transfer: float = (deck(dock).x - deck(dock, time - DT).x) / DT
			vel.x = clampf(vel.x + clampf(transfer, -100, 130), -1770, 1770)
		leave_ground(true)
		jump_start = time
		cue.emit("hop")
	var prev := pos
	if grounded:
		pos.x += vel.x * DT * cos(angle)
		if dock >= 0:
			var ledge := deck(dock)
			if pos.x < ledge.x - 9 or pos.x > ledge.x + ledge.z + 9:
				leave_ground(false)
				coyote = 0.09
		elif open_water(pos.x):
			leave_ground(false)
			coyote = 0.09
		else:
			angle = course.slope(pos.x)
			pos.y = course.floor_y(pos.x)
			if absf(vel.x) >= 720:
				for i in course.loops.size():
					var x := course.loops[i].x
					if (prev.x - x) * facing < 0 and (pos.x - x) * facing >= 0:
						ring_id = i
						phase = 0
						pos.x = x
						cue.emit("rush")
	else:
		if not held and cuttable and vel.y < -510:
			vel.y = -510
		if air_time > 0:
			if run and run.aim != 0:
				vel = Vector2(facing * 0.81, run.aim * 0.59) * AIR_SPEED
			else:
				vel.x = facing * AIR_SPEED
		else:
			vel.y += 2410 * DT
			if up and vel.y > 0 and (powers.has(Power.GLIDE) or (run and run.hero == 1)):
				gliding = true
				vel.y = minf(vel.y, 158)
		pos += vel * DT
		angle = lerp_angle(angle, 0, DT * 10)
		var touchdown := vel.y > 410
		land(prev)
		if grounded and touchdown:
			burst(pos, Effect.LAND)
	stop_at_gate(prev)
	if pos.x < 45:
		pos.x = 45
		vel.x = 0
	if pos.y > course.floor_y(pos.x) + 330:
		crash()


func leave_ground(can_cut: bool):
	grounded = false
	jump_start = -1.0
	dock = -1
	coyote = 0
	jump_buf = 0
	cuttable = can_cut
	rolling = false
	revs = 0
	dash_rolling = false


func land(prev: Vector2):
	if vel.y >= 0:
		for i in course.ledges.size():
			# Allow for moving cars, gangways and the late boss deck
			# before evaluating their precise contact points.
			var base := course.ledges[i]
			if pos.x < base.x - 192 or pos.x > base.x + base.z + 192:
				continue
			var l := deck(i)
			if l.z <= 0 or pos.x < l.x - 9 or pos.x > l.x + l.z + 9:
				continue
			if prev.y <= deck(i, time - DT).y and pos.y >= l.y:
				if submerged(i):
					continue
				if course.bridges.get(i, false) and not collapse.has(i):
					collapse[i] = time
					cue.emit("crack" if run else "hit")
				dock = i
				pos.y = l.y
				grounded = true
				jump_start = -1.0
				angle = 0
				vel.y = 0
				return
	var floor_now := course.floor_y(pos.x)
	if not open_water(pos.x) and pos.y >= floor_now:
		if prev.y > course.floor_y(prev.x) + 11:
			# A low jump meets the side of the cliff.
			pos.x = prev.x
			vel.x = 0
		else:
			pos.y = floor_now
			grounded = true
			jump_start = -1.0
			angle = course.slope(pos.x)
			vel.x += vel.y * sin(angle) * 0.3
			vel.y = 0


func ride_loop(axis: float, jump: bool):
	var ring := course.loops[ring_id]
	# Integrate tangential acceleration, then resolve the radial constraint.
	var speed := absf(vel.x) + (axis * facing * 380 - 730 * sin(phase)) * DT
	phase += speed * DT / ring.y
	angle = -facing * phase
	pos = course.loop_center(ring) + Vector2.DOWN.rotated(angle) * ring.y
	vel.x = speed * facing
	if phase >= TAU:
		pos = Vector2(ring.x + facing, course.floor_y(ring.x))
		angle = 0
		ring_id = -1
	elif jump or speed < 340:
		vel = Vector2(vel.x, -790 if jump else 0).rotated(angle)
		ring_id = -1
		leave_ground(false)
		if jump:
			jump_start = time
		cue.emit("hop")


func interact():
	if recover > 0:
		return
	if dock >= 0 and course.boosts.has(dock) and absf(pos.x - course.boosts[dock]) < 51 and boosting <= 0:
		fire_pad()
	if ring_id < 0 and grounded and dock < 0:
		for x in course.pads:
			if absf(pos.x - x) < 48 and boosting <= 0:
				fire_pad()
		for i in course.springs.size():
			if absf(pos.x - course.springs[i]) < 48 and spring_lock <= 0:
				vel = Vector2(facing * 760, -1640)
				leave_ground(false)
				spring_lock = 0.42
				last_spring = i
				burst(pos, Effect.LIFT)
				cue.emit("lift")
	for x in course.checks:
		if pos.x >= x and x > last_check:
			last_check = x
			hearts = 3
			checkpoint_flash = 1.5
			burst(Vector2(x, course.floor_y(x) - 192), Effect.CHECK)
			cue.emit("flag" if run else "burst")
	collect_boxes()
	for x in course.spikes:
		if absf(pos.x - x) < 118 and pos.y > course.floor_y(x) - 70:
			hurt(x)
	for x in course.vents:
		if absf(pos.x - x) < 84:
			var jet := course.vent_height(x, time)
			if jet > 36 and pos.y > course.floor_y(x) - jet:
				hurt(x)
	collect_stones()
	if powers.has(Power.ARC):
		storm_arc()
	if course.stage:
		course.stage.hazards(self)
	for i in course.bots.size():
		if broken.has(i) or absf(course.bots[i].x - pos.x) > 280:
			continue
		var p := course.bot_pos(i, time)
		if powers.has(Power.COMET) and rolling and p.distance_to(pos) < 229:
			break_drone(i, p)
			continue
		if p.distance_to(pos - Vector2(0, 39)) < (57 if run and run.hero == 2 else 72):
			var guarded := powers.has(Power.GUARD)
			if guarded or rolling or boosting > 0 or (not grounded and invulnerable < 1.25):
				break_drone(i, p)
				if not grounded and air_time <= 0 and not guarded:
					vel.y = -830
					gliding = false
					cuttable = false
			else:
				hurt(p.x)


func fire_pad():
	vel.x = 1770 if dock >= 0 else 1550
	boosting = 0.55
	burst(pos, Effect.LAUNCH)
	facing = 1
	cue.emit("rush")


func collect_stones():
	var center := pos + Vector2(0, -47).rotated(angle)
	var magnet := powers.has(Power.MAGNET)
	var reach := 365.0 if magnet else 60.0
	var bucket: Array = course.nearby.get(floori(center.x / 512), [])
	# The two original acts have no stage script, but their Deluxe layouts
	# have the same spatial index. Classic test courses can replace the list.
	var indexed := course.deluxe or course.stage != null
	var indices = bucket if indexed else course.stones.size()
	# A magnet pull can outlive its power or cross a cell boundary.
	if indexed and not pulled.is_empty():
		indices = bucket.duplicate()
		for idx in pulled:
			if not bucket.has(idx):
				indices.append(idx)
		indices.sort()
	for i in indices:
		var p := course.stones[i]
		if absf(p.x - center.x) > reach and not pulled.has(i):
			continue
		if collected.has(i):
			continue
		# Stones already in transit will finish their trip after expiry.
		if pulled.has(i) or (magnet and p.distance_squared_to(center) <= reach * reach):
			p = pulled.get(i, p)
			p = p.move_toward(center, 2620 * DT)
			pulled[i] = p
		if p.distance_squared_to(center) < 3600:
			pulled.erase(i)
			collected[i] = true
			if collected.size() % 25 == 0:
				hearts = mini(3, hearts + 1)
			last_pickup = time
			burst(p, Effect.STONE)
			cue.emit("star")


func break_drone(i: int, p: Vector2):
	broken[i] = true
	burst(p, Effect.IMPACT)
	cue.emit("bolt" if run and powers.has(Power.ARC) else ("crack" if run else "hit"))


func storm_arc():
	var source := pos + Vector2(0, -50).rotated(angle)
	for link in 3:
		var best := -1
		var target := Vector2.ZERO
		var reach := 323.0 if link == 0 else 515.0
		for i in course.bots.size():
			var bot := course.bots[i]
			if absf(bot.x - source.x) > reach + bot.y or broken.has(i):
				continue
			var p := course.bot_pos(i, time)
			var distance := source.distance_to(p)
			if distance <= reach:
				reach = distance
				target = p
				best = i
		if best < 0:
			return
		break_drone(best, target)
		bursts.back().arc_from = source
		source = target


func hurt(from: float):
	if invulnerable > 0 or powers.has(Power.GUARD):
		return
	if powers.has(Power.BUBBLE):
		powers.erase(Power.BUBBLE)
		invulnerable = 1.6
		cue.emit("pop")
		return
	if run:
		run.damage += 1
		run.streak = 0
		shake = 0.24
		if run.assist:
			invulnerable = 2.0
			cue.emit("hit")
			return
	hearts -= 1
	boosting = 0
	air_time = 0
	gliding = false
	invulnerable = 1.6
	vel = Vector2(-345 if from >= pos.x else 345, -575)
	leave_ground(false)
	if hearts <= 0:
		crash()
	else:
		cue.emit("hit")


func crash():
	recover = 0.55
	cue.emit("hit")


func respawn():
	restarts += 1
	if run:
		Skills.retry(self)
	air_spent = false
	air_time = 0
	powers.clear()
	gliding = false
	pulled.clear()
	collapse.clear()
	jammed = false
	opened.clear()
	local.clear()
	pos = Vector2(last_check, course.floor_y(last_check))
	vel = Vector2.ZERO
	angle = course.slope(last_check)
	leave_ground(false)
	grounded = true
	facing = 1
	invulnerable = 1.6
	hearts = 3
	recover = 0
	boosting = 0
	ring_id = -1
	arena = false
	boss_time = 0
	boss_flash = 0
	if boss_hp > 0:
		boss_hp = course.stage.lives if course.stage else 4
	cam = Vector2(maxf(640, pos.x + 180), pos.y - 200)
	trail.clear()
	bursts.clear()
	last_pickup = -1.0


func boss_position() -> Vector2:
	var pulse := boss_time * 1.75
	return Vector2(course.finish - 820 + 394 * cos(pulse), 720 - 72 - 225 * pow(cos(pulse), 2))


func encounter():
	boss_time += DT
	boss_flash = maxf(0, boss_flash - DT)
	var boss := boss_position()
	pos.x = clampf(pos.x, course.finish - 1340, course.finish - 300)
	if boss_flash <= 0 and invulnerable < 1.1 and boss.distance_to(pos - Vector2(0, 50)) < 114:
		if not grounded and pos.y < boss.y + 73:
			boss_hp -= 1
			boss_flash = 0.95
			burst(boss.lerp(pos - Vector2(0, 39), 0.42), Effect.BOSS if boss_hp else Effect.FINALE)
			vel.y = -960
			air_time = 0
			gliding = false
			cuttable = false
			cue.emit("hit")
			if boss_hp == 0:
				arena = false
				cue.emit("burst")
		else:
			hurt(boss.x)


func camera():
	var target := Vector2(pos.x + clampf(vel.x * 0.33, -260, 370), pos.y - 200)
	if run and not arena:
		target.x += signf(vel.x) * smoothstep(970, 1680, absf(vel.x)) * 88
	var surface := course.floor_y(pos.x)
	if not grounded:
		# Retain the landing line through ordinary jumps.
		target.y = minf(pos.y + 112, surface - 200)
		if vel.y > 0:
			target.y = minf(target.y + vel.y * 0.085, surface - 144)
	if arena:
		target = Vector2(course.finish - 820, 520)
	for ring in course.loops:
		var mix := 1.0 - smoothstep(ring.y + 40, ring.y + 510, absf(pos.x - ring.x))
		if mix > 0 and (grounded or ring_id >= 0):
			target = target.lerp(course.loop_center(ring), mix)
	cam.x = maxf(640, lerpf(cam.x, target.x, DT * 10))
	cam.y = lerpf(cam.y, target.y, DT * 7)
	cam.y = clampf(cam.y, pos.y - 346, pos.y + 200)


# Only simulation data is persisted. Paint, particles and sound are transient.
const STATE = [
	"local",
	"pos",
	"cam",
	"vel",
	"grounded",
	"facing",
	"angle",
	"elapsed",
	"time",
	"stride",
	"invulnerable",
	"rolling",
	"jump_start",
	"hearts",
	"collected",
	"broken",
	"opened",
	"powers",
	"air_spent",
	"air_time",
	"gliding",
	"pulled",
	"jump_buf",
	"coyote",
	"boosting",
	"revs",
	"dash_rolling",
	"started",
	"ring_id",
	"phase",
	"dock",
	"collapse",
	"jammed",
	"last_check",
	"checkpoint_flash",
	"spring_lock",
	"last_spring",
	"cuttable",
	"finished",
	"recover",
	"boss_hp",
	"boss_time",
	"boss_flash",
	"arena",
	"restarts"
]


func snapshot() -> Dictionary:
	var data := {"act": act, "revision": course.revision}
	if run:
		data.voyage = run
	for field in STATE:
		data[field] = get(field)
	return data.duplicate(true)


static func restore(data: Dictionary):
	if not data.get("act") is int or data.act < 1 or data.act > Journey.TOTAL:
		return null
	var revision = data.get("revision", 1)
	if not revision is int or revision < 1 or revision > Journey.revision(data.act):
		return null
	if not data.has("local"):
		data = data.duplicate()
		data.local = {}
	if data.has("boss_hp") and (not data.boss_hp is int or data.boss_hp < 0):
		return null
	var fresh = load("res://scripts/race.gd").new(int(data.act), data.has("voyage"), revision)
	if data.has("voyage"):
		if not data.voyage is Dictionary:
			return null
		for field in fresh.run:
			if typeof(data.voyage.get(field)) != typeof(fresh.run[field]):
				return null
		fresh.run = data.voyage.duplicate(true)
		for attribute in ["paint", "skates", "trail", "hero"]:
			if fresh.run[attribute] < 0 or fresh.run[attribute] > (2 if attribute == "hero" else 3):
				return null
	# Runs from before the power boxes start with every crate intact.
	if not data.has("powers"):
		for field in ["powers", "opened", "air_spent", "air_time", "gliding", "pulled"]:
			data[field] = fresh.get(field)
	# Older suspensions only marked regular, variable-height jumps.
	if not data.has("jump_start"):
		data["jump_start"] = data.get("time") if data.get("cuttable") and not data.get("grounded") else -1.0
	# Earlier saves used a continuous charge between zero and one.
	if not data.has("revs") and typeof(data.get("charge")) == TYPE_FLOAT:
		data["revs"] = roundi(clampf(data.charge, 0, 1) * MAX_REVS)
		data["dash_rolling"] = false
	for field in STATE:
		if typeof(data.get(field)) != typeof(fresh.get(field)):
			return null
		fresh.set(field, data[field])
	if fresh.boss_hp > (fresh.course.stage.lives if fresh.course.stage else 4):
		return null
	if fresh.revs < 0 or fresh.revs > MAX_REVS:
		return null
	for kind in fresh.powers:
		if typeof(kind) != TYPE_INT or kind < 0 or kind >= Power.DURATION.size():
			return null
		var expiry = fresh.powers[kind]
		if typeof(expiry) != TYPE_FLOAT or not is_finite(expiry) or expiry > fresh.time + Power.DURATION[kind]:
			return null
	if not is_finite(fresh.air_time) or fresh.air_time < 0 or fresh.air_time > AIR_TIME:
		return null
	for i in fresh.pulled:
		if typeof(i) != TYPE_INT or i < 0 or i >= fresh.course.stones.size():
			return null
		if typeof(fresh.pulled[i]) != TYPE_VECTOR2 or not fresh.pulled[i].is_finite():
			return null
	if fresh.dock >= fresh.course.ledges.size() or fresh.ring_id >= fresh.course.loops.size():
		return null
	for i in fresh.collapse:
		if (
			typeof(i) != TYPE_INT
			or not fresh.course.bridges.get(i, false)
			or typeof(fresh.collapse[i]) != TYPE_FLOAT
		):
			return null
	return fresh
