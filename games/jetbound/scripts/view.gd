extends "res://scripts/harbor.gd"
const SKY = preload("res://art/lagoon.png")
const ISLET = preload("res://art/islet.svg")
const BALLOON = preload("res://art/balloon.svg")
const DUSK = preload("res://art/strait.png")
const SPRING = preload("res://art/spring.svg")
const RAY = preload("res://art/ray.svg")
const FIN = preload("res://art/fin.svg")
const SAIL = preload("res://art/sail.svg")
const FACE = preload("res://art/helmet.svg")
const EAR = preload("res://art/ear.svg")
const BOOT = preload("res://art/boot.svg")
const CRAWLER = preload("res://art/crawler.svg")
const PAD = preload("res://art/pad.svg")
const DISC = preload("res://art/disc.tres")
const CORAL = Color("ff3829")
const TEAL = Color("00e8ff")

const Crew = preload("res://scripts/deluxe/couriers.gd")
var world
var detail
var span := Vector2i(-1, -1)
var on_screen: Array = []
var backdrop: Texture2D
var ground: Texture2D = BANK
const BANK_CHUNK := 512
const BANK_STEP := 16
var banks: Dictionary[int, ArrayMesh] = {}
var light_scenery := false:
	set(value):
		light_scenery = value
		aa = not value


func dot(p: Vector2, radius: float, color: Color):
	# A shared feathered disc batches the small circles in flowers, spray
	# and rivets. Keep large silhouettes and the separate HUD sharp.
	if radius > 44:
		super.dot(p, radius, color)
	elif radius > 0:
		sprite(DISC, p, Vector2.ONE * (2.0 * radius / 0.96), color)


func set_course():
	banks.clear()
	light_scenery = false
	world = null
	ground = BANK
	backdrop = null
	span = Vector2i(-1, -1)
	detail = null
	if r.run:
		detail = preload("res://scripts/deluxe/scenery.gd").new()
		detail.setup(self)
	if r.course.stage and r.act != 21:
		backdrop = Race.Journey.sky(r.act)
		world = detail if r.act > 30 else load("res://scripts/sets/%s.gd" % Race.Journey.info(r.act)[3]).new()
		world.setup(self)
		if r.act in range(22, 31) and r.course.stage.mechanism:
			world.s = r.course.stage.mechanism
		ground = world.bank


func _draw():
	size = get_viewport_rect().size
	origin = r.cam - size / 2
	if detail and r.run.get("shake", true) and r.shake > 0 and not r.run.quiet:
		origin += Vector2(sin(r.time * 120), cos(r.time * 77)) * 23 * r.shake
	tide_time = r.time
	evening = r.act == 2
	sunlight = SUNSET if evening else Color.WHITE
	if world:
		sunlight = world.shade
		world.background()
	else:
		sky()
	if detail:
		detail.begin()
		if r.run.contrast:
			draw_rect(Rect2(Vector2.ZERO, size), Color("0818418a"))
	bank()
	if not light_scenery:
		if world:
			world.drift()
		else:
			petals(size.x, r.cam)
	bursts()
	track()
	if detail:
		detail.details()
	objects()
	power_boxes()
	if detail and r.run.gift:
		detail.bird(r.pos - origin - Vector2(r.facing * 107, 119 + 14 * cos(r.time * 6)), 0.82, false)
	if not r.echo.is_empty():
		Crew.ghost(self, r, origin)
	runner()


