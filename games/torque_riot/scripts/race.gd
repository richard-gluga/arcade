extends RefCounted
## The simulation runs at 60 Hz. Cars share the same traction, collisions,
## weapon rules and jump physics whether driven by a person or by a bot.
const Arsenal = preload("res://scripts/arsenal.gd")
const Road = preload("res://scripts/road.gd")
const Tour = preload("res://scripts/tour.gd")
const Drivers = preload("res://scripts/drivers.gd")
const Vehicles = preload("res://scripts/vehicles.gd")
const Shop = preload("res://scripts/shop.gd")
const League = preload("res://scripts/league.gd")
const PRIZES := [600,400,275,175,140,100]
const PLACES := ["1ST","2ND","3RD","4TH","5TH","6TH"]
const PILOTS := ["YOU","RATCHET","VOLT","OX","PIXEL","HOWL"]
const ATTACKS := ["PILE DRIVER","ICE WALL","SNARE","LAVA RING","PHASE SHIFT"]
var series := League.TOUR
var failed := false
var trace := []
var target_time := 0.0
var bounty := false
var eliminated := 0
var next_strike := 9.0
var strike_x := 0.0
var warning := 0.0
var handling := 1.0
var damaged := 0
var end_place := 0
var heat := 0
const HIT_BONUS := 25
const WRECK_BONUS := 125
const LEAD_BONUS := 50
const BOSS_BONUS := 150
const FULL_HITS := 6
const FULL_WRECKS := 2
const EXTRA_HIT := 5
const EXTRA_WRECK := 25
const PALETTE = [Color("ffca08"),Color("fb2758"),Color("05cfff"),Color("a3ed23"),Color("c56cff"),Color("ff8b38")]
const ROCKET_TIME := 3.4
const MINE_TIME := 5.0
# Target pace in km/h before matching the grid to the selected car.
const FIELD := [78,96,104,111,115]
const COURSE := [-6,-4,-3,-1,1]
const RIVAL_GAP := [0.0,0.0,.45,1.05,.9,1.42]
const STEP := 1.0/60.0
# Charge is the angle swept through a corner in radians.
const DRIFT_ONE := .21
const DRIFT_TWO := .62
const DRIFT_GRACE := .28
var road := Road.new()
var cars: Array = []
var shots: Array = []
var events: Array = []
var elapsed := 0.0
var countdown := 0.0
var classic_bounties := false
var strikes := 0
var wrecks := 0
var leads := 0
var parts := {}
var view_speed := 0.0
var drafting := false
var grid_speed := 0.0

var driver := Drivers.JETT
var vehicle := Vehicles.RUCKUS
var stats := Vehicles.combined(driver,vehicle)

# Swap the selected livery with the truck that would otherwise use it.
func paint_index(i: int) -> int:
	if i==0: return driver.paint
	return 0 if i==driver.paint else i

# Set at the grid. Rivals get half of each engine stage plus a small
# correction for very fast builds. Armor and weapons never raise pace.
func set_pace():
	var par: float = FIELD[road.world]
	var speed := lerpf(par,driver.speed+vehicle.speed,.73)
	speed += 2*int(parts.get("engine",0))
	speed += .19*maxf(0,stats.speed-112)
	grid_speed = (speed+COURSE[road.id%Tour.SIZE])/3.6

func rival_speed(c: Dictionary) -> float:
	var distance: float = cars[0].s-c.s
	# Catch the slipstream on straights, then race at normal pace in the pack.
	var correction := clampf(distance*.055,-1.7,2.6)
	if distance>16 and c.boost<=0: correction+=minf(2.4,(distance-16)*.09)
	if series in [League.PLUS,League.CUP]: correction+=.42
	elif c.lap==3: correction-=.32
	if road.world==0: correction-=.4
	if c.id==1 and road.boss: correction+=.16
	return grid_speed+correction-RIVAL_GAP[c.id]

func max_armor(index: int) -> int:
	if index==0: return stats.armor
	if road.boss and index==1: return 6 if road.world==0 else 4
	return 3

