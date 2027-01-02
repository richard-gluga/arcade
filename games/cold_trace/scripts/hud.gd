extends Control

const Dossier=preload("res://scripts/dossier.gd")
const Campaign = preload("res://scripts/campaign.gd")
const Layout = preload("res://scripts/mission.gd")
const FACE = preload("res://art/fonts/display.tres")
const BASE := Color("061522e8")
const PALE := Color("eefbff")
const AQUA := Color("5fffee")
const YELLOW := Color("ffcb57")
const RED := Color("ff6444")
const DIM := Color("92afc4")
const INK := Color("061522")
var game
var sim
var cam: Camera3D
var pad := false
var mid: Vector2
var radar_origin: Vector2

# Never tell a player that a usable fraction of a second is already gone.
static func countdown(seconds: float) -> String:
	return "%.1f"%(.1*ceilf(seconds*10.))

func fit(p: Vector2,s: String,px: int,width: float,tint := PALE):
	while px>18 and FACE.get_string_size(s,HORIZONTAL_ALIGNMENT_LEFT,-1,px).x>width:
		px-=1
	label(p,s,px,tint)

func line(a: Vector2,b: Vector2,c: Color,w := 2.0):
	draw_line(a,b,c,w,true)

func label(p: Vector2,s: String,px: int,tint := PALE,center := false):
	if center:
		p.x -= FACE.get_string_size(s,HORIZONTAL_ALIGNMENT_LEFT,-1,px).x*0.5
	draw_string(FACE,p.round(),s,HORIZONTAL_ALIGNMENT_LEFT,-1,px,tint)

func panel(p: Vector2,w: float,h: float,c := BASE):
	draw_colored_polygon([p,p+Vector2(w,0),p+Vector2(w,h-12),p+Vector2(w-12,h),p+Vector2(0,h)],c)

func diamond(p: Vector2,r: float,c: Color,filled := false,w := 2.4):
	var pts := PackedVector2Array([p+Vector2.UP*r,p+Vector2.RIGHT*r,p+Vector2.DOWN*r,p+Vector2.LEFT*r,p+Vector2.UP*r])
	if filled:
		draw_colored_polygon(pts,c)
	else:
		draw_polyline(pts,c,w,true)

func project(p: Vector2, height := 0.0) -> Vector2:
	return cam.unproject_position(Vector3(p.x,height,p.y))

func world_marks():
	var at := project(sim.player)
	var pointer := project(sim.player+sim.facing)-at
	var a := pointer.angle()
	var ring := Transform2D(0,Vector2(1,0.64),0,at)
	for i in 4:
		var pts := PackedVector2Array()
		for j in 14:
			pts.append(ring*(Vector2.from_angle(i*PI/2+j*0.097+0.14)*42))
		draw_polyline(pts,Color("042a3fb0"),6,true)
		draw_polyline(pts,AQUA,3,true)
	var tip := at+pointer*0.91
	var dir := Vector2.from_angle(a)
	draw_colored_polygon([tip+dir*9,tip-dir*6+dir.orthogonal()*9,tip-dir*6-dir.orthogonal()*9],AQUA)
	if sim.id>1:
		campaign_marks()
	elif sim.phase < 3 and not sim.aiming:
		var dest := project(Layout.GOALS[sim.phase],2.32)
		var p := dest.clamp(Vector2(47,129),size-Vector2(47,126))
		if p.x>radar_origin.x-133 and p.y<254:
			p.y = 254
		if p.x<size.x-radar_origin.x+288 and p.y<166:
			p.y = 166
		p.y += sin(sim.time*3.7)*3
		diamond(p,29,INK,true)
		diamond(p,25,YELLOW,true)
		diamond(p,20,INK,true)
		if sim.phase == 0:
			var bolt := PackedVector2Array([Vector2(4,-13),Vector2(-9,2),Vector2(-2,2),Vector2(-5,13),Vector2(9,-2),Vector2(2,-2)])
			draw_colored_polygon(Transform2D(0,p)*bolt,YELLOW)
		elif sim.phase == 1:
			draw_rect(Rect2(p-Vector2(11,5),Vector2(22,13)),YELLOW)
			draw_rect(Rect2(p-Vector2(5,9),Vector2(10,6)),YELLOW,false,2)
			line(p+Vector2(-4,-5),p+Vector2(-4,8),INK)
			line(p+Vector2(4,-5),p+Vector2(4,8),INK)
		else:
			line(p+Vector2(-10,0),p+Vector2(9,0),YELLOW,3)
			draw_polyline([p+Vector2(1,-8),p+Vector2(10,0),p+Vector2(1,8)],YELLOW,3,true)
		var towards := (dest-p).normalized() if dest.distance_to(p)>12 else Vector2.DOWN
		var t := p+towards*34
		draw_colored_polygon([t+towards*9,t+towards.orthogonal()*7,t-towards.orthogonal()*7],YELLOW)
	for g in sim.agents:
		if g.get("standby",false): continue
		if sim.reach(g)>0 and g.get("role")!="camera":
			overlay_ring(g.pos,.88*size.y/15.1,Color("ffab8796"))
			overlay_ring(g.pos,.73*size.y/15.1,Color("ff604dc0"))
		if sim.reach(g)<=0:
			var p:=project(g.pos,2.17)
			draw_circle(p,17,INK)
			var off:float=maxf(g.get("sleep",0),g.get("offline",0))
			label(p+Vector2(0,9),"×" if is_inf(off) or off<=0 else str(ceili(off)),26,AQUA,true)
		elif g.divert>0 or g.get("search",0.0)>0 or g.sees:
			var p := project(g.pos,2.34)
			draw_circle(p,16,INK)
			label(p+Vector2(0,10),"!" if g.sees else "?",30,RED if g.sees else YELLOW,true)

