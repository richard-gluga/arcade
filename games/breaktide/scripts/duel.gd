extends RefCounted

class Fighter:
	var id: int
	var box = Rect2()
	var x: float
	var y = 0.0
	var dir: int
	var hp = 1000
	var red = 1000.0
	var meter = 0
	var ultimate_used = false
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
	var tossed = false
	var low = false
	# Input on the current combat tick, independent of the blockstun pose.
	var reads = preload("reads.gd").new()
	var rewarded = false
	var links = 0
	var fan = false
	var reflect = 0
	var stock = false
	var salute = 0.0
	var grip = 0.0
	var carried = 0.0
	var turn = 0.0
	var roll = false
	var force = 0.0
	var tech = 0
	var parry = 0
	var recovery = 0
	var blocking = false
	var brace = 0.0
	var step_blend = 0.0
	var blend = 0.0
	var callout = ""
	var show = 0
	var total = 0
	var chain_time = 0
	var damage = 0
	var reset = 0
	var cast_streak = 0
	var heavy_streak = 0
	var bound = 0
	var curse = 0
	var ember = 0
	var copy_low = false
	var air_cast = false
	var crushed = false
	var cpu_time = 0
	var cpu_dir = 0
	var cpu_down = false

	func _init(index,side):
		id = index
		dir = side
		x = -side*300

	func guards(low,overhead,grab) -> bool:
		if grab or not blocking or y!=0 or pose not in ["ready","guard"]:
			return false
		return not overhead if crouch else not low

	func at(dx,dy) -> Vector2:
		return Vector2(x+dx*dir,y+dy)

const STILL = {"x":0,"down":false,"jump":false,"dash":0,"button":"","strength":1}
const R = preload("roster.gd")
const Ultimate = preload("ultimate.gd")
const Arts = preload("arts.gd")
const Styles = preload("styles.gd")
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
var fields = []
const Fields = preload("fields.gd")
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
const Schools = preload("schools.gd")
const Grapple = preload("grapple.gd")
var grapple
var final_scene
var contact_tick = -1
var punish = -1
var boss = false
var fury = false
var decree = 0
var mark = 0.0
var event_tick = -100
var event_x = 0.0
var practice = false
var difficulty = 1
var rng = RandomNumberGenerator.new()

func _init(a=0,b=1):
	fighters = [Fighter.new(a,1),Fighter.new(b,-1)]
	rng.seed = 3421 + a*R.COUNT+b

func effect(kind,at,who,life=18,scale=1.0):
	effects.append({"kind":kind,"at":at,"who":who,"life":life,"max":life,"size":scale,"dir":fighters[who].dir})

