extends SceneTree
const Race = preload("res://scripts/race.gd")
const Vehicles = Race.Vehicles
const Tour = Race.Tour
const Shop = Race.Shop
const GAS = {"gas":true,"steer":0.0,"brake":false,"rocket":false,"mine":false,"boost":false}
var r := Race.new()
var failed := false

func check(ok: bool, reason: String):
	if not ok:
		push_error("Fleet / "+reason)
		failed = true

func ownership():
	var shop := Shop.new()
	var tour := Tour.new()
	shop.cash = 40000
	var ids := []
	var weapons := []
	var skills := []
	check(Vehicles.ALL.size()==13 and Vehicles.STARTERS.size()==3,"3 starters + 10 planet cars")
	for i in range(3,13):
		var car: Dictionary = Vehicles.ALL[i]
		var prior: Dictionary = Vehicles.ALL[i-1]
		check(not car.id in ids and not car.weapon in weapons and not car.skill in skills,"unique loadout")
		ids.append(car.id)
		weapons.append(car.weapon)
		skills.append(car.skill)
		if i>3:
			check(car.price>prior.price and car.speed>prior.speed and car.armor>=prior.armor and car.accel>=prior.accel and car.get("damage",1)>=prior.get("damage",1),"progression")
		var id := Vehicles.requirement(i)
		for earlier in range(id):
			if tour.scores[earlier]==0: tour.record(earlier,1,75)
		check(not shop.owns(car.id) and not shop.buy_car(i,tour) and not shop.buy(car.id,Shop.PARTS[1]),"locked car")
		if Tour.boss(id):
			tour.record(id,2,93)
			check(not shop.buy_car(i,tour),"second in boss race")
		tour.record(id,1 if Tour.boss(id) else 4,91)
		check(shop.unlocked(i,tour),"available after required result")
		shop.cash = car.price-1
		check(not shop.buy_car(i,tour) and shop.cash==car.price-1,"unaffordable")
		shop.cash += 1
		check(shop.buy_car(i,tour) and shop.cash==0 and shop.owns(car.id),"buy with exact balance")
		shop.cash = 40000
		check(not shop.buy_car(i,tour) and shop.cash==40000,"already owned")
		check(shop.buy(car.id,Shop.PARTS[1]) and shop.count(car.id)==1,"per-car tuning")
	var loaded := Shop.new()
	loaded.restore(JSON.parse_string(JSON.stringify({"purchased":shop.purchased,"fleet":shop.fleet})),tour)
	check(loaded.purchased==shop.purchased and loaded.fleet==shop.fleet,"ownership and parts round trip")
	loaded.restore({"purchased":["missing","rivet","eclipse"],"fleet":shop.fleet},Tour.new())
	check(loaded.purchased.is_empty() and loaded.fleet.is_empty(),"ignore locked and invalid ownership")

func setup(car: Dictionary):
	r.reset(Race.Drivers.JETT,car,{},5)
	r.countdown = 0
	for i in 4:
		r.cars[i].s = [60.0,70.0,76.0,91.0][i]
		r.cars[i].x = 0.0

func weapons():
	for i in range(3,13):
		var car: Dictionary = Vehicles.ALL[i]
		setup(car)
		var p: Dictionary = r.cars[0]
		p.charge = .12
		p.speed = 19
		var target: Dictionary = r.cars[1]
		match car.id:
			"rivet": r.cars[2].x = 2.7
			"caldera":
				r.cars[2].s = 50
				r.shots.append({"mine":true,"s":57.0,"x":1.0,"owner":1,"ttl":3.0})
			"forge": r.cars[2].x = 4.8
			"vector": target.boost = 2.0
		r.drive(p,GAS.merged({"rocket":true},true))
		check(p.rocket>3,car.name+" cooldown")
		var count: int = {"hornet":3,"rivet":2,"caldera":0,"forge":0}.get(car.id,1)
		check(r.shots.size()==count,car.name+" projectiles")
		var state = JSON.parse_string(JSON.stringify(r.snapshot()))
		r.reset()
		check(r.restore(state) and r.vehicle.id==car.id and r.shots.size()==count,car.name+" resume attack")
		for step in 42:
			for j in range(r.shots.size()-1,-1,-1):
				if r.impact(r.shots[j]): r.shots.remove_at(j)
		var expected: int = {"rivet":2,"anvil":2,"polar":3,"forge":2,"caldera":2,"eclipse":3}.get(car.id,1)
		if car.id!="hornet": check(r.strikes==expected,car.name+" hit count "+str(r.strikes))
		check(r.earnings()==r.strikes*25 and r.cars[1].armor==3-r.stats.damage,car.name+" damage and payout")
		match car.id:
			"skate": check(r.cars[1].ice>1.9,"frost slide")
			"mantis": check(r.cars[1].charge==0 and r.cars[0].charge==1,"nitro transfer")
			"vector": check(r.cars[1].boost==0 and r.cars[1].mine==4 and r.cars[1].rocket==4,"weapon jam")
		setup(car)
		r.reset(Race.Drivers.JETT,car,{"rockets":2})
		check(r.stats.damage==car.get("damage",1)+2,car.name+" upgraded primary")

