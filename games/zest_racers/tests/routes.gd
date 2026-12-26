extends SceneTree
const Race = preload("res://scripts/race.gd")
const League = preload("res://scripts/league.gd")
const DT := 1.0/120
var issues := 0

func check(ok,info):
	if not ok:
		printerr("FAIL ",info)
		issues += 1

func _initialize():
	var seen := {}
	for cup in Race.CUPS.values():
		for id in cup:
			check(not seen.has(id),"duplicate cup course")
			seen[id] = true
	check(seen.size()==10 and League.CHOICES.track.size()==10 and League.CHOICES.arena.size()==2,"menu counts")
	for id in Race.Course.COUNT:
		check(seen.has(id),"missing course")
		by_pass(id)
	var dailies := {}
	for i in 90:
		var day := Time.get_date_string_from_unix_time(1770000000+i*86400)
		dailies[League.daily(day).track] = true
	check(dailies.size()==10 and dailies.keys().max()==9,"daily range")
	print("Ten shortcuts, lane choices, rewards, ghosts, saves and daily pool. Failures ",issues)
	quit(1 if issues else 0)

func by_pass(id):
	var r := Race.new(2,0,1,id,1,true)
	var c = r.cars[0]
	var cut = r.track.cut
	var main = Race.new(1,0,0,id)
	main.countdown = 0
	var driver = main.cars[0]
	driver.speed = 35
	driver.x = -cut.lane
	driver.s = cut.start-0.01
	main.tick(DT,0,true,false,false)
	check(not driver.branch,"main road "+cut.title)
	check(cut.span-cut.length>20,"distance saved")
	check(cut.pose(cut.start,cut.lane).origin.distance_to(r.track.pose(cut.start,cut.lane).origin)<0.01,"start seam")
	check(cut.pose(cut.end,cut.lane).origin.distance_to(r.track.pose(cut.end,cut.lane).origin)<0.01,"exit seam")
	r.countdown = 0
	r.time = 0
	c.s = cut.start-0.01
	c.x = cut.lane
	c.speed = 34
	c.charge = 0
	r.tick(DT,0,true,false,false)
	check(c.branch,"entrance "+cut.title)
	for step in 600:
		if step==75:
			var copy = Race.new(2,0,1,id,1,true)
			copy.restore(bytes_to_var(var_to_bytes(r.snapshot())))
			check(copy.cars[0].branch and copy.snapshot()==r.snapshot(),"save "+cut.title)
			r = copy
			c = r.cars[0]
		# Place the kart on the moving prize line only at the moment of contact.
		if cut.progress(c.s)>cut.marker-0.01 and c.prize_lap<0:
			c.x = cut.lane+cut.prize_x(r.time)
		var steer := clampf(cut.bend(c.s)*c.speed*0.52-c.angle-(c.x-cut.lane)*0.24,-1,1)
		r.tick(DT,steer,true,false,false)
		if c.prize_lap==0 and cut.progress(c.s)<cut.marker+0.02:
			var rewards := [c.jump,c.big,c.jelly,c.guard,c.trail,c.charge,c.invisible,c.trail,c.magnet,c.boost]
			check(rewards[id]>0,"reward "+cut.bonus)
		if not c.branch:
			break
	check(c.prize_lap==0 and not c.branch and absf(c.s-cut.end)<1.0,"prize and merge "+cut.title)
	r.ghost = r.replay
	r.ghost_routes = r.replay_routes
	r.time = 0.5
	check(r.ghost_branch(),"ghost on shortcut")
	print(cut.title,"  ",snappedf(cut.span-cut.length,0.1)," m shorter")
	# Race progress alone never permits collisions or targeting across routes.
	var other = main.cars[1]
	driver.s = cut.start+0.5*cut.span
	driver.x = cut.lane
	driver.branch = true
	driver.big = 2
	other.s = driver.s+0.5
	other.x = driver.x
	main.contacts()
	main.pulse(0,Race.DISCO)
	main.spawn_object(0,Race.JAM,driver.x,0,1.0)
	main.objects[0].s = driver.s
	main.advance_objects(DT)
	check(not other.hit and main.ahead(0)<0,"separate roads")
