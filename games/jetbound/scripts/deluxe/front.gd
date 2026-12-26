extends "res://scripts/performers.gd"
const J = preload("res://scripts/journey.gd")
const Logo = preload("res://art/wordmark.svg")
const Chart = preload("res://art/chart.png")
const SUNSET = preload("res://art/strait.png")
const COVE = preload("res://art/lagoon.png")
const PINS = [
	Vector2(132, 588),
	Vector2(393, 604),
	Vector2(641, 621),
	Vector2(893, 574),
	Vector2(1142, 592),
	Vector2(1149, 252),
	Vector2(929, 214),
	Vector2(705, 203),
	Vector2(478, 206),
	Vector2(201, 176)
]
const RANKS = ["—", "C", "B", "A", "S", "S+"]
const WATER = Color("092147e9")
const BERRY = Color("de315f")
const TIP = ["Briefing", "Run and roll", "Fly and dive", "Find the signals"]
var g
var edge := 0.0
var artwork: Texture2D
var last_art := -1


func slate(x: float, y: float, w: float, h: float, c: Color, lean := 14.0):
	polygon([Vector2(x + lean, y), Vector2(x + w, y), Vector2(x + w - lean, y + h), Vector2(x, y + h)], c)


func print_at(
	txt: String, x: float, y: float, px: int, color := WHITE, center := false, plain := false, limit := 1200.0
):
	var font: Font = SMALL if plain else F
	var w := font.get_string_size(txt, 0, -1, px).x
	var s := mini(px, int(px * limit / maxf(1, w)))
	label(txt, x, y, s, color, font, center)


func cover(tex: Texture2D, tint := Color.WHITE):
	var h := float(tex.get_height())
	var k := maxf(960 / h, (1280 + edge * 2) / tex.get_width())
	sprite(tex, Vector2(640, 480), tex.get_size() * k, tint)


func dark(alpha := 0.54):
	draw_rect(Rect2(-edge, 0, 1280 + edge * 2, 960), Color(NAVY, alpha))


func _draw():
	if not g or not g.started or g.page in ["boot", "film", "theft"]:
		return
	edge = (get_viewport_rect().size.x - 1280) / 2
	position.x = edge
	var tab: String = g.page
	match tab:
		"play":
			if g.boss_reveal > 0 and not g.race.run.quiet:
				var x := 52 - 420 * pow(maxf(0, (g.boss_reveal - 0.8) / 0.24), 2)
				slate(x, 757, 430, 79, WATER)
				print_at(J.boss(g.race.act), x + 25, 811, 42, GOLD, false, false, 359)
		"demo":
			slate(368, 824, 544, 78, WATER)
			print_at("DEMO     /     PRESS JUMP", 640, 878, 35, GOLD, true)
		"home":
			home()
		"map":
			map_view()
		"card":
			card()
		"results":
			results()
		"flight", "flight_done", "flight_pause":
			g.flight.draw_scene(self)
			if tab == "flight_pause":
				center_list("FLIGHT PAUSED")
			if tab == "flight_done":
				dark()
				header("STAR LIT" if g.flight.won else "TRY AGAIN", g.flight.title())
				gem(Vector2(640, 422), 229)
				slate(332, 600, 616, 100, WATER)
				print_at(
					"%d  /  %d     •     %d needed" % [g.flight.points, g.flight.length, g.flight.goal],
					640,
					667,
					38,
					ICE,
					true
				)
				hint("Continue" if g.flight.won else "Retry", "Exit")
		"credits":
			credits()
		"pause":
			dark(0.58)
			var sub: String = "%s    /    %s" % [g.mode.to_upper(), g.race.course.title]
			header("PAUSE", sub)
			draw_list(322, 178, 640, 78)
			if g.mode == "Practice" and g.cursor == 3:
				print_at(
					"LEFT / RIGHT    •    " + ("Start" if g.target < 0 else "Flag %d" % (g.target + 1)),
					640,
					811,
					30,
					ICE,
					true
				)
			elif g.book.settings.stats:
				print_at(g.stats_label(), 640, 811, 24, ICE, true, true)
			else:
				print_at(
					"Roll under gates     •     Hold Down + tap Jump up to 6 times", 640, 811, 23, WHITE, true, true
				)
			hint("Select", "Resume")
		"collection", "art", "episodes", "gates":
			archive()
		"music":
			player()
		"guide":
			manual()
		"slots", "replace", "switch_act", "restart":
			profiles()
		_:
			cover(Chart, Color("69779c"))
			dark(0.60)
			var title: String = (
				{
					"mode": "PLAY MODES",
					"settings": "OPTIONS",
					"controls": "CONTROLS",
					"extras": "EXTRAS",
					"dress": "COURIER GEAR"
				}
				. get(tab, "JETBOUND")
			)
			header(title, "JETBOUND    /    FILE %d" % g.book.slot)
			if tab in ["mode", "extras", "dress"]:
				draw_list(58, 182, 529, 75)
				showcase()
			else:
				draw_list(269, 154, 741, 55 if tab == "settings" else 65)
				if g.bind_index >= 0:
					dark(0.85)
					slate(162, 374, 956, 171, NAVY)
					print_at("Press a key or controller button", 640, 444, 43, GOLD, true)
					print_at("Q or Select cancels", 640, 504, 30, ICE, true, true)
				elif tab == "settings":
					print_at(
						"Left / Right to adjust    •    Assist blocks damage, time records and medals",
						640,
						846,
						24,
						ICE,
						true,
						true
					)
			hint("Select", "Back")
	if g.saved_icon > 0 and (tab == "play" or not g.book.ok):
		slate(41, 863, 312, 55, NAVY)
		print_at("SAVED" if g.book.ok else "SAVE FAILED", 196, 901, 25, ICE if g.book.ok else GOLD, true)


