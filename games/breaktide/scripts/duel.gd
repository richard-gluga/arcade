extends RefCounted

class Fighter:
	var id: int
	var x: float
	var y = 0.0
	var dir: int
	var hp = 1000
	var red = 1000.0
	var meter = 0
	var pose = "ready"
	var power = 0.0
	var age = 0
	var vx = 0.0
	var vy = 0.0
	var stun = 0
	var combo = 0
	var crouch = false
	var walk = 0.0
	var wind = 0.0
	var hit = 0
	var impact_height = 0.0
	var wins = 0
	# One duel is one round. Count clean hits only, including trades.
	var landed_rise = false
	var landed_grab = false
	var landed_surge = false
	var longest = 0
	var action = {}
	var queued = {}
	var delay = 0
	var jump_delay = 0
	var connected = false
	var spent = -1
	var invul = 0
	var armor = false
	var fall = false
	var low = false
	var blocking = false
	var stride = 0.0
	var step_blend = 0.0
	var blend = 0.0
	var callout = ""
	var show = 0
	var total = 0
	var chain_time = 0
	var damage = 0
	var reset = 0
	var cast_streak = 0
	var cpu_time = 0
	var cpu_dir = 0
	var cpu_down = false

	func _init(index,side):
		id = index
		dir = side
		x = -side*300
	func at(dx,dy) -> Vector2:
		return Vector2(x+dx*dir,y+dy)

const STILL = {"x":0,"down":false,"jump":false,"dash":0,"button":"","strength":1}
const R = preload("roster.gd")
const OVERHEAD_RUSH = [R.KITE,R.PEONY,R.TAIGA,R.ZEPH]
const SPECIAL = ["cast","rise","rush","super"]
# Startup, active, recovery, damage, fist or boot extension, height.
const NORMAL = {
	"lp":[4,3,7,35,171,303], "mp":[7,4,11,62,205,264], "hp":[11,5,17,100,230,293],
	"lk":[5,4,9,42,181,109], "mk":[8,5,13,72,222,203], "hk":[13,5,19,110,245,306],
	"throw":[5,2,22,132,109,257]
}
var fighters: Array
var shots = []
var effects = []
var sounds = []
var freeze = 0
var flash = 0
var surge_side = 0
var ticks = 0
var left = 99*60
var camera = 0.0
var winner = -1
var shake = 0.0
var impact_age = 0
var impact_dir = 1
var practice = false
var difficulty = 1
var rng = RandomNumberGenerator.new()

func _init(a=0,b=1):
	fighters = [Fighter.new(a,1),Fighter.new(b,-1)]
	rng.seed = 3421 + a*R.COUNT+b

func effect(kind,at,who,life=18,scale=1.0):
	effects.append({"kind":kind,"at":at,"who":who,"life":life,"max":life,"size":scale,"dir":fighters[who].dir})

