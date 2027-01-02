extends RefCounted
const Data=preload("res://scripts/catalog.gd")
const SCALE=[1,.73,.95,.9,1.05,.94,1.36,1.13,.88,1.02]
const GUNS=["tower","spire","aa","pill","prism"]
const WORKS=["factory","tunnel","helipad","barracks"]
const PLANTS=["plant","relay"]
const LOOT=["crate","crystal","mine","gridmine"]
const ROT=.643501
var level
var v
var units
var p
var kit
var profile
var book
var rng=RandomNumberGenerator.new()
var grid=AStarGrid2D.new()
var effects=[]
var audio=[]
var voice=-1
var refit=false
var rebuild=false
var solids=[]
var agents=[]
var restore_grid=false

func begin(bank,pilot,id,slot=0,contracts=[],training=false,wave=1):
	book=bank.book
	profile=bank.profile() if training else pilot
	if training:profile.prefs=pilot.prefs
	var zone=id
	if id==15 and wave%3!=1:zone=26 if wave%3==0 else 25
	level=Data.integers(Data.read("zone_"+str(zone)))
	rng.seed=zone*113+wave+1
	v={"id":id,"zone":zone,"f":level.f,"time":0.0,"mode":book.missions[id].mode,
	"drill":1 if training else 0,"wave":wave,"contracts":contracts.duplicate(),"heat":0.0,"energy":100.,
	"slot":slot,"hull":0,"fly":2.6 if profile.prefs.intro and not training and wave==1 else 0.,
	"phase":0,"clock":float(level.clock),"stage":1,"wave_time":2.,"started":false,"next":7.,
	"stage_time":0.,"power":true,"signal":false,"alarm":0.,"detected":false,"score":0.,"rival":0.,
	"order":book.missions[id].goal,"detail":"","goal":Data.point(level.start),"end":"","reason":"",
	"notice":"","notice_time":0.,"radio":-1,"radio_time":0.,"choice":false,"shots":[],"warnings":[],
	"cash":0,"xp":0,"plans":0,"kills":0,"hacks":0,"streak":0.,"promotion":0,"last_hit":-10.,
	"cipher":false,"loot":[],"usage":[],"seen":profile.maps[id].seen.duplicate(),"awards":{},
	"shake":0.,"flare":Vector2.ZERO,"light":0.,"hit_angle":0.,"last_shot":-2.,
	"start":Data.point(level.start),"health":[],"shields":[],"pads":level.pads.duplicate(true),
	"nodes":level.get("nodes",level.get("zones",[])).duplicate(true),"units":[],
	"invulnerable":2.,"automatic":false,"aim":-1,"reticle":Vector2.ZERO,"near":-1,
	"hack":0.,"pad":-1,"swap":0.,"change":0,"drop":0.,"scope":0.,"jam":0.,
	"swap_count":0,"light_only":true,"boss_cd":5.,"link":0.,"storm":9.,"rebound":false,
	"phoenix":false,"last_wave":0,"aug":[0,0,0],"history":[0,0,0,0],"counter":0,
	"finished":false,"critical":false,"derailed":false,"last_kill":-10.,"scan_range":25.}
	for i in book.weapons.size():v.usage.append(0)
	for h in profile.bay:
		v.health.append(book.hulls[h].hp)
		v.shields.append(160 if h==3 else 0)
	var habits=[0,0,0,0]
	for row in profile.history:
		if abs(row[0]-v.f)<=1:
			for i in 4:habits[i]+=row[i+1]
	if habits.max()>0:v.counter=habits.find(habits.max())+1
	units=v.units
	for row in level.units:
		var o=prepare(row)
		if training and o.kind not in ["player","wall","cliff","crate"] and o.uid!=ref("gate"):o.hp=0
		if o.kind=="ace":
			if profile.aces[v.f]==15:o.hp=0
			elif profile.aces[v.f]>0:o.hp=380;o.limit=380
		if o.kind=="tank" and v.f*5+2 in profile.wins and not training:o.hp=0
		if o.kind=="jet" and v.f*5+1 in profile.wins:o.hp=0
		if o.team==-1 and o.building and v.counter==2:o.lock=1.8
	for node in v.nodes:
		node.done=false
		node.progress=0.0
		node.cool=0.0
	if training:
		v.pads=[{"x":46,"y":64,"progress":0.}]
		v.mode="training"
		v.invulnerable=1e7
	elif v.counter==1:
		for j in 3:spawn("gridmine",Data.point(level.start)+Vector2(j*3-4,-12),0,1,.5)
	p=units[0]
	mount(1 if training else slot)
	v.goal=units[ref("gate")].pos if not training else Vector2(34,81)
	route_grid()
	if not training:callout(0 if not id else (13 if id==14 else 12))