func home():
	cover(SUNSET if g.book.data.theme else COVE)
	for n in 6:
		var x := fposmod(clock * (8 + n * 3) + n * 367, 1800) - 231
		sprite(Art.BALLOON, Vector2(x, 170 + n * 45 + 13 * sin(n + clock)), Vector2(99, 119) * (0.42 + n * 0.1))
	draw_rect(Rect2(-edge, 0, edge + 1280 + edge, 960), Color("09348527"))
	slate(-edge - 124, 0, edge + 819, 960, Color("0b1b40e4"), 132)
	slate(539, -12, 151, 990, Color("5fe8fc"), 132)
	slate(560, -12, 139, 990, WHITE, 132)
	var y := 105 + 5 * sin(clock * 2.4)
	sprite(Logo, Vector2(327, y), Vector2(515, 165))
	print_at("T W O    F L A S H E S    H O M E", 325, 212, 23, ICE, true)
	draw_list(65, 244, 442, 67)
	var fly := Vector2(912 + 13 * sin(clock * 1.7), 589 + 27 * cos(clock * 2.7))
	var w := Vector2(1067, 269 + 17 * sin(clock * 3))
	wing_pair(w, 0.91)
	gem(w, 124)
	halo(fly, 407, Color("fff9c274"))
	for j in 6:
		var p := fly + Vector2(255 * cos(clock + j), 195 * sin(clock + j))
		glint(p, 19 + 12 * cos(clock * 6 + j), WHITE, clock)
	pip(fly, 1.56, 0.15, 0.86)
	slate(612, 775, 626, 105, WATER)
	print_at(
		"FILE %d     /     %s" % [g.book.slot, J.info(g.book.data.active)[2].to_upper()],
		652,
		818,
		28,
		GOLD,
		false,
		false,
		535
	)
	print_at(
		(
			"%d clears     •     %d fragments     •     %d stars"
			% [g.book.data.clears.size(), g.book.count_shards(), g.book.data.stars.size()]
		),
		650,
		859,
		25,
		WHITE,
		false,
		true
	)
	if g.book.recovered:
		print_at("Backup recovered", 920, 737, 28, GOLD, true)
	hint("Select", "Change file")


