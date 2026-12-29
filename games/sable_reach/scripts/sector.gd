extends RefCounted

signal cue(event: String)

const PLANET = Vector3(-2250,1290,-3850)
const RADIUS = 1770.
const GIANT = Vector3(40500,4600,-34700)
const GAS_RADIUS = 7980.
const MOON = Vector3(-27600,-1850,-17700)
const PORT = Vector3(395,94,-708)
const QUAY = Vector3(35800,0,-25300)
const BELT = Vector3(-485,-127,-743)
const SOS = Vector3(33300,420,-22200)
const VAULT = Vector3(-26200,-1200,-15100)
const REFUGE = VAULT+Vector3(33,-22,-946)
const SITES = [PORT,BELT,Vector3(-1260,755,-2230),Vector3(1640,-276,-321),
	Vector3(35,0,-715),QUAY,SOS,VAULT]
const NAMES = ["Vesper Port","Cinder Belt","Tethra Buoy","The Kestrel","Patrol Lane","Lumen Quay","Lantern SOS","Choir Vault"]
const REACH = [177.,180.,158.,148.,145.,201.,210.,134.]
const STEP = 1.0 / 120.0
const ENEMY_HP = [145.,190.,230.,155.,175.]
const REWARDS = [105,135,160,165,185]
const SURVEY_PAY = 215
const TRACE_TIME = .76
const CALLSIGNS = ["TALON","MANTIS","LANCER","MAUL","VIPER"]
const GRADES = [1.,1.12,1.23,1.05,1.15]
const SEAMS = [BELT+Vector3(5,17,0),BELT+Vector3(-69,-36,47),BELT+Vector3(63,-24,-8),
	BELT+Vector3(2,-55,-60),BELT+Vector3(-95,50,-25),BELT+Vector3(118,35,43)]
const RARE = [false,true,false,false,true,true]
const GATES = [VAULT,VAULT+Vector3(-56,24,-252),VAULT+Vector3(18,-25,-510)]
const Port = preload("res://scripts/port.gd")
var pilot := Port.new()
var galaxy := pilot.atlas
var story := preload("res://scripts/radio.gd").new()
var pos := Vector3.ZERO
var basis := Basis.IDENTITY
var vel := Vector3.FORWARD*47.
var time := 0.
var waypoint := 0
var seams := [44.,44.,44.,44.,44.,44.]
var recover := [0.,0.,0.,0.,0.,0.]
var auto := false
var docked := false
var receipt := ""
var message := ""
var remaining := 0.
var radio := ""
var air_time := 0.
var chatter := 6.
var transmission := 0
var rocks := []
var enemies := []
var shots := []
var effects := []
var target := 0
var hit := 0.
var lantern := SOS
var integrity := 100.
var escort_clock := 0.
var saved_at := 0.
var safe_time := 0.
var raids := 0
var gate := 0
var scan := 0
var clamps := 0
var work := -1
var trace := 0.
var drill := -1
var pressure := 0.
var was_firing := false
var missile_held := false
var cruise := false
var spool := 0.
var dirty := false

func say(s: String):
	message = s
	remaining = 2.7

func comm(s: String):
	radio = s
	air_time = 5.2

func outer() -> bool: return galaxy.remote()
func ore_at(i: int) -> Vector3: return galaxy.veins[i] if outer() else SEAMS[i]
func belt_pos() -> Vector3: return galaxy.points[1] if outer() else BELT
func place(i: int) -> String: return galaxy.title(i) if outer() else NAMES[i]

func known_sites() -> int:
	if outer(): return 7 if galaxy.remaining()==0 else 6
	return 8 if pilot.stripped and pilot.charted else 7

func region() -> String:
	if outer(): return galaxy.star().to_upper()
	if pos.distance_to(QUAY)<11000: return "AURELIA"
	if pos.distance_to(VAULT)<8500: return "CHOIR"
	if pos.length()>5800: return "DEEP SPACE"
	return "TETHRA"

func destination(id: int) -> Vector3:
	if outer(): return galaxy.points[id]
	if id==7: return GATES[gate] if gate<3 else REFUGE
	return SITES[id]

func site() -> Vector3:
	return destination(waypoint)