func map_at(pos: Vector2) -> Vector2:
	return radar_origin+(pos-sim.bounds/2).rotated(PI/4)*(232./(sim.bounds.x+sim.bounds.y))

func map_rect(r: Rect2, col: Color):
	draw_colored_polygon([map_at(r.position),map_at(Vector2(r.end.x,r.position.y)),map_at(r.end),map_at(Vector2(r.position.x,r.end.y))],col)

func radar():
	var p := radar_origin
	panel(p-Vector2(94,94),188,188,Color("061725e9"))
	for i in range(-3,4):
		line(p+Vector2(-91,i*23),p+Vector2(91,i*23),Color("325b6e5f"),1)
		line(p+Vector2(i*23,-91),p+Vector2(i*23,91),Color("325b6e5f"),1)
	for s in [-1,1]:
		for t in [-1,1]:
			var corner := p+Vector2(s*93,t*93)
			line(corner,corner-Vector2(17*s,0),DIM)
			line(corner,corner-Vector2(0,17*t),DIM)
	map_rect(Rect2(Vector2.ZERO,sim.bounds),Color("2e4d60"))
	for r in sim.solid:
		map_rect(r,RED if r==Layout.GATE or (sim.id>1 and r in sim.gates) else Color("0d2333"))
	for i in sim.agents.size():
		if sim.agents[i].get("standby",false): continue
		var a := map_at(sim.agents[i].pos)
		if sim.reach(sim.agents[i])<=0:
			line(a-Vector2(3,3),a+Vector2(3,3),DIM)
			line(a-Vector2(-3,3),a+Vector2(-3,3),DIM)
			continue
		var pts := PackedVector2Array([a])
		var outline: PackedVector2Array = game.site.outlines[i]
		for j in range(0,outline.size(),3):
			pts.append(map_at(outline[j]))
		draw_colored_polygon(pts,Color("ff673994"))
		draw_circle(a,4.1,RED)
	if sim.id>1:
		var bonus := Campaign.bonus_target(sim)
		for mark in sim.targets():
			diamond(map_at(sim.point(mark)),6,YELLOW,true)
			if mark==bonus: diamond(map_at(sim.point(mark)),10,AQUA)
		if sim.mist>0: draw_circle(map_at(sim.cloud),464./(sim.bounds.x+sim.bounds.y),Color(AQUA,.48))
	elif sim.phase < 3:
		diamond(map_at(Layout.GOALS[sim.phase]),7,YELLOW,true)
	if not sim.intel:
		draw_rect(Rect2(map_at(sim.intel_pos)-Vector2(3,4),Vector2(6,8)),PALE)
	if sim.id>1 and sim.service_name!="" and sim.service_open():
		var a:=map_at(sim.markers.j)
		var b:=map_at(sim.markers.z)
		draw_dashed_line(a,b,Color(AQUA,.66),1.6,6)
		for loc in [a,b]: draw_circle(loc,5,AQUA,false,2)
	if sim.scouting: diamond(map_at(sim.probe),6,PALE)
	if sim.alarm>0: diamond(map_at(sim.last_seen),8,RED)
	var me := map_at(sim.player)
	draw_circle(me,8,INK)
	draw_circle(me,5,AQUA)
	line(me,me+sim.facing.rotated(PI/4)*11,AQUA,3)

func prompt(action: String, alternate := false) -> String:
	return game.Controls.prompt(action, pad, game.options.buttons, alternate)

func back_action() -> String:
	return "quiet" if pad else "pause"

func key(p: Vector2, action: String, text: String, color := PALE):
	var cap := prompt(action)
	var span := 32.0
	if pad and cap.length() == 1:
		draw_circle(p+Vector2(16,0),16,color,true,-1,true)
		label(p+Vector2(16,9),cap,27,INK,true)
	else:
		span = maxf(span, FACE.get_string_size(cap,HORIZONTAL_ALIGNMENT_LEFT,-1,22).x+16)
		var rect := Rect2(p-Vector2(0,15),Vector2(span,30))
		draw_rect(rect,Color(color,0.14))
		draw_rect(rect,Color(color,0.8),false,1.4)
		label(p+Vector2(span/2.0,8),cap,22,color,true)
	label(p+Vector2(span+10,9),text,26,color)

