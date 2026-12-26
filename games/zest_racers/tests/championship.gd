extends SceneTree
## Controlled visual fixtures. Always use --test so they cannot overwrite a profile.
const Race = preload("res://scripts/race.gd")
var game
var dest: String
func _initialize():
	call_deferred("run")

func snap(title: String):
	await process_frame
	await process_frame
	await RenderingServer.frame_post_draw
	var pic := root.get_texture().get_image()
	var path := dest+"/%d-%s-%s.jpg"%[root.size.x,game.quality,title]
	if pic.save_jpg(path,0.94)!=OK:
		quit(1)
	print(title)

func run():
	dest = OS.get_environment("CAPTURE_DIR")
	if dest.is_empty() or not "--test" in OS.get_cmdline_user_args():
		quit(1)
		return
	DirAccess.make_dir_recursive_absolute(dest)
	game = load("res://main.tscn").instantiate()
	root.add_child(game)
	game.set_physics_process(false)
	game.mounted = false
	var p = game.profile
	print(RenderingServer.get_current_rendering_method()," ",RenderingServer.get_video_adapter_name()," ",root.size," ",game.quality," msaa=",root.msaa_3d)
	await snap("garage")
	p.reverse = true
	game.cursor = 4
	await snap("reverse")
	game.open_tour()
	await snap("intro")
	p.tour_cursor = 59
	await snap("locked")
	p.stars = 83
	for chapter in 6:
		for i in 6:
			p.medals[chapter*10+i] = 3-i%3
	p.tour_cursor = 10
	await snap("choices")
	for id in [10,18,59]:
		p.tour_cursor = id
		game.event_id = id
		if id==18:
			await snap("clean")
		if id==59:
			game.pad = true
			p.driver = 4
			p.kart = 4
			p.paint = 8
			await snap("final")
		game.start_race()
		var r = game.race
		var c = r.cars[0]
		var captured := false
		await snap("grid%d"%id)
		for i in 21000:
			preload("res://tests/pilot.gd").drive(r)
			r.events.clear()
			if i in [1100,1106,1112,1118,1124,1130,1136,1142,1148,1154]:
				game.world.update(r)
			if id==18 and not captured and c.scrapes>0:
				game.world.update(r)
				await snap("penalty")
				captured = true
			if i==1154:
				await snap("play%d"%id)
				game.pause()
				await snap("pause%d"%id)
				game.mode = "race"
			if r.done:
				break
		if not r.done:
			printerr("FAIL timeout ",id)
			quit(1)
			return
		game.finish()
		print("Mission ",id+1," time ",r.time," rank ",r.position," medal ",game.medal)
		if game.celebration:
			await snap("ceremony")
			game.back()
		await snap("result%d"%id)
		game.open_tour()
	p.driver = 0
	p.kart = 0
	p.paint = 0
	p.reverse = false
	game.go_garage()
	for split in [0,1]:
		p.track = 7
		p.players = split
		game.start_race()
		var r = game.race
		r.countdown = 0
		r.time = 12
		var c = r.cars[0]
		c.s = r.track.cut.start-33
		c.x = -4.1
		c.held = Race.TRAIL
		c.speed = 34
		r.cars[1].s = c.s-1.55
		r.cars[1].x = -0.55
		r.cars[1].held = Race.CHICKEN
		r.cars[1].speed = 18
		r.order.sort_custom(r.in_front)
		r.position = 1
		await snap("ice%d"%split)
		if not game.sound.engines.is_empty() and split:
			print("Engine pitch ",game.sound.engines[0].pitch_scale," ",game.sound.engines[1].pitch_scale)
		p.mode = Race.BATTLE
		game.start_race()
		r = game.race
		r.countdown = 0
		r.time = 75
		r.cars[1].score = 8
		r.cars[0].score = 8
		r.tick(1./120,0,true,false,true)
		await snap("overtime%d"%split)
		p.mode = Race.SINGLE
	game.sound.stop_all()
	await create_timer(0.2).timeout
	quit()
