extends Control
const Contacts = preload("res://scripts/contacts.gd")
const Sim = preload("res://scripts/flight.gd")
const Space = preload("res://scripts/space.gd")
const HEAD = preload("res://art/Rajdhani-Bold.ttf")
const BODY = preload("res://art/NotoSansDisplay-Bold.ttf")
const PALE = Color("eefbff")
const CYAN = Color("6cfff1")
const RED = Color("ff6657")
const GOLD = Color("ffbc68")
const MUTED = Color("acbfd1")
const INK = Color("051529e8")
var game
var canopy := preload("res://scripts/canopy.gd").new()
var f: Sim
var world: Space
var cam: Camera3D
var mid: Vector2
var flare: Texture2D
var dots := []
var atlas_ui := preload("res://scripts/atlas_ui.gd").new()

func setup(model: Sim, scene: Space):
	f = model
	world = scene
	cam = world.camera
	set_anchors_and_offsets_preset(PRESET_FULL_RECT)
	var img := Image.create_empty(128,128,false,Image.FORMAT_RGBA8)
	for y in 128:
		for x in 128:
			var d := Vector2(x-63.5,y-63.5).length()/64.
			img.set_pixel(x,y,Color(1,1,1,pow(maxf(0.,1.-d),3.)))
	flare = ImageTexture.create_from_image(img)
	var rng := RandomNumberGenerator.new()
	rng.seed = 2718
	for i in 170: dots.append(Vector3(rng.randf(),rng.randf(),rng.randf())*124.)

func label(s: String, at: Vector2, px:=24, color:=PALE, align:=0, font: Font=HEAD):
	var offset := font.get_string_size(s,HORIZONTAL_ALIGNMENT_LEFT,-1,px).x*align*.5
	var p := (at-Vector2(offset,0)).round()
	draw_string_outline(font,p,s,HORIZONTAL_ALIGNMENT_LEFT,-1,px,5,Color("020d1cdd"))
	draw_string(font,p,s,HORIZONTAL_ALIGNMENT_LEFT,-1,px,color)

func light(p: Vector2, r: float, color: Color, ratio:=1.):
	var diam := Vector2(r,r*ratio)
	draw_texture_rect(flare,Rect2(p-diam,diam*2.),false,color)

func line(a: Vector2, b: Vector2, color: Color, width:=2.):
	draw_line(a,b,Color("011025ab"),width+2.,true)
	draw_line(a,b,color,width,true)

func panel(x,y,w,h):
	draw_colored_polygon(PackedVector2Array([Vector2(x,y),Vector2(x+w-14,y),Vector2(x+w,y+14),Vector2(x+w,y+h),Vector2(x+14,y+h),Vector2(x,y+h-14)]),INK)

func bar(p: Vector2, w: float, value: float, color: Color):
	draw_rect(Rect2(p,Vector2(w,8)),Color("3d5365"))
	draw_rect(Rect2(p,Vector2(w*clampf(value,0,1),8)),color)

var opening := preload("res://scripts/opening_ui.gd").new()
var radio_ui := preload("res://scripts/radio_ui.gd").new()

func _draw():
	if not cam: return
	mid = size*.5
	if game.mode=="radio":
		radio_ui.archive(self)
		return
	if game.mode=="opening":
		opening.transmission(self)
		return
	if game.mode=="heading":
		opening.heading(self)
		return
	if game.mode in ["echo","atlas","journal","chapter","workshop","forge","ending","activity"] or (game.mode=="chart" and f.outer()):
		atlas_ui.menu(self)
		return
	if game.mode=="title":
		title()
		return
	if game.mode=="dock":
		dock()
		return
	if game.mode=="choice":
		choice()
		return
	if game.mode in ["dispatch","signal","stake","orders","report"]:
		if game.mode=="dispatch": dispatch()
		else: decision()
		return
	if game.mode=="chart":
		chart()
		return
	if game.mode=="pause":
		pause_screen()
		return
	if game.mode=="intel":
		enemy_intel()
		return
	dust()
	if not f.cockpit: exhaust()
	effects()
	if f.cockpit: canopy.paint(self)
	instruments()
	flight_info()
	radio_ui.on_air(self)

func dust():
	for i in [60,110,170][world.detail]:
		var p: Vector3 = (dots[i]-f.pos).posmod(124.)-Vector3.ONE*62.+f.pos
		if (p-cam.position).dot(-cam.basis.z)<9: continue
		var a := cam.unproject_position(p)
		var b := cam.unproject_position(p+f.vel.limit_length(380.)*.018)
		draw_line(a,a+(b-a).limit_length(128.),Color(.72,.91,1,.31),1.45,true)
	if f.spool>.25:
		for j in 46:
			var ray := Vector2.from_angle(j*2.4)
			var travel := fmod(f.time*1.6+j*.173,1.)
			var tip := mid+ray*(268.+travel*621.)
			draw_line(tip,tip+ray*(62.+travel*97.),Color(.48,.86,1.,f.spool*travel*.5),2.,true)

func exhaust():
	for s in [-1,1]:
		var p := cam.unproject_position(world.ship.to_global(Vector3(1.54*s,0,3.69)))
		var r := 67. if f.boost or f.drive.burning(f) else 52.
		var tint:=Color("ff8055") if f.pilot.jets else Color.CYAN
		if f.drive.drift>0 or f.drive.power>0 or f.boost:
			var wing_tip:=cam.unproject_position(world.ship.to_global(Vector3(4.5*s,.25,2.79)))
			light(wing_tip,52.,tint)
			line(wing_tip,wing_tip+(wing_tip-mid).normalized()*43,tint,2.1)
		light(p,r*1.75,Color(tint,.69))
		light(p,r*2.47,Color(.2,.89,1,.67),.09)
		if f.vel.length()>95.:
			var dir := (p-mid).normalized()
			var dist := minf(112.,(f.vel.length()-95.)*.95)
			var wide := dir.orthogonal()*13.
			draw_polygon(PackedVector2Array([p+wide,p+dir*dist,p-wide]),PackedColorArray([CYAN,Color(.05,.25,1,0),CYAN]))
		var power := 18.+minf(f.vel.length(),240.)*.30
		for j in 10:
			var t := j*.1
			var v := (p-mid).normalized()*t*power
			light(p+v,r*(1.-.51*t),Color(.04,.65,1.,.52*(1.-t)))
		light(p,r,tint)
		light(p,r*.7,Color.WHITE)
		draw_circle(p,10,Color.WHITE)