func draw_list(x: int, y: int, w: int, step: int):
	var list: Array = g.items()
	for j in list.size():
		var active: bool = g.cursor == j
		var dx := x + (9 if active else 0) - minf(48, maxf(0, 0.13 - g.entry) * 290)
		var dy := y + step * j
		if active:
			slate(dx - 3, dy - 2, w + 6, step - 4, WHITE)
			slate(dx, dy, w, step - 8, GOLD)
			polygon(
				[
					Vector2(dx + 26, dy + step / 2 - 14),
					Vector2(dx + 40, dy + step / 2 - 4),
					Vector2(dx + 26, dy + step / 2 + 6)
				],
				NAVY
			)
		else:
			slate(dx, dy, w, step - 8, Color("10284cdf"))
		print_at(
			str(list[j]),
			dx + 55,
			dy + step * 0.64,
			35 if step > 73 else 32,
			NAVY if active else WHITE,
			false,
			false,
			w - 92
		)


func hint(ok: String, back: String):
	slate(-edge - 26, 892, 1340 + edge * 2, 70, Color("081935f3"))
	var pad := not Input.get_connected_joypads().is_empty()
	var accept: String = g.binding("jump", pad).to_upper()
	print_at(accept + "     " + ok, 73, 937, 25, GOLD, false, true, 495)
	print_at(("L1" if pad else "Q") + "     " + back, 845, 937, 25, WHITE, false, true, 406)
	if g.page == "map":
		print_at("← →   World      ↑ ↓   Act", 640, 937, 23, ICE, true, true)


func header(title: String, sub: String):
	slate(-edge - 20, 25, 948 + edge, 106, NAVY, 36)
	slate(-edge - 20, 124, 916 + edge, 7, GOLD, 4)
	print_at(sub, 61, 62, 22, ICE)
	print_at(title, 57, 111, 47, WHITE, false, false, 790)
	sprite(Logo, Vector2(1113, 80), Vector2(261, 91))


