extends SceneTree
## Repeatable driving experiments. Exercise ordinary inputs at the real 120 Hz.
## Players sample a line at intervals and hold their last command between decisions.
const Race = preload("res://scripts/race.gd")
const Tour = preload("res://scripts/tour.gd")
const DT := 1./120
const TYPES = ["learning","regular","expert"]
# For each event, replay one verified route to gold. These handpicked runs
# check reachability only and are excluded from the player comparisons.
# Event number -> steering policy, reaction sample, driver, kart.
const GOLD = {
	13:[2,0,4,4], 14:[1,0,0,0], 16:[2,0,5,5], 18:[2,1,0,0],
	19:[1,0,0,0], 21:[2,1,0,0], 27:[2,1,0,0], 31:[2,1,0,0],
	33:[2,1,0,0], 38:[2,0,5,5], 41:[2,1,0,0], 44:[2,0,5,5],
	46:[1,1,0,0], 48:[2,0,5,5], 51:[2,0,7,4], 52:[2,0,4,4],
	54:[2,1,0,0], 55:[2,0,5,5], 57:[2,0,4,4], 58:[1,1,0,0],
	59:[2,1,0,0], 60:[2,0,4,4]
}
var failed := false
var rng := RandomNumberGenerator.new()

func _initialize():
	var args := OS.get_cmdline_user_args()
	if "--test" not in args or args.size()!=5:
		printerr("Use tests/balance.sh or --test suite style sample shard")
		quit(2)
		return
	var suite := args[1]
	var style := int(args[2])
	var sample := int(args[3])
	var shard := int(args[4])
	var count := 60 if suite in ["tour","gold","karts"] else 30
	if suite=="battle": count = 36
	if suite=="sky": count = Race.DRIVERS.size()
	if suite=="throttle": count = Tour.EVENTS.size()+Race.Course.COUNT
	if suite in ["drivers","finals"]: count = 48
	for n in range(shard,count,3):
		var event := n
		var course := n%10
		var level := n/10
		var driver := 0
		var kart := 0
		var options := {}
		var race_seed := 942+sample*531
		var tour_event := suite=="throttle" and n<Tour.EVENTS.size()
		match "tour" if tour_event else suite:
			"throttle":
				level = 0
				course = n-Tour.EVENTS.size()
			"tour","gold","finals","sky":
				if suite=="gold":
					var attempt = GOLD.get(n+1,[2,0,0,0])
					style = attempt[0]
					sample = attempt[1]
					driver = attempt[2]
					kart = attempt[3]
				elif suite=="sky":
					# Match the regular finale runs. Change only the choice of route.
					driver = n
					event = Tour.FINAL
				elif suite=="finals":
					driver = n/6
					event = (n%6+1)*10-1
				options = Tour.event(event)
				level = options.level
				course = options.track
				race_seed = 4340+event*71
			"karts":
				kart = n/10
				level = 1
			"battle":
				level = (n/2)%3
				kart = n/6
				course = 10+n%2
				options.mode = Race.BATTLE
			"drivers":
				level = 1
				driver = n/6
				course = [0,1,4,7,8,9][n%6]
			"pace": pass
			_:
				printerr("Unknown suite")
				quit(2)
				return
		# Matched driver reactions across karts and difficulty levels.
		rng.seed = 703+17*course+sample*1009
		var trial: bool = options.get("mode",-1)==Race.TRIAL
		var r := Race.new(driver,kart,0,course,level,trial,race_seed,options)
		play(r,style,sample,suite,event)
		if suite=="throttle" and (Tour.grade(r)>0 if tour_event else r.position<=3):
			failed = true
			printerr("FAIL throttle-only reward ",event+1)
		if suite=="gold" and Tour.grade(r)!=3:
			failed = true
			printerr("FAIL gold ",event+1," ",options.title)
	quit(1 if failed else 0)

