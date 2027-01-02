extends "res://tests/showcase.gd"
## Reproducible visual comparison at one render per simulation tick.
func run():
	game = Game.new()
	game.demo = true
	game.profile_path = "user://arcade-reel.json"
	root.add_child(game)
	game.set_physics_process(false)
	game.sound.stage_music(STAGE.NEON,true)
	game.mode = 0
	for shot in [
		[R.ROOK,R.FLINT,STAGE.QUAY,"throw",89],
		[R.MAKO,R.FLINT,STAGE.FLEET,"throw",89],
		[R.TAIGA,R.FLINT,STAGE.FROST,"throw",89],
		[R.NYX,R.BRASS,STAGE.NEON,"link",105],
		[R.KITE,R.REGENT,STAGE.BLOSSOM,"link",105],
		[R.SUMI,R.VEX,STAGE.GROVE,"parry",107],
		[R.VOLT,R.ROOK,STAGE.FORGE,"ultimate",132],
		[R.BRIAR,R.LUMA,STAGE.GROVE,"ultimate",146],
		[R.MAKO,R.REGENT,STAGE.KEEP,"crown",120],
		[R.HEX,R.PEONY,STAGE.CARNIVAL,"ultimate",151]]:
		game.pick = [shot[0],shot[1]]
		game.stage.select(shot[2])
		game.start()
		var d = game.battle
		var f = d.fighters[0]
		var o = d.fighters[1]
		var book = Duel.Schools.BOOK[f.id]
		f.x = -80
		o.x = 80
		d.boss = shot[3]=="crown"
		if d.boss:
			o.hp = 490
			o.red = 490
			o.x = 290
			f.x = -290
			game.mode = game.TOURNAMENT
			game.bout = game.Cup.FINAL
		if shot[3]=="ultimate": f.meter = 100
		var follow = false
		for t in shot[4]:
			var a = Duel.STILL.duplicate()
			var b = Duel.STILL.duplicate()
			if t==13 and shot[3] in ["throw","ultimate"]: a.button = shot[3]
			if shot[3]=="link":
				if t==13: a.button = book[0]
				if f.action.get("confirm",false) and not follow:
					a.button = book[1]
					follow = true
				if f.id==R.KITE and f.y<-75 and f.pose=="ready": a.button = "hk"
			if shot[3]=="parry":
				if t==15: b.button = "mp"
				if t==21: a.tap = 1
				if t==28: a.button = "cast"
			if d.boss and t>71: a.x = -1
			if d.final_scene and d.final_scene.age>18:
				var path = Duel.Ultimate.FINISH[f.id][1]
				if path=="Down": a.down = true
				else: a.x = f.dir if path=="Forward" else -f.dir
			if not d.freeze: game.clock += 1.0/60
			d.step([a,b])
			game.record_motion()
			game.sound.consume(d.sounds)
			game.queue_redraw()
			await RenderingServer.frame_post_draw
		print(R.DATA[f.id].name,"  ",shot[3],"    ",f.hp," / ",o.hp)
		game.mode = 0
	game.quit_game()
