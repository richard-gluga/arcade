extends SceneTree
# Exercise the normal frame clock and audio transitions without recording frames.
const Shell = preload("res://scripts/deluxe/console.gd")
const Play = preload("res://tests/deluxe.gd")
var g: Shell
var tick := 0
var index := 0
var issues := 0
const IDS = [1, 22, 10, 31, 36, 40]
const MODES = ["Full", "Light", "Auto"]


func _initialize():
	begin.call_deferred()


func begin():
	g = Shell.new()
	g.testing = true
	g.book.root = "user://desktop-%d-" % Time.get_ticks_usec()
	root.add_child(g)
	g.set_physics_process(false)
	g.book.settings.stats = true
	g.mode = "Arcade"
	prepare()


func prepare():
	var id: int = IDS[index % IDS.size()]
	g.book.settings.scenery = MODES[index / IDS.size()]
	g.launch(id, false)
	var r := g.race
	for i in 37000:
		Play.advance(r, 2)
		if (
			(id in [10, 40] and r.arena)
			or (id == 22 and r.course.stage.chase_at(r) >= 0)
			or (id in [1, 31, 36] and r.pos.x > r.course.loops[0].x - 451)
		):
			break
	g.open_page("play")
	tick = 0


func _physics_process(dt):
	if not g or tick < 0:
		return false
	tick += 1
	g.entry += dt
	g.ui.clock += dt
	Play.advance(g.race, 2)
	g.queue_scene()
	g.score.follow(g.race)
	if tick == 354:
		print("Act ", g.race.act, " ", g.scenery_mode(), " -> ", g.stats_label(), " track ", g.score.current)
		if g.frame_times.size() < 1 or not g.score.deck[g.score.now].playing or g.race.recover > 0:
			issues += 1
		tick = -1
		g.open_page("pause")
		index += 1
		if index == MODES.size() * IDS.size():
			print("Desktop issues ", issues)
			g.active = false
			finish.call_deferred()
		else:
			prepare.call_deferred()
	return false


func finish():
	g.score.shutdown()
	for channel in g.players.values():
		channel.stop()
	await create_timer(0.42).timeout
	quit(int(issues > 0))
