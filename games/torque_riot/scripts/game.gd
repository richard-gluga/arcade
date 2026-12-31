extends Node

const Drivers = preload("res://scripts/drivers.gd")
const Vehicles = preload("res://scripts/vehicles.gd")
const Garage = preload("res://scripts/garage.gd")
const Shop = preload("res://scripts/shop.gd")
const Tour = preload("res://scripts/tour.gd")
const League = preload("res://scripts/league.gd")
const Race = preload("res://scripts/race.gd")
const World = preload("res://scripts/world.gd")
const Hud = preload("res://scripts/hud.gd")
const Controls = preload("res://scripts/controls.gd")
const Sound = preload("res://scripts/sound.gd")
const SAVE := "user://save.json"
const QUALITY := ["Auto","Full","Performance"]
enum { GRID, PICK, CAR, HELP, RUN, PAUSE, RESULT, SHOP, TOUR, EVENTS }
var league := League.new()
var heats := {}
var event_index := 0
var event_bonus := 0
var cleared_boss := false
var tour := Tour.new()
var tour_origin := GRID
var route := 0
var points_gained := 0
var new_world := false
var hazard_time := 0.0
var race := Race.new()
var world := World.new()
var garage := Garage.new()
var shop := Shop.new()
var shop_origin := CAR
var part_index := 0
var preview_part := true
var shop_notice := ""
var bonus_text := ""
var bonus_time := 0.0
var hud := Hud.new()
var controls := Controls.new()
var sound := Sound.new()
var mode := GRID
var menu := 0
## Empty until the player confirms a car. A forced event setup can differ from this.
var pairing := {}
var pick_origin := GRID
var cursor := 0
var car_cursor := 0
var confirm_car := false
var car_notice := ""
var new_car := -1
var skill_time := 0.0
var car_skill_time := 0.0
var quality := "Auto"
var selected := "Auto"
var music := true
var demo := false
var booted := false
var best := 0.0
var record := false
var pending := {}
var flash := ""
var flash_time := 0.0
var grid_time := 0.0
var can_save := true

func _ready():
	get_tree().set_auto_accept_quit(false)
	controls.configure(OS.has_feature("android"))
	Input.joy_connection_changed.connect(_controller_changed)
	race.reset()
	load_profile()
	quality = selected
	for arg in OS.get_cmdline_user_args():
		match arg:
			"--pad": controls.pad = true
			"--demo": demo = true
			"--quality=full","--quality=ultra": quality = "Full"
			"--quality=debug","--quality=minimum","--quality=performance": quality = "Performance"
			"--quality=auto": quality = "Auto"
	Engine.max_fps = 60
	add_child(sound)
	add_child(world)
	world.build(race)
	add_child(garage)
	apply_quality()
	add_child(hud)
	hud.setup(self)
	booted = true
	if demo:
		can_save = false
		begin_race(Drivers.JETT,Vehicles.RUCKUS)
		race.countdown = 0
		controls.pad = true
	world.sync(mode==GRID,grid_time)

func apply_quality():
	var gpu := RenderingServer.get_rendering_device()
	var software: bool = gpu!=null and RenderingServer.get_video_adapter_type()==RenderingDevice.DEVICE_TYPE_CPU
	var reduced: bool = quality=="Performance" or (quality=="Auto" and software)
	get_viewport().msaa_3d = Viewport.MSAA_DISABLED if reduced else (Viewport.MSAA_4X if quality=="Full" else Viewport.MSAA_2X)
	garage.msaa_3d = get_viewport().msaa_3d
	garage.paint = -1
	world.sun.shadow_enabled = not reduced and RenderingServer.get_current_rendering_method()!="gl_compatibility"

func _input(event):
	if booted:
		controls.track(event)

func _controller_changed(_slot: int,connected: bool):
	if not connected and booted:
		controls.clear()
		if mode==RUN and not demo: pause()