func effects():
	for beam in f.drive.links:
		if cam.is_position_behind(beam.b): continue
		var from:=mid if cam.is_position_behind(beam.a) else cam.unproject_position(beam.a)
		var to:=cam.unproject_position(beam.b)
		draw_line(from,to,Color(CYAN,.36),8.,true)
		draw_line(from,to,PALE,2.,true)
		light(to,32,CYAN)
	if f.op.stage()=="escape":
		var center:=f.op.ARENA
		if not cam.is_position_behind(center):
			var point:=cam.unproject_position(center)
			var spread:=minf(2050.,(f.op.m.elapsed+1.)*72000./maxf(25.,cam.position.distance_to(center)))
			light(point,spread,Color(1,.26,.03,.95))
			draw_arc(point,spread*.54,0,TAU,100,Color(1,.72,.31,.75),6.,true)
			light(point,spread*.43,Color.WHITE)
		else: draw_rect(Rect2(Vector2.ZERO,size),Color(1.,.35,.08,.13),false,30)
	for s in f.shots:
		if cam.is_position_behind(s.p): continue
		var p := cam.unproject_position(s.p)
		if s.id==-6:
			draw_arc(p,8,0,TAU,16,GOLD,2.)
			light(p,32,RED)
			continue
		if s.id==-4: light(p,61.,RED)
		if s.get("torpedo",false): light(p,96.,GOLD)
		if s.id==-2:
			var bolt: Color = f.Port.COLORS[s.gun]
			for side in [-1,1]:
				var end3: Vector3 = s.p+s.side*side*3.37*maxf(0.,1.-s.age*3.)
				var start3: Vector3 = end3-s.v*minf(.085,s.age)
				if cam.is_position_behind(start3): continue
				var start := cam.unproject_position(start3)
				var end := cam.unproject_position(end3)
				draw_line(start,end,Color(bolt,.29),10.,true)
				draw_line(start,end,bolt,4.,true)
				draw_line(start,end,Color.WHITE,1.55,true)
				light(end,23,bolt)
			continue
		var col := GOLD if s.id>=0 else RED
		if s.has("pattern"):
			col=Contacts.SHADES[s.pattern]
			if s.pattern in [2,4,5]: draw_arc(p,9.,0,TAU,16,col,2.,true)
		var tail := cam.unproject_position(s.p-s.v*.075)
		var length := (tail-p).limit_length(60)
		light(p,32,col)
		draw_line(p,p+length,col,6.,true)
		draw_line(p,p+length,PALE,2.,true)
	for fx in f.effects:
		var t: float = .7-fx.life
		if cam.is_position_behind(fx.p): continue
		var p := cam.unproject_position(fx.p)
		var big: bool = fx.kind=="blast"
		var radius := clampf(22500./cam.position.distance_to(fx.p),36,195) * (1. if big else .26)
		var loss := maxf(0.,1.-t*(1.43 if big else 5.))
		if loss<=0: continue
		if big:
			var wave := radius*(.38+1.17*(1.-loss))
			draw_arc(p,wave,0,TAU,48,Color(1.,.67,.26,loss*.67),2.6,true)
		for i in (27 if big else 7):
			var dir := Vector2.from_angle(i*2.4)
			var a := p+dir*(1.-loss)*radius*(1.2+sin(i)*.7)
			if big and i%2==0:
				light(a,radius*loss*.7,Color(1,.33,.04,loss))
				draw_circle(a,radius*.039*loss,Color(1.,.84,.44,loss))
			draw_line(a,a+dir*radius*.18*loss,Color(1,.76,.38,loss),2.4,true)
		light(p,radius*2.7*loss,Color(1,.31,.08,.93))
		light(p,radius*loss,Color(1,.95,.65))
		if big:
			light(p,radius*3.3,Color(1,.72,.21,loss),.065)
			light(p,radius*.72*loss,Color.WHITE)

func marker(at: Vector3,col: Color,nav: bool,selected: bool):
	var local := cam.to_local(at)
	var p := cam.unproject_position(at)
	var safe := Vector2(559,300)
	if local.z>0 or absf(p.x-mid.x)>safe.x or absf(p.y-mid.y)>safe.y:
		var d := Vector2(local.x,-local.y)
		if d.length()<.01: d=Vector2.DOWN
		var n := d.normalized()
		p = mid + n*safe
		var a := n.orthogonal()*9
		line(p-a,p+n*14,col,3)
		line(p+a,p+n*14,col,3)
	elif nav:
		if (p-mid).length()<72: p.y -= 113.
		else: p.y -= clampf(89000./f.pos.distance_to(at) if f.waypoint in [0,5,7] else 44.,44.,159.)
		p.y = maxf(222 if f.lesson.phase else 156,p.y)
		for i in 4: line(p+Vector2.from_angle(i*PI/2)*11,p+Vector2.from_angle((i+1)*PI/2)*11,col,3)
		label(f.place(f.waypoint).to_upper(),p+Vector2(0,-23),22,col,1)
		label(distance(f.pos.distance_to(at)),p+Vector2(0,38),21,PALE,1)
	else:
		var r := clampf(12700./f.pos.distance_to(at),19,74)
		if selected:
			for i in [-1,1]:
				for j in [-1,1]:
					var q := p+Vector2(i,j)*r
					line(q,q-Vector2(i*13,0),col,3.3)
					line(q,q-Vector2(0,j*13),col,3.3)
		else:
			var a := p-Vector2(0,r+9.)
			line(a,a+Vector2(-8,-6),col,3)
			line(a,a+Vector2(8,-6),col,3)

