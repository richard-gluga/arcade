extends "res://scripts/mission.gd"

const Campaign = preload("res://scripts/campaign.gd")
const ROLES := {"a":"patrol","b":"patrol","c":"patrol","k":"officer","f":"scout","d":"drone"}
const TIMED := ["sync","finish"]
const COURIER_ROUTE := [Vector2(11,7),Vector2(5,7)]
const EXTRA := ["done","spent","powered","timer","upload","selected","shot","other_cd",
	"carrying","mist","cloud","notice","notice_time","lamp_start","backup","pending_checkpoint","crossing_cd","access"]
var tasks: Array
var markers := {}
var blocks: Array[Rect2] = []
var boxes: Array[Rect2] = []
var gates: Array[Rect2] = []
var officer := -1
var drone := -1
var done := ""
var spent := "" # Marks selected at earlier steps, e.g. which lock was primed.
var powered := true
var timer := 0.0
var upload := 0.0
var other_cd := 0.0
var mist := 0.0
var cloud := Vector2.ZERO
var lamp_start := 0.0
var backup := 0.0
var original_route: Array
var notice := ""
var notice_time := 0.0
var revision := 0
var band:=0.
var hazard:=""
var reserve:=-1
var checkpoint:Dictionary={}
var pending_checkpoint:=false
var crossing_cd:=0.
var access:=false
var service_name:=""
var forced:=Vector2.ZERO

func _init(number: int):
	id = number
	district = Campaign.district(id)
	var entry: Dictionary = Campaign.FILES[id-1]
	title = entry.title
	kit = entry.kit
	tasks = entry.tasks
	solid.clear()
	agents.clear()
	paths = []
	var rows: PackedStringArray = entry.map.strip_edges().split("\n")
	var lanes := {}
	var cameras := 0
	for y in rows.size():
		var x := 0
		while x < rows[y].length():
			var mark := rows[y][x]
			var p := (Vector2(x,y)+Vector2.ONE*.5)*Campaign.CELL
			var width := 1
			match mark:
				"#":
					while x+width<rows[y].length() and rows[y][x+width]=="#":
						width+=1
					blocks.append(Rect2(p-Vector2.ONE,Vector2(width*Campaign.CELL,Campaign.CELL)))
				"o":
					boxes.append(Rect2(p-Vector2.ONE*.78,Vector2(1.56,1.56)))
				"|","-":
					var span := Vector2(0.2,2) if mark=="|" else Vector2(2,0.2)
					gates.append(Rect2(p-span*.5,span))
				"L","R","U","D",">","<","^","v":
					var machine := mark in "><^v"
					var angle: float = [0.0,PI,-PI*.5,PI*.5][("><^v" if machine else "RLUD").find(mark)]
					add_agent("camera" if machine else "lookout",[p],angle)
					if machine:
						cameras+=1
						if id in [35,36]:
							markers["XYZ"[cameras-1]]=p
						elif tasks[0][0]=="jam":
							markers[str(cameras+5)] = p
				"@":
					player = p
					markers[mark] = p
				".":
					pass
				_:
					if mark in ROLES:
						if not lanes.has(mark): lanes[mark]=[]
						lanes[mark].append(p)
					else:
						markers[mark] = p
			x+=width
	for mark in lanes:
		var route: Array = lanes[mark]
		if mark=="k":
			officer = agents.size()
			original_route = route
		if mark=="d": drone = agents.size()
		var dir: Vector2 = route[1]-route[0]
		add_agent(ROLES[mark],route,dir.angle())
	# The express runs faster between stations. The inspection radius includes
	# the approach and departure, so both ends have a longer usable window.
	if id==24: agents[drone].speed=3.65
	solid.append_array(blocks)
	solid.append_array(boxes)
	solid.append_array(gates)
	bounds=Vector2(rows[0].length(),rows.size())*Campaign.CELL
	facing = player.direction_to(bounds*.5)
	if id>31:
		band=entry.band*2.+1.
		hazard=entry.hazard
		intel_pos=markers.i
		reserve=agents.size()
		add_agent("response",[markers.s,markers.s],PI*.5)
		agents[reserve].standby=true
	if markers.has("j"): service_name=["Use tunnel","Enter vent","Ride lift","Use gantry","Use subway"][district]
	for i in agents.size():
		if agents[i].role in ["scout","patrol"]: add_round(i)
	if id<=31:
		# Place the optional paper trail away from the starting pad.
		for index in rows.size()*rows[0].length():
			var cell:=(index*43+id*23)%(rows.size()*rows[0].length())
			var x:=cell%rows[0].length()
			var y:=floori(float(cell)/rows[0].length())
			var place:=Vector2(x,y)*2+Vector2.ONE
			if rows[y][x]=="." and player.distance_to(place)>8:
				intel_pos=place
				break

