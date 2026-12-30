extends SceneTree
## Regression checks for the critical play review and the World Tour rules.
const Race = preload("res://scripts/race.gd")
const World = preload("res://scripts/world.gd")
const Controls = preload("res://scripts/controls.gd")
const Tour = preload("res://scripts/tour.gd")
const League = preload("res://scripts/league.gd")
const DT := 1.0/120
const DUO = {"humans":2, "p2":{"driver":1,"kart":1,"paint":1}}
var issues := 0

func check(value, reason):
	if not value:
		printerr("FAIL ",reason)
		issues += 1

func _initialize():
	starting_grid()
	photo_finish()
	fair_racing()
	arena()
	handling()
	steering()
	takeoff()
	roads()
	chapters()
	print("Portal timing, CPU pace, drafting, overtime, handling, rewards, shots, 20 routes and 60 Tour events. Failures ",issues)
	quit(1 if issues else 0)

func starting_grid():
	for course in 12:
		for players in [1,2]:
			var kart := course%Race.KARTS.size()
			var driver := course%Race.DRIVERS.size()
			var paint := course%Race.PAINT.size()
			var p2 := {"kart":kart if course%2 else (kart+1)%6,"paint":paint,"driver":driver}
			var options := {"humans":players,"p2":p2,"mode":Race.BATTLE if course>=Race.Course.COUNT else Race.SINGLE}
			var grid := Race.new(driver,kart,paint,course,1,false,942,options)
			var models := []
			var paints := []
			var drivers := []
			for i in grid.cars.size():
				var c = grid.cars[i]
				if i<players:
					check(c.kart==(kart if i==0 else p2.kart) and c.paint==paint and c.driver==driver,"keep local selection")
				else:
					check(c.kart not in models and c.paint not in paints and c.driver not in drivers,"unique CPU appearance")
				models.append(c.kart)
				paints.append(c.paint)
				drivers.append(c.driver)
			check(models.size()==6,"six entrants")
			var restored := Race.new(driver,kart,paint,course,1,false,942,options)
			var saved := grid.snapshot().duplicate(true)
			saved.cars[5].kart = kart
			restored.restore(saved)
			check(restored.cars[5].kart==kart,"preserve a suspended grid with matching bodies")

func photo_finish():
	for lap in [1,2,3]:
		var r := Race.new(0,0,0,0,1,false,942,DUO)
		var line: float = r.track.length*lap
		r.countdown = 0
		r.time = 76
		for i in 6:
			var c = r.cars[i]
			c.s = line-20*i-20
			c.cut_lap = lap-1
			c.speed = 34
		var p = r.cars[0]
		var q = r.cars[1]
		p.s = line-14
		q.s = line-2.8
		p.held = Race.PORTAL
		var boosted := false
		for j in 60:
			r.tick(DT,0,true,false,false,j==0,false,false,[0,true,false,false,false,false,false])
			if p.s<line:
				boosted = boosted or p.turbo_count>0
				check(p.cut_lap==lap-1 and not p.finish,"gate cannot award an early lap")
			if p.s>=line:
				check(p.cut_lap==lap and r.last_lap>=r.time-DT and r.last_lap<=r.time,"interpolated crossing under boost")
				if lap==3:
					check(r.done and r.order[0]==1 and q.finish<p.finish,"P2 wins by driving across first")
				break
		check(boosted and r.lap_times.size()==1 and r.last_lap>=76.25,"portal boost before driving across")
		r.tick(DT,0,true,false,false)
		check(r.lap_times.size()==1,"no duplicate lap")
	var r := Race.new(0,0,0,0,0,true)
	r.countdown = 0
	r.time = 60
	r.cars[0].s = r.track.length*3-0.08
	r.cars[0].speed = 30
	r.cars[0].held = Race.PORTAL
	r.tick(DT,0,true,false,false,true)
	check(r.done and r.cars[0].finish>=60 and r.cars[0].finish<r.time,"regular crossing before gate")