func _draw():
	if not game: return
	sim = game.sim
	cam = game.site.camera
	mid = size*0.5
	var margin := maxf((size.x-1280)*0.5,0)+26
	var right := size.x-margin
	radar_origin = Vector2(right-94,120)
	weather()
	if sim.departure>0 and game.end_delay>0 and not game.choosing:
		panel(mid+Vector2(-162,286),324,52)
		label(mid+Vector2(0,321),"EXTRACTION    /    "+("%02d"%sim.id),28,AQUA,true)
		return
	feedback()
	world_marks()
	field_info(margin)
	var extra:String=sim.extra_prompt()
	if not game.paused and (sim.in_reach() or extra!="") and sim.outcome=="":
		var pos:=project(sim.probe,2.) if sim.scouting else project(sim.player)
		var anchor:=pos+Vector2(-112,50)
		# Leave the inspection ring and its marker clear of the button glyph.
		if sim.id>1:
			for token in sim.targets():
				var mark:=project(sim.point(token),1.86)
				if Rect2(anchor,Vector2(224,50)).grow(36).has_point(mark):
					anchor.x=mark.x+40 if mark.x<pos.x else mark.x-264
		anchor.x=clampf(anchor.x,15,size.x-239)
		anchor.y=minf(anchor.y,size.y-168)
		panel(anchor,224,50)
		var action:String=extra
		if sim.in_reach(): action=Layout.ACTIONS[sim.phase] if sim.id==1 else sim.task()[3]
		key(anchor+Vector2(16,25),"use",action,YELLOW)
	var p := Vector2(margin,26)
	panel(p,415 if sim.id>1 else 347,96)
	draw_rect(Rect2(p,Vector2(5,96)),YELLOW)
	label(p+Vector2(22,39),"%02d"%sim.id,34,YELLOW)
	line(p+Vector2(72,13),p+Vector2(62,40),DIM)
	label(p+Vector2(86,39),sim.title.to_upper(),35)
	diamond(p+Vector2(32,69),10,YELLOW)
	if sim.id==1:
		label(p+Vector2(54,78),Layout.ORDERS[mini(sim.phase,2)],27)
		if sim.phase==0 and sim.stride<1.5 and not sim.aiming and not game.paused and sim.outcome=="":
			panel(p+Vector2(0,103),275,44)
			label(p+Vector2(19,133),prompt("missions")+"    /    36 missions",24,AQUA)
	else:
		objective(p)
	if not sim.blackout or sim.scouting: radar()
	var bottom := size.y-26
	p = Vector2(margin,bottom-72)
	panel(p,237,72)
	var color := RED if sim.watched else (YELLOW if sim.detection>0 else AQUA)
	var center := p+Vector2(38,36)
	for s in [-1,1]:
		var lid := PackedVector2Array()
		for i in 17:
			lid.append(center+Vector2((i-8)*2.55,s*12*sin(i*PI/16)))
		draw_polyline(lid,color,3,true)
	draw_circle(center,6,color)
	if not sim.watched:
		line(center+Vector2(-14,16),center+Vector2(15,-16),INK,7)
		line(center+Vector2(-14,16),center+Vector2(15,-16),color,3)
	var status := "EXPOSED" if sim.watched else ("EVADING" if sim.detection>0 else ("SNEAKING" if sim.sneak else "HIDDEN"))
	if sim.masked>0 and not sim.watched: status="IN COVER"
	if sim.scouting and not sim.watched: status="SCOUTING"
	label(p+Vector2(75,37),status,29,color)
	for i in 14:
		draw_rect(Rect2(p+Vector2(76+10*i,47),Vector2(8,6)),color if i<ceil(sim.detection*14) else Color("456273"))
	if not game.paused and sim.outcome == "":
		action_bar(Vector2(right-612,bottom-62))
	if game.briefing:
		briefing()
	elif game.choosing:
		directory()
	elif game.paused:
		menu()
	elif sim.outcome != "":
		debrief()
	if game.save_failed:
		panel(Vector2(mid.x-200,size.y-84),400,52)
		label(Vector2(mid.x,size.y-48),"Save failed · check storage",27,RED,true)

func action_bar(p: Vector2):
	panel(p,612,62)
	key(p+Vector2(18,31),"quiet","Sneak",AQUA if sim.sneak else PALE)
	var tool: String = sim.selected if sim.cooldown<=0 else countdown(sim.cooldown)+"s"
	var locked: bool = sim.carrying or sim.scouting
	key(p+Vector2(186,31),"decoy","Locked" if locked else tool,PALE if sim.cooldown<=0 and not locked else DIM)
	if sim.id>1 and sim.can_swap_tool():
		var tab:=p+Vector2(164,-47)
		panel(tab,183,44)
		key(tab+Vector2(14,22),"swap",sim.kit if sim.selected=="Decoy" else "Decoy",AQUA)
	key(p+Vector2(315,31),"use","Cancel" if sim.aiming else "Use",YELLOW if sim.in_reach() or sim.aiming else PALE)
	line(p+Vector2(443,14),p+Vector2(443,48),Color("446176"),1.5)
	key(p+Vector2(459,31),"pause","Pause")

func overlay_ring(pos: Vector2, r: float, tint: Color):
	var pts := PackedVector2Array()
	var center := project(pos)
	for i in 49:
		pts.append(center+Vector2.from_angle(TAU*i/48)*r*Vector2(1,0.63))
	draw_polyline(pts,tint,2.0,true)

