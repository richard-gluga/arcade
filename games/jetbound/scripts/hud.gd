extends "res://scripts/ink.gd"
const Journey = preload("res://scripts/journey.gd")
const Race = preload("res://scripts/race.gd")
const Power = preload("res://scripts/powers.gd")
var r: Race
const NAVY = Color("112245")
const MINT = Color("41ffe1")


func panel(x: float, y: float, w: float, h: float, c: Color):
	draw_primitive([Vector2(x + 12, y), Vector2(x + w, y), Vector2(x + w - 12, y + h), Vector2(x, y + h)], [c], [])


func stamp(t: float) -> String:
	return "%02d:%02d.%02d" % [int(t / 60), int(t) % 60, int(t * 100) % 100]


func _draw():
	var size := get_viewport_rect().size
	if shell and (paused or r.finished):
		return
	var factor := 1.13 if large else 1.0
	draw_set_transform((size - Vector2(1280, 960)) / 2)
	panel(34, 36, 409, 64, NAVY)
	panel(35, 31, 408, 63, WHITE)
	panel(39, 34, 400, 57, NAVY)
	for i in 3:
		var p := Vector2(76 + i * 38, 62)
		var c := Color("ff4860") if i < r.hearts else Color("38416c")
		dot(p - Vector2(7, 5), 8.4, c)
		dot(p + Vector2(7, -5), 8.4, c)
		polygon([p + Vector2(-15, -2), p + Vector2(15, -2), p + Vector2(0, 14)], c)
		if i < r.hearts:
			dot(p - Vector2(8, 7), 3, Color("ffbcc6"))
	var pickup := maxf(0, 1 - (r.time - r.last_pickup) / 0.18)
	if pickup > 0:
		halo(Vector2(198, 63), 38, Color(1, 0.73, 0.2, 0.8 * pickup))
	sprite(STAR, Vector2(198, 63), Vector2(36, 39) * (1 + pickup * 0.18))
	glint(Vector2(191, 51), 15 * pickup, Color.WHITE, pickup)
	label("%03d" % r.collected.size(), 220, 73, int(31 * factor), GOLD)
	line([Vector2(293, 45), Vector2(285, 79)], Color("43678c"), 3)
	label(stamp(r.elapsed), 299, 73, int(29 * factor))
	panel(950, 35, 302, 64, NAVY)
	panel(950, 30, 303, 64, WHITE)
	panel(954, 33, 295, 58, NAVY)
	panel(1161, 33, 88, 58, GOLD)
	var text_size := mini(
		32, int(32.0 * 184 / maxf(1, F.get_string_size(r.course.title, HORIZONTAL_ALIGNMENT_LEFT, -1, 32).x))
	)
	label(r.course.title, 1060, 71, text_size, WHITE, F, true)
	label(
		("%d-%d" % [Journey.level(r.act), Journey.ordinal(r.act)]) if r.run else "%02d" % r.act,
		1204,
		75,
		38,
		NAVY,
		F,
		true
	)
	panel(959, 98, 271, 11, NAVY)
	panel(963, 100, 16 + 247 * clampf(r.pos.x / r.course.finish, 0, 1), 7, MINT)
	if r.arena:
		panel(478, 32, 327, 64, NAVY)
		var nameplate := Journey.boss(r.act)
		var count: int = r.course.stage.lives if r.course.stage else 4
		var hp_x := 787 - count * 28
		var font_size := mini(25, int(24 * (hp_x - 503) / maxf(1, F.get_string_size(nameplate, 0, -1, 24).x)))
		label(nameplate, 490, 72, font_size)
		for i in r.course.stage.lives if r.course.stage else 4:
			panel(hp_x + 28 * i, 50, 25, 26, Color("ff525d") if r.boss_hp > i else Color("38416c"))
		if r.run or r.course.stage:
			var task: String = r.course.stage.hint(r) if r.course.stage else "Jump onto Gale during a dive"
			if r.run and r.run.beat > 0:
				task = ["JUMP the wave", "ROLL below the wave", "MOVE to either side"][r.Skills.pattern(r)]
			if task != "":
				panel(431, 104, 418, 42, NAVY)
				label(task, 640, 134, 24, MINT, F, true)
	elif r.checkpoint_flash > 0 and not guidance():
		panel(504, 34, 272, 57, NAVY)
		label(
			"BIRD HOME" if r.run and r.run.safe and r.time - r.run.save < 1.49 else "CHECKPOINT",
			640,
			74,
			29,
			MINT,
			F,
			true
		)
	if not r.powers.is_empty() and not r.finished and not paused:
		power_strip()
	if r.run:
		deluxe_hud()
	if r.recover > 0:
		draw_rect(Rect2((Vector2(1280, 960) - size) / 2, size), Color(0.04, 0.07, 0.16, 1 - r.recover / 0.55))
	if paused or r.finished:
		draw_rect(Rect2((Vector2(1280, 960) - size) / 2, size), Color(0.04, 0.06, 0.17, 0.6))
		if r.finished:
			confetti(size)
		card()
	elif r.jammed and r.grounded:
		panel(434, 849, 412, 60, NAVY)
		label("Hold Down and move to roll", 640, 889, 27, MINT, SMALL, true)
	elif not r.started and maxf(r.time, r.ready_time) > 2:
		panel(312, 847, 656, 59, NAVY)
		var hints := (
			"D-PAD   Run      SOUTH   Jump      DOWN   Roll      START   Pause"
			if Input.get_connected_joypads()
			else "ARROWS   Run      SPACE   Jump      DOWN   Roll      ESC   Pause"
		)
		label(hints, 640, 885, 22, WHITE, SMALL, true)
		panel(364, 907, 552, 40, NAVY)
		label("Spin dash   Hold Down + tap Jump, then release Down", 640, 935, 21, MINT, SMALL, true)