func cpu(i):
	if final_scene:
		if final_scene.side==i and difficulty>0:
			var pick = STILL.duplicate()
			match Ultimate.FINISH[final_scene.id][1]:
				"Down": pick.down = true
				"Forward": pick.x = final_scene.dir
				"Back": pick.x = -final_scene.dir
			return pick
		return STILL
	if grapple: return STILL
	var f = fighters[i]
	var o = fighters[1-i]
	var d = absf(o.x-f.x)
	var cmd = STILL.duplicate()
	if difficulty and not freeze and f.hp:
		if f.pose=="down" and f.stun==20 and d<340 and rng.randf()<0.28*difficulty:
			cmd.x = -f.dir if absf(f.x)<710 else f.dir
			cmd.button = "lk"
			return cmd
		if f.action.get("confirm",false) and f.age==f.action.start+f.action.active and rng.randf()<difficulty*0.37:
			cmd.button = Schools.BOOK[f.id][1]
			cmd.strength = int(not cmd.button.begins_with("l"))
			return cmd
		# A marked rival makes a close claw worth more than another pounce.
		# Commit on a punish or a confirmed hit, when the short reach is safe.
		if f.id==R.VEX and f.y==0 and difficulty==2 and d<238:
			if o.curse and f.pose=="ready" and not o.fall and o.y==0 and (o.stun or o.pose=="ready"):
				cmd.button = "mk"
				return cmd
			if f.connected and f.pose=="attack" and f.age==f.action.start+1 and o.pose=="hurt":
				cmd.button = "rise" if d<189 else "rush"
				return cmd
		# Heavy fighters have a short dash. Hold high once a column's
		# telegraph has been visible long enough to identify the target.
		if f.id in [R.BRASS,R.ROOK,R.CRAG,R.SUMI] and f.y==0 and f.pose in ["ready","guard"]:
			for z in fields:
				if z.id==R.LUMA and z.side!=i and z.age+z.wait>=12-3*difficulty and z.spent<0 and absf(z.x-f.x)<z.width+40:
					cmd.x = -f.dir
					return cmd
	if f.reads.respond(self,i,cmd): return cmd
	# Learn a repeated pattern from visible windups. Never inspect the
	# opponent's input buffer. The second beat can require a guard switch.
	if difficulty>0 and o.heavy_streak>=4-difficulty and Styles.signature(o) and f.pose in ["ready","guard"] and f.y==0:
		var age = o.age-o.action.start
		if o.age>=10-2*difficulty and age<o.action.active and d<o.action.reach+108:
			if o.id==R.TAIGA:
				cmd.jump = true
			else:
				cmd.x = -f.dir
				cmd.down = Styles.guard_type(o.id,Styles.beat(o.id,age+1))=="low"
			f.cpu_time = 1
			return cmd
	f.cpu_time -= 1
	if f.cpu_time<=0:
		f.cpu_time = rng.randi_range(10,21)-difficulty*3
		var chance = rng.randf()
		f.cpu_down = false
		f.cpu_dir = 0
		var alarm = o.pose=="attack" or o.pose=="rush" or o.pose=="rise"
		var hazard = null
		for z in fields:
			var approach = 0
			if difficulty==2 and z.id in [R.CRAG,R.RILL]:
				approach = z.dir*minf(108,absf(f.x-z.x))
			if z.side!=i and not z.spent_all and z.age>=-14 and absf(z.x+approach-f.x)<z.width+92:
				hazard = z
		if o.pose=="cast" and o.action.rule not in ["","pool"] and d<=o.action.reach+145:
			alarm = true
		for s in shots:
			if s.owner!=i and absf(s.pos.x-f.x)<380:
				alarm = true
		if f.pose=="ready" and f.hp<=550 and Ultimate.eligible(self,f) and not alarm and chance<0.29:
			var kit = Ultimate.BOOK[f.id]
			if d<kit[4]+kit[6]+26 and o.y==0:
				cmd.button = "ultimate"
				return cmd
		# Meet an airborne approach after takeoff. A feint from outside
		# this range can bait the launch.
		var diving = o.y<0 and o.pose in ["cast","rush"] and o.age>=7
		if difficulty==2 and diving and f.pose=="ready" and f.y==0 and d<325 and chance<0.6:
			cmd.button = "rise"
		elif difficulty==2 and f.pose=="ready" and d<234 and o.y<-74 and o.vy>=0 and chance<0.38:
			cmd.button = "rise"
		elif hazard and chance<(0.71 if difficulty==2 else 0.22+0.16*difficulty):
			f.cpu_time = 13
			f.cpu_dir = -f.dir
			f.cpu_down = hazard.low
			if hazard.low and hazard.age<0 and chance<0.21:
				cmd.jump = true
				f.cpu_dir = f.dir
		elif alarm and o.action.get("rule","") in ["grab","suplex"] and o.age>=6 and chance<0.26*difficulty:
			cmd.jump = true
		# Adapt to repeated zoning with the same dash available to players.
		elif difficulty>0 and o.cast_streak>=2 and f.pose=="ready" and f.y==0 and chance<0.44*difficulty:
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
		elif difficulty==2 and f.id in [R.MAKO,R.HEX] and d<215 and o.y==0 and f.pose=="ready" and not o.action.is_empty() and o.age>=o.action.start+o.action.active and o.action.end-o.age>=6:
			cmd.button = "lp" if d>183 or f.id==R.HEX else "lk"
			cmd.strength = 0
		elif alarm and chance<0.21+0.29*difficulty:
			f.cpu_dir = -f.dir
			f.cpu_down = o.low or (o.y==0 and rng.randf()<0.35)
			if difficulty>0 and Styles.signature(o):
				f.cpu_down = o.low
				if o.id==R.TAIGA and d<211:
					cmd.jump = true
			if difficulty==2 and o.age>=6:
				if (o.pose=="rush" and o.id in OVERHEAD_RUSH) or o.action.get("rule","") in ["over","dive","vault"]:
					f.cpu_down = false
			f.cpu_time = 16
		elif d>310:
			f.cpu_dir = f.dir
			if difficulty>0 and f.id in [R.CORAL,R.HEX] and d>450 and chance<0.26:
				cmd.dash = f.dir
			elif f.id in [R.BRASS,R.TAIGA,R.CRAG] and d>465 and chance<0.20:
				cmd.dash = f.dir
			elif f.id in [R.SUMI,R.PEONY,R.LUMA] and d>480 and chance<0.09:
				cmd.button = "cast"
			elif chance<0.16:
				cmd.jump = true
			elif chance<(0.41 if f.id==R.LUMA else 0.31) and Arts.in_range(f.id,d):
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
			var kit = Styles.BOOK[f.id]
			var choices = ["lp","mp","lk","rise","mk","throw"] if d<180 else ["hk","mk","rush","cast"]
			if d<kit.stats[4]+64+kit.travel:
				choices.append("hp")
			choices.append(kit.follow)
			if not Arts.in_range(f.id,d):
				while "cast" in choices:
					choices.erase("cast")
			if f.id==R.VEX and o.curse:
				choices.append_array(["mk","hk"])
			elif f.id in [R.ROOK,R.TAIGA] and d<210 and o.pose=="ready":
				choices.append("cast" if f.id==R.ROOK else "hk")
			elif f.id in [R.BRASS,R.REGENT,R.BRIAR,R.LUMA] and d>220:
				choices.append_array(["mp","hk"])
			elif difficulty>0 and f.id==R.CORAL:
				# Stay in boxing range for the launcher. Use the pool to
				# protect the approach when punches would fall short.
				if d<=234:
					choices.append_array(["mp","hp","hk","rise"])
				else:
					choices = ["rush","cast","rush","cast","hk"]
			elif difficulty>0 and f.id==R.HEX and d<242:
				choices.append_array(["hp","hk"])
			elif f.id==R.FLINT and f.ember:
				choices.append("cast")
			cmd.button = choices[rng.randi()%choices.size()]
			f.cpu_down = rng.randf()<0.29 and cmd.button!="hp"
			cmd.strength = rng.randi_range(0,2)
	if f.id==R.ZEPH and f.y<-110 and not f.air_cast and d>202 and d<380 and f.vy>0:
		cmd.button = "cast"
	elif f.id==R.KITE and f.pose=="cast" and f.connected and f.y<0:
		cmd.button = "mk"
	elif f.y<0 and d<245 and f.vy>0:
		cmd.button = "hk"
	if f.connected and difficulty>0 and f.age==f.action.start+2 and f.pose=="attack" and rng.randf()<difficulty*0.32:
		cmd.button = Styles.BOOK[f.id].follow
		if f.id in [R.PEONY,R.MAKO,R.BRASS] and d<245:
			cmd.button = "rise"
		elif f.id in [R.HEX,R.CORAL] and d>216:
			cmd.button = "rush"
		elif f.id==R.CORAL and f.action.rule=="float" and o.y<0:
			cmd.button = "rise"
	# Follow through on a defensive read between hits of a flurry. Height
	# still depends on the CPU's current read of the attack.
	cmd.x = -f.dir if f.pose=="guard" and f.stun>1 else f.cpu_dir
	cmd.down = f.cpu_down
	return cmd