func sky():
	var h := maxf(size.y + 390, size.x / 2)
	var t := clampf(r.cam.x / r.course.finish, 0, 1)
	var at := Vector2(
		size.x / 2 + (h * 2 - size.x) * (0.012 - t * 0.45),
		size.y / 2 - clampf((r.cam.y - 480) * 0.13, -115, 115) - 86
	)
	sprite(SKY if r.act == 1 else DUSK, at, Vector2(h * 2, h))
	skylight(at, h)
	if not light_scenery:
		glints(at.y + h * (0.16 if evening else 0.14), r.cam.x, size.x)
	for i in 4:
		var x := fposmod(i * 711 - r.cam.x * 0.19 + r.time * 48, 2860) - 200
		if x < -16 or x > size.x + 78:
			continue
		var y := 205 + sin(i * 13.0) * 85 + cos(r.time + i) * 17
		for j in 3:
			var p := Vector2(x - j * 31, y + abs(j - 1) * 17)
			var w := sin(r.time * 4 + i + j) * 7
			line(
				[p + Vector2(-13, w), p + Vector2(-6, -3), p, p + Vector2(6, -4), p + Vector2(14, w)],
				Color("fbffff"),
				2.4
			)
	# Wind stations pass in front of the islands but behind the running surface.
	var offset := r.cam.x * 0.4 - size.x / 2
	for i in range(floori(offset / 1560), ceili((offset + size.x) / 1560) + 1):
		var x := i * 1560 - offset - 180
		if i == 1 and r.act == 1:
			x -= 364
		elif i == 2 and r.act == 1:
			x += 304
		if i == 0 and r.act == 1:
			x -= 135
		if x < -420 or x > size.x + 420:
			continue
		var y := 336 + 80 * sin(i * 4.3) - (r.cam.y - 480) * 0.45
		if r.act == 2:
			sprite(
				BALLOON,
				Vector2(x + 160, y - 57 + sin(r.time * 0.89) * 13),
				Vector2(231, 296) * (1.14 + 0.3 * sin(i))
			)
			sprite(BALLOON, Vector2(x - 108, y + 21 + sin(r.time) * 23), Vector2(132, 174))
		else:
			mill(Vector2(x, y), 0.91 + 0.11 * sin(i * 7.0), i)
			sprite(ISLET, Vector2(x, y + 358), Vector2(483, 367))
	# Low hanging shelves at a second depth, drifting against the far coast.
	var shift := r.cam.x * 0.26 - size.x / 2
	for i in range(floori(shift / 1020) - 1, ceili((shift + size.x) / 1020) + 1):
		var x := i * 1020 - shift + 510
		var y := 441 + 128 * cos(i * 1.762) - (r.cam.y - 480) * 0.29
		var k := 0.49 + 0.16 * sin(i * 7.21)
		if i > 0 and x > -182 and x < size.x + 182:
			sprite(
				ISLET, Vector2(x, y), Vector2(392, 298) * k, Color("ffbcaedb") if r.act == 2 else Color("d7ffffdc")
			)


func mill(p: Vector2, k: float, i: int):
	draw_set_transform(p, 0, Vector2.ONE * k)
	polygon([Vector2(-35, 2), Vector2(35, 2), Vector2(68, 342), Vector2(-62, 342)], Color("90b6cf"))
	polygon([Vector2(-35, 2), Vector2(12, 2), Vector2(4, 342), Vector2(-62, 342)], Color("fff4d0"))
	for j in 12:
		var v := Vector2(-33 + (j * 31) % 68, 36 + j * 21)
		draw_rect(Rect2(v, Vector2(13, 7)), Color(0.83, 0.49, 0.27, 0.35))
	for j in 3:
		var y := 47 + j * 83
		draw_rect(Rect2(-21, y, 16, 34), Color("557899"))
		dot(Vector2(-13, y), 8, Color("557899"))
		draw_rect(Rect2(-15, y, 3, 38), Color("f8d7a7"))
		draw_rect(Rect2(-21, y + 14, 16, 3), Color("f8d7a7"))
		draw_rect(Rect2(-24, y + 37, 23, 6), Color("e47558"))
	polygon(
		[Vector2(-55, 18), Vector2(-45, -27), Vector2(0, -91), Vector2(49, -27), Vector2(55, 18)], Color("d94939")
	)
	polygon([Vector2(-55, 18), Vector2(-45, -27), Vector2(0, -91), Vector2(-5, 9)], Color("ff8a50"))
	for j in 4:
		draw_set_transform(p, r.time * 0.62 + i * 2.1 + PI * (j / 2.0 + 0.1), Vector2.ONE * k)
		sprite(SAIL, Vector2(-22, -110), Vector2(114, 235), Color("ffbdac") if r.act == 2 else Color.WHITE)
	draw_set_transform(p)
	dot(Vector2.ZERO, 24, Color("a64633"))
	dot(Vector2.ZERO, 19, GOLD)
	dot(Vector2.ZERO, 10, WHITE)
	halo(Vector2.ZERO, 75, Color("fff4a67a"))
	glint(Vector2(-7, -7), 26 * pow(maxf(0, sin(r.time * 2.48 + i)), 6), WHITE, -0.19)
	draw_set_transform(Vector2.ZERO)


