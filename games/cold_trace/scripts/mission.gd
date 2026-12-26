extends RefCounted

# Metres on the XZ plane. All queries, including the radar and the projected
# field of view, share these footprints. The fourth rectangle side faces +Z.
const SIZE := Vector2(26, 22)
const START := Vector2(8.3, 19.25)
const GOALS := [Vector2(6.6, 7.4), Vector2(21, 2.1), Vector2(20, 21.4)]
const ORDERS := ["Disable the laser grid", "Steal the cipher", "Reach the boat"]
const ACTIONS := ["Cut power", "Take cipher", "Extract"]
const GATE := Rect2(17.25, 6, 7.5, 0.18)
const CARGO := [
	Rect2(2.85, 13.5, 4.9, 2.1), Rect2(11.8, 6.4, 2.15, 4.7),
	Rect2(15.1, 14.6, 2.2, 4.6), Rect2(2.1, 2, 4, 2.1),
	Rect2(10.6, 1.3, 4.9, 2.2), Rect2(20, 12.25, 4.35, 2.1),
	Rect2(16, 0, 1.35, 6.2), Rect2(24.65, 0, 1.35, 6.2)]
const BOXES := [
	Rect2(7.9, 15.4, 1.4, 1.4), Rect2(6.45, 15.8, 1.35, 1.35),
	Rect2(2.1, 8.5, 1.6, 1.6), Rect2(8.6, 8.1, 1.55, 1.55),
	Rect2(10.45, 17.9, 1.65, 1.65), Rect2(12.0, 18, 1.5, 1.5),
	Rect2(17.1, 10.5, 1.65, 1.65), Rect2(18.8, 10.6, 1.4, 1.4),
	Rect2(22.2, 17.6, 1.7, 1.7), Rect2(1.3, 18.5, 1.7, 1.7),
	Rect2(14.05, 3.72, 1.62, 1.55)]
const GENERATOR := Rect2(5, 5.6, 3.2, 1.85)
const SAFE := Rect2(20.05, 0.8, 1.9, 1.3)
const ROUTES := [
	[Vector2(2,12), Vector2(12.8,12)],
	[Vector2(10.85,4.5), Vector2(10.85,11.54), Vector2(15.5,11.54), Vector2(15.5,6.85), Vector2(15.5,11.54), Vector2(10.85,11.54)],
	[Vector2(18.3,8.65),Vector2(24.8,8.65),Vector2(24.8,16.25),Vector2(18.45,16.25),Vector2(18.45,13.5),Vector2(18.45,16.25),Vector2(24.8,16.25),Vector2(24.8,8.65)]]
const FOV := 0.54
const REACH := 7.1
const RADIUS := 0.34
const COOLDOWN := 6.0
const THROW_RANGE := 7.0

const TOOLS := ["Dart","Decoder","Scout","Uniform","Charge","Veil","Echo","Scrambler","Double","Spectre"]
const HELP := [
	"Sedate the closest visible guard within 5 m for 9 s.",
	"Loop nearby machines or open a service hatch within 6 m.",
	"Fly a scout ahead. Steer to photograph or scan, then recall.",
	"Walk past human guards for 9 s. Keep 2 m clear and stay quiet.",
	"Plant a stun charge. Trigger it again or wait 5 s. Radius 4 m.",
	"Use the dock cloak to pass humans and cameras for 6 s.",
	"Broadcast your position in 4 s. Move away to draw a patrol.",
	"Shut down every camera and drone for 8 s.",
	"Sedate up to two guards in sight within 6 m for 9 s.",
	"Scout through walls and loop machines within 4 m on recall."
]
const NEW_FIELDS := ["alarm","confirmed","last_seen","special","stock","masked","fuse",
	"mine","scouting","probe","expert","blackout","intel","intel_pos","passkey","vented"]
var bounds := SIZE
var alarm := 0.0
var confirmed := false
var last_seen := Vector2.ZERO
var cause := ""
var special := 0
var stock := 2
var masked := 0.0
var fuse := 0.0
var mine := Vector2.ZERO
var scouting := false
var probe := Vector2.ZERO
var expert := false
var blackout := false
var intel := false
var intel_pos := Vector2(23.6,10)
var passkey := false
var vented := false
var departure := 0.0
var report := ""
var report_time := 0.0
var chatter:=""
var comm_time:=0.
var nav: AStarGrid2D
var nav_state: Array
var id := 1
var district := 0
var title := "Pier 09"
var kit := ""
var selected := "Decoy"
var shot := "Decoy"
var paths := ROUTES
var carrying := false
var solid: Array = []
var player := START
var facing := Vector2(0.4, -0.92)
var agents: Array = []
var phase := 0
var outcome := ""
var detection := 0.0
var watched := false
var time := 0.0
var stride := 0.0
var sneak := false
var throws := 0
var alerts := 0
var tool_uses := 0
var loud_steps := 0
var retries := 0
var cooldown := 0.0
var aiming := false
var aim := Vector2.ZERO
var lure := Vector2.ZERO
var origin := Vector2.ZERO
var flight := -1.0
var ripple := 0.0
var pulse := 0.0
var noise_pos := Vector2.ZERO
var cues: Array[String] = []