# Snapshot side and character before trades, cancels or reflections change the action.
func cue(side,move,windup=false):
	var left_side = fighters[side].x < fighters[1-side].x
	sounds.append({"side":side,"id":fighters[side].id,"move":move,"windup":windup,
		"bus":&"Left" if left_side else &"Right"})

func begin(f,cmd):
	var move = cmd.button
	var linked = Schools.link(f,move)
	var strength = cmd.strength
	var aerial = f.y<0 or f.vy<0
	if move=="ultimate" and not Ultimate.eligible(self,f):
		f.delay = 0
		f.queued = {}
		return
	if move=="super" and f.meter<100:
		return
	if move in SPECIAL and aerial:
		if move!="cast" or f.id!=R.ZEPH or f.air_cast:
			return
		f.air_cast = true
	if move=="throw" and aerial:
		return
	if move!="cast":
		f.cast_streak = 0
	var stats = NORMAL.get(move,[]).duplicate()
	var signature = move=="hp" and not aerial and not f.crouch
	f.heavy_streak = f.heavy_streak+1 if signature else 0
	f.low = f.crouch and move in ["lk","mk","hk"]
	f.reads.observe(move,ticks)
	f.armor = false
	f.connected = false
	f.spent = -1
	f.age = 0
	f.pose = "attack"
	f.power = 0.0
	f.queued = {}
	f.delay = 0
	if move=="ultimate":
		Ultimate.begin(self,f)
		return
	if move in SPECIAL:
		f.crouch = false
		f.pose = move
		f.show = 66
		f.callout = R.DATA[f.id].moves[SPECIAL.find(move)]
		match move:
			"cast":
				stats = [11+strength*2,3,20+strength*3,80+strength*12,205,250]
				if f.id==R.SUMI:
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
				sounds.append("charge")
		if move!="super":
			f.meter = mini(100,f.meter+4)
	elif signature:
		var kit = Styles.BOOK[f.id]
		stats = kit.stats.duplicate()
		f.callout = kit.name
		f.show = 44
		f.low = kit.get("low",false)
	else:
		if f.crouch:
			stats[5] = 56 if f.low else 161
			stats[4] += 8
		if aerial:
			stats[5] = 92 if move.ends_with("k") else 177
			stats[1] += 6
			stats[4] -= 21
		if move!="throw":
			var kit = Styles.BOOK[f.id]
			var change = kit.feet if move.ends_with("k") else kit.hands
			stats[0] += change[0]
			stats[3] += change[1]
			stats[4] += change[2]
		elif f.id in [R.ROOK,R.BRASS,R.CRAG]:
			stats[0] += 1
		if f.id==R.TAIGA and move=="throw":
			stats[3] += 31
			stats[4] += 28
	if signature or move in SPECIAL:
		cue(fighters.find(f),"signature" if signature else move,true)
	var form = Arts.get_move(f,move,aerial)
	var rule = ""
	if not form.is_empty():
		stats = form.slice(1,7)
		rule = form[8] if form.size()>8 else ""
		f.low = rule in ["low","trip","pull_low","mix"]
		if move in SPECIAL and move!="super":
			stats[3] += (strength-1)*8
			stats[0] += strength-1
	if f.id==R.HEX and move in ["lp","mp","hp","lk","mk","hk"]:
		f.copy_low = move.ends_with("k")
	if move=="cast":
		f.cast_streak += 1
	var projectile = (move=="cast" and R.DATA[f.id].has("shot")) or (move=="super" and R.DATA[f.id].ranged)
	# Repeated zoning leaves a longer punish window. Moving
	# away or mixing in a different attack restores normal timing.
	if (rule=="pool" or R.DATA[f.id].has("shot")) and move=="cast" and f.cast_streak>=2:
		stats[2] += mini(12,5*(f.cast_streak-1))
	f.action = {"projectile":projectile,"tech":form[0] if form else "","travel":form[7] if form else 0,
		"rule":rule,"count":form[9] if form.size()>9 else 1,"move":move,"signature":signature,"start":stats[0],"active":stats[1],"end":stats[0]+stats[1]+stats[2],
		"damage":roundi(stats[3]*R.DATA[f.id].might),"reach":stats[4],"height":stats[5],"strength":strength,"air":aerial}
	Schools.prepare(f,linked)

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
	if f.action.move=="ultimate":
		return false
	if next=="ultimate":
		return f.pose=="attack" and f.age<=3 and f.action.move in ["mp","mk"] and Ultimate.eligible(self,f)
	# Two-button chords tolerate a small roll across adjacent frames.
	if f.pose=="attack" and f.age<=3:
		if next=="throw" and f.action.move in ["lp","lk"]:
			return true
		if next=="super" and f.action.move in ["hp","hk"]:
			return true
	if not f.connected:
		return false
	if Schools.link(f,next): return true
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
	if not other.combo: f.rewarded = false
	if f.id==R.CORAL and cmd.get("tap",0):
		for z in fields:
			if z.side==i and not z.large: z.drift = cmd.tap*9.0
	f.reflect = maxi(0,f.reflect-1)
	f.bound = maxi(0,f.bound-1)
	f.curse = maxi(0,f.curse-1)
	f.ember = maxi(0,f.ember-1)
	f.tech = maxi(0,f.tech-1)
	f.parry = maxi(0,f.parry-1)
	f.recovery = maxi(0,f.recovery-1)
	if cmd.button=="throw" and f.y==0 and f.pose=="ready":
		f.tech = 8
	if f.pose=="ready" and f.y==0 and cmd.get("tap",0)==f.dir and not cmd.dash and not cmd.jump and not cmd.button and not f.recovery:
		f.parry = 3
		f.recovery = 26
	if f.pose!="down": f.roll = false
	if f.pose=="down" and f.hp and not f.roll and f.stun>10 and not f.bound and cmd.x and cmd.button in ["lk","mk","hk"]:
		f.roll = true
		f.vx = cmd.x*14.0
		f.stun = mini(10,f.stun)
		f.invul = f.stun+2
		f.delay = 0
		f.queued = {}
		f.callout = "Quick roll"
		f.show = 24
		effect("dust",f.at(0,0),i)
	if f.y==0:
		f.air_cast = false
	f.hit = maxi(0,f.hit-1)
	f.invul = maxi(0,f.invul-1)
	f.show = maxi(0,f.show-1)
	f.chain_time = maxi(0,f.chain_time-1)
	f.reset = maxi(0,f.reset-1)
	f.red = move_toward(f.red,f.hp,6)
	f.walk = 0
	if f.pose=="ready" and f.age>=60:
		f.cast_streak = 0
		f.heavy_streak = 0
	if f.pose=="down" and not f.hp and not practice:
		return
	if f.stun>0:
		f.stun -= 1
		if f.stun<=0 and not f.fall:
			neutral(f)
			f.combo = 0
	elif not f.action.is_empty() and f.age>=f.action.end:
		neutral(f)
	elif f.pose=="dash" and f.age>=11:
		neutral(f)
	if Arts.cancel(f,cmd):
		neutral(f)
	if f.pose=="ready":
		if f.y==0:
			f.dir = 1 if other.x>=f.x else -1
			f.crouch = cmd.down
			if f.jump_delay>0 and not f.bound:
				f.vy = -Styles.BOOK[f.id].jump
				f.vx = cmd.x*R.DATA[f.id].speed*1.45
				f.crouch = false
				f.jump_delay = 0
				effect("dust",f.at(0,0),i)
				sounds.append("jump")
			elif cmd.dash and f.delay==0 and not f.bound:
				f.pose = "dash"
				f.age = 0
				f.vx = cmd.dash*Styles.BOOK[f.id].dash
				f.invul = 4 if cmd.dash!=f.dir else 0
				effect("dust",f.at(0,0),i)
				sounds.append("swing")
			elif not f.crouch and not cmd.get("anchor",false):
				f.walk = cmd.x*f.dir
				if f.walk>0:
					f.x += cmd.x*R.DATA[f.id].speed
	if f.delay>0 and (f.pose=="ready" or can_cancel(f)):
		begin(f,f.queued)
	f.delay = maxi(0,f.delay-1)
	f.jump_delay = maxi(0,f.jump_delay-1)
	if not f.action.is_empty():
		var a = f.action
		var elapsed = f.age-a.start
		f.power = smoothstep(0,1,clampf(1+minf(0,elapsed)/minf(5,a.start),0,1))
		f.power *= smoothstep(0,1,(a.end-f.age)/float(a.end-a.start-a.active))
		# Breakwater can absorb a hit during its windup.
		if f.id==R.CRAG and ((f.pose=="rush" and elapsed==-6) or (a.signature and elapsed==-9)):
			f.armor = true
		if elapsed>=0:
			f.armor = false
		if elapsed==0:
			if a.signature or f.pose in SPECIAL:
				cue(i,"signature" if a.signature else f.pose)
			else:
				sounds.append("swing")
			if a.rule=="pool":
				Fields.place(self,i)
			elif a.projectile:
				launch(i)
			elif f.pose=="rise" and f.id not in Styles.PLANTED:
				f.vy = -14.0-a.strength*1.8
				f.vx = f.dir*(4+a.strength)
				match f.id:
					R.MAKO: f.vx *= 1.65
					R.TAIGA: f.vy -= 2
					R.ZEPH: f.vy -= 2
					R.CORAL: f.vx *= 1.35
					R.BRIAR: f.vx *= 1.25
					R.HEX: f.vy -= 1
				effect("dust",f.at(0,0),i)
		elif a.signature and elapsed>0 and elapsed<a.active and Styles.beat(f.id,elapsed)!=Styles.beat(f.id,elapsed-1):
			cue(i,"follow")
		if a.tech!="":
			Arts.step(self,i,f,other,elapsed)
		elif f.pose=="rush":
			if f.id==R.MAKO and f.age<7:
				f.x -= f.dir*9
			if f.id==R.ZEPH and elapsed==-5:
				f.vy = -10
			if f.id==R.TAIGA and elapsed==-6:
				f.vy = -12
			if f.id==R.PEONY and elapsed==-3:
				f.vy = -7
			if elapsed>=-3 and elapsed<a.active:
				var speed = R.DATA[f.id].rush.speed
				if f.id==R.HEX:
					speed = 4 if elapsed in [4,5,6,7,8] else speed+4
				f.x += f.dir*speed
		elif a.signature:
			Styles.shift(f,elapsed)
			f.low = Styles.guard_type(f.id,Styles.beat(f.id,elapsed))=="low"
		elif f.pose=="attack" and not a.air and elapsed<0 and elapsed>=-4:
			f.x += f.dir*(a.strength+1)*2
	f.x += f.vx
	if f.crushed and f.age==9:
		f.vy = 19
		f.vx = -f.dir*5
	if f.y<0 or f.vy!=0:
		f.y += f.vy
		f.vy += 1.05
		if f.y>=0:
			f.y = 0
			f.vy = 0
			f.vx = 0
			effect("dust",f.at(0,0),i)
			if f.fan:
				f.fan = false
				if not f.fall and f.pose!="hurt":
					neutral(f)
					begin(f,{"button":"cast","strength":1})
			if f.fall:
				if f.crushed:
					shake = 9
					effect("dust",f.at(0,0),i,20,1.8)
					f.crushed = false
				event_tick = ticks
				event_x = f.x
				f.tossed = false
				f.pose = "down"
				f.fall = false
				f.stun = 26
				f.invul = 31
				f.age = 0
				sounds.append("land")
			elif f.pose=="attack" and f.action.get("air",false):
				neutral(f)
	else:
		f.vx = move_toward(f.vx,0,1.45)

