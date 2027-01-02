extends RefCounted
## Each row describes the action on a button. The six frame / hitbox columns
## follow Duel.NORMAL, then signed travel, an optional property and hit count.
const R = preload("roster.gd")
const BOOK = {
	R.FLINT:{
		"lp":["classic",4,3,7,35,171,303,8],
		"mp":["classic",7,4,11,62,205,264,16,"kindle"],
		"lk":["classic",5,4,9,42,171,109,8],
		"mk":["classic",9,5,13,69,212,203,16,"push"],
		"hk":["classic",14,5,19,107,235,306,24,"kindle"],
	},
	R.RILL:{
		"lp":["paddle",4,4,8,34,166,207,8],
		"mp":["scoop",7,5,13,56,195,176,22],
		"lk":["sweep",6,4,11,40,210,59,26,"low"],
		"mk":["scissor",10,9,15,63,217,126,38,"low",2],
		"hk":["rudder",14,6,22,91,243,85,58,"trip"],
		"cast":["whirlpool",15,6,19,82,202,66,0,"pool"],
		"super":["flood",10,22,28,272,200,80,0,"pool"],
	},
	R.ROOK:{
		"lp":["elbow",5,4,9,43,148,255,14],
		"mp":["body",8,5,15,74,179,195,29],
		"lk":["knee",7,4,11,49,139,187,15],
		"mk":["shoulder",11,6,19,78,174,229,68,"push"],
		"hk":["quake",18,6,25,100,265,54,6,"trip"],
		"cast":["bear",15,4,35,126,142,245,22,"grab"],
		"super":["quake",11,18,30,249,415,66,9,"trip"],
	},
	R.NYX:{
		"lp":["knife",4,3,9,32,204,279,5],
		"mp":["reverse",7,4,12,58,203,219,31],
		"lk":["shin",5,3,9,38,169,76,11,"low"],
		"mk":["heel",9,5,14,67,190,214,23,"fade"],
		"hk":["blink",15,5,21,87,213,285,95,"over"],
		"cast":["ambush",19,5,25,83,183,245,0,"blink"],
		"super":["ambush",10,19,26,269,248,218,0,"blink",3],
	},
	R.KITE:{
		"lp":["paddle",4,3,8,32,159,245,10],
		"mp":["palm",7,4,13,53,176,217,19],
		"lk":["shin",5,4,10,39,197,97,6],
		"mk":["whirl",9,6,14,65,241,247,18,"jump"],
		"hk":["cartwheel",15,9,22,92,220,269,86,"over",2],
		"cast":["vault",13,10,19,83,215,257,71,"vault",2],
		"super":["cartwheel",10,22,28,283,236,257,221,"over",5],
	},
	R.VEX:{
		"lp":["claw",5,3,9,38,195,266,11],
		"mp":["rip",7,5,13,64,204,215,24],
		"lk":["sweep",6,3,11,41,172,81,4,"low"],
		"mk":["lunge",11,5,17,68,176,204,64,"feed"],
		"hk":["rake",15,8,23,99,227,256,46,"feed",2],
		"cast":["pounce",14,5,21,67,210,196,146,"mark"],
		"super":["rake",10,22,28,287,224,248,240,"feed",6],
	},
	R.MAKO:{
		"lp":["chop",4,3,9,34,173,281,7],
		"mp":["scoop",7,4,13,57,190,222,21],
		"lk":["knee",5,4,10,41,144,188,18],
		"mk":["rudder",9,5,16,66,221,75,29,"low"],
		"hk":["dropkick",14,7,24,102,234,228,103,"rebound"],
	},
	R.BRASS:{
		"lp":["piston",5,3,10,37,192,217,5],
		"mp":["cable",8,4,16,53,301,222,0],
		"lk":["stomp",6,5,13,48,155,65,0,"low"],
		"mk":["drag",12,5,22,60,279,72,0,"pull_low"],
		"hk":["anchor",17,7,22,105,301,193,13,"over"],
		"super":["winch",12,8,31,232,348,210,64,"grab"],
	},
	R.PEONY:{
		"lp":["fan",4,4,9,31,208,275,4],
		"mp":["bloom",7,6,15,58,246,226,0],
		"lk":["shin",6,4,11,39,175,92,8],
		"mk":["whirl",10,5,17,65,210,276,23],
		"hk":["parasol",16,8,23,92,251,280,48,"over",2],
	},
	R.VOLT:{
		"lp":["jab",3,3,8,28,154,292,11],
		"mp":["body",6,4,12,52,166,214,29],
		"lk":["knee",5,3,10,34,132,180,26],
		"mk":["elbow",7,4,14,59,147,260,51,"dash"],
		"hk":["flurry",10,12,20,88,159,249,85,"dash",3],
		"cast":["arc",12,8,23,87,368,221,0,"dash"],
		"super":["flurry",9,24,26,334,192,256,284,"dash",7],
	},
	R.SUMI:{
		"lp":["quill",5,4,11,33,202,268,3],
		"mp":["brush",8,5,15,54,248,229,7],
		"lk":["shin",6,4,12,40,166,112,7],
		"mk":["script",12,5,18,64,246,91,5,"low"],
		"hk":["glyph",17,6,26,91,285,250,0,"push"],
	},
	R.TAIGA:{
		"lp":["claw",5,4,9,38,176,275,4],
		"mp":["scoop",8,4,12,65,164,195,12],
		"lk":["knee",6,4,11,46,142,204,15],
		"mk":["rake",10,7,17,77,193,213,17],
		"hk":["maul",14,5,24,116,164,233,50,"grab"],
		"super":["maul",11,6,32,238,186,224,156,"suplex"],
	},
	R.ZEPH:{
		"lp":["beak",4,3,9,31,157,286,20],
		"mp":["wing",8,4,13,56,224,256,9],
		"lk":["talon",5,4,11,37,174,152,23],
		"mk":["scissor",9,8,16,65,213,208,35,"jump",2],
		"hk":["sky",14,7,20,92,220,248,59,"lift"],
		"cast":["dive",16,9,17,88,212,166,0,"dive"],
		"super":["dive",12,21,29,285,233,180,0,"dive",4],
	},
	R.CORAL:{
		"lp":["jab",3,3,8,31,164,249,9],
		"mp":["loop",6,5,14,55,181,211,18],
		"lk":["stomp",5,3,10,39,146,81,12,"low"],
		"mk":["body",9,4,14,63,181,184,38,"float"],
		"hk":["drum",12,10,18,84,195,257,43,"float",2],
		"cast":["pump",13,6,18,85,147,164,0,"pool"],
		"super":["drum",10,22,28,284,201,235,280,"float",6],
	},
	R.CRAG:{
		"lp":["haftbutt",6,3,10,43,161,264,18],
		"mp":["shoulder",8,5,16,67,163,217,32],
		"lk":["stomp",8,4,12,47,169,64,11,"low"],
		"mk":["horn",12,6,18,77,183,217,53,"lift"],
		"hk":["bulldoze",17,7,24,110,176,201,121,"push"],
		"cast":["quake",17,6,25,90,181,69,0,"pool"],
		"super":["quake",10,20,29,250,213,119,0,"pool"],
	},
	R.LUMA:{
		"lp":["moon",5,3,10,31,202,253,0],
		"mp":["orbit",8,5,16,51,266,240,0],
		"lk":["shin",5,4,11,36,181,97,12],
		"mk":["heel",9,5,16,65,222,282,4,"fade"],
		"hk":["halo",17,8,25,85,308,201,0,"lift"],
		"cast":["eclipse",12,5,18,99,150,226,0,"pool"],
		"super":["eclipse",10,22,29,256,150,226,0,"pool"],
	},
	R.BRIAR:{
		"lp":["thorn",4,3,9,32,187,231,5],
		"mp":["vine",8,5,16,53,261,199,1],
		"lk":["sweep",5,4,10,36,180,64,13,"low"],
		"mk":["lash",11,5,17,62,280,69,4,"low"],
		"hk":["snag",17,6,24,84,303,205,0,"pull"],
		"cast":["sow",14,4,21,75,130,61,0,"pool"],
		"super":["sow",10,22,29,269,154,95,0,"pool"],
	},
	R.HEX:{
		"lp":["pixel",4,3,9,33,177,264,0],
		"mp":["slice",7,5,14,57,214,236,15],
		"lk":["shin",6,4,10,40,180,73,7,"low"],
		"mk":["skip",10,6,16,65,184,182,77,"fade"],
		"hk":["crash",15,9,23,89,226,213,65,"mix",2],
		"cast":["copy",11,5,21,77,195,237,0,"pool"],
		"super":["copy",10,22,28,301,195,237,0,"pool"],
	},
	R.REGENT:{
		"lp":["haft",6,3,10,33,195,216,0],
		"mp":["thrust",8,4,17,59,289,256,7],
		"lk":["sweep",7,4,12,38,196,71,4,"low"],
		"mk":["fork",12,6,17,68,239,333,8,"lift"],
		"hk":["reap",17,6,26,92,311,89,11,"trip"],
		"cast":["harpoon",15,6,23,91,395,204,0,"pull"],
		"super":["harpoon",11,22,30,256,318,224,124,"lift",4]
	}
}