func resume(bank,pilot,state):
	# A refit in the garage only affects future deployments.
	profile=pilot.duplicate(true)
	profile.prefs=pilot.prefs
	profile.merge(state.loadout,true)
	book=bank.book
	v=state
	level=Data.integers(Data.read("zone_"+str(v.zone)))
	units=v.units
	p=units[0]
	kit=profile.kits[v.hull]
	rng.state=v.random_state
	route_grid()

func snapshot():
	v.random_state=rng.state
	if not v.has("loadout"):
		v.loadout={}
		for key in ["bay","kits","protocol","mods","trees"]:
			var value=profile[key]
			v.loadout[key]=value.duplicate(true) if value is Array else value
	return v

func ref(key):
	return level.refs.get(key,-1)

func unit(key):
	return units[ref(key)] if ref(key)>=0 else {}

func prepare(row):
	var o={"uid":units.size(),"building":false,"air":false,"soft":false,"solid":false,
	"pos":Data.point(row),"vel":Vector2.ZERO,"dest":Vector2.ZERO,"next_route":0.,"limit":row.hp,
	"a":0.,"t":0.,"scale":1.,"flash":0.,"speed":0.,"recoil":0.,"shield":0.,"z":0.,"lock":0.,
	"fuse":0.,"emp":0.,"acid":0.,"ttl":-1.,"hunt":false,"cd":1.,"burn":0.,"focus":-1}
	o.merge(row,true)
	units.append(o)
	return o

func spawn(kind,pos,team=-1,hp=0,radius=0.,extra={}):
	var spec={"rifle":[24,.38,3],"tank":[132,1.13,4],"drone":[56,.7,6],"lancer":[90,.91,5],
	"jet":[80,.91,7],"bike":[57,.7,8],"sapper":[32,.47,4],"sniper":[40,.45,3],
	"bearer":[149,1.15,4],"swarm":[45,.6,7],"boss":[120,2.,4]}.get(kind,[85,.96,4])
	var row={"kind":kind,"x":clampf(pos.x,1,111),"y":clampf(pos.y,1,111),"team":team,
	"hp":hp if hp else spec[0],"r":radius if radius else spec[1],"speed":spec[2],"hunt":true,
	"soft":spec[1]<.55,"scale":.8,"air":kind in ["jet","drone","swarm"],"cd":1.3}
	row.merge(extra,true)
	if row.air:row.z=2.
	var o=prepare(row)
	if o.team:agents.append(o)
	if o.solid:solids.append(o)
	return o

func mount(slot):
	v.slot=slot
	v.hull=profile.bay[slot]
	kit=profile.kits[v.hull]
	var h=book.hulls[v.hull]
	p.hp=v.health[slot]
	p.limit=h.hp
	p.shield=v.shields[slot]
	p.scale=SCALE[v.hull]
	p.r=1.4*p.scale
	p.speed=h.speed
	p.air=v.hull==5
	p.z=3.1 if p.air else (.47 if v.hull in [3,8] else 0.)
	p.vel=Vector2.ZERO
	v.light_only=v.light_only and v.hull in [1,2]
	v.energy=100.
	v.heat=0.
	v.cool=[0.,0.,0.,0.,0.,0.]
	v.skills=[0.,0.,0.]
	v.hot=false
	v.focus=-1
	v.prism=1.
	v.surge=false
	v.charge=0.
	v.salvos=[]
	for key in ["boost","jump","cloak","matrix","over","repair","drones","slow","hack"]:v[key]=0.
	v.reticle=p.pos+Vector2.from_angle(p.t)*12
	refit=true

func wet(pos):
	for water in level.water:
		if abs(pos.x-water.x)<water.w*.5 and abs(pos.y-water.y)<water.l*.5:
			for i in level.refs.get("bridges",[]):
				var b=units[i]
				if b.hp>0 and abs(b.pos.y-pos.y)<3.9 and abs(b.pos.x-pos.x)<8.:return false
			return true
	return false