func reset(chosen := Drivers.JETT, chassis := Vehicles.RUCKUS, installed := {}, course_id := 0, event_id := League.TOUR, rematch := 0):
	heat = rematch%37
	series=event_id
	failed=false
	trace=[]
	target_time=0.0
	bounty=false
	eliminated=0
	next_strike=9.0
	warning=0.0
	damaged=0
	end_place=0
	var variant := variant_for(series)
	if road.id!=course_id or road.variant!=variant: road = Road.new(course_id,variant)
	handling=grip_for(chassis,installed)
	driver = chosen
	vehicle = chassis
	parts = installed.duplicate()
	stats = Vehicles.combined(driver,vehicle,parts)
	set_pace()
	shots.clear()
	events.clear()
	cars.clear()
	elapsed = 0
	classic_bounties = false
	strikes = 0
	wrecks = 0
	leads = 0
	view_speed = 0
	drafting = false
	countdown = 3
	for i in (1 if solo() else League.GRID):
		cars.append({"id": i, "s": [-12.0,-3.5,-3.5,-12.0,-20.0,-20.0][i], "x": [-3.4,3.4,-3.4,3.4,-3.4,3.4][i],
			"speed": 0.0, "yaw": 0.0, "slip": 0.0, "roll": 0.0, "air": 0.0, "vy": 0.0,
			"boost": 0.0, "charge": 1.0, "rocket": 0.0, "mine": 0.0, "wall": 0.0,
			"armor": max_armor(i), "hit": 0.0, "spin": 0.0, "slide": false, "finish": 0.0, "ice":0.0,"guard":0,"kick":0.0,"scrape":0.0,
			"shield":0.0,"lock":0.0,"out":0,"drift":0.0,"drift_side":0.0,"drift_grace":0.0,"exit_grip":0.0,
			"boost_queue":0.0,"wear":0.0,"over":0.0,
			"lap": 1, "split": 0.0, "last": 0.0})

static func variant_for(index: int) -> int:
	if index==League.PLUS: return 1
	if index==League.DERBY: return 2
	if index==League.SECRET: return 3
	return 0

static func grip_for(chassis: Dictionary,build: Dictionary) -> float:
	var grip: float = {"bastion":.86,"anvil":.81,"caldera":.86,"polar":.88,"razor":1.13,"rivet":1.11,"mantis":1.18,"skate":1.14,"vector":1.12,"hornet":1.06,"eclipse":1.13}.get(chassis.id,1.0)
	return grip+.045*build.get("tires",0)

func solo() -> bool:
	return series in [League.TIME,League.VERSUS]

func armed() -> bool:
	return not solo() and series!=League.CLEAN

func victory() -> bool:
	if failed or cars[0].finish<=0: return false
	var pos := rank_of(cars[0])
	match series:
		League.TIME, League.VERSUS: return target_time==0 or cars[0].finish<target_time
		League.BOUNTY: return bounty and pos<=3
		League.SURVIVE: return pos<=3
		League.DERBY: return wrecks>=5
	return pos==1

func name_of(index: int) -> String:
	if index==0: return driver.name
	return road.theme.boss.to_upper() if index==1 and road.boss else PILOTS[index]

func nitro_ready(c: Dictionary) -> bool:
	return c.charge>=1.0 and c.spin<=0 and c.boost<=0

func snapshot() -> Dictionary:
	return {"heat":heat,"series":series,"trace":trace.duplicate(),"goal":target_time,"marked":bounty,"cut":eliminated,
		"next":next_strike,"warning":warning,"aim":strike_x,"damaged":damaged,"driver":driver.id, "vehicle":vehicle.id, "course":road.id,"elapsed":elapsed, "countdown":countdown, "strikes":strikes,
		"parts":parts.duplicate(), "wrecks":wrecks, "leads":leads, "classic_bounties":classic_bounties,
		"cars":cars.duplicate(true), "shots":shots.duplicate(true)}