func passive_skills():
	for i in range(3,13):
		var car: Dictionary = Vehicles.ALL[i]
		setup(car)
		var p: Dictionary = r.cars[0]
		p.speed = 23
		p.charge = .1
		var attack := {"mine":false,"owner":1,"s":p.s-1,"x":0.0}
		match car.id:
			"rivet":
				p.x = r.road.LIMIT+.02
				r.drive(p,GAS)
				check(p.boost>0 and p.kick==4,"rail kick")
				check(r.events.any(func(e): return e.kind=="vehicle_skill"),"rail kick cue")
				var state := r.snapshot()
				r.reset()
				check(r.restore(state),"suspend during kick")
				p = r.cars[0]
				p.x = r.road.LIMIT+.02
				p.wall = 0
				p.yaw = 0
				p.slip = 0
				r.drive(p,GAS)
				check(p.boost==0 and p.kick>3.9,"no chaining rail kicks")
				continue
			"anvil":
				p.boost = .8
				r.cars[1].s = p.s+3
				r.bump(p,r.cars[1])
				check(r.strikes==1,"ram credit")
			"skate":
				r.apply_hazard(p)
				check(p.ice==0,"ice immunity")
			"polar":
				check(r.impact(attack.duplicate()) and p.guard==1 and p.hit==0,"first hit absorbed")
				var state := r.snapshot()
				r.reset()
				check(r.restore(state) and r.impact(attack.duplicate()) and r.cars[0].hit>0,"shield stays spent")
				r.cars[0].lap = 2
				r.cars[0].hit = 0
				check(r.impact(attack.duplicate()) and r.cars[0].guard==2 and r.cars[0].hit==0,"shield returns")
			"mantis":
				p.s = r.road.pads[0].x-.1
				p.x = r.road.pads[0].y
				p.armor -= 1
				r.drive(p,GAS)
				check(p.armor==r.stats.armor,"pad repair")
			"hornet":
				for world in 5:
					r.reset(Race.Drivers.JETT,car,{},world*5)
					r.apply_hazard(r.cars[0])
					check(r.events.size()==1 and r.events[0].kind=="vehicle_skill","hover immunity")
			"forge":
				r.take_hit(p)
				check(p.charge==1,"recharge on damage")
			"caldera":
				r.take_hit(p,20)
				check(p.armor==r.stats.armor and p.boost>1 and p.spin==0,"reignite")
			"vector":
				r.drive(p,GAS)
				check(p.charge>.105,"draft recharge")
			"eclipse":
				p.boost = 1.0
				check(r.impact(attack) and p.hit==0,"phase immunity")
		check(r.events.any(func(e): return e.kind=="vehicle_skill"),car.name+" skill cue")

func collect():
	# Save for one new car per planet and fit a first-stage part on each.
	var shop := Shop.new()
	var tour := Tour.new()
	var model := Vehicles.RUCKUS
	var next := 3
	var total := 0
	var attempts := 0
	var visits := {}
	while not tour.cleared(4) and attempts<39:
		var id := tour.next_course()
		attempts += 1
		visits[id]=visits.get(id,0)+1
		if not tour.unlocked(id):
			check(false,"unable to reach "+Tour.NAMES[id])
			return
		r.reset(Race.Drivers.JETT,model,shop.fitted(model.id),id,Race.League.TOUR,visits[id]-1)
		r.countdown = 0
		for step in 13000:
			r.tick({},true)
			if r.cars[0].finish: break
		var place := r.rank_of(r.cars[0])
		check(r.cars[0].finish>0,"tour finish with "+model.name)
		tour.record(id,place,r.elapsed)
		shop.cash += r.earnings()
		total += r.earnings()
		print("%02d   %s   #%d   $%d   cash $%d"%[id+1,model.name,place,r.earnings(),shop.cash])
		if next<Vehicles.ALL.size() and shop.buy_car(next,tour):
			model = Vehicles.ALL[next]
			next += 2
		if model!=Vehicles.RUCKUS and not shop.count(model.id):
			shop.buy(model.id,Shop.PARTS[1])
		elif Tour.boss(id) and place!=1:
			shop.buy(model.id,Shop.PARTS[4])
	check(tour.cleared(4) and shop.purchased.size()==5,"finish the tour with one new car per planet")
	for id in shop.purchased: check(shop.count(id)>0,"afford parts for "+id)
	print("Tour earnings $%d  spent $%d  left $%d"%[total,total-shop.cash,shop.cash])

func _initialize():
	ownership()
	weapons()
	passive_skills()
	collect()
	if not failed: print("FLEET PASS • 10 purchases, weapons and abilities")
	quit(1 if failed else 0)