func _physics_process(_delta):
	match mode:
		GRID:
			grid_time += Race.STEP
			if controls.pad and direction(): toggle_layout()
			if pressed("accept") or pressed("gas") or pressed("pause"):
				if pending.is_empty(): travel()
				else: resume_saved()
			elif pressed("rocket") and not pending.is_empty():
				travel()
			elif pressed("help"):
				mode = HELP
		HELP:
			if pressed("help") or pressed("back") or pressed("accept") or pressed("pause"):
				mode = GRID
		TOUR:
			if pressed("back"):
				mode = tour_origin
			elif pressed("mine"):
				event_index = league.chosen
				mode = EVENTS
			elif pressed("accept") or pressed("rocket"):
				select_event(League.TOUR,pressed("rocket"))
			elif direction():
				var planet := posmod(Tour.planet(route)+direction(),Tour.WORLDS.size())
				route = tour.recommended(planet)
				sound.play("beep",-9)
			elif pressed("up") or pressed("down"):
				var delta := int(pressed("down"))-int(pressed("up"))
				route = Tour.planet(route)*Tour.SIZE+posmod(route%Tour.SIZE+delta,Tour.SIZE)
				sound.play("beep",-9)
		EVENTS:
			var step := int(pressed("down"))-int(pressed("up"))+direction()
			if pressed("back"):
				mode = TOUR
			elif step:
				event_index = posmod(event_index+step,League.NAMES.size())
				sound.play("beep",-9)
			elif pressed("accept") or pressed("rocket"):
				select_event(event_index,pressed("rocket"))
		PICK:
			if pressed("back"):
				mode = pick_origin
			elif pressed("accept"):
				choose_car()
			elif direction():
				cursor = posmod(cursor+direction(),Drivers.ALL.size())
				sound.play("beep",-9)
		CAR: garage_input()
		SHOP: shop_input()
		RUN:
			if pressed("pause") or pressed("help"): pause()
			else: advance(controls.read())
		PAUSE: paused_input()
		RESULT:
			if pressed("back") or pressed("help"): grid()
			elif race.series==League.VERSUS and league.duel_time>0:
				if pressed("accept") or pressed("pause"): retry()
			elif pressed("rocket"): open_shop()
			elif pressed("boost"): retry()
			elif pressed("accept") or pressed("pause"):
				travel()
				if race.series!=League.TOUR:
					route = race.road.id
					event_index = race.series
					mode = EVENTS
	world.sync(mode==GRID,grid_time)
	sound.mix(mode==RUN,music,race.cars[0],demo or Input.is_action_pressed("gas"))
	hud.queue_redraw()

func pressed(action: String) -> bool:
	return Input.is_action_just_pressed(action)

func direction() -> int:
	return int(pressed("right"))-int(pressed("left"))

func travel():
	sound.menu()
	tour_origin = mode
	route = tour.next_course()
	mode = TOUR

func entry_car(index: int) -> Dictionary:
	if index==League.CUP and league.cup_locked():
		return Vehicles.find_vehicle(league.cup_car)
	return pairing.vehicle

func select_event(index: int = event_index, change := false):
	if change and pairing.is_empty(): return
	var course := league.course(index,route)
	if not league.lock_message(index,tour).is_empty() or not tour.unlocked(course):
		sound.play("wall",-9)
		return
	var handoff := index==League.VERSUS and league.duel_time>0
	if handoff and change: return
	league.chosen = index
	if handoff:
		launch(race.driver,race.vehicle,course)
	elif pairing.is_empty() or change:
		choose_driver()
	else:
		launch(pairing.driver,entry_car(index),course)

func retry():
	league.chosen = race.series
	launch(race.driver,race.vehicle,race.road.id)