func restore(state: Dictionary) -> bool:
	if cars.is_empty(): reset()
	if not Shop.valid_amount(state.get("course",0),Tour.NAMES.size()-1): return false
	if not state.get("classic_bounties",true) is bool: return false
	var course := int(state.get("course",0))
	# Original 0.1 races used three armor points and a 90 km/h governor.
	var id = state.get("driver",Drivers.KITE.id)
	if not id is String: return false
	var chosen := Drivers.find_driver(id)
	if chosen.is_empty(): return false
	# All races before 0.3 used the trophy truck.
	var chassis := Vehicles.find_vehicle(str(state.get("vehicle",Vehicles.RUCKUS.id)))
	if chassis.is_empty(): return false
	if not Shop.valid_build(state.get("parts",{})): return false
	var restored_parts := Shop.clean(state.get("parts",{}))
	var restored_stats := Vehicles.combined(chosen,chassis,restored_parts)
	if not Shop.valid_amount(state.get("heat",0),36): return false
	if not Shop.valid_amount(state.get("series",0),League.SECRET): return false
	var restored_series := int(state.get("series",0))
	var solo_run := restored_series in [League.TIME,League.VERSUS]
	if not League.valid_trace(state.get("trace",[])): return false
	for field in ["next","aim","goal","warning"]:
		var value = state.get(field,0)
		if typeof(value) not in [TYPE_FLOAT,TYPE_INT] or not is_finite(value) or absf(value)>100000: return false
	if not Shop.valid_amount(state.get("cut",0),4) or not Shop.valid_amount(state.get("damaged",0),100000): return false
	if not state.get("marked",false) is bool: return false
	if not state.get("cars") is Array or state.cars.size() not in ([1] if solo_run else [4,League.GRID]) or not state.get("shots") is Array:
		return false
	for key in ["elapsed","countdown","strikes"]:
		if typeof(state.get(key)) not in [TYPE_FLOAT,TYPE_INT] or not is_finite(state[key]) or state[key]<0:
			return false
	if state.shots.size()>Arsenal.LIMIT: return false
	if not Shop.valid_amount(state.strikes,100000) or not Shop.valid_amount(state.get("wrecks",0),int(state.strikes)): return false
	if not Shop.valid_amount(state.get("leads",0),Road.LAP_COUNT-1): return false
	for i in state.cars.size():
		var car = state.cars[i]
		if not car is Dictionary: return false
		# Previous races stored slide time in seconds, with no turn direction.
		if not car.has("drift_side"): car.drift = 0.0
		for field in ["shield","lock","out","drift","drift_side","drift_grace","exit_grip","boost_queue","wear","over"]:
			if not car.has(field): car[field]=0
		if not Shop.valid_amount(car.out,League.GRID): return false
		car.out=int(car.out)
		if not car.has("ice"): car.ice = 0.0
		if not car.has("kick"): car.kick = 0.0
		if not car.has("scrape"): car.scrape = 0.0
		if not car.has("guard"): car.guard = 0
		if not Shop.valid_amount(car.guard,3): return false
		if not car.has_all(cars[0].keys()) or car.id != i:
			return false
		for k in cars[0]:
			if k == "slide":
				if not car[k] is bool: return false
			elif typeof(car[k]) not in [TYPE_INT,TYPE_FLOAT] or not is_finite(car[k]):
				return false
		if car.drift<0 or car.drift>DRIFT_TWO or absf(car.drift_side)>1 or car.drift_grace<0 or car.drift_grace>DRIFT_GRACE or car.exit_grip<0 or car.exit_grip>1: return false
		var limit: int = restored_stats.armor if i==0 else 3
		if i==1 and Tour.boss(course): limit = 6 if Tour.planet(course)==0 else 4
		if car.lap<1 or car.lap>Road.LAP_COUNT or car.armor<1 or car.armor>limit: return false
		if absf(car.x)>Road.LIMIT+.001 or (i==0 and car.finish>0): return false
		for k in ["lap","armor","id"]:
			car[k] = int(car[k])
	for shot in state.shots:
		if not shot is Dictionary or not shot.has_all(["owner","s","x","ttl","mine"]): return false
		if not shot.mine is bool: return false
		for key in ["owner","s","x","ttl"]:
			if typeof(shot[key]) not in [TYPE_FLOAT,TYPE_INT] or not is_finite(shot[key]): return false
		if not Shop.valid_amount(shot.owner,state.cars.size()-1): return false
		for field in ["jam","frost"]:
			if not shot.get(field,false) is bool: return false
		if shot.has("kind"):
			if shot.mine or shot.owner!=0 or shot.kind!=chassis.id or not shot.kind in Arsenal.COLORS: return false
			if typeof(shot.get("spread")) not in [TYPE_FLOAT,TYPE_INT] or not is_finite(shot.spread) or absf(shot.spread)>2: return false
		shot.owner = int(shot.owner)
	series=restored_series
	heat=int(state.get("heat",0))
	var variant := variant_for(series)
	if road.id!=course or road.variant!=variant: road = Road.new(course,variant)
	handling=grip_for(chassis,restored_parts)
	failed=false
	end_place=0
	trace=state.get("trace",[]).duplicate()
	target_time=state.get("goal",0)
	bounty=state.get("marked",false)
	eliminated=int(state.get("cut",0))
	next_strike=state.get("next",state.elapsed+8)
	warning=state.get("warning",0)
	strike_x=state.get("aim",0)
	damaged=int(state.get("damaged",0))
	driver = chosen
	vehicle = chassis
	parts = restored_parts
	stats = restored_stats
	set_pace()
	elapsed = state.get("elapsed",0.0)
	countdown = state.get("countdown",0.0)
	# Honor the old rates for a race suspended before 0.7.
	classic_bounties = state.get("classic_bounties",true)
	strikes = int(state.get("strikes",0))
	wrecks = int(state.get("wrecks",0))
	leads = int(state.get("leads",0))
	cars = state.cars
	drafting = false
	view_speed = cars[0].speed
	shots = state.shots
	return true

func finish_prize() -> int:
	if cars[0].finish<=0: return 0
	if series==League.VERSUS: return 0
	if failed: return 100
	if series==League.TIME: return 400 if victory() else 225
	if series==League.DERBY: return 650 if victory() else 100
	var index := rank_of(cars[0])-1
	var boss_bonus := BOSS_BONUS if road.boss and index==0 else 0
	return PRIZES[index]+road.world*[50,40,35,25,20,15][index]+boss_bonus

# Keep scoring after the opening brawl, with less incentive to hang back.
func hit_prize() -> int:
	if classic_bounties: return strikes*HIT_BONUS
	return mini(strikes,FULL_HITS)*HIT_BONUS+maxi(0,strikes-FULL_HITS)*EXTRA_HIT