func add_round(i:int):
	var start:Vector2=paths[i][0]
	var end:Vector2=paths[i][1]
	var dir:=start.direction_to(end)
	for span in [4.,2.]:
		for sign_x in [1.,-1.]:
			for anchor in [start,end,(start+end)*.5]:
				var side:Vector2=anchor+dir.orthogonal()*span*sign_x
				if Geometry2D.get_closest_point_to_segment(player,anchor,side).distance_to(player)<7.3 or not clear(side) or not segment_clear(anchor,side): continue
				var trip: Array=[start,end]
				if anchor!=end: trip.append(anchor)
				trip.append(side)
				if anchor!=start: trip.append(anchor)
				paths[i]=trip
				agents[i].round=true
				return

func add_agent(role: String, route: Array, angle: float):
	paths.append(route)
	agents.append({"role":role,"pos":route[0],"angle":angle,"home":angle,
		"next":1 if route.size()>1 else 0,"wait":0.0,"divert":0.0,"target":route[0],
		"trail":[],"stride":0.0,"sees":false,"offline":0.0,"speed":
		{"drone":2.35,"scout":2.15,"officer":1.25}.get(role,1.52)})

func snapshot() -> Dictionary:
	var state := super.snapshot()
	for key in EXTRA: state[key]=get(key)
	if id>31: state.checkpoint=checkpoint
	return state

func restore(state: Dictionary):
	# Version 2 has no reserve camera. Insert it before the moving patrols,
	# preserving their exact positions and any distraction in progress.
	if id==31 and state.agents.size()==agents.size()-1:
		state=state.duplicate(true)
		state.agents.insert(1,agents[1].duplicate(true))
		if state.phase==4: state.backup=3.0
	super.restore(state)
	for i in agents.size():
		if paths[i].size()>2 and agents[i].role in ["scout","patrol"]: agents[i].round=true
	if id==16: paths[officer]=COURIER_ROUTE if phase>=2 else original_route
	if id==24: agents[drone].speed=3.65
	if id==22:
		for token in done+spent:
			if token in "678": agents[int(token)-6].offline=INF
	sync_gates()
	revision+=1

func reach(g: Dictionary) -> float:
	if g.get("standby",false) or g.get("sleep",0)>0: return 0.0
	if id==3: return 5.4
	if id==31 and g.role=="camera" and g.pos.y>20 and phase<4: return 0.0
	if g.role in ["camera","drone"] and (not powered or g.offline>0):
		return 0.0
	return {"camera":8.4,"drone":6.4,"lookout":7.8,"scout":5.6,"officer":5.1}.get(g.role,REACH)

func cone_width(g: Dictionary) -> float:
	return {"camera":.32,"drone":.42,"lookout":.44,"scout":.62}.get(g.role,FOV)

func sight(g: Dictionary, dir: Vector2) -> float:
	var length := super.sight(g,dir)
	# Clip the same rays used for detection, the projected fan and radar.
	if mist>0:
		var delta: Vector2 = cloud-g.pos
		var along := delta.dot(dir)
		var disc := 4.0-delta.length_squared()+along*along
		if disc>0 and along+sqrt(disc)>0:
			length = minf(length,maxf(.73,along-sqrt(disc)))
	return length