func cpu(i):
	var f = fighters[i]
	var o = fighters[1-i]
	var d = absf(o.x-f.x)
	var cmd = STILL.duplicate()
	f.cpu_time -= 1
	if f.cpu_time<=0:
		f.cpu_time = rng.randi_range(10,21)-difficulty*3
		var chance = rng.randf()
		f.cpu_down = false
		f.cpu_dir = 0
		var alarm = o.pose=="attack" or o.pose=="rush" or o.pose=="rise"
		for s in shots:
			if s.owner!=i and absf(s.pos.x-f.x)<380:
				alarm = true
		# Adapt to repeated zoning with the same dash available to players.
		if difficulty>0 and o.cast_streak>=2 and f.pose=="ready" and f.y==0 and chance<0.44*difficulty:
			f.cpu_dir = f.dir
			if d<=265:
				cmd.button = "mp" if d>198 else "rise"
			elif f.meter==100:
				cmd.button = "super"
			elif alarm or d>520 or o.pose=="cast":
				cmd.dash = f.dir
				f.cpu_time = 11
			else:
				cmd.button = "rush"
		elif difficulty>0 and o.pose=="rise" and o.vy>0 and d<255 and chance<0.36*difficulty:
			cmd.button = "hp"
		elif difficulty>0 and o.pose=="rush" and o.id==R.BRASS and o.age>=9 and o.age<o.action.start and d<350 and chance<0.115*difficulty:
			# Hull Clamp beats guard. Jump once the windup is visible.
			cmd.jump = true
		elif alarm and chance<0.21+0.29*difficulty:
			f.cpu_dir = -f.dir
			f.cpu_down = o.low or (o.y==0 and rng.randf()<0.35)
			if difficulty==2 and o.pose=="rush" and o.id in OVERHEAD_RUSH and o.age>=6:
				f.cpu_down = false
			f.cpu_time = 16
		elif d>310:
			f.cpu_dir = f.dir
			if chance<0.16:
				cmd.jump = true
			elif chance<0.31:
				cmd.button = "super" if f.meter>=100 else "cast"
			elif chance<0.43:
				cmd.button = "rush"
			elif chance<0.55:
				cmd.dash = f.dir
		elif chance<0.17:
			f.cpu_dir = -f.dir
			f.cpu_down = rng.randf()<0.4
		elif chance<0.29:
			f.cpu_dir = f.dir
		elif f.meter==100 and chance<0.7:
			cmd.button = "super"
		elif o.y<-60 and chance<0.84:
			cmd.button = "rise"
		else:
			var choices = ["lp","mp","lk","hp","rise","mk","throw"] if d<180 else ["hk","mk","rush","hp","cast"]
			cmd.button = choices[rng.randi()%choices.size()]
			f.cpu_down = rng.randf()<0.29
			cmd.strength = rng.randi_range(0,2)
	if f.y<0 and d<245 and f.vy>0:
		cmd.button = "hk"
	if f.connected and difficulty>0 and f.age==f.action.start+2 and f.pose=="attack" and rng.randf()<difficulty*0.32:
		cmd.button = "rush"
	cmd.x = f.cpu_dir
	cmd.down = f.cpu_down
	return cmd

func begin(f,cmd):
	var move = cmd.button
	var strength = cmd.strength
	var aerial = f.y<0 or f.vy<0
	if move=="super" and f.meter<100:
		return
	if move in SPECIAL and aerial:
		return
	if move=="throw" and aerial:
		return
	if move!="cast":
		f.cast_streak = 0
	var stats = NORMAL.get(move,[]).duplicate()
	f.low = f.crouch and move in ["lk","mk","hk"]
	f.armor = false
	f.connected = false
	f.spent = -1
	f.age = 0
	f.pose = "attack"
	f.power = 0.0
	f.queued = {}
	f.delay = 0
	if move in SPECIAL:
		f.crouch = false
		f.pose = move
		f.show = 66
		f.callout = R.DATA[f.id].moves[SPECIAL.find(move)]
		match move:
			"cast":
				stats = [11+strength*2,3,20+strength*3,80+strength*12,205,250]
				match f.id:
					R.VOLT,R.HEX:
						stats[0] -= 3
					R.CRAG:
						stats[3] -= 8
					R.SUMI:
						stats[0] += 3
			"rise":
				stats = [5+strength,13,25,98+strength*12,138,384]
				f.invul = 8+strength
				if f.id==R.BRASS:
					stats[0] += 2
					stats[3] += 6
				elif f.id==R.VOLT:
					stats[0] -= 2
					stats[1] = 9
					stats[2] += 4
			"rush":
				stats = [9+strength,13+strength*3,15+strength*2,87+strength*12,205,207]
				f.low = f.id in [R.RILL,R.BRIAR]
				f.armor = f.id==R.ROOK
				match f.id:
					R.ZEPH:
						stats[0] += 2
					R.CRAG:
						stats[0] += 3
						stats[3] -= 3
					R.HEX:
						stats[0] -= 3
					R.CORAL:
						stats[0] -= 2
					R.KITE:
						stats[3] += 6
					R.NYX:
						f.invul = stats[0]-1
					R.MAKO:
						stats[0] += 5
						stats[3] += 14
					R.BRASS:
						stats = [15,11,25,121,115,227]
					R.PEONY:
						stats[0] += 2
					R.VOLT:
						stats[0] -= 3
						stats[1] = 12
					R.SUMI:
						stats = [16,8,18,97,218,211]
					R.TAIGA:
						stats = [12,14,21,100,193,167]
			"super":
				f.meter = 0
				f.invul = 20
				freeze = 14
				flash = 30
				surge_side = fighters.find(f)
				stats = [10,22,28,280,225,246]
				if f.id==R.SUMI:
					stats[3] = 232
				elif f.id in [R.HEX,R.CORAL]:
					stats[3] = 310
				elif f.id==R.VOLT:
					stats[3] = 340
				sounds.append("surge")
		if move!="super":
			f.meter = mini(100,f.meter+4)
	else:
		if f.crouch:
			stats[5] = 56 if f.low else 161
			stats[4] += 8
		if aerial:
			stats[5] = 92 if move.ends_with("k") else 177
			stats[1] += 6
			stats[4] -= 21
		if f.id in [R.ROOK,R.BRASS,R.CRAG]:
			stats[0] += 1
		if f.id in [R.KITE,R.ZEPH] and move.ends_with("k"):
			stats[0] -= 1
			stats[4] += 17
		if f.id==R.TAIGA and move=="throw":
			stats[3] += 31
			stats[4] += 28
		if f.id in [R.VOLT,R.CORAL] and move.ends_with("p"):
			stats[0] -= 1
	f.action = {"move":move,"start":stats[0],"active":stats[1],"end":stats[0]+stats[1]+stats[2],
		"damage":roundi(stats[3]*R.DATA[f.id].might),"reach":stats[4],"height":stats[5],"strength":strength,"air":aerial}