# A nearby windup plants the defender's feet. The actual block always
# checks live input at contact, even for a late or returning projectile.
static func grab_move(o):
	var a = o.action
	return not a.is_empty() and (a.rule in ["grab","suplex"] or a.move=="throw" or (a.signature and Styles.BOOK[o.id].get("grab",false)) or (o.pose=="rush" and o.id==R.BRASS))

func pressure(i):
	var f = fighters[i]
	var o = fighters[1-i]
	var a = o.action
	if not a.is_empty() and not grab_move(o) and o.age<a.start+a.active and not a.projectile and a.rule!="pool":
		var reach = a.reach+64+maxi(0,a.travel)
		if o.pose=="rush":
			reach = R.DATA[o.id].rush.reach+144
		elif a.signature:
			reach += Styles.BOOK[o.id].travel
		if absf(o.x-f.x)<=reach:
			return true
	for s in shots:
		if s.owner!=i and s.delay<=0 and not s.hit and absf(s.pos.x-f.x)<=s.size+183:
			return true
	for z in fields:
		if z.side!=i and not z.spent_all and z.age>=-12 and absf(z.x-f.x)<=z.width+103:
			return true
	return false

func defend(i,cmd):
	var f = fighters[i]
	var o = fighters[1-i]
	f.blocking = false
	if f.pose in ["ready","guard"] and f.y==0 and f.vy==0:
		# Resolve the side after both fighters move, including blinks, jumps
		# and cross-ups during blockstun. Down alone is just a crouch.
		f.dir = 1 if o.x>=f.x else -1
		f.crouch = cmd.down
		f.blocking = cmd.x == -f.dir
	if f.walk<0:
		if f.blocking and pressure(i):
			f.walk = 0
		else:
			f.x += cmd.x*R.DATA[f.id].speed*0.78
	var planted = f.blocking and not f.walk
	f.brace = move_toward(f.brace,float(planted),0.36)
	f.step_blend = move_toward(f.step_blend,absf(f.walk),0.22)
	f.blend = move_toward(f.blend,float(f.crouch),0.32)
	f.wind = move_toward(f.wind,minf(1,absf(f.vx)/13+absf(f.walk)*0.34),0.15)