func interaction() -> int:
	if outer(): return galaxy.interactable(self)
	if pilot.archive and pos.distance_to(REFUGE)<234.: return 7
	for i in [0,2,3,5]:
		if pos.distance_to(SITES[i])<REACH[i]: return i
	return -1

func burst(point: Vector3, big: bool):
	effects.append({"p":point,"life":.7,"kind":"blast" if big else "spark"})

func prospect() -> int:
	var best := .988
	var chosen := -1
	if pos.distance_squared_to(belt_pos())>255000: return -1
	for i in SEAMS.size():
		var diff: Vector3 = ore_at(i)-pos
		if seams[i]<=0 or diff.length()>350: continue
		var dot := diff.normalized().dot(-basis.z)
		if dot>best:
			chosen = i
			best = dot
	return chosen

func window(i: int) -> Vector2:
	var low := .42 if not RARE[i] else .66
	return Vector2(low,low+(.13 if RARE[i] else .21)+(.12 if 7 in pilot.fitted else 0.)+.014*galaxy.level(7))

func extract(dt: float,fire: bool) -> bool:
	if drill<0 and fire and not was_firing:
		drill = prospect()
		if drill>=0:
			if pilot.used()>=pilot.capacity():
				say("HOLD FULL   /   SELL AT PORT")
				drill = -1
				return true
			cue.emit("ui")
	if drill<0: return false
	var i := drill
	if prospect()!=i:
		say("BEAM LOST   /   REALIGN")
		drill = -1
	elif fire:
		pressure += dt*.49
		if pressure>=1.:
			say("OVERLOAD   /   RELEASE TO RETRY")
			drill = -1
	elif pressure>=window(i).x and pressure<=window(i).y:
		var yield_per_seam:=2 if 7 in pilot.fitted else 1
		if galaxy.deep() and galaxy.zone()==2: yield_per_seam+=1
		var amount := mini(yield_per_seam,pilot.capacity()-pilot.used())
		pilot.cargo += amount
		if RARE[i]: pilot.crystals += amount
		seams[i] = 0.
		recover[i] = 135.+i*11.
		burst(ore_at(i),true)
		if outer(): galaxy.award(self,1)
		say(("OPAL" if RARE[i] else "NICKEL")+"   /   +%d CARGO"%amount)
		cue.emit("reward")
		dirty = true
		drill = -1
	else:
		say("MISSED BAND   /   TRY AGAIN")
		drill = -1
	if drill<0: pressure = 0.
	return true

# The radio lenses and salvage clamps are distinct world-space targets. Both can
# be reached from any safe approach to the object.
func work_point() -> Vector3:
	var center: Vector3 = SITES[work]
	var axis := (center-pos).normalized()
	var b := Basis.looking_at(axis,Vector3.UP if absf(axis.y)<.98 else Vector3.BACK)
	if work==2:
		var angle := scan*2.1 + sin(time*.55)*.31
		return center+(b.x*cos(angle)+b.y*sin(angle))*22.
	return center+b.x*(-17. if clamps==0 else 17.)-axis*6.

func aligned() -> bool:
	return work>=0 and (work_point()-pos).normalized().dot(-basis.z)>.998

func begin_work(id: int):
	auto = false
	cruise = false
	work = id
	trace = 0.
	vel = Vector3.ZERO
	comm("MIRA   /   Track the three echoes." if id==2 else "MIRA   /   Cut both clamps. Watch the core.")

func operate(dt: float, fire: bool):
	if work<0: return
	if aligned() and fire:
		trace += dt*(1.+galaxy.level(7)*.12+.07*galaxy.rank(0))
		if trace>=TRACE_TIME:
			trace = 0.
			dirty = true
			cue.emit("ui")
			if work==2:
				scan += 1
				if scan==3:
					pilot.charted = true
					work = -1
					payout(SURVEY_PAY,2,"SURVEY")
					comm("MIRA   /   Choir fix confirmed." if pilot.stripped else "MIRA   /   The other half is on the Kestrel.")
			else:
				burst(work_point(),false)
				clamps += 1
				if clamps==2: work = -1
	else: trace = maxf(0.,trace-dt*.55)

func decide(public_record: bool):
	if pilot.stripped or clamps!=2: return
	pilot.stripped = true
	pilot.recorder = "public" if public_record else "private"
	if public_record: payout(125,4,"LOG BROADCAST")
	else: payout(460,1,"LOG SOLD")
	comm("MIRA   /   Choir Vault plotted." if pilot.charted else "MIRA   /   Scan Tethra Buoy for the key.")

