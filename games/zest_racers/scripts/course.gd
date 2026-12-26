extends RefCounted
## Equal-length samples give steering, rendering and lap tests a shared coordinate system.
const COUNT := 10
const EDGE := 8.5
const RAIL := 10.6
var id: int
var reverse := false
var length: float
var points := PackedVector3Array()
var forwards := PackedVector3Array()
var route := PackedVector2Array()
var gates := []
var pads := []
var ramps := []
var zones := []
const Bypass = preload("res://scripts/shortcut.gd")
var cut: Bypass
enum {WAVE,DOLPHIN,FALLS,MELON,BRIDGE,DUST,JELLY,RIDE,RAFT,FISH,VENT,DUCK,ORBIT,SNOWBALL,ICE_SHEET,DRONE,HONEY,TAXI,EXPRESS}
const NAMES = ["Wave","Dolphin","Falls cut","Melon","Drawbridge","Dust devil","Jelly road","Spinner","Cloud pad","Puffer","Eruption","Duck","Low gravity","Snowball","Ice sheet","Queen bee","Honey spill","Taxi","Fast lane"]
const GROUPS = [[WAVE,DOLPHIN,FALLS],[MELON,BRIDGE,DUST],[JELLY,RIDE,RAFT],[FISH,FISH,WAVE],[VENT,DUST,VENT],[DUCK,RIDE,DUCK],[ORBIT,ORBIT,ORBIT],[SNOWBALL,ICE_SHEET,SNOWBALL],[DRONE,HONEY,DRONE],[TAXI,EXPRESS,TAXI]]
const WIDTHS = [3.7,2.35,3.4,3.2,4.0,2.9,4.2,2.6,3.65,2.9,3.8,3.8,5.2,3.1,4.1,3.0,3.6,3.4,3.0]

# Distances are authored in road metres. Rows are fruit, pads, jumps, encounters.
const RUNS = [
	[[56,208,359,496,668,849], [[139,4],[293,-5],[455,5],[584,-3],[736,4],[881,0]], [[96,0],[554,-4],[719,-4]], [168,247,312,480,621,787]],
	[[65,190,374,568,720,871], [[117,-4],[291,4],[425,1],[588,-5],[738,4],[856,5],[897,0]], [[218,-4],[472,2],[602,-4],[881,-5]], [149,258,334,533,649,804]],
	[[62,227,372,503,657,825,989], [[118,4],[245,-5],[479,5],[642,-4],[795,5]], [[150,-5],[404,4],[566,-5],[856,0]], [185,292,347,601,748,932]],
	[[63,185,330,450,581,728,920], [[107,4],[260,-4],[413,4],[623,4],[675,-4],[838,0],[963,-4]], [[502,0],[755,-4]], [151,225,304,551,697,896]],
	[[53,224,362,561,715,884], [[97,-4],[199,4],[328,-5],[509,5],[604,-5],[804,4],[918,-5]], [[117,5],[410,-5],[750,0]], [161,263,384,467,676,839,951]],
	[[55,148,251,433,559,775,928], [[96,-4],[214,4],[391,-4],[488,5],[643,-4],[867,5],[956,0]], [[287,4],[584,5],[798,-4]], [119,186,314,456,537,686,853]],
	[[69,232,423,688,857], [[104,-4],[254,4],[466,0],[553,-5],[747,-5],[925,0]], [[147,4],[386,-4],[657,4],[881,5]], [285,610,940]],
	[[86,285,526,735,891,1053,1261], [[158,4],[316,-4],[441,-4],[630,4],[788,-4],[980,4],[1192,0]], [[202,0],[326,4],[644,-4],[827,5],[1100,0]], [250,367,465,699,855,958,1145,1304]],
	[[57,156,225,365,548,744,955,1099], [[128,-4],[282,4],[450,-4],[592,4],[730,-4],[992,4]], [[81,4],[486,5],[793,-5],[1021,0]], [193,311,395,512,674,849,940,1075]],
	[[78,243,473,669,845,1106,1260], [[126,4],[168,0],[204,-4],[412,5],[574,-4],[708,4],[821,-4],[953,4],[1187,-4]], [[271,-4],[525,0],[862,-4],[1070,5]], [223,353,381,617,731,906,991,1044,1150,1290]]
]
const TIPS = [
	"Take the right waterfall for a 48 m warp",
	"Cross a raised bridge on the left for turbo",
	"Flip on jelly for a longer landing boost",
	"Duck under a high puffer for a shield",
	"Cross a dormant vent for a fire trail",
	"Skim a spinner to recharge your skill",
	"Steer through hoops for a long jump",
	"Drift over ice to carve a turbo line",
	"Pass close to a bee to attract fruit",
	"Catch moving pads to phase through taxis"
]