func choose_driver():
	pick_origin = mode
	if mode in [TOUR,EVENTS] and not pairing.is_empty():
		cursor = Drivers.ALL.find(pairing.driver)
		car_cursor = Vehicles.ALL.find(pairing.vehicle)
	else:
		cursor = Drivers.ALL.find(race.driver)
		car_cursor = Vehicles.ALL.find(race.vehicle)
	mode = PICK

func choose_car():
	mode = CAR
	if league.chosen==League.CUP and league.cup_locked():
		car_cursor = Vehicles.ALL.find(Vehicles.find_vehicle(league.cup_car))
	confirm_car = false
	car_notice = ""
	refresh_garage()

func garage_back():
	if confirm_car: confirm_car = false
	else: mode = PICK

func garage_input():
	var model: Dictionary = Vehicles.ALL[car_cursor]
	if pressed("back"):
		garage_back()
	elif confirm_car:
		if pressed("accept"):
			confirm_car = false
			if shop.buy_car(car_cursor,tour):
				if save_profile():
					car_notice = "PURCHASED"
					sound.play("lap")
				else:
					shop.cash += model.price
					shop.purchased.erase(model.id)
					car_notice = "SAVE FAILED"
	elif pressed("accept"):
		if league.chosen==League.VERSUS and league.duel_time>0:
			retry()
		elif league.chosen==League.CUP and league.cup_locked() and league.cup_car!=model.id:
			car_notice="CUP  /  "+league.cup_car.to_upper()+" ONLY"
			sound.play("wall",-9)
		elif shop.owns(model.id): begin_race(Drivers.ALL[cursor],model)
		elif shop.unlocked(car_cursor,tour) and shop.cash>=model.price:
			confirm_car = true
			sound.play("beep")
		else: sound.play("wall",-9)
	elif pressed("rocket") and shop.owns(model.id):
		open_shop()
	else:
		var step := int(pressed("down"))-int(pressed("up"))
		var group := Vehicles.page(car_cursor)
		if step:
			group = posmod(group+step,Tour.WORLDS.size()+1)
			car_cursor = Vehicles.first(group)
		elif direction():
			car_cursor = Vehicles.first(group)+posmod(Vehicles.slot(car_cursor)+direction(),2 if group else 3)
		else: return
		car_notice = ""
		refresh_garage()
		sound.play("beep",-9)

func refresh_garage():
	var paint: int = Drivers.ALL[cursor].paint
	var fleet := shop.fleet.duplicate()
	if mode==SHOP and preview_part:
		var id: String = Vehicles.ALL[car_cursor].id
		fleet[id] = shop.preview(id,Shop.PARTS[part_index])
	garage.prepare(paint,Race.PALETTE[paint],world.mat,fleet,Vehicles.page(car_cursor))

func open_shop():
	shop_origin = mode
	if mode==RESULT:
		cursor = Drivers.ALL.find(race.driver)
		car_cursor = Vehicles.ALL.find(race.vehicle)
	if not shop.owns(Vehicles.ALL[car_cursor].id): return
	mode = SHOP
	part_index = 0
	preview_part = true
	shop_notice = ""
	refresh_garage()

func leave_shop():
	mode = shop_origin
	if mode==CAR: refresh_garage()

func select_part(index: int):
	part_index = posmod(index,Shop.PARTS.size())
	shop_notice = ""
	preview_part = true
	sound.play("beep",-9)
	refresh_garage()

func shop_input():
	if pressed("back"):
		leave_shop()
		return
	var step := int(pressed("down"))-int(pressed("up"))
	if step==0: step = direction()
	if step:
		select_part(part_index+step)
	elif pressed("mine"):
		preview_part = not preview_part
		shop_notice = ""
		refresh_garage()
	elif pressed("accept"):
		purchase()

