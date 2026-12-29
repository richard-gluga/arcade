extends RefCounted

# Dispatch borrows the five contact slots and restores their previous occupants on return.
const ARENA = Vector3(39700,-5300,-18300)
const JOBS = ["Break the line","Rival bounty","Cinder sprint","Needle flight","Blitz","Last stand","Cold freight","Dreadnought"]
const SIGNALS = ["Black box SOS","Pirate toll","Navy cache","Civilian escort","Rift shortcut","Silent shadow"]
const RIVALS = ["VEX","MOTHER NINE","UNDERTAKER","ASHFALL"]
const MODS = ["Standard","Arc lightning","Tractor beam","Piercing shot","Proximity mines","Overclock"] + preload("res://scripts/veil.gd").BLUEPRINTS
const MOD_INFO = [
	"Cycle weapon tech from aces, Navy caches and Veil hunts.",
	"Chain 56% of each hit to a second target within 254 m.",
	"Pull fighters closer and delay their next volley with each hit.",
	"Deal 25% more damage to aces and ship systems, 8% more to other targets.",
	"Fire to drop an armed mine behind you every 1.35 s. Mines last 8 s.",
	"Increase gun damage by 48% and heat per shot by 32%.",
	"Deal 65% more gun damage within 250 m of your target.",
	"Convert 12% of gun damage into shields.",
	"Repair hull by 4% of the damage your guns deal.",
	"Deal 65% more gun damage beyond 450 m.",
	"Cut power cooldown by 1 second per 50 gun damage.",
	"Deal 70% more gun damage when firing on boost."]
const MEDALS = ["—","Bronze","Silver","Gold","Ace"]
const DETAILS = [
	["Sweep the scouts. Silence their relay.","Hunt the runner before it escapes.","Bank your bounty or risk it on an ace."],
	["Hunt an ace and take their weapon tech.","Damaged rivals can escape and refit.","Faster takedowns earn better medals."],
	["Race your best ghost through 10 hoops.","Boost on the straights. Miss a gate","and circle back to cross it forward."],
	["Thread eight small hoops in order.","Fly through their centres for accuracy.","Scraping rocks costs points."],
	["Destroy as many ships as you can","in 60 seconds. Every wave supplies","missiles and a shield charge."],
	["Hold out against endless waves.","Extract between waves for full pay.","A tow still records your best wave."],
	["Rush coolant through six checkpoints.","Time and impacts spoil your cargo.","Finish with as much left as possible."],
	["Cut a path through the fighter screen.","Fly under the armour. Protect the wing.","Break the reactor and outrun the blast."]]
const BIOS = ["Tail hunter   /   Drifting pursuit","Drone commander   /   Lock jammer","Sniper   /   Engine disruptor","Armoured leader   /   Wing guards"]
const OFFERS = [
	["Pull a survivor out of a debris field.","Reach the pod before life support fails."],
	["Raiders want one crate. Fight to keep it","or surrender freight for safe passage."],
	["Board a derelict before its power fails.","Salvage a prototype weapon circuit."],
	["Cover a transport on its run to safety.","Shoot down the attackers in 28 seconds."],
	["Take three gates through a rock fissure.","Skip up to 18 km of the plotted route."],
	["An unmarked ship matches your speed.","Identify its pilot and claim the bounty."]]
const GOALS = [[300,170,100,65],[100,50,25,13],[76,49,34,24],[45,65,82,94],[2,5,9,14],[1,3,6,10],[15,40,62,78],[390,230,140,85]]
const UNITS = ["s","s","s","%"," kills"," waves","%","s"]
const REWARDS = [1200,720,240,310,350,0,330,2600]
const KILL_PAY = 58
const WAVE_PAY = 155
const COOLANT_PAY = 6
const MEDAL_PAY = 40
const COURSE = [Vector3(0,0,-180),Vector3(54,16,-432),Vector3(-63,39,-739),Vector3(-115,-46,-1000),
	Vector3(40,-31,-1313),Vector3(143,58,-1597),Vector3(9,102,-1905),Vector3(-128,20,-2200),Vector3(-55,-66,-2550),Vector3(73,4,-2860)]
# Flat save data keeps live missions, debriefs and ghost samples deterministic.
var record := {"medals":[0,0,0,0,0,0,0,0],"best":[0.,0.,0.,0.,0.,0.,0.,0.],"ghost":[],
	"wins":[0,0,0,0],"escapes":[0,0,0,0],"meet":[0,0,0,0],"rival":0,"drop":[false,false,false,false],
	"deck":0,"offer":-1,"offered":false,"trail":false,"report":[],"fleet":0,"pursuer":-1}
var m := {}
var base := {}
var rocks := []

