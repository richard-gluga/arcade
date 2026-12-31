extends SceneTree

const Game = preload("res://scripts/game.gd")
const Race = preload("res://scripts/race.gd")
var game: Game
var checks := 0
var failed := false

func _initialize():
	if FileAccess.file_exists(Game.SAVE):
		push_error("Use an empty test profile to protect existing saves.")
		quit(1)
		return
	call_deferred("run")

func check(value: bool, message: String):
	checks += 1
	if not value:
		failed = true
		push_error("FAILED "+message)
		quit(1)

func send(event: InputEvent):
	event.device = 0 if event is InputEventKey else 3
	Input.parse_input_event(event)
	Input.flush_buffered_events()
	await physics_frame
	await physics_frame

func button(code: int, down := true):
	var e := InputEventJoypadButton.new()
	e.button_index = code
	e.pressed = down
	await send(e)

func tap(code: int):
	await button(code)
	await button(code,false)

func axis(code: int, v: float):
	var e := InputEventJoypadMotion.new()
	e.axis = code
	e.axis_value = v
	await send(e)

func key(code: int, down: bool):
	var e := InputEventKey.new()
	e.physical_keycode = code
	e.keycode = code
	e.pressed = down
	await send(e)

func run():
	game = Game.new()
	root.add_child(game)
	game.controls.configure(true)
	var controls := game.controls
	check(controls.pad and controls.layout=="RG477V","clean handheld boot")
	check(game.mode==Game.GRID,"first grid")
	for layout in ["RG477V","Xbox"]:
		var caps := ["B","A","Y","X"] if layout=="RG477V" else ["A","B","X","Y"]
		for i in 4:
			check(game.hud.key(["gas","brake","rocket","mine"][i])==caps[i],"face button")
		for action in {"pause":"Start","help":"Select","boost":"L1"}:
			check(game.hud.key(action)=={"pause":"Start","help":"Select","boost":"L1"}[action],"system cap")
		check(game.hud.key("gas",true)=="R2" and game.hud.key("brake",true)=="L2" and game.hud.key("rocket",true)=="R1","alternate caps")
		if layout=="RG477V": await tap(JOY_BUTTON_DPAD_RIGHT)
	check(controls.layout=="Xbox","layout selection before confirm")
	game.load_profile()
	check(game.pairing.is_empty(),"saving settings cannot confirm the default pairing")
	await key(KEY_A,true)
	await key(KEY_A,false)
	check(not controls.pad and game.hud.key("gas")=="W","keyboard prompt")
	await axis(JOY_AXIS_LEFT_X,.09)
	await axis(JOY_AXIS_TRIGGER_RIGHT,.28)
	await button(JOY_BUTTON_Y,false)
	await key(KEY_VOLUMEUP,true)
	await key(KEY_VOLUMEUP,false)
	check(not controls.pad and game.mode==Game.GRID,"drift, release, system key")
	await axis(JOY_AXIS_TRIGGER_RIGHT,.45)
	check(controls.pad and game.mode==Game.TOUR and controls.layout=="Xbox","trigger opens planet tour")
	await axis(JOY_AXIS_TRIGGER_RIGHT,0)
	await tap(JOY_BUTTON_DPAD_RIGHT)
	await tap(JOY_BUTTON_A)
	check(game.mode==Game.TOUR and game.route==5,"cannot enter locked planet")
	await tap(JOY_BUTTON_DPAD_LEFT)
	await tap(JOY_BUTTON_DPAD_UP)
	await tap(JOY_BUTTON_A)
	check(game.mode==Game.TOUR and game.route==4,"cannot enter locked boss")
	await tap(JOY_BUTTON_DPAD_DOWN)
	await tap(JOY_BUTTON_A)
	check(game.mode==Game.PICK and game.route==0,"choose opening course")
	await tap(JOY_BUTTON_DPAD_LEFT)
	check(game.cursor==3 and game.mode==Game.PICK,"wrap to Fuse")
	await tap(JOY_BUTTON_B)
	check(game.mode==Game.TOUR,"return to tour")
	await tap(JOY_BUTTON_B)
	check(game.mode==Game.GRID,"cancel selection")
	await tap(JOY_BUTTON_BACK)
	check(game.mode==Game.HELP,"grid controls")
	await tap(JOY_BUTTON_A)
	check(game.mode==Game.GRID,"controls cannot bypass selection")
	await key(KEY_ENTER,true)
	await key(KEY_ENTER,false)
	await key(KEY_ENTER,true)
	await key(KEY_ENTER,false)
	await key(KEY_D,true)
	await key(KEY_D,false)
	check(game.cursor==1 and not controls.pad,"select Brick on keyboard")
	await axis(JOY_AXIS_LEFT_X,1)
	await axis(JOY_AXIS_LEFT_X,0)
	check(game.cursor==2 and controls.pad,"stick selects Kite")
	await tap(JOY_BUTTON_DPAD_LEFT)
	check(game.cursor==1 and game.race.countdown==3 and game.mode==Game.PICK,"wait for confirmation")
	await tap(JOY_BUTTON_A)
	check(game.mode==Game.CAR and game.car_cursor==0,"driver choice opens garage")
	await key(KEY_LEFT,true)
	await key(KEY_LEFT,false)
	check(game.car_cursor==2 and not controls.pad,"wrap to Bastion on keyboard")
	await key(KEY_ESCAPE,true)
	await key(KEY_ESCAPE,false)
	check(game.mode==Game.PICK and game.cursor==1,"garage back keeps driver highlighted")
	await key(KEY_ENTER,true)
	await key(KEY_ENTER,false)
	await axis(JOY_AXIS_LEFT_X,-1)
	await axis(JOY_AXIS_LEFT_X,0)
	check(game.mode==Game.CAR and game.car_cursor==1 and controls.pad,"stick chooses Razor")
	await tap(JOY_BUTTON_DPAD_RIGHT)
	check(game.car_cursor==2 and game.race.countdown==3 and game.race.elapsed==0,"wait for car confirmation")
	await tap(JOY_BUTTON_X)
	check(game.mode==Game.SHOP and game.shop.cash==0,"open shop on first race")
	await tap(JOY_BUTTON_A)
	check(game.shop.fleet.is_empty() and game.shop.cash==0,"cannot overspend")
	game._notification(Node.NOTIFICATION_WM_GO_BACK_REQUEST)
	check(game.mode==Game.CAR and game.car_cursor==2,"return to selected car")
	await tap(JOY_BUTTON_A)
	check(game.mode==Game.RUN and game.race.countdown>0,"countdown")
	var p: Dictionary = game.race.cars[0]
	check(game.race.driver.id=="brick" and game.race.vehicle.id=="bastion" and p.armor==7,"combined armor")
	check(game.world.trucks[0].wheels.size()==6 and game.world.trucks[0].paint_index==1,"six-wheel model and paint")
	game.race.countdown = 0
	await button(16)
	check(p.speed>0,"Android digital gas")
	await axis(JOY_AXIS_TRIGGER_RIGHT,1)
	await button(16,false)
	check(Input.is_action_pressed("gas"),"dual trigger reports")
	await axis(JOY_AXIS_TRIGGER_RIGHT,0)
	check(not Input.is_action_pressed("gas"),"release both")
	await button(JOY_BUTTON_A)
	await button(JOY_BUTTON_DPAD_RIGHT)
	check(p.yaw>0 and Input.is_action_pressed("gas"),"gas and D-pad")
	await button(JOY_BUTTON_DPAD_RIGHT,false)
	await axis(JOY_AXIS_LEFT_X,-1)
	check(controls.read().steer<-.9,"analog steering")
	p.speed = 22
	p.charge = 0.25
	await button(JOY_BUTTON_B)
	check(p.slide and p.charge>0.25,"drift charges nitro")
	await button(JOY_BUTTON_B,false)
	await axis(JOY_AXIS_LEFT_X,0)
	await axis(JOY_AXIS_TRIGGER_LEFT,.24)
	check(not controls.read().brake,"brake threshold")
	await axis(JOY_AXIS_TRIGGER_LEFT,.5)
	await button(15)
	await axis(JOY_AXIS_TRIGGER_LEFT,0)
	check(controls.read().brake,"Android L2")
	await button(15,false)
	await button(JOY_BUTTON_A,false)
	await tap(JOY_BUTTON_X)
	check(p.rocket>3,"fire")
	p.rocket = 0.0
	await tap(JOY_BUTTON_RIGHT_SHOULDER)
	check(p.rocket>3,"shoulder fire")
	await tap(JOY_BUTTON_Y)
	check(p.mine>4,"mine")
	p.charge = 1.0
	await tap(JOY_BUTTON_LEFT_SHOULDER)
	check(p.boost>0 and p.charge<.1,"boost")
	await tap(JOY_BUTTON_START)
	var at := game.race.elapsed
	check(game.mode==Game.PAUSE,"pause")
	await axis(JOY_AXIS_LEFT_Y,1)
	await axis(JOY_AXIS_LEFT_Y,0)
	check(game.menu==1 and game.race.elapsed==at,"pause halts race and menu stick")
	await tap(JOY_BUTTON_DPAD_DOWN)
	await tap(JOY_BUTTON_DPAD_RIGHT)
	check(game.quality=="Auto","change quality")
	await tap(JOY_BUTTON_BACK)
	check(game.mode==Game.RUN,"resume with Select")
	game._notification(Node.NOTIFICATION_APPLICATION_PAUSED)
	check(game.mode==Game.PAUSE,"sleep pauses")
	var run_copy := game.race.snapshot()
	var broken := run_copy.duplicate(true)
	broken.elapsed = "invalid"
	check(not game.race.restore(broken) and not game.race.restore({}),"malformed save")
	game.load_profile()
	check(game.pending.cars[0].lap==1 and game.pending.cars[0].mine>0,"saved weapons")
	game.mode = Game.GRID
	await tap(JOY_BUTTON_X)
	check(game.mode==Game.TOUR,"new race opens travel")
	await tap(JOY_BUTTON_X)
	check(game.mode==Game.PICK and game.cursor==1,"optional change with suspended run")
	await tap(JOY_BUTTON_DPAD_RIGHT)
	await tap(JOY_BUTTON_A)
	await tap(JOY_BUTTON_DPAD_LEFT)
	await tap(JOY_BUTTON_B)
	await tap(JOY_BUTTON_B)
	await tap(JOY_BUTTON_B)
	check(game.mode==Game.GRID and game.pending.driver=="brick" and game.pending.vehicle=="bastion","cancel preserves suspended pairing")
	game.resume_saved()
	check(is_equal_approx(game.race.elapsed,run_copy.elapsed),"suspend and restore")
	check(game.mode==Game.RUN and game.race.driver.id=="brick" and game.race.vehicle.id=="bastion" and game.race.cars[0].armor==7,"resume with Brick and Bastion")
	game._notification(Node.NOTIFICATION_WM_GO_BACK_REQUEST)
	check(game.mode==Game.PAUSE,"Android back")
	await tap(JOY_BUTTON_DPAD_DOWN)
	await tap(JOY_BUTTON_A)
	check(game.mode==Game.PICK and game.cursor==1,"restart opens driver selection")
	await tap(JOY_BUTTON_DPAD_LEFT)
	await tap(JOY_BUTTON_A)
	await tap(JOY_BUTTON_DPAD_RIGHT)
	game._notification(Node.NOTIFICATION_APPLICATION_PAUSED)
	var saved = JSON.parse_string(FileAccess.get_file_as_string(Game.SAVE))
	check(saved.run.driver=="brick" and saved.run.vehicle=="bastion" and is_equal_approx(saved.run.elapsed,run_copy.elapsed),"sleep in garage")
	game._notification(Node.NOTIFICATION_WM_GO_BACK_REQUEST)
	check(game.mode==Game.PICK and game.cursor==0,"Android back returns to drivers")
	game._notification(Node.NOTIFICATION_WM_GO_BACK_REQUEST)
	check(game.mode==Game.PAUSE and game.race.driver.id=="brick" and game.race.elapsed==run_copy.elapsed,"Android back keeps paused race")
	await tap(JOY_BUTTON_A)
	await tap(JOY_BUTTON_DPAD_LEFT)
	await tap(JOY_BUTTON_A)
	check(game.mode==Game.CAR and game.car_cursor==2,"restart opens garage on current car")
	await tap(JOY_BUTTON_DPAD_RIGHT)
	await tap(JOY_BUTTON_A)
	check(game.race.countdown>0 and game.race.elapsed==0 and game.race.driver.id=="jett" and game.race.vehicle.id=="ruckus","restart as Jett in Ruckus")
	game.set_physics_process(false)
	game.demo = true
	var laps := 0
	var jumps := 0
	var blasts := 0
	for i in 7000:
		game.advance({})
		var c: Dictionary = game.race.cars[0]
		check(absf(c.x)<=game.race.road.LIMIT and c.air>=0,"in bounds")
		for e in game.race.events:
			if e.id!=0: continue
			if e.kind=="lap": laps+=1
			if e.kind=="jump": jumps+=1
			if e.kind in ["blast","wreck"]: blasts+=1
		if game.mode==Game.RESULT: break
	check(game.mode==Game.RESULT and game.race.elapsed<110 and laps==2 and jumps==3,"three laps")
	check(blasts>0 and game.race.strikes>0,"two-way combat")
	check(game.best==game.race.cars[0].finish,"finish record")
	var payout := game.race.earnings()
	check(game.shop.cash==payout and game.race.rank_of(game.race.cars[0])==1 and payout==600+game.race.hit_prize()+game.race.wreck_prize()+50*game.race.leads,"bank full first-place payout")
	var paid = JSON.parse_string(FileAccess.get_file_as_string(Game.SAVE))
	check(paid.cash==payout and paid.run.is_empty(),"payout clears checkpoint atomically")
	game.advance({})
	check(game.shop.cash==payout,"finish only pays once")
	# Seed earlier winnings to cover three purchases, but not a second engine.
	var budget := 2950
	game.shop.cash = budget
	var previous := game.best
	game.demo = false
	game.set_physics_process(true)
	await tap(JOY_BUTTON_X)
	check(game.mode==Game.SHOP and game.garage.models[0].parts.get("engine")==1,"shop previews engine")
	await tap(JOY_BUTTON_Y)
	check(game.garage.models[0].parts.is_empty() and game.shop.count("ruckus")==0,"compare without buying")
	await tap(JOY_BUTTON_Y)
	await tap(JOY_BUTTON_A)
	check(game.shop.cash==budget-900 and game.shop.count("ruckus")==1,"purchase engine")
	await tap(JOY_BUTTON_A)
	check(game.shop.cash==budget-900 and game.shop.count("ruckus")==1,"insufficient funds for second stage")
	await tap(JOY_BUTTON_DPAD_UP)
	check(game.part_index==4,"shop wrap")
	await key(KEY_UP,true)
	await key(KEY_UP,false)
	await key(KEY_UP,true)
	await key(KEY_UP,false)
	check(game.part_index==2,"keyboard shop navigation")
	await key(KEY_ENTER,true)
	await key(KEY_ENTER,false)
	var balance := budget-1500
	check(game.shop.cash==balance and game.shop.fitted("ruckus").armor==1,"keyboard armor purchase")
	var purchase = JSON.parse_string(FileAccess.get_file_as_string(Game.SAVE))
	check(purchase.cash==balance and purchase.fleet.ruckus.engine==1 and purchase.fleet.ruckus.armor==1,"immediate purchase save")
	await tap(JOY_BUTTON_B)
	check(game.mode==Game.RESULT and game.race.parts.is_empty() and game.race.earnings()==payout,"finished race unchanged")
	await tap(JOY_BUTTON_A)
	check(game.mode==Game.TOUR and game.route==1 and game.points_gained==10,"points open next race")
	await key(KEY_SPACE,true)
	await key(KEY_SPACE,false)
	check(game.mode==Game.PICK and game.cursor==0,"Space opens optional driver selection")
	await tap(JOY_BUTTON_DPAD_RIGHT)
	await tap(JOY_BUTTON_A)
	await tap(JOY_BUTTON_DPAD_RIGHT)
	await tap(JOY_BUTTON_B)
	await tap(JOY_BUTTON_B)
	await tap(JOY_BUTTON_B)
	check(game.mode==Game.RESULT,"cancel returns to results")
	check(game.shop.cash==balance,"returning to results does not pay again")
	await tap(JOY_BUTTON_A)
	await tap(JOY_BUTTON_A)
	check(game.mode==Game.RUN and game.race.road.id==1,"one confirmation starts the next qualifier")
	check(game.race.driver==Game.Drivers.JETT and game.race.vehicle==Game.Vehicles.RUCKUS,"cancelled edits keep the confirmed pairing")
	check(game.race.stats.speed==103 and game.race.stats.armor==3,"next qualifier fits new upgrades")
	game.grid()
	await tap(JOY_BUTTON_A)
	await tap(JOY_BUTTON_DPAD_UP)
	await tap(JOY_BUTTON_A)
	check(game.mode==Game.RUN and game.race.road.id==0 and game.race.stats.speed==103 and game.race.stats.armor==3,"direct replay with upgrades")
	check(game.world.trucks[0].parts==game.race.parts and game.world.trucks[1].parts.is_empty(),"parts visible on player only")
	await tap(JOY_BUTTON_START)
	await tap(JOY_BUTTON_DPAD_DOWN)
	await tap(JOY_BUTTON_A)
	await tap(JOY_BUTTON_A)
	await tap(JOY_BUTTON_X)
	await tap(JOY_BUTTON_DPAD_DOWN)
	await tap(JOY_BUTTON_A)
	check(game.mode==Game.SHOP and game.shop.cash==balance-550,"buy tires while considering restart")
	game._notification(Node.NOTIFICATION_APPLICATION_PAUSED)
	game.load_profile()
	check(game.pending.parts.size()==2 and game.shop.count("ruckus")==3,"suspended race keeps prior parts")
	game.resume_saved()
	check(game.race.stats.accel==11 and game.race.stats.armor==3,"restore exact build")
	await tap(JOY_BUTTON_START)
	await tap(JOY_BUTTON_DPAD_DOWN)
	await tap(JOY_BUTTON_A)
	await tap(JOY_BUTTON_DPAD_LEFT)
	await tap(JOY_BUTTON_A)
	check(game.mode==Game.CAR and game.car_cursor==0,"replay opens garage")
	await tap(JOY_BUTTON_DPAD_RIGHT)
	await tap(JOY_BUTTON_A)
	check(game.mode==Game.RUN and game.race.elapsed==0 and game.race.driver.id=="fuse" and game.race.vehicle.id=="razor","replay as Fuse in Razor")
	check(game.race.parts.is_empty() and game.race.stats.damage==1,"upgrades stay on purchased car")
	check(game.world.trucks[0].chassis==Game.Vehicles.RAZOR and game.world.trucks[0].paint_index==3,"coupe model and paint")
	game.race.cars[0].s = game.race.road.length*3
	game.race.cars[0].lap = 3
	game.race.elapsed = previous+5
	game.race.countdown = 0
	await physics_frame
	await physics_frame
	check(game.mode==Game.RESULT and is_equal_approx(game.best,previous),"record monotonic")
	await tap(JOY_BUTTON_BACK)
	check(game.mode==Game.GRID,"back to grid")
	game.race.reset()
	game.pairing = {}
	game.load_profile()
	check(game.selected=="Auto" and game.pending.is_empty(),"clean save after finish")
	check(game.race.driver.id=="fuse" and game.race.vehicle.id=="razor","remember last pairing")
	check(game.shop.cash==balance-550+600 and game.shop.count("ruckus")==3,"bank persists across races")
	# Earn the rest of the qualifier points and enter the boss through the real menus.
	for id in [1,2,3]: game.tour.record(id,4,91.0)
	await tap(JOY_BUTTON_A)
	check(game.route==4 and game.tour.points(0)==22,"recommend Axle")
	await tap(JOY_BUTTON_A)
	check(game.race.driver.id=="fuse" and game.race.vehicle.id=="razor","boss keeps confirmed pairing after reload")
	check(game.mode==Game.RUN and game.race.road.id==4 and game.best==0,"course records are independent")
	check(game.world.course_id==4 and game.world.trucks[1].parts.size()==5,"boss race loaded")
	game.pause()
	game.load_profile()
	check(game.pending.course==4 and game.pending.cars[1].armor==6,"saved boss and armor")
	game.resume_saved()
	check(game.race.road.id==4 and game.race.cars[1].armor==6,"resume boss")
	game.race.countdown = 0
	game.race.elapsed = 97
	game.race.cars[0].s = game.race.road.length*3
	game.race.cars[0].lap = 3
	await physics_frame
	await physics_frame
	check(game.mode==Game.RESULT and game.new_world and game.tour.unlocked(5),"win unlocks Boreal")
	var bank := game.shop.cash
	game.grid()
	game.load_profile()
	check(game.tour.cleared(0) and game.tour.next_course()==5 and game.shop.cash==bank,"unlock and wallet saved")
	for i in 2: await tap(JOY_BUTTON_A)
	check(game.mode==Game.RUN and game.race.road.id==5 and game.world.trucks[1].parts.is_empty(),"travel to Boreal")
	check(game.race.driver.id=="fuse" and game.race.vehicle.id=="razor","planet travel keeps pairing")
	game.race.cars[0].ice = .86
	game.pause()
	game.load_profile()
	game.resume_saved()
	check(game.race.road.id==5 and is_equal_approx(game.race.cars[0].ice,.86),"restore new planet with ice")
	# A 0.5 save already past Axle should retroactively qualify for both Ferrum cars.
	var old = JSON.parse_string(FileAccess.get_file_as_string(Game.SAVE))
	old.version = 5
	old.erase("purchased")
	for car in old.run.cars: car.erase("guard")
	var file := FileAccess.open(Game.SAVE,FileAccess.WRITE)
	file.store_string(JSON.stringify(old))
	file.close()
	game.load_profile()
	check(game.pending.course==5 and game.shop.cash==bank and game.shop.unlocked(4,game.tour),"0.5 unlocks from completed races")
	game.mode = Game.GRID
	await tap(JOY_BUTTON_X)
	await tap(JOY_BUTTON_X)
	await tap(JOY_BUTTON_A)
	check(game.mode==Game.CAR and game.car_cursor==1,"starter garage with pending race")
	await tap(JOY_BUTTON_DPAD_UP)
	check(game.car_cursor==11 and game.garage.models.size()==2,"up wraps to Zenith")
	await tap(JOY_BUTTON_A)
	await tap(JOY_BUTTON_X)
	check(game.mode==Game.CAR and not game.confirm_car and game.shop.cash==bank,"locked car cannot race or tune")
	await axis(JOY_AXIS_LEFT_Y,1)
	await axis(JOY_AXIS_LEFT_Y,0)
	check(game.car_cursor==0 and game.garage.models.size()==3,"stick wraps to starters")
	await key(KEY_S,true)
	await key(KEY_S,false)
	await tap(JOY_BUTTON_DPAD_RIGHT)
	check(game.car_cursor==4 and game.garage.models[1].wheels.size()==8,"select Anvil")
	await tap(JOY_BUTTON_A)
	check(game.confirm_car and game.shop.cash==bank,"first press previews spend")
	game._notification(Node.NOTIFICATION_WM_GO_BACK_REQUEST)
	check(game.mode==Game.CAR and not game.confirm_car and not game.shop.owns("anvil"),"Android back cancels purchase")
	await tap(JOY_BUTTON_A)
	await tap(JOY_BUTTON_A)
	check(game.mode==Game.CAR and game.shop.owns("anvil") and game.shop.cash==bank-1650,"buy car once")
	await tap(JOY_BUTTON_X)
	await tap(JOY_BUTTON_DPAD_DOWN)
	await tap(JOY_BUTTON_A)
	check(game.mode==Game.SHOP and game.shop.count("anvil")==1,"fit tires to Anvil")
	game.load_profile()
	check(game.shop.owns("anvil") and game.shop.count("anvil")==1 and game.shop.cash==bank-2200,"purchase saves immediately")
	check(game.pending.course==5 and game.pending.vehicle=="razor","buying keeps suspended build")
	await tap(JOY_BUTTON_B)
	await tap(JOY_BUTTON_A)
	check(game.mode==Game.RUN and game.race.vehicle==Game.Vehicles.ANVIL and game.race.parts.tires==1,"drive purchased car")
	game.pause()
	game.load_profile()
	game.resume_saved()
	check(game.race.vehicle==Game.Vehicles.ANVIL and game.race.road.id==5,"suspend and resume custom")
	await check_pairing()
	file = FileAccess.open(Game.SAVE,FileAccess.WRITE)
	run_copy.erase("course")
	for car in run_copy.cars: car.erase("ice")
	file.store_string(JSON.stringify({"version":4,"driver":"brick","vehicle":"bastion","cash":500,
		"fleet":{"ruckus":{"armor":2}},"records":{"time":76.2},"run":run_copy}))
	file.close()
	game.load_profile()
	check(game.shop.cash==500 and game.shop.count("ruckus")==2 and game.best==76.2,"0.4 upgrades, time and cash")
	check(game.pending.course==0 and game.pending.cars[0].ice==0 and game.tour.next_course()==0,"0.4 course migration")
	file = FileAccess.open(Game.SAVE,FileAccess.WRITE)
	for field in ["parts","leads","wrecks"]: run_copy.erase(field)
	file.store_string(JSON.stringify({"version":3,"driver":"brick","vehicle":"bastion","run":run_copy}))
	file.close()
	game.load_profile()
	check(game.shop.cash==0 and game.shop.fleet.is_empty() and game.pending.parts.is_empty() and game.pending.vehicle=="bastion","0.3 migration")
	file = FileAccess.open(Game.SAVE,FileAccess.WRITE)
	run_copy.erase("vehicle")
	run_copy.cars[0].armor = 5
	file.store_string(JSON.stringify({"version":2,"driver":"brick","run":run_copy}))
	file.close()
	game.load_profile()
	check(game.pending.driver=="brick" and game.pending.vehicle=="ruckus" and game.pending.cars[0].armor==5,"0.2 truck migration")
	file = FileAccess.open(Game.SAVE,FileAccess.WRITE)
	run_copy.erase("driver")
	run_copy.cars[0].armor = 3
	file.store_string(JSON.stringify({"version":1,"records":{"time":77.2},"run":run_copy}))
	file.close()
	game.controls.layout = "RG477V"
	game.load_profile()
	check(game.best==77.2 and game.hud.key("mine")=="X","older profile")
	check(game.pending.driver=="kite" and game.pending.cars[0].armor==3,"older suspended race")
	check(game.sound.music.stream.loop and game.sound.clips.engine.data.size()>0,"loop and effects")
	check_drift()
	check_commentary()
	game.queue_free()
	await create_timer(.15).timeout
	for i in 5: await process_frame
	if failed:
		quit(1)
		return
	print("TORQUE RIOT PASS • ",checks," checks • 3 laps • ",previous," seconds")
	quit()

