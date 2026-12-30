extends SceneTree

const Race = preload("res://scripts/race.gd")
const Drivers = preload("res://scripts/drivers.gd")
const GAS = {"gas":true,"steer":0.0,"brake":false,"rocket":false,"mine":false,"boost":false}
var race := Race.new()
var failed := false

func check(ok: bool,what: String):
	if not ok:
		push_error(what)
		failed = true

func check_skill_cue(driver_id: String):
	var cue := race.events.any(func(e): return e.kind=="skill" and e.id==0)
	check(cue==(race.driver.id==driver_id),driver_id+" HUD cue for "+race.driver.id)
	race.events.clear()

func _initialize():
	var expected := {"jett":[99,11,2], "brick":[86,12,5], "kite":[90,16,3], "fuse":[92,13,3]}
	for driver in Drivers.ALL:
		var stats: Array = expected[driver.id]
		race.reset(driver)
		var p: Dictionary = race.cars[0]
		p.x = 0.0 # Miss the opening speed pad to measure the engine alone.
		check(p.armor==stats[2] and race.cars[1].armor==3,"starting armor")
		var liveries := {}
		for i in 4: liveries[race.paint_index(i)] = true
		check(liveries.size()==4 and race.paint_index(0)==driver.paint, "distinct liveries")
		for i in 60: race.drive(p,GAS)
		check(is_equal_approx(p.speed,float(stats[1])), "acceleration")
		for i in 120: race.drive(p,GAS)
		check(is_equal_approx(p.speed*3.6,float(stats[0])),"top speed")
		var inputs := GAS.duplicate()
		inputs.boost = true
		race.drive(p,inputs)
		check(is_equal_approx(p.boost,1.92 if driver.id=="jett" else 1.28),"nitro duration")
		check_skill_cue("jett")
		check(race.restore(JSON.parse_string(JSON.stringify(race.snapshot()))),"save restore")
		p = race.cars[0]
		check(race.driver==driver and p.armor==stats[2],"driver and armor restore")
		inputs.boost = false
		inputs.brake = true
		inputs.steer = .5
		p.boost = 0
		race.drive(p,inputs)
		check(p.slide and is_equal_approx(p.charge*60,.96 if driver.id=="kite" else .48),"drift ability")
		check_skill_cue("kite")
		p.x = race.road.LIMIT+.1
		p.speed = driver.speed/3.6
		race.drive(p,GAS)
		check(is_equal_approx(p.speed*3.6/driver.speed,.84 if driver.id=="brick" else .68),"rail loss")
		check_skill_cue("brick")
		var exit_speed: float = p.speed
		for frame in 20: race.drive(p,GAS)
		check(is_equal_approx(exit_speed,p.speed),"coast during rail rebound")
		for frame in 20: race.drive(p,GAS)
		check(p.speed>exit_speed,"traction after rebound")
		p.x = race.road.LIMIT+.5
		p.speed = driver.speed/3.6
		race.drive(p,GAS)
		check(is_equal_approx(p.speed*3.6/driver.speed,.79 if driver.id=="brick" else .58),"repeat rail loss")
		race.reset(driver)
		p = race.cars[0]
		for i in stats[2]:
			p.hit = 0
			p.speed = 20
			check(race.impact({"mine":true,"owner":1,"x":p.x,"s":p.s}),"mine impact")
			check_skill_cue("brick")
			if i==0: check(is_equal_approx(p.speed,16.2 if driver.id=="brick" else 12.4),"weapon loss")
			if i<stats[2]-1: check(p.spin==0 and p.armor==stats[2]-1-i,"armor decrement")
		check(p.spin>0 and p.armor==stats[2],"spin restores driver armor")
		for mine in [true,false]:
			var rival: Dictionary = race.cars[1]
			rival.hit = 0
			p.rocket = 2.8
			check(race.impact({"mine":mine,"owner":0,"x":rival.x,"s":rival.s}),"hit rival")
			check(p.rocket==(0.0 if driver.id=="fuse" else 2.8),"rocket reload")
			check_skill_cue("fuse")
		race.reset(driver)
		race.countdown = 0
		for tick in 8000:
			race.tick({},true)
			if race.cars[0].finish: break
		check(race.cars[0].finish>0 and race.cars[0].lap==3,"completed with "+driver.id)
		print("%s %.2fs place %d" % [driver.name,race.elapsed,race.rank_of(race.cars[0])])
	race.reset(Drivers.BRICK)
	var state := race.snapshot()
	state.driver = "missing"
	check(not race.restore(state),"unknown driver")
	state.driver = "jett"
	check(not race.restore(state),"too much armor for driver")
	state.erase("driver")
	state.cars[0].armor = 3
	check(race.restore(state) and race.driver==Drivers.KITE,"legacy race")
	quit(1 if failed else 0)