# The wheel path is static. Reuse a mesh per visible stretch of coast, leaving
# the same 16-unit holes for water. Cache empty stretches too.
func build_bank(start: int) -> ArrayMesh:
	var vertices := PackedVector2Array()
	var uv := PackedVector2Array()
	var faces := PackedInt32Array()
	for x in range(start, start + BANK_CHUNK + BANK_STEP, BANK_STEP):
		var a := Vector2(x, r.course.floor_y(x))
		var u := x / 1024.0
		var i := vertices.size()
		vertices.append(a)
		vertices.append(a + Vector2(0, 1024))
		uv.append(Vector2(u, 0.0006))
		uv.append(Vector2(u, 0.9994))
		if x < start + BANK_CHUNK and not r.course.water(x):
			faces.append_array([i, i + 2, i + 3, i, i + 3, i + 1])
	if faces.is_empty():
		return null
	var channels := []
	channels.resize(Mesh.ARRAY_MAX)
	channels[Mesh.ARRAY_VERTEX] = vertices
	channels[Mesh.ARRAY_TEX_UV] = uv
	channels[Mesh.ARRAY_INDEX] = faces
	var mesh := ArrayMesh.new()
	mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, channels)
	return mesh


func bank():
	var terrain := r.course
	for i in terrain.loops.size():
		var ring := terrain.loops[i]
		if visible_x(ring.x, ring.y * 2.7):
			if world:
				world.arch(terrain.loop_center(ring) - origin, ring, i)
			else:
				arch(terrain.loop_center(ring) - origin, ring, i)
	for i in range(floori((origin.x - 360) / 261), ceili((origin.x + size.x + 360) / 261) + 1):
		var x := 107 + i * 261 + sin(i * 8.0) * 101
		if i == 1 or i % 4 == 3 or terrain.water(x) or crowded(x):
			continue
		if light_scenery and i % 2:
			continue
		var p := Vector2(x, terrain.floor_y(x) + 11) - origin
		var k := 0.93 + cos(i * 1.74) * 0.32
		if world:
			world.plant(p, i, k, x)
			continue
		if i % 7 == 0 and i != 0:
			plant(PALM, p, Vector2(304, 316) * k, x, -0.2, 0.42)
		garden(p, k, i, terrain.slope(x) * 0.37)
		if i % 3 == 0 and i >= 0 and not r.arena:
			butterfly(p + Vector2(54, -129) * k, i, absf(x - r.pos.x))
	var start := floori(origin.x / BANK_CHUNK) * BANK_CHUNK
	for x in range(start, ceili(origin.x + size.x), BANK_CHUNK):
		if not banks.has(x):
			banks[x] = build_bank(x)
		var mesh := banks[x]
		if not mesh:
			continue
		draw_mesh(mesh, ground, Transform2D(0, -origin), sunlight)
		if mesh.get_aabb().position.y + 1024 < origin.y + size.y:
			draw_mesh(mesh, null, Transform2D(0, Vector2(0, 1024) - origin), Color("0c1834"))

	if (world and not world.grass) or light_scenery:
		return
	# Loose tufts flutter on the edge and bend away from passing skates.
	for i in range(floori(origin.x / 106) - 1, ceili((origin.x + size.x) / 106) + 1):
		var x := i * 106 + 31 * sin(i * 3.7)
		if terrain.water(x):
			continue
		var p := Vector2(x, terrain.floor_y(x)) - origin
		var wake := (
			(1.0 - smoothstep(0, 125, absf(x - r.pos.x))) * clampf(r.vel.x / 900.0, -1, 1) if r.grounded else 0.0
		)
		draw_set_transform(p, terrain.slope(x))
		for j in 4:
			var base := Vector2((j - 2) * 6, 3)
			var h := 10 + 7 * cos(i + j * 16.1)
			var sway := (j - 2) * 3 + 77 * breeze(x) + wake * h
			polygon(
				[base - Vector2(6, 0), base + Vector2(sway, -h), base + Vector2(7, 0)],
				Color("96e32e" if j % 2 == 0 else "c0fa40") * sunlight
			)
		draw_set_transform(Vector2.ZERO)