func neutral(f):
	f.pose = "ready"
	f.power = 0.0
	f.age = 0
	f.action = {}
	f.connected = false
	f.armor = false
	f.low = false

func can_cancel(f):
	if f.queued.is_empty() or f.action.is_empty():
		return false
	var next = f.queued.button
	# Two-button chords tolerate a small roll across adjacent frames.
	if f.pose=="attack" and f.age<=3:
		if next=="throw" and f.action.move in ["lp","lk"]:
			return true
		if next=="super" and f.action.move in ["hp","hk"]:
			return true
	if not f.connected:
		return false
	if next=="super":
		return f.pose!="super"
	if f.pose!="attack":
		return false
	if next in SPECIAL:
		return true
	return next!="throw" and f.queued.strength>f.action.strength

func control(f,cmd):
	if cmd.button!="":
		f.queued = cmd
		f.delay = 7
	if cmd.jump:
		f.jump_delay = 5

func advance(i,cmd):
	var f = fighters[i]
	var other = fighters[1-i]
	f.age += 1
	f.hit = maxi(0,f.hit-1)
	f.invul = maxi(0,f.invul-1)
	f.show = maxi(0,f.show-1)
	f.chain_time = maxi(0,f.chain_time-1)
	f.reset = maxi(0,f.reset-1)
	f.red = move_toward(f.red,f.hp,6)
	f.blocking = false
	f.walk = 0
	if f.cast_streak and f.pose=="ready" and f.age>=60:
		f.cast_streak = 0
	if f.pose=="down" and not f.hp and not practice:
		return
	if f.stun>0:
		if f.pose=="guard":
			f.crouch = cmd.down
		f.stun -= 1
		if f.stun<=0 and not f.fall:
			neutral(f)
			f.combo = 0
	elif not f.action.is_empty() and f.age>=f.action.end:
		neutral(f)
	elif f.pose=="dash" and f.age>=11:
		neutral(f)
	if f.pose=="ready":
		if f.y==0:
			f.dir = 1 if other.x>=f.x else -1
			f.crouch = cmd.down
			f.blocking = cmd.x == -f.dir
			if f.jump_delay>0:
				f.vy = -21.6 if f.id!=4 else -23.2
				f.vx = cmd.x*R.DATA[f.id].speed*1.45
				f.crouch = false
				f.jump_delay = 0
				effect("dust",f.at(0,0),i)
				sounds.append("jump")
			elif cmd.dash and f.delay==0:
				f.pose = "dash"
				f.age = 0
				f.vx = cmd.dash*17.5
				f.invul = 4 if cmd.dash!=f.dir else 0
				effect("dust",f.at(0,0),i)
				sounds.append("swing")
			elif not f.crouch and not cmd.get("anchor",false):
				f.walk = cmd.x*f.dir
				f.stride += f.walk*R.DATA[f.id].speed*0.030
				f.x += cmd.x*R.DATA[f.id].speed*(0.78 if f.blocking else 1.0)
	if f.delay>0 and (f.pose=="ready" or can_cancel(f)):
		begin(f,f.queued)
	f.delay = maxi(0,f.delay-1)
	f.jump_delay = maxi(0,f.jump_delay-1)
	f.step_blend = move_toward(f.step_blend,absf(f.walk),0.22)
	f.blend = move_toward(f.blend,float(f.crouch),0.32)
	f.wind = move_toward(f.wind,minf(1,absf(f.vx)/13+absf(f.walk)*0.34),0.15)
	if not f.action.is_empty():
		var a = f.action
		var elapsed = f.age-a.start
		f.power = smoothstep(0,1,clampf(1+minf(0,elapsed)/minf(5,a.start),0,1))
		f.power *= smoothstep(0,1,(a.end-f.age)/float(a.end-a.start-a.active))
		# Breakwater can absorb a hit during its windup.
		if f.id==R.CRAG and f.pose=="rush" and elapsed==-6:
			f.armor = true
		if elapsed>=0:
			f.armor = false
		if elapsed==0:
			sounds.append("bolt" if f.pose in SPECIAL else "swing")
			if f.pose=="cast" or (f.pose=="super" and R.DATA[f.id].ranged):
				launch(i)
			elif f.pose=="rise":
				f.vy = -14.0-a.strength*1.8
				f.vx = f.dir*(4+a.strength)
				match f.id:
					R.BRASS: f.vy += 4
					R.MAKO: f.vx *= 1.65
					R.TAIGA: f.vy -= 2
					R.SUMI: f.vx *= 0.4
					R.ZEPH: f.vy -= 2
					R.CRAG: f.vy += 3
					R.CORAL: f.vx *= 1.35
					R.LUMA: f.vx *= 0.55
					R.BRIAR: f.vx *= 1.25
					R.HEX: f.vy -= 1
				effect("dust",f.at(0,0),i)
		if f.pose=="rush" or (f.pose=="super" and not R.DATA[f.id].ranged):
			if f.pose=="rush":
				if f.id==R.MAKO and f.age<7:
					f.x -= f.dir*9
				if f.id==R.ZEPH and elapsed==-5:
					f.vy = -10
				if f.id==R.TAIGA and elapsed==-6:
					f.vy = -12
				if f.id==R.PEONY and elapsed==-3:
					f.vy = -7
			if elapsed>=-3 and elapsed<a.active:
				var speed = R.DATA[f.id].rush.speed if f.pose=="rush" else 19
				if f.id==R.HEX and f.pose=="rush":
					speed = 4 if elapsed in [4,5,6,7,8] else speed+4
				f.x += f.dir*speed
		elif f.pose=="attack" and not a.air and elapsed<0 and elapsed>=-4:
			f.x += f.dir*(a.strength+1)*2
	f.x += f.vx
	if f.y<0 or f.vy!=0:
		f.y += f.vy
		f.vy += 1.05
		if f.y>=0:
			f.y = 0
			f.vy = 0
			f.vx = 0
			effect("dust",f.at(0,0),i)
			if f.fall:
				f.pose = "down"
				f.fall = false
				f.stun = 26
				f.invul = 31
				f.age = 0
				sounds.append("land")
			elif f.pose=="attack":
				neutral(f)
	else:
		f.vx = move_toward(f.vx,0,1.45)

