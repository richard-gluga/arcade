extends SceneTree
const Race = preload("res://scripts/race.gd")
const Tour = preload("res://scripts/tour.gd")
var failed := false

func check(ok: bool, message: String):
	if not ok:
		push_error(message)
		failed = true

func check_progress():
	var tour := Tour.new()
	check(not tour.unlocked(-1) and not tour.unlocked(25),"invalid course")
	for world in Tour.WORLDS.size():
		var first := world*Tour.SIZE
		var boss := first+4
		check(tour.next_course()==first and tour.unlocked(first),"first course")
		# Finish in fourth on each track. Replay the weakest until the exact cutoff.
		for id in range(first,boss):
			check(not tour.unlocked(id+1) and tour.record(id+1,1,1)==0,"no skipping ahead")
			check(tour.record(id,4,110)==4,"award fourth")
			check(tour.record(id,4,95)==0 and tour.times[id]==95,"time improves independently")
		check(tour.points(world)==16 and not tour.unlocked(boss),"short on points")
		while tour.points(world)<Tour.target(world):
			var next := tour.next_course()
			check(next>=first and next<boss and not tour.unlocked(boss),"improve the weakest qualifier")
			if next>=boss: return
			var place := Tour.PLACES.find(tour.scores[next])
			check(tour.record(next,place,102)==2 and tour.times[next]==95,"upgrade by two points")
		check(tour.next_course()==boss and tour.unlocked(boss),"boss opens at cutoff")
		tour.record(boss,2,93)
		check(not tour.cleared(world) and not tour.unlocked(boss+1) and tour.next_course()==boss,"must win boss race")
		tour.record(boss,1,97)
		tour.record(boss,4,98)
		check(tour.cleared(world) and tour.points(world)==Tour.target(world),"boss replay retains win")
		var loaded := Tour.new()
		loaded.restore(JSON.parse_string(JSON.stringify(tour.snapshot())),0.0)
		check(loaded.snapshot()==tour.snapshot(),"tour save round trip")
		tour = loaded
	var broken := tour.snapshot()
	broken.scores[2] = 9
	tour.restore(broken,0)
	check(tour.unlocked(2) and not tour.unlocked(3) and not tour.unlocked(24),"reject invalid results")

func check_planets():
	var r := Race.new()
	var throttle := {"gas":true,"steer":0.0,"brake":false,"boost":false,"mine":false,"rocket":false}
	for world in Tour.WORLDS.size():
		r.reset(Race.Drivers.JETT,Race.Vehicles.RUCKUS,{},world*5+4)
		var p: Dictionary = r.cars[0]
		var boss: Dictionary = r.cars[1]
		var spot: Vector2 = r.road.hazards[0]
		p.s = spot.x-.1
		p.x = spot.y
		p.speed = 20
		r.drive(p,throttle)
		check(r.events.back().kind=="hazard","hazard crossing")
		match world:
			0: check(p.speed<15 and boss.armor==6,"rocks and Axle")
			1:
				r.apply_hazard(boss)
				check(p.ice>0 and boss.ice==0,"black ice and Rime")
			2:
				r.drive(boss,throttle.merged({"mine":true},true))
				check(p.charge==0 and boss.mine<4,"pods and Briar")
			3:
				r.apply_hazard(boss)
				check(p.armor==1 and boss.armor==4 and r.strikes==0,"vents and Kiln")
			4:
				r.drive(boss,throttle.merged({"boost":true},true))
				check(p.mine>=3 and p.rocket>=3 and boss.boost>2,"EMP and Nova")
		var save := r.snapshot()
		r.reset()
		check(r.restore(save) and r.road.id==world*5+4 and r.cars[0].ice==p.ice,"restore course and effects")
		for lap in [1,2,3]:
			r.reset(Race.Drivers.JETT,Race.Vehicles.RUCKUS,{},world*5)
			r.elapsed = .6
			p = r.cars[0]
			p.lap = lap
			p.s = (lap-1)*r.road.length
			p.x = 0
			p.speed = 20
			p.charge = 0
			p.rocket = 1
			if world==4: p.air = 2
			r.drive(p,throttle.merged({"steer":1.0 if world==1 else 0.0},true))
			var effects := [absf(p.x)>.01,p.yaw<.06,p.charge>.004,p.rocket<.97,p.vy>-.35]
			check(effects[world]==(lap==2),"special event on second lap only %d"%world)

func _initialize():
	check_progress()
	check_planets()
	var r := Race.new()
	var tour := Tour.new()
	var shop := Race.Shop.new()
	var purchases := [0,1,2,0,4,3,2,1,4,3]
	var total := 0
	var attempts := 0
	var visits := {}
	while not tour.cleared(4) and attempts<39:
		var id := tour.next_course()
		attempts += 1
		visits[id]=visits.get(id,0)+1
		check(tour.unlocked(id),"route should be open %d"%id)
		r.reset(Race.Drivers.JETT,Race.Vehicles.RAZOR,shop.fitted("razor"),id,Race.League.TOUR,visits[id]-1)
		r.countdown = 0
		var jumps := 0
		for step in 13000:
			r.tick({},true)
			for event in r.events:
				if event.kind=="jump" and event.id==0: jumps += 1
			if r.cars[0].finish>0: break
		var place := r.rank_of(r.cars[0])
		check(r.cars[0].finish>0 and jumps==3,"three laps %d"%id)
		tour.record(id,place,r.elapsed)
		shop.cash += r.earnings()
		total += r.earnings()
		while not purchases.is_empty() and shop.buy("razor",Race.Shop.PARTS[purchases.front()]):
			purchases.pop_front()
			if purchases.is_empty():
				check(attempts>=10 and attempts<=19,"full build should span multiple planets")
				print("Razor fully upgraded after %d finishes"%attempts)
		print("%02d %.2f s #%d  %d hits  $%d  %s"%[id,r.elapsed,place,r.strikes,r.earnings(),Tour.NAMES[id]])
	check(purchases.is_empty(),"paid for every upgrade")
	check(tour.cleared(4),"champion")
	print("Razor tour in %d races, earned $%d, remaining $%d"%[attempts,total,shop.cash])
	quit(1 if failed else 0)