func map_view():
	cover(Chart, Color("7294ac"))
	sprite(Chart, Vector2(640, 480), Vector2(1280, 960))
	if edge > 0:
		for x in [-edge, 1280]:
			draw_rect(Rect2(x, 0, edge, 960), Color("0c234b99"))
	var w: int = g.world_id
	var id: int = g.selected()
	var pins := PINS.duplicate()
	pins.append(Vector2(430, 421))
	pins.append(Vector2(814, 422))
	for n in 9:
		var a: Vector2 = pins[n]
		var b: Vector2 = pins[n + 1]
		for k in range(1, 10):
			var p := a.lerp(b, k * 0.1) - Vector2(0, 43 * sin(PI * k * 0.1))
			dot(p, 7, NAVY)
			dot(p, 4, GOLD if g.book.data.clears.has(2 * n + 2) else WHITE)
	for n in 12:
		var p: Vector2 = pins[n]
		var active: bool = n + 1 == w
		var done: bool = g.book.data.clears.has((n + 1) * 2 if n < 10 else (35 if n == 10 else 40))
		var lit: bool = g.allowed(J.at(n + 1, 0))
		if not lit and n < 10:
			for i in 5:
				dot(
					p + Vector2(48 * (i - 2) + 13 * sin(clock * 0.74 + i), 8 * sin(i + clock * 0.4)),
					61 + 10 * cos(i * 5),
					Color("56688466")
				)
		if (
			n < 10
			and (
				g.book.data.towns.has(n * 2 + 1)
				or g.book.data.towns.has(n + 21)
				or g.book.data.towns.has(n * 2 + 2)
			)
		):
			for j in 3:
				var q := p + Vector2(-36 + 36 * j, 69)
				dot(q, 10, NAVY)
				glint(q, 13 + 4 * cos(clock * 4 + j), GOLD, clock * 0.2)
		if active or done:
			halo(p, 135, Color("ffd453ea"))
			draw_arc(p, 43 + 4 * sin(clock * 4), 0, TAU, 50, GOLD if done else WHITE, 6, true)
		dot(p + Vector2(2, 4), 36, NAVY)
		dot(p, 33, GOLD if active else ICE if done else WHITE if lit else Color("455573"))
		dot(p, 27, NAVY if not active else GOLD)
		print_at(
			"%02d" % (n + 1) if n < 10 else ("A" if n == 10 else "B"),
			p.x,
			p.y + 10,
			28,
			NAVY if active else WHITE,
			true
		)
		if done:
			glint(p + Vector2(24, -27), 24, GOLD, clock)
		if active:
			sprite(Art.FACE, p + Vector2(0, -66 + sin(clock * 5) * 6), Vector2(80, 65))
	for i in 3:
		var b := Vector2(202 + i * 471 + 25 * cos(clock * 0.65), 442 + 18 * sin(clock + i))
		polygon([b + Vector2(-31, 5), b + Vector2(30, 5), b + Vector2(13, 17), b + Vector2(-16, 17)], NAVY)
		polygon([b + Vector2(-22, 1), b + Vector2(4, -40), b + Vector2(4, 1)], CORAL)
		polygon([b + Vector2(7, 2), b + Vector2(7, -25), b + Vector2(26, 2)], WHITE)
	slate(31, 30, 391, 62, WATER)
	print_at(g.mode.to_upper() + "    /    ATLAS", 66, 72, 27, WHITE)
	slate(859, 30, 389, 62, WATER)
	print_at(
		"%02d  /  90      •      %d  /  10" % [g.book.count_shards(), g.book.data.stars.size()],
		1052,
		72,
		29,
		GOLD,
		true
	)
	slate(32, 714, 1216, 155, WATER, 29)
	print_at("%02d    %s" % [w, J.info(id)[2].to_upper()], 86, 777, 39, GOLD, false, false, 585)
	var msg := "Act %d     %s" % [g.col + 1, J.title(id)]
	print_at(msg, 85, 829, 31, WHITE)
	var info := ""
	if not g.allowed(id):
		info = ("Find %d stars" % [3 if w == 11 else 7]) if w > 10 and g.col == 0 else "Clear the previous act"
	elif g.suspended() and id == g.book.data.active:
		info = "Resume   " + g.hud.stamp(g.book.data.run.elapsed)
	elif g.mode == "Challenge":
		info = ("Done    " if g.book.data.tasks.has(id) else "") + g.book.goal(id)
	else:
		var best: float = g.book.data.times.get(g.book.time_key(id, g.book.data.hero, g.mode), 0.0)
		info = "Best   " + g.hud.stamp(best) if best else "Ready to run"
		if not best:
			var old: float = g.book.data.times.get("%d-%d-%s" % [id, g.book.data.hero, g.mode], 0.0)
			if old > 0:
				info = "3.0 best   " + g.hud.stamp(old)
	print_at(info, 926, 778, 29, ICE, true, false, 482)
	var line_txt := ""
	for i in 3 if w <= 10 else 5:
		var code := J.at(w, i)
		line_txt += (" [ %d ] " % (i + 1)) if g.col == i else ("  " + RANKS[g.book.data.ranks.get(code, 0)] + "  ")
	print_at(line_txt, 927, 832, 28, WHITE, true)
	hint("Resume" if g.suspended() and id == g.book.data.active else "Choose", "Back")


func center_list(title: String):
	dark(0.64)
	header(title, "JETBOUND")
	draw_list(362, 348, 550, 79)


