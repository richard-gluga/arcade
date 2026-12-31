extends "res://tests/review.gd"
## One rendered frame per combat tick. Reuse the inputs to compare revisions.
const R = Game.R

func run():
	game = Game.new()
	game.demo = true
	game.profile_path = "user://flow-check.json"
	root.add_child(game)
	game.set_physics_process(false)
	var clips = [
		[R.FLINT,R.ROOK,0,530,205],
		[R.MAKO,R.BRASS,1,480,158],
		[R.CORAL,R.ZEPH,3,430,176],
		[R.KITE,R.REGENT,10,570,138]
	]
	for i in clips.size():
		var shot = clips[i]
		setup(shot[0],shot[1])
		game.stage.select(shot[2])
		var d = game.battle
		d.fighters[0].x = -shot[3]/2.0
		d.fighters[1].x = -d.fighters[0].x
		d.fighters[0].meter = 100
		game.shake_on = false
		for age in shot[4]:
			var a = Duel.STILL.duplicate()
			var b = Duel.STILL.duplicate()
			match i:
				0:
					if age in range(15,53): a.x = 1
					if age==57: a.button = "hp"
					if age==104: a.button = "hk"
					if age in range(131,151): b.x = -1
					if age==155: b.button = "rise"
				1:
					if age in range(0,27): a.x = 1
					if age==6: a.jump = true
					if age==21: a.button = "mk"
					if age in range(0,52):
						b.x = 1
						b.anchor = true
					if age==58: a.button = "rush"
					if age==119: b.button = "cast"
				2:
					if age in range(0,30): a.x = 1
					if age==32: a.button = "lp"
					if age==39: a.button = "mp"
					if age==51: a.button = "rise"
					if age in range(104,124): a.x = -1
					if age==126: b.button = "rush"
				3:
					if age==5: a.button = "super"
					if age==103: b.button = "cast"
			if a.button in ["hp","hk"]: a.strength = 2
			if not d.freeze:
				game.clock += 1.0/60
			d.step([a,b])
			game.record_motion()
			game.queue_redraw()
			await RenderingServer.frame_post_draw
	game.sound.music.stop()
	quit()
