extends SceneTree
## Fixed 30 FPS movie of a complete World Tour final. Only the menu progress
## and loadout are staged. All racing after the count-in uses ordinary inputs.
const Race = preload("res://scripts/race.gd")
const Tour = preload("res://scripts/tour.gd")
var game
var frame := -1
var result := 0

func _initialize():
	call_deferred("show_board")

func show_board():
	if not "--test" in OS.get_cmdline_user_args():
		quit(2)
		return
	game = load("res://main.tscn").instantiate()
	root.add_child(game)
	game.set_physics_process(false)
	game.mounted = false
	var p = game.profile
	p.stars = 103
	for i in 59:
		if i%10<8:
			p.medals[i] = 3-i%3
	p.driver = 4
	p.kart = 4
	p.paint = 6
	p.tour_cursor = Tour.FINAL
	game.open_tour()
	game.sound.theme(9)
	frame = 0

func _process(_dt):
	if frame<0:
		return false
	frame += 1
	if frame<90:
		return false
	if frame==90:
		game.event_id = Tour.FINAL
		game.start_race()
	if result>0:
		if frame==result+90:
			game.back()
		if frame>=result+173:
			game.sound.stop_all()
			quit()
		return false
	var r = game.race
	var c = r.cars[0]
	for i in 4:
		preload("res://tests/pilot.gd").drive(r)
	for event in r.events:
		game.sound.cue(event)
	r.events.clear()
	if r.done:
		result = frame
		game.finish()
		print("Finish ",c.finish," rank ",r.position," stars ",c.medals," medal ",game.medal)
	if frame>5000:
		printerr("FAIL timeout")
		quit(1)
	return false
