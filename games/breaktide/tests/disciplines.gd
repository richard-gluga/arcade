extends "res://tests/showcase.gd"
## One live exchange per fighter. --stills renders contact sheets using the
## very same inputs as --write-movie, without a frame-rate dependency.
const ACTIONS = [
	["mp",215,7], ["cast",382,23], ["cast",212,15], ["cast",392,18],
	["cast",306,13], ["cast",336,14], ["hk",329,14], ["hk",361,17],
	["cast",566,20], ["cast",414,12], ["hk",323,17], ["super",281,25],
	["cast",459,15], ["cast",359,18], ["cast",309,24], ["cast",453,28],
	["cast",544,28], ["cast",367,33], ["cast",394,26]
]

func run():
	var stills = "--stills" in OS.get_cmdline_user_args()
	game = Game.new()
	game.demo = true
	game.profile_path = "user://disciplines.json"
	root.add_child(game)
	game.set_physics_process(false)
	game.sound.music.stop()
	game.shake_on = false
	game.mode = 2
	for id in R.COUNT:
		game.pick = [id,(id+4)%R.COUNT]
		game.start()
		game.stage.select(VENUES[id])
		var d = game.battle
		var action = ACTIONS[id]
		var player = d.fighters[0]
		player.x = -action[1]/2.0
		d.fighters[1].x = action[1]/2.0
		if action[0]=="super":
			player.meter = 100
		for tick in range(-10,91):
			var a = Duel.STILL.duplicate()
			var b = Duel.STILL.duplicate()
			if tick==0:
				a.button = action[0]
			if id==R.FLINT and tick==23:
				a.button = "cast"
			if id==R.KITE and tick==25:
				a.button = "hk"
			if id==R.VEX and tick==49:
				a.button = "mk"
			if id==R.ROOK:
				b.x = 1
				b.anchor = true
			if not d.freeze:
				game.clock += 1.0/60
			d.step([a,b])
			game.record_motion()
			if stills:
				if tick in [action[2]-6,action[2],action[2]+15]:
					await snap("%02d-%s-%02d"%[id,R.DATA[id].name,tick])
			else:
				game.sound.consume(d.sounds)
				game.queue_redraw()
				await RenderingServer.frame_post_draw
		if stills and id in [R.HEX,R.REGENT,R.VOLT,R.BRASS]:
			game.commands.open(game.pick[0],false)
			game.screen = "guide"
			game.back_to = "fight"
			game.commands.standing = true
			await snap("guide-"+R.DATA[id].name)
		print(R.DATA[id].name," / ",action[0]," / ",player.total," hits")
	game.quit_game()