func wreck_prize() -> int:
	if classic_bounties: return wrecks*WRECK_BONUS
	return mini(wrecks,FULL_WRECKS)*WRECK_BONUS+maxi(0,wrecks-FULL_WRECKS)*EXTRA_WRECK

func earnings() -> int:
	if solo(): return finish_prize()
	return finish_prize()+hit_prize()+wreck_prize()+leads*LEAD_BONUS

func rank_of(c: Dictionary) -> int:
	if c.id==0 and end_place: return end_place
	if c.out: return c.out
	var rank := 1
	for other in cars:
		if other == c or other.out: continue
		if other.finish > 0 and (c.finish == 0 or other.finish < c.finish or (other.finish==c.finish and other.id<c.id)):
			rank += 1
		elif c.finish == 0 and other.finish == 0 and (other.s>c.s or (other.s==c.s and other.id<c.id)):
			rank += 1
	return rank

func event(kind: String, c: Dictionary):
	events.append({"kind":kind,"s":c.s,"x":c.x,"id":c.get("id",c.get("owner",-1))})

func tick(inputs: Dictionary, demo := false):
	events.clear()
	if countdown > 0:
		var old := ceili(countdown)
		countdown = maxf(0,countdown-STEP)
		if ceili(countdown)<old:
			event("go" if countdown == 0 else "beep",cars[0])
		return
	elapsed += STEP
	for c in cars:
		if c.finish > 0 or c.out: continue
		var controls := inputs if c.id == 0 and not demo else pilot(c)
		drive(c,controls)
	for i in cars.size():
		for j in range(i+1,cars.size()):
			bump(cars[i],cars[j])
	for j in range(shots.size()-1,-1,-1):
		var shot: Dictionary = shots[j]
		shot.ttl -= STEP
		if shot.ttl <= 0 or impact(shot):
			shots.remove_at(j)

	if solo() and trace.size()<6000 and roundi(elapsed*60)%6==1:
		trace.append([snappedf(cars[0].s,.05),snappedf(cars[0].x,.05),snappedf(cars[0].air,.05)])
	if road.boss and armed() and not cars[1].out and not cars[1].finish: challenge()
	else: warning=0.0
	if series==League.OUT: knockout()
	if series==League.DERBY and elapsed>=90 and not cars[0].finish: finish_event(false)
	view_speed = lerpf(view_speed,cars[0].speed,.074)

func pilot(c: Dictionary) -> Dictionary:
	var turn := road.bend(c.s+5)
	var lane: float = [-1.4,2.4,-2.8,0.6,4.3,-4.3][c.id] + 1.1*sin(c.s*0.08+c.id*(2+heat*1.73))
	var can_fire := false
	var tail := false
	var reach := 6.4 if c.id in [1,2,4] and road.world>0 else 4.0
	for pad in road.pads:
		var ahead := road.gap(c.s,pad.x)
		if ahead>-2 and ahead<17 and (c.id==0 or absf(lane-pad.y)<reach):
			lane = pad.y
	for other in cars:
		if other == c or other.finish or other.out: continue
		var gap := road.gap(c.s,other.s)
		if gap > 4 and gap < 35 and absf(c.x-other.x)<5:
			can_fire = true
			if gap < 10 and absf(other.x-lane)<2.9:
				lane = other.x + (-3.3 if other.x>0 else 3.3)
		if gap < -6 and gap > -19 and absf(c.x-other.x)<3:
			tail = true
	for shot in shots:
		if shot.mine and shot.owner!=c.id and road.gap(c.s,shot.s)>0 and road.gap(c.s,shot.s)<13:
			if absf(shot.x-lane)<2.0: lane = shot.x+(-3.0 if shot.x>0 else 3.0)
	for obstacle in road.hazards:
		var distance := road.gap(c.s,obstacle.x)
		if distance>0 and distance<23 and absf(obstacle.y-lane)<3.6:
			lane = obstacle.y+(-4.7 if obstacle.y>0 or (obstacle.y==0 and c.x<0) else 4.7)
	if c.id in [3,5] and absf(road.gap(c.s,cars[0].s))<10:
		lane = lerpf(lane,cars[0].x,.44)
	for i in road.gates.size():
		var gap := road.gap(c.s,road.gates[i])
		if gap>0 and gap<21:
			var x := road.gate_x(i,elapsed+gap/maxf(c.speed,12))
			lane=-3.6 if x>0 else 3.6
	var steer := clampf((lane-c.x)*0.26 - c.slip*1.34+turn*16,-1,1)
	var brake_turn: bool = absf(road.bend(c.s+7))>.032 and c.speed>25 and absf(steer)>.25 and c.boost<=0
	# Stagger rival attacks. Early drivers favor one direction per lap.
	# Cinder opens up on the final lap and Zenith attacks every bend.
	# On the first two laps a trailing rival can risk a slide on gentler bends.
	if c.id>0 and c.lap<3 and cars[0].s-c.s>19:
		brake_turn = absf(turn)>.025 and c.speed>19 and absf(steer)>.18 and c.boost<=0
	elif c.id>0 and brake_turn and series not in [League.PLUS,League.CUP]:
		var preferred: bool = (turn>0)==((c.id+heat+c.lap)%2==1)
		if road.id<2: brake_turn = preferred and c.lap==3
		elif road.world<3: brake_turn = preferred
		elif road.world==3: brake_turn = preferred or c.lap==3
	return {"gas": true, "steer":steer, "brake":brake_turn,
		"shield": c.id==0 and c.lock<=0 and shots.any(func(m): return m.owner!=0 and absf(road.gap(m.s,c.s))<6 and absf(m.x-c.x)<2),
		"rocket": can_fire and elapsed>1.3+c.id*.92+fmod(heat*c.id*.51,1.8)+(1.8 if c.id!=0 and road.world==0 else 0),
		"mine": tail and elapsed>5+c.id*2,
		"boost": c.charge>=1 and absf(turn)<0.01 and elapsed>3.0+c.id*1.25}