func launch(i):
	var f = fighters[i]
	var large = f.pose=="super"
	var hot = f.id==R.FLINT and not large and f.ember>0
	if hot:
		f.ember = 0
		f.callout = "White Heat"
	var profile = R.DATA[f.id].shot
	var count = hit_count(f.id,"super") if large else (3 if f.id==R.PEONY else 1)
	for n in count:
		var at = f.at(200,-profile.height)
		var force = roundi(float(f.action.damage)/count)
		if hot: force += 20
		var delay = n*4
		var dy = 0.0
		if f.id==R.PEONY:
			dy = (n%3-1)*3.45
			delay = n/3*8
			at.y += (n%3-1)*35
		elif f.id==R.MAKO:
			force = roundi(force*(0.58 if large else 0.62))
			at.y += n*38
		shots.append({"pos":at,"dir":f.dir,"owner":i,"large":large,"speed":profile.speed+f.action.strength*2+(6 if hot else 0),
			"damage":force,"delay":delay,"age":0,"last":n==count-1,"low":false,"dy":dy,
			"trail":[],"hit":false,"absorbs":int(f.id==R.SUMI or hot),"size":64 if large or hot else profile.size})

# The shot's current position and radius drive collision, lighting and drawing.
func travel(s,id):
	# Retain actual flight positions through bounces, returns and hit stop.
	if s.trail.size()>=9:
		s.trail.pop_front()
	s.trail.append(s.pos)
	s.age += 1
	match id:
		R.MAKO:
			if s.age==24:
				if s.last:
					cue(s.owner,"follow")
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
				cue(s.owner,"follow")
			s.speed = 25
		R.PEONY:
			s.pos.y += s.dy
		R.SUMI:
			s.size = minf(125 if s.large else 83,s.size+1.4)
		R.TAIGA:
			s.dy += 1.15
			s.pos.y += s.dy
			if s.pos.y>=-50:
				s.pos.y = -50
				s.dy = -17.5
				cue(s.owner,"follow")
				effect("dust",Vector2(s.pos.x,0),s.owner)
	s.pos.x += s.dir*s.speed
	return absf(s.pos.x-camera)<=980

