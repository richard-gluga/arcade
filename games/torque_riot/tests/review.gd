extends SceneTree
const Game = preload("res://scripts/game.gd")
var game
var out := OS.get_environment("CAPTURE_DIR")
var views := OS.get_environment("CAPTURE_VIEWS").split(",",false)
func _initialize():
	call_deferred("review")
func review():
	if out.is_empty():
		push_error("Set CAPTURE_DIR to a scratch directory.")
		quit(1)
		return
	game = Game.new()
	game.can_save = false
	game.sound.silent = true
	root.add_child(game)
	game.set_physics_process(false)
	game.controls.pad = true
	game.controls.layout = "RG477V"
	game.demo = true
	print("Actual ",root.size," 3D scale ",root.scaling_3d_scale," MSAA ",root.msaa_3d," shadows ",game.world.sun.shadow_enabled)
	await process_frame
	await process_frame
	await capture("opening")
	game.controls.pad = false
	await capture("keyboard")
	game.controls.pad = true
	game.mode = Game.HELP
	await capture("controls")
	game.mode = Game.GRID
	game.choose_driver()
	for i in 4:
		game.cursor = i
		await capture("pick-"+Game.Drivers.ALL[i].id)
	game.controls.pad = false
	await capture("pick-keys")
	game.controls.pad = true
	game.controls.layout = "Xbox"
	await capture("pick-xbox")
	game.controls.layout = "RG477V"
	game.choose_car()
	game.open_shop()
	await capture("shop-empty")
	game.leave_shop()
	game.mode = Game.PICK
	for i in 4:
		game.cursor = i
		game.choose_car()
		for j in Game.Vehicles.STARTERS.size():
			if i!=0 and i!=j+1: continue
			game.car_cursor = j
			await capture("garage-"+Game.Drivers.ALL[i].id+"-"+Game.Vehicles.STARTERS[j].id)
	game.controls.pad = false
	await capture("garage-keys")
	game.controls.pad = true
	game.controls.layout = "Xbox"
	await capture("garage-xbox")
	game.controls.layout = "RG477V"
	for i in [1,2,3,0]:
		var driver: Dictionary = Game.Drivers.ALL[i]
		game.begin_race(driver,Game.Vehicles.STARTERS[[0,2,1,2][i]])
		await capture("grid-"+driver.id)
		game.race.countdown = 0
		for j in 240: game.advance({})
		await capture("play-"+driver.id)
		if i==1:
			# Place a test mine directly ahead to check the plow cue in the pack.
			var player: Dictionary = game.race.cars[0]
			game.race.shots.append({"owner":2,"s":player.s+.7,"x":player.x,"ttl":2.0,"mine":true})
			for j in 4: game.advance({})
			await capture("plow")
	game.begin_race(Game.Drivers.JETT,Game.Vehicles.RAZOR)
	game.race.countdown = 0
	game.demo = false
	# Hold the starting lane to drive directly across the first pad.
	for j in 195:
		game.advance({"gas":true,"steer":0.0,"brake":false,"rocket":false,"mine":false,"boost":false})
	await capture("pad")
	game.demo = true
	game.begin_race(Game.Drivers.JETT,Game.Vehicles.RUCKUS)
	await capture("grid")
	game.race.countdown = 0
	var jumped := false
	var reward := false
	var wreck := false
	for i in 6800:
		game.advance({})
		if not reward and game.bonus_time>0:
			reward = true
			await capture("payout-hit")
		if not wreck and game.race.wrecks>0:
			wreck = true
			await capture("payout-wreck")
		if not jumped and game.race.cars[0].air>=3.0:
			jumped = true
			await capture("jump")
		if i in [90,180,287,383,774,860,1335]:
			await capture("frame%d"%i)
		if i==180:
			game.pause()
			game.menu = 1
			await capture("pause")
			game.controls.layout = "Xbox"
			await capture("alternate")
			game.controls.pad = false
			await capture("keyboard-help")
			game.controls.pad = true
			game.controls.layout = "RG477V"
			game.pause()
		if game.mode==game.RESULT:
			await capture("results")
			break
	game.shop.cash += 1000 # Earlier races in this shop preview.
	game.open_shop()
	await capture("shop-engine")
	game.purchase()
	await capture("shop-bought")
	game.select_part(1)
	await capture("shop-tires")
	game.select_part(2)
	await capture("shop-armor")
	game.select_part(3)
	await capture("shop-rocket")
	game.controls.pad = false
	await capture("shop-keys")
	game.controls.layout = "Xbox"
	game.controls.pad = true
	await capture("shop-xbox")
	game.controls.layout = "RG477V"
	game.select_part(2)
	game.purchase()
	game.leave_shop()
	await capture("results-spent")
	game.choose_driver()
	game.choose_car()
	await capture("garage-fitted")
	for vehicle in Game.Vehicles.STARTERS:
		for part in Game.Shop.PARTS:
			for tier in 2:
				game.shop.cash = 3000
				game.shop.buy(vehicle.id,part)
	game.choose_car()
	await capture("garage-max")
	for i in 3:
		game.car_cursor = i
		game.open_shop()
		await capture("max-"+Game.Vehicles.STARTERS[i].id)
		game.leave_shop()
		game.begin_race(Game.Drivers.JETT,Game.Vehicles.STARTERS[i])
		game.race.countdown = 0
		for j in 207: game.advance({})
		await capture("race-max-"+Game.Vehicles.STARTERS[i].id)
		game.choose_driver()
		game.choose_car()
	# Race the final boss with the full build to check the bonus breakdown.
	for id in 24: game.tour.record(id,1,90)
	game.travel()
	game.choose_driver()
	game.choose_car()
	game.begin_race(Game.Drivers.JETT,Game.Vehicles.RAZOR)
	game.race.countdown = 0
	for step in 12000:
		game.advance({})
		if game.mode==Game.RESULT: break
	await capture("boss-prizes")
	game.queue_free()
	await process_frame
	quit()
func capture(id: String):
	if not views.is_empty() and id not in views: return
	game.world.sync(game.mode==game.GRID)
	game.hud.queue_redraw()
	await process_frame
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	if img.get_format()>=Image.FORMAT_RF:
		img.convert(Image.FORMAT_RGBA8)
		img.linear_to_srgb()
	DirAccess.make_dir_recursive_absolute(out)
	img.save_png(out+"/"+id+".png")