func instruments():
	var x := mid.x-604
	var right := mid.x+604
	var active_gate := f.waypoint==7 and f.gate<3 and f.pos.distance_to(f.site())<700
	if f.lesson.phase!=f.lesson.INTERCEPT and not f.op.active() and not f.galaxy.busy() and not f.galaxy.d.seeking and f.work<0 and f.interaction()<0 and not (f.waypoint==1 and f.pos.distance_to(f.belt_pos())<330.) and not active_gate:
		marker(f.site(),GOLD,true,true)
	for i in f.enemies.size():
		var e: Dictionary = f.enemies[i]
		if e.hp<=0 or e.p.distance_to(f.pos)>1800: continue
		var warn: bool = e.reload<.48 and e.p.distance_to(f.pos)<490 and e.breakaway<=0
		marker(e.p,GOLD if warn else RED,false,i==f.target)
		if i!=f.target or f.work>=0 or e.p.distance_to(f.pos)>f.pilot.gun_range(): continue
		var lead := cam.position+f.solution(i)
		if cam.is_position_behind(lead) or cam.is_position_behind(e.p): continue
		var q := cam.unproject_position(lead)
		var actual := cam.unproject_position(e.p)
		if q.distance_to(mid)>1700 or actual.distance_to(mid)>1700: continue
		draw_dashed_line(actual,q,Color(CYAN,.72),1.8,6.)
		draw_arc(q,10.,0,TAU,20,INK,5.,true)
		draw_arc(q,10.,0,TAU,20,CYAN,2.6,true)
		if warn: label("EVADE",actual-Vector2(0,62),22,GOLD,1)
	for i in (0 if f.galaxy.d.event.kind=="tune" else 4):
		var dir := Vector2.from_angle(i*PI/2)
		line(mid+dir*19,mid+dir*31,CYAN,2.5)
		draw_arc(mid,23,i*PI/2+.23,(i+1)*PI/2-.23,10,PALE,1.6,true)
		if f.hit>0:
			var diag := dir.rotated(PI/4)
			line(mid+diag*10,mid+diag*19,GOLD,3)
	if f.galaxy.d.event.kind!="tune": draw_circle(mid,3,Color.WHITE)
	if f.heat>0:
		var col := RED if f.overheated or f.heat>80 else GOLD
		draw_arc(mid,54,.94,2.20,32,INK,6,true)
		draw_arc(mid,54,2.20-f.heat*.0126,2.20,32,col,4,true)
		if f.overheated: label("COOLING",mid+Vector2(0,87),22,RED,1)
	if f.lock>0: draw_arc(mid,36,-PI*.5,TAU*f.lock-PI*.5,52,GOLD,2.7,true)
	panel(x,36,293,73)
	draw_rect(Rect2(x,36,5,58),GOLD)
	label(f.op.title(f.op.job()).to_upper() if f.op.active() else f.region(),Vector2(x+20,68),26)
	var remaining := 0
	for e in f.enemies:
		if e.hp>0 and e.p.distance_to(f.pos)<1800: remaining += 1
	var status := "%d HOSTILE%s"%[remaining,"S" if remaining!=1 else ""] if remaining else "SECTOR CLEAR"
	label(status,Vector2(x+20,94),21,MUTED if remaining else CYAN)
	label("%06d  CR"%f.pilot.credits,Vector2(right,65),31,GOLD,2)
	panel(x,795,304,131)
	label(f.Port.HULLS[f.pilot.ship],Vector2(x+16,832),32)
	label("%d m/s"%f.vel.length(),Vector2(x+288,831),26,PALE,2)
	for i in 3:
		var y := 858+i*26
		var col: Color = [CYAN,PALE,GOLD][i]
		label(["SHD","HULL","BST"][i],Vector2(x+17,y),20,col)
		bar(Vector2(x+81,y-12),205,[f.shield/f.pilot.shields(),f.hull/f.pilot.armor(),f.energy/100.][i],col)
	panel(right-299,795,299,131)
	label(f.Port.GUNS[f.pilot.weapon],Vector2(right-281,832),28)
	label("%02d  MSL"%f.missiles,Vector2(right-16,832),23,GOLD,2)
	if f.target>=0 and f.enemies[f.target].p.distance_to(f.pos)<1800:
		var e: Dictionary = f.enemies[f.target]
		var callsign: String=e.get("tag",Sim.CALLSIGNS[f.target])
		if e.get("role","") in ["guard","warden"]:
			callsign=Contacts.NAMES[Contacts.identify(f,f.target)].to_upper()
			if e.role=="guard": callsign+=" %02d"%(f.target+1)
		label(callsign,Vector2(right-281,878),23,RED)
		label("%d m"%f.pos.distance_to(e.p),Vector2(right-16,878),24,PALE,2)
		bar(Vector2(right-281,894),264,e.hp/e.get("maximum",Sim.ENEMY_HP[f.target]),RED)
	else: label("CLEAR",Vector2(right-281,888),25,CYAN)
	if f.remaining>0: label(f.message,mid-Vector2(0,307),29,GOLD,1)
	if f.flash>0:
		var d := Vector2(f.incoming.dot(f.basis.x),-f.incoming.dot(f.basis.y)).normalized()
		draw_arc(mid,121.,d.angle()-.29,d.angle()+.29,14,RED,6.,true)
		draw_rect(Rect2(Vector2.ZERO,size),Color(1,.17,.08,f.flash*.72),false,22)

func key(kb: String, pad: String) -> String:
	return pad if game.pad else kb

func distance(m: float) -> String:
	return "%.1f km"%(m*.001) if m>=1000 else "%d m"%m

func draw_echo():
	var q := cam.unproject_position(cam.position+f.work_point()-f.pos)
	if cam.is_position_behind(f.work_point()): q = mid+Vector2(0,-300)
	q = mid+(q-mid).clamp(Vector2(-500,-295),Vector2(500,295))
	var col := CYAN if f.aligned() else GOLD
	for i in 4:
		line(q+Vector2.from_angle(i*PI/2)*17,q+Vector2.from_angle((i+1)*PI/2)*17,col,3.)
	draw_arc(q,34,-PI*.5,-PI*.5+TAU*minf(1,f.trace/Sim.TRACE_TIME),40,CYAN,4.,true)
	label("ECHO %d / 3"%(1+f.scan) if f.work==2 else "CLAMP %d / 2"%(1+f.clamps),q-Vector2(0,46),23,col,1)

