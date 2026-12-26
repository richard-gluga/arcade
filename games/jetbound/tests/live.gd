# Desktop production-timing smoke test, without screenshot or movie readback.
extends SceneTree

const Game = preload("res://scripts/game.gd")
const Pilot = preload("res://tests/pilot.gd")
var game: Game
var ticks := 0
var stage := 0


func _initialize():
	game = Game.new()
	# The dummy driver has no mixer to drain active streams on shutdown.
	if AudioServer.get_driver_name() == "Dummy":
		game.hud.sound = false
	game.profile = "user://motion-%d.save" % OS.get_process_id()
	root.add_child.call_deferred(game)
	setup.call_deferred()


func setup():
	game.set_physics_process(false)
	game.install(Game.Race.new(1))
	stage = 1


func _physics_process(_delta):
	if stage == 0:
		return false
	ticks += 1
	if ticks == 120 * 6:
		game.install(Game.Race.new(2))
		game.headless_test = true
		while game.race.elapsed < 67:
			Pilot.advance(game.race, 2)
		game.headless_test = false
	if ticks == 120 * 10:
		game.toggle_pause()
		game.toggle_pause()
	if ticks == 120 * 14:
		stage = 0
		game.close_game()
		DirAccess.remove_absolute(game.profile)
		return false
	Pilot.advance(game.race, 2)
	game.queue_scene()
	return false