static func drift_level(c: Dictionary) -> int:
	return 2 if c.drift>=DRIFT_TWO else (1 if c.drift>=DRIFT_ONE else 0)

static func end_slide(c: Dictionary):
	c.slide = false
	c.drift = 0.0
	c.drift_side = 0.0
	c.drift_grace = 0.0

func powerslide(c: Dictionary, turn: float, steer: float, gas: bool, brake: bool):
	c.exit_grip = maxf(0,c.exit_grip-STEP) if c.boost>0 else 0.0
	if not gas or c.speed<=10 or c.wall>0 or c.air>0:
		end_slide(c)
		return
	if not brake:
		var level := drift_level(c)
		if level:
			c.exit_grip = .85 if level==2 else .44
			c.boost = maxf(c.boost,c.exit_grip)
			event("exit",c)
		end_slide(c)
		return
	# Catch the bend once. The player can unwind the stick or countersteer
	# without dropping the slide or gaining charge by weaving on a straight.
	var turning := absf(steer)>.15
	var curved := absf(turn)>.012
	if c.drift_side==0 and curved and turning and steer*turn>0:
		c.drift_side = signf(turn)
	if curved and c.drift_side*turn>0:
		c.drift_grace = DRIFT_GRACE
		var level := drift_level(c)
		c.drift = minf(DRIFT_TWO,c.drift+minf(1.45,absf(turn)*c.speed)*STEP)
		if drift_level(c)>level: event("charged" if level==0 else "charged_max",c)
	else:
		c.drift_grace = maxf(0,c.drift_grace-STEP)
		if c.drift_grace<=0: end_slide(c)
	c.slide = turning or c.drift_grace>0

