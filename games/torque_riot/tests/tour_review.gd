extends SceneTree
const Game = preload("res://scripts/game.gd")
var game: Game
var out := OS.get_environment("CAPTURE_DIR")
func _initialize():
	call_deferred("review")
func review():
	if out.is_empty():
		quit(1)
		return
	DirAccess.make_dir_recursive_absolute(out)
	game = Game.new()
	game.can_save = false
	game.sound.silent = true
	root.add_child(game)
	game.set_physics_process(false)
	game.controls.pad = true
	game.controls.layout = "RG477V"
	game.demo = true
	print("Actual ",root.size," scale ",root.scaling_3d_scale," MSAA ",root.msaa_3d," shadows ",game.world.sun.shadow_enabled)
	await process_frame
	await capture("title")
	game.travel()
	await capture("tour")
	game.route = 14
	await capture("locked")
	for id in 25:
		if id!=24: game.tour.record(id,1+id%4 if id%5!=4 else 1,91.2)
		if id%5==3:
			game.route = id+1
			await capture("boss%d"%id)
	game.controls.pad = false
	game.route = 24
	await capture("tour-keys")
	game.controls.pad = true
	for id in range(4,25,5): game.tour.scores[id] = 0
	for id in [0,4,5,9,10,14,15,19,20,24]:
		game.race.reset(Game.Drivers.JETT,Game.Vehicles.RUCKUS,{},id)
		game.enter_track()
		await capture("grid%d"%id)
		game.race.countdown = 0
		for j in 250: game.advance({})
		await capture("race%d"%id)
		var spot: Vector2 = game.race.road.hazards[0]
		game.race.cars[0].lap = 2
		game.race.cars[0].s = game.race.road.length + spot.x - 7
		game.race.cars[0].split = 0
		await capture("event%d"%id)
		if game.race.road.boss:
			# Check first-clear banners and destination prompts.
			game.race.elapsed = 94.1
			game.race.cars[0].s = game.race.road.length*3
			game.race.cars[0].lap = 3
			game.advance({})
			await capture("champion" if id==24 else "clear%d"%id)
	game.tour.record(24,1,95)
	game.shop.purchased.append("eclipse")
	game.route=24
	game.mode=Game.EVENTS
	for id in [1,7,8,9,10]:
		game.event_index=id
		await capture("menu%d"%id)
	for id in range(1,11):
		game.race.reset(Game.Drivers.KITE,Game.Vehicles.ECLIPSE,{},0 if id==10 else 24,id)
		game.enter_track()
		game.race.countdown=0
		for i in 610: game.advance({})
		await capture("special%d"%id)
		game.race.cars[0].finish=game.race.elapsed
		game.settle()
		await capture("special-end%d"%id)
		if id==7:
			game.retry()
			game.demo=false
			game.race.countdown=0
			for i in 177: game.advance({"gas":true,"brake":false,"steer":.08,"mine":false,"rocket":false,"boost":false})
			await capture("ghost")
			game.demo=true
	game.queue_free()
	await process_frame
	quit()
func capture(id: String):
	game.world.sync(game.mode==Game.GRID)
	game.hud.queue_redraw()
	await process_frame
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	if img.get_format()>=Image.FORMAT_RF:
		img.convert(Image.FORMAT_RGBA8)
		img.linear_to_srgb()
	img.save_png(out+"/"+id+".png")