func profiles():
	cover(Chart, Color("425480"))
	if g.page != "slots":
		var title := "Replace file %d?" % g.pending_slot
		var warning := "This erases the saved journey and its rewards."
		if g.page == "switch_act":
			title = "Start %s?" % J.title(g.selected())
			warning = "This replaces your run in %s at %s." % [
				J.title(g.book.data.active), g.hud.stamp(g.book.data.run.elapsed)
			]
		elif g.page == "restart":
			title = "Restart the run?"
			warning = "Your current run and its checkpoints will be lost."
		center_list(title)
		print_at(warning, 640, 595, 30, WHITE, true, true, 1000)
		if g.cursor == 1:
			var button: String = g.binding("jump", not Input.get_connected_joypads().is_empty())
			print_at("Hold %s to confirm" % button.to_upper(), 640, 694, 32, GOLD, true)
			draw_rect(Rect2(420, 728, 440, 14), NAVY)
			draw_rect(Rect2(420, 728, 440 * g.hold_time / g.HOLD_SECONDS, 14), GOLD)
	else:
		header("NEW JOURNEY" if g.choose_new else "CHOOSE FILE", "JETBOUND    /    SAVE DATA")
		for i in 3:
			var data: Dictionary = g.slots[i]
			var y := 194 + i * 212
			var a: bool = g.cursor == i
			slate(146, y, 999, 184, GOLD if a else WATER, 35)
			var c := NAVY if a else WHITE
			print_at("%02d" % (i + 1), 213, y + 117, 73, c)
			print_at(J.info(data.active)[2] if data else "Empty file", 380, y + 86, 43, c)
			print_at(
				(
					(
						"%d clears    •    %d stars    •    %d minutes"
						% [data.clears.size(), data.stars.size(), data.total / 60]
					)
					if data
					else "Begin at Kite Cove"
				),
				381,
				y + 135,
				27,
				c,
				false,
				true
			)
			if g.book.slot == i + 1:
				glint(Vector2(1032, y + 82), 43, c, clock * 0.5)
	hint("Hold to confirm" if g.page != "slots" and g.cursor == 1 else "Choose", "Back")


func showcase():
	var page: String = g.page
	var n: int = g.cursor
	var title: String = ""
	var lines: Array = []
	if page == "mode":
		title = [
			"Free choice",
			"Race your ghost",
			"Learn a section",
			"Remixed routes",
			"40 contracts",
			"12 guardians",
			"Constellation",
			"Return"
		][n]
		lines = [
			["Every standard act is open.", "Your story save stays safe."],
			["Your personal best leaves a trail.", "Race it with the same courier."],
			["Pause and select Practice flag.", "Left / Right chooses a restart."],
			["Extra saws before gates.", "Boss pulses arrive faster."],
			["Each act has its own objective.", "Earn a set of new skates."],
			["Take on every great guardian.", "Your combined time counts."],
			["Find a ring in each second act.", "Hold Up to fly through it."],
			["Back to the main menu."]
		][n]
	elif page == "dress":
		title = g.CREW[g.book.data.hero]
		lines = [
			"Gale joins after First Light.",
			"Dot needs the ending and 5 stars.",
			"5 fragments per new jacket.",
			"1 star per trail. 2 contracts per skate.",
			"Finish the journey for a night title."
		]
	else:
		title = g.items()[n]
		lines = [
			["Choose a courier, jacket or trail."],
			["Play the 35 soundtrack selections."],
			["Revisit the wordless adventure."],
			["View the island paintings."],
			["Learn the advanced moves."],
			["Meet the crew."],
			["Back to the main menu."]
		][n]
	slate(610, 174, 620, 627, Color("081b40cb"), 43)
	halo(Vector2(932, 424), 272, Color("58ddff79"))
	if page == "dress" and g.book.data.hero > 0:
		preload("res://scripts/deluxe/couriers.gd").pilot(self, g.book.data, Vector2(932, 380), 0.1, 1, clock, 1.18)
	else:
		pip(Vector2(934, 434 + sin(clock * 3) * 9), 1.11, 0.1, 0.76)
	if page == "mode" and n == 5:
		if is_finite(g.book.data.rush31):
			lines.append("Best    " + g.hud.stamp(g.book.data.rush31))
		elif is_finite(g.book.data.rush):
			lines.append("3.0 best    " + g.hud.stamp(g.book.data.rush))
	if page == "dress":
		for i in 3:
			var palette = preload("res://scripts/deluxe/couriers.gd")
			var swatch: Color = [
				palette.PAINT[g.book.data.paint],
				palette.SKATE[g.book.data.skates],
				palette.TRAIL[g.book.data.trail]
			][i]
			dot(Vector2(514, 290 + i * 75), 16, NAVY)
			dot(Vector2(514, 290 + i * 75), 12, swatch)
	print_at(title, 927, 563, 40, GOLD, true, false, 491)
	for i in lines.size():
		print_at(lines[i], 914, 612 + 35 * i, 25, WHITE, true, true, 511)