# Jumping heavies commit to a landing. Air versions never grant ground
# command grabs, bounces or launch cancels. Columns are pose, reach, height.
const JUMP = {
	R.RILL:["scissor",192,91], R.ROOK:["stomp",151,53], R.NYX:["reverse",191,137],
	R.KITE:["whirl",214,146], R.VEX:["rake",208,135], R.MAKO:["dropkick",208,118],
	R.BRASS:["drag",231,83], R.PEONY:["parasol",218,151], R.VOLT:["knee",131,175],
	R.SUMI:["script",241,104], R.TAIGA:["claw",184,122], R.REGENT:["reap",250,109],
	R.ZEPH:["dive",210,89], R.CORAL:["drum",168,156], R.CRAG:["horn",175,173],
	R.LUMA:["halo",239,129], R.BRIAR:["lash",236,94], R.HEX:["crash",186,148]
}

static func get_move(f,move,air):
	var kit = BOOK[f.id]
	# The duel admits Zeph's dive from a jump. Resolve it before choosing
	# normal airborne buttons so it never falls through to a default shot.
	if move in ["cast","super"]:
		return kit.get(move,[])
	if air:
		if move=="hk" and JUMP.has(f.id):
			var jump = JUMP[f.id]
			var fast = kit.mp[1]
			return [jump[0],fast+2,10,18,kit.hk[4],jump[1],jump[2],0]
		return []
	if f.crouch:
		if move=="mp" and f.id!=R.FLINT:
			# Shorten each fighter's middle strike to fit a low stance.
			return [kit.mp[0],kit.mp[1]+1,4,14,kit.mp[4],kit.mp[5]-9,160,0]
		return []
	return kit.get(move,[])

