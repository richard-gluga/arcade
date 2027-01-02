extends RefCounted
## Animation beats use a common timeline. Each fighter has an independent
## tempo, optional directional finish and damage schedule. Early blows
## reserve at least one HP so only the final impact can score a knockout.
const R = preload("roster.gd")
const DAMAGE = 500
const IMPACT = 59
const END = 84
# Name, tell, finishing pose, startup, reach, height, travel, guard, lead sound,
# exit velocity in facing-relative pixels per tick. Positive Y is a slam.
const BOOK = {
	R.FLINT: ["Sunbreaker","body","scoop",17,187,202,65,"mid","rise",Vector2(11,-19)],
	R.RILL: ["Undertow Spiral","rudder","whirlpool",19,228,78,51,"low","cast",Vector2(15,-16)],
	R.ROOK: ["Titan Press","shoulder","quake",19,174,212,96,"mid","rush",Vector2(5,9)],
	R.NYX: ["Night of Knives","reverse","ambush",16,199,222,79,"mid","signature",Vector2(22,-9)],
	R.KITE: ["Jade Cyclone","cartwheel","vault",21,220,244,80,"high","rise",Vector2(8,-21)],
	R.VEX: ["Devour the Sun","lunge","rake",18,185,204,108,"mid","rush",Vector2(14,-11)],
	R.MAKO: ["Mach Eclipse","chop","dropkick",17,192,227,109,"mid","rush",Vector2(29,-8)],
	R.BRASS: ["Deep Six","drag","anchor",22,294,77,7,"low","signature",Vector2(4,11)],
	R.PEONY: ["Thousand Petals","parasol","bloom",21,236,238,47,"high","cast",Vector2(18,-14)],
	R.VOLT: ["Grid Overload","elbow","arc",15,159,245,113,"mid","rise",Vector2(26,-10)],
	R.SUMI: ["Seal of Silence","script","glyph",22,243,86,42,"low","signature",Vector2(9,-8)],
	R.TAIGA: ["Absolute Zero","maul","claw",16,166,221,70,"mid","cast",Vector2(19,-13)],
	R.REGENT: ["Thronefall","thrust","fork",24,318,232,15,"mid","signature",Vector2(7,14)],
	R.ZEPH: ["Heaven's Talon","sky","dive",20,217,225,83,"high","rush",Vector2(15,12)],
	R.CORAL: ["Prism Lagoon","loop","pump",16,172,204,71,"mid","follow",Vector2(12,-17)],
	R.CRAG: ["Caldera Maw","bulldoze","horn",21,180,196,131,"mid","rush",Vector2(16,-12)],
	R.LUMA: ["Moon Collision","halo","eclipse",24,292,224,24,"high","cast",Vector2(20,-16)],
	R.BRIAR: ["Venus Flytrap","lash","sow",23,274,65,20,"low","follow",Vector2(6,-13)],
	R.HEX: ["Hard Reset","slice","crash",18,218,218,60,"mid","signature",Vector2(25,-6)]
}
# Combat ticks to impact, direction, result, earlier blows in animation time.
const FINISH = [
	[49,"Forward","Ignite your fists",[32]],
	[54,"Back","Pull them into a sweep",[]],
	[59,"Forward","Carry to the corner",[]],
	[42,"Back","Switch sides",[23,33,43]],
	[51,"Forward","Chase into the air",[25,39]],
	[57,"Down","Drain 65 HP",[36]],
	[39,"Back","Ricochet to safety",[23,45]],
	[58,"Down","Anchor their feet",[]],
	[53,"Back","Float over the rival",[22,31,40,49]],
	[41,"Forward","Enter a charged dash",[22,28,34,40,46]],
	[56,"Down","Store ink and reflect",[]],
	[46,"Back","Hurl behind you",[]],
	[59,"Down","Confiscate their meter",[29,44]],
	[44,"Forward","Pursue with a dive",[37]],
	[52,"Down","Summon a spring bubble",[29,40]],
	[58,"Forward","Gain rock armor",[]],
	[55,"Back","Return to column range",[]],
	[50,"Down","Grow a binding thicket",[31]],
	[47,"Back","Rewind both positions",[20,34,48]]]
var elapsed = 0
var branch = false
var paid = 0
var pulse = 0
var side: int
var id: int
var dir: int
var age = 0

static func eligible(d,f):
	return f.meter==100 and f.y==0 and f.vy==0 and (d.practice or not f.ultimate_used)

static func begin(d,f):
	var spec = BOOK[f.id]
	f.pose = "attack"
	f.age = 0
	f.show = 60
	f.callout = spec[0]
	f.ultimate_used = not d.practice
	f.meter = 0
	f.low = spec[7]=="low"
	f.crouch = false
	f.cast_streak = 0
	f.heavy_streak = 0
	f.action = {"move":"ultimate","tech":spec[1],"start":spec[3],"active":5,"end":spec[3]+39,
		"damage":DAMAGE,"reach":spec[4],"height":spec[5],"travel":spec[6],"count":1,
		"rule":"over" if spec[7]=="high" else "ultimate","strength":2,
		"air":false,"signature":false,"projectile":false}
	d.cue(d.fighters.find(f),"ultimate",true)
	d.sounds.append("charge")