func art(id: int):
	if id != last_art:
		artwork = J.sky(id) if id > 2 else COVE
		last_art = id
	cover(artwork)


func archive():
	var n: int = g.cursor + 1
	var id := J.at(n, 0)
	art(id)
	header(J.info(id)[2], "%s     /     %02d" % [g.page.to_upper(), n])
	if g.page == "collection":
		dark(0.18)
		for j in 3 if n <= 10 else 5:
			var code := J.at(n, j)
			var y := 195 + j * 119
			slate(140, y, 1010, 95, WATER)
			print_at("%d    %s" % [j + 1, J.title(code)], 197, y + 62, 32)
			for k in 3:
				if n > 10:
					break
				var p := Vector2(649 + 56 * k, y + 49)
				dot(p, 22, Color("374a6f"))
				if g.book.data.fragments.get(code, 0) & (1 << k):
					gem(p, 42)
			if g.book.data.towns.has(code):
				sprite(Art.FIN, Vector2(593, y + 49), Vector2(53, 33))
			if g.book.data.tasks.has(code):
				glint(Vector2(846, y + 49), 24, ICE)
			print_at(RANKS[g.book.data.ranks.get(code, 0)], 1040, y + 64, 47, GOLD, true)
			if g.book.data.hard.has(code):
				print_at("HARD", 923, y + 57, 21, CORAL, true)
		if n <= 10:
			slate(147, 611, 1000, 135, WATER)
			print_at(
				(
					"Star gate     "
					+ ("Lit" if g.book.data.stars.has(n) else "Found" if g.book.data.gates.has(n) else "Hidden")
				),
				640,
				668,
				33,
				GOLD,
				true
			)
			print_at(
				(
					"%d fragments    •    %d challenges    •    %d hard clears"
					% [g.book.count_shards(), g.book.data.tasks.size(), g.book.data.hard.size()]
				),
				640,
				713,
				26,
				ICE,
				true,
				true
			)
	elif g.page != "art":
		var status: String = ""
		if g.page == "episodes":
			status = (
				("Opening" if g.tab == 0 or n == 1 else "Handoff") + "     /     Left or Right to change"
				if g.book.data.clears.has(n * 2)
				else "Clear the world to watch"
			)
		else:
			status = g.flight.TITLES[n - 1] if g.book.data.gates.has(n) else "Find the ring in Act 2"
		slate(163, 680, 959, 149, WATER)
		print_at(status, 640, 769, 38, GOLD, true, false, 842)
	hint("Browse" if g.page in ["collection", "art"] else "Play    •    Up / Down to browse", "Back")


func player():
	cover(SUNSET, Color("555585"))
	header("MUSIC PLAYER", "EXTRAS    /    ORIGINAL SCORE")
	for j in 3:
		draw_arc(
			Vector2(640, 432),
			140 + 56 * j,
			clock * 0.26 + j,
			clock * 0.26 + j + 4.5,
			80,
			[GOLD, ICE, WHITE][j],
			5,
			true
		)
	for j in 76:
		var d := Vector2.from_angle(j * TAU / 76)
		draw_line(Vector2(640, 432) + d * 174, Vector2(640, 432) + d * (209 + 22 * cos(j * 17 + clock * 8)), ICE, 5)
	wing_pair(Vector2(640, 432), 1.51)
	gem(Vector2(640, 432), 174)
	slate(223, 724, 844, 121, WATER)
	print_at("%02d     /     %s" % [g.listen + 1, g.Score.NAMES[g.listen]], 640, 804, 40, GOLD, true)
	hint("Next    •    Left / Right", "Back")