func flight_info():
	if f.lesson.phase:
		if f.work==2: draw_echo()
		opening.flight(self)
		return
	var power: String=f.drive.POWER[f.pilot.ship].to_upper()
	var power_label:=key("Q","R3")+"  "+power
	if f.drive.power>0: power_label=power+"   %.1f"%f.drive.power
	elif f.drive.cooldown>0: power_label=power+"   %ds"%ceili(f.drive.cooldown)
	label(power_label,mid+Vector2(-587,295),22,CYAN if f.drive.cooldown<=0 else MUTED)
	var status:=""
	if f.drive.snare>0: status="ENGINES DISRUPTED"
	elif f.drive.drift>0: status="DRIFT"
	elif f.drive.cloaked(f): status="CLOAKED"
	for shot in f.shots:
		if shot.id==-4:
			status="MISSILE    /    EVADE"
			break
	if status!="": label(status,mid+Vector2(0,177),25,GOLD,1)
	if f.galaxy.fold>0: atlas_ui.flare(self)
	if not f.outer() and not f.op.active() and f.time<6.:
		label(key("TAB   /   LEFT   Galaxy","WEST   /   LEFT   Galaxy"),mid+Vector2(0,312),22,GOLD,1)
	if f.op.active():
		if f.air_time>0 and f.remaining<=0: label(f.radio,mid-Vector2(0,357),22,CYAN,1)
		operation_info()
		return
	if f.galaxy.d.seeking:
		atlas_ui.sonar(self)
		return
	if f.galaxy.busy():
		atlas_ui.activity(self)
		return
	var help := ""
	var action := f.interaction()
	var name := key("ENTER","SOUTH")
	var rock := f.pos.distance_to(f.belt_pos())<420.
	if f.outer() and action>=0:
		help=name+"    /    "+["DOCK & SELL","","SCAN ORBIT","TOW TO PORT","BREAK BLOCKADE","START RUN","OPEN VAULT"][action]
		if f.galaxy.combat_site(action):
			panel(mid.x-233,mid.y+279,466,153)
			var elite:=action==6 and f.galaxy.stronghold(f.galaxy.current())
			if elite: help=name+"    /    ATTACK STRONGHOLD"
			var warning:=f.combat_rating()<f.galaxy.recommended(action)
			var note:=f.galaxy.risk(f,action)
			if warning: note+="    /    Refit and return"
			elif elite: note+="    /    Hit sentries first"
			label(note,mid+Vector2(0,317),23,RED if warning else GOLD,1)
	elif f.work>=0:
		help = key("SPACE / F","R2 / R1")+"   Hold on diamond     "+key("C","EAST")+"   Exit"
		draw_echo()
	elif action==7:
		if f.pilot.evac=="waiting": help = name+"   /   LOAD RESCUE POD    +680 CR"
		elif f.pilot.evac=="aboard": help = "POD SECURE   /   RETURN TO EITHER PORT"
		else: help = "EVACUATION COMPLETE"
	elif action>=0:
		help = name+"   /   "+["DOCK & SELL","","SCAN BUOY","CUT CLAMPS","","DOCK & SELL"][action]
		if action==2 and f.pilot.charted: help = "SURVEY COMPLETE"
		if action==3 and f.pilot.stripped: help = "WRECK EMPTY"
	elif rock and f.pilot.used()>=f.pilot.capacity(): help = "HOLD FULL   /   RETURN TO PORT"
	elif rock and f.seams.max()<=0: help = "DEPLETED   /   RETURN TO PORT"
	elif rock and f.prospect()<0 and f.drill<0: help = key("CTRL","L2")+"  Brake     Aim at a vein"
	elif rock: help = key("SPACE","R2")+"   Hold, release in mint band"
	elif f.waypoint==7 and f.gate<3 and f.pos.distance_to(f.site())<700:
		help = (key("C","EAST")+"   Release course" if f.auto else "STEER THROUGH RING   %d / 3"%(f.gate+1))
		if cam.is_position_behind(f.site()) or (cam.unproject_position(f.site())-mid).length()>440:
			marker(f.site(),GOLD,true,true)
		else:
			label("GATE %d"%(f.gate+1),cam.unproject_position(f.site())-Vector2(0,91),24,CYAN,1)
	elif f.op.record.offer>=0: help=name+"   /   "+f.op.SIGNALS[f.op.record.offer].to_upper()
	elif not f.outer() and f.op.record.trail and not f.auto and f.pos.distance_to(f.SITES[4])<1500 and f.op.can_begin(f): help=name+"   /   FOLLOW THE SCOUTS"
	elif f.auto or f.cruise: help = key("C","EAST")+"   /   RELEASE COURSE"
	elif f.lock>=1 and f.missiles>0: help = key("F","R1")+"   /   MISSILE LOCK"
	elif f.target<0: help = key("G  Cruise    V  View","L3  Cruise    SELECT  View")
	elif f.focus: help = "STEER TO LEAD CIRCLE"
	else: help = key("SPACE  Fire     T  Locate","R2  Fire     NORTH  Locate")
	if f.air_time>0 and f.remaining<=0:
		label(f.radio,mid-Vector2(0,382),22,PALE,1)
	if f.pilot.convoy=="active":
		label("LANTERN    %d%%    /    %d s"%[ceili(f.integrity),ceili(95.-f.escort_clock)],mid-Vector2(0,262),24,GOLD,1)
		bar(mid-Vector2(115,250),230,f.integrity/100.,GOLD)
		if not cam.is_position_behind(f.lantern) and f.pos.distance_to(f.lantern)<1200:
			label("LANTERN",cam.unproject_position(f.lantern)-Vector2(0,43),22,CYAN,1)
	if f.drill>=0:
		var band := f.window(f.drill)
		var start := mid+Vector2(-137,82)
		draw_rect(Rect2(start,Vector2(274,20)),INK)
		draw_rect(Rect2(start+Vector2(274*band.x,0),Vector2(274*(band.y-band.x),20)),CYAN)
		line(start+Vector2(274*f.pressure,-5),start+Vector2(274*f.pressure,25),PALE,4.)
		if not cam.is_position_behind(f.ore_at(f.drill)):
			var impact := cam.unproject_position(f.ore_at(f.drill))
			for s in [-1,1]:
				draw_line(mid+Vector2(s*149,184),impact,CYAN,2.5,true)
			light(impact,52.,GOLD)
	label(help,mid+Vector2(0,367),23,CYAN,1)
	label(key("TAB","WEST")+"   /   CHART",mid+Vector2(0,413),24,PALE,1)
	if f.pilot.evac=="aboard": label("RESCUE POD",Vector2(mid.x+602,133),22,CYAN,2)
	label("HOLD    %d / %d"%[f.pilot.used(),f.pilot.capacity()],Vector2(mid.x+602,98),23,PALE,2)
	if f.hull<35: label("HULL CRITICAL",mid-Vector2(0,212),28,RED,1)
	var mode := "AUTO" if f.auto else ("BOOST" if f.boost else "")
	if f.spool>.2: mode = "CRUISE"
	label(mode,Vector2(mid.x-366,90),22,CYAN,1)
	for i in Sim.SEAMS.size():
		var p: Vector3 = f.ore_at(i)
		if f.seams[i]<=0 or cam.is_position_behind(p) or f.pos.distance_to(p)>390: continue
		var q := cam.unproject_position(p)
		if absf(q.x-mid.x)>540 or absf(q.y-mid.y)>280: continue
		var r := clampf(15000./f.pos.distance_to(p),17,96)
		var col := GOLD if Sim.RARE[i] else CYAN
		for s in [-1,1]:
			var a := q+Vector2(s*r,0)
			line(a,a+Vector2(-s*8,10),col,3)
			line(a,a+Vector2(-s*8,-10),col,3)
		if f.prospect()==i: label("OPAL" if Sim.RARE[i] else "NICKEL",q-Vector2(0,r+8),23,col,1)

func backdrop():
	draw_rect(Rect2(Vector2.ZERO,size),Color("04112297"))

