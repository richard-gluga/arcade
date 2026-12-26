extends SceneTree
## Matched HUD-on gate, branch and main road checks. Use -- --test --pilot for one circuit.
const Race = preload("res://scripts/race.gd")
var game
var output: String

func _initialize():
	call_deferred("review")

func snap(title):
	await process_frame
	await process_frame
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	var path := output+"/%s-%s-%s.jpg"%[root.size.x,game.quality,title]
	img.save_jpg(path,0.93)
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
	game.mounted = false  # Keep synthetic captures running when the window manager shifts focus.
	print(RenderingServer.get_current_rendering_method()," ",RenderingServer.get_video_adapter_name()," ",root.size," ",game.quality," msaa=",root.msaa_3d)
	game.profile.reverse = "--reverse" in OS.get_cmdline_user_args()
	var pilot := "--pilot" in OS.get_cmdline_user_args()
	if not pilot:
		game.cursor = 4
		game.profile.track = 8
		await snap("map")
		game.cursor = 3
		game.profile.mode = Race.WILD
		await snap("cup")
		game.profile.mode = Race.SINGLE
	var ids = [7] if pilot else range(Race.Course.COUNT)
	if "--wild" in OS.get_cmdline_user_args():
		ids = Race.CUPS[Race.WILD]
	for i in ids:
		game.profile.track = i
		game.start_race()
		var race = game.race
		var t = race.track
		var cut = t.cut
		var c = race.cars[0]
		if not pilot and i==9:
			await snap("grid")
		c.speed = 34
		c.held = Race.CHICKEN
		race.position = 1
		race.countdown = 0
		race.time = 9.7
		c.s = t.zones[0].s-22.0
		c.x = 0
		await snap("%d-road"%i)
		c.s = cut.start-25
		c.x = cut.lane
		await snap("%d-gate"%i)
		c.s = cut.start-0.05
		for step in 600:
			var bend: float = cut.bend(c.s) if c.branch else t.turn(c.s)
			var steer := clampf(bend*c.speed*0.48-c.angle-(c.x-cut.lane)*0.24,-1,1)
			race.tick(1.0/120,steer,true,false,false)
			if step==70 and pilot:
				await snap("%d-start"%i)
			if step==roundi(cut.length*0.374*120/40):
				await snap("%d-branch"%i)
			if step==roundi(cut.length*0.89*120/40) and pilot:
				await snap("%d-exit"%i)
			if not c.branch:
				break
	if not pilot:
		game.profile.track = 8
		game.profile.players = 1
		game.start_race()
		var r = game.race
		r.countdown = 0
		r.time = 11.4
		var p1 = r.cars[0]
		var p2 = r.cars[1]
		var cut = r.track.cut
		p1.s = cut.start+cut.span*0.34
		p1.x = cut.lane
		p1.branch = true
		p1.speed = 36
		p2.s = cut.start-21
		p2.x = 0
		p2.speed = 33
		await snap("split")
	game.sound.stop_all()
	await create_timer(0.15).timeout
	quit()