func manual():
	cover(COVE, Color("40517e"))
	header(TIP[g.cursor], "HOW TO PLAY   /   %d OF 4" % (g.cursor + 1))
	var chapters = [
		[
			"Follow the sunstones to the next landing.",
			"Down rolls under a gate. Jump onto a drone.",
			"A flag refills your hearts and saves your position.",
			"25 sunstones restore one missing heart.",
			"Select a world with Left / Right and an act with Up / Down."
		],
		[
			"Hold Down at rest. Tap Jump 1 to 6 times and release Down.",
			"Hold Jump longer to climb. Brake to shorten a landing.",
			"Hold Trick + Down to land a dash. Release to cancel.",
			"Tap Trick just before landing to chain momentum.",
			"Jump onto gold rails. Tap Trick at a chevron post to rebound."
		],
		[
			"With Air Dash, tap Jump in flight. Up or Down aims the dash.",
			"Sky Sail lets you glide while holding Up.",
			"Updraft gives you a second jump. Bubble absorbs a hit.",
			"Phase passes gates. Comet smashes drones while rolling.",
			"Gale glides with Up. Down + Jump to dive. Dot jumps twice."
		],
		[
			"Look for three winged fragments in each main act.",
			"Dodge a guardian and tap Trick as its bar turns gold.",
			"Story • Hold Up at the ring in Act 2 for a star flight.",
			"Light three stars for Comet Foundry, seven for Moonwash.",
			"Light all ten and finish First Light for the true ending."
		]
	]
	slate(69, 213, 1155, 548, WATER)
	for j in 5:
		print_at(chapters[g.cursor][j], 640, 307 + j * 87, 31, WHITE, true, true, 1030)
	print_at(
		"Trick    /    " + g.binding("trick", not Input.get_connected_joypads().is_empty()),
		640,
		822,
		28,
		GOLD,
		true
	)
	hint("Next page", "Back")


func card():
	var id: int = g.race.act
	var x := clampf((0.22 - g.entry) * 4700, 0, 1200)
	dark(0.28)
	slate(111 + x, 314, 1076, 304, WATER, 74)
	slate(138 + x, 312, 1050, 13, ICE)
	print_at(
		"%s    /    %d-%d" % [J.info(id)[2].to_upper(), J.level(id), J.ordinal(id)], 640 + x, 393, 34, GOLD, true
	)
	print_at(J.title(id), 640 + x, 495, 82, WHITE, true, false, 827)
	var msg: String = g.mode.to_upper()
	if g.mode == "Challenge":
		msg = g.book.goal(id)
	elif id in range(21, 31):
		msg = J.SIGN[id - 21]
	elif g.mode == "Boss Rush":
		msg = "BOSS RUSH   /   %d OF 12" % (g.rush_idx + 1)
	print_at(msg, 640 + x, 565, 28, ICE, true)