func objects():
	var c := r.course
	for x in c.pads:
		if not visible_x(x, 100):
			continue
		draw_set_transform(Vector2(x, c.floor_y(x)) - origin, c.slope(x))
		draw_rect(Rect2(-63, -1, 128, 8), Color("254139"))
		sprite(PAD, Vector2(0, -20), Vector2(147, 50))
	draw_set_transform(Vector2.ZERO)
	# Each bucket contains three 512-unit cells. Reuse a disjoint
	# cover of the camera until either edge crosses a cell boundary.
	var limits := Vector2i(floori((origin.x - 76) / 512), floori((origin.x + size.x + 76) / 512))
	if limits != span:
		span = limits
		on_screen.clear()
		for cell in range(span.x, span.y + 1, 3):
			on_screen.append_array(c.nearby.get(cell + 1, []))
	var drawn := on_screen
	if r.pulled:
		drawn = on_screen.duplicate()
		for j in r.pulled:
			if not drawn.has(j):
				drawn.append(j)
	for i in drawn:
		var p: Vector2 = r.pulled.get(i, c.stones[i]) - origin
		if p.x < -75 or p.x > size.x + 75 or r.collected.has(i):
			continue
		if r.pulled.has(i):
			var tail := (p - (r.pos - origin - Vector2(0, 47))).normalized()
			line([p, p + tail * 62], Color("f62283c4"), 10)
			line([p, p + tail * 56], WHITE, 4)
		sunstone(p, i)
	for i in c.bots.size():
		if r.broken.has(i):
			continue
		var bot := c.bots[i]
		if world and not visible_x(bot.x, 550):
			continue
		if not c.stage and not visible_x(bot.x, 350 + absf(bot.y)):
			continue
		var p := c.bot_pos(i, r.time) - origin
		if p.x < -350 or p.x > size.x + 350:
			continue
		if world:
			world.foe(p, i)
			continue
		if c.bots[i].z > 0:
			ray(p, 0.43, i, false)
			continue
		draw_set_transform(p + Vector2(0, 37), c.slope(p.x + origin.x), Vector2(1, 0.17))
		dot(Vector2.ZERO, 47, Color(0.03, 0.1, 0.18, 0.37))
		draw_set_transform(p, c.slope(p.x + origin.x))
		for j in 3:
			var x := j * 26 - 22
			var foot := Vector2(x - 9 + sin(r.time * 12 + j * 4) * 7, 37)
			line([Vector2(x, 15), Vector2(x + 6, 29), foot], INK, 10)
			line([Vector2(x, 15), Vector2(x + 6, 29), foot], Color("977edd"), 4)
		sprite(CRAWLER, Vector2(0, sin(r.time * 12) * 2), Vector2(109, 74))
	draw_set_transform(Vector2.ZERO)