func feedback():
	var m := size.y/15.1
	var pos := project(sim.player)
	if sim.pulse > 0:
		overlay_ring(sim.noise_pos,(1-sim.pulse/0.45)*m*3.5,Color(PALE,sim.pulse*0.88))
	if sim.ripple>0 and sim.shot=="Pulse":
		overlay_ring(sim.lure,4*m,Color(AQUA,sim.ripple*.8))
	elif sim.ripple > 0:
		overlay_ring(sim.lure,(1-sim.ripple/1.15)*m*9.0,Color(YELLOW,sim.ripple*0.6))
		overlay_ring(sim.lure,(1-sim.ripple/1.15)*m*3.5,Color(YELLOW,sim.ripple*0.75))
	if sim.aiming:
		var goal: Vector2 = sim.player+sim.aim
		for i in 17:
			var t := i/16.0
			var dot := project(sim.player+sim.aim*t,(1-t)*1.15+sin(PI*t)*2.6)
			draw_circle(dot,4,INK)
			draw_circle(dot,2.7,YELLOW)
		if sim.selected!="Decoy":
			overlay_ring(goal,(2 if sim.selected=="Smoke" else 4)*m,Color(AQUA,.86))
		overlay_ring(goal,29,YELLOW)
		overlay_ring(goal,21,YELLOW)
		var p := Vector2(mid.x-184,31)
		panel(p,368,54)
		label(p+Vector2(184,36),sim.selected+"   /   Aim and release",25,YELLOW,true)
	elif sim.id>1 and sim.upload>0:
		draw_arc(pos,55,-PI*.5,-PI*.5+TAU*sim.upload/2.1,48,AQUA,6,true)
	if sim.flight>=0:
		var t: float = sim.flight
		var spot := project(sim.origin.lerp(sim.lure,t),(1-t)*1.15+sin(PI*t)*2.6)
		draw_circle(spot,8,INK)
		draw_circle(spot,5,YELLOW)
	if sim.detection>0:
		var hot := RED if sim.watched else YELLOW
		draw_arc(pos-Vector2(0,73),62,PI*1.2,PI*1.8,32,INK,10,true)
		draw_arc(pos-Vector2(0,73),62,PI*1.2,PI*(1.2+sim.detection*0.6),32,hot,6,true)

func weather():
	if sim.district in [2,3]: return
	var count := 180 if game.active_quality=="ultra" else 56
	for i in count:
		var rate := 0.45+0.94*fmod(i*0.754877,1)
		var p := Vector2(fposmod(i*1203.1+sim.time*63*rate+sin(sim.time+i)*12,size.x),
			fposmod(i*619.31+sim.time*84*rate,size.y))
		if sim.district==1:
			p.y=size.y-p.y
			line(p,p+Vector2(1,-4)*rate,Color(YELLOW,rate*.48),rate*1.7)
		else:
			line(p,p+Vector2(1.5,2.4)*rate,Color(PALE,rate*0.49),rate*1.85)

func menu():
	draw_rect(Rect2(Vector2.ZERO,size),Color("041423a5"))
	var p := mid-Vector2(370,384)
	panel(p,740,768,Color("071928fa"))
	draw_rect(Rect2(p,Vector2(6,768)),AQUA)
	label(p+Vector2(37,55),"COLD TRACE",43)
	label(p+Vector2(578,51),"PAUSED",31,AQUA)
	fit(p+Vector2(38,100),Campaign.FILES[sim.id-1].brief,27,666,YELLOW)
	var special := prompt("deploy")
	if pad: special += " / " + prompt("deploy",true)
	fit(p+Vector2(38,139),special+"   "+Layout.TOOLS[sim.special]+"  /  "+Layout.HELP[sim.special],25,666)
	var aim := prompt("decoy")
	if pad: aim += " or " + prompt("decoy",true)
	fit(p+Vector2(38,172),"Hold %s to aim. Release to throw. Press %s to cancel."%[aim,prompt("use")],25,666)
	var help := "Decoys draw guards within 9 m. Recharge takes 6 s."
	var swap := prompt("swap")
	if sim.kit=="Smoke": help=swap+" swaps tools. Smoke blocks sight for 4 s, but contact still counts."
	if sim.kit=="Pulse": help=swap+" swaps tools. Pulse disables machines within 4 m for 6 s."
	if sim.id>31: help=Campaign.FILES[sim.id-1].hazard+"    /    "+hazard_readout()
	if sim.id==22: help=swap+" selects Pulse. Marked lenses stay offline for good."
	fit(p+Vector2(38,205),help,25,666)
	panel(p+Vector2(28,226),682,55,Color("102e43"))
	diamond(p+Vector2(53,253),9,AQUA)
	fit(p+Vector2(76,263),"Bonus   /   "+Campaign.BONUSES[sim.id-1][0],25,453,AQUA)
	label(p+Vector2(610,263),"%d alerts   /   %s"%[sim.alerts,Campaign.RANKS[sim.rank_index()]],25,PALE,true)
	var graphics: String = {"auto":"Auto","ultra":"Ultra","sw_playtest":"Performance"}[game.quality]
	if game.quality=="auto":
		graphics += "  /  "+{"ultra":"Ultra","debug":"Debug","sw_playtest":"Software"}[game.active_quality]
	var o: Dictionary = game.options
	var values := ["","",graphics,str(o.music*10)+"%",str(o.effects*10)+"%","On" if o.mute else "Off",o.buttons,"",""]
	for i in game.MENU.size():
		var row := p+Vector2(28,294+i*43)
		var selected: bool = game.selection==i
		if selected:
			panel(row,682,40,AQUA)
		label(row+Vector2(17,29),game.MENU[i],29,INK if selected else PALE)
		if values[i]!="":
			label(row+Vector2(527,28),"<   "+values[i]+"   >",26,INK if selected else AQUA,true)
	var sneak := prompt("quiet")
	if pad: sneak += " or " + prompt("quiet",true)
	fit(p+Vector2(41,709),"Hold %s to sneak behind a guard. Press %s to subdue, again for ID."%[sneak,prompt("use")],24,662,DIM)
	label(p+Vector2(370,746),"%s   Confirm       /       %s   Resume"%[prompt("use"),prompt(back_action())],25,AQUA,true)