func results():
	var r = g.race
	dark(0.47)
	slate(138, 97, 1023, 744, WATER, 78)
	print_at("%s     /     %s" % [g.mode.to_upper(), r.course.title], 640, 181, 32, ICE, true)
	var title := "HARBOR LIT" if r.act == 20 else "ACT CLEAR"
	if g.mode == "Challenge":
		title = "CONTRACT WON" if g.book.passed(r) else "TRY AGAIN"
	if g.mode == "Boss Rush":
		title = "RUSH   %d / 12" % (g.rush_idx + 1)
	print_at(title, 657, 269, 69, WHITE, true)
	var a = r.run
	var assisted: bool = a.get("assisted", a.assist)
	var failed: bool = g.mode == "Challenge" and not g.book.passed(r)
	var rank: int = 0 if assisted or failed else g.book.rank(r)
	var k := minf(1.0, g.entry * 3.3)
	halo(Vector2(404, 425), 166 * k, Color("fabb44d1"))
	wing_pair(Vector2(404, 425), 1.09 * k + 0.01)
	dot(Vector2(404, 425), 87 * k, NAVY)
	if k > 0.05:
		draw_arc(Vector2(404, 425), 89 * k, -PI, PI, 54, GOLD, 9, true)
		print_at(RANKS[rank], 404, 461, int(98 * k), GOLD, true)
	var txt: Array = ["Time", "Sunstones", "Damage", "Best chain"]
	var stats: Array = [g.hud.stamp(r.elapsed), str(r.collected.size()), str(a.damage), str(a.best)]
	for i in 4:
		print_at(txt[i], 618, 342 + 56 * i, 28, WHITE, false, true)
		print_at(stats[i], 917, 342 + 56 * i, 33, GOLD, true)
	for j in 3:
		if r.act > 30:
			break
		var p := Vector2(334 + 70 * j, 576)
		dot(p, 25, Color("415478"))
		if a.shards & (1 << j):
			gem(p, 49)
	var note := "NEW RECORD" if g.record else ("ASSIST   /   UNRANKED" if assisted else "DELIVERED")
	if g.mode == "Challenge":
		note = g.book.goal(r.act) if failed else ("NEW RECORD" if g.record else "CONTRACT COMPLETE")
	if g.mode == "Boss Rush":
		note = "TOTAL   " + g.hud.stamp(g.total_time)
	if g.mode == "Story" and r.act == 20:
		note = "GALE JOINS THE CREW"
	print_at(note, 802, 603, 29, ICE, true, false, 431)
	for j in 4:
		var x := 226 + 203 * j
		var hot: bool = j == g.cursor
		slate(x, 680, 190, 73, GOLD if hot else NAVY)
		print_at(g.items()[j], x + 95, 729, 29, NAVY if hot else WHITE, true)
	hint("Select", "Home")


func credits():
	var finish: bool = g.book.data.clears.has(20)
	var true_end: bool = finish and g.book.data.stars.size() == 10
	var i := mini(9, int(g.entry / 3.35))
	art(2 * i + 1)
	var p := Vector2(-149 + fposmod(g.entry * 211, 1900), 437 + 41 * cos(clock * 1.4))
	if finish:
		mended = true
		gale(p - Vector2(214, 95), 0.76, 0.1)
		preload("res://scripts/deluxe/couriers.gd").pilot(
			self, {"hero": 2, "paint": 1, "skates": 0, "trail": 0}, p - Vector2(315, -19), 0.11, 1, clock, 0.37
		)
	pip(p, 0.83, 0, 1.0)
	if true_end:
		if i == 9:
			for k in 10:
				var a := k * TAU / 10 + clock * 0.7
				var q := Vector2(640, 368) + Vector2.from_angle(a) * maxf(0, (33.44 - g.entry) * 92.0)
				gem(q, 88)
			if g.entry > 33.37:
				halo(Vector2(640, 368), 451, Color("fffbc386"))
				wing_pair(Vector2(640, 368), 1.8)
				gem(Vector2(640, 368), 192)
				for k in 17:
					glint(Vector2(640, 368) + Vector2.from_angle(k * TAU / 17) * 277, 32, GOLD, clock)
		for j in i + 1:
			gem(Vector2(147 + j * 110, 157 + 43 * sin(j + clock)), 58)
		if fposmod(g.entry, 3.35) > 1.8:
			for j in 3:
				var q := Vector2(1103 + j * 36, 655)
				halo(q, 173, Color("ffd135b1"))
				glint(q, 36, GOLD)
	slate(65, 655, 1157, 180, WATER)
	var copy = [
		"Jetbound",
		"The Sunward Isles",
		"Pip  •  Rocket courier",
		"Gale  •  Storm pilot",
		"Dot  •  Beacon keeper",
		"Engine  •  Godot 4.8",
		"Artwork  •  ImageGen & original vectors",
		"Soundtrack  •  Sound",
		"Type  •  Noto Sans Display",
		"Every island shines" if true_end else "Two Flashes Home"
	]
	print_at(copy[i], 640, 739, 46, WHITE, true, false, 1030)
	print_at("ALL TEN BEACONS LIT" if true_end else "THANK YOU FOR PLAYING", 640, 795, 28, GOLD, true)
	hint("Return", "Skip")