func _init():
	for r in CARGO + BOXES + [GENERATOR, SAFE, GATE]:
		solid.append(r)
	for i in ROUTES.size():
		var p: Vector2 = [Vector2(8.5,12), Vector2(10.85,7.45), Vector2(21.7,8.65)][i]
		var waypoint: int = [1,1,1][i]
		var dir := p.direction_to(ROUTES[i][waypoint])
		agents.append({"pos":p, "angle":dir.angle(), "next":waypoint, "wait":0.0,
			"divert":0.0, "target":p, "trail":[], "stride":0.0, "sees":false})

func reach(g: Dictionary) -> float:
	return 0.0 if g.get("sleep",0)>0 else REACH

func cone_width(_g: Dictionary) -> float:
	return FOV

func sight(g: Dictionary, dir: Vector2) -> float:
	return cast(g.pos, dir, reach(g))

func snapshot() -> Dictionary:
	var state := {}
	for key in ["player","facing","agents","phase","time","detection","watched","stride",
			"throws","tool_uses","alerts","loud_steps","retries","cooldown","lure","origin",
			"flight","ripple","pulse","noise_pos","sneak"]+NEW_FIELDS:
		state[key] = get(key)
	return state.duplicate(true)

func restore(state: Dictionary):
	outcome = ""
	aiming = false
	for key in snapshot():
		if state.has(key):
			set(key, state[key].duplicate(true) if key=="agents" else state[key])
	if phase > 0:
		solid.erase(GATE)
	elif id==1 and not solid.has(GATE):
		solid.append(GATE)

func rank_index() -> int:
	return mini(alerts,3) # S, A, B, C

func clear(p: Vector2, radius: float = RADIUS) -> bool:
	if p.x < radius or p.y < radius or p.x > bounds.x-radius or p.y > bounds.y-radius:
		return false
	for r: Rect2 in solid:
		if r.grow(radius).has_point(p):
			return false
	return true

# Slab intersection in 2D. Return the first face along a unit ray.
func cast(p: Vector2, dir: Vector2, length: float, padding:=0.0) -> float:
	var inv := Vector2(1.0 / (dir.x if absf(dir.x)>0.00001 else 0.00001),
			1.0 / (dir.y if absf(dir.y)>0.00001 else 0.00001))
	var edge := (bounds.x-p.x if inv.x >= 0 else -p.x) * inv.x
	length = minf(length, minf(edge, (bounds.y-p.y if inv.y>=0 else -p.y)*inv.y))
	for r: Rect2 in solid:
		var a := (r.position-p-Vector2.ONE*padding)*inv
		var b := (r.end-p+Vector2.ONE*padding)*inv
		var near := maxf(minf(a.x,b.x),minf(a.y,b.y))
		var far := minf(maxf(a.x,b.x),maxf(a.y,b.y))
		if near <= far and far > 0.0 and near < length:
			length = maxf(near,0.0)
	return length

func vision_edge(g: Dictionary, samples: int) -> PackedVector2Array:
	var edge := PackedVector2Array()
	edge.resize(samples+1)
	for i in samples+1:
		var dir := Vector2.from_angle(g.angle+cone_width(g)*(2.0*i/samples-1.0))
		edge[i] = g.pos+dir*sight(g,dir)
	return edge

func in_reach() -> bool:
	return outcome=="" and not aiming and not scouting and phase < 3 and player.distance_to(GOALS[phase]) <= 1.65

func use():
	if not in_reach():
		return
	phase += 1
	cues.append("relay" if phase == 1 else "accept")
	if phase == 1:
		solid.erase(GATE)
	if phase == 3:
		outcome = "clear"

func begin_aim():
	if scouting or cooldown > 0 or outcome != "" or carrying or flight>=0 or aiming:
		return
	aiming = true
	# A quick tap of Smoke covers the courier. Steer to cover a crossing.
	aim = Vector2.ZERO if selected=="Smoke" else (player+facing*5.0).clamp(Vector2.ONE*0.25,bounds-Vector2.ONE*0.25)-player

