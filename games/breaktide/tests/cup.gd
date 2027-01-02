extends "res://tests/motion.gd"

class Preview:
	extends "res://scripts/game.gd"
	func load_profile():
		pass
	func save_profile():
		pass

func run():
	game = Preview.new()
	game.demo = true
	root.add_child(game)
	game.set_physics_process(false)
	await process_frame
	print("Tournament review ",root.size," Full ",game.full)
	await snap("default")
	game.input.pad = true
	await snap("cover")
	game.mode = Game.TOURNAMENT
	await snap("select")
	game.tournament_path()
	game.draft.opponents = [R.FLINT,R.KITE,R.SUMI,R.PEONY,R.ROOK,R.REGENT]
	await snap("ladder")
	game.input.pad = false
	game.fight_bout()
	game.cup.index = 3
	game.outcome = "win"
	game.tournament_path()
	await snap("progress")
	game.tournament_path(true)
	await snap("warning")
	game.cup.index = 5
	game.tournament_path()
	await snap("bossladder")
	game.outcome = "loss"
	game.tournament_path()
	await snap("retry")
	game.input.pad = true
	game.demo = false
	game.fight_bout()
	game.demo = true
	game.screen = "fight"
	await snap("boss")
	act("cast",32,"rush")
	await snap("challenge")
	setup(R.MAKO,R.REGENT)
	game.battle.fighters[1].meter = 100
	act("cast",12,"super")
	await snap("cutin")
	act("",24)
	await snap("king")
	game.pause_game()
	await snap("options")
	game.screen = "victory"
	game.titles = 1
	game.cup.index += 1
	game.preview_time = 1.75
	await snap("victory")
	game.input.pad = false
	game.mode = 0
	game.pick = [R.REGENT,R.MAKO]
	game.choose()
	await snap("unlock")
	game.commands.open(game.pick[0],false)
	game.screen = "guide"
	game.back_to = "select"
	await snap("guide")
	game.screen = "select"
	game.pick[1] = R.REGENT
	game.start()
	await snap("mirror")
	for move in Duel.SPECIAL:
		await sample(R.REGENT,move)
	await finish()
