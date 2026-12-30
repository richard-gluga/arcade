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
	print("Actual ",root.size," scale ",root.scaling_3d_scale," MSAA ",root.msaa_3d," shadows ",game.world.sun.shadow_enabled)
	game.choose_driver()
	game.choose_car()
	await capture("starters")
	game.car_cursor = 4
	game.refresh_garage()
	await capture("locked")
	for i in 25: game.tour.record(i,1,80)
	game.shop.cash = 35000
	for group in range(1,6):
		game.car_cursor = Game.Vehicles.first(group)
		game.refresh_garage()
		await capture("pair%d"%group)
		if group==1:
			game.confirm_car = true
			await capture("confirm")
			game.confirm_car = false
		game.shop.buy_car(game.car_cursor,game.tour)
		game.car_cursor += 1
		game.refresh_garage()
		await capture("other%d"%group)
		game.shop.buy_car(game.car_cursor,game.tour)
	game.controls.pad = false
	await capture("keys")
	game.controls.pad = true
	game.open_shop()
	await capture("shop")
	game.leave_shop()
	for course in [5,20]:
		game.race.reset(Game.Drivers.JETT,Game.Vehicles.RIVET,{},course)
		game.enter_track()
		await capture("grid%d"%course)
		game.demo = false
		game.race.countdown = 0
		for i in 150:
			var control := game.race.pilot(game.race.cars[0])
			control.rocket = i==62
			game.advance(control)
			if i in [48,66,75,148]: await capture("hero%d-%d"%[course,i])
	var tuned := {"tires":2,"armor":2,"engine":2,"nitro":2,"rockets":2}
	for index in range(3,Game.Vehicles.ALL.size()):
		var car: Dictionary = Game.Vehicles.ALL[index]
		var id := Game.Vehicles.requirement(index)
		game.race.reset(Game.Drivers.ALL[(index-3)%4],car,{},id)
		game.enter_track()
		game.race.countdown = 0
		for i in 253:
			var input := game.race.pilot(game.race.cars[0])
			input.rocket = i==54
			game.advance(input)
			if i==58 or i==72: await capture(car.id+"-%d"%i)
		await capture("race-"+car.id)
		game.shop.fleet[car.id] = tuned
		game.choose_driver()
		game.choose_car()
		if Game.Vehicles.slot(index)==1: await capture("max%d"%Game.Vehicles.page(index))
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