func runner():
	var t := r.time if r.started else maxf(r.ready_time, r.time)
	var p := r.pos - origin
	var speed := clampf(absf(r.vel.x) / 830, 0, 1)
	var d := Vector2(r.facing, 1)
	var tilt := r.angle
	var jacket: Color = Crew.PAINT[r.run.paint] if r.run else Crew.PAINT[0]
	var boot: Color = Crew.SKATE[r.run.get("skates", 0)] if r.run else Color.WHITE
	if detail:
		detail.player_fx(p)
		if r.grounded:
			d.y -= maxf(0, 1 - absf(t - r.run.land - 0.048) * 13) * 0.18
			if r.horizontal * r.vel.x < -240:
				tilt -= r.facing * 0.28
			if r.run.idle > 2.1:
				tilt += sin(t * 3.8) * 0.095
			if r.dock < 0 and speed < 0.3 and r.course.water(r.pos.x + r.facing * 31):
				tilt += r.facing * (0.29 + sin(t * 22) * 0.11)
	if r.recover > 0:
		tilt += (0.55 - r.recover) * 12
	if r.grounded:
		draw_set_transform(p, tilt, Vector2(1, 0.24))
		dot(Vector2.ZERO, 45, Color(0.04, 0.08, 0.15, 0.4))
	draw_set_transform(Vector2.ZERO)
	wheel_light()
	wake()
	if r.powers.has(Power.GUARD):
		sun_guard(p + Vector2(0, -52).rotated(tilt))
	if r.gliding and (not detail or r.run.hero != 1):
		glider(p - Vector2(0, 44))
	if r.grounded and r.powers.has(Power.TIDE) and r.course.water(r.pos.x):
		spray(p)
	if r.air_time > 0:
		var center := p - Vector2(0, 39)
		for i in 3:
			var q := center - Vector2(r.facing * (57 + i * 37), 0)
			var v := Vector2(r.facing * 32, 0)
			line([q - Vector2(0, 43), q + v, q + Vector2(0, 43)], Color("099fe1"), 14)
			line([q - Vector2(0, 43), q + v, q + Vector2(0, 43)], WHITE, 7)
	if r.boosting > 0:
		draw_set_transform(p, tilt, d)
		for i in 4:
			var x := fmod(t * 1200 + i * 43, 185)
			var y := i * 19 - 67
			line([Vector2(-x - 72, y), Vector2(-x - 18, y)], Color(1, 1, 0.72, 0.72), 3)
		draw_set_transform(Vector2.ZERO)
	if (
		(not r.run or not r.run.quiet)
		and r.invulnerable > 0
		and r.air_time <= 0
		and not r.powers.has(Power.GUARD)
		and int(t * 14) % 2 == 0
	):
		return
	if (
		detail
		and r.run.hero > 0
		and (not r.rolling or r.gliding or r.run.dive)
		and (r.jump_start < 0 or r.gliding or r.run.dive)
	):
		var pitch := r.facing * (0.47 if r.run.dive else clampf(r.vel.y * 0.00026, -0.36, 0.28))
		Crew.pilot(
			self,
			r.run,
			p - Vector2(0, 58 + sin(t * 8) * 6).rotated(tilt),
			pitch + tilt,
			r.facing,
			t,
			0.52,
			r.run.dive
		)
		return
	if r.rolling or r.jump_start >= 0:
		var pivot := p + Vector2(0, -39).rotated(tilt)
		var spin := r.stride * 1.6
		if r.jump_start >= 0:
			# A standing jump still spins, even at the apex.
			spin = (t - r.jump_start) * 20.0 * r.facing
		spin_light(pivot, spin)
		draw_set_transform(pivot, spin, d)
		dot(Vector2.ZERO, 40, INK)
		dot(Vector2.ZERO, 35, CORAL)
		if detail and r.run.hero == 1:
			sprite(RAY, Vector2.ZERO, Vector2(88, 69))
		elif detail and r.run.hero == 2:
			dot(Vector2.ZERO, 36, GOLD)
			dot(Vector2.ZERO, 25, INK)
			for i in [-1, 1]:
				dot(Vector2(i * 11, 0), 6, TEAL)
		else:
			sprite(FACE, Vector2.ZERO, Vector2(70, 57))
		for i in 3:
			draw_arc(Vector2.ZERO, 42, i * 2.1, i * 2.1 + 1.5, 22, WHITE, 5, true)
		draw_set_transform(Vector2.ZERO)
		if r.grounded and r.vel.x == 0 and r.ring_id < 0 and (not r.arena or r.revs > 0):
			dash_meter(pivot)
		return
	var bounce := cos(r.stride * 2) * 4 * speed + sin(t * 4) * 1.7
	var core := Vector2(speed * 8, -41 + bounce)
	draw_set_transform(p, tilt, d)
	var tail := core - Vector2(12, 9)
	var l := (34 + speed * 55) * (0.66 if Race.Journey.level(r.act) >= 6 else 1.0)
	var sash: PackedVector2Array = [
		tail,
		tail - Vector2(l * 0.35, 7),
		tail - Vector2(l * 0.7, 3 + sin(t * 14) * 6),
		tail - Vector2(l, cos(t * 12) * 11 + speed * 24 - 12)
	]
	line(sash, INK, 17)
	line(sash, jacket if detail and r.run.paint > 0 else CORAL, 11)
	dot(core + Vector2(-22, 14), 12, INK)
	dot(core + Vector2(-22, 14), 8, WHITE)
	for i: int in [-1, 1]:
		var swing := i * speed * sin(r.stride)
		var foot := Vector2(i * 11 + swing * 27, -10 - maxf(0, i * cos(r.stride)) * speed * 18)
		if not r.grounded:
			foot = Vector2(i * 23, -25 + i * 8)
		var knee := (core + foot) / 2 + Vector2(9, 0)
		line([core, knee, foot], INK, 14)
		line([core, knee, foot], Color("1e70bc"), 7)
		if speed > 0.7 and r.grounded:
			var exhaust := foot + Vector2(-16, 4)
			var jet := Vector2(-speed * (41 + 9 * sin(t * 47 + i) + r.boosting * 43), -3)
			halo(exhaust, 29, Color("3effffc6"))
			polygon([exhaust + Vector2(0, -8), exhaust + jet, exhaust + Vector2(0, 6)], TEAL)
			polygon([exhaust + Vector2(0, -6), exhaust + jet * 0.83, exhaust + Vector2(0, 4)], WHITE)
		sprite(BOOT, foot, Vector2(40, 23), boot if i == 1 else boot * Color("afbbdb"))
	dot(core, 22, INK)
	dot(core, 17, jacket)
	dot(core + Vector2(6, 3), 11, WHITE)
	var hand := core + Vector2(-21 - speed * 9, -sin(r.stride) * speed * 9 + 8)
	line([core, hand], INK, 16)
	dot(hand, 12, INK)
	dot(hand, 8, WHITE)
	line([core + Vector2(-17, -10), core + Vector2(6, -10)], CORAL, 10)
	var head := core + Vector2(6 + speed * 9, -34)
	for i in 2:
		var base := head + Vector2(-12 + i * 16, -14)
		draw_set_transform(
			p + (base * d).rotated(tilt),
			tilt + r.facing * ((0.72 + i * 0.46) * (1 - speed * 0.78) + 0.09 * sin(t * 9 + i)),
			d
		)
		sprite(EAR, Vector2(-29, 0), Vector2(68, 30), Color.WHITE if i == 0 else Color("dfc7da"))
	draw_set_transform(p, tilt, d)
	sprite(FACE, head, Vector2(84, 70))
	var shine := pow(maxf(0.0, cos(t * 2.93)), 21)
	glint(head + Vector2(-11 + 12 * sin(t * 2.93), -26), 15 * shine, Color.WHITE, 0.3)
	draw_set_transform(Vector2.ZERO)