func debrief():
	draw_rect(Rect2(Vector2.ZERO,size),Color("04142399"))
	var clear: bool = sim.outcome=="clear"
	var p := mid-Vector2(360,220)
	var color := AQUA if clear else RED
	panel(p,720,440,Color("071928fa"))
	draw_rect(Rect2(p,Vector2(720,5)),color)
	label(p+Vector2(360,53),"%02d    /    %s    /    %s"%[sim.id,Campaign.DISTRICTS[sim.district].to_upper(),sim.title.to_upper()],27,DIM,true)
	var title := "CIPHER SECURED" if sim.id==1 else "MISSION CLEAR"
	if game.story and game.story_index==Campaign.COUNT: title="CAMPAIGN CLEAR"
	label(p+Vector2(360,113),title if clear else "COMPROMISED",54,color,true)
	panel(p+Vector2(38,138),644,118,Color("102e43"))
	if clear:
		diamond(p+Vector2(107,197),46,AQUA)
		label(p+Vector2(107,213),Campaign.RANKS[sim.rank_index()],48,AQUA,true)
		var record := "New best" if game.new_best else "Best %.1f s"%game.best
		label(p+Vector2(187,187),"%.1f s     /     %s"%[sim.time,record],31)
		label(p+Vector2(187,228),"Alerts   %d     /     Tools   %d     /     S at 0 alerts"%[sim.alerts,sim.throws+sim.tool_uses],25,DIM)
		var earned := Campaign.bonus_met(sim)
		label(p+Vector2(360,300),("Bonus earned" if earned else "Bonus missed")+"    /    "+Campaign.BONUSES[sim.id-1][0],26,YELLOW if earned else DIM,true)
	else:
		var tip := "Break sight behind cover before the meter fills."
		for g in sim.agents:
			if not g.sees: continue
			if g.pos.distance_to(sim.player)<.73 and g.get("role")!="camera":
				tip="Contact gives you away, even inside Smoke."
				break
			if g.get("role") in ["camera","drone"] and sim.kit=="Pulse":
				tip="Use Pulse to stop machines for six seconds."
		label(p+Vector2(360,188),tip,27,PALE,true)
		label(p+Vector2(360,228),"%.1f s     /     Alerts   %d     /     Tools   %d"%[sim.time,sim.alerts,sim.throws+sim.tool_uses],25,DIM,true)
		label(p+Vector2(360,300),sim.cause if sim.cause!="" else "Security confirmed your position",28,RED,true)
	var next := "Next mission" if sim.id<=30 else "Missions"
	if game.story: next="Next briefing" if game.story_index<Campaign.COUNT else "Missions"
	if clear and sim.id>31:
		var banner:=p-Vector2(0,145)
		panel(banner,720,133)
		label(banner+Vector2(34,35),"DISTRICT CLEAR   /   "+Layout.TOOLS[5+sim.district].to_upper()+" UNLOCKED",26,AQUA)
		for j in 2: fit(banner+Vector2(35,75+j*33),Dossier.CODA[sim.district][j],26,650)
	var checkpoint: bool = sim.id>31 and not sim.checkpoint.is_empty()
	var retry:="Checkpoint" if checkpoint else "Retry mission"
	var restart: bool = clear or checkpoint
	key(p+Vector2(104 if restart else 267,353),"use",next if clear else retry,color)
	if restart: key(p+Vector2(455,353),"quiet","Retry" if clear else "Restart",PALE)
	label(p+Vector2(360,411),prompt("missions")+"   /   Mission select",24,DIM,true)

func objective(p: Vector2):
	var order: String = sim.task()[2]
	if sim.quota()>1: order+="  %s/%s"%[sim.done.length(),sim.quota()]
	fit(p+Vector2(54,77),order,25,350)
	for i in sim.tasks.size():
		var w: float = 405.0/sim.tasks.size()
		draw_rect(Rect2(p+Vector2(6+w*i,93),Vector2(w-4,4)),AQUA if i<sim.phase else (YELLOW if i==sim.phase else DIM))
	if game.paused or sim.outcome!="": return
	var hint := ""
	if sim.id>31: hint=hazard_readout()
	match sim.verb():
		"cycle":
			hint=("Lit for   " if sim.lit() else "Light in   ")+countdown((4.5 if sim.lit() else 8.)-sim.cycle_time())+" s"
		"lure": hint="Decoy · draw a guard into the ring"
		"bell": hint="Land a decoy inside the ring"
		"jam": hint="Pulse · catch a lens in the radius"
		"hold":
			hint="Use · stay hidden nearby for 2.1 s"
			if sim.id==14 and sim.mist<=0: hint="Use Smoke to cover the upload"
			if sim.upload>0: hint="Stay hidden   "+countdown(2.1-sim.upload)+" s"
		"photo": hint="Clear view within 6.2 m"
		"badge": hint="Stay hidden within 4.2 m"
		"witness": hint="Watch for a double ring · 6.2 m"
		"haul","remaining": hint="Heavy load · slower, no throws"
		"start":
			if sim.id==10: hint="Run the delivery · 14 s to pour"
			elif sim.id>31: hint="Link within 22 s" if sim.id==35 else "Cast within 14 s"
	if sim.can_swap_tool():
		if sim.id==3 and sim.verb()=="photo" and sim.mist<=0:
			if sim.selected!="Smoke": hint=prompt("swap")+" to equip Smoke"
			elif sim.cooldown<=0: hint="Tap "+prompt("decoy")+" for cover"
		var required := "Pulse" if sim.verb()=="jam" else ("Decoy" if sim.verb() in ["bell","lure"] else "")
		if not required.is_empty() and sim.selected!=required:
			hint=prompt("swap")+"   /   Switch to "+required
	if not sim.aiming:
		var reason: String = sim.requirement(sim.focus_target())
		if reason not in ["","Far","Wait for light"]: hint=reason
	if sim.notice_time>0: hint=sim.notice
	if sim.timer>0:
		hint=("Run to the mould" if sim.id==10 else "Time left")+"    "+countdown(sim.timer)+" s"
	if sim.backup>0: hint="Backup cameras in   "+countdown(sim.backup)+" s"
	if not hint.is_empty():
		panel(p+Vector2(0,103),415,43)
		fit(p+Vector2(19,133),hint,24,382,YELLOW if sim.timer>0 or sim.backup>0 else PALE)

