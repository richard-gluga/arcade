extends RefCounted
## Delayed attacks occupy world space. The same center, width and age drive
## the warning, the strike and the CPU's response. No homing after placement.
const R = preload("roster.gd")

static func place(d,i):
	var f = d.fighters[i]
	var o = d.fighters[1-i]
	var large = f.pose=="super"
	var span = 1
	var low = false
	var high = false
	var wait = 6
	var life = 10
	var width = 91
	var height = 253
	var rule = ""
	var distance = (o.x-f.x)*f.dir
	var at = f.x+clampf(distance,124,485)*f.dir
	match f.id:
		R.RILL:
			at = f.x+126*f.dir
			wait = 0
			life = 23
			width = 106
			height = 80
			low = true
			rule = "pull"
		R.CRAG:
			at = f.x+148*f.dir
			wait = 3
			life = 22
			width = 81
			height = 171
			low = true
			rule = "lift"
		R.BRIAR:
			wait = 17
			life = 104
			width = 73
			height = 72
			low = true
			rule = "root"
			at = f.x+f.dir*clampf(distance,140,333)
		R.CORAL:
			at = f.x+205*f.dir
			wait = 9
			life = 75
			height = 220
			rule = "float"
		R.LUMA:
			wait = 16
			life = 7
			width = 95
			height = 595
			high = true
			at = f.x+clampf(distance,108,755)*f.dir
		R.HEX:
			at = f.x+f.dir*clampf(distance,149,378)
			wait = 15
			life = 8
			low = f.copy_low
			high = not low
			height = 82 if low else 320
	# Further casts replace your old placement. No stacking traps on wakeup.
	for old in d.fields.duplicate():
		if old.side==i:
			d.fields.erase(old)
	if large:
		wait = mini(wait,8)
		width += 95
		height += 160
		life = 19
		span = 3 if f.id!=R.HEX else 5
	d.fields.append({"id":f.id,"side":i,"dir":f.dir,"x":clampf(at,-838,838),
		"spent_all":false,"wait":wait,"age":-wait-1,"total":life,"width":width,"height":height,"rule":rule,
		"large":large,"hits":span,"spent":-1,"low":low,"high":high,
		"power":roundi(float(f.action.damage)/span)})

static func advance(d):
	for z in d.fields.duplicate():
		z.age += 1
		if z.age>=z.total:
			d.fields.erase(z)
			continue
		if z.get("drift",0.0) and not z.spent_all:
			z.x = clampf(z.x+z.drift,-838,838)
			z.drift = move_toward(z.drift,0,0.36)
		if z.age<0 or z.spent_all:
			continue
		var f = d.fighters[z.side]
		var o = d.fighters[1-z.side]
		var part = mini(z.hits-1,z.age*z.hits/z.total)
		if z.age==0 and z.id!=R.RILL:
			d.cue(z.side,"follow")
		if z.id==R.RILL:
			z.x += z.dir*(10 if z.large else 14)
		if z.id==R.CRAG and z.age%5==0:
			if z.age:
				z.x += z.dir*(54 if z.large else 94)
			d.effect("dust",Vector2(z.x,0),z.side)
		if z.id==R.CORAL and not z.large and f.vy>0 and f.y>-116 and absf(f.x-z.x)<80 and f.pose=="ready":
			f.vy = -23
			d.cue(z.side,"follow")
			d.fields.erase(z)
			continue
		if part==z.spent or o.invul or absf(z.x-o.x)>z.width+40 or -o.y>z.height:
			continue
		if z.get("passive",false):
			if z.id==R.BRIAR:
				o.bound = 63
				d.fields.erase(z)
			continue
		var last = part==z.hits-1
		z.spent = part
		var hit = Vector2(o.x-z.dir*29,maxf(-z.height+10,o.y-190))
		d.contact(z.side,hit,z.power,z.low,z.high,false,last and (z.large or z.rule in ["float","lift"]),true,last,true,z.large,false,-1,z.rule)
		if last:
			z.spent_all = true
			z.total = z.age+9