# Share the cadence of multi-hit moves with the animation rig.
static func hit_count(id,move):
	match move:
		"rise": return R.DATA[id].rise_hits
		"rush": return R.DATA[id].rush.hits
		"super": return {R.FLINT:4,R.MAKO:3,R.PEONY:6}.get(id,1)
	return 1

static func body_height(f,overhead=false):
	var low = f.crouch or (f.id==R.RILL and Styles.signature(f) and f.age>=5)
	return 244 if low and not overhead else 370

func shot_radius(s):
	return s.size if fighters[s.owner].id>=R.MAKO else (87 if s.large else 49)

func strike(i):
	var f = fighters[i]
	f.box = Rect2()
	if f.action.is_empty() or f.action.rule=="pool" or f.action.projectile:
		return null
	var a = f.action
	var age = f.age-a.start
	if age<0 or age>=a.active:
		return null
	var count = a.count if a.tech else hit_count(f.id,f.pose)
	var h = a.height
	var reach = a.reach
	if f.pose=="rise":
		h = 310+minf(86,age*11)
		reach = 166 if f.id in Styles.PLANTED else 137
	if f.pose=="rush":
		var rush = R.DATA[f.id].rush
		h = rush.height
		reach = rush.reach
		if f.id==R.SUMI and a.get("counter",false):
			reach += 49
	# Place the follow-ups early enough to connect before the attacker
	# clears a standing rival. The rest of the arc can still catch a jump.
	var cadence = mini(a.active,6 if f.id==R.HEX else 8) if f.pose=="rise" else a.active
	var part = mini(count-1,floori(float(age*count)/cadence))
	if a.signature:
		count = Styles.BOOK[f.id].get("hits",1)
		part = Styles.beat(f.id,age)
		if f.id==R.HEX and age>=4 and age<11:
			return null
		h = Styles.height(f.id,part)
	if part==f.spent:
		return null
	var target = fighters[1-i]
	var dx = (target.x-f.x)*f.dir
	var overhead = a.rule=="over" or (a.rule=="mix" and part>0) or a.rule=="dive" or a.air or (f.pose=="rush" and f.id in OVERHEAD_RUSH)
	if a.signature:
		overhead = Styles.guard_type(f.id,part)=="high"
	var grab = grab_move(f)
	var radius = 112 if f.pose=="rise" else (80 if f.pose in SPECIAL else 42)
	if practice:
		f.box = Rect2(Vector2(minf(f.x,f.x+reach*f.dir),f.y-h-radius),Vector2(reach,radius*2))
	if dx < -20 or dx > reach+64 or target.invul>0:
		return null
	if grab:
		if target.y<0 or (target.stun>0 and not a.get("link",false)):
			return null
	else:
		# An overhead travels down through a crouch. Straight head-height
		# strikes can still pass harmlessly over a ducking fighter.
		var ducking = body_height(target)==244
		var top = target.y-body_height(target,overhead)
		if f.y-h-radius>target.y or f.y-h+radius<top:
			return null
		if overhead and ducking:
			h = minf(h,f.y-target.y+232)
	f.spent = part
	f.connected = true
	var hit_at = f.at(minf(dx-28,reach),-h)
	var last = part==count-1
	if a.move=="ultimate":
		return [i,hit_at,50,f.low,overhead,false,true,false,true,false,false,false,-1,"ultimate"]
	var knock = last and (a.rule in ["lift","trip","float"] or (a.signature and Styles.BOOK[f.id].get("down",false)) or grab or f.pose in ["rise","super"] or (f.low and (a.move=="hk" or f.pose=="rush")))
	return [i,hit_at,roundi(float(a.damage)/count),f.low and not overhead,overhead,grab,knock,f.pose in SPECIAL,last,false,f.pose=="super",f.pose=="rise",f.id if a.signature else -1,a.rule]