func patrol(g: Dictionary, route: Array, dt: float):
	if route.size()>1:
		# At the two loading bays the relief guard turns toward the plant.
		# Tiny offsets after a side round must not flip a 180-degree turn.
		if id in [12,20] and g.role=="patrol" and not g.sees and g.divert<=0 and g.trail.is_empty():
			var heading:float=(route[g.next]-g.pos).angle()
			if absf(angle_difference(g.angle,heading))>PI-.14:
				g.angle=rotate_toward(g.angle,-PI*.5,dt*3.1)
				return
		# Roof patrols survey the edge at each turn. Array scouts double
		# back quickly and slow to watch the far end on alternate passes.
		if district==3 and g.role=="patrol" and g.wait>0 and not g.sees:
			g.angle=rotate_toward(g.angle,(route[g.next]-g.pos).angle(),dt*1.25)
		if district==4 and g.role=="scout": g.dwell=.25 if g.next==1 else 1.3
		super.patrol(g,route,dt)
		return
	g.divert = maxf(0,g.divert-dt)
	var desired: float = g.home+sin(time*(.92 if g.role=="camera" else .7))*.98
	if g.divert>0: desired = (g.target-g.pos).angle()
	if g.sees and g.role=="lookout": desired = (player-g.pos).angle()
	g.angle = rotate_toward(g.angle,desired,dt*3.1)
	g.trail.clear()

func can_swap_tool() -> bool:
	return not scouting and not kit.is_empty() and not carrying and not aiming and flight<0 and outcome==""

func swap_tool():
	if not can_swap_tool(): return
	selected = kit if selected=="Decoy" else "Decoy"
	var old := cooldown
	cooldown = other_cd
	other_cd = old

func toss():
	if not aiming: return
	super.toss()
	if shot!="Decoy":
		throws-=1
		tool_uses+=1
		cooldown=9

func impact():
	match shot:
		"Decoy":
			super.impact()
			if verb()=="bell":
				var mark := nearest(lure)
				if lure.distance_to(point(mark))<=1.7: complete(mark)
		"Smoke":
			mist = 4.0
			cloud = lure
			cues.append("relay")
			revision+=1
		"Pulse":
			cues.append("relay")
			ripple = 1.15
			for g in agents:
				if g.role in ["camera","drone"] and g.pos.distance_to(lure)<=4.0:
					g.offline = maxf(g.offline,6.0)
					if verb()=="jam" and g.role=="camera":
						var mark := nearest(g.pos)
						if g.pos==point(mark):
							g.offline = INF
							complete(mark)

func task() -> Array:
	return tasks[mini(phase,tasks.size()-1)]

func verb() -> String:
	return "" if phase>=tasks.size() else task()[0]

func quota() -> int:
	return task()[4] if task().size()>4 else 1

func targets() -> String:
	if phase>=tasks.size(): return ""
	var keys: String = task()[1]
	if keys=="!": keys="678" if id==22 else "XYZ"
	if verb()=="syncside": keys="4" if spent.ends_with("2") else "5"
	var choices := ""
	for key in keys:
		if key in done: continue
		if verb()=="sync" and spent.ends_with(key): continue
		if verb()=="remaining" and key in spent: continue
		choices += key
	return choices

func point(mark: String) -> Vector2:
	if mark=="*": return agents[officer].pos
	return markers[mark]

func nearest(from: Vector2, usable_only := false) -> String:
	var choice := ""
	var distance := INF
	for mark in targets():
		if usable_only and requirement(mark)!="": continue
		var d := from.distance_squared_to(point(mark))
		if d < distance:
			distance = d
			choice = mark
	return choice

func focus_target() -> String:
	var available := nearest(player,true)
	return nearest(player) if available.is_empty() else available

func cycle_time() -> float:
	return fposmod(time-lamp_start,8.0)

func lit() -> bool:
	return cycle_time()<4.5

func stop_radius() -> float:
	return 5.0 if id==24 else 2.65

func docked(mark: String) -> bool:
	return point(mark).distance_to(agents[drone].pos)<=stop_radius()

