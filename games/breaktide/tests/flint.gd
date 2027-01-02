extends "res://tests/review.gd"
## One frame per 60 Hz tick. The two comparison takes use the same inputs.
const R = Game.R
const SHOTS = [
	[Game.Stages.QUAY,R.ROOK,540,166,{16:"guard",60:"walk",76:"load",82:"contact",86:"follow",133:"kick"}],
	[Game.Stages.NEON,R.VEX,560,120,{19:"jump",31:"dive",60:"land",84:"sweep"}],
	[Game.Stages.FORGE,R.BRASS,217,128,{26:"chain",47:"rise",101:"stance"}],
	[Game.Stages.BLOSSOM,R.PEONY,495,109,{18:"cinder",66:"reset"}],
	[Game.Stages.KEEP,R.REGENT,690,152,{24:"shot",103:"horizon",135:"surge"}]
]

func run():
	game = Game.new()
	game.demo = true
	game.profile_path = "user://flint-demo.json"
	root.add_child(game)
	game.set_physics_process(false)
	var args = OS.get_cmdline_user_args()
	var reel = "--reel" in args
	var classic = "--original" in args
	var artist = game.artist
	game.mode = 2
	game.flint_preview = true
	game.shake_on = false
	for i in SHOTS.size():
		var shot = SHOTS[i]
		game.stage.select(shot[0])
		game.pick = [R.FLINT,shot[1]]
		var start = Time.get_ticks_msec()
		game.start()
		if classic:
			game.artist.flint = null
		elif i==0:
			var pixels = 0
			for page in artist.flint.pages:
				pixels += page.get_width()*page.get_height()
			print("Flint ",root.size," Full ",game.full," pages ",artist.flint.pages.size(),
				" uncompressed RGBA MiB ",pixels*4/1048576," loaded in ",Time.get_ticks_msec()-start," ms")
		var d = game.battle
		var f = d.fighters[0]
		f.x = -shot[2]/2.0
		d.fighters[1].x = -f.x
		for age in shot[3]:
			var a = Duel.STILL.duplicate()
			var b = Duel.STILL.duplicate()
			match i:
				0:
					if age>=30 and age<68: a.x = 1
					if age==71: a.button = "hp"
					if age>=113 and age<120: a.x = 1
					if age==120: a.button = "hk"
					if age>=111 and age<127: b.x = -1
				1:
					if age<31: a.x = 1
					if age==9: a.jump = true
					if age==22: a.button = "hk"
					if age>=65 and age<97: a.down = true
					if age==71: a.button = "hk"
					if age>=44 and age<73: b.x = -1
				2:
					if age==10: a.button = "lp"
					if age==17: a.button = "mp"
					if age==29: a.button = "rise"
					if age>=11 and age<38: b.x = -1
					if age>=90 and age<110: a.x = -1
				3:
					if age==8: a.button = "rush"
					if age==76: b.button = "cast"
				4:
					if age==6: a.button = "cast"
					if age==74: a.button = "super"
			if a.button in ["lp","lk"]: a.strength = 0
			if a.button in ["hp","hk"]: a.strength = 2
			if not d.freeze:
				game.clock += 1.0/60
			d.step([a,b])
			game.record_motion()
			if reel:
				game.queue_redraw()
				await RenderingServer.frame_post_draw
			elif shot[4].has(age):
				var p = artist.tracks[0].back()
				print(shot[4][age]," ",p.clip," ",p.cel_index," combo ",f.total)
				await snap(shot[4][age])
		if not reel and i==0 and not classic:
			game.pause_game()
			game.cursor = 2
			await snap("pause")
			game.back()
	game.sound.music.stop()
	game.queue_free()
	if not reel:
		await create_timer(0.6).timeout
	quit()