# Beyond this range there is no point attempting the fighter's first special.
static func in_range(id,distance):
	match id:
		R.ROOK: return distance<=231
		R.CORAL,R.KITE: return distance<=350
		R.VEX,R.VOLT,R.HEX,R.BRIAR: return distance<=414
		R.NYX,R.REGENT,R.ZEPH: return distance<=443
		R.RILL,R.CRAG: return distance<=564
	return true

# Signed movement integrates to the same distance across any amount of hit stop.
static func step(d,i,f,o,age):
	var a = f.action
	var first = -mini(6,a.start)
	var last = 1
	if a.count>1 or a.travel>64:
		first = -mini(9,a.start)
		last = a.active-1
	if a.rule=="dive":
		if age==-a.start and f.y==0:
			f.vy = -14
		if age==-4:
			f.vy = 10
			f.vx = f.dir*16
		if age==0:
			f.vy = 16
		if age>=0 and f.y==0 and age<a.active:
			f.x += 8*f.dir
	elif a.rule=="blink" and age==-6:
		# Commit to a side six ticks before the blade is active. A corner or
		# an out-of-range rival prevents the cross-up.
		d.effect("guard",f.at(0,-205),i,13)
		var distance = (o.x-f.x)*f.dir
		if distance>=0 and distance<=443 and absf(o.x+f.dir*151)<=840:
			f.x = o.x+f.dir*151
			f.dir *= -1
		else:
			f.x += f.dir*clampf(distance-145,0,231)
		f.invul = 3
		d.effect("guard",f.at(0,-205),i,11)
	elif a.rule=="fade" and age==-5:
		f.invul = 4
	elif a.rule=="rebound":
		if age==-7:
			f.vy = -7.6
		if age==a.active and f.connected:
			f.vx = -12*f.dir
			f.vy = -9
	elif a.tech=="pounce" and age==-9:
		f.vy = -7
	elif a.rule=="vault" and age==3:
		f.vy = -17
		f.vx = f.dir*6
	elif a.tech=="blink" and age==-7:
		f.vy = -8
	f.x += f.dir*a.travel*(smoothstep(first,last,age)-smoothstep(first,last,age-1))

static func reward(rule,f,o,dir):
	match rule:
		"pull","pull_low":
			o.vx = -dir*sqrt(maxf(0,2.9*(absf(o.x-f.x)-150)))
		"lift": o.vy = -12
		"float":
			o.vy = -10
			o.vx = dir*3
		"push": o.vx = dir*20
		"suplex":
			o.tossed = true
			o.vy = -21
			o.vx = -dir*12
		"kindle": f.ember = 155
		"mark": o.curse = 174
		"feed":
			if o.curse>0:
				f.hp = mini(1000,f.hp+34)
				o.curse = 0
				f.callout = "Soul Feast"
				f.show = 48
		"root": o.bound = 48

# Extra mobility is earned on contact. Only the pilot bounces off guard.
static func cancel(f,cmd):
	var a = f.action
	if not f.connected or a.is_empty() or f.bound:
		return false
	if (a.rule=="jump" or (a.rule=="float" and f.pose=="attack")) and f.jump_delay:
		return true
	if a.rule=="dash" and f.pose!="super" and cmd.dash:
		return true
	if a.rule=="vault" and f.age>=a.start+5 and f.delay and f.queued.button in ["lp","mp","hp","lk","mk","hk"]:
		return true
	return false
