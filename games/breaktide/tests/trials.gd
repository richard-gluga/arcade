extends "res://tests/cup.gd"

func run():
	game = Preview.new()
	game.demo = true
	root.add_child(game)
	game.set_physics_process(false)
	await process_frame
	print("Trials review ",root.size," Full ",game.full)
	game.input.pad = true
	await snap("cover")
	game.mode = Game.TOURNAMENT
	await snap("select")
	game.tournament_path()
	game.draft.opponents = [R.FLINT,R.KITE,R.SUMI,R.PEONY,R.ROOK,R.REGENT]
	await snap("ladder")
	game.trial_board()
	await snap("first")
	game.trials.change(1)
	game.trial_board()
	await snap("locked")
	game.trials.best = 5
	for i in 6:
		game.trials.slot = i
		game.trials.result = ""
		game.trial_board()
		await snap("board%d"%i)
		game.begin_trial()
		await snap("battle%d"%i)
		if i==2:
			game.pause_game()
			await snap("pause")
		if i==3:
			game.screen = "fight"
			act("super",12,"cast")
			act("",33)
			await snap("surge_trial")
		game.trials.won.append(game.trials.rival())
		game.trials.result = "UNLOCKED"
		game.trial_board()
		if i==0:
			await snap("reward")
		if i==5:
			await snap("complete")
	game.input.pad = false
	game.trials.result = "GOAL MISSED"
	await snap("retry")
	game.titles = 1
	game.mode = 0
	game.pick = [R.HEX,R.LUMA]
	game.choose()
	await snap("all")
	game.mode = 1
	game.phase = 1
	await snap("local")
	game.phase = 0
	game.mode = 0
	if "--short" in OS.get_cmdline_user_args():
		await finish()
		return
	game.stage.select(Game.Stages.FORGE)
	setup(R.CRAG,R.MAKO)
	await snap("stance")
	act("cast",25)
	await snap("shot")
	setup(R.CRAG,R.MAKO)
	game.battle.fighters[0].meter = 100
	act("super",37,"rush")
	await snap("surge")
	for id in range(R.ZEPH,R.COUNT):
		for move in Duel.SPECIAL:
			await sample(id,move)
	await finish()