func requirement(mark: String) -> String:
	var v := verb()
	if scouting and v not in ["badge","photo","cycle","witness"]: return "Recall scout"
	var delta := point(mark)-(probe if scouting else player)
	var gap := delta.length()
	var range_m := 1.65
	if v in ["photo","cycle","witness"]: range_m=6.2
	if v=="badge": range_m=4.2
	if v in ["bell","lure","jam"] or gap>range_m: return "Far"
	if gap>0.01 and cast(probe if scouting else player,delta/gap,gap)<gap-.01 and not (scouting and special==9): return "Blocked view"
	if v in ["badge","photo","cycle","witness","hold"] and watched: return "Break sight"
	if v=="hide" and (watched or detection>.001): return "Lose pursuit"
	if v=="cycle" and not lit(): return "Wait for light"
	if v=="witness" and not docked(mark): return "Wait for drone"
	if v=="restore":
		for gate in gates:
			if gate.grow(.4).has_point(player): return "Gate blocked"
			for g in agents:
				if gate.grow(.4).has_point(g.pos): return "Gate blocked"
	return ""

func in_reach() -> bool:
	return outcome=="" and not aiming and upload<=0 and not nearest(player,true).is_empty()

func use():
	if not in_reach(): return
	var mark := nearest(player,true)
	if verb()=="hold":
		upload=.001
		cues.append("accept")
	else:
		complete(mark)

func power(on: bool):
	if powered==on: return
	powered = on
	sync_gates()
	revision+=1

func gates_closed() -> bool:
	match id:
		36: return powered and phase<2
		6,27: return phase<2
		9: return phase<1
	return powered

func sync_gates():
	for gate in gates:
		if gates_closed():
			if not solid.has(gate): solid.append(gate)
		else:
			solid.erase(gate)

func notify(message: String, duration := 2.5):
	notice=message
	notice_time=duration

func complete(mark: String):
	var v := verb()
	if v=="" or mark not in targets(): return
	done+=mark
	cues.append("relay" if v in ["power","restore","swap","sync"] else "accept")
	if v=="badge": passkey=true
	if v=="noise": hear(point(mark),8,5.6)
	if done.length()<quota(): return
	match v:
		"power","sync": power(false)
		"restore": power(true)
		"noise":
			if id==17: lamp_start=time
		"swap":
			if id==16:
				paths[officer]=COURIER_ROUTE
				agents[officer].next=0
				agents[officer].wait=0.0
				notify("Courier redirected west")
		"hold":
			if id==31: backup=3.0
		"haul","remaining": carrying=true
		"drop": carrying=false
		"start": timer=22 if id==35 else 14
		"finish": timer=0
	if v=="sync": timer=0
	if v=="bell" and not gates.is_empty() and not has_power_task(): power(false)
	spent+=done
	done=""
	phase+=1
	if (id in [6,27] and phase==2) or (id==9 and phase==1):
		sync_gates()
		revision+=1
		notify({6:"Crane raised · lane open",9:"Plate down · gate open",27:"Service gates open"}[id])
	if phase>=tasks.size(): outcome="clear"
	elif id>31 and phase in [3,6]:
		pending_checkpoint=true

func has_power_task() -> bool:
	for step in tasks:
		if step[0]=="power": return true
	return false

func tick(dt: float, input: Vector2, quiet: bool):
	if outcome!="": return
	var elapsed := dt*(.2 if aiming else (.35 if scouting else 1.))
	if reserve>=0 and alarm==0:
		var responder:Dictionary=agents[reserve]
		if not responder.standby and responder.trail.is_empty() and responder.pos.distance_to(markers.s)<.1:
			responder.standby=true
	other_cd=maxf(0,other_cd-elapsed)
	for g in agents:
		g.offline=maxf(0,g.offline-elapsed)
	notice_time=maxf(0,notice_time-elapsed)
	if backup>0:
		backup=maxf(0,backup-elapsed)
		if backup==0:
			power(true)
			notify("Runway camera live · use Pulse")
			cues.append("relay")
	if mist>0:
		mist=maxf(0,mist-elapsed)
		if mist==0: revision+=1
	if id>31: environment(elapsed,input,quiet)
	super.tick(dt,input,quiet)
	if pending_checkpoint and outcome=="" and alarm==0 and detection<=0 and not scouting:
		pending_checkpoint=false
		checkpoint={}
		checkpoint=snapshot()
		checkpoint.checkpoint={}
		cues.append("radio")
		message("Checkpoint saved  /  Sector "+str(1+floori(phase/3.)))
	if outcome!="": return
	if verb() in TIMED:
		timer=maxf(0,timer-elapsed)
		if timer==0:
			retries+=1
			spent=spent.left(-1)
			phase-=1
			notify("Window closed · "+task()[3].to_lower()+" again")
	if upload>0:
		var mark := nearest(player,true)
		if mark.is_empty() or aiming:
			upload=0
			notify("Interrupted · stay hidden nearby",1.8)
			retries+=1
		else:
			upload+=elapsed
			if upload>=2.1:
				upload=0
				complete(mark)
	if verb()=="lure":
		var mark := targets()[0]
		for g in agents:
			if g.divert>0 and g.pos.distance_to(point(mark))<1.6:
				complete(mark)
				break