func fair_racing():
	# Hold the same clear stretch of road and vary only race circumstances.
	for level in 3:
		var r := Race.new(0,0,0,0,level,false,942,DUO)
		var bot = r.cars[2]
		var speeds := []
		for scenario in 5:
			bot.speed = 0
			bot.cut_lap = 2 if scenario==3 else 0
			r.rival = 2 if scenario==4 else -1
			for frame in 400:
				bot.s = bot.cut_lap*r.track.length+10
				bot.x = 0
				r.cars[0].s = bot.s+(160 if scenario==1 else -160)
				r.cars[1].s = bot.s+(160 if scenario==2 else -160)
				r.drive(2,DT,0,false,false,false)
			speeds.append(bot.speed)
		check(speeds.min()==speeds.max() and speeds.min()>25 and speeds.max()<=Race.STATS[bot.kart][0],"CPU pace independent of both humans, lap and rivalry")
	var r := Race.new()
	var guard = r.cars[1]
	var opponent = r.cars[2]
	guard.s = 100
	guard.held = Race.BOOM
	opponent.s = 104
	opponent.invisible = 1
	r.tactics(1)
	check(guard.held==Race.BOOM,"CPU ignores a vanished racer")
	opponent.invisible = 0
	guard.wait = 0
	r.tactics(1)
	check(guard.held<0 and opponent.spin>0,"CPU attacks another CPU without waiting for P1")
	r = Race.new()
	r.countdown = 0
	for frame in 180:
		r.tick(DT,0,false,false,false)
	check(r.cars[0].speed==0 and r.cars[0].draft==0,"no automatic boost on the grid")
	for i in [0,1]:
		var c = r.cars[i]
		var leader = r.cars[2]
		c.s = 100
		c.speed = 33
		c.x = 0
		c.draft = 0.999
		leader.s = 109
		leader.x = 0
		leader.speed = 34
		r.drive(i,DT,0,true,false,false)
		check(c.boost>1 and c.draft==0,"slipstream available to every driver")
		c.draft = 0.999
		leader.speed = 0
		r.drive(i,DT,0,true,false,false)
		check(c.draft>0 and c.draft<0.999,"no tow from a stationary kart")

func arena():
	var opts := DUO.duplicate()
	opts.mode = Race.BATTLE
	# Changing difficulty only delays the CPU. Both local players can shoot at once.
	var previous_opening := INF
	var previous_reload := INF
	for level in 3:
		var duel := Race.new(0,0,0,10,level,false,942,opts)
		var bot = duel.cars[2]
		check(duel.cars[0].wait==0 and duel.cars[1].wait==0,"two live starting items")
		check(bot.wait<previous_opening and bot.wait<duel.cars[3].wait,"stagger first attacks")
		previous_opening = bot.wait
		bot.held = -1
		bot.x = duel.track.gates[0].x
		bot.s = duel.track.gates[0].y
		duel.track.pickup(duel,2)
		check(bot.held>=0 and bot.wait<previous_reload and bot.wait>0,"difficulty reload")
		check(duel.cooldowns[0]==4,"arena fruit cooldown")
		previous_reload = bot.wait
		duel.hit(0,2,Race.ICE)
		duel.signature(0)
		check(duel.cars[0].immune==2.65,"quick dodge keeps the longer hit recovery")
		duel.hit(0,2,Race.ICE)
		check(bot.score==1,"no immediate double scoring")
	var r := Race.new(0,0,0,10,1,false,942,opts)
	r.countdown = 0
	r.time = 74.999
	for c in r.cars:
		c.wait = 1.0
	r.cars[0].score = 8
	r.cars[1].score = 8
	r.tick(DT,0,false,false,false)
	check(not r.done and r.overtime and r.place(1)==1,"shared first at buzzer")
	var copy := Race.new(0,0,0,10,1,false,942,opts)
	copy.restore(r.snapshot())
	check(copy.overtime,"suspend during sudden death")
	copy.hit(2,1,Race.ICE)
	copy.hit(3,0,Race.ICE)
	copy.tick(DT,0,false,false,false)
	check(not copy.done,"simultaneous scores keep overtime live")
	copy.hit(4,1,Race.ICE)
	copy.tick(DT,0,false,false,false)
	check(copy.done and copy.order[0]==1,"second player settles tie")
	var paths := []
	for i in Race.KARTS.size():
		r = Race.new(0,i,0,10,1,false,942,opts)
		r.countdown = 0
		for t in 110:
			r.tick(DT,0.45,true,false,true)
		var c = r.cars[0]
		check(not c.drift and c.speed>0,"arena turn")
		var pose := Vector3(c.s,c.x,c.angle)
		check(not paths.has(pose),"distinct handling in arena")
		paths.append(pose)

