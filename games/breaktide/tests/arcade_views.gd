extends "res://tests/showcase.gd"
## Exercise the actual menu, HUD, boss warning and optional lab displays.
func run():
	game = Game.new()
	game.demo = true
	game.profile_path = "user://arcade-views.json"
	root.add_child(game)
	game.set_physics_process(false)
	game.sound.music.stop()
	game.mode = game.arcade.SPEED
	await snap("01-select")
	game.mode = 2
	game.pick = [R.FLINT,R.ROOK]
	game.start()
	game.pause_game()
	await snap("02-pause")
	game.screen = "lab"
	game.lab.row = 2
	await snap("03-lab")
	game.lab.boxes = true
	game.lab.history = true
	game.lab.frames = true
	game.lab.drill = 1
	game.pick = [R.NYX,R.BRASS]
	game.stage.select(STAGE.NEON)
	game.start()
	var d = game.battle
	d.fighters[0].x = -105
	d.fighters[1].x = 105
	for tick in 11:
		var a = Duel.STILL.duplicate()
		if not tick: a.button = "mk"
		d.step(game.lab.commands(game,a,Duel.STILL))
		game.lab.observe(d)
		game.record_motion()
	await snap("04-hit")
	game.input.pad = true
	game.open_commands()
	game.commands.fighter = R.SUMI
	await snap("05-guide")
	game.mode = game.TOURNAMENT
	game.cup.draw(R.MAKO,1)
	game.cup.index = 2
	game.tournament_path()
	await snap("06-rival")
	game.cup.index = 5
	game.stage.select(STAGE.KEEP)
	game.pick = [R.MAKO,R.REGENT]
	game.bout = 5
	game.start()
	game.battle.boss = true
	game.battle.fighters[1].hp = 488
	game.battle.fighters[1].red = 488
	act("",67)
	await snap("07-boss")
	game.titles = 1
	game.screen = "victory"
	await snap("08-ending")
	game.mode = game.arcade.MISSIONS
	game.arcade.start(game)
	game.screen = "intro"
	game.timer = 47
	for actor in game.battle.fighters: actor.salute = 1.0
	await snap("09-goal")
	game.mode = 0
	game.pick = [R.BRIAR,R.LUMA]
	game.stage.select(STAGE.GROVE)
	game.start()
	game.battle.fighters[0].meter = 100
	game.battle.fighters[0].x = -103
	game.battle.fighters[1].x = 103
	act("ultimate",56)
	await snap("10-finish")
	game.mode = 2
	game.pick = [R.MAKO,R.TAIGA]
	game.start()
	game.pause_game()
	await snap("11-mako")
	game.screen = "result"
	game.mode = game.arcade.SURVIVAL
	game.arcade.summary = "12 WINS"
	await snap("12-score")
	game.quit_game()
