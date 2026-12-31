extends SceneTree
## Deterministic race trials for tuning. Set TRIAL and WORLD to run one slice.
const Race = preload("res://scripts/race.gd")
const FULL := {"engine":2,"tires":2,"armor":2,"rockets":2,"nitro":2}
const FIRST := {"engine":1,"tires":1,"armor":1,"rockets":1,"nitro":1}
const MODES := ["pilot","delayed","steer","gas"]
var sim := Race.new()
var failed := false

func trial(id: int, driver: int, car: int, level: int, style: String) -> int:
	sim.reset(Race.Drivers.ALL[driver],Race.Vehicles.ALL[car],[{},FIRST,FULL][level],id)
	sim.countdown = 0
	var p: Dictionary = sim.cars[0]
	var hits := 0
	var walls := 0
	var finish := 0
	var input := {}
	for i in 14400:
		if style=="tap":
			if i%16==0:
				# Slow digital corrections toward the center with no pad targeting.
				var aim: float = sim.road.bend(p.s+4)*9-.15*p.x-.56*p.slip
				input = {"gas":true, "brake":false, "mine":false, "rocket":i%80==0,
					"boost":i%192==0, "steer":clampf(roundf(aim+.34*sin(.05*i)),-1,1)}
		elif style not in ["delayed","club","learner"] or i%9==0:
			input = sim.pilot(p)
			if style in ["steer","gas"]:
				input.rocket = false
				input.mine = false
				input.boost = false
				if style=="gas": input.steer = 0.0
			if style=="delayed":
				input.steer = snappedf(input.steer,.5)
				input.rocket = input.rocket and i%36==0
				input.mine = false
				input.boost = input.boost and i%54==0
			if style in ["club","learner"]:
				var aim: float = input.steer
				if style=="learner": aim = sim.road.bend(p.s+9)*12-.17*p.x-.92*p.slip
				input.steer = clampf(snappedf(aim+.38*sin(i*.042),.5),-1,1)
				input.rocket = i%54==0
				input.mine = false
				input.boost = i%180==0
		sim.tick(input)
		# Only directional controls repeat between steering samples.
		for key in ["mine","boost","rocket","shield"]: input[key]=false
		for e in sim.events:
			if e.id!=0: continue
			if e.kind in ["wreck","blast"]: hits += 1
			if e.kind=="wall": walls += 1
		if p.finish>0:
			if not finish: finish = sim.earnings()
			if sim.cars.any(func(c): return c.id!=0 and c.finish>0): break
	var best := INF
	for other in sim.cars:
		if other.id!=0 and other.finish>0: best = minf(best,other.finish)
	if not finish or not is_finite(best):
		push_error("Timed out on course %d"%id)
		failed = true
		return 0
	print("RUN,%d,%d,%d,%d,%s,%d,%.2f,%.2f,%d,%d,%d,%d"%[id,driver,car,level,style,sim.rank_of(p),p.finish,best-p.finish,finish,hits,walls,sim.strikes])
	return sim.rank_of(p)

# Same steering and throttle on both runs. Only the brake input changes.
func solo_time(slide: bool) -> float:
	sim.reset(Race.Drivers.JETT,Race.Vehicles.RUCKUS,{},0,Race.League.TIME)
	sim.countdown = 0
	var p: Dictionary = sim.cars[0]
	var exits := 0
	var walls := 0
	var input := {"gas":true, "boost":false, "mine":false, "rocket":false}
	for i in 7200:
		var turn := sim.road.bend(p.s)
		input.steer = clampf(turn*13-.14*p.x-.85*p.slip,-1,1)
		input.brake = slide and absf(turn)>.016
		sim.tick(input)
		for e in sim.events:
			if e.kind=="exit": exits += 1
			if e.kind=="wall": walls += 1
		if p.finish>0: break
	print("%s, %.2f s, %d exits, %d rail contacts"%["Drift" if slide else "Grip",p.finish,exits,walls])
	if p.finish<=0 or (slide and exits==0) or (not slide and exits>0):
		push_error("Expected a complete time trial with exit boosts only on the drift run")
		failed = true
	return p.finish

func _initialize():
	var selection := OS.get_environment("TRIAL")
	if selection in ["drift","check"]:
		var grip := solo_time(false)
		var drift := solo_time(true)
		if drift>=grip:
			push_error("Clean drifts should save time on Copperhead Works")
			failed = true
		if selection=="drift" or failed:
			quit(1 if failed else 0)
			return
	var active_wins := 0
	var idle_wins := 0
	var worlds := range(5)
	if OS.has_environment("WORLD"): worlds = [int(OS.get_environment("WORLD"))]
	for world in worlds:
		var opener: int = world*5
		var unlock: int = 3+world*2
		match selection:
			"check":
				for n in [0,3,4]:
					active_wins += int(trial(opener+n,0,12,2,"pilot")==1)
					idle_wins += int(trial(opener+n,0,12,2,"gas")==1)
			"heavy":
				for car in [9,10,11,12]:
					for n in 5: trial(opener+n,1,car,2,"gas")
			"idle":
				for car in [0,1,2,unlock,unlock+1]:
					for driver in 4:
						for n in [0,4]: trial(opener+n,driver,car,2,"gas")
			"builds":
				for id in [opener,opener+3,opener+4]:
					for car in [0,1,2,unlock,12]:
						for level in [0,2]: trial(id,0,car,level,"pilot")
			"modes":
				for id in [opener,opener+3,opener+4]:
					for car in [unlock,12]:
						for mode in MODES: trial(id,0,car,1 if car==unlock else 2,mode)
			"casual":
				for driver in [0,3]:
					for n in [0,3,4]:
						for level in [0,1]:
							for mode in ["club","learner"]: trial(opener+n,driver,unlock,level,mode)
			"tap":
				for driver in 4:
					for car in [driver%3,unlock]:
						for n in [0,4]:
							for level in 3: trial(opener+n,driver,car,level,"tap")
			"sample":
				for driver in 4:
					for n in [0,2,4]:
						for level in [0,1]: trial(opener+n,driver,driver%3,level,"delayed")
			"drivers":
				for driver in 4:
					for level in 3:
						for mode in ["delayed","pilot"]:
							trial(opener+4,driver,unlock,level,mode)
			_:
				for n in 5:
					var id: int = opener+n
					var car: int = unlock if n else (0 if world==0 else unlock-1)
					for mode in MODES: trial(id,0,car,0,mode)
	if selection=="check":
		var count := worlds.size()*3
		print("Max Eclipse, %d races each, active wins %d, throttle wins %d"%[count,active_wins,idle_wins])
		if idle_wins>0 or active_wins<count*.7:
			push_error("A full build should reward clean driving and punish rail riding")
			failed = true
	quit(1 if failed else 0)