func check_drift():
	var sim := Race.new()
	var gas := {"gas":true,"steer":0.0,"brake":false,"boost":false,"mine":false,"rocket":false}
	var steer := gas.duplicate()
	steer.brake = true
	steer.steer = 1.0
	sim.reset(Game.Drivers.JETT,Game.Vehicles.RUCKUS,{},0,Game.League.TIME)
	sim.countdown = 0
	var p: Dictionary = sim.cars[0]
	p.x = 0.0
	for i in 96: sim.tick(gas)
	check(p.speed*3.6>=80 and p.boost==0,"short first gear without pad or nitro")
	for i in 20:
		steer.steer = 1.0 if i%8<4 else -1.0
		sim.tick(steer)
	check(p.drift==0,"no charge weaving on straight")
	sim.tick(gas)
	check(p.boost==0,"no exit from weaving")

	# First right-hander, no help from the first two pads.
	p.s = 51.0
	p.x = -3.4
	p.speed = 27.5
	p.yaw = 0.0
	p.slip = 0.0
	steer.steer = 1.0
	for i in 16: sim.tick(steer)
	check(Race.drift_level(p)==1 and p.yaw>p.slip+.2,"nose leads momentum at first charge")
	var quick := Race.new()
	check(quick.restore(sim.snapshot()),"restore short slide")
	quick.tick(gas)
	var short: float = quick.cars[0].boost
	check(short>0 and quick.events.any(func(e): return e.kind=="exit"),"short exit")
	steer.steer = 0.0
	for i in 26: sim.tick(steer)
	check(Race.drift_level(p)==2 and p.speed>26,"hold the line with neutral steering")
	var saved = JSON.parse_string(JSON.stringify(sim.snapshot(),"",true,true))
	var restored := Race.new()
	check(restored.restore(saved.duplicate(true)),"resume powered drift")
	steer.steer = -1.0
	for i in 6:
		sim.tick(steer)
		restored.tick(steer)
	check(p.slip<0 and Race.drift_level(p)==2,"countersteer keeps charge")
	sim.tick(gas)
	restored.tick(gas)
	check(p.boost>short+.3 and p.drift==0 and not p.slide,"gold exit lasts longer")
	check(is_equal_approx(p.x,restored.cars[0].x) and is_equal_approx(p.boost,restored.cars[0].boost),"same line and boost after resume")
	sim.tick(gas)
	check(not sim.events.any(func(e): return e.kind=="exit"),"one exit per release")
	for cause in ["wall","jump","spin","lift","late"]:
		check(sim.restore(saved.duplicate(true)),"restore for "+cause)
		p = sim.cars[0]
		match cause:
			"wall":
				p.x = sim.road.LIMIT
				p.slip = .32
			"jump": p.s = sim.road.jump-.01
			"spin": sim.take_hit(p,10)
			"lift": sim.tick(gas.merged({"gas":false},true))
			"late": p.s = 90.0
		steer.steer = 1.0 if cause=="wall" else 0.0
		for i in (20 if cause=="late" else 1): sim.tick(steer)
		if cause=="wall": check(p.wall>0,"impact registered during slide")
		sim.tick(gas)
		check(p.drift==0 and p.exit_grip==0 and not sim.events.any(func(e): return e.kind=="exit"),cause+" prevents a free exit")
	for field in ["drift_side","drift_grace","exit_grip"]: saved.cars[0].erase(field)
	check(sim.restore(saved) and sim.cars[0].drift==0,"older slide time cannot grant a free charge")