func play(r,style: int,sample: int,suite: String,n: int):
	var c = r.cars[0]
	var task: String = r.rules.get("key","")
	var steer := 0.0
	var drift := false
	var countdown := [3.1,1.4,0.78][style] as float
	var next := 0
	var tick := 0
	var changes := 0
	var strikes := 0
	var held_time := 0
	var on_turbo := 0
	var position: int = r.position
	var branches := 0
	var taken := 0
	while not r.done and r.time<210:
		var shoot := false
		var skill := false
		var brake := false
		var gas: bool = r.countdown<countdown
		if tick>=next and suite!="throttle":
			next = tick+[23,14,6][style]+rng.randi_range(-2,2)
			var error := rng.randf_range(-1,1)
			var intent := rng.randf()
			var timing := rng.randf()
			if r.arena:
				var pos := Vector2(c.x,c.s)
				var v := Vector2(0,-1)
				if c.held<0:
					var best := INF
					for j in r.track.gates.size():
						var d: Vector2 = r.track.gates[j]-pos
						var cost: float = d.length()+r.cooldowns[j]*[3,12,19][style]
						if cost<best:
							v = d
							best = cost
				else:
					v = r.vector(c,r.cars[r.ahead(0)])
				if style:
					for p in r.track.pillars:
						if pos.distance_to(p)<8 and v.dot(p-pos)>0:
							v = v.rotated(0.92)
				var delta := angle_difference(c.angle,atan2(v.x,v.y))
				steer = clampf(delta*1.8+error*[0.48,0.19,0.05][style],-1,1)
				drift = style>0 and absf(delta)>0.8
				shoot = absf(delta)<[0.95,0.5,0.32][style] or v.length()<8
			else:
				var cut = r.track.cut
				var line := 0.0
				var turn: float = r.track.turn(c.s+[9,7,5][style])
				if task=="tricks":
					for ramp in r.track.ramps:
						if r.gap(c.s,ramp.x)>0 and r.gap(c.s,ramp.x)<[28,43,55][style]:
							line = ramp.y
				var approach: float = r.gap(c.s,cut.start)
				if c.branch:
					turn = cut.bend(c.s)
					line = cut.lane+cut.prize_x(r.time+[0,0.16,0.32][style])
				elif (task=="medals" or style==2 or suite=="sky") and approach>0 and approach<[33,46,56][style]:
					line = cut.lane
				var aim: float = turn*c.speed/Race.STATS[c.kart][2]-c.angle+(line-c.x)*0.145
				aim += error*[0.4,0.21,0.065][style]
				steer = clampf(aim,-1,1)
				if style==0:
					steer = signf(steer) if absf(steer)>0.39 else 0.0
				if c.jump:
					drift = c.jump<c.air-0.1 and intent<[0.18 if task=="tricks" else 0.0,0.38,1.0][style]
				else:
					drift = absf(turn)>[0.02 if task=="drifts" else 1.0,0.015,0.009][style] and not c.branch
					if style==1 and c.slide==0 and intent<0.48:
						drift = false
				shoot = timing<[0.22,0.55,1.0][style]
				brake = style>0 and shoot and task=="hits" and c.held in Race.PROJECTILES and r.position<=2
			skill = c.driver!=0 and c.charge>=Race.RECHARGE and r.time>1.1
		if r.arena and style>0:
			gas = gas and absf(steer)<0.99
		var before: bool = c.branch
		var hit: float = c.hit
		var item: int = c.held
		r.tick(DT,steer,gas,brake,drift,shoot,skill)
		r.events.clear()
		tick += 1
		if not before and c.branch: branches += 1
		if item<0 and c.held>=0: taken += 1
		if c.hit>hit: strikes += 1
		if r.countdown<=0:
			held_time += 1
			if c.boost>0: on_turbo += 1
			if position!=r.position:
				changes += 1
				position = r.position
	if not r.done:
		failed = true
		printerr("FAIL timeout ",suite," ",style," ",sample," ",n)
	var tour: bool = r.rules.has("key")
	var grade := Tour.grade(r) if tour else 0
	var delay: float = 0.0
	if not r.arena and not r.trial and r.mode!=Race.CUT:
		var leader = r.cars[r.order[0] if r.position!=1 else r.order[1]]
		delay = c.finish-leader.finish if leader.finish else -(3*r.track.length-leader.s)/maxf(20,leader.speed)
	var policy: String = "throttle" if suite=="throttle" else TYPES[style]
	var fields := [suite,policy,sample,n+1,r.track.id,r.difficulty,c.driver,c.kart,r.position,grade,
		snappedf(Tour.value(r),0.01) if tour else 0,snappedf(r.time,0.01),snappedf(delay,0.01),c.scrapes,c.drifts,
		c.tricks,c.hits,strikes,c.turbo_count,c.peak,branches,c.medals,taken,changes,roundi(on_turbo*100./maxi(1,held_time)),r.cars[r.order[0]].driver]
	print("DATA,",",".join(fields))