func crowded(x: float) -> bool:
	for group in [r.course.gates, r.course.spikes, r.course.vents]:
		for obstruction in group:
			if absf(obstruction - x) < 193:
				return true
	for box in r.course.boxes:
		if absf(box.base.x - x) < 122:
			return true
	for ring in r.course.loops:
		if absf(x - ring.x) < ring.y * 1.94:
			return true
	for b in r.course.bots:
		if absf(x - b.x) < 145:
			return true
	for s in r.course.springs:
		if absf(x - s) < 100:
			return true
	return false


func visible_x(x: float, margin: float) -> bool:
	return x > origin.x - margin and x < origin.x + size.x + margin


func track():
	var c := r.course
	for x in c.spikes:
		if visible_x(x, 135):
			reef(Vector2(x, c.floor_y(x)) - origin, c.slope(x))
	for x in c.vents:
		if visible_x(x, 114):
			blowhole(Vector2(x, c.floor_y(x)) - origin, x)
	for start in c.forks:
		var x := start - 504
		if visible_x(x, 90):
			split_sign(Vector2(x, c.floor_y(x)) - origin)
	for g in c.gaps:
		if g.x - origin.x < size.x + 290 and g.y - origin.x > -80:
			var end := Vector2(g.x, c.floor_y(g.x)) - origin
			var w := g.y - g.x
			if not world or not world.water(end, w):
				inlet(end, w, r.powers.has(Power.TIDE))
			for x in [g.x - 122, g.x - 230]:
				var a := Vector2(x, c.floor_y(x) + 35) - origin
				line([a + Vector2(-29, 12), a + Vector2(0, -11), a + Vector2(29, 12)], INK, 20)
				line([a + Vector2(-29, 12), a + Vector2(0, -11), a + Vector2(29, 12)], GOLD, 11)
	for x in c.gates:
		if visible_x(x, 180):
			if not world or not world.gate(Vector2(x, c.floor_y(x)) - origin):
				sluice(Vector2(x, c.floor_y(x)) - origin)
	for i in c.ledges.size():
		var l := c.ledges[i]
		var special: bool = c.stage != null and c.stage.devices.has(i)
		# Ring switches precede their stair by up to 731 units. Moving
		# cars can extend past the end of their rest position.
		if (
			l.x + l.z - origin.x < (-237 if special else -70)
			or l.x - origin.x > size.x + (920 if special else 70)
			or c.roofs.has(i)
		):
			continue
		if special:
			if r.act > 20 and c.stage.devices[i].kind in ["ferry", "swell"]:
				detail.moving(i)
			else:
				world.device(i)
			continue
		if c.bridges.has(i):
			if not world or not world.platform(i):
				jetty(i)
			if c.boosts.has(i):
				sprite(PAD, Vector2(c.boosts[i], l.y - 20) - origin, Vector2(147, 50))
		else:
			shelf(Vector2(l.x, l.y) - origin, l.z, int(l.x / 100))
	for i in c.springs.size():
		var x := c.springs[i]
		if not visible_x(x, 100):
			continue
		var h := 61.0
		if r.last_spring == i and r.spring_lock > 0:
			h += sin((0.42 - r.spring_lock) * 23) * r.spring_lock * 72
		draw_set_transform(Vector2(x, c.floor_y(x)) - origin, c.slope(x))
		draw_rect(Rect2(-43, -3, 86, 10), Color("254139"))
		sprite(SPRING, Vector2(0, -h / 2), Vector2(98, h))
	draw_set_transform(Vector2.ZERO)
	for x in c.checks:
		if visible_x(x, 140):
			var pole := Vector2(x, c.floor_y(x)) - origin
			if detail and r.run.safe:
				detail.bird(pole - Vector2(0, 218), 0.76, true)
			flag(pole, r.last_check >= x)
	if visible_x(c.finish, 300) and not r.arena:
		goal(Vector2(c.finish, c.floor_y(c.finish)) - origin)
	if world:
		world.extra()
	if r.arena and r.act > 20:
		detail.guardian()
	elif r.arena and world:
		world.boss()
	elif r.arena:
		var p := r.boss_position() - origin
		var floor_pos := Vector2(p.x, 720 - origin.y)
		line([floor_pos - Vector2(72, 0), floor_pos + Vector2(72, 0)], Color(0.1, 0, 0.2, 0.4), 12)
		ray(p, 1, 0, true)


