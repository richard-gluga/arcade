extends RefCounted
## Standing heavy punches. Frames, damage, reach and height use Duel.NORMAL units.
## Hands and feet modify startup, damage and reach on the other basic attacks.
const R = preload("roster.gd")
const BOOK = {
	R.FLINT: {"name":"Kiln Cross","use":"Land a straight punch for 12 extra Surge points.","risk":"Fast hands but limited reach on kicks.",
		"stats":[11,5,17,100,230,293],"travel":24,
		"jump":21.6,"dash":17.5,"stride":77,"hands":[0,0,0],"feet":[1,-3,-10],"follow":"rise"},
	R.RILL: {"name":"Keel Sweep","use":"Slide under high strikes and cut both ankles.","risk":"Short punches. A low guard stops the slide.",
		"stats":[12,6,20,88,248,62],"low":true,"down":true,"travel":64,
		"jump":18.7,"dash":19,"stride":84,"hands":[1,-5,-16],"feet":[0,1,10],"follow":"rush"},
	R.ROOK: {"name":"Bell Drop","use":"Smash both fists down through a crouching guard.","risk":"Slow windup and short kicks. Interrupt him early.",
		"stats":[18,5,22,129,192,232],"over":true,"down":true,"travel":22,
		"jump":18.2,"dash":13,"stride":67,"hands":[1,7,5],"feet":[2,4,-26],"follow":"rise"},
	R.NYX: {"name":"Split Second","use":"Blink past shots, then strike the ribs and ankles.","risk":"Block the first cut and duck the second. Short kicks.",
		"stats":[11,11,18,92,182,246],"hits":2,"travel":104,
		"jump":21.3,"dash":22,"stride":92,"hands":[0,-3,-10],"feet":[0,-1,-17],"follow":"rush"},
	R.KITE: {"name":"Windmill","use":"Drop an axe kick over low guard and spring back.","risk":"Long kicks and high jumps, weak up close.",
		"stats":[16,5,21,95,244,222],"over":true,"travel":26,
		"jump":23.8,"dash":16,"stride":86,"hands":[1,-6,-21],"feet":[-1,3,17],"follow":"rush"},
	R.VEX: {"name":"Soul Rake","use":"Claw back up to 20 lost health on a clean hit.","risk":"Short claw range. A blocked pounce leaves you exposed.",
		"stats":[10,5,21,83,165,212],"travel":33,
		"jump":21.1,"dash":18.5,"stride":75,"hands":[0,3,-15],"feet":[1,-3,-7],"follow":"rise"},
	R.MAKO: {"name":"Jet Cross","use":"Drive through a straight punch, then recoil out of range.","risk":"The recoil can leave a follow-up punch short.",
		"stats":[11,5,17,100,230,293],"travel":42,
		"jump":22.2,"dash":20,"stride":81,"hands":[0,0,0],"feet":[0,0,0],"follow":"cast"},
	R.BRASS: {"name":"Salvage Hook","use":"Drag a rival in with a chain, then threaten a grab.","risk":"Slowest walk. Jump the grab or punish a missed hook.",
		"stats":[17,4,25,78,311,213],"travel":0,
		"jump":17.7,"dash":12,"stride":58,"hands":[1,4,14],"feet":[2,5,-23],"follow":"rush"},
	R.PEONY: {"name":"Silk Scissors","use":"Open the fan twice to cut across two heights.","risk":"Far-reaching hands but light kicks and a short dash.",
		"stats":[12,10,18,91,266,260],"hits":2,"travel":4,
		"jump":22.4,"dash":15,"stride":80,"hands":[0,1,18],"feet":[0,-3,-9],"follow":"rush"},
	R.VOLT: {"name":"Triple Tap","use":"Rush forward with three quick punches.","risk":"Fastest walk but short reach. Back away from the flurry.",
		"stats":[8,12,17,85,157,248],"hits":3,"travel":55,
		"jump":19.7,"dash":23,"stride":62,"hands":[-1,-5,-19],"feet":[1,-3,-21],"follow":"rush"},
	R.SUMI: {"name":"Ink Mirror","use":"Reflect a normal shot during the palm windup.","risk":"Slow steps. Throws and Surges bypass the mirror.",
		"stats":[15,5,21,93,207,244],"travel":10,
		"jump":19.6,"dash":14,"stride":72,"hands":[0,0,11],"feet":[1,-1,2],"follow":"cast"},
	R.TAIGA: {"name":"Polar Toss","use":"Catch a grounded rival and throw them behind you.","risk":"Very short grab. Jump to escape the throw.",
		"stats":[10,3,26,125,128,228],"grab":true,"down":true,"travel":14,
		"jump":20.5,"dash":16.5,"stride":74,"hands":[1,3,-14],"feet":[1,4,-14],"follow":"rush"},
	R.REGENT: {"name":"Edict","use":"Repel a rival and steal up to 12 Surge points.","risk":"Big pushback ends pressure. Slow to change sides.",
		"stats":[15,6,21,94,235,261],"travel":9,
		"jump":20.1,"dash":14.5,"stride":83,"hands":[1,3,14],"feet":[1,3,5],"follow":"cast"},
	R.ZEPH: {"name":"Gull Strike","use":"Leap above low attacks and dive through crouch guard.","risk":"A high arc leaves time for an anti-air strike.",
		"stats":[17,6,19,98,191,156],"over":true,"travel":106,
		"jump":24.2,"dash":17,"stride":97,"hands":[1,-5,-17],"feet":[0,1,9],"follow":"rush"},
	R.CORAL: {"name":"Pearl Pop","use":"Scoop a rival into the air. Cancel into Reef Hook.","risk":"Short reach. Jump over the pool before it bubbles.",
		"stats":[11,4,20,82,185,248],"down":true,"travel":25,
		"jump":20.7,"dash":17,"stride":70,"hands":[-1,3,-2],"feet":[1,-4,-22],"follow":"rise"},
	R.CRAG: {"name":"Horn Break","use":"Brace against one ordinary hit, then ram headfirst.","risk":"Throws break the brace. Slow recovery on a miss.",
		"stats":[17,5,26,115,187,231],"travel":80,"down":true,
		"jump":17.8,"dash":13.5,"stride":63,"hands":[1,6,-4],"feet":[2,5,-25],"follow":"cast"},
	R.LUMA: {"name":"Moonfall","use":"Drop a column of light onto a crouching rival.","risk":"Long reach but a long windup. Stand to guard.",
		"stats":[21,6,23,103,302,216],"over":true,"travel":0,
		"jump":22.8,"dash":15.5,"stride":88,"hands":[1,-2,8],"feet":[0,-2,13],"follow":"cast"},
	R.BRIAR: {"name":"Bramble Bind","use":"Snare the ankles and stop jumps and dashes briefly.","risk":"Crouch to block the roots. Slow whip recovery.",
		"stats":[15,6,24,70,279,62],"low":true,"travel":5,
		"jump":21.8,"dash":18,"stride":79,"hands":[1,-3,-14],"feet":[0,1,8],"follow":"rush"},
	R.HEX: {"name":"Frame Trap","use":"Strike low, pause, then strike overhead.","risk":"Two short bursts. Stand up after the low hit.",
		"stats":[10,16,20,96,187,93],"hits":2,"low":true,"travel":49,
		"jump":19.4,"dash":21,"stride":66,"hands":[0,-1,-9],"feet":[0,-1,-8],"follow":"rise"},
}