func toss():
	if not aiming:
		return
	aiming = false
	origin = player
	shot = selected
	lure = player + aim
	flight = 0.0
	cooldown = COOLDOWN
	throws += 1

func impact():
	for guard in agents:
		if guard.get("role") not in ["camera","drone"] and not guard.get("standby",false) and guard.pos.distance_to(lure)<=9. and reach(guard)>0:
			chatter="Patrol  /  I heard that. Checking now."
			comm_time=2.2
			break
	ripple = 1.15
	hear(lure,9.0,5.6)
	cues.append("lure")

func hear(source: Vector2, radius: float, duration: float):
	for g in agents:
		if g.get("standby",false) or g.get("sleep",0)>0 or g.get("role","") in ["camera","drone"] or g.pos.distance_to(source) > radius or g.sees or (duration < 4.0 and (g.divert > 0.0 or g.get("search",0.0)>0)):
			continue
		g.search = 0.0
		if g.trail.is_empty() or g.pos.distance_to(g.trail.back()) > 0.25:
			g.trail.append(g.pos)
		g.target = source
		g.track = investigate(g.pos,source) if duration>=4 else []
		g.divert = duration-1.8
		g.wait = 0.0

# Check the last visible bearing, never the player's new position behind cover.
# Keep the previous waypoint and any interrupted investigation intact.
func search(g: Dictionary, dt: float) -> bool:
	if g.get("search",0.0)<=0.0: return false
	g.search = maxf(0.0,g.search-dt)
	var offset := sin(float(g.search)*TAU/1.5)*.48
	g.angle = rotate_toward(g.angle,g.bearing+offset,dt*3.1)
	return true

func patrol(g: Dictionary, route: Array, dt: float):
	var p: Vector2 = g.pos
	var target: Vector2 = route[g.next]
	var speed := float(g.get("speed", 1.52))
	if g.divert > 0:
		g.divert = maxf(0.0, g.divert-dt)
		target = g.target
		if not g.get("track",[]).is_empty():
			target=g.track[0]
			if p.distance_to(target)<.04:
				g.trail.append(p)
				g.track.pop_front()
				return
		speed = 2.8 if alarm>0 else 2.25
		# Leave room around an already occupied investigation point.
		for other in agents:
			if other.pos != p and other.pos.distance_to(p)<0.91 and other.pos.distance_to(target)<p.distance_to(target):
				speed = 0.0
				break
	elif not g.trail.is_empty():
		# Each noise can interrupt an investigation. Retrace clear segments.
		target = g.trail.back()
		speed = 2.45
		if p.distance_to(target) < 0.035:
			g.trail.pop_back()
			return
	if g.sees:
		target = player
		speed = 0.0
	if g.wait > 0 and not g.sees:
		if g.get("inspect",false):
			g.angle=rotate_toward(g.angle,g.inspect_angle,dt*2.4)
		g.wait -= dt
		return
	var delta := target - p
	if delta.length() < 0.035:
		if g.divert == 0 and g.trail.is_empty() and not g.sees:
			g.next = (g.next+1) % route.size()
			# The relief round visits a side station every other circuit.
			if g.next==2 and g.get("round",false):
				g.round_count=g.get("round_count",0)+1
				if not expert and g.round_count%2==1: g.next=0
			g.wait = g.get("dwell",0.85)
			g.inspect=false
			if id!=1 and route.size()>2 and g.get("role")!="drone" and g.next==route.size()-1:
				g.wait=1.6
				g.inspect=true
				g.inspect_angle=g.angle+PI*.48
		return
	g.angle = rotate_toward(g.angle, delta.angle(), dt*3.1)
	if absf(angle_difference(g.angle,delta.angle())) > 0.18:
		return
	var dest := p.move_toward(target, speed*dt)
	if clear(dest,0.28):
		g.pos = dest
		g.stride += p.distance_to(dest)
	elif g.divert > 0:
		# A brief footfall only gives a bearing. Strong noises have a route.
		g.target=p
		g.track=[]