func steering():
	check(Controls.steer(0.15)==0 and Controls.steer(-0.15)==0,"centre dead zone")
	check(Controls.steer(0.97)==1 and Controls.steer(-1)==-1,"full lock")
	check(Controls.steer(0.56)<0.5,"small analog corrections")
	var previous := -1.0
	for step in range(-100,101):
		var input := step*0.01
		var turn := Controls.steer(input)
		check(turn>=previous and is_equal_approx(turn,-Controls.steer(-input)),"smooth symmetric steering")
		previous = turn
	for kart in Race.KARTS.size():
		var r := Race.new(0,kart,0,0,1,true)
		var c = r.cars[0]
		for target in [0.0,-1.0]:
			c.x = 0
			c.angle = 0
			c.steer = 0
			c.speed = Race.STATS[kart][0]
			# Repeat at a fixed point so the next turn cannot change the result.
			for tick in range(-42,32):
				c.s = 8
				r.drive(0,DT,1.0 if tick<0 else target,true,false,false)
				if tick==-1:
					check(c.steer==1,"full turn "+Race.KARTS[kart])
				if tick==10:
					check(c.steer<=0,"centre within 11 ticks "+Race.KARTS[kart])
			check(c.steer==target,"countersteer within 32 ticks "+Race.KARTS[kart])
		c.ice = 1
		check(r.steer_toward(0,1,5.9,DT)<-0.98,"ice keeps reduced grip")

func takeoff():
	var r := Race.new()
	var c = r.cars[0]
	var ramp: Vector2 = r.track.ramps[0]
	c.speed = 34
	c.x = ramp.y
	c.s = ramp.x-0.04
	var lip := r.altitude(c)
	var old: float = c.s
	c.s += c.speed*DT
	r.collect(0,old)
	check(lip>0.7 and c.jump>0 and absf(lip-r.altitude(c))<0.01,"continuous ramp takeoff")
	c.jump -= DT
	var resume := Race.new()
	resume.restore(r.snapshot())
	check(r.altitude(c)>lip and is_equal_approx(r.altitude(c),resume.altitude(resume.cars[0])),"resume airborne")
	c.jump = DT
	check(r.altitude(c)<0.1,"landing meets road")
	c.jump = 0
	c.x += 4
	check(r.altitude(c)==0,"no lift beside ramp")

func handling():
	var profile := {"stars":0}
	for j in 20:
		var r := Race.new(0,0,0,0,1,false,j,{"mode":Race.CUT})
		r.time = 16.0
		r.countdown = 0
		r.tick(DT,0,false,false,false)
		check(r.done,"idle elimination")
		League.award(profile,r,r.position,false,false)
	check(profile.stars==0,"no idle unlock")
	var race := Race.new(0,0,0,0,1,false,942,{"mode":Race.CUT})
	var me = race.cars[0]
	me.distance = 111
	check(League.award(profile,race,6,false,false).begins_with("+1 STAR "),"participation and singular")
	race.jump(0,1.24,3.6)
	me.jump = 0.223
	me.speed = 30
	race.flight(0,DT,true)
	check(me.flip==0,"late flip is ignored")
	me.jump = DT
	race.flight(0,DT,false)
	check(me.speed==30,"no late penalty")
	me.jump = 0.0
	for j in 3:
		me.drift = [0.5,0.5,1.7][j]
		race.drive(0,DT,0,true,false,false)
	check(me.drifts==2 and me.boost>=2.45,"consecutive blues throttled, violet earned")
	for item in Race.PROJECTILES:
		race = Race.new()
		me = race.cars[0]
		me.s = 80
		me.held = item
		race.cars[1].s = 66
		race.cars[1].x = me.x
		race.activate(0,true)
		check(race.objects[0].speed<0,"rear velocity")
		for j in 45:
			race.advance_objects(DT)
		check(me.hits>=1,"rear hit "+Race.POWERS[item])