func purchase():
	var id: String = Vehicles.ALL[car_cursor].id
	var part: Dictionary = Shop.PARTS[part_index]
	var previous := shop.fitted(id)
	var price := shop.cost(id,part)
	if not shop.buy(id,part):
		shop_notice = "FULLY UPGRADED" if price==0 else "NEED $%d MORE"%(price-shop.cash)
		sound.play("wall",-9)
		return
	if not save_profile():
		shop.cash += price
		shop.fleet[id] = previous
		shop_notice = "SAVE FAILED"
		return
	shop_notice = "FITTED  /  -$%d"%price
	preview_part = false
	sound.play("lap")
	refresh_garage()

func begin_race(chosen: Dictionary, chassis: Dictionary):
	var track := route if mode==CAR and pick_origin in [TOUR,EVENTS] else race.road.id
	launch(chosen,chassis,league.course(league.chosen,track),true)

func launch(chosen: Dictionary, chassis: Dictionary, track: int, remember := false):
	if not tour.unlocked(track) or not shop.owns(chassis.id): return
	if league.chosen==League.CUP and league.cup==5 and track==4:
		league.cup = 0
		league.cup_car = ""
	elif league.chosen==League.PLUS and league.plus==25 and track==0:
		league.plus = 0
	if remember:
		var cup_car := league.chosen==League.CUP and league.cup_locked() and not pairing.is_empty()
		pairing = {"driver":chosen,"vehicle":pairing.vehicle if cup_car else chassis}
	var tag := league.key(league.chosen,track)
	var rematch := int(heats.get(tag,0))
	heats[tag] = (rematch+1)%37
	var build := shop.fitted(chassis.id)
	if league.chosen==League.VERSUS:
		rematch = 0
		if league.duel_time>0:
			chosen = Drivers.find_driver(league.duel.driver)
			chassis = Vehicles.find_vehicle(league.duel.car)
			build = league.duel.parts
	race.reset(chosen,chassis,build,track,league.chosen,rematch)
	if league.chosen==League.VERSUS: race.target_time=league.duel_time
	if league.chosen==League.TIME: race.target_time=league.records.get(tag,0)
	enter_track()

func resume_saved():
	if race.restore(pending) and tour.unlocked(race.road.id):
		enter_track()
	else:
		travel()

func enter_track():
	league.chosen = race.series
	if race.series==League.TOUR: tour.last = race.road.id
	best = tour.times[race.road.id] if race.series==League.TOUR else race.target_time
	var samples := []
	if race.series==League.TIME: samples = league.ghosts.get(str(race.road.id),[])
	if race.series==League.VERSUS: samples = league.previous
	world.set_ghost(samples)
	cleared_boss = false
	sound.grid_track(race)
	event_bonus=0
	hazard_time = 0
	pending = {}
	skill_time = 0
	car_skill_time = 0
	bonus_time = 0
	flash_time = 0
	record = false
	world.clear_fx()
	mode = RUN
	if not race.elapsed: sound.play("beep")
	save_profile()

func grid():
	mode = GRID
	sound.menu()
	world.set_ghost([])
	grid_time = 0
	world.clear_fx()
	var driver: Dictionary = pairing.get("driver",race.driver)
	var car: Dictionary = pairing.get("vehicle",race.vehicle)
	race.reset(driver,car,shop.fitted(car.id),race.road.id)
	save_profile()