func tick(dt: float, input: Vector2, quiet: bool):
	if outcome != "":
		return
	if scouting:
		probe=(probe+input*dt*6.5).clamp(Vector2.ONE*.4,bounds-Vector2.ONE*.4)
		input=Vector2.ZERO
		quiet=true
		dt*=.35
	if aiming:
		aim = (aim + input * dt * 8.2).limit_length(THROW_RANGE)
		aim = (player+aim).clamp(Vector2.ONE*0.25,bounds-Vector2.ONE*0.25)-player
		dt *= 0.2
		input = Vector2.ZERO
	time += dt
	alarm=maxf(0,alarm-dt)
	masked=maxf(0,masked-dt)
	report_time=maxf(0,report_time-dt)
	comm_time=maxf(0,comm_time-dt)
	if fuse>0:
		fuse=maxf(0,fuse-dt)
		if fuse==0: trigger()
	for guard in agents:
		if guard.get("sleep",0)>0:
			guard.sleep=maxf(0,guard.sleep-dt)
	cooldown = maxf(0,cooldown-dt)
	ripple = maxf(0,ripple-dt)
	pulse = maxf(0,pulse-dt)
	if flight >= 0:
		flight += dt*2.0
		if flight >= 1:
			flight = -1.0
			impact()
	sneak = quiet
	var old := player
	if input.length() > 0.01:
		facing = input.normalized()
		var step := input.limit_length(1.0)*dt*(2.25 if quiet else 4.25)*(0.68 if carrying else 1.0)
		if clear(player+Vector2(step.x,0)):
			player.x += step.x
		if clear(player+Vector2(0,step.y)):
			player.y += step.y
	var distance := old.distance_to(player)
	if int((stride+distance)/0.87) > int(stride/0.87):
		cues.append("soft" if quiet else "snow")
		if not quiet:
			loud_steps += 1
			if special==3: masked=0
			noise_pos = player
			pulse = 0.45
			hear(player,3.5,3.3)
	stride += distance
	update_security(dt)

func wet()->bool:
	return false

func update_security(dt:float):
	var previous:=watched
	watched=false
	var source:=""
	var nearest:=INF
	var contact:=false
	for i in agents.size():
		var g: Dictionary=agents[i]
		if reach(g)<=0:
			g.sees=false
			continue
		var saw:bool=g.sees
		if not search(g,dt): patrol(g,paths[i],dt)
		var line:Vector2=player-g.pos
		var gap:=line.length()
		var role:String=g.get("role","patrol")
		var inside:=absf(angle_difference(g.angle,line.angle()))<=cone_width(g)
		# The housing of a camera has no proximity sensor.
		var near:=role!="camera" and gap<.88
		g.sees=((inside and gap>.0001) or near) and gap<=sight(g,line.normalized())+.001
		if wet() and gap>1.5: g.sees=false
		if masked>0 and gap>=2 and (special==5 or role not in ["camera","drone"]):
			g.sees=false
		if g.sees:
			watched=true
			g.search=0.0
			g.bearing=line.angle()
			last_seen=player
			var touching:=near and gap<.73
			if touching or (not contact and gap<nearest):
				source="%s %02d  /  "%[role.capitalize(),i+1]+("contact" if touching else "line of sight")
				nearest=gap
				contact=touching
		elif saw and role not in ["camera","drone"]:
			g.bearing=g.get("bearing",g.angle)
			g.search=1.5
	var rate:=.85 if sneak else 1.38
	if expert: rate*=1.17
	detection=1.0 if contact else clampf(detection+dt*(rate if watched else -.8),0,1)
	if watched and not confirmed and detection>=.32:
		alerts+=1
		confirmed=true
		cues.append("alarm")
		dispatch()
		chatter="Control  /  Close in on last sighting."
		comm_time=3.
	if confirmed and watched: alarm=9.0
	if previous and not watched and confirmed:
		dispatch()
		chatter="Patrol  /  Lost visual. Cover the flanks."
		comm_time=3.
	if detection<=0:
		confirmed=false
	if detection>=1:
		outcome="caught"
		cause=source

func dispatch():
	alarm=9
	cues.append("radio")
	var slot:=0
	for g in agents:
		if g.get("standby",false) or g.get("role") in ["drone","camera"] or g.get("sleep",0)>0 or g.sees: continue
		var target:=last_seen
		if slot>0:
			var flank:=last_seen+Vector2.from_angle(slot*2.4)*2.65
			if clear(flank): target=flank
		g.search=0.
		g.wait=0.
		g.trail.append(g.pos)
		g.target=target
		g.track=investigate(g.pos,target)
		g.divert=6.5
		slot+=1

