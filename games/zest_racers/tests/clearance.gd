extends SceneTree
## Recreate camera and timing complaints with the normal HUD, model and follow code.
const Race = preload("res://scripts/race.gd")
const DT := 1./120
var game
var output: String
func _initialize():
	call_deferred("run")

func snap(name: String):
	await process_frame
	await process_frame
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	if img.save_jpg(output+"/%s-%s-%s.jpg"%[root.size.x,game.quality,name],0.93)!=OK:
		quit(1)

func run():
	output = OS.get_environment("CAPTURE_DIR")
	if not "--test" in OS.get_cmdline_user_args() or output.is_empty():
		quit(2)
		return
	DirAccess.make_dir_recursive_absolute(output)
	game = load("res://main.tscn").instantiate()
	root.add_child(game)
	game.set_physics_process(false)
	game.mounted = false
	print(RenderingServer.get_current_rendering_method()," ",RenderingServer.get_video_adapter_name()," ",root.size," ",game.quality," msaa=",root.msaa_3d)
	var p = game.profile
	var all := "--all" in OS.get_cmdline_user_args()
	for reverse in [false,true]:
		p.reverse = reverse
		for t in (range(10) if all else [3,4,5,8]):
			p.track = t
			p.mode = Race.TRIAL
			game.start_race()
			var r = game.race
			var c = r.cars[0]
			var cut = r.track.cut
			var prefix := ("back" if reverse else "main")+str(t)
			c.speed = 35
			r.countdown = 0
			r.time = 9
			c.s = cut.start-0.1
			c.x = signf(cut.lane)*2.05
			c.angle = signf(cut.lane)*0.13
			for j in 140:
				r.tick(DT,signf(cut.lane),true,false,false)
				if j==[78,78,78,66,102,78,78,78,60,78][t] or (all and j in [36,120]):
					await snap(prefix+"-%03d"%j)
			if all:
				c.s = cut.end-13
				c.x = signf(cut.lane)*9.1
				c.angle = 0
				c.steer = 0
				await snap(prefix+"-exit")
	p.reverse = false
	p.track = 0
	p.mode = Race.SINGLE
	game.start_race()
	var r = game.race
	var c = r.cars[0]
	r.countdown = 0
	r.time = 8.7
	c.s = 200
	c.x = 0
	c.speed = 34
	c.held = Race.ICE
	var q = r.cars[1]
	q.x = -3.6
	for offset in [1.44,1.55,2.5,4.5,5.4]:
		q.s = c.s-offset
		r.position = 1
		await snap("pass%d"%roundi(100*offset))
	q.s = 0
	c.s = r.track.ramps[0].x-0.02
	for j in 168:
		r.tick(DT,0,true,false,j==123)
		if j==122:
			await snap("late")
	await snap("land")
	p.players = 1
	game.start_race()
	r = game.race
	q = r.cars[1]
	c = r.cars[0]
	r.countdown = 0
	r.time = 76
	for i in 6:
		r.cars[i].s = 3*r.track.length-20*i-20
		r.cars[i].cut_lap = 2
		r.cars[i].speed = 34
	c.s = 3*r.track.length-14
	c.held = Race.PORTAL
	q.s = 3*r.track.length-2.8
	r.order.sort_custom(r.in_front)
	for i in 56:
		r.tick(DT,0,true,false,false,i==0,false,false,[0,true,false,false,false,false,false])
		if i==11:
			await snap("finish")
		if r.done:
			break
	game.finish()
	await snap("winner")
	game.sound.stop_all()
	await create_timer(0.25).timeout
	quit()
