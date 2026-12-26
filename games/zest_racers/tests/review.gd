extends SceneTree
var game
var output: String
func _initialize():
	call_deferred("review")

func snap(title: String):
	await process_frame
	await process_frame
	await RenderingServer.frame_post_draw
	var image := root.get_texture().get_image()
	image.save_png(output+"/%s-%s-%s.png"%[root.size.x,game.quality,title])
	print(title)

func review():
	if not "--test" in OS.get_cmdline_user_args():
		quit(1)
		return
	game = load("res://main.tscn").instantiate()
	root.add_child(game)
	game.set_physics_process(false)
	output = OS.get_environment("CAPTURE_DIR")
	if output.is_empty():
		quit(1)
		return
	DirAccess.make_dir_recursive_absolute(output)
	print(RenderingServer.get_current_rendering_method()," ",RenderingServer.get_video_adapter_name()," ",root.size," ",game.quality," msaa=",root.msaa_3d)
	game.garage.age = 1.8
	await snap("garage")
	for i in range(1,6):
		game.profile.driver = i
		game.profile.paint = i
		game.profile.kart = i%4
		game.cursor = i
		game.garage.select(game.profile)
		game.garage.age = 2.5
		await snap("driver%d"%i)
	game.profile.mode = 1
	for i in 3:
		game.profile.driver = i
		game.profile.paint = i
		game.profile.kart = i
		game.round_id = i
		game.start_race()
		var race = game.race
		var me = race.cars[0]
		if i==0:
			await snap("grid")
		race.countdown = 0
		for t in 1100:
			var turn: float = race.track.turn(me.s+5)
			race.tick(1.0/120,clampf(turn*24-me.x*0.095-me.angle*1.5,-1,1),true,false,t>493 and t<657,t==432)
			if t in [390,480,645,720,1060]:
				await snap("track%d-%d"%[i,t])
		if i==0:
			me.held = race.ICE
			race.activate(0)
			me.held = race.GUARD
			race.activate(0)
			me.held = race.BEE
			race.pulse(0,race.BOOM)
			for tick in 21:
				race.tick(1.0/120,0,true,false,false)
			await snap("burst")
			game.pause()
			await snap("pause")
			game.mode = "race"
		for t in 17000:
			var steer: float = race.track.turn(me.s+6)*26-me.x*0.12-me.angle
			race.tick(1.0/120,clampf(steer,-1,1),true,false,false,true)
			if race.done:
				break
		game.finish()
		await snap("cup%d"%i)
		if "--tour" in OS.get_cmdline_user_args():
			game.mode = "race"
			for j in 15:
				me.s = race.track.length*j/15.0
				me.x = 0.0
				me.yaw = 0.0
				me.angle = 0.0
				await snap("tour%d-%02d"%[i,j])
	game.profile.mode = 2
	game.profile.track = 2
	game.start_race()
	var trial = game.race
	trial.countdown = 0
	for t in 18000:
		var c = trial.cars[0]
		var steer: float = trial.track.turn(c.s+6)*26-c.x*0.12-c.angle
		trial.tick(1.0/120,clampf(steer,-1,1),true,false,false,false)
		if t==380:
			await snap("trial")
		if trial.done:
			break
	game.finish()
	await snap("laps")
	game.sound.stop_all()
	await create_timer(0.15).timeout
	quit()