func check_commentary():
	var sound := game.sound
	var radio := sound.radio
	var sim := Race.new()
	sim.reset()
	var player: Dictionary = sim.cars[0]
	var seen := {}
	for key in radio.CALLS:
		var pool: Array = radio.CALLS[key]
		for i in pool.size():
			var line := radio.draw_call(key)
			check(line in pool and not seen.has(line),"unique recording in "+key)
			check(not line.loop and line.get_length()>1 and line.get_length()<3.7,"complete one-shot "+key)
			seen[line] = true
		if pool.size()>1:
			var last = radio.previous[key]
			check(last!=radio.draw_call(key),"no repeat when reshuffling "+key)
	check(seen.size()==48,"all radio clips imported")
	player.finish = 81.0
	check(radio.result(sim,false)=="first" and radio.result(sim,true)=="record","first finish vs improved time")
	sim.cars[1].finish = 80.9
	check(radio.result(sim,false)=="close","photo finish")
	sim.cars[1].finish = 73.0
	check(radio.result(sim,false)=="loss","ordinary defeat")
	sim.series = Game.League.SURVIVE
	check(radio.result(sim,false)=="win","second place can win an objective")
	sim.series = Game.League.VERSUS
	check(radio.result(sim,false)=="","no verdict before the handoff")

	# Exercise real AudioStreamPlayers on the dummy mixer, without waiting for wall time.
	sound.silent = false
	sound.speech = true
	sound.radio.reset()
	for tick in 100: sound.mix(true,true,player,true)
	var race_level := sound.music.volume_db
	sound.cursor = 0
	sound.play("blast")
	check(radio.say("wreck"),"wreck reaction")
	var first := radio.stream
	check(not radio.say("block"),"drop overlapping chatter")
	for tick in 6: sound.mix(true,true,player,true)
	check(sound.duck==1.0 and sound.music.volume_db<race_level-10 and sound.motor.volume_db<= -33,"duck music and engine")
	check(sound.voices[0].volume_db<= -17,"duck already playing blast")
	sound.play("launch")
	check(sound.voices[1].volume_db<= -17,"duck incoming launch")
	radio.say("lap",true)
	radio.say("first",true)
	check(radio.stream==first and radio.queued=="first","finish waits without clipping the current quip")
	radio.stop()
	radio.tick()
	check(not radio.playing and radio.queued=="first","leave a breath before the verdict")
	for tick in 24: radio.tick()
	check(radio.stream in radio.CALLS.first and radio.queued.is_empty(),"finish supersedes queued lap")
	radio.say("lap",true)
	sound.speech = false
	check(not radio.playing and radio.queued.is_empty() and not radio.say("go"),"Radio off clears all speech")
	for tick in 30: sound.mix(true,true,player,true)
	check(sound.duck==0.0 and absf(sound.music.volume_db-race_level)<.1 and sound.motor.volume_db== -27,"restore the mix")
	sound.speech = true
	check(radio.say("block"),"first parry gets a call")
	radio.stop()
	for tick in 320: radio.tick()
	check(not radio.say("block") and radio.say("spin"),"avoid repeated shield jokes in one race")
	radio.reset()
	check(radio.say("block"),"new race resets reactions")
	radio.reset()
	sim.reset(Game.Drivers.JETT,Game.Vehicles.RUCKUS,{},15,Game.League.CLEAN)
	sim.cars[0].lap = 2
	radio.lap(sim)
	check(radio.stream in radio.CALLS.heat_safe,"no reload call when weapons are disabled")
	sound.grid_track(sim)
	radio.lap(sim)
	check(not radio.playing,"avoid the same planet joke on a retry")
	sim.cars[0].lap = 3
	radio.lap(sim)
	check(radio.stream in radio.CALLS.lap,"final lap takes priority")
	sound.silent = true

