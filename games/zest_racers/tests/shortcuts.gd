extends SceneTree
## At fixed 30 FPS, steer four simulation steps per captured frame.
const Race = preload("res://scripts/race.gd")
var game
var frame := -1
const SHOT := 84
var end := SHOT*10

func _initialize():
	call_deferred("setup")

func setup():
	if not "--test" in OS.get_cmdline_user_args():
		quit(2)
		return
	game = load("res://main.tscn").instantiate()
	root.add_child(game)
	game.set_physics_process(false)
	game.mounted = false
	frame = 0
	if "--first" in OS.get_cmdline_user_args():
		end = SHOT*5
	if "--second" in OS.get_cmdline_user_args():
		frame = SHOT*5
		game.sound.music.seek(frame/30.0)

func start(i):
	var p = game.profile
	p.track = i
	p.paint = [0,2,3,1,4,0,2,1,5,4][i]
	p.kart = [0,1,3,2,4,5,0,2,4,5][i]
	p.driver = [0,3,1,2,5,4,7,0,6,1][i]
	game.start_race()
	var r = game.race
	var cut = r.track.cut
	r.countdown = 0
	r.time = 10
	r.position = 1
	var me = r.cars[0]
	me.x = cut.lane
	me.s = cut.start-20
	me.speed = 34
	me.charge = 8

func _process(_dt):
	if frame<0:
		return false
	if frame==end:
		game.sound.stop_all()
		quit()
		return false
	if frame%SHOT==0:
		start(frame/SHOT)
	var r = game.race
	var me = r.cars[0]
	var cut = r.track.cut
	for n in 4:
		var lane: float = cut.lane
		if me.branch:
			lane += cut.prize_x(r.time+0.3)*0.85
		var turn: float = cut.bend(me.s) if me.branch else r.track.turn(me.s)
		var steer := clampf(turn*me.speed*0.67-me.angle*1.7+(lane-me.x)*0.34,-1,1)
		r.tick(1.0/120,steer,true,false,false)
	for event in r.events:
		game.sound.cue(event)
	r.events.clear()
	if frame%SHOT==SHOT-1:
		print(cut.title," progress ",cut.progress(me.s)," star ",me.prize_lap)
	frame += 1
	return false