func _init(index := 0, backwards := false):
	id = index
	reverse = backwards
	var path = [[0,0],[0,-72],[35,-127],[120,-144],[185,-113],[185,-46],[137,-5],[137,49],[175,111],[148,158],[55,160],[0,109]]
	if id==1:
		path = [[0,0],[-14,-69],[18,-135],[73,-132],[122,-71],[188,-115],[230,-76],[207,2],[227,81],[189,139],[126,140],[78,82],[19,68]]
	elif id==2:
		path = [[0,0],[0,-74],[51,-146],[133,-149],[174,-105],[143,-56],[77,-36],[90,11],[181,9],[223,52],[197,117],[95,154],[12,122],[-24,77]]
	elif id==3:
		path = [[0,0],[0,-81],[58,-148],[155,-137],[178,-64],[118,-25],[154,41],[222,95],[177,160],[90,139],[46,93],[-22,83]]
	elif id==4:
		path = [[0,0],[-34,-66],[3,-124],[86,-114],[171,-155],[235,-86],[213,11],[143,29],[147,107],[68,154],[0,110]]
	elif id==5:
		path = [[0,0],[21,-59],[-24,-115],[45,-166],[136,-136],[154,-47],[226,9],[180,78],[113,73],[77,142],[-7,137],[-36,69]]
	elif id==6:
		path = [[0,0],[0,-81],[66,-161],[121,-98],[198,-86],[179,-10],[231,71],[143,129],[75,84],[0,132],[-49,69]]
	elif id==7:
		path = [[0,0],[0,-81],[-36,-141],[37,-186],[103,-121],[178,-168],[246,-99],[177,-8],[226,66],[180,153],[101,149],[106,64],[32,71],[-52,112],[-35,39]]
	elif id==8:
		path = [[0,0],[-34,-62],[8,-131],[81,-149],[118,-81],[188,-110],[247,-55],[207,7],[245,82],[190,143],[119,109],[51,161],[-38,105],[7,48]]
	elif id==9:
		path = [[0,0],[0,-117],[66,-173],[193,-170],[239,-114],[168,-64],[94,-57],[65,1],[126,41],[223,39],[242,113],[165,156],[31,143],[-31,92]]
	var curve := Curve3D.new()
	curve.bake_interval = 0.45
	for i in path.size():
		var node := (path.size()-i)%path.size() if reverse else i
		var t := TAU*node/path.size()
		var pos := Vector3(path[node][0],[3.8,6.2,4.4,4.2,6.3,4.1,5.2,6.9,4.8,5.7][id]*sin(3*t)+1.7*sin((2+id%3)*t),path[node][1])
		curve.add_point(pos)
	curve.closed = true
	for i in path.size():
		var a := curve.get_point_position(i)
		var prev := curve.get_point_position(posmod(i-1,path.size()))
		var next := curve.get_point_position((i+1)%path.size())
		var dir := ((a-prev).normalized()+(next-a).normalized()).normalized()
		curve.set_point_in(i,-dir*a.distance_to(prev)*0.36)
		curve.set_point_out(i,dir*a.distance_to(next)*0.36)
	length = curve.get_baked_length()
	var count := ceili(length)
	var bounds := Rect2(Vector2.ZERO,Vector2.ZERO)
	for i in count:
		var p := curve.sample_baked(i*length/count)
		points.append(p)
		bounds = bounds.expand(Vector2(p.x,p.z))
	for i in count:
		forwards.append((points[(i+2)%count]-points[posmod(i-2,count)]).normalized())
		if i%5 == 0:
			route.append(map_point(points[i],bounds))
	route.append(route[0])
	cut = Bypass.new(self,bounds)
	var run = RUNS[id]
	for meter in run[0]:
		gates.append(length-meter if reverse else float(meter))
	for pair in run[1]:
		pads.append(Vector2(length-pair[0],-pair[1]) if reverse else Vector2(pair[0],pair[1]))
	for pair in run[2]:
		ramps.append(Vector2(length-pair[0],-pair[1]) if reverse else Vector2(pair[0],pair[1]))
	for n in run[3].size():
		var kind: int = GROUPS[id][n%3]
		if n==5 and kind==FALLS:
			kind = DOLPHIN
		var lane := -4.1 if kind==BRIDGE or n%2 else 4.1
		zones.append({"s":length-run[3][n] if reverse else float(run[3][n]),"type":kind,"x":lane,"r":WIDTHS[kind]})

	if reverse:
		gates.reverse()
		ramps.reverse()
		pads.reverse()
		zones.reverse()

func map_point(p: Vector3, bounds: Rect2):
	return (Vector2(p.x,p.z)-bounds.get_center())*(174.0/maxf(bounds.size.x,bounds.size.y))

func sample(s: float, values: PackedVector3Array) -> Vector3:
	var f := fposmod(s,length)*values.size()/length
	var i := floori(f)%values.size()
	return values[i].lerp(values[(i+1)%values.size()],f-floorf(f))

func forward(s: float) -> Vector3:
	return sample(s,forwards).normalized()

func turn(s: float) -> float:
	return -forward(s-2).signed_angle_to(forward(s+2),Vector3.UP)/4.0