func campaign_marks():
	var targets: String = sim.targets()
	if targets.is_empty(): return
	var mark: String = sim.focus_target()
	var bonus := Campaign.bonus_target(sim)
	for token in targets:
		var at: Vector2=sim.point(token)
		var range_m := 1.7 if sim.verb()=="bell" else 1.6
		if sim.verb()=="witness":
			overlay_ring(at,size.y/15.1*sim.stop_radius(),Color(YELLOW,.76))
			if sim.docked(token): overlay_ring(at,size.y/15.1*sim.stop_radius()-7,AQUA)
		elif sim.verb() in ["bell","lure"]:
			overlay_ring(at,size.y/15.1*range_m,Color(YELLOW,.84))
		var dest:=project(at,2.5 if token=="*" else 1.86)
		# When standing on a console the Use prompt identifies it already.
		# Leave room above the hood for alert arcs and the smoke clock.
		if token==mark and (sim.upload>0 or sim.in_reach()) and at.distance_to(sim.player)<1.15:
			continue
		var ring := dest.clamp(Vector2(52,87),size-Vector2(52,159))
		if ring.x>radar_origin.x-133 and ring.y<254: ring.y=254
		if ring.x<size.x-radar_origin.x+368 and ring.y<208: ring.y=208
		if dest.distance_to(ring)>80 and token!=mark: continue
		var r:=24 if token==mark else 17
		if token==bonus: diamond(ring,r+8,AQUA,false,3.3)
		diamond(ring,r+3,INK,true)
		diamond(ring,r,YELLOW,true)
		diamond(ring,r-4,INK,true)
		if dest.distance_to(ring)>24:
			var forward:=ring.direction_to(dest)
			var tip:=ring+forward*10
			line(tip,ring-forward*8+forward.orthogonal()*8,YELLOW,3)
			line(tip,ring-forward*8-forward.orthogonal()*8,YELLOW,3)
		else:
			draw_circle(ring,5 if token==mark else 3,YELLOW)
	if sim.mist>0:
		overlay_ring(sim.cloud,2*size.y/15.1,Color(AQUA,.58))
		var tag:=project(sim.cloud,2.45)
		if tag.distance_to(project(sim.player,2.45))<86:
			tag.x+=105
		panel(tag-Vector2(33,19),66,36)
		label(tag+Vector2(0,8),countdown(sim.mist)+" s",23,AQUA,true)

func hazard_readout()->String:
	match sim.id:
		32:
			var eta:float=fposmod(sim.player.x-sim.train_x(),sim.bounds.x+44.)/8.
			return "Stand clear  /  Express" if absf(sim.player.x-sim.train_x())<6. else "Train crossing in  "+countdown(maxf(.1,eta-.7))+" s"
		33:
			if not sim.powered: return "Conveyor stopped"
			return "Belt reverses in  "+countdown(6.-fmod(sim.cycle(),6.))+" s"
		34:
			if sim.wet(): return "Hidden in rain  /  Keep 1.5 m clear"
			return ("Sprinklers on  "+countdown(8.-sim.cycle()) if sim.cycle()<8 else "Rain in  "+countdown(12.-sim.cycle()))+" s"
		35: return "Gusts  /  Sneak to brace" if sim.cycle()<7 else "Wind returns in  "+countdown(12.-sim.cycle())+" s"
		36: return "Stand still under the scan" if sim.powered else "Motion scan offline"
	return ""

func field_info(margin:float):
	if not sim.intel:
		var marker:=project(sim.intel_pos,.43)
		draw_rect(Rect2(marker-Vector2(9,11),Vector2(18,22)),INK)
		draw_rect(Rect2(marker-Vector2(7,9),Vector2(14,18)),PALE,false,2)
		for i in 3: line(marker+Vector2(-4,i*4-4),marker+Vector2(3,i*4-4),AQUA,1)
	var tool:String=Layout.TOOLS[sim.special]
	var tint:=AQUA if sim.stock>0 else DIM
	if sim.fuse>0:
		overlay_ring(sim.mine,4*size.y/15.1,YELLOW)
		tool="Fire  "+countdown(sim.fuse)
		tint=YELLOW
	elif sim.masked>0:
		tool+="  "+countdown(sim.masked)
		tint=YELLOW
	elif sim.scouting:
		tool="Recall"
		tint=YELLOW
	else: tool+="   ×"+str(sim.stock)
	var p:=Vector2(margin+245,size.y-88)
	if not game.paused and sim.outcome=="":
		panel(p,237,62)
		fit(p+Vector2(17,40),prompt("deploy")+"   /   "+tool,26,210,DIM if sim.aiming or sim.carrying else tint)
	if sim.scouting:
		draw_circle(project(sim.probe),21,AQUA,false,3)
		overlay_ring(sim.probe,4*size.y/15.1,Color(AQUA,.4))
	if sim.comm_time>0 and not sim.aiming and sim.outcome=="" and not game.paused:
		var note:=Vector2(mid.x-202,39)
		panel(note,430,42)
		fit(note+Vector2(15,29),sim.chatter,24,402,PALE)
	if sim.alarm>0:
		var tag:=Vector2(mid.x-153,105)
		panel(tag,306,42)
		label(tag+Vector2(153,29),"RADIO SEARCH     "+countdown(sim.alarm)+" s",24,RED,true)
	elif sim.report_time>0:
		var report:=Vector2(mid.x-228,size.y-185)
		panel(report,456,45)
		fit(report+Vector2(17,30),sim.report,25,420,AQUA)
	if sim.id>1 and sim.service_name!="" and sim.alarm<=0 and not sim.aiming and sim.outcome=="":
		var pos:=Vector2(margin,179)
		if sim.pending_checkpoint or (sim.id>31 and sim.time<6) or (sim.service_open() and sim.time<10.):
			panel(pos,372,39)
			fit(pos+Vector2(14,27),"Lose pursuit to save checkpoint" if sim.pending_checkpoint else ("Service route marked on radar" if sim.service_open() else "Service hatch  /  Intel, ID or tools"),23,345,AQUA)

