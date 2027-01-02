extends "res://tests/showcase.gd"

func run():
	game = load("res://main.tscn").instantiate()
	game.profile_path = "user://front-%d.json"%OS.get_process_id()
	root.add_child(game)
	game.set_physics_process(false)
	game.input.pad = true
	game.clock = 0.6
	game.front.age = 42
	await snap("01-title")
	game.front.index = 1
	await snap("02-cpu")
	game.screen = "settings"
	await snap("03-options")
	game.screen = "credits"
	await snap("04-credits")
	game.screen = "exit"
	await snap("05-quit")
	game.lesson.begin(game)
	game.lesson.index = 1
	game.lesson.reset(game)
	for i in 69:
		var cmd = Duel.STILL.duplicate()
		cmd.x = -1
		game.lesson.advance(game,cmd)
		game.record_motion()
	await snap("06-lesson")
	for i in 18:
		var cmd = Duel.STILL.duplicate()
		cmd.x = -1
		game.lesson.advance(game,cmd)
		game.record_motion()
	await snap("07-clear")
	game.lesson.leave(game)
	game.pick = [R.CORAL,R.SUMI]
	game.mode = game.TOURNAMENT
	game.choose()
	await snap("08-select")
	game.cup.draw(R.CORAL,1)
	game.cup.index = 4
	game.front.index = 0
	game.front.open(game)
	game.front.age = 50
	await snap("09-continue")
	game.mode = 0
	game.stage.select(STAGE.FORGE)
	game.start()
	game.screen = "fight"
	game.battle.fighters[0].x = -113
	game.battle.fighters[1].x = 113
	act("hk",14)
	await snap("10-match")
	game.quit_game()
