extends SceneTree
## Representative HUD and gameplay previews, independent of the user's profile.
const Race = preload("res://scripts/race.gd")
var game
var output: String

func _initialize():
	call_deferred("review")

func snap(title):
	if "--quick" in OS.get_cmdline_user_args() and title not in ["duoplay","battle1","winner","style","sky","course1"]:
		await process_frame
		return
	await process_frame
	await process_frame
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	img.save_png(output+"/%s-%s-%s.png"%[root.size.x,game.quality,title])
	print(title)

func review():
	output = OS.get_environment("CAPTURE_DIR")
	if not "--test" in OS.get_cmdline_user_args() or output.is_empty():
		quit(2)
		return
	DirAccess.make_dir_recursive_absolute(output)
	game = load("res://main.tscn").instantiate()
	root.add_child(game)
	game.set_physics_process(false)
	print(RenderingServer.get_current_rendering_method()," ",RenderingServer.get_video_adapter_name()," ",root.size," ",game.quality," msaa=",root.msaa_3d)
	game.garage.age = 1.8
	await snap("garage")
	game.page = 1
	var p = game.profile
	p.merge({"driver":6,"kart":4,"paint":4,"wheel":1,"costume":1,"exhaust":1,"stars":14,"players":1},true)
	game.garage.select(p)
	game.garage.age = 1.8
	await snap("style")
	p.mode = Race.DAILY
	game.page = 0
	game.garage.select(game.selected())
	await snap("daily")
	p.mode = Race.SINGLE
	game.start_race()
	await snap("duogrid")
	var duo = game.race
	duo.countdown = 0.0
	for i in 460:
		duo.tick(1.0/120,0.17,true,false,false,i==375,i==372,false,[-0.12,true,false,false,false,i==424,false])
	await snap("duoplay")
	game.pause()
	await snap("pause")
	p.players = 0
	p.stars = 20
	p.costume = 0
	p.kart = 5
	p.driver = 7
	for k in 7:
		p.mode = Race.CUT if k==1 else Race.SINGLE
		p.track = k
		p.driver = (k+7)%8
		p.kart = [5,0,3,2,1,4,2][k]
		p.paint = k%6
		game.start_race()
		var r = game.race
		var c = r.cars[0]
		r.countdown = 0
		r.time = 12.3
		c.speed = 34
		c.s = r.track.zones[[2,1,1,0,0,0,0][k]].s-16
		c.x = 0
		c.held = [10,11,12,13,16,17,18][k]
		c.charge = 4.0+k
		r.position = 1
		c.window = 2.0
		c.combo = 3
		await snap("course%d"%k)
		if k==0:
			c.clone = 3
			c.warning = 0.16
			c.warn_dir = -1
			c.held = 14
			c.drift = 1.85
			await snap("parade")
		if k==5:
			c.invisible = 3.0
			await snap("vanish")
	for k in 2:
		p.mode = Race.BATTLE
		p.arena = k
		p.players = k
		game.start_race()
		var r = game.race
		r.countdown = 0
		for i in 176:
			r.tick(1.0/120,0.0,true,false,false,i==149,false,false,[0.21,true,false,false,false,false,false])
		await snap("battle%d"%k)
		if k==0:
			r.cars[0].score = 9
			r.tick(1.0/120,0.0,false,false,false)
			game.finish()
			await snap("winner")
	p.mode = Race.TRIAL
	p.track = 4
	game.start_race()
	var trial = game.race
	trial.countdown = 0.0
	for i in 18000:
		var c = trial.cars[0]
		var steering: float = trial.track.turn(c.s+6)*26-c.x*0.12-c.angle
		trial.tick(1.0/120,clampf(steering,-1,1),true,false,false)
		if trial.done:
			break
	game.finish()
	await snap("personal")
	game.start_race()
	game.race.countdown = 0
	game.race.time = 4.9
	game.race.cars[0].s = game.race.ghost_pose().x-7
	await snap("ghost")
	p.mode = Race.SKY
	p.players = 0
	game.round_id = 3
	game.start_race()
	var final = game.race
	final.cars[0].s = final.track.length*3-0.02
	final.cars[0].speed = 29
	final.countdown = 0
	final.time = 72
	final.tick(1.0/120,0.0,true,false,false)
	game.finish()
	await snap("sky")
	game.sound.stop_all()
	await create_timer(0.15).timeout
	quit()