func directory():
	draw_rect(Rect2(Vector2.ZERO,size),Color("041423dc"))
	var p:=mid-Vector2(536,415)
	panel(p,1072,830,Color("071928fa"))
	var id:int=game.cursor
	var zone:=Campaign.district(id)
	var entries:=Campaign.list_for(zone)
	draw_rect(Rect2(p,Vector2(1072,5)),AQUA)
	label(p+Vector2(36,63),"MISSION SELECT",46)
	for i in 3:
		var total:int=[game.records.size(),game.medals.size(),game.evidence.size()][i]
		label(p+Vector2(454+192*i,56),"%02d / 36  "%total+["CLEAR","BONUS","INTEL"][i],25,[AQUA,YELLOW,PALE][i])
	for i in 5:
		var q:=p+Vector2(38+i*201,90)
		panel(q,195,51,AQUA if zone==i else Color("132e42"))
		label(q+Vector2(97,34),Campaign.DISTRICTS[i],24,INK if zone==i else PALE,true)
	for i in entries.size():
		var j:int=entries[i]
		var q:=p+Vector2(38,164+i*62)
		if j==id: panel(q,478,55,YELLOW)
		elif j>31: panel(q,478,55,Color("123948"))
		var col:=INK if j==id else PALE
		label(q+Vector2(12,37),"%02d"%j,28,col if j==id else DIM)
		fit(q+Vector2(60,37),Campaign.FILES[j-1].title,28,192,col)
		if game.evidence.has(j): draw_rect(Rect2(q+Vector2(263,21),Vector2(10,14)),col,false,2)
		if game.records.has(j):
			fit(q+Vector2(292,37),"%.1f s"%game.records[j],24,80,INK if j==id else AQUA)
		if game.ranks.has(j):
			label(q+Vector2(405,38),Campaign.RANKS[game.ranks[j]],29,col,true)
		if game.medals.has(j): diamond(q+Vector2(450,28),10,INK if j==id else YELLOW,true)
	var file:Dictionary=Campaign.FILES[id-1]
	var tasks:Array=Layout.ORDERS if id==1 else file.tasks
	var origin:=p+Vector2(557,172)
	label(origin+Vector2(0,26),"DISTRICT FINALE    /    2 CHECKPOINTS" if id>31 else "OBJECTIVES",25,YELLOW)
	for i in tasks.size():
		var q:=origin+Vector2(8,63+i*(27 if id>31 else 38))
		diamond(q-Vector2(0,8),6,AQUA)
		fit(q+Vector2(23,0),tasks[i] if id==1 else tasks[i][2],23 if id>31 else 26,425)
	if id<=31:
		label(origin+Vector2(0,295),"GEAR",25,DIM)
		label(origin+Vector2(91,295),"Decoy"+("  /  "+file.kit if file.kit!="" else ""),27)
	line(origin+Vector2(0,351),origin+Vector2(463,351),DIM)
	diamond(origin+Vector2(10,378),9,YELLOW,game.medals.has(id))
	fit(origin+Vector2(34,386),Campaign.BONUSES[id-1][0],25,420,YELLOW)
	label(origin+Vector2(0,430),"Expert   "+("Clear" if game.elite.has(id) else "–")+"      /      No radar   "+("Clear" if game.blind.has(id) else "–"),24,AQUA)
	label(origin+Vector2(0,468),"Starting replaces the suspended attempt.",22,DIM)
	line(p+Vector2(39,680),p+Vector2(1034,680),Color("305169"))
	label(p+Vector2(536,722),"Left / Right   District      ·      Up / Down   Mission      ·      "+prompt(back_action())+"   Back",25,DIM,true)
	key(p+Vector2(67,771),"use","Quick start")
	key(p+Vector2(363,771),"decoy","Plan & read intel",YELLOW)
	key(p+Vector2(706,771),"swap","Story   /   %02d"%game.next_story(),AQUA)