func route_grid():
	solids.clear()
	agents.clear()
	grid.region=Rect2i(0,0,56,56)
	grid.cell_size=Vector2(2,2)
	grid.offset=Vector2.ONE
	grid.diagonal_mode=AStarGrid2D.DIAGONAL_MODE_ONLY_IF_NO_OBSTACLES
	grid.update()
	grid.fill_solid_region(grid.region,false)
	if level.water:
		for j in 56:
			for i in 56:
				if wet(Vector2(i*2+1,j*2+1)):grid.set_point_solid(Vector2i(i,j))
	for o in units:
		if o.hp<=0:continue
		if o.team:agents.append(o)
		if not o.solid:continue
		solids.append(o)
		var c=Vector2i(o.pos/2)
		var radius=ceili(o.r*.5+1)
		for y in range(maxi(0,c.y-radius),mini(56,c.y+radius+1)):
			for x in range(maxi(0,c.x-radius),mini(56,c.x+radius+1)):
				if o.pos.distance_squared_to(Vector2(x*2+1,y*2+1))<pow(o.r+.7,2):grid.set_point_solid(Vector2i(x,y))
	restore_grid=false

func hidden(o):
	if o.team>=0 or v.scope>0 or v.fly>0:return false
	if o.get("key",-1) in v.seen:return false
	var d=p.pos.distance_squared_to(o.pos)
	if o.kind=="mine" and d>55.:return true
	return d>v.scan_range*v.scan_range

func move(o,dt):
	var next=(o.pos+o.vel*dt).clamp(Vector2.ONE,Vector2(111,111))
	var self_drive=o.uid==0
	if not o.air and not (self_drive and v.jump>0):
		if wet(next) and not (self_drive and (v.hull in [3,8] or kit.parts[0]==3)):
			if not wet(Vector2(next.x,o.pos.y)):next.y=o.pos.y
			elif not wet(Vector2(o.pos.x,next.y)):next.x=o.pos.x
			else:next=o.pos
		for target in solids:
			if target.hp<=0 or target.uid==o.uid:continue
			var rad=o.r+target.r
			if target.pos.distance_squared_to(next)>=rad*rad:continue
			if self_drive and target.kind=="wall" and (kit.parts[0]==1 or v.hull in [0,4,6,7,9] or v.boost>0):
				target.hp=0
				fx(target.pos,"blast",.48)
				sound("crush")
				restore_grid=true
				continue
			var normal=target.pos.direction_to(next)
			next=target.pos+normal*rad
			if self_drive and profile.prefs.assist and abs(normal.dot(o.vel.normalized()))>.94:
				next+=normal.orthogonal()*dt*o.speed*.45
	o.pos=next.clamp(Vector2.ONE,Vector2(111,111))

func fx(pos,kind,radius=1.,duration=.46,dest=Vector2.ZERO):
	if effects.size()>=95:effects.pop_front()
	effects.append({"pos":pos,"type":kind,"r":radius,"life":duration,"max":duration,"dest":dest})
	if kind=="blast":
		v.flare=pos
		v.light=minf(1.3,radius*.68)
		v.shake=maxf(v.shake,.17*radius)

func notify(text):
	v.notice=text
	v.notice_time=2.1

func sound(cue):
	if audio.size()<14:audio.append(cue)

func callout(n):
	if v.radio_time>0 and n not in [3,5,6,8,9,10,14]:return
	voice=n
	v.radio=n
	v.radio_time=3.35

func award(id,text,amount):
	if id in v.awards:return
	v.awards[id]=amount
	v.cash+=amount
	v.xp+=floori(amount/5.)
	notify(text+"   +%d CR"%amount)

func heal(o,n):
	if o.hp>0:o.hp=minf(o.limit,o.hp+n)

func drive(input,dt):
	var move_axis:Vector2=input.move
	var d=move_axis.rotated(-ROT)
	if profile.prefs.tank:
		p.a+=move_axis.x*dt*2.8
		d=Vector2.from_angle(p.a)*-move_axis.y
	elif d.length()>.05:
		p.a=rotate_toward(p.a,d.angle(),dt*book.hulls[v.hull].traverse)
	var speed=p.speed*(.68 if v.slow>0 or p.emp>0 else 1.)*(.85 if kit.parts[2] in [9,10] else 1.)
	if v.boost>0:d=Vector2.from_angle(p.a)*2.35
	if v.swap>0:d=Vector2.ZERO
	p.vel=p.vel.move_toward(d*speed,dt*(70. if v.boost>0 else 35.))
	move(p,dt)
	if p.vel.length()>3 and not p.air and int(v.time*16)!=int((v.time-dt)*16):
		fx(p.pos-Vector2.from_angle(p.a)*1.8,"dust",.68,.55)
	if v.jump>0:p.z=sin(v.jump*PI/1.2)*3.8
	elif v.hull==4:p.z=0.