func _init(d,i):
	side = i
	var f = d.fighters[i]
	var o = d.fighters[1-i]
	id = f.id
	dir = f.dir
	d.fields.clear()
	d.shots.clear()
	d.effects.clear()
	d.flash = 0
	d.freeze = 0
	d.neutral(o)
	o.pose = "hurt"
	o.age = 0
	o.dir = -dir
	o.fall = false
	o.tossed = false
	o.crushed = false
	o.crouch = false
	o.combo = 0
	o.impact_height = f.action.height
	for actor in [f,o]:
		actor.vx = 0
		actor.vy = 0
		actor.delay = 0
		actor.queued = {}
		actor.jump_delay = 0
		actor.chain_time = 0
		actor.show = 0
	d.cue(side,"signature")

func advance(d,cmd):
	var spec = FINISH[id]
	elapsed += 1
	var old = age
	age = floori(elapsed*float(IMPACT)/spec[0]) if elapsed<=spec[0] else IMPACT+elapsed-spec[0]
	if age<IMPACT:
		match spec[1]:
			"Down": branch = branch or cmd.down
			"Forward": branch = branch or cmd.x==dir
			"Back": branch = branch or cmd.x==-dir
	pulse = maxi(0,pulse-1)
	var f = d.fighters[side]
	var o = d.fighters[1-side]
	var act = f.action
	if age<=15:
		f.age += 1
		f.power = 1.0-smoothstep(4,16,age)
		o.age = age
	else:
		# Load the second pose slowly and snap to extension on the hit beat.
		act.tech = BOOK[id][2]
		act.start = 22
		act.active = 8
		act.end = 47
		act.reach = 221
		act.height = 66 if act.tech=="quake" else 229
		f.age = roundi(lerpf(0,14,(age-16)/35.0)) if age<IMPACT-8 else age-IMPACT+act.start
		f.power = smoothstep(IMPACT-9,IMPACT,age)*(1-smoothstep(IMPACT+7,END,age))
	for beat in spec[3]:
		if old<beat and age>=beat:
			var debit = mini(55,maxi(0,o.hp-1))
			o.hp -= debit
			paid += debit
			pulse = 5
			d.sounds.append("hit")
	if old<18 and age>=18:
		d.cue(side,BOOK[id][8])
	if old<42 and age>=42:
		d.cue(side,"super")
	if age==IMPACT:
		d.contact(side,o.at(0,-214),DAMAGE-paid,false,false,false,true,true,true,false,false,false,-1,"payoff")
		f.damage += paid
		var launch = BOOK[id][9]
		o.vx = dir*launch.x
		o.vy = launch.y
		if branch and o.hp>0: finish(d,f,o)
		d.freeze = 0
	elif age>IMPACT:
		o.age = mini(12,age-IMPACT)
		o.hit = maxi(0,o.hit-1)
		o.red = move_toward(o.red,o.hp,13)
		d.shake *= 0.86
	if age==END:
		d.neutral(f)
		d.final_scene = null
		d.effects.clear()
		d.shake = 0
		d.separate()
		if d.practice:
			d.fighters[0].meter = 100
		else:
			d.resolve_round()

func finish(d,f,o):
	match id:
		R.FLINT: f.ember = 280
		R.RILL:
			o.vx = -dir*4
			o.vy = -8
		R.ROOK:
			f.x = 605*dir
			o.x = 795*dir
		R.NYX:
			var x = f.x
			f.x = o.x
			o.x = x
			o.vx *= -1
			f.dir *= -1
			o.dir *= -1
		R.KITE:
			f.vy = -17
			f.vx = dir*8
		R.VEX: f.hp = mini(1000,f.hp+65)
		R.MAKO: f.vx = -29*dir
		R.BRASS: o.bound = 89
		R.PEONY:
			f.vy = -20
			f.vx = 12*dir
			o.vx = 1*dir
		R.VOLT:
			f.vx = dir*24
			f.invul = 13
		R.SUMI:
			f.stock = true
			f.reflect = 125
		R.TAIGA:
			o.vx = -16*dir
			o.vy = -21
			o.tossed = true
		R.REGENT: o.meter = maxi(0,o.meter-36)
		R.ZEPH:
			f.vy = -22
			f.vx = 7*dir
			f.air_cast = false
		R.CORAL,R.BRIAR:
			d.Fields.place(d,side)
			var z = d.fields.back()
			z.passive = true
			z.total = 166
			z.x = f.x+dir*101 if id==R.CORAL else clampf(o.x+dir*139,-825,825)
			z.width = 143
		R.CRAG: f.stock = true
		R.LUMA: f.x = -540*dir
		R.HEX:
			f.x = -300*dir
			o.x = 300*dir
			o.vx = 0
			o.vy = -5