func entry(at: Vector2, width: float, text: String, value: String, active: bool):
	if active:
		draw_colored_polygon(PackedVector2Array([at,at+Vector2(width-12,0),at+Vector2(width,12),
			at+Vector2(width,55),at+Vector2(0,55)]),GOLD)
	else:
		draw_rect(Rect2(at,Vector2(width,55)),Color("092139ee"))
	var ink := Color("091726")
	if active:
		draw_string(HEAD,at+Vector2(17,37),text,HORIZONTAL_ALIGNMENT_LEFT,-1,30,ink)
		draw_string(HEAD,at+Vector2(0,36),value,HORIZONTAL_ALIGNMENT_RIGHT,width-16,24,ink)
	else:
		label(text,at+Vector2(17,37),29,PALE)
		label(value,at+Vector2(width-16,36),24,CYAN,2)

func title():
	var x := mid.x-535.
	for s in [-1,1]:
		var jet := cam.unproject_position(world.ship.to_global(Vector3(1.54*s,0,3.73)))
		light(jet,92,Color(.08,.53,1.,.8))
		light(jet,53,Color(.18,.96,1.,.89))
		light(jet,105,Color(.37,.91,1.,.61),.1)
	draw_rect(Rect2(Vector2.ZERO,size),Color(0,.02,.06,.15))
	var dim := Color(.01,.04,.085,.83)
	var clear := Color(.01,.04,.085,0.)
	draw_polygon(PackedVector2Array([Vector2.ZERO,Vector2(mid.x+140,0),Vector2(mid.x+140,size.y),Vector2(0,size.y)]),
		PackedColorArray([dim,clear,clear,dim]))
	draw_rect(Rect2(0,0,size.x,60),Color("040e19"))
	draw_rect(Rect2(0,900,size.x,60),Color("040e19"))
	draw_rect(Rect2(x+4,204,66,5),GOLD)
	label("T H E    P A L E    M E R I D I A N",Vector2(x+92,214),24,PALE)
	for i in 2:
		draw_string(HEAD,Vector2(x-7,383+i*141),["SABLE","REACH"][i],HORIZONTAL_ALIGNMENT_LEFT,-1,195,PALE if i==0 else GOLD)
	label("F R O N T I E R    P A T R O L",Vector2(x+5,589),26,PALE)
	var a := Vector2(x+5,723)
	entry(a,406,"RESUME" if game.has_save or f.lesson.phase else "BEGIN STORY",key("ENTER","SOUTH"),true)
	label("OPEN SLOP ARCADE",Vector2(x+5,856),22,MUTED)
	if not game.has_save and not f.lesson.phase:
		label("Guided first flight",Vector2(x+5,695),28,PALE)
		label(key("C","EAST")+"    Free flight",Vector2(x+5,818),24,CYAN)
	elif not game.sandbox and not f.lesson.phase: label(key("TAB","WEST")+"    Practice first flight",Vector2(x+5,818),24,CYAN)
	label(ProjectSettings.get_setting("application/config/version")+"   /   MERIDIAN",Vector2(mid.x+537,856),22,PALE,2)

func chart():
	backdrop()
	var x := mid.x-570.
	panel(x-27,57,1194,846)
	label("NAVIGATION",Vector2(x+11,135),56)
	label("FIRST FLIGHT" if f.lesson.phase else "‹   Galaxy      /      Dispatch   ›",Vector2(x+424,129),26,CYAN)
	label("%s   /   %d REP"%[f.pilot.rank_name(),f.pilot.rep],Vector2(x+1125,131),27,GOLD,2)
	for i in f.known_sites():
		entry(Vector2(x+10,178+i*73),490,Sim.NAMES[i],distance(f.pos.distance_to(f.destination(i))),game.cursor==i)
	var center := Vector2(x+838,363)
	for i in 4: draw_arc(center,50.+i*43,0,TAU,96,Color("29425a"),1.5,true)
	var coords := [Vector2(-18,36),Vector2(-113,48),Vector2(-60,-42),Vector2(97,71),
		Vector2(5,114),Vector2(192,-128),Vector2(135,-51),Vector2(-190,-112)]
	for pair in [[0,1],[0,2],[0,3],[0,4],[0,6],[6,5],[2,7]]:
		if pair[1]>=f.known_sites(): continue
		draw_dashed_line(center+coords[pair[0]],center+coords[pair[1]],Color("44668a"),2.,6.)
	for i in f.known_sites():
		var pos: Vector2 = center+coords[i]
		var col := GOLD if i==game.cursor else MUTED
		draw_circle(pos,6.,col)
		if i==game.cursor: draw_arc(pos,16,0,TAU,32,GOLD,2.,true)
		label(["VESPER","BELT","BUOY","WRECK","LANE","LUMEN","SOS","CHOIR"][i],pos+Vector2(0,-23),21,col,1)
	label("ROUTE DIAGRAM",Vector2(x+844,543),21,MUTED,1)
	var hints := [
		["Vesper Port","Sell minerals and fuel. Buy water.","Shipyard, equipment and freight"],
		["Cinder Belt","Aim at a vein. Hold fire, then release","in the mint band. Opal is worth more."],
		["Atmospheric echoes","Scan three moving echoes to find","half of a lost evacuation route."],
		["Recorder salvage","Cut the clamps. Decide who gets","the evacuation ship’s last message."],
		["Patrol Lane","Lead the raiders. Tap missile on lock.","Take cover behind the rocks."],
		["Lumen Quay","Sell minerals and water. Buy fuel.","Orbit of the gas giant Aurelia"],
		["Distress call","Defend the freighter from two raiders.","The clock starts on approach."],
		["Choir Vault","Fly through three rings by hand.","Restore the evacuation beacon."]]
	var info: Array = hints[game.cursor]
	if f.lesson.phase: info = ["Return to Vesper","Dock to repair and spend your credits.","The Kestrel can wait until launch."]
	elif game.cursor==2 and f.pilot.charted: info = ["Echoes recorded","Survey complete. Check the Kestrel.",""]
	if game.cursor==3 and f.pilot.stripped: info = ["Recorder recovered","Log "+("broadcast to the fleet" if f.pilot.recorder=="public" else "sold to a broker"),"Check the Tethra Buoy."]
	if game.cursor in [2,3] and f.known_sites()==8: info[2] = "Choir Vault unlocked."
	if game.cursor==4 and f.safe_time>0: info = ["Lane secured","Escorted traffic for %d more seconds."%ceili(f.safe_time),""]
	if game.cursor==6 and f.pilot.convoy in ["lost","saved"]: info = ["Lantern "+f.pilot.convoy,"Water scarce at Lumen" if f.pilot.convoy=="lost" else "Vesper pays a premium for fuel.",""]
	if game.cursor==7 and f.pilot.archive:
		info = ["Beacon online","Take two empty bays to the refuge.","Return the crew for 680 CR and 3 REP."]
		if f.pilot.evac=="aboard": info = ["Pod aboard","Deliver the crew to either port.","680 CR and 3 REP on arrival."]
		if f.pilot.evac=="home": info = ["Crew home","The evacuation corridor is open.","Kestrel survivors accounted for."]
	label(info[0],Vector2(x+554,625),32,GOLD)
	label(info[1],Vector2(x+554,669),22,PALE,0,BODY)
	label(info[2],Vector2(x+554,704),22,PALE,0,BODY)
	label(key("ENTER","SOUTH")+"   Plot course",Vector2(x+14,844),28,GOLD)
	label(key("TAB","WEST")+"   Close",Vector2(x+362,844),26)
	label("Steer to take control",Vector2(x+1128,844),25,MUTED,2)
	if f.lesson.phase:
		label(key("UP / DOWN","PAD UP / DOWN")+"    Select Vesper Port at the top, then "+key("ENTER","SOUTH")+" to plot.",Vector2(x+24,742),27,CYAN)
	elif f.known_sites()==7: label("Find Choir   /   Buoy + wreck",Vector2(x+24,739),24,CYAN)