func pose(s: float, x := 0.0) -> Transform3D:
	var dir := forward(s)
	var right := dir.cross(Vector3.UP).normalized()
	return Transform3D(Basis(right,right.cross(dir),-dir),sample(s,points)+right*x)

# Lane, height, phase. Rendering and collisions use the same trajectory.
func motion(z, t: float) -> Vector3:
	var a: float = t+z.s*0.13
	match z.type:
		WAVE:
			return Vector3(6*sin(a*1.68),0,a)
		DOLPHIN:
			return Vector3(11*cos(a*1.76),-0.8+5.1*absf(sin(a*1.76)),a)
		MELON:
			return Vector3(8*cos(a*1.79),2.18,a)
		BRIDGE:
			return Vector3(z.x,-6*smoothstep(0.15,0.69,sin(a*1.55)),a)
		DUST:
			return Vector3(6.2*sin(a*1.14),0,a*4)
		RIDE:
			return Vector3(7.25*cos(2.3*a),0,a*2.3)
		RAFT:
			return Vector3(4.2*sin(a),0.6+0.42*sin(a*2.8),a)
		FISH:
			return Vector3(6.3*cos(a*1.59),2.7+2.15*sin(a*2.81),a)
		VENT:
			return Vector3(z.x,8*smoothstep(-0.13,0.87,sin(a*2.5)),a)
		DUCK:
			return Vector3(7*sin(a*1.35),0.15+absf(2*sin(a*2.7)),a)
		SNOWBALL:
			return Vector3(8.2*sin(a*1.42),2.12,a)
		DRONE:
			return Vector3(7.6*cos(a*1.55),2.4+1.85*sin(a*3.1),a)
		TAXI:
			return Vector3(7.8*sin(a*1.85),0,a)
		EXPRESS:
			return Vector3(5.3*cos(a*1.65),0,a)
		ORBIT:
			return Vector3(0,0,a)
	return Vector3(z.x,0,a)

func reward(kind) -> bool:
	return kind in [FALLS,JELLY,RAFT,ORBIT,EXPRESS]

func safe_lane(s: float,lane: float,time: float) -> float:
	for zone in zones:
		var d: float = zone.s-fposmod(s,length)
		if d>=0 and d<39:
			var pos := motion(zone,time+d/34)
			if reward(zone.type):
				return pos.x
			return -5.4 if pos.x>0 else 5.4
	return lane

func interact(race,i: int,old: float,dt: float):
	var c = race.cars[i]
	var s := fposmod(c.s,length)
	for zone in zones:
		var dist: float = zone.s-s
		if dist>10 or dist< -7:
			continue
		var pos := motion(zone,race.time)
		var span: float = absf(pos.x-c.x)
		var kind: int = zone.type
		var bridge: bool = kind==BRIDGE
		if bridge:
			if pos.y> -0.65:
				if fposmod(old,length)<zone.s and dist<=0 and span<zone.r and not c.jump:
					race.chain(i,"BRIDGE DASH!",1.7)
				continue
			if absf(dist)>6 or c.splash>0:
				continue
		elif fposmod(old,length)>=zone.s or dist>0:
			continue
		if span>zone.r:
			if span<zone.r+1.24 and not reward(kind):
				race.near_miss(i)
				if not c.jump and not c.spin and c.speed>17:
					if id==5 and kind==RIDE:
						c.charge = race.RECHARGE
						race.message(i,"WIND UP!")
					elif id==8 and kind==DRONE:
						c.magnet = 6
						race.message(i,"POLLINATOR!")
			continue
		if c.jump>0:
			continue
		match kind:
			FALLS:
				c.s += 48
				c.warp = 0.53
				c.immune = maxf(c.immune,1.4)
				race.chain(i,"FALLS CUT!",1.35)
			JELLY,RAFT:
				race.jump(i,1.44,4.6)
				race.chain(i,"BOING!",0.75)
			EXPRESS:
				race.chain(i,"FAST LANE!",1.95)
				c.immune = maxf(c.immune,2.1)
			ORBIT:
				race.jump(i,2.71,5.1)
				race.chain(i,"WEIGHTLESS!",1.51)
			_:
				if kind==FISH and pos.y>3.26:
					c.guard = 6
					race.message(i,"PEARL GUARD!")
					continue
				if kind==VENT and pos.y<1.5:
					c.trail_kind = race.TRAIL
					c.trail = 3.2
					race.message(i,"HOT COALS!")
					continue
				if kind==ICE_SHEET and c.drift>=0.22:
					race.chain(i,"ICE CARVE!",1.7)
					continue
				if (kind in [DOLPHIN,DRONE] and pos.y>3.26):
					continue
				if c.immune or c.big or c.invisible:
					continue
				var effect: int = race.FRUIT
				match kind:
					DUST: effect = race.TWISTER
					ICE_SHEET: effect = race.ICE
					HONEY: effect = race.JAM
				race.hit(i,-1,effect)
				if not c.hit:
					continue
				if bridge:
					c.splash = 1.35
					c.x = -pos.x
				race.message(i,NAMES[kind].to_upper()+"!")