func guidance() -> bool:
	if r.gate_in_view():
		return true
	return r.act > 20 and (r.course.stage.chase_at(r) >= 0 or not r.course.stage.lesson(r).is_empty())


func power_strip():
	var factor := 1.13 if large else 1.0
	var active := r.powers.keys()
	var x := 73
	active.reverse()
	for kind: int in active:
		var left: float = r.powers[kind] - r.time
		var tint: Color = Power.TINT[kind]
		var p := Vector2(x, 146)
		if x == 73:
			panel(68, 111, 260, 73, NAVY)
			var hint: String = Power.HINT[kind]
			if kind == Power.DASH and r.air_spent:
				hint = "Land to recharge"
			label(Power.LABEL[kind], 118, 141, 26, tint)
			label("%ds" % ceili(left), 284, 141, 24, WHITE, F, true)
			label(hint, 118, 169, int(20 * factor), WHITE, SMALL)
			x += 221
		if active.find(kind) > 0:
			p = Vector2(73 + 78 * (active.find(kind) - 1), 225)
		dot(p, 38, NAVY)
		draw_arc(p, 32, -PI * 0.5, PI * 1.5, 48, Color("395272"), 5, true)
		if left > 0.01:
			draw_arc(p, 32, -PI * 0.5, -PI * 0.5 + TAU * left / Power.DURATION[kind], 48, tint, 5, true)
		emblem(kind, p, 51)
		x += 78


var large := false
var shell := false
var best: Array[float] = []
var destination := 1


func _init():
	best.resize(Journey.COUNT)
	best.fill(0.0)


var paused := false
var sound := true
var selected := 0


func options() -> Array:
	return [
		"Resume",
		"Retry checkpoint",
		"Restart act",
		"<  %02d   %s  >" % [destination, Journey.title(destination)],
		"Audio    " + ("On" if sound else "Off"),
		"Save and quit"
	]


