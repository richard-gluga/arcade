extends SceneTree

const Race = preload("res://scripts/race.gd")
const Drivers = preload("res://scripts/drivers.gd")
const Vehicles = preload("res://scripts/vehicles.gd")
const GAS = {"gas":true,"steer":0.0,"brake":false,"rocket":false,"mine":false,"boost":false}
const EXPECTED = {"ruckus":[0,0,0], "razor":[8,-2,-1], "bastion":[-6,1,2]}
var race := Race.new()
var failed := false

func check(ok: bool, what: String):
	if not ok:
		push_error("%s / %s: %s"%[race.driver.name,race.vehicle.name,what])
		failed = true

func check_cue(id: String):
	var seen := race.events.any(func(e): return e.kind=="vehicle_skill" and e.id==0)
	check(seen==(race.vehicle.id==id),"skill notification for "+id)
	race.events.clear()

func exercise(d: Dictionary, v: Dictionary):
	race.reset(d,v)
	var delta: Array = EXPECTED[v.id]
	var p: Dictionary = race.cars[0]
	var armor: int = d.armor+delta[2]
	check(p.armor==armor and race.cars[1].armor==3,"initial armor")
	p.x = 0.0
	for i in 60: race.drive(p,GAS)
	check(is_equal_approx(p.speed,float(d.accel+delta[1])),"acceleration")
	for i in 155:
		p.s = 0.0
		race.drive(p,GAS)
	check(is_equal_approx(p.speed*3.6,float(d.speed+delta[0])),"speed")
	p.armor = maxi(armor-1,1)
	var state = JSON.parse_string(JSON.stringify(race.snapshot()))
	race.reset()
	check(race.restore(state) and race.driver==d and race.vehicle==v,"save and resume")
	p = race.cars[0]
	check(p.armor==maxi(armor-1,1) and race.stats.armor==armor,"damaged armor survives save")
	var pad: Vector2 = race.road.pads[0]
	p.s = pad.x-.1
	p.x = pad.y
	race.drive(p,GAS)
	check(is_equal_approx(p.boost,1.312 if v.id=="razor" else .82),"pad surge")
	check_cue("razor")
	p.boost = 0
	p.air = .01
	p.vy = -5
	race.drive(p,GAS)
	check(is_equal_approx(p.boost,1.25 if v.id=="ruckus" else 0.0),"kickstart")
	check_cue("ruckus")
	p.armor = armor
	var before: float = p.speed
	check(race.impact({"owner":1,"mine":true,"s":p.s,"x":p.x}),"mine consumed")
	if v.id=="bastion":
		check(p.armor==armor and p.speed==before and p.hit==0 and p.spin==0,"mine plow")
		p.hit = .5
		check(race.impact({"owner":2,"mine":true,"s":p.s,"x":p.x}) and p.armor==armor,"clear mines during hit recovery")
	else:
		check(p.hit>0 and p.speed<before,"normal mine impact")
	check_cue("bastion")
	p.hit = 0
	p.armor = 1
	check(race.impact({"owner":1,"mine":false,"s":p.s-1,"x":p.x}),"rocket consumed")
	check(p.spin>0 and p.armor==armor,"rockets hit all models and restore combined armor")
	race.reset(d,v)
	race.countdown = 0
	p = race.cars[0]
	var jumps := 0
	for i in 8000:
		race.tick({},true)
		for event in race.events:
			if event.id==0 and event.kind=="jump": jumps += 1
		if p.finish>0: break
	check(jumps==3 and p.finish>0 and p.lap==3,"three laps and jumps")
	print("%s / %s %.2fs place %d"%[d.name,v.name,p.finish,race.rank_of(p)])

func _initialize():
	for driver in Drivers.ALL:
		for car in Vehicles.STARTERS:
			exercise(driver,car)
	race.reset(Drivers.BRICK,Vehicles.BASTION)
	var state := race.snapshot()
	state.vehicle = "missing"
	check(not race.restore(state),"unknown car")
	state.vehicle = "razor"
	check(not race.restore(state) and race.vehicle==Vehicles.BASTION,"invalid combined armor")
	quit(1 if failed else 0)