func dispatch():
	if reserve>=0:
		var backup_guard:Dictionary=agents[reserve]
		if player.distance_to(backup_guard.pos)>4.: backup_guard.standby=false
	super.dispatch()

func decode()->bool:
	if service_name!="" and not access and minf(player.distance_to(markers.j),player.distance_to(markers.z))<=6.:
		access=true
		return true
	return super.decode()

func trigger():
	if special==4 and service_name!="" and minf(mine.distance_to(markers.j),mine.distance_to(markers.z))<=4:
		access=true
	super.trigger()

func file_text()->String:
	if service_name!="": return "Intel filed  /  Service route mapped"
	return super.file_text()

func service_open()->bool:
	return intel or passkey or access or (masked>0 and special==3)

func hatch()->String:
	if service_name=="" or carrying or scouting or aiming: return ""
	for token in "jz":
		if in_view(point(token),1.45): return token
	return ""

func extra_prompt()->String:
	var nearby:=super.extra_prompt()
	if nearby!="": return nearby
	if hatch()!="":
		return service_name if service_open() else "Inspect lock"
	return ""

func extra_use():
	if super.extra_prompt()!="":
		super.extra_use()
		return
	var token:=hatch()
	if token=="": return
	if not (service_open()):
		message("Requires intel, ID, Decoder or Charge")
		return
	var dest:=point("j" if token=="z" else "z")
	for g in agents:
		if reach(g)>0 and g.pos.distance_to(dest)<1.35:
			message("Patrol at exit  /  Try again")
			return
	player=dest
	vented=true
	cues.append("relay")
	message("Service route  /  "+service_name.trim_prefix("Use ").trim_prefix("Ride ").trim_prefix("Enter ").capitalize())

func train_x()->float:
	return fposmod(time*8.,bounds.x+44.)-17.

func cycle()->float:
	return fposmod(time,12.)

func wet()->bool:
	return id==34 and absf(player.y-band)<1.65 and cycle()<8.

func environment(dt:float,input:Vector2,quiet:bool):
	crossing_cd=maxf(0,crossing_cd-dt)
	forced=Vector2.ZERO
	match id:
		32:
			if absf(player.y-band)<1.62 and absf(player.x-train_x())<5.4 and crossing_cd<=0:
				# The safety fence pushes the courier to the nearest platform.
				player.y=band+(-1.75 if player.y<band else 1.75)
				crossing_cd=.45
				message("Express passing  /  Stand clear")
		33:
			if powered and absf(player.y-band)<1.03:
				forced.x=2.9 if cycle()<6 else -2.9
		35:
			if absf(player.y-band)<2.3 and cycle()<7 and not quiet:
				forced.x=-3.7
		36:
			if absf(player.y-scan_y())<.75 and input.length()>.1 and not scouting and powered and crossing_cd<=0:
				crossing_cd=2
				hear(player,11,5.8)
				message("Motion ping  /  Patrol diverted")
				cues.append("radio")
	if forced!=Vector2.ZERO and clear(player+forced*dt): player+=forced*dt

func scan_y()->float:
	return bounds.y*(.5-.5*cos(time*.48))