# Sample a straight steering input at 60 Hz. Check both sides of the
# joins, including the frame where the camera changes splines.
func shortcut_camera(r):
	var cam := Camera3D.new()
	var c = r.cars[0]
	var cut = r.track.cut
	c.speed = 45.0
	c.x = cut.lane
	c.s = cut.start-1.0
	World.follow(cam,c,r)
	var worst := 0.0
	while c.s<cut.end+1:
		var previous := cam.quaternion
		c.s += 0.75*(cut.scale if c.branch else 1.0)
		c.branch = c.s>=cut.start and c.s<cut.end
		World.follow(cam,c,r)
		worst = maxf(worst,previous.angle_to(cam.quaternion))
	check(rad_to_deg(worst)<3.1,"camera through "+cut.title)
	cam.free()

func roads():
	var layouts := {}
	for id in 10:
		var forward := Race.Course.new(id)
		var back := Race.Course.new(id,true)
		check(forward.cut.lane==-back.cut.lane and absf(forward.cut.start+back.cut.end-back.length)<0.02,"opposite gate")
		for j in 40:
			var a: Transform3D = forward.pose(j*forward.length/40,4)
			var b: Transform3D = back.pose(-j*back.length/40,-4)
			check(a.origin.distance_to(b.origin)<0.035 and a.basis.z.dot(b.basis.z)< -0.99,"road reversal")
		for road in [forward,back]:
			check(road.pose(0).is_equal_approx(road.pose(road.length)),"closed start line")
			check(road.gates.front()>0 and road.gates.back()<road.length,"pickup bounds")
			check(not layouts.has(str(road.gates)),"distinct pickup rows")
			layouts[str(road.gates)] = true
			var r := Race.new(0,0,0,id,1,true,942,{"reverse":road.reverse})
			shortcut_camera(r)
			r.countdown = 0
			var c = r.cars[0]
			var cut = r.track.cut
			c.s = cut.start-0.05
			c.speed = 35
			c.x = cut.lane
			r.tick(DT,0,true,false,false)
			check(c.branch,"join "+cut.title)
			c.x = cut.lane+signf(cut.lane)*cut.LIMIT
			c.angle = signf(cut.lane)*0.43
			c.drift = 1.7
			c.slide = signf(cut.lane)
			c.steer = signf(cut.lane)
			r.tick(DT,signf(cut.lane),true,false,true)
			check(c.speed<30 and not c.boost and not c.combo and not c.drift and c.scrapes==1,"scrape "+cut.title)
			r.tick(DT,0,true,false,false)
			check(c.drifts==0,"no free violet")

func chapters():
	var medals := {}
	var titles := {}
	check(Tour.FINAL==Tour.EVENTS.size()-1,"finale index")
	for id in Tour.EVENTS.size():
		var e := Tour.event(id)
		check(Tour.unlocked(medals,id),"unlock event "+str(id))
		check(not titles.has(e.title),"unique title")
		titles[e.title] = true
		var r := Race.new(0,0,11,e.track,e.level,e.mode==Race.TRIAL,942,e)
		check(r.cars[0].paint==11,"Tour paint reaches kart")
		if e.bag:
			check(r.draw_item(0) in e.bag,"special pool")
		r.cars[0].distance = 200
		r.done = true
		for i in 3:
			var target: int = e.targets[i]
			match e.key:
				"place","survive":
					r.order.erase(0)
					r.order.insert(target-1,0)
				"time","scrapes": r.cars[0].finish = target
				_: r.cars[0][e.key] = target
			check(Tour.grade(r)==i+1,"grade "+e.title)
		if e.key=="scrapes":
			r.cars[0].scrapes = 1
			check(Tour.grade(r)==2,"one penalty costs gold at the exact target")
			r.cars[0].finish -= Tour.SCRAPE_SECONDS
			check(Tour.grade(r)==3,"clean clock has time to recover")
		if id%10==4:
			var lock: int = mini(Tour.FINAL,id+6)
			check(not Tour.unlocked(medals,lock),"five medals cannot open chapter")
		if id%10<6 or id==Tour.FINAL:
			medals[id] = 1
	check(Tour.paints(medals)==6 and League.count("paint",0,Tour.paints(medals))==12,"all paints")
	for i in 60:
		medals[i] = 2
	check(Tour.paints(medals)==7,"all clear bonus")
	for i in 60:
		medals[i] = 3
	check(Tour.paints(medals)==8,"all gold bonus")