func card():
	var complete := r.finished
	var start := 206 if complete else 137
	var h := 520 if complete else 688
	var title := (
		("ACT CLEAR" if r.act % 2 else ("HARBOR LIT" if r.act == Journey.COUNT else "LEVEL CLEAR"))
		if complete
		else "JETBOUND"
	)
	panel(274, start, 732, h, WHITE)
	panel(280, start + 6, 720, h - 12, NAVY)
	panel(322, start + 30, 154, 44, GOLD)
	label("ACT  %02d" % r.act, 399, start + 62, 28, NAVY, F, true)
	label(r.course.title, 494, start + 61, 28, MINT)
	label(title, 640, start + 152, 75, WHITE, F, true)
	if complete:
		victory_trim(start)
		label(stamp(r.elapsed), 640, start + 244, 63, GOLD, F, true)
		sprite(STAR, Vector2(507, start + 301), Vector2(44, 47))
		label(
			"%d / %d   Sunstones" % [r.collected.size(), r.course.stones.size()], 540, start + 312, 30, WHITE, SMALL
		)
		label(
			"Personal best    " + stamp(best[r.act - 1] if r.act <= best.size() else 0.0),
			640,
			start + 372,
			27,
			MINT,
			SMALL,
			true
		)
		panel(372, start + 404, 536, 72, GOLD)
		label(
			(
				"NEXT   /   " + Journey.title(Journey.next_act(r.act))
				if r.act < Journey.COUNT
				else "REPLAY   /   KITE COVE"
			),
			640,
			start + 451,
			30,
			NAVY,
			F,
			true
		)
	else:
		var list := options()
		for i in list.size():
			var y := start + 209 + i * 56
			if selected == i:
				panel(367, y - 37, 546, 51, GOLD)
			label(list[i], 640, y, 32, NAVY if i == selected else WHITE, F, true)
		if selected == 3:
			label(Journey.info(destination)[2], 640, start + 540, 26, MINT, F, true)
			label("Left / Right   Choose act      Jump   Start", 640, start + 572, 23, WHITE, SMALL, true)
		else:
			label("Hold Down, tap Jump up to 6 times, release Down.", 640, start + 540, 24, MINT, SMALL, true)
			label("Roll under gates. Jump off cracked piers quickly.", 640, start + 572, 23, WHITE, SMALL, true)
		emblem(Power.DASH, Vector2(365, start + 600), 32)
		label("Air Dash   Jump in air", 388, start + 609, 22, WHITE, SMALL)
		emblem(Power.GLIDE, Vector2(675, start + 600), 32)
		label("Sky Sail   Hold Up", 697, start + 609, 22, WHITE, SMALL)
		var controls := (
			"SOUTH   Select     START   Back" if Input.get_connected_joypads() else "SPACE   Select     ESC   Back"
		)
		label(controls, 640, start + 645, 24, GOLD, SMALL, true)


# The race clock stops on the finish line. Animate only the card for the
# short celebration, then let the static results screen rest.
var celebration := 0.0


func _process(delta: float):
	if not r or not r.finished:
		celebration = 0.0
	elif celebration < 3.6:
		celebration = minf(3.6, celebration + delta)
		queue_redraw()


func confetti(size: Vector2):
	var t := celebration
	var center := Vector2(640, 461)
	var strength := 1 - smoothstep(1.7, 3.6, t)
	if strength <= 0.0:
		return
	for i in 21:
		var a := Vector2.from_angle(i * TAU / 21 + 0.11 * t)
		var b := a.orthogonal()
		var tint := Color("72fcff") if i % 3 else GOLD
		var c := Color(tint, 0.28 * strength)
		var clear := Color(c, 0)
		var start := center + a * 232
		var tip := center + a * (626 + 89 * cos(i * 15))
		draw_polygon([start - b * 13, start + b * 13, tip + b * 52, tip - b * 52], [c, c, clear, clear])
	var palette := [MINT, GOLD, Color("ff6653"), WHITE, Color("43acff")]
	for i in 103:
		var f := fposmod(0.63 * t + i * 0.447, 1)
		var x := fposmod(i * 573.93, size.x + 80) - (size.x - 1280) / 2 - 40
		var p := Vector2(x + 48 * sin(f * 7 + i), lerpf(-31, 1014, f))
		if p.x > 319 and p.x < 962 and p.y > 230 and p.y < 698:
			continue
		var angle := i + t * (3 + i % 5)
		var c := Color(palette[i % 5], strength)
		if i % 4 == 0:
			glint(p, 14 + 6 * sin(angle), c, angle * 0.4)
		else:
			var a := Vector2.from_angle(angle) * (9 + 4 * sin(i))
			var b := a.orthogonal() * cos(i + t * 5.9) * 0.5
			# Edge-on paper has no visible face and cannot be triangulated.
			if b.length_squared() >= 0.25:
				polygon([p - a, p - a + b, p + a + b, p + a], c)