func advance(inputs: Dictionary):
	if mode!=RUN: return
	var before := race.earnings()
	var place := race.rank_of(race.cars[0])
	var wrecks := race.wrecks
	var hits := race.strikes
	race.tick(inputs,demo)
	bonus_time = maxf(0.0,bonus_time-Race.STEP)
	hazard_time = maxf(0.0,hazard_time-Race.STEP)
	var gain := race.earnings()-before
	if gain>0 and not race.cars[0].finish:
		var reason := "WRECK" if race.wrecks>wrecks else ("HIT" if race.strikes>hits else "LAP LEAD")
		bonus_text = "%s  +$%d"%[reason,gain]
		bonus_time = 1.35
	flash_time = maxf(flash_time-Race.STEP,0)
	skill_time = maxf(skill_time-Race.STEP,0)
	car_skill_time = maxf(car_skill_time-Race.STEP,0)
	world.animate()
	var reaction := ""
	if race.wrecks>wrecks: reaction = "wreck"
	elif race.series!=League.DERBY and race.elapsed>7 and place>1 and race.rank_of(race.cars[0])==1:
		reaction = "pass"
	for event in race.events:
		var near := absf(race.road.gap(event.s,race.cars[0].s))<24
		if event.kind=="alarm": sound.play("beep",-3)
		if event.id!=0:
			if near and event.kind in ["launch","blast","wreck","land"]: sound.play(event.kind,-6)
			continue
		sound.play(event.kind)
		match event.kind:
			"go":
				announce("GO!",.67)
				sound.radio.say("go")
			"block":
				announce("PARRY   +NITRO",.54)
				if reaction.is_empty(): reaction = "block"
			"skill": skill_time = 1.15
			"vehicle_skill": car_skill_time = 1.15
			"hazard":
				hazard_time = 1.2
				sound.play("wall",-5)
			"lap":
				sound.radio.lap(race)
				announce("FINAL LAP" if race.cars[0].lap==3 else "LAP  2",1.14)
				save_profile()
			"wreck":
				announce("SPIN OUT",.82)
				reaction = "spin"
			"finish":
				settle()
	if mode==RUN and not reaction.is_empty(): sound.radio.say(reaction)

func settle():
	if mode!=RUN: return
	mode = RESULT
	var time: float = race.cars[0].finish
	var track := race.road.id
	var planet := race.road.world
	new_car = -1
	points_gained = 0
	new_world = false
	if race.series==League.TOUR:
		var cleared := tour.cleared(planet)
		var debut := tour.scores[track]==0
		points_gained = tour.record(track,race.rank_of(race.cars[0]),time)
		new_world = not cleared and tour.cleared(planet)
		if new_world or (debut and track%Tour.SIZE==0):
			new_car = Vehicles.first(planet+1)+int(new_world)
	else:
		event_bonus = league.record(race)
	var improved := best>0 and time<best
	record = race.series in [League.TOUR,League.TIME] and (best==0 or improved)
	if record: best = time
	shop.cash += race.earnings()+event_bonus
	cleared_boss = race.road.boss and race.armed() and race.victory()
	sound.podium(race,record and improved)
	save_profile()

func announce(copy: String, duration: float):
	flash = copy
	flash_time = duration

func pause():
	if mode==RUN:
		mode = PAUSE
		menu = 0
	elif mode==PAUSE:
		mode = RUN
	save_profile()

func paused_input():
	if pressed("pause") or pressed("help") or pressed("brake"):
		pause()
		return
	menu = posmod(menu+int(pressed("down"))-int(pressed("up")),7)
	var change := direction()
	if pressed("accept"):
		match menu:
			0: pause()
			1: choose_driver()
			6: grid()
			_: change = 1
	if change:
		match menu:
			2:
				quality = QUALITY[posmod(QUALITY.find(quality)+change,QUALITY.size())]
				selected = quality
				apply_quality()
			3: toggle_layout()
			4: music = not music
			5: sound.speech = not sound.speech
		save_profile()

func toggle_layout():
	controls.layout = "Xbox" if controls.layout=="RG477V" else "RG477V"
	save_profile()

func save_profile() -> bool:
	if not booted or not can_save: return true
	var origin := shop_origin if mode==SHOP else mode
	var keep_race := origin in [RUN,PAUSE] or (origin in [PICK,CAR] and pick_origin==PAUSE)
	var profile := {"version":8,"league":league.snapshot(),"heats":heats,"purchased":shop.purchased,"tour":tour.snapshot(),"quality":selected,
		"cash":shop.cash,"fleet":shop.fleet,
		"layout":controls.layout,"music":music,"speech":sound.speech,"run":race.snapshot() if keep_race else pending}
	if not pairing.is_empty():
		profile.driver = pairing.driver.id
		profile.vehicle = pairing.vehicle.id
	var file := FileAccess.open(SAVE+".tmp",FileAccess.WRITE)
	if file:
		file.store_string(JSON.stringify(profile,"",true,true))
		file.flush()
		file.close()
		var err := DirAccess.rename_absolute(SAVE+".tmp",SAVE)
		if err==OK: return true
	push_warning("Could not replace race save.")
	return false