func drive(c: Dictionary, ctrl: Dictionary):
	var boss: bool = road.boss and c.id==1
	var special: bool = cars[0].lap==2
	for key in ["wall","boost","rocket","mine","hit","spin","ice","kick","scrape","shield","lock","boost_queue","wear"]:
		var fast: bool = special and road.world==3 and key in ["rocket","mine"]
		c[key] = maxf(0,c[key]-STEP*(2 if fast else 1))
	var active: bool = c.spin <= 0
	var steer: float = ctrl.steer if active else 0.0
	var turn := road.bend(c.s)
	var brake: bool = ctrl.brake and active
	var gas: bool = ctrl.gas and active
	if active and armed() and ctrl.get("shield",false) and c.lock<=0:
		c.shield=1.0
		c.lock=10.0
		event("shield",c)
	if active and ctrl.boost and c.charge>=.90 and c.boost<=.36: c.boost_queue=.95
	if active and c.boost_queue>0 and nitro_ready(c):
		c.boost_queue=0.0
		c.boost = 1.28 if c.id else stats.nitro
		if boss and road.world==4: c.boost = 2.3
		if c.id==0 and driver.id==Drivers.JETT.id:
			event("skill",c)
		c.charge = 0.0
		event("boost",c)
	if armed() and active and ctrl.rocket and c.rocket<=0:
		c.rocket = ROCKET_TIME + (3.1 if c.id else 0.0)
		if c.id==0 and parts.get("rockets",0)==2:
			c.rocket*=.76
			event("salvo",c)
		Arsenal.fire(self,c)
		event("launch",c)
	if armed() and active and ctrl.mine and c.mine<=0 and c.air<=0 and shots.size()<Arsenal.LIMIT:
		c.mine = MINE_TIME + (3.1 if c.id else 0.0)
		if boss and road.world==2: c.mine = 3.6
		shots.append({"owner":c.id,"s":c.s-2.7,"x":c.x,"ttl":9.0,"mine":true})
		event("drop",c)
	var was_sliding: bool = c.slide
	powerslide(c,turn,steer,gas,brake)
	var limit: float = rival_speed(c) if c.id else stats.speed / 3.6
	var target := limit if gas else 0.0
	if c.boost > 0 and active:
		target = maxf(40,limit+10) if special and road.world==4 else maxf(36,limit+6)
	# Grip falls away above the cornering speed. A tight entry builds
	# understeer, but a managed slide stores drive for the exit.
	var traction: float = handling if c.id==0 else [1.,1.04,1.12,.9,1.07,.97][c.id]
	var curve_speed := sqrt(23.0*traction/maxf(absf(turn),.006))
	var excess := clampf((c.speed-curve_speed)/8,0,1) if c.air<=0 else 0.0
	c.over=move_toward(c.over,excess if not c.slide and not c.exit_grip else 0.0,STEP*5)
	if c.slide:
		c.over = 0.0
		target = minf(target,curve_speed*1.2) if c.drift_side else minf(target,22.0)
	elif brake:
		target = 0.0
	var motor: float = stats.accel if c.id==0 else 12.2+road.world*1.25
	# Short first gear gets the whole pack moving off the grid.
	if elapsed>0 and elapsed<1.2: motor += 8.0*(1.0-elapsed/1.2)
	if c.wear>0: motor*=.77
	var accel := motor if gas else 6.0
	if c.boost>0:
		accel = 37.0+3*int(parts.get("tires",0)) if c.id==0 else 37.0
	elif c.wall>0:
		# Brief loss of traction on the rebound. Boost can pull you clear.
		accel = 0.0
	if target < c.speed:
		accel = 4.0 if c.drift_side else (31.0 if brake and not c.slide else 9.5)
	c.speed = move_toward(c.speed,target,accel*STEP)
	if gas and c.speed>curve_speed and c.over>.12 and not c.slide:
		c.speed=maxf(curve_speed,c.speed-c.over*STEP*17)
	var grip := 1.0 - exp(-STEP*traction*(5.8 if c.slide else 8.0))
	if road.world==1 and special and not boss and not (c.id==0 and vehicle.id=="skate"): grip *= .74
	if c.ice>0: grip *= .28
	var outside: float = turn*c.speed*(.34+.18*c.over)
	if c.drift_side:
		# Nose points into the turn while the rear sweeps out. Opposite lock
		# opens the line and takes angle out of the body before grip returns.
		var angle: float = steer*.38*sqrt(traction)-outside*.36
		var tail: float = c.drift_side*(.42+.14*steer*c.drift_side)
		c.slip = lerpf(c.slip,angle,grip*.78)
		c.yaw = lerpf(c.yaw,c.slip+tail,grip*1.8)
	else:
		var angle: float = steer*(.60-.22*c.over)*sqrt(traction)-outside
		if c.exit_grip>0: angle = steer*.51*sqrt(traction)-outside*.55
		c.yaw = lerpf(c.yaw,angle,grip)
		c.slip = lerpf(c.slip,angle if c.exit_grip>0 else c.yaw,grip*(.6 if c.slide else 1.3))
	c.roll = lerpf(c.roll,steer*0.12*minf(c.speed/18,1),grip)
	c.x += sin(c.slip)*c.speed*STEP
	if special and road.world==0 and c.air<=0:
		c.x += sin(elapsed*2.25)*minf(c.speed*.105,2.9)*STEP
	var edge := road.LIMIT*road.width(c.s)
	if absf(c.x)>edge:
		var side := signf(c.x)
		if c.wall <= 0 and c.speed>4:
			event("wall",c)
			# Leave room for a single mistake. Riding the rail costs more.
			impact_loss(c,.42 if c.scrape>0 else .32)
			c.scrape = 2.5
			end_slide(c)
			c.exit_grip = 0.0
			c.boost = 0.0
			if c.id==0 and vehicle.id=="rivet" and c.kick<=0:
				c.kick = 4.0
				c.boost = .63
				event("vehicle_skill",c)
			c.wall = 0.45
		c.x = side*(edge-0.03)
		c.yaw = -side*0.19
		c.slip = -side*0.32
	var before: float = c.s
	c.s += cos(c.slip)*c.speed*STEP / clampf(1.0-turn*c.x,0.69,1.4)
	if c.boost<=0 and c.speed>3:
		var rate := 0.48 if c.slide else 0.11
		if c.id==0 and driver.id==Drivers.KITE.id and c.slide:
			rate *= 2.0
			if not was_sliding and c.charge<1.0: event("skill",c)
		if special and road.world==2: rate *= 3.0
		if c.id==0 and vehicle.id=="vector":
			var behind := false
			for rival in cars:
				var gap := road.gap(c.s,rival.s)
				if not rival.finish and gap>3 and gap<20 and absf(rival.x-c.x)<3:
					behind = true
					break
			if behind and c.charge<1.0:
				rate *= 3.0
				if not drafting: event("vehicle_skill",c)
			drafting = behind
		c.charge = minf(1.0,c.charge+STEP*rate)
	for pad in road.pads:
		if crossed(before,c.s,pad.x) and absf(c.x-pad.y)<2.35 and c.air<=0:
			var duration := .82
			if c.id==0 and vehicle.id==Vehicles.RAZOR.id:
				duration *= 1.6
				if duration>c.boost: event("vehicle_skill",c)
			if c.id==0 and vehicle.id=="mantis" and c.armor<stats.armor:
				c.armor += 1
				event("vehicle_skill",c)
			c.boost = maxf(c.boost,duration)
			event("boost",c)
	for obstacle in road.hazards:
		if c.air<.25 and absf(c.x-obstacle.y)<2.55 and crossed(before,c.s,obstacle.x):
			apply_hazard(c)
	for i in road.gates.size():
		if c.air<.5 and crossed(before,c.s,road.gates[i]) and absf(c.x-road.gate_x(i,elapsed))<2.5:
			if c.shield<=0: apply_hazard(c)
	if road.split and crossed(before,c.s,road.split):
		var lane: float = c.x*(1 if road.id%2 else -1)
		if lane>3.35:
			c.boost=maxf(c.boost,1.45)
			event("cut",c)
		elif lane>1.4 and c.air<.5:
			impact_loss(c,.24)
			event("wall",c)
	if crossed(before,c.s,road.jump) and series!=League.DERBY:
		end_slide(c)
		c.vy = 7.6 + c.speed*0.12
		c.air = 1.15
		event("jump",c)
	if c.air>0:
		c.vy -= (17 if special and road.world==4 else 27)*STEP
		c.air = maxf(0,c.air+c.vy*STEP)
		if c.air<=0:
			c.vy = 0.0
			event("land",c)
			if c.id==0 and vehicle.id==Vehicles.RUCKUS.id:
				c.boost = maxf(c.boost,1.25)
				event("vehicle_skill",c)
				event("boost",c)
	if series==League.DERBY: return
	if c.s >= c.lap*road.length:
		c.last = elapsed-c.split
		c.split = elapsed
		if c.lap >= road.LAP_COUNT:
			# Interpolate the crossing within this tick for a real photo finish.
			var fraction := clampf((c.s-c.lap*road.length)/maxf(.001,c.s-before),0,1)
			c.finish = maxf(.00001,elapsed-STEP*fraction)
			event("finish",c)
		else:
			if c.id==0 and not solo() and rank_of(c)==1: leads += 1
			c.lap += 1
			event("lap",c)

