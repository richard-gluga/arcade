extends SceneTree

const Game = preload("res://scripts/main.gd")
var game: Game
var dest := OS.get_environment("CAPTURE_DIR")
var size_tag: String

func _initialize():
	call_deferred("run")

func run():
	game = Game.new()
	game.sandbox = true
	game.mode = "flight"
	root.add_child(game)
	game.set_physics_process(false)
	size_tag = str(root.size.x)
	for i in 23: await process_frame
	game.set_process(false)
	print("Review ", size_tag," ",game.quality, " scale ",root.scaling_3d_scale," MSAA ",root.msaa_3d)
	await snap("patrol")
	var sim := game.sim
	for i in 260:
		sim.step(1./120,Vector2.ZERO,Vector2.ZERO,false,false,false,false)
	sim.enemies[0].p = sim.pos + Vector3(-8,6,-146)
	sim.enemies[1].p = sim.pos + Vector3(39,10,-134)
	sim.enemies[2].p = sim.pos + Vector3(-52,-7,-167)
	sim.shots.append({"p":sim.pos+Vector3(11,2,-53),"v":Vector3(-35,0,250),"life":1.,"id":-1})
	sim.shots.append({"p":sim.pos+Vector3(-26,-5,-96),"v":Vector3(86,28,250),"life":1.,"id":-1})
	sim.wound(1,210)
	for i in 12: sim.step(1./120,Vector2(.45,.03),Vector2.ZERO,false,false,i>=10,false)
	await snap("salvo")
	sim.cockpit = true
	await snap("cockpit")
	sim.cockpit = false
	if "--scenes" in OS.get_cmdline_user_args():
		game.enter("title")
		game.world.preview_time = 0.
		await snap("title")
		game.enter("pause")
		await snap("pause")
		game.enter("chart",2)
		await snap("chart")
		game.enter("flight")
		sim.air_time = 0.
		sim.pos = sim.PORT+Vector3(-95,35,132)
		sim.basis = Basis.looking_at(sim.PORT-sim.pos)
		sim.effects.clear()
		sim.shots.clear()
		sim.remaining = 0
		await snap("approach")
		sim.dock(false)
		game.enter("dock",4)
		await snap("dock")
		game.cursor = 5
		await snap("osprey")
		game.page = 1
		game.cursor = 1
		await snap("kits")
		game.page = 2
		await snap("market")
		game.enter("choice")
		await snap("choice")
		sim.pilot.rep = 12
		sim.pilot.credits = 3000
		sim.pilot.trade(5)
		sim.launch()
		game.enter("flight")
		sim.waypoint = 1
		sim.pos = sim.BELT+Vector3(11,20,154)
		sim.basis = Basis.looking_at(sim.site()-sim.pos)
		sim.remaining = 0.
		sim.air_time = 0.
		sim.drill = 0
		sim.pressure = .53
		await snap("belt")
		sim.drill = -1
		sim.air_time = 0.
		sim.waypoint = 5
		sim.pos = sim.GIANT+Vector3(-14700,-9400,21100)
		sim.basis = Basis.looking_at(sim.GIANT-sim.pos)
		sim.vel = -sim.basis.z*2210.
		sim.spool = 1.
		sim.cruise = true
		game.world.camera.fov = 82.
		await snap("transfer")
		sim.spool = 0.
		sim.cruise = false
		sim.vel = -sim.basis.z*62.
		game.world.camera.fov = 65.
		sim.pos = sim.QUAY+Vector3(-310,38,467)
		sim.basis = Basis.looking_at(sim.QUAY-sim.pos)
		sim.waypoint = 5
		await snap("aurelia")
		sim.pos = sim.SOS+Vector3(-120,60,248)
		sim.basis = Basis.looking_at(sim.SOS-sim.pos)
		sim.update_sector(.01)
		sim.waypoint = 6
		sim.cycle()
		await snap("distress")
		sim.pilot.convoy = "saved"
		sim.pos = sim.SITES[2]+Vector3(0,12,125)
		sim.basis = Basis.looking_at(sim.SITES[2]-sim.pos)
		sim.waypoint = 2
		sim.begin_work(2)
		await snap("echo")
		sim.work = -1
		sim.pilot.charted = true
		sim.pilot.stripped = true
		sim.air_time = 0.
		sim.waypoint = 7
		sim.pos = sim.VAULT+Vector3(0,0,176)
		sim.basis = Basis.IDENTITY
		await snap("choir")
		sim.pilot.archive = true
		sim.gate = 3
		sim.pos = sim.REFUGE+Vector3(31,7,321)
		sim.basis = Basis.looking_at(sim.REFUGE-sim.pos)
		await snap("refuge")
		game.enter("chart",7)
		await snap("discovery")
	if "--orbit" in OS.get_cmdline_user_args():
		game.enter("flight")
		sim.effects.clear()
		sim.shots.clear()
		sim.remaining = 0.
		for i in 8:
			sim.basis = Basis(Vector3.UP,i*TAU/8.)
			await snap("turn%d"%i)
		for i in [2,3]:
			sim.waypoint = i
			sim.pos = sim.SITES[i]+Vector3(0,9,108)
			sim.basis = Basis.looking_at(sim.site()-sim.pos)
			await snap("site%d"%i)
	game.sound.stop_all()
	await create_timer(.5).timeout
	game.queue_free()
	await process_frame
	await create_timer(.12).timeout
	quit()

func snap(tag: String):
	var f := game.sim
	if f.target>=0 and f.pos.distance_to(f.enemies[f.target].p)>1800: f.cycle()
	if game.mode in ["title","dock","opening","intel","radio"]: game._process(0)
	else: game.world.update_view(0)
	game.hud.queue_redraw()
	await process_frame
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	if img.get_format() in [Image.FORMAT_RGBH,Image.FORMAT_RGBAH,Image.FORMAT_RGBF,Image.FORMAT_RGBAF]:
		img.convert(Image.FORMAT_RGBA8)
		img.linear_to_srgb()
	DirAccess.make_dir_recursive_absolute(dest)
	assert(img.save_png(dest.path_join("%s-%s-%s.png"%[size_tag,game.quality,tag]))==OK)
