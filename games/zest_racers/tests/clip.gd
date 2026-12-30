extends SceneTree
## Scripted demo reel for Movie Maker, fixed 30 FPS. One frame = four physics steps.
const Race = preload("res://scripts/race.gd")
var game
var frame := -1
var age := 0

func _initialize():
	call_deferred("setup")

func setup():
	if not "--test" in OS.get_cmdline_user_args():
		quit(2)
		return
	game = load("res://main.tscn").instantiate()
	root.add_child(game)
	game.set_physics_process(false)
	game.profile.stars = 20
	game.pad = true
	game.profile.buttons = "RG477V"
	frame = 0

func showcase(driver: int, kart: int, paint: int):
	var p = game.profile
	p.driver = driver
	p.kart = kart
	p.paint = paint
	game.garage.select(p)

func drive():
	var r = game.race
	var c = r.cars[0]
	var steer := 0.0
	var use := false
	var trick := false
	if r.arena:
		steer = 0.42 if age>135 else 0
		use = age==42 or age==221
	else:
		steer = clampf(r.track.turn(c.s+5)*24-c.x*0.095-c.angle*1.5,-1,1)
		trick = (c.jump>0 and c.jump<c.air-0.14) or (r.track.id==0 and age>571 and age<671)
		use = age==371
	var second := [-0.12,true,false,false,age==338,age==456,false]
	r.tick(1.0/120,steer,true,false,trick,use,false,false,second)
	age += 1

func start(course,driver,kart,duo := false):
	age = 0
	var p = game.profile
	p.driver = driver
	p.paint = kart
	p.kart = kart
	p.track = course
	p.players = int(duo)
	p.mode = Race.BATTLE if course==8 else Race.SINGLE
	p.arena = 1
	game.start_race()
	var r = game.race
	r.countdown = 0.0
	if course==0:
		for i in (208 if duo else 116):
			drive()
		r.cars[0].held = Race.CHICKEN
		r.events.clear()
		game.sound.cue("go")
	elif not r.arena:
		var c = r.cars[0]
		c.s = r.track.zones[0].s-55
		c.x = -3.7
		c.speed = 33
		r.time = 6.0
		c.held = Race.PORTAL if course==6 else Race.MAGNET
		r.position = 1

func _process(_dt):
	if frame<0:
		return false
	match frame:
		0: showcase(1,1,1)
		27: showcase(3,3,5)
		54: showcase(4,4,3)
		81: start(0,0,0)
		251: start(3,2,2)
		327: start(0,6,4,true)
		421: start(8,5,1)
		502: start(6,7,5)
		600:
			game.sound.stop_all()
			quit()
	if game.race:
		for t in 4:
			drive()
		for event in game.race.events:
			game.sound.cue(event)
		game.race.events.clear()
	frame += 1
	return false
