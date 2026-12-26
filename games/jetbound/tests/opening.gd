# Run the shipping scene with an isolated profile. With CAPTURE_DIR set,
# capture matched HUD and story frames instead of recording the whole movie.
extends SceneTree

const Main = preload("res://main.tscn")
const Game = preload("res://scripts/deluxe/console.gd")
const Pilot = preload("res://tests/pilot.gd")
const STILLS := {
	96: "splash",
	269: "beacon",
	451: "arrival",
	514: "theft",
	585: "blackout",
	657: "escape",
	771: "pursuit",
	875: "flight",
	980: "spin",
	1131: "reveal",
	1260: "title",
	1429: "title-idle",
	1526: "start",
	1550: "track",
	1640: "sprint",
}
var folder := OS.get_environment("CAPTURE_DIR")
var game: Game
var ticks := 0
var recording := false


func _initialize():
	game = Main.instantiate()
	game.headless_test = not folder.is_empty()
	game.testing = true
	game.book.root = "user://intro-preview-%d-" % Time.get_ticks_usec()
	root.add_child.call_deferred(game)
	setup.call_deferred()


func setup():
	game.set_physics_process(false)
	game.active = true
	if folder.is_empty():
		recording = true
		return
	DirAccess.make_dir_recursive_absolute(folder)
	for i in 1650:
		advance()
		if STILLS.has(ticks):
			await process_frame
			await RenderingServer.frame_post_draw
			root.get_texture().get_image().save_png(folder.path_join(STILLS[ticks] + ".png"))
	quit()


func advance():
	ticks += 1
	if game.opening:
		game.tap = ticks == 1480
		game._physics_process(Game.Race.DT)
	else:
		if game.page == "home":
			game.select()
		if ticks == 1560:
			game.open_page("play")
		if ticks > 1560:
			Pilot.advance(game.race)
		else:
			game.race.step(0, false, false, false)
		game.entry += Game.Race.DT
		game.ui.queue_redraw()
		game.queue_scene()


func _physics_process(_delta):
	if not recording:
		return false
	advance()
	if ticks == 1770:
		game.headless_test = true
		game.update_music()
	return ticks > 1800