func launch(i):
	var f = fighters[i]
	var large = f.pose=="super"
	if not large:
		f.cast_streak += 1
	var profile = R.DATA[f.id].shot
	var count = 4 if large else (2 if f.id in [R.NYX,R.LUMA] else 1)
	if f.id==R.PEONY:
		count = 6 if large else 3
	if f.id==R.SUMI:
		count = 1
	if f.id==R.MAKO and large:
		count = 3
	for n in count:
		var at = f.at(200,-profile.height)
		if f.id==R.NYX:
			at.y += (n%2)*111
		var force = roundi(float(f.action.damage)/count)
		var delay = n*4
		var dy = 0.0
		if f.id==R.PEONY:
			dy = (n%3-1)*3.45
			delay = n/3*8
			at.y += (n%3-1)*35
		elif f.id==R.LUMA:
			dy = 1 if n%2 else -1
			at.y += dy*71
			delay = (n/2)*7+n%2*3
		elif f.id==R.MAKO:
			force = roundi(force*(0.58 if large else 0.62))
			at.y += n*38
		shots.append({"pos":at,"dir":f.dir,"owner":i,"large":large,"speed":profile.speed+f.action.strength*2,
			"damage":force,"delay":delay,"age":0,"last":n==count-1,"low":f.id in [R.RILL,R.CRAG],"dy":dy,
			"trail":[],"hit":false,"absorbs":int(f.id==R.SUMI),"size":64 if large else profile.size})