func flag(p: Vector2, active: bool):
	draw_set_transform(p)
	line([Vector2(0, 4), Vector2(0, -188)], INK, 15)
	line([Vector2(0, 4), Vector2(0, -188)], WHITE, 6)
	var y := -155 if active else -115
	var tip := Vector2(98, y + 9 * sin(r.time * 6))
	polygon([Vector2(0, y - 28), tip, Vector2(0, y + 32)], INK)
	polygon([Vector2(6, y - 21), tip - Vector2(13, 0), Vector2(6, y + 24)], TEAL if active else CORAL)
	dot(Vector2(0, -192), 17, INK)
	dot(Vector2(0, -192), 12, GOLD if not active else TEAL)
	halo(Vector2(0, -192), 47, Color("42ffe383") if active else Color("ffb52baf"))
	glint(Vector2(-5, -198), 12 + 7 * sin(r.time * 6.1), Color.WHITE, -0.14)
	draw_set_transform(Vector2.ZERO)


func goal(p: Vector2):
	draw_set_transform(p)
	for x in [-91, 91]:
		draw_rect(Rect2(x - 9, -315, 18, 322), INK)
		draw_rect(Rect2(x - 6, -312, 9, 313), GOLD)
		dot(Vector2(x, -320), 17, INK)
		dot(Vector2(x, -320), 11, CORAL)
	draw_rect(Rect2(-121, -294, 242, 90), INK)
	for i in 12:
		draw_rect(Rect2(-120 + i * 20, -245 + (i % 2) * 20, 20, 20), WHITE)
	label("FINISH", 0, -253, 36, GOLD, F, true)
	sprite(FIN, Vector2(85, -337), Vector2(94, 51))
	halo(Vector2(0, -333), 149, Color("ffe4599c"))
	sprite(STAR, Vector2(0, -333), Vector2(91, 95))
	glint(Vector2(-15, -353), 29 + sin(r.time * 5) * 12, Color.WHITE, -0.22)
	for i in 8:
		var a := r.time * 2 + i * TAU / 8
		glint(Vector2(63 * cos(a), -333 + 54 * sin(a)), 8 + 5 * sin(3 * a), WHITE, a)
	draw_set_transform(Vector2.ZERO)


func ray(p: Vector2, k: float, i: int, boss: bool):
	var flip := signf(sin(r.boss_time * 1.75)) if boss else -signf(cos(r.time * 1.9 + i))
	if flip == 0:
		flip = 1
	var d := Vector2(flip * k, k)
	var flap := sin(r.time * (8 if boss else 19)) * 0.35
	draw_set_transform(p, 0, d)
	var stream := 45 + sin(r.time * 27) * 16
	polygon([Vector2(98, 4), Vector2(145 + stream, 15), Vector2(95, 30)], TEAL)
	sprite(
		RAY,
		Vector2.ZERO,
		Vector2(300, 200),
		Color(2, 1.8, 1.6) if boss and r.boss_flash > 0 and int(r.time * 14) % 2 == 0 else Color.WHITE
	)
	draw_set_transform(p + Vector2(13, -8) * d, flap * flip, d)
	sprite(FIN, Vector2(48, -19), Vector2(119, 61))
	draw_set_transform(Vector2.ZERO)