static func signature(f) -> bool:
	return f.action.get("signature",false)

static func guard_type(id,part):
	if id==R.NYX and part==1:
		return "low"
	if id==R.HEX and part==1:
		return "high"
	var kit = BOOK[id]
	return "low" if kit.get("low",false) else ("high" if kit.get("over",false) else "mid")

# Follow-up strokes use the same changeover tick in combat and in the artwork.
static func beat(id,elapsed):
	var kit = BOOK[id]
	var count = kit.get("hits",1)
	if id==R.HEX:
		return int(elapsed>=11)
	return clampi(elapsed*count/kit.stats[1],0,count-1)

static func height(id,part):
	if part:
		match id:
			R.HEX: return 250
			R.NYX: return 74
			R.PEONY: return 169
			R.VOLT: return 301 if part==1 else 206
	return BOOK[id].stats[5]

static func shift(f,elapsed):
	var step = BOOK[f.id].travel
	var from = -6
	var to = 1
	match f.id:
		R.NYX:
			from = -7
			to = -3
		R.ZEPH:
			from = -13
			to = 3
		R.CRAG,R.RILL:
			from = -8
			to = 3
		R.VOLT:
			to = 9
		R.HEX:
			if elapsed>6:
				from = 7
				to = 11
			step *= 0.5
		R.KITE,R.MAKO:
			if elapsed>=5:
				from = 5
				to = 15
				step = -88 if f.id==R.KITE else -61
	f.x += f.dir*step*(smoothstep(from,to,elapsed)-smoothstep(from,to,elapsed-1))
	if f.id==R.ZEPH and elapsed==-12:
		f.vy = -11.5

static func shot_dodge(f):
	return f.id==R.NYX and signature(f) and f.age>=4 and f.age<=8

# Called for clean hits only. The move ID is captured before simultaneous
# strikes can reset the attacker's action. Projectiles never inherit a bonus.
static func payoff(id,f,o,dir):
	match id:
		R.FLINT: f.meter = mini(100,f.meter+12)
		R.VEX: f.hp = mini(1000,f.hp+20)
		R.BRASS:
			o.vx = -dir*sqrt(maxf(0,2.9*(absf(o.x-f.x)-137)))
		R.TAIGA:
			# Carry the victim overhead. Pass through the pushboxes on
			# ascent, then land behind the thrower with normal separation.
			# Step off the boundary if the throw starts in the corner.
			f.vx = dir*sqrt(maxf(0,2.9*(-700-f.x*dir)))
			o.tossed = true
			o.vx = -dir*11.5
			o.vy = -22
		R.REGENT:
			var drain = mini(12,mini(o.meter,100-f.meter))
			f.meter += drain
			o.meter -= drain
			o.vx = dir*21
		R.CORAL: o.vy = -9
		R.BRIAR: o.bound = 56

# Some anti-airs hold ground. Others jump or travel with the opponent.
const PLANTED = [R.ROOK,R.BRASS,R.SUMI,R.CRAG,R.REGENT,R.LUMA]