# The shot's current position and radius drive collision, lighting and drawing.
func travel(s,id):
	# Retain actual flight positions through bounces, returns and hit stop.
	if s.trail.size()>=9:
		s.trail.pop_front()
	s.trail.append(s.pos)
	s.age += 1
	match id:
		R.ZEPH:
			s.pos.y = -296+223*smoothstep(2,32,s.age)
		R.CORAL:
			s.size = minf(76,s.size+0.7)
			s.pos.y = -170-minf(226,s.age*s.age*0.066)
		R.CRAG:
			if s.age>23:
				effect("dust",s.pos,s.owner)
				return false
			if s.age%6==0:
				effect("dust",Vector2(s.pos.x,0),s.owner,8,0.58)
		R.LUMA:
			s.pos.y = -216+s.dy*71*cos(s.age*0.16)
		R.BRIAR:
			s.pos.y = -89-327*smoothstep(16,33,s.age)
			if s.age>16:
				s.speed = 7
		R.HEX:
			s.speed = 3 if s.age%8<4 else 21
			s.pos.y = -236+(1 if (s.age/8)%2 else -1)*37
		R.KITE: s.pos.y -= 3
		R.VEX: s.pos.y += 6*cos(s.age*0.14)
		R.MAKO:
			if s.age==24:
				s.dir *= -1
				s.hit = false
				if not s.large:
					s.damage = roundi(s.damage*0.72)
			s.pos.y -= 2.2*cos(s.age*TAU/46)
			if s.age>49:
				return false
		R.BRASS:
			if s.age<=19:
				s.pos.y += 2.6
				return true
			if s.age==20:
				effect("dust",Vector2(s.pos.x,0),s.owner)
				sounds.append("bolt")
			s.speed = 25
		R.PEONY:
			s.pos.y += s.dy
		R.VOLT:
			s.speed = minf(34,s.speed+1.05)
		R.SUMI:
			s.size = minf(125 if s.large else 83,s.size+1.4)
		R.REGENT:
			# Undertow dips near the floor before arcing back to chest height.
			s.pos.y = -214+128*sin(PI*minf(1,s.age/36.0))
		R.TAIGA:
			s.dy += 1.15
			s.pos.y += s.dy
			if s.pos.y>=-50:
				s.pos.y = -50
				s.dy = -17.5
				effect("dust",Vector2(s.pos.x,0),s.owner)
	s.pos.x += s.dir*s.speed
	return absf(s.pos.x-camera)<=980 and (id!=R.ROOK or s.age<=23)

# Share the cadence of multi-hit moves with the animation rig.
static func hit_count(id,move):
	match move:
		"rise": return R.DATA[id].rise_hits
		"rush": return R.DATA[id].rush.hits
		"super": return {R.BRASS:2,R.VOLT:7,R.TAIGA:3,R.REGENT:4,R.CORAL:6,R.CRAG:2,R.BRIAR:3,R.HEX:6}.get(id,5)
	return 1