# Navigation is built only when someone has to leave their scheduled beat.
# A one metre grid keeps routes off the half-cell gates. Save the bends in
# each guard's trail so a second disturbance can interrupt the return trip.
func investigate(p:Vector2,dest:Vector2)->Array:
	if segment_clear(p,dest): return []
	if not nav or solid!=nav_state:
		nav=AStarGrid2D.new()
		nav.region=Rect2i(Vector2i.ZERO,Vector2i(bounds))
		nav.offset=Vector2.ONE*.5
		nav.diagonal_mode=AStarGrid2D.DIAGONAL_MODE_NEVER
		nav.update()
		for x in int(bounds.x):
			for y in int(bounds.y):
				if not clear(Vector2(x+.5,y+.5),.29):
					nav.set_point_solid(Vector2i(x,y))
		nav_state=solid.duplicate()
	var start:=Vector2i(p)
	var finish:=Vector2i(dest.clamp(Vector2.ZERO,bounds-Vector2.ONE))
	if nav.is_point_solid(start):
		for off in [Vector2i.UP,Vector2i.DOWN,Vector2i.LEFT,Vector2i.RIGHT]:
			var node:Vector2i=start+off
			if nav.region.has_point(node) and not nav.is_point_solid(node) and segment_clear(p,nav.get_point_position(node)):
				start=node
				break
	var track: Array=[]
	var route:=nav.get_point_path(start,finish,true)
	var prev:=p
	for j in route.size():
		if j>0 and not segment_clear(prev,route[j]):
			track.append(route[j-1])
			prev=route[j-1]
	if not route.is_empty(): track.append(route[-1])
	return track

func segment_clear(a:Vector2,b:Vector2)->bool:
	return cast(a,a.direction_to(b),a.distance_to(b),.281)>=a.distance_to(b)-.0001

func message(s:String):
	report=s
	report_time=2.6

func in_view(pos:Vector2,limit:float)->bool:
	var diff:=pos-player
	return diff.length()<=limit and cast(player,diff.normalized(),diff.length())>=diff.length()-.01

func can_collect()->bool:
	if intel or aiming: return false
	if scouting: return probe.distance_to(intel_pos)<=1.4
	return in_view(intel_pos,1.4)

func rear_target()->Dictionary:
	if not sneak or carrying or aiming or scouting or watched: return {}
	for g in agents:
		if g.get("role") in ["camera","drone"] or g.get("standby",false) or not in_view(g.pos,1.6): continue
		if g.get("sleep",0)>0:
			if not passkey: return g
		elif (player-g.pos).normalized().dot(Vector2.from_angle(g.angle))<-.48:
			return g
	return {}

func extra_prompt()->String:
	if can_collect(): return "Read intel"
	var target:=rear_target()
	if not target.is_empty(): return "Take pass" if target.get("sleep",0)>0 else "Subdue"
	return ""

func file_text()->String:
	return "Intel filed  /  Read in briefing"

func extra_use():
	if can_collect():
		intel=true
		message(file_text())
		cues.append("radio")
		return
	var target:=rear_target()
	if not target.is_empty():
		if target.get("sleep",0)>0:
			passkey=true
			message("Service ID copied")
			cues.append("accept")
		else:
			disable(target)
			message("Subdued  /  Stay low to copy ID")

func disable(g:Dictionary):
	g.sleep=9.0
	g.sees=false
	g.search=0.
	cues.append("relay")

func jam(pos:Vector2,radius:float)->bool:
	var hit:=false
	for g in agents:
		if g.get("role") in ["camera","drone"] and pos.distance_to(g.pos)<=radius:
			g.offline=maxf(8,g.offline)
			hit=true
	return hit

func decode()->bool:
	return jam(player,6)

func trigger():
	fuse=0
	var echo:=special==6
	if not echo:
		for g in agents:
			if g.get("role") not in ["camera","drone"] and mine.distance_to(g.pos)<=4:
				disable(g)
		jam(mine,4)
	hear(mine,12,5.8)
	cues.append("lure")
	message("Echo broadcast" if echo else "Charge fired")

func deploy():
	if outcome!="" or aiming or carrying: return
	if scouting:
		if special==9: jam(probe,4)
		scouting=false
		cues.append("radio")
		return
	if fuse>0:
		trigger()
		return
	if stock<=0 or masked>0:
		message("No spare charges" if stock<=0 else "Cover already active")
		return
	match special:
		0,8:
			var hits: Array=[]
			for g in agents:
				if not g.get("standby",false) and g.get("role") not in ["drone","camera"] and g.get("sleep",0)<=0 and in_view(g.pos,6 if special==8 else 5):
					hits.append(g)
			if hits.is_empty():
				message("No guard in clear sight")
				return
			hits.sort_custom(func(a,b):return player.distance_to(a.pos)<player.distance_to(b.pos))
			disable(hits[0])
			if special==8 and hits.size()>1: disable(hits[1])
			message("Sedated  /  9 s")
		1,7:
			if not (decode() if special==1 else jam(player,1000)):
				message("No device in range")
				return
			message("Security bypassed")
		2,9:
			scouting=true
			probe=player
		3,5:
			masked=9 if special==3 else 6
		4,6:
			mine=player
			fuse=5 if special==4 else 4
	cues.append("accept")
	stock-=1
	tool_uses+=1