func active() -> bool: return not m.is_empty()
func job() -> int: return m.id if active() else -1
func stage() -> String: return m.phase if active() else ""
func title(id: int) -> String: return JOBS[id] if id<8 else SIGNALS[id-8]
func stars() -> int: return record.medals.reduce(func(a,b):return a+b,0)
func unlocked(f) -> bool: return f.pilot.rep>=9 and record.wins.max()>0
func can_begin(f) -> bool:
	var ready: bool = f.lesson.phase==f.lesson.REFIT if f.docked else not f.lesson.phase
	return ready and not active() and not f.galaxy.busy() and f.work<0 and f.pilot.convoy!="active"

func pay_terms(id: int) -> String:
	match id:
		0: return "Bank the bounty or risk it for double"
		4: return "%d CR per kill"%KILL_PAY
		5: return "%d CR per wave on extraction"%WAVE_PAY
		6: return "Up to %d CR for intact cargo"%(100*COOLANT_PAY)
	return "%d CR on completion"%REWARDS[id]
func time_job(id: int) -> bool: return id in [0,1,2,7]
func medal(id: int,score: float) -> int:
	var tier := 0
	for threshold in GOALS[id]:
		if (score<=threshold if time_job(id) else score>=threshold): tier+=1
	return tier

func grade(id: int,value: float) -> String:
	return ("%.1f"%value if time_job(id) else "%d"%value)+UNITS[id]

func checkpoint() -> Vector3:
	return ARENA+COURSE[mini(m.gate,9)]

func reset_targets(f):
	for i in 5:
		f.enemies[i] = f.raider(i)
		f.enemies[i].hp = 0.
	f.target = -1
	f.lock = 0.
	f.manual_target = 0.
	f.shots.clear()

func spawn(f,i: int,at: Vector3,role: String,hp: float,tag: String):
	var e: Dictionary = f.raider(i)
	# Timed objectives and civilian support keep their authored windows.
	# Give veterans and later survival waves some staying power without
	# increasing the health of couriers, relays, or the escorted wing.
	var armour: float=f.pilot.opposition()
	if role=="ace": hp*=1.+armour
	elif role in ["guard","drone"] and stage()!="escort": hp*=1.+armour*.6
	elif role in ["turret","core"]: hp*=1.+armour*.5
	e.p = at
	e.v = Vector3.BACK*32.
	e.hp = hp
	e.maximum = hp
	e.reload = 1.15+i*.51
	e.role = role
	e.tag = tag
	e.seeker = 3.6+i*.76
	f.enemies[i] = e

func phase(f,key: String,order: String,seconds:=0.):
	m.phase = key
	m.order = order
	m.left = seconds
	m.elapsed = 0.
	m.pause = 0.
	f.air_time = 0.
	f.remaining = 0.
	f.cue.emit("ui")
	f.dirty = true

func save_departure(f,id: int):
	f.galaxy.d.seeking=false
	base = {"pos":f.pos,"vel":f.vel,"basis":f.basis,"waypoint":f.waypoint,"auto":f.auto,
		"enemies":f.enemies,"target":f.target}
	f.enemies = [null,null,null,null,null]
	reset_targets(f)
	f.effects.clear()
	f.auto = false
	f.cruise = false
	f.focus = false
	f.drill = -1
	f.pressure = 0.
	f.spool = 0.
	f.bank = 0.
	f.steering = Vector2.ZERO
	f.vel = Vector3.FORWARD*62.
	f.basis = Basis.IDENTITY
	f.pos = ARENA
	f.drive.reset(false)
	record.report = []
	record.offer = -1
	m = {"id":id,"phase":"","order":"","left":0.,"elapsed":0.,"clock":0.,"kills":0,"waves":0,
		"pause":0.,"bank":0,"risk":false,"ace":-1,"gate":0,"gates":0,"radius":31.,"accuracy":0.,
		"cargo":100.,"track":[],"friend":Vector3.ZERO,"support":100.,"damage":0,"escape":false,
		"jam":0.,"jam_in":4.,"last_flash":0.,"wake":0.,"signal":false,"bonus":0,"learned":""}
	layout()

func layout():
	rocks.clear()
	if not active() or job()==7: return
	var rng := RandomNumberGenerator.new()
	rng.seed = 930+job()
	for i in 42:
		var x := rng.randf_range(240.,880.)*(1 if i%2 else -1)
		var p := Vector3(x,rng.randf_range(-195.,195.),rng.randf_range(-3020.,480.))
		rocks.append({"p":ARENA+p,"r":rng.randf_range(14.,68.)})
	if job()==0:
		for i in 10:
			for side in [-1,1]:
				rocks.append({"p":ARENA+Vector3((128+34*sin(i*2.))*side,sin(i)*29,-399-i*246),"r":44.})
	if job() in [2,3,6,8,10,12]:
		for g in COURSE:
			for side in [-1,1]:
				rocks.append({"p":ARENA+g+Vector3(side*94,side*17,-33),"r":42.})

