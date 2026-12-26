# Each cut is 2.4 seconds of real animation, stepped at the production 120 Hz.
extends SceneTree
const Shell = preload("res://scripts/deluxe/console.gd")
const Play = preload("res://tests/deluxe.gd")
const CUTS = [
	[0, "home"],
	[0, "map"],
	[1, "loop"],
	[22, "chase"],
	[6, "arena"],
	[24, "chase"],
	[10, "arena"],
	[26, "chase"],
	[4, "flight"],
	[27, "chase"],
	[16, "loop"],
	[29, "chase"],
	[31, "loop"],
	[36, "loop"],
	[20, "arena"],
	[0, "title"]
]
var ticks := 0
var index := 0
var g: Shell
var clips := []
var intro: Shell.Intro


func _initialize():
	setup.call_deferred()


func setup():
	g = Shell.new()
	g.headless_test = true
	g.testing = true
	g.book.root = "user://trailer%d-" % Time.get_ticks_usec()
	root.add_child(g)
	g.set_physics_process(false)
	g.active = false
	g.mode = "Arcade"
	for clip in CUTS:
		var key: String = clip[1]
		if key in ["map", "home", "flight", "title"]:
			clips.append(null)
			continue
		var r := Shell.Race.new(clip[0], true)
		if r.act == 22:
			r.run.hero = 1
		if r.act == 27:
			r.run.hero = 2
		for i in 38800:
			Play.advance(r, 2)
			if (
				(key == "loop" and r.pos.x > r.course.loops[0].x - 416)
				or (key == "chase" and r.course.stage.chase_at(r) >= 0)
				or (key == "arena" and r.arena)
			):
				break
		assert(not r.finished and not r.recover)
		clips.append(r)


func _physics_process(dt):
	if clips.size() != CUTS.size():
		return false
	if index >= clips.size():
		return true
	var cut: Array = CUTS[index]
	if not ticks:
		print("Cut ", index, " ", cut)
		if clips[index]:
			g.install(clips[index])
			g.open_page("play")
		elif cut[1] == "flight":
			g.start_flight(cut[0], false)
			g.flight.now = 0
		elif cut[1] == "title":
			g.ui.hide()
			g.hud.hide()
			g.view.hide()
			intro = Shell.Intro.new()
			intro.clock = 9.05
			g.add_child(intro)
		else:
			g.open_page(cut[1])
	g.ui.clock += dt
	g.entry += dt
	if clips[index]:
		Play.advance(g.race, 2)
		g.queue_scene()
	elif intro:
		intro.advance(dt, false)
	elif g.page == "flight":
		var f = g.flight
		var q: Vector2 = f.at(f.marker)
		f.advance(dt, signf(q.x - f.pos.x), signf(q.y - f.pos.y), false)
	elif g.page == "map":
		g.world_id = 1 + int(ticks / 36)
		g.col = 1
	g.ui.queue_redraw()
	ticks += 1
	if ticks == 288:
		ticks = 0
		index += 1
	return false
