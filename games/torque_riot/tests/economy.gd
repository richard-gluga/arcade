extends SceneTree
const Race = preload("res://scripts/race.gd")
const Shop = preload("res://scripts/shop.gd")
const Drivers = preload("res://scripts/drivers.gd")
const Vehicles = preload("res://scripts/vehicles.gd")
const GAS := {"gas":true,"steer":0.0,"brake":false,"rocket":false,"mine":false,"boost":false}
var failed := false
var r := Race.new()

func check(ok: bool, what: String):
	if not ok:
		push_error("Economy: "+what)
		failed = true

func strike(owner: int, target: int, mine := false):
	var c: Dictionary = r.cars[target]
	c.hit = 0.0
	c.spin = 0.0
	check(r.impact({"owner":owner,"mine":mine,"s":c.s if mine else c.s-1,"x":c.x}),"shot landed")

func rewards():
	for ahead in 4:
		r.reset()
		for j in ahead: r.cars[j+1].finish = 64+j
		r.cars[0].finish = 71
		check(r.earnings()==[600,400,275,175][ahead],"finish prize for place %d"%(ahead+1))
		r.reset(Drivers.JETT,Vehicles.RUCKUS,{},24)
		for j in ahead: r.cars[j+1].finish = 64+j
		r.cars[0].finish = 71
		check(r.earnings()==[950,560,415,275][ahead],"Zenith finish and boss bonus")
	r.reset()
	r.strikes = 6
	r.wrecks = 2
	check(r.earnings()==400,"full combat rates")
	r.strikes += 1
	r.wrecks += 1
	var long_run := r.snapshot()
	check(r.earnings()==430 and r.restore(long_run) and r.earnings()==430,"reduced rates survive suspension")
	long_run.erase("classic_bounties")
	for car in long_run.cars:
		car.erase("kick")
		car.erase("scrape")
	check(r.restore(long_run) and r.earnings()==550 and r.cars[0].kick==0,"honor pre-0.7 bounty")
	r.reset()
	strike(1,2)
	strike(2,0)
	check(r.earnings()==0,"no money for bot hits")
	strike(0,2)
	check(r.earnings()==25,"rocket hit")
	strike(0,2,true)
	check(r.earnings()==175 and r.wrecks==1,"mine finishing blow gets hit and wreck")
	var p: Dictionary = r.cars[0]
	p.speed = 20
	p.s = r.road.length-.02
	r.drive(p,GAS)
	check(r.earnings()==225 and r.leads==1,"lap lead")
	var saved = JSON.parse_string(JSON.stringify(r.snapshot()))
	r.reset()
	check(r.earnings()==0,"restart clears unbanked bonuses")
	check(r.restore(saved) and r.earnings()==225,"resume restores exact cash")
	p = r.cars[0]
	p.s = r.road.length*2-.02
	r.cars[1].s = p.s+5
	r.drive(p,GAS)
	check(r.leads==1,"no lead bonus from second")
	var bad := r.snapshot()
	bad.wrecks = 100
	check(not r.restore(bad),"reject impossible bonus count")
	bad = r.snapshot()
	bad.parts = {"rockets":3}
	check(not r.restore(bad),"reject impossible race parts")

func upgrades():
	var shop := Shop.new()
	shop.restore({"cash":-20,"fleet":{"ruckus":{"armor":4},"razor":{"tires":.5}}})
	check(shop.cash==0 and shop.fleet.is_empty(),"bad money and upgrade levels")
	shop.cash = 12800
	for part in Shop.PARTS:
		check(shop.buy("ruckus",part) and shop.buy("ruckus",part),"two stages of "+part.id)
		var left := shop.cash
		check(not shop.buy("ruckus",part) and shop.cash==left,"maximum stage lock")
	check(shop.cash==0 and shop.count("ruckus")==10 and shop.count("razor")==0,"total cost and isolation")
	for tier in [1,2]:
		var build := {}
		for part in Shop.PARTS: build[part.id] = tier
		r.reset(Drivers.JETT,Vehicles.RAZOR,build)
		var p: Dictionary = r.cars[0]
		p.x = 0.0
		for frame in 60: r.drive(p,GAS)
		check(is_equal_approx(p.speed,9+2*tier),"tire traction")
		for frame in 180:
			p.s = 0
			r.drive(p,GAS)
		check(is_equal_approx(p.speed*3.6,107+4*tier),"engine top speed")
		var input := GAS.duplicate()
		input.boost = true
		r.drive(p,input)
		check(is_equal_approx(p.boost,(1.28+.4*tier)*1.5),"nitro stacks with Jett")
		var speed: float = p.speed
		r.drive(p,GAS)
		check(is_equal_approx(p.speed-speed,(37.0+tier*3)/60),"boost acceleration")
		check(p.armor==1+tier,"added armor")
		p.speed = 20.0
		strike(1,0)
		check(is_equal_approx(p.speed,20*(.62+.04*tier)) and p.hit>=2,"armor mitigates hits")
		p.armor = 1
		strike(1,0)
		check(p.armor==1+tier and p.spin>0 and p.hit>2.8,"armor and recovery after wreck")
		strike(0,1,true)
		check(r.cars[1].armor==2,"mines retain base damage")
		strike(0,2)
		check(r.wrecks==tier-1 and r.cars[2].armor==(1 if tier==1 else 3),"warhead damage and wreck credit")
		strike(1,3)
		check(r.cars[3].armor==2,"rival rockets retain base damage")
	for vehicle in Vehicles.ALL:
		r.reset(Drivers.FUSE,vehicle,shop.fitted("ruckus"))
		r.countdown = 0
		for frame in 8000:
			r.tick({},true)
			if r.cars[0].finish>0: break
		check(r.cars[0].finish>0 and r.earnings()>0,"fully upgraded finish with "+vehicle.name)
		print("%s max parts | %.2fs | %d hits | %d wrecks | $%d"%[vehicle.name,r.elapsed,r.strikes,r.wrecks,r.earnings()])

func pace():
	for driver in Drivers.ALL:
		for model in Vehicles.ALL:
			for id in [0,4,20,24]:
				r.reset(driver,model,{},id)
				var base := r.grid_speed
				r.reset(driver,model,{"armor":2,"rockets":2,"nitro":2,"tires":2},id)
				check(r.grid_speed==base,"no penalty for non-engine upgrades")
				for level in [1,2]:
					r.reset(driver,model,{"engine":level},id)
					var gain := (r.grid_speed-base)*3.6
					check(gain>0 and gain<3,"engine retains at least 1 km/h advantage per stage")
					base = r.grid_speed
				if id==24:
					var snap := r.snapshot()
					r.reset()
					check(r.restore(snap) and r.grid_speed==base,"resume same pace")

func _initialize():
	pace()
	rewards()
	upgrades()
	quit(1 if failed else 0)