func learn(i: int):
	if not record.drop[i]:
		record.drop[i] = true
		m.learned = MODS[i+1]+" unlocked"

func finish(f,success: bool,reason: String,score:=-1.,pay:=-1):
	if not active(): return
	var id := job()
	var reward: int = (pay if pay>=0 else (REWARDS[id] if id<8 else 330)) if success else 0
	var rank := 0
	var previous := stars()
	var note := ""
	if id<8 and (success or (id==5 and m.waves>0)):
		if score<0: score = m.clock
		rank = medal(id,score)
		var high: float = record.best[id]
		if high==0 or (score<high if time_job(id) else score>high):
			record.best[id] = score
			if id==2: record.ghost = m.track
			note = "Personal best    "
		record.medals[id] = maxi(record.medals[id],rank)
		note += grade(id,score)+"    /    "+MEDALS[rank]
		if success: reward += rank*MEDAL_PAY
	if success:
		if m.ace>=0:
			record.wins[m.ace]+=1
			learn(m.ace)
			record.rival=(m.ace+1)%4
			if record.pursuer==m.ace: record.pursuer=-1
		reward += m.bonus
		f.pilot.credits += reward
		f.pilot.rep += 1+int(rank>=3)+int(id==7)*3
		if id==7: record.fleet += 1
	var prize: String = m.learned
	for amount in [1,3,6,10]:
		if previous<amount and stars()>=amount:
			prize += "  "+{1:"Livery",3:"Exhaust",6:"Cockpit trim",10:"Overclock"}[amount]
	record.report = [title(id),reason,note,reward,prize,success]
	f.pos = base.pos
	f.basis = base.basis
	f.vel = base.vel.limit_length(180)
	f.enemies = base.enemies
	f.target = base.target
	f.waypoint = base.waypoint
	f.auto = base.auto
	if id==12 and success:
		var gap: Vector3 = f.site()-f.pos
		f.pos += gap.normalized()*clampf(gap.length()-5600.,0.,18000.)
	f.lock = 0.
	f.focus = false
	f.effects.clear()
	f.shots.clear()
	f.steering = Vector2.ZERO
	f.bank = 0.
	f.remaining = 0.
	f.air_time = 0.
	f.invulnerable = 2.
	f.drive.reset(false)
	f.dirty = true
	f.cue.emit("reward" if success else "impact")
	base = {}
	m = {}
	rocks.clear()

func plot():
	record.offer = -1
	record.offered = false

func transit(f):
	if not f.auto or f.pilot.convoy=="active" or f.pos.distance_to(f.site())<6200.:
		record.offer = -1
		return
	if record.offered or f.vel.length()<1300 or f.pos.distance_to(f.site())<13500.: return
	record.offered = true
	if record.pursuer>=0:
		record.offer = 5
		record.rival = record.pursuer
		record.pursuer = -1
	else:
		record.offer = record.deck%SIGNALS.size()
		record.deck += 1
	f.comm("INTERCEPT   /   "+SIGNALS[record.offer].to_upper())
	f.cue.emit("ui")
	f.dirty = true

func leave(f):
	if job()==5 and m.waves>0: finish(f,true,"Wing extracted",m.waves,m.waves*WAVE_PAY)
	else: finish(f,false,"Contract abandoned")

func run_course(f,old: Vector3,dt: float):
	if job()==2 and m.track.size()<1200 and m.clock>=m.track.size()*.1: m.track.append(f.pos)
	if job()==6: m.cargo = maxf(0.,m.cargo-dt*1.22)
	var aim := checkpoint()
	if old.z>aim.z and f.pos.z<=aim.z:
		var crossing: Vector3 = old.lerp(f.pos,(old.z-aim.z)/(old.z-f.pos.z))
		var error := crossing.distance_to(aim)
		if error<=m.radius:
			m.gate+=1
			m.accuracy+=100.-error/m.radius*58.
			f.cue.emit("reward")
			f.energy=minf(100.,f.energy+18.)
			f.dirty=true
			if m.gate==m.gates:
				match job():
					3: finish(f,true,"Flight evaluated",maxf(0.,roundf(m.accuracy/m.gates)-m.damage))
					6: finish(f,true,"Coolant delivered",ceilf(m.cargo),int(COOLANT_PAY*m.cargo))
					12: finish(f,true,"Slipstream captured",0.,120)
					_: finish(f,true,"Finish line crossed")
				return
		else: f.say("MISSED    /    Circle back to the front")
	if m.left<=0 or m.cargo<=0: finish(f,false,"Delivery spoiled" if job()==6 else "Window closed")

func damaged(amount: float):
	if not active(): return
	m.cargo = maxf(0.,m.cargo-amount*.47)
	m.damage += 5
