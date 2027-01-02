extends SceneTree
const Game = preload("res://scripts/game.gd")
const Duel = preload("res://scripts/duel.gd")
var game

func _initialize():
	call_deferred("run")

func snap(key):
	game.queue_redraw()
	await RenderingServer.frame_post_draw
	var img = root.get_texture().get_image()
	if img.get_format() in [Image.FORMAT_RF,Image.FORMAT_RGBAH,Image.FORMAT_RGBAF]:
		img.convert(Image.FORMAT_RGBA8)
		img.linear_to_srgb()
	img.save_png(OS.get_environment("CAPTURE_DIR").path_join(key+".png"))

func setup(a,b):
	game.pick = [a,b]
	game.battle = Duel.new(a,b)
	game.screen = "fight"
	game.clock = 0.43

func act(move,count,other="",walk=0):
	for j in count:
		var a = Duel.STILL.duplicate()
		var b = Duel.STILL.duplicate()
		if not j:
			a.button = move
			b.button = other
		b.x = walk
		if not game.battle.freeze:
			game.clock += 1.0/60
		game.battle.step([a,b])
		game.record_motion()

func venues():
	for i in Game.Stages.MAPS.size():
		game.stage.select(i)
		setup(Game.R.MAKO,Game.R.BRASS)
		await snap("idle%d"%i)
		game.battle.fighters[0].meter = 100
		act("super",12,"rush")
		act("",24)
		await snap("surge%d"%i)
		if i==Game.Stages.NEON:
			game.pause_game()
			await snap("pause")
			game.mode = 2
			await snap("practice")
			game.mode = 0
			game.screen = "result"
			game.battle.winner = 0
			await snap("result")
		setup(Game.R.PEONY,Game.R.VOLT)
		game.battle.fighters[0].x = -135
		game.battle.fighters[1].x = 137
		act("rush",17,"hk")
		await snap("clash%d"%i)
		setup(Game.R.SUMI,Game.R.TAIGA)
		var side = 1 if i%2==0 else -1
		for f in game.battle.fighters:
			f.x = f.x*0.34+727*side
		game.battle.camera = 727*side
		act("rush",11,"hp")
		await snap("edge%d"%i)
		if i in [Game.Stages.NEON,Game.Stages.SANDS,Game.Stages.CARNIVAL]:
			game.input.pad = i!=Game.Stages.SANDS
			game.input.xbox = i==Game.Stages.CARNIVAL
			setup(Game.R.MAKO,Game.R.BRASS)
			game.screen = "intro"
			game.timer = 53
			await snap("intro%d"%i)
			game.screen = "select"
			game.browse_stages()
			await snap("menu%d"%i)

func finish():
	game.sound.music.stop()
	game.queue_free()
	await create_timer(0.55).timeout
	quit()

func run():
	game = Game.new()
	root.add_child(game)
	game.set_physics_process(false)
	game.input.pad = true
	game.input.xbox = false
	await process_frame
	game.stage.select(Game.Stages.QUAY)
	if "--stages" in OS.get_cmdline_user_args():
		await venues()
		await finish()
		return
	await snap("select")
	game.input.pad = false
	game.mode = 2
	game.phase = 1
	await snap("rival")
	game.phase = 0
	game.mode = 0
	game.input.pad = true
	setup(Game.R.MAKO,Game.R.BRASS)
	await snap("stance")
	game.battle.fighters[0].meter = 100
	act("super",12,"rush")
	await snap("cut")
	act("",24)
	await snap("surge")
	game.pause_game()
	await snap("pause")
	game.back_to = "pause"
	game.commands.open(game.pick[0],false)
	game.screen = "guide"
	await snap("guide")
	game.input.pad = false
	game.mode = 1
	await snap("keyboard")
	game.mode = 0
	game.input.pad = true
	game.input.xbox = true
	game.pick[0] = 4
	game.commands.open(game.pick[0],false)
	await snap("xbox")
	game.screen = "result"
	game.battle.winner = 0
	await snap("result")
	setup(Game.R.FLINT,Game.R.PEONY)
	act("cast",24)
	var forward = Duel.STILL.duplicate()
	forward.dash = -1
	game.battle.step([Duel.STILL,forward])
	act("",8)
	await snap("deflect")
	setup(Game.R.VOLT,Game.R.ROOK)
	game.battle.fighters[0].x = -80
	game.battle.fighters[1].x = 80
	act("rise",21)
	await snap("livewire")
	if "--short" not in OS.get_cmdline_user_args():
		game.input.pad = false
		game.mode = 2
		game.start()
		game.pause_game()
		await snap("practice")
		game.mode = 0
		for i in range(Game.R.MAKO,Game.R.REGENT,2):
			setup(i,i+1)
			await snap("pair%d"%i)
			act("cast",18,"cast")
			await snap("cast%d"%i)
			setup(i+1,i)
			game.battle.fighters[0].meter = 100
			act("super",41)
			await snap("blitz%d"%(i+1))
			setup(i,i+1)
			game.battle.fighters[0].meter = 100
			act("super",30)
			await snap("blitz%d"%i)
			setup(i+1,i)
			act("cast",16)
			await snap("shot%d"%(i+1))
			setup(i,i)
			act("rush",13,"hp")
			await snap("mirror%d"%i)
		setup(Game.R.TAIGA,Game.R.TAIGA)
		game.screen = "select"
		game.phase = 1
		game.mode = 2
		await snap("double")
		game.mode = 0
		game.phase = 0
		setup(2,3)
		await snap("rook")
		setup(4,5)
		await snap("kite")
		setup(3,4)
		act("cast",20,"cast")
		await snap("duel")
		setup(1,2)
		act("cast",21,"cast")
		await snap("wave")
		setup(0,5)
		game.battle.fighters[1].x = -23
		act("hk",14)
		await snap("kick")
		setup(5,3)
		game.battle.fighters[1].x = -115
		act("rise",17)
		await snap("rise")
		setup(4,5)
		game.battle.fighters[0].meter = 100
		act("super",41,"rush")
		await snap("spin")
		for i in [-1,1]:
			setup(1,3)
			for f in game.battle.fighters:
				f.x = f.x*0.34+727*i
			game.battle.camera = 727*i
			act("rush",11,"hk")
			await snap("edge%d"%i)
	await finish()