func payout(amount: int, fame: int, title: String):
	pilot.rep += fame
	pilot.credits += amount
	say("%s    +%d CR    +%d REP"%[title,amount,fame])
	cue.emit("reward")
	dirty = true

func pass_gate():
	burst(GATES[gate],true)
	gate += 1
	cue.emit("reward")
	if gate==3:
		pilot.archive = true
		payout(820,6,"CHOIR ONLINE")
		waypoint = 7
		comm("CHOIR   /   Survivors ahead. Bring two free bays.")
	else: say("GATE %d OF 3   /   SIGNAL STRONG"%gate)
	dirty = true


func take_pod():
	if pilot.evac!="waiting": return
	if pilot.capacity()-pilot.used()<2:
		say("POD NEEDS TWO EMPTY BAYS")
		return
	pilot.evac = "aboard"
	dirty = true
	cue.emit("reward")
	say("POD SECURE   /   RETURN TO EITHER PORT")
	comm("MIRA   /   Keep them safe. I will alert both docks.")

func convoy_hit(amount: float):
	if pilot.convoy!="active": return
	integrity = maxf(0.,integrity-amount)
	if integrity<=0:
		pilot.convoy = "lost"
		burst(lantern,true)
		cue.emit("blast")
		comm("QUAY   /   Lantern lost. Water urgently needed.")
		dirty = true

func local_threat() -> bool:
	for e in enemies:
		if e.hp>0 and e.p.distance_squared_to(pos)<720.*720.: return true
	return false

func update_sector(dt: float):
	air_time -= dt
	chatter -= dt
	if chatter<=0 and air_time<=0 and story.pending.is_empty():
		var lines := ["VESPER   /   Escorts crossing the belt.",
			"LANTERN   /   Mayday near Aurelia. Check chart.",
			"MIRA   /   A signal leaked from Tethra Buoy.",
			"QUAY   /   Buying water. Fuel ready to ship.",
			"KESTREL   /   ...recorder still transmitting..."]
		if pilot.convoy=="active": lines[1]="LANTERN   /   Stay close. We’re losing pressure."
		elif pilot.convoy=="saved": lines[1]="LANTERN   /   Tanks full. Fuel bound for Vesper."
		elif pilot.convoy=="lost":
			lines[1]="QUAY   /   Fly wide of the Lantern wreck."
			lines[3]="QUAY   /   Paying 160 CR a crate for water."
		if pilot.evac=="home": lines[4] = "MIRA   /   Grandad’s taking the night watch."
		elif pilot.stripped: lines[4] = "MIRA   /   Kestrel recorder secured."
		if pilot.charted: lines[2] = "MIRA   /   Tethra Buoy is clear. No jamming."
		if galaxy.d.ending==1: lines[0]="REFUGE   /   Visiting traders, use the blue berths."
		if galaxy.d.ending==2: lines[0]="CITADEL   /   Patrol flight, form up on the ferry."
		if story.base=="vesper": lines.append("PORCHLIGHT   /   Vesper, I’m bringing a miner home.")
		if story.base=="lumen": lines.append("PORCHLIGHT   /   Lumen, leave a berth for the injured.")
		comm(lines[transmission%lines.size()])
		transmission += 1
		chatter = 36.
	for i in recover.size():
		if recover[i]>0:
			recover[i] -= dt
			if recover[i]<=0: seams[i] = 44.
	if pilot.convoy=="waiting" and pos.distance_to(SOS)<1150.:
		pilot.convoy = "active"
		enemies[3].hp = ENEMY_HP[3]
		enemies[4].hp = ENEMY_HP[4]
		target = 3
		comm("LANTERN   /   Two ships on us. Break their attack!")
		dirty = true
	if pilot.convoy=="active":
		escort_clock += dt
		lantern = SOS + Vector3(109.*sin(escort_clock*.135),20.*sin(escort_clock*.23),0)
		if enemies[3].hp<=0 and enemies[4].hp<=0:
			pilot.convoy = "saved"
			saved_at = time
			payout(410,4,"LANTERN SAFE")
			comm("LANTERN   /   Fuel premium secured at Vesper.")
		elif escort_clock>=95.:
			convoy_hit(100.)