func choice():
	backdrop()
	var x := mid.x-426
	panel(x-41,214,934,514)
	label("KESTREL   /   LAST TRANSMISSION",Vector2(x,293),45,GOLD)
	label("We marked the way to shelter in the weather data.",Vector2(x,360),27,PALE,0,BODY)
	label("A broker wants this route kept private.",Vector2(x,403),26,MUTED,0,BODY)
	entry(Vector2(x,458),852,"Broadcast to all ships","+125 CR    /    +4 REP",game.cursor==0)
	entry(Vector2(x,530),852,"Sell exclusive rights","+460 CR    /    +1 REP",game.cursor==1)
	label("Broadcasting raises mineral prices by 14 CR at both ports.",Vector2(x,641),23,CYAN,0,BODY)
	label(key("ENTER","SOUTH")+"   Confirm permanent choice",Vector2(x,686),24,GOLD)

func dock():
	if f.lesson.phase: opening.dock(self)
	else: radio_ui.dock(self)
	var x := mid.x-569.
	var p := f.pilot
	var page: int = game.page
	panel(x-18,73,582,676)
	label(f.galaxy.star().to_upper() if f.outer() else p.PORT_NAMES[p.port].to_upper(),Vector2(x+12,144),43)
	label("%d CR"%p.credits,Vector2(x+533,143),33,GOLD,2)
	label(f.receipt,Vector2(x+13,186),21,CYAN,0,BODY)
	for i in 5:
		var at := Vector2(x+17+i*107,242)
		var selected: bool=game.DOCK_ORDER[i]==page
		label(["YARD","FLEET","KITS","CUSTOM","CARGO"][i],at,23,GOLD if selected else MUTED)
		if selected: line(at+Vector2(0,12),at+Vector2(75,12),GOLD,3.)
	var departure := "Next job" if f.lesson.phase else "Launch"
	entry(Vector2(x+12,282),519,departure,p.HULLS[p.ship],game.cursor==0)
	if page==4:
		label("%d / 6 Veil blueprints    /    Hunt for tech"%f.galaxy.d.tech.count(f.galaxy.Veil.HUNT_LIMIT),Vector2(x+17,627),23,GOLD)
		label("%d medal points   /   Overclock at 10"%f.op.stars(),Vector2(x+17,665),23,CYAN)
	if page==3: label("%s    /    COMBAT RATING %d"%[p.HULLS[p.ship],f.combat_rating()],Vector2(x+1125,681),23,CYAN,2)
	var desc := "Repairs complete   /   %d missiles ready"%p.magazine()
	for j in range(1,game.DOCK_ROWS[page].size()):
		var id: int = game.DOCK_ROWS[page][j]
		var row := Vector2(x+12,282+67*j)
		if id>=21:
			var state: String=f.op.MODS[p.mod] if id==21 else ("ON" if [p.paint,p.jets,p.trim][id-22] else "OFF")
			if id>21 and f.op.stars()<[1,3,6][id-22]: state="%d PTS"%[1,3,6][id-22]
			entry(row,519,["Weapon tech","Sunset livery","Ember jets","Gold canopy"][id-21],state,game.cursor==j)
			if game.cursor==j:
				desc=[f.op.MOD_INFO[p.mod],
					"Unlock sunset armour at one medal point.","Unlock amber exhaust at three medal points.",
					"Unlock engraved gold cockpit trim at six medal points."][id-21]
			continue
		if id==20:
			if f.outer():
				desc=atlas_ui.cargo(self,x,row,game.cursor==j)
				continue
			entry(row,519,"Buy "+p.GOODS[p.port],"%d CR"%p.COST[p.port],game.cursor==j)
			if game.cursor==j: desc = "Dock at "+p.PORT_NAMES[1-p.port]+" to sell automatically."
			label("DELIVER TO    "+p.PORT_NAMES[1-p.port].to_upper(),Vector2(x+19,465),28,GOLD)
			label("Sale   %d CR    /    Profit   %d CR per crate"%[p.market(1-p.port),p.market(1-p.port)-p.COST[p.port]],Vector2(x+19,507),24)
			label("Hold    %d of %d     /     %d deliveries"%[p.used(),p.capacity(),p.deliveries],Vector2(x+19,555),25,CYAN)
			label("Minerals here    %d CR    /    Opal   %d CR"%[p.mineral_price(p.port),p.mineral_price(p.port)+65],Vector2(x+19,607),23,MUTED)
			label("Lantern   /   "+p.convoy.to_upper(),Vector2(x+19,660),24,GOLD)
			continue
		var tag := "%d CR"%p.PRICE[id]
		if id in p.owned:
			tag = "FITTED" if p.active(id) else "EQUIP"
			if id>0 and id in p.HULL_ITEM: tag = "SWAP HULL"
			elif id>=3 and p.active(id): tag = "REMOVE"
		elif p.rep<p.RANK[id]: tag = "%d REP    %d CR"%[p.RANK[id],p.PRICE[id]]
		elif id>=13:
			tag=p.hull_requirement(id)
			if tag=="": tag="CLAIM"
		var swap: bool = id>0 and id in p.HULL_ITEM and p.active(id)
		var item: String = "Shrike" if swap else p.ITEMS[id]
		entry(row,519,item,tag,game.cursor==j)
		if game.cursor==j:
			desc = "Agile fighter   /   4 bays and directional side kick" if swap else p.INFO[id]
	label("%d REP    /    %s"%[p.rep,p.rank_name()],Vector2(x+18,717),24,GOLD)
	label("SLOTS    %d / %d"%[p.fitted.size(),p.slots()],Vector2(x+527,717),24,MUTED,2)
	var kits := PackedStringArray()
	for part in p.fitted: kits.append(p.ITEMS[part])
	label("   +   ".join(kits) if kits.size() else "NO UTILITIES FITTED",Vector2(x+1125,723),24,CYAN,2)
	panel(x-18,775,1170,101)
	label(desc,Vector2(x+12,815),25,PALE,0,BODY)
	label(key("LEFT / RIGHT","PAD L / R")+"    Tabs      "+key("ENTER","SOUTH")+"    Select      "+key("C","EAST")+"    "+departure,Vector2(x+12,855),23,GOLD)
	label(key("T","NORTH")+"    Workshop",Vector2(x+1124,854),24,CYAN,2)