func load_profile():
	if not FileAccess.file_exists(SAVE): return
	var state = JSON.parse_string(FileAccess.get_file_as_string(SAVE))
	if not state is Dictionary: return
	# JSON numbers load as floats. Array membership requires exact types.
	var version = state.get("version",1)
	if not Shop.valid_amount(version,8) or version<1: return
	pairing = {}
	heats.clear()
	pending = {}
	best = 0.0
	if state.get("records") is Dictionary:
		var time = state.records.get("time")
		if typeof(time) in [TYPE_FLOAT,TYPE_INT] and time>0: best = time
	tour.restore(state.tour if state.get("tour") is Dictionary else {},best)
	shop.restore(state,tour)
	league.restore(state.get("league"),shop)
	if state.get("heats") is Dictionary:
		for tag in state.heats:
			if Shop.valid_amount(state.heats[tag],36): heats[tag] = int(state.heats[tag])
	best = tour.times[tour.last]
	if state.get("layout","") in Controls.FACES: controls.layout = state.layout
	if state.get("quality","") in QUALITY: selected = state.quality
	if state.get("speech") is bool: sound.speech = state.speech
	if state.get("music") is bool: music = state.music
	var last := Drivers.find_driver(str(state.get("driver","")))
	var chassis := Vehicles.find_vehicle(str(state.get("vehicle",Vehicles.RUCKUS.id if version<3 else "")))
	# Older builds also wrote the title screen's default pair on a settings-only save.
	if not last.is_empty() and not chassis.is_empty() and shop.owns(chassis.id):
		if version>=8 or not heats.is_empty() or best>0 or shop.cash>0 or last!=Drivers.JETT or chassis!=Vehicles.RUCKUS:
			pairing = {"driver":last,"vehicle":chassis}
	if last.is_empty(): last = Drivers.JETT
	if chassis.is_empty() or not shop.owns(chassis.id): chassis = Vehicles.RUCKUS
	race.reset(last,chassis,shop.fitted(chassis.id),tour.last)
	if state.get("run") is Dictionary and shop.owns(str(state.run.get("vehicle",Vehicles.RUCKUS.id))) and Shop.valid_amount(state.run.get("course",0),Tour.NAMES.size()-1) and tour.unlocked(int(state.run.get("course",0))) and race.restore(state.run):
		pending = race.snapshot()
		if pairing.is_empty():
			pairing = {"driver":race.driver,"vehicle":race.vehicle}
		race.reset(race.driver,race.vehicle,shop.fitted(race.vehicle.id),race.road.id)

func _notification(what):
	if not booted or demo: return
	match what:
		NOTIFICATION_APPLICATION_PAUSED, NOTIFICATION_APPLICATION_FOCUS_OUT:
			controls.clear()
			if mode==RUN: pause()
			else: save_profile()
		NOTIFICATION_WM_GO_BACK_REQUEST:
			if mode==GRID:
				save_profile()
				get_tree().quit()
			elif mode==RESULT: grid()
			elif mode==TOUR: mode = tour_origin
			elif mode==EVENTS: mode = TOUR
			elif mode==PICK: mode = pick_origin
			elif mode==CAR: garage_back()
			elif mode==SHOP: leave_shop()
			elif mode==HELP: mode = GRID
			else: pause()
		NOTIFICATION_WM_CLOSE_REQUEST:
			save_profile()
			get_tree().quit()