# Two angular, screen-printed portraits. Both use the courier's visor motif.
func portrait(p:Vector2,handler:bool):
	draw_set_transform(p)
	var accent:=AQUA if handler else YELLOW
	draw_rect(Rect2(0,0,128,128),Color("183e52"))
	for i in 9: line(Vector2(0,7+i*14),Vector2(128,7+i*14),Color("255066"),1)
	poly([5,128,16,103,50,87,85,85,119,107,126,128],Color("4d8597"))
	poly([17,128,39,97,80,84,99,112,109,128],INK)
	if handler:
		poly([25,98,34,39,49,17,81,11,98,29,96,67,110,90,87,96,49,96],Color("041624"))
		poly([51,81,76,70,78,98,68,113,53,102],Color("a75f4b"))
		poly([42,45,77,22,92,43,91,56,98,65,90,67,85,84,73,91,55,82,43,66],Color("edab76"))
		poly([42,45,70,28,61,51,72,72,83,85,72,91,51,80,42,65],Color("b66b52"))
		poly([25,68,32,28,51,10,84,9,101,28,93,42,82,28,65,53,66,35,41,73],Color("092336"))
		poly([29,49,36,25,52,12,80,11,48,22],Color("588794"))
		poly([68,49,88,46,90,49,76,52],INK)
		line(Vector2(76,55),Vector2(86,54),INK,3)
		line(Vector2(78,74),Vector2(88,73),INK,2)
		draw_arc(Vector2(66,48),37,PI,5.9,18,accent,3,true)
		draw_circle(Vector2(39,60),14,INK)
		draw_circle(Vector2(39,60),9,accent,false,3)
		line(Vector2(42,70),Vector2(53,82),INK,4)
		line(Vector2(53,82),Vector2(77,81),INK,4)
		draw_circle(Vector2(77,81),3,accent)
	else:
		poly([27,71,32,30,53,12,77,11,99,27,108,70,92,96,48,88],Color("eefbff"))
		poly([27,71,32,30,53,12,39,43,55,63,94,77,83,96,51,87],Color("80baca"))
		poly([40,45,54,34,98,37,105,57,95,85,71,92,49,72],INK)
		poly([47,49,61,43,100,45,97,57,66,62],Color("166475"))
		poly([53,50,99,47,96,53,68,56],AQUA)
		poly([62,68,84,61,97,65,90,83,71,90],Color("355770"))
		poly([26,73,61,90,99,82,88,103,51,109,15,99],Color("117785"))
		poly([26,76,70,95,97,87,73,103,30,89],AQUA)
	draw_rect(Rect2(0,0,4,128),accent)
	draw_set_transform(Vector2.ZERO)

func poly(coords:Array,tint:Color):
	var points:=PackedVector2Array()
	for i in range(0,coords.size(),2): points.append(Vector2(coords[i],coords[i+1]))
	draw_colored_polygon(points,tint)

func briefing():
	draw_rect(Rect2(Vector2.ZERO,size),Color("031422be"))
	var p:=mid-Vector2(514,411)
	var id:int=game.cursor
	var row:Array=Dossier.WIRE[id-1]
	var info:Dictionary=Campaign.FILES[id-1]
	var zone:=Campaign.district(id)
	panel(p,1028,822,Color("071928fb"))
	draw_rect(Rect2(p,Vector2(1028,5)),AQUA)
	label(p+Vector2(41,65),"COLD TRACE",49)
	label(p+Vector2(340,60),"STORY   /   "+Campaign.DISTRICTS[zone].to_upper() if game.planning_story else "FREE PLAY   /   "+Campaign.DISTRICTS[zone].to_upper(),26,DIM)
	label(p+Vector2(893,62),"%02d / 36"%id,29,YELLOW)
	fit(p+Vector2(43,120),info.title.to_upper()+"    /    "+info.brief,29,942,YELLOW)
	for i in 2:
		var q:=p+Vector2(44,147+i*139)
		portrait(q,i==0)
		panel(q+Vector2(145,0),795,128,Color("0f293e"))
		label(q+Vector2(168,43),["NIA VALE     /     DISPATCH","KIT VALE     /     COURIER"][i],23,AQUA if i==0 else YELLOW)
		fit(q+Vector2(168,89),row[i],31,751)
	var recovered:bool=game.evidence.has(id)
	fit(p+Vector2(45,460),"INTEL   /   "+(row[2] if recovered else "Look for a white file on the radar. Read it here once recovered."),25,934,AQUA if recovered else DIM)
	var values:=[Layout.TOOLS[game.equipment]+"   ×2","Expert" if game.difficulty else "Standard","Off" if game.dark else "On",game.options.buttons]
	for i in values.size():
		var q:=p+Vector2(44,480+46*i)
		var active:bool=game.option_row==i
		panel(q,940,42,AQUA if active else Color("123045"))
		label(q+Vector2(21,32),game.BRIEFING_ROWS[i],27,INK if active else PALE)
		label(q+Vector2(724,32),"<     "+values[i]+"     >",27,INK if active else PALE,true)
	var help:String=[
		prompt("deploy")+"   /   "+Layout.HELP[game.equipment],
		"Expert adds side patrols on the first circuit and speeds up detection.",
		"Turn radar off for a separate challenge mark. Scout restores it in flight.",
		"If the letters are reversed, use left or right to change the prompts."
	][game.option_row]
	fit(p+Vector2(45,695),help,25,934,AQUA)
	var gear:String="Decoy"+("  /  "+info.kit if info.kit!="" else "")
	fit(p+Vector2(45,727),"Issued    "+gear+"       ·       Clear the district finale to unlock "+Layout.TOOLS[5+zone]+".",23,934,DIM)
	key(p+Vector2(46,772),"use","Deploy",YELLOW)
	label(p+Vector2(511,781),("D-pad or left stick" if pad else "Arrows")+"   /   Adjust",26,PALE,true)
	key(p+Vector2(842,772),back_action(),"Back")