func crossed(a: float,b: float,mark: float) -> bool:
	return floori((a-mark)/road.length)<floori((b-mark)/road.length)

func apply_hazard(c: Dictionary):
	if c.id==0 and (vehicle.id=="hornet" or (road.world==1 and vehicle.id=="skate")):
		event("vehicle_skill",c)
		return
	if road.boss and c.id==1 and road.world in [1,3]: return
	match road.world:
		0:
			impact_loss(c,.34)
			c.boost = 0.0
		1:
			c.ice = 1.25
			c.slip += .2 if c.x<0 else -.2
		2:
			c.charge = 0.0
			c.boost = 0.0
		3:
			if c.hit>0: return
			take_hit(c)
		4:
			c.rocket = maxf(c.rocket,3)
			c.mine = maxf(c.mine,3)
	event("hazard",c)

func take_hit(c: Dictionary, damage := 1):
	c.armor -= damage
	c.boost = 0.0
	impact_loss(c,.38-.04*int(parts.get("armor",0)) if c.id==0 else .46)
	c.hit = 2.05 if c.id==0 else 1.55
	if c.armor<=0:
		c.armor = max_armor(c.id)
		if c.id==0: c.hit = 2.85
		c.spin = .78
		c.speed *= .42
	if c.spin>0:
		c.wear=2.35
		if c.id==0:
			damaged+=1
			if series==League.SURVIVE: finish_event(true)
	if c.id==0 and vehicle.id=="forge":
		c.charge = 1.0
		event("vehicle_skill",c)
	if c.id==0 and vehicle.id=="caldera" and c.spin>0:
		c.spin = 0.0
		c.boost = 1.4
		event("vehicle_skill",c)
	event("wreck" if c.spin>0 else "blast",c)