func victory_trim(y: float):
	# A pair of enamel wings frame the title and echo Pip's skate fins.
	for side: float in [-1.0, 1.0]:
		var root := Vector2(640 + side * 355, y + 147)
		var mirror := Vector2(side, 1)
		for i in 3:
			var p := root + Vector2(side * 12, i * 26)
			var tip := p + Vector2(114 - 24 * i, -73 + 12 * i) * mirror
			var edge := p + Vector2(24, 18) * mirror
			polygon([p, tip, edge, p + Vector2(0, 22)], GOLD if i != 1 else MINT)
			polygon([p, tip, p + Vector2(17, 5) * mirror], WHITE)
		halo(root, 88, Color("ffcc4f78"))
		sprite(STAR, root, Vector2(67, 75))
		glint(root - Vector2(9, 17), 22 + 8 * cos(celebration * 6 + side), Color.WHITE, -0.3)


func deluxe_hud():
	var a = r.run
	if paused or r.finished:
		return
	if r.act <= 30:
		panel(1101, 117, 141, 44, NAVY)
		for j in 3:
			var p := Vector2(1129 + 42 * j, 139)
			polygon(
				[p + Vector2.UP * 16, p + Vector2.RIGHT * 12, p + Vector2.DOWN * 16, p + Vector2.LEFT * 12],
				GOLD if a.shards & (1 << j) else Color("57799b")
			)
	if a.streak >= 2:
		label("×%d" % a.streak, 1182, 212, 38, NAVY, F, true)
		label("×%d" % a.streak, 1182, 209, 38, GOLD, F, true)
	if r.arena and r.act > 20 and a.beat <= 0:
		var s = r.course.stage
		var elapsed: float = s.gate_time(r)
		var wait: float = s.windup(r)
		if elapsed >= 0 and elapsed < wait:
			var ready := wait - elapsed <= 0.24
			var left := 443.0
			panel(416, 781, 448, 87, NAVY)
			draw_rect(Rect2(left, 837, 394, 12), Color("495176"))
			draw_rect(Rect2(left, 837, 394 * elapsed / wait, 12), GOLD if ready else MINT)
			draw_rect(Rect2(left + 394 - 394 * 0.24 / wait, 831, 5, 24), WHITE)
			label("TRICK!" if ready else "Dodge  •  Trick on gold", 640, 821, 26, GOLD if ready else WHITE, F, true)
	var note := ""
	if r.gate_in_view():
		note = "Hold UP for the star gate"
	elif a.flash > 0:
		note = "BEACON FRAGMENT   %d" % a.found
	elif a.rail:
		note = "GRIND   /   Jump to dismount"
	elif a.drop > 0.13:
		note = "DROP DASH   •   Hold to land"
	elif r.act > 30 and r.course.stage.chase_at(r) >= 0:
		note = "Outrun the tide" if r.act > 35 else "Dodge the great gear"
	elif r.act > 20 and r.course.stage.chase_at(r) >= 0:
		note = Journey.SIGN[mini(9, r.act - 21)]
	elif r.act > 20:
		note = r.course.stage.lesson(r)
	if r.act > 20 and r.local.has("pursuit") and not r.arena:
		var rate := 462 if a.assist else (698 if a.hard else 590)
		var seconds: float = maxf(0.0, r.pos.x - r.local.wave - 35) / rate
		var danger := Color("ff855b") if seconds < 1.0 else GOLD if seconds < 2.0 else MINT
		panel(520, 104, 240, 53, NAVY)
		label("LEAD   %.1f s" % seconds, 640, 137, 25, danger, F, true)
		draw_rect(Rect2(543, 145, 194 * minf(seconds / 6, 1), 5), danger)
	if note and not r.arena and (r.checkpoint_flash <= 0 or guidance()):
		panel(452, 32, 398, 55, NAVY)
		label(note, 640, 69, 25, GOLD, F, true)
