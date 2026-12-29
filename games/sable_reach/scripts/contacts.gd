extends RefCounted

# The mobile ships follow HostileModels.roster(). The carrier uses its live sections.
enum { TALON, LANCER, MANTIS, MAUL, VIPER, SENTRY, DRONE, RELAY, RUNNER, SHADOW,
	VEX, MOTHER, UNDERTAKER, ASHFALL, FURNACE, PRISM, ORCHID, BASTILLE, SPECTRE, CORONA, DREADNOUGHT }
const NAMES = ["Talon","Lancer","Mantis","Maul","Viper","Sentry","Drone","Relay","Runner","Shadow",
	"Vex","Mother Nine","Undertaker","Ashfall","Furnace","Prism","Orchid","Bastille","Spectre","Corona","Dreadnought"]
const ROLES = ["Patrol fighter","Rail fighter","Interceptor","Gunboat","Disruptor","Shield projector",
	"Attack drone","Uplink","Courier","Pursuer","Flanking ace","Drone commander","Rail sniper","Siege commander",
	"Ember Gulf","Glass Sea","Viridian Shoals","Rust March","Violet Veil","Pale Meridian","Fleet carrier"]
const TACTICS = [
	["Circles at medium range.","Strafe through the three shots."],
	["Holds off and fires a fast rail.","Close in between volleys."],
	["Dives inside your turning circle.","Brake hard to keep it in sight."],
	["Fires from both gun pods.","Climb above the closing bolts."],
	["Its last shot disrupts thrust.","Dodge the violet bolt."],
	["Protects the Warden’s armour.","Destroy both to silence the wing."],
	["Fast outrider of Mother Nine.","Chain hits with arc lightning."],
	["Calls for reinforcements.","Destroy it before it transmits."],
	["Flees with the bounty.","Use boost and close the gap."],
	["Matches your speed on approach.","Its pilot will reveal an ambush."],
	["Cuts in behind your tail.","Double-tap brake to reverse."],
	["Jams locks and commands drones.","Save missiles for a clear signal."],
	["Snipes from beyond 500 metres.","Dodge sideways as you close."],
	["Diverts damage to the escorts.","Pick off the guards first."],
	["A fan of incendiary rounds.","Climb or dive out of the fan."],
	["A high-speed precision lance.","Change direction as it fires."],
	["Slow spores fill your path.","Turn away from the cluster."],
	["Two shells cross at your lead.","Reverse your strafe to slip free."],
	["A violet pulse scrambles locks.","Fire missiles before it hits."],
	["A rotating wheel of fire.","Fly through the hollow centre."],
	["Silence the guns and enter the trench.","Break both relays from inside the deck."]]
const MOVES = ["FIRE FAN   /   Climb or dive","RAIL   /   Change direction","SPORES   /   Turn away",
	"CROSSFIRE   /   Reverse strafe","JAMMER   /   Evade pulse","SUN WHEEL   /   Hold centre"]
const SHADES = [Color("ff7029"),Color("89ecff"),Color("bcff42"),Color("ffbb45"),Color("ff6ff5"),Color("ffdf78")]
const HOME = [TALON,MANTIS,LANCER,MAUL,VIPER]
const SPECIAL = {"sentry":SENTRY,"drone":DRONE,"relay":RELAY,"runner":RUNNER,"shadow":SHADOW}
const GROUPS = ["Fighters","Specialists","Rivals","Wardens","Capital"]
const STARTS = [TALON,SENTRY,VEX,FURNACE,DREADNOUGHT,DREADNOUGHT+1]
const HARDPOINTS = ["turret","node","core"]

static func group(kind: int) -> int:
	for i in GROUPS.size():
		if kind<STARTS[i+1]: return i
	return 0

# Resolve from stable encounter facts so a mid-battle save from an earlier
# version has exactly the same identity as a newly spawned contact.
static func identify(f,i: int) -> int:
	var role: String=f.enemies[i].get("role","")
	if role in HARDPOINTS: return DREADNOUGHT
	if role=="warden": return FURNACE+f.galaxy.zone()
	if role=="ace": return VEX+f.op.m.ace
	if role=="guard":
		# Flankers need room to turn. Pair Vex with a medium-range wing
		# and the sniper with an interceptor that can flush out cover.
		if f.op.stage()=="duel":
			var wingman: int=[TALON,TALON,MANTIS,MAUL][f.op.m.ace]
			return (wingman+i-1)%5
		if f.op.active(): return (f.op.job()+i+f.op.m.waves)%5
		return wing(f.galaxy,i)
	return SPECIAL.get(role,HOME[i])

static func wing(a,i: int) -> int:
	var style: int=(a.zone()+i)%3
	var alt: int=(a.slot(a.current())+i/3)%2
	if style==2: return MANTIS
	if style==0: return MAUL if alt else TALON
	return VIPER if alt else LANCER

static func size(kind: int) -> float:
	if kind>=FURNACE: return 3.15
	if kind>=VEX: return 2.78
	if kind==DRONE: return 1.66
	return 2.1

# A Warden replaces the last round of each burst. All projectiles still
# use swept collision and the normal hit immunity window.
static func signature(f,region: int,at: Vector3,aim: Vector3,speed: float,power: float):
	var axis:=aim.normalized()
	var right:=axis.cross(Vector3.UP).normalized()
	if right.is_zero_approx(): right=Vector3.RIGHT
	var up:=right.cross(axis)
	match region:
		0:
			for k in [-1,0,1]:
				bolt(f,at,(axis+right*k*.16).normalized()*speed,power*.85,region)
		1:
			bolt(f,at,axis*speed*1.57,power*1.24,region)
		2:
			for k in 3:
				var angle: float=TAU*k/3.+f.galaxy.d.event.clock
				var dir: Vector3=axis+(right*cos(angle)+up*sin(angle))*.072
				bolt(f,at,dir.normalized()*speed*.51,power,region)
		3:
			for k in [-1,1]:
				var offset: Vector3=right*k*16.
				bolt(f,at+offset,(aim-offset).normalized()*speed,power*.88,region)
		4:
			bolt(f,at,axis*speed*.92,power*.8,region)
		5:
			for k in 5:
				var angle: float=TAU*k/5.+f.galaxy.d.event.clock*.7
				var dir: Vector3=axis+(right*cos(angle)+up*sin(angle))*.14
				bolt(f,at,dir.normalized()*speed,power*.84,region)

static func bolt(f,at: Vector3,velocity: Vector3,power: float,pattern: int):
	f.shots.append({"id":-1,"p":at,"v":velocity,"life":4.,"damage":power,"pattern":pattern})

static func guard_shot(f,kind: int,at: Vector3,aim: Vector3,speed: float,power: float):
	match kind:
		LANCER: bolt(f,at,aim.normalized()*speed*1.26,power,1)
		MAUL:
			var side:=aim.normalized().cross(Vector3.UP)*7.
			for s in [-1,1]:
				bolt(f,at+side*s,(aim-side*s).normalized()*speed*.91,power*.85,3)
		VIPER:
			f.shots.append({"id":-1,"p":at,"v":aim.normalized()*speed,"life":3.4,"damage":power*.8,"snare":true,"pattern":4})
		MANTIS:
			bolt(f,at,aim.normalized()*speed*1.13,power if aim.length()<245. else power*.65,2)
		_: f.shots.append({"id":-1,"p":at,"v":aim.normalized()*speed,"life":3.4,"damage":power})