func bump(a: Dictionary,b: Dictionary):
	if a.out or b.out or a.finish or b.finish or absf(a.air-b.air)>1.2: return
	var dz := road.gap(a.s,b.s)
	var dx: float = b.x-a.x
	var overlap := Vector2(dx/3.0,dz/4.85)
	if overlap.length_squared()>=1: return
	if a.id==0 and vehicle.id=="anvil" and a.boost>0 and b.hit<=0:
		score_hit(b,1)
		event("vehicle_skill",a)
	if a.id==0 and b.id==1 and road.boss and road.world==0 and b.boost>0 and a.shield<=0 and a.hit<=0:
		a.slip=-.7 if dx>0 else .7
		take_hit(a)
	if absf(overlap.y)>0.78:
		var rear: Dictionary = a if dz>0 else b
		var front: Dictionary = b if dz>0 else a
		var force := maxf(0.0,rear.speed-front.speed)*0.55
		rear.speed -= force
		front.speed += force
		front.s += minf(0.22,4.85-absf(dz))
	var shove := (1.0-overlap.length())*1.6+0.015
	if dx < 0: shove *= -1
	a.x = clampf(a.x-shove,-Road.LIMIT,Road.LIMIT)
	b.x = clampf(b.x+shove,-Road.LIMIT,Road.LIMIT)
	if absf(shove)>0.16:
		event("bump",a)

func impact_loss(c: Dictionary, fraction: float):
	end_slide(c)
	c.exit_grip = 0.0
	if c.id==0 and driver.id==Drivers.BRICK.id:
		fraction *= 0.5
		event("skill",c)
	c.speed *= 1.0-fraction

func score_hit(c: Dictionary, damage: int):
	take_hit(c,damage)
	strikes += 1
	if c.spin>0:
		wrecks += 1
		if c.id==1: bounty=true
	if driver.id==Drivers.FUSE.id and cars[0].rocket>0:
		cars[0].rocket = 0.0
		event("skill",cars[0])

func impact(shot: Dictionary) -> bool:
	if not shot.mine: Arsenal.travel(self,shot)
	for c in cars:
		if c.id == shot.owner or c.out or c.finish or c.air>1.25: continue
		if absf(road.gap(shot.s,c.s))<2.35 and absf(shot.x-c.x)<1.89:
			if c.id==0 and shot.mine and vehicle.id==Vehicles.BASTION.id:
				event("vehicle_skill",c)
				event("clear_mine",c)
				return true
			if c.shield>0:
				c.charge=minf(1,c.charge+.32)
				event("block",c)
				return true
			if c.hit>0: continue
			if c.id==0:
				if vehicle.id=="polar" and c.guard!=c.lap:
					c.guard = c.lap
					event("vehicle_skill",c)
					return true
				if vehicle.id=="eclipse" and c.boost>0:
					event("vehicle_skill",c)
					return true
			if shot.owner==0:
				if shot.mine: score_hit(c,1)
				else:
					Arsenal.strike(self,c,shot.get("kind",""))
					if shot.get("kind")=="polar": continue
			else:
				take_hit(c)
				if shot.get("frost",false): c.ice=1.0
				if shot.get("jam",false): c.mine=maxf(c.mine,2.1)
			return true
	return false

func finish_event(lost: bool):
	if cars[0].finish: return
	failed=lost
	end_place=rank_of(cars[0])
	cars[0].finish=elapsed
	event("finish",cars[0])

func knockout():
	# Cut the trailing pair as soon as the survivors cross each lap line.
	if eliminated>=4 or cars[0].finish: return
	var line := road.length*(1+eliminated/2)
	var survivors := 4-eliminated
	var through := 0
	for car in cars:
		if not car.out and car.s>=line: through+=1
	if through<survivors: return
	var cut := []
	for car in cars:
		if not car.out and rank_of(car)>survivors: cut.append([car,rank_of(car)])
	for pair in cut:
		pair[0].out=pair[1]
		event("out",pair[0])
		if pair[0].id==0: finish_event(true)
	eliminated+=2

func challenge():
	var chief: Dictionary=cars[1]
	var p: Dictionary=cars[0]
	if elapsed<next_strike or p.finish: return
	if warning<=0:
		strike_x=p.x
		warning=1.45 if road.world==0 else 1.18
		event("alarm",chief)
		return
	warning=maxf(0,warning-STEP)
	if warning>0: return
	next_strike=elapsed+maxf(6,12-1.35*p.lap)
	var caught: bool = absf(p.x-strike_x)<2.75 and p.air<.6 and p.shield<=0 and p.hit<=0
	match road.world:
		0:
			chief.boost=1.7
			if caught:
				p.slip=.72 if p.x>=0 else -.72
				impact_loss(p,.22)
		1:
			if caught:
				p.ice=1.85
				p.slip=.49 if p.x<0 else -.49
		2:
			for dx in [-1.7,0.0,1.7]:
				if shots.size()<Arsenal.LIMIT:
					shots.append({"owner":1,"mine":true,"s":p.s+18,"x":clampf(strike_x+dx,-6,6),"ttl":4.0})
		3:
			if caught: take_hit(p)
		4:
			chief.boost=1.35+.25*p.lap
			if caught:
				p.boost=0
				p.charge*=.25
				p.rocket=maxf(p.rocket,2.6)
	events.append({"kind":"pulse","s":p.s,"x":strike_x,"id":1})