func strike(i):
	var f = fighters[i]
	if f.action.is_empty() or f.pose=="cast" or (f.pose=="super" and R.DATA[f.id].ranged):
		return null
	var a = f.action
	var age = f.age-a.start
	if age<0 or age>=a.active:
		return null
	var count = hit_count(f.id,f.pose)
	var h = a.height
	var reach = a.reach
	if f.pose=="rise":
		h = 310+minf(86,age*11)
		reach = 137
	if f.pose=="rush" or f.pose=="super":
		var rush = R.DATA[f.id].rush
		h = rush.height
		reach = rush.reach
		if f.pose=="super":
			reach = maxi(reach,186)
		elif f.id==R.SUMI and a.get("counter",false):
			reach += 49
	# Place the follow-ups early enough to connect before the attacker
	# clears a standing rival. The rest of the arc can still catch a jump.
	var cadence = mini(a.active,6 if f.id==R.HEX else 8) if f.pose=="rise" else a.active
	var part = mini(count-1,floori(float(age*count)/cadence))
	if part==f.spent:
		return null
	var target = fighters[1-i]
	var dx = (target.x-f.x)*f.dir
	var overhead = a.air or (f.pose=="rush" and f.id in OVERHEAD_RUSH)
	var grab = a.move=="throw" or (f.pose=="rush" and f.id==R.BRASS)
	var radius = 112 if f.pose=="rise" else (80 if f.pose in SPECIAL else 42)
	if dx < -20 or dx > reach+64 or target.invul>0:
		return null
	if grab:
		if target.y<0 or target.stun>0:
			return null
	elif f.y-h-radius>target.y or f.y-h+radius<target.y-(244 if target.crouch else 370):
		return null
	f.spent = part
	f.connected = true
	var hit_at = f.at(minf(dx-28,reach),-h)
	var last = part==count-1
	var knock = last and (grab or f.pose in ["rise","super"] or (f.low and (a.move=="hk" or f.pose=="rush")))
	return [i,hit_at,roundi(float(a.damage)/count),f.low,overhead,grab,knock,f.pose in SPECIAL,last,false,f.pose=="super",f.pose=="rise"]

func contact(i,at,amount,low,overhead,grab,knock,special,last,shot=false,surge=false,rise=false):
	var f = fighters[i]
	var o = fighters[1-i]
	var dir = 1 if f.x<o.x else -1
	var guard = not grab and o.y==0 and (o.pose=="guard" or (o.pose=="ready" and o.blocking))
	guard = guard and (not low or o.crouch) and (not overhead or not o.crouch)
	# Still Water converts the first melee hit of the windup into a counter.
	if o.id==R.SUMI and o.pose=="rush" and o.age<10 and not grab and not shot:
		o.age = o.action.start-3
		o.invul = 8
		o.action.damage = 151
		o.action.counter = true
		o.callout = "Reversal"
		effect("guard",at,1-i)
		sounds.append("block")
		freeze = 5
		return
	if o.armor and not grab and not knock:
		o.armor = false
		o.hp = maxi(1,o.hp-roundi(amount*0.7))
		effect("guard",at,1-i)
		sounds.append("block")
		freeze = 4
		return
	neutral(o)
	o.age = 0
	o.x = clampf(o.x+dir*5,-840,840)
	o.vx = dir*(3 if not last else (7 if guard else 8+amount*0.032))
	o.reset = 92
	if guard:
		o.pose = "guard"
		o.stun = 10+mini(9,amount/16)
		o.hp = maxi(1,o.hp-(amount/8 if special else 0))
		effect("guard",at,1-i)
		sounds.append("block")
		freeze = 4
	else:
		var damage = maxi(1,roundi(amount*maxf(0.54,1.0-o.combo*0.07)))
		o.hp = maxi(0,o.hp-damage)
		if not o.combo:
			f.damage = 0
		f.damage += damage
		o.combo += 1
		f.total = o.combo
		f.longest = maxi(f.longest,o.combo)
		f.landed_rise = f.landed_rise or rise
		f.landed_grab = f.landed_grab or grab
		f.landed_surge = f.landed_surge or surge
		f.chain_time = 52
		o.crouch = false
		o.hit = 4
		o.impact_height = o.y-at.y
		o.pose = "hurt"
		# A light can cancel into a stronger attack, but leaves room to
		# block another jab even with no space for corner pushback.
		o.stun = 10 if not special and amount<50 else 14+mini(12,amount/10)
		if knock or o.y<0 or not o.hp:
			# A juggle can add hits without resetting the launch velocity.
			if not o.fall:
				o.vy = -13.5 if last else -4.0
			o.fall = true
			o.stun = 35
		freeze = 4+mini(5,amount/21) if last else 3
		impact_dir = dir
		impact_age = 0
		shake = minf(10,1.8+amount*0.051)
		var style = "grab" if grab else ("finish" if surge and last else "hit")
		effect(style,at,i,17 if last else 9,clampf(amount/100.0,0.55,1.32))
		sounds.append("heavy" if amount>80 else "hit")
	# Multi-hit specials split their meter gain across contacts. A Surge
	# cannot refill its own gauge, and its victim earns meter for damage.
	var weight = amount/100.0 if special else 1.0
	if not surge:
		f.meter = mini(100,f.meter+roundi((4 if guard else 9)*weight))
	o.meter = mini(100,o.meter+roundi((7 if guard else 12)*weight))