func check_pairing():
	game.grid()
	var file := FileAccess.open(Game.SAVE,FileAccess.READ)
	var old = JSON.parse_string(file.get_as_text())
	file.close()
	old.version = 7
	file = FileAccess.open(Game.SAVE,FileAccess.WRITE)
	file.store_string(JSON.stringify(old))
	file.close()
	game.pairing = {}
	game.race.reset()
	game.load_profile()
	await tap(JOY_BUTTON_A)
	await tap(JOY_BUTTON_Y)
	await tap(JOY_BUTTON_DPAD_DOWN)
	await key(KEY_ENTER,true)
	await key(KEY_ENTER,false)
	check(game.mode==Game.RUN and game.race.series==Game.League.TIME,"Enter starts event without picking again")
	check(game.race.driver.id=="fuse" and game.race.vehicle.id=="anvil" and game.race.parts.tires==1,"0.8 saves keep purchased cars and parts")
	game.grid()
	for id in 25: game.tour.record(id,1,90)
	game.travel()
	game.mode = Game.EVENTS
	game.league.cup = 2
	game.league.cup_car = "razor"
	game.event_index = Game.League.CUP
	await tap(JOY_BUTTON_A)
	check(game.mode==Game.RUN and game.race.road.id==14 and game.race.vehicle.id=="razor","Crown Cup uses its locked car")
	game.load_profile()
	check(game.pending.vehicle=="razor" and game.pairing.vehicle.id=="anvil","forced car does not replace preferred car")
	game.resume_saved()
	game.grid()
	game.travel()
	game.mode = Game.EVENTS
	game.event_index = Game.League.VERSUS
	game.league.duel_time = 80
	game.league.duel = {"driver":"brick","car":"ruckus","track":0,"parts":{"armor":1}}
	await tap(JOY_BUTTON_A)
	check(game.mode==Game.RUN and game.race.driver.id=="brick" and game.race.vehicle.id=="ruckus" and game.race.parts.armor==1,"player two uses the duel setup")
	game.grid()
	game.load_profile()
	await tap(JOY_BUTTON_A)
	await tap(JOY_BUTTON_A)
	check(game.mode==Game.RUN and game.race.driver.id=="fuse" and game.race.vehicle.id=="anvil","tour restores preference after special events")