func contact(i,at,amount,low,overhead,grab,knock,special,last,shot=false,surge=false,rise=false,signature=-1,rule=""):
	var f = fighters[i]
	var o = fighters[1-i]
	var dir = 1 if f.x<o.x else -1
	if grab and f.action.get("move","")=="throw" and o.tech>0 and o.pose in ["ready","attack"] and o.action.get("move","throw")=="throw":
		for actor in [f,o]:
			neutral(actor)
			actor.tech = 0
			actor.vx = -actor.dir*16
			actor.callout = "Throw break"
			actor.show = 32
			actor.invul = 7
		effect("guard",at,1-i)
		freeze = 6
		sounds.append("block")
		return
	if o.parry and o.pose=="ready" and o.y==0 and not grab and not shot and not surge and rule!="ultimate" and low==o.crouch:
		o.parry = 0
		if o.id==R.SUMI: o.stock = true
		o.meter = mini(100,o.meter+15)
		o.callout = "Perfect parry"
		o.show = 36
		o.invul = 9
		neutral(f)
		f.pose = "hurt"
		f.stun = 17
		f.impact_height = 230
		f.vx = -dir*2
		effect("guard",at,1-i,19,1.6)
		freeze = 7
		sounds.append("block")
		return
	if o.id==R.SUMI and o.action.get("move")=="ultimate" and o.age>=5 and o.age<=10 and not grab and not shot and rule!="ultimate":
		final_scene = Ultimate.new(self,1-i)
		sounds.append("block")
		return
	var guard = o.guards(low,overhead,grab)
	# Still Water converts the first melee hit of the windup into a counter.
	if o.id==R.SUMI and o.pose=="rush" and o.age<10 and not grab and not shot:
		o.age = o.action.start-3
		o.invul = 8
		o.action.damage = 151
		o.action.counter = true
		o.stock = true
		o.callout = "Reversal"
		effect("guard",at,1-i)
		sounds.append("block")
		freeze = 5
		return
	if rule=="ultimate" and not guard:
		final_scene = Ultimate.new(self,i)
		return
	if o.armor and not grab and not knock:
		o.armor = false
		o.hp = maxi(1,o.hp-roundi(amount*0.7))
		effect("guard",at,1-i)
		sounds.append("block")
		freeze = 4
		return
	contact_tick = ticks
	if not guard and o.action and o.age>=o.action.start+o.action.active: punish = i
	neutral(o)
	o.age = 0
	o.x = clampf(o.x+dir*5,-840,840)
	o.vx = dir*(3 if not last else (7 if guard else 8+amount*0.032))
	o.reset = 92
	if guard:
		o.pose = "guard"
		o.brace = 1.0
		o.stun = 10+mini(9,amount/16)
		o.hp = maxi(1,o.hp-(amount/8 if special else 0))
		effect("guard",at,1-i)
		sounds.append("block")
		freeze = 4
	else:
		var damage = amount if rule=="payoff" else maxi(1,roundi(amount*maxf(0.54,1.0-o.combo*0.07)))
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
		o.blocking = false
		o.brace = 0.0
		o.crouch = false
		o.hit = 4
		o.force = clampf(amount/120.0,0.24,1.4)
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
		sounds.append("grab" if grab else ("heavy" if amount>80 or (surge and last) else "hit"))
		if grab and f.action.get("move")=="throw" and f.hp and o.hp:
			grapple = Grapple.new(self,i)
		if last and (special or signature>=0):
			cue(i,"impact")
	# Multi-hit specials split their meter gain across contacts. A Surge
	# cannot refill its own gauge, and its victim earns meter for damage.
	var weight = amount/100.0 if special else 1.0
	if signature>=0:
		weight = 1.0/Styles.BOOK[signature].get("hits",1)
	if not surge and rule not in ["ultimate","payoff"]:
		f.meter = mini(100,f.meter+roundi((4 if guard else 9)*weight))
	o.meter = mini(100,o.meter+(25 if rule=="payoff" else roundi((7 if guard else 12)*weight)))

	if not guard and rule and last and f.hp>0:
		if rule=="grab" and f.id==R.ROOK:
			o.crushed = true
			o.vx = -dir*3
			o.vy = -19
		Arts.reward(rule,f,o,dir)
	if not guard and signature>=0 and last and f.hp>0:
		Styles.payoff(signature,f,o,dir)
	if not guard and not shot and f.hp and rule!="payoff": Schools.hit(self,i,last)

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
		if not shots.has(s):
			continue
		if not s.large and Styles.shot_dodge(o):
			continue
		if o.id==R.SUMI and (o.reflect or (Styles.signature(o) and o.age>=3 and o.age<o.action.start)) and not s.large:
			var distance = (s.pos.x-o.x)*o.dir
			if distance>=0 and distance<205 and s.dir==-o.dir and not s.get("mirrored",false):
				s.owner = 1-s.owner
				s.dir = o.dir
				s.mirrored = true
				s.speed = 19
				s.age = 0
				s.absorbs = 0
				s.low = false
				s.trail.clear()
				o.callout = "Reflected"
				cue(s.owner,"follow")
				effect("guard",s.pos,s.owner)
				sounds.append("block")
				continue
		if o.id==R.LUMA and o.pose=="rush" and not s.large and o.age<o.action.start+5:
			continue
		if o.id==R.VOLT and o.pose=="rush" and o.age<o.action.start+o.action.active:
			continue
		var r = shot_radius(s)
		if o.invul or absf(o.x-s.pos.x)>r+55:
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
	var lifting = (a.tossed and a.vy<0) or (b.tossed and b.vy<0)
	var min_gap = 137 if absf(a.y-b.y)<156 and not lifting else 0
	var dist = clampf(gap,min_gap,950)
	var side = 1 if a.x<=b.x else -1
	if a.tossed or b.tossed:
		if a.tossed or Styles.signature(a):
			a.dir = side
		if b.tossed or Styles.signature(b):
			b.dir = -side
	middle = clampf(middle,-840+dist/2,840-dist/2)
	a.x = middle-side*dist/2
	b.x = middle+side*dist/2
	camera = move_toward(camera,middle,17)
	camera = clampf(camera,middle-480+dist/2,middle+480-dist/2)