func projectiles():
	for s in shots.duplicate():
		if not shots.has(s):
			continue
		if s.delay>0:
			s.delay -= 1
			continue
		var o = fighters[1-s.owner]
		var id = fighters[s.owner].id
		if not travel(s,id):
			shots.erase(s)
			continue
		if s.hit or (id==R.BRASS and s.age<=5):
			continue
		for b in shots:
			if b.owner==s.owner or b.hit or b.delay>0 or s.pos.distance_to(b.pos)>=96:
				continue
			effect("guard",s.pos,s.owner)
			sounds.append("block")
			if s.absorbs and not b.large:
				s.absorbs -= 1
				shots.erase(b)
			elif b.absorbs and not s.large:
				b.absorbs -= 1
				shots.erase(s)
			else:
				if not b.large or s.large:
					shots.erase(b)
				if not s.large or b.large:
					shots.erase(s)
			break
		if o.id==R.LUMA and o.pose=="rush" and not s.large and o.age<o.action.start+5:
			continue
		if o.id==R.VOLT and o.pose=="rush" and o.age<o.action.start+o.action.active:
			continue
		var r = s.size if id>=R.MAKO else (87 if s.large or id==R.ROOK else 49)
		if not shots.has(s) or o.invul or absf(o.x-s.pos.x)>r+55:
			continue
		if s.pos.y-r>o.y or s.pos.y+r<o.y-(228 if o.crouch else 370):
			continue
		# Commit to a forward dash to swat ordinary shots. Melee and
		# Surges still catch the dash, and walking forward cannot deflect.
		if o.pose=="dash" and o.vx*o.dir>0 and not s.large:
			effect("guard",s.pos,1-s.owner)
			sounds.append("block")
			shots.erase(s)
			continue
		contact(s.owner,s.pos,s.damage,s.low,false,false,s.large and s.last,true,s.last,true,s.large)
		if id==R.MAKO and s.age<24:
			s.hit = true
		else:
			shots.erase(s)

func separate():
	var a = fighters[0]
	var b = fighters[1]
	# Once either player reaches the boundary, the other can close freely.
	a.x = clampf(a.x,-840,840)
	b.x = clampf(b.x,-840,840)
	var middle = (a.x+b.x)/2
	var gap = absf(a.x-b.x)
	var min_gap = 137 if absf(a.y-b.y)<156 else 0
	var dist = clampf(gap,min_gap,950)
	var side = 1 if a.x<=b.x else -1
	middle = clampf(middle,-840+dist/2,840-dist/2)
	a.x = middle-side*dist/2
	b.x = middle+side*dist/2
	camera = move_toward(camera,middle,17)
	camera = clampf(camera,middle-480+dist/2,middle+480-dist/2)

func step(inputs):
	sounds.clear()
	impact_age += 1
	shake *= 0.82
	flash = maxi(0,flash-1)
	for i in 2:
		control(fighters[i],inputs[i])
	if freeze>0:
		freeze -= 1
		return
	ticks += 1
	for e in effects.duplicate():
		e.life -= 1
		if e.life<=0:
			effects.erase(e)
	for i in 2:
		advance(i,inputs[i])
	separate()
	if winner>=0:
		return
	if not practice:
		left -= 1
	# Snapshot both active attacks before resolving damage to allow trades.
	var contacts = [strike(0),strike(1)]
	for c in contacts:
		if c!=null:
			contact.callv(c)
	projectiles()
	if practice:
		fighters[0].meter = 100
		for f in fighters:
			if not f.reset:
				f.hp = 1000
				f.red = 1000
		return
	var a = fighters[0]
	var b = fighters[1]
	if left<=0 or a.hp<=0 or b.hp<=0:
		winner = 2 if a.hp==b.hp else int(a.hp<b.hp)
		if winner<2:
			fighters[winner].wins += 1
		shots.clear()
		sounds.append("finish")