func pause_screen():
	backdrop()
	var x := mid.x-545.
	panel(x-30,70,1150,820)
	label("FLIGHT PAUSED",Vector2(x,160),58)
	var choices := ["Resume","Invert pitch","Steering","Graphics","Music","Save & exit to title"]
	var settings := ["","ON" if f.invert else "OFF","%d%%"%roundi(f.sensitivity*100),
		game.quality.to_upper(),"ON" if game.profile.music else "OFF",""]
	if f.lesson.phase:
		choices.append("End guidance")
		settings.append("")
		if game.practice:
			choices[5]="End practice"
			choices.pop_back()
			settings.pop_back()
	for i in choices.size(): entry(Vector2(x,193+65*i),460,choices[i],settings[i],game.cursor==i)
	label("FLIGHT MANUAL",Vector2(x+531,156),35,GOLD)
	var keys := ["WASD","IJKL","SPACE","F","SHIFT / CTRL","T","TAB","ENTER","C","V","G"]
	var pad := ["L STICK / PAD","R STICK","R2","R1","L1 / L2","NORTH","WEST","SOUTH","EAST","SELECT","L3"]
	keys.append("Q")
	pad.append("R3")
	var actions := ["Steer to lead circle","Strafe","Guns / work beam","Tap on missile lock","Boost / brake","Tap cycle, hold locate","Route chart","Dock / start work","Route on / off","Cockpit / chase","Cruise drive","Activate hull ability"]
	for i in actions.size():
		label(key(keys[i],pad[i]),Vector2(x+532,211+i*40),24,CYAN)
		label(actions[i],Vector2(x+720,211+i*40),23,PALE,0,BODY)
	label(key("ESC","START")+"    Resume",Vector2(x,679),27,GOLD)
	label(key("T","NORTH")+"    Enemy intel",Vector2(x+234,679),27,GOLD)
	label(radio_ui.shortcut(self),Vector2(x+1085,792),26,CYAN,2)
	label("Release boost into a turn to drift. Double-tap brake to reverse.",Vector2(x,708),23,CYAN)
	label("Rescue costs cargo and 12% of credits (35 to 280 CR, capped at your balance).",Vector2(x,751),23,MUTED,0,BODY)
	label(game.stats,Vector2(x,836),23,MUTED)

func enemy_intel():
	var index: int=game.cursor
	var group:=Contacts.group(index)
	var first: int=Contacts.STARTS[group]
	var count: int=Contacts.STARTS[group+1]-first
	var x:=mid.x-590.
	panel(x,49,1180,115)
	label("ENEMY INTEL",Vector2(x+26,121),47)
	for i in Contacts.GROUPS.size():
		var at:=Vector2(x+380+174*i,117)
		label(Contacts.GROUPS[i].to_upper(),at,26,GOLD if i==group else MUTED,1)
		if i==group: line(at+Vector2(-64,15),at+Vector2(64,15),GOLD,3.)
	panel(x,186,417,642)
	label("CONTACTS",Vector2(x+25,245),30,CYAN)
	label("%02d / %02d"%[index-first+1,count],Vector2(x+387,245),24,MUTED,2)
	for i in count:
		entry(Vector2(x+22,273+74*i),370,Contacts.NAMES[first+i],"%02d"%(first+i+1),index==first+i)
	label(key("UP / DOWN","PAD UP / DOWN")+"    Inspect",Vector2(x+26,788),25,PALE)
	var at:=Vector2(x+817,428)
	for side in [-1,1]:
		for height in [-1,1]:
			var corner:=at+Vector2(337*side,222*height)
			line(corner,corner-Vector2(side*23,0),CYAN,2.)
			line(corner,corner-Vector2(0,height*23),CYAN,2.)
	panel(x+445,682,735,146)
	label(Contacts.NAMES[index].to_upper(),Vector2(x+469,730),36,GOLD)
	label(Contacts.ROLES[index].to_upper(),Vector2(x+1150,728),25,CYAN,2)
	for i in 2: label(Contacts.TACTICS[index][i],Vector2(x+469,774+i*34),24,PALE if i==0 else CYAN,0,BODY)
	panel(x,853,1180,64)
	label(key("LEFT / RIGHT","PAD L / R")+"    Group",Vector2(x+26,894),26,GOLD)
	label(key("ENTER","SOUTH")+("    Hold view" if game.rotating else "    Rotate"),Vector2(x+592,894),26,PALE,1)
	label(key("C","EAST")+"    Back",Vector2(x+1150,894),26,CYAN,2)

func operation_info():
	var op=f.op
	var m=op.m
	var help:=key("TAB","WEST")+"   /   Mission"
	var progress: String=op.title(m.id)
	var target:=Vector3.ZERO
	var timer:=maxf(0.,m.left) if m.left>0 else float(m.clock)
	match op.stage():
		"course":
			target=op.checkpoint()
			progress="GATE    %d / %d"%[m.gate+1,m.gates]
			if m.id==6: progress+="     /     %d%% coolant"%ceili(m.cargo)
			if m.id==2 and op.record.ghost.size()>1: progress+="    /    GHOST %.1f s"%op.record.best[2]
			if f.pos.z<=target.z: help="Circle back to the front of the gate"
		"pickup","bombers","escort":
			target=m.friend
			progress="WING    %d%%"%ceili(m.support) if op.stage()!="pickup" else "SIGNAL"
			if op.stage()=="pickup" and f.pos.distance_to(target)<117: help=key("ENTER","SOUTH")+"   /   Recover"
		"escape": progress="CLEARANCE    %d / 1250 m"%f.pos.distance_to(op.ARENA)
		"blitz": progress="%d KILLS"%m.kills
		"survival":
			progress="WAVE %d    /    %d KILLS"%[m.waves+1,m.kills]
			if m.pause>0: help=key("ENTER","SOUTH")+"    Extract in %.1f s"%m.pause
		"duel":
			progress="RIVAL ESCAPING" if m.escape else "BOUNTY   /   "+op.RIVALS[m.ace]
		_:
			if m.id==0: progress="AT RISK    %d CR"%m.bank
			if m.id==7: progress="SIEGE    /    %02d OF 06"%(["screen","guns","relays","bombers","core","escape"].find(op.stage())+1)
	if target!=Vector3.ZERO:
		if cam.is_position_behind(target) or (cam.unproject_position(target)-mid).length()>388: marker(target,GOLD,false,true)
		else:
			var p:=cam.unproject_position(target)
			draw_arc(p,18,0,TAU,36,GOLD,2.4,true)
			label(distance(f.pos.distance_to(target)),p-Vector2(0,56),22,GOLD,1)
	panel(mid.x-268,24,536,60)
	label(m.order,mid-Vector2(0,416),26,PALE,1)
	label(progress+"    /    %.1f s"%timer,mid+Vector2(0,361),24,GOLD,1)
	label(help,mid+Vector2(0,405),23,CYAN,1)