# The final arena locks a target before dropping a crown. Retreat out of
# the marked strip or stand-block. The boss cannot target a prone player.
func throne():
	var king = fighters[1]
	var hero = fighters[0]
	if not fury and king.hp<=500 and king.hp>0:
		fury = true
		king.callout = "Last decree"
		king.show = 70
		event_tick = ticks
		event_x = king.x
		cue(1,"super")
		decree = 91
	if not fury or king.hp<=0 or not hero.hp: return
	if decree==48:
		if hero.fall or hero.pose=="down": return
		mark = hero.x
		sounds.append("charge")
	if decree==1:
		effect("finish",Vector2(mark,-55),1,20,1.3)
		sounds.append("heavy")
		if not hero.invul and absf(hero.x-mark)<117 and hero.pose!="down":
			contact(1,hero.at(0,-224),64,false,true,false,false,true,true,true)
	decree -= 1
	if decree<=0: decree = 197

func step(inputs):
	sounds.clear()
	if final_scene:
		ticks += 1
		final_scene.advance(self,inputs[final_scene.side])
		return
	impact_age += 1
	shake *= 0.82
	flash = maxi(0,flash-1)
	if grapple:
		if freeze: freeze -= 1
		else:
			ticks += 1
			grapple.step(self)
			if not grapple and not practice: resolve_round()
		return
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
	for i in 2:
		defend(i,inputs[i])
	separate()
	if winner>=0:
		return
	if not practice:
		left -= 1
	# Snapshot both active attacks before resolving damage to allow trades.
	var contacts = [strike(0),strike(1)]
	if contacts[0]!=null and contacts[1]!=null and fighters[0].action.move=="throw" and fighters[1].action.move=="throw":
		contacts[1] = null
	if contacts[0]!=null and contacts[1]!=null:
		for i in 2:
			if fighters[i].action.move=="throw": contacts[i] = null
		# A simultaneous strike interrupts the opener. Two Ultimates clash
		# without privileging either player or starting competing scenes.
		for i in 2:
			if fighters[i].action.move=="ultimate":
				contacts[i] = null
		if contacts==[null,null]:
			effect("guard",fighters[0].at(120,-224),0)
			sounds.append("block")
			freeze = 7
	for c in contacts:
		if c!=null:
			contact.callv(c)
	if final_scene or grapple:
		return
	projectiles()
	if fields:
		Fields.advance(self)
	if boss: throne()
	if practice:
		fighters[0].meter = 100
		for f in fighters:
			if not f.reset:
				f.hp = 1000
				f.red = 1000
		return
	resolve_round()

func resolve_round():
	var a = fighters[0]
	var b = fighters[1]
	if left<=0 or a.hp<=0 or b.hp<=0:
		winner = 2 if a.hp==b.hp else int(a.hp<b.hp)
		if winner<2:
			fighters[winner].wins += 1
		shots.clear()
		fields.clear()
		sounds.append("finish")