func dispatch():
	var op:=f.op
	var id:int=game.cursor
	var x:=mid.x-570.
	var a:=x+554
	var rival:int=op.record.rival
	backdrop()
	panel(x-27,57,1194,846)
	label("DISPATCH",Vector2(x+11,135),56)
	label("FIRST FLIGHT    /    PAID JOBS" if f.docked else "‹   Chart      /      Galaxy   ›",Vector2(x+383,129),26,CYAN)
	label("%d REP    /    %d PTS"%[f.pilot.rep,op.stars()],Vector2(x+1125,131),27,GOLD,2)
	for i in op.JOBS.size():
		var info: String=op.MEDALS[op.record.medals[i]].to_upper()
		if i==7 and not op.unlocked(f): info="LOCKED"
		entry(Vector2(x+10,178+i*73),490,op.JOBS[i],info,i==id)
	label(op.JOBS[id].to_upper(),Vector2(a,224),44,GOLD)
	var details: Array = op.DETAILS[id]
	if id==2 and op.record.ghost.is_empty():
		details = ["Fly through ten hoops in order.","Hold "+key("SHIFT","L1")+" to boost on straights.","Finish to record your first ghost."]
	for i in 3: label(details[i],Vector2(a,279+40*i),24,PALE,0,BODY)
	if id==1:
		label(op.RIVALS[rival]+"    /    "+key("T","NORTH")+"   Cycle",Vector2(a,431),29,CYAN)
		label(op.BIOS[rival],Vector2(a,472),25)
		label("%d victories   /   %d escapes"%[op.record.wins[rival],op.record.escapes[rival]],Vector2(a,510),24,MUTED)
		label("Tech    /    "+op.MODS[rival+1],Vector2(a,554),25,GOLD)
	else:
		label("PERSONAL BEST",Vector2(a,435),25,MUTED)
		var best: float=op.record.best[id]
		label(op.grade(id,best) if best>0 else "Unranked",Vector2(a,500),44,CYAN)
		if id==7: label("%d fleet victories"%op.record.fleet,Vector2(a,554),25,GOLD)
	for i in 4:
		var pos:=Vector2(a+(i%2)*250,628+int(i/2.)*58)
		label(op.MEDALS[i+1],pos,25,GOLD if op.record.medals[id]>i else PALE)
		label(op.grade(id,op.GOALS[id][i]),pos+Vector2(106,0),25,CYAN)
	label(op.pay_terms(id),Vector2(a,749),27,GOLD)
	label("Medal bonus up to %d CR"%(4*op.MEDAL_PAY),Vector2(a,785),23,CYAN)
	var action:=key("ENTER","SOUTH")+("    Finish practice" if game.practice else "    Accept and launch")
	if not op.can_begin(f): action="Finish current work or rescue first"
	elif id==7 and not op.unlocked(f): action="Requires 9 REP and one rival victory"
	label(action,Vector2(x+12,820),27,GOLD)
	label(key("C","EAST")+"    Back" if f.docked else key("TAB","WEST")+"    Close",Vector2(x+1124,819),25,PALE,2)
	if f.docked:
		label("In flight, press "+key("TAB","WEST")+" then RIGHT for jobs. During a job, "+key("TAB","WEST")+" shows orders.",Vector2(x+12,867),24,CYAN)
	else:
		label("Medals add 1–4 points. Equip rewards in the Custom tab at either port.",Vector2(x+12,867),22,MUTED)

func decision():
	backdrop()
	var op:=f.op
	var x:=mid.x-446
	var title_text:=""
	var lines:=[]
	var buttons:=[]
	match game.mode:
		"signal":
			var id:int=op.record.offer
			title_text=op.SIGNALS[id]
			lines=op.OFFERS[id]
			buttons=["Divert","Continue on course"]
			if id==1 and f.pilot.freight>0: buttons.append("Pay one crate for a shortcut")
		"stake":
			title_text="The ace is listening"
			lines=["%d CR at risk. You keep your ship damage."%op.m.bank,"Win the duel for double. Lose it and forfeit the bounty."]
			buttons=["Bank %d CR"%op.m.bank,"Challenge "+op.RIVALS[op.record.rival]]
		"orders":
			title_text=op.title(op.job())
			lines=[op.m.order,"Double-tap brake to reverse. Release boost in a turn to drift."]
			if op.stage()=="relays": lines[1]="Fire inside the deck opening, level with the blue relays."
			if op.stage()=="escape": lines[1]="Turn away and boost until clearance reaches 1,250 m."
			if op.stage()=="course": lines[1]="Approach each gate from the starting side and cross it."
			if op.stage()=="duel": lines[1]="Stop the ace escaping, then finish the wing."
			buttons=["Return to flight","Extract with winnings" if op.job()==5 and op.m.waves>0 else "Withdraw and forfeit pay"]
		"report":
			var r:Array=op.record.report
			title_text=r[0]
			lines=[r[1],r[2],"+%d CR    %s"%[r[3],r[4]] if r[5] else "No bounty collected"]
			buttons=["Return to flight"]
	panel(x-43,196,978,573)
	label(title_text.to_upper(),Vector2(x,278),48,GOLD)
	for i in lines.size(): label(lines[i],Vector2(x,349+i*49),26,CYAN if i==2 else PALE,0,BODY)
	for i in buttons.size(): entry(Vector2(x,488+i*68),886,buttons[i],"",i==game.cursor)
	if game.mode=="report":
		label("In flight, "+key("TAB","WEST")+" opens the chart. Plot a port to refit or press RIGHT for jobs.",Vector2(x,666),24,PALE)
		label(radio_ui.shortcut(self),Vector2(x+885,732),25,CYAN,2)
	label(key("ENTER","SOUTH")+"   Confirm",Vector2(x,732),25,GOLD)
