extends Control
const Data=preload("res://scripts/catalog.gd")
const BOLD=preload("res://art/heavy.ttf")
const FONT=preload("res://art/narrow.ttf")
const INK=Color("07161eef")
const PALE=Color("ecf4ee")
const GOLD=Color("ffbf35")
const MINT=Color("5bebe7")
const RED=Color("ff6547")
const FADE=Color("9ab6c2")
var sim
var arena
var pad
var w
var h
var v
var p
var enlarged=0
const VIOLET=Color("e696ff")

func panel(x,y,width,height,color=INK):
	draw_rect(Rect2(x,y,width,height),color)
	draw_rect(Rect2(x,y,width,height),Color("799ba344"),false,1)
func label(x,y,t,size_px=24,c=PALE,bold=false,align=0,limit=0):
	var f=BOLD if bold else FONT
	var s=size_px+enlarged
	var text=str(t)
	if limit:
		var span=f.get_string_size(text,0,-1,s).x
		if span>limit:s=maxi(16,floori(s*limit/span))
	var pos=Vector2(x,y)
	if align:pos.x-=f.get_string_size(text,HORIZONTAL_ALIGNMENT_LEFT,-1,s).x*align*.5
	draw_string(f,pos+Vector2(1,2),text,0,-1,s,Color(0,.02,.04,.85))
	draw_string(f,pos,text,0,-1,s,c)
func meter(x,y,width,value,color,height=8):
	draw_rect(Rect2(x,y,width,height),Color("2a4149"))
	draw_rect(Rect2(x,y,width*clampf(value,0.,1.),height),color)
func ring(pos,radius,c,thickness=2,fraction=1.):
	draw_arc(pos,radius,-PI/2.,TAU*fraction-PI/2.,48,c,thickness,true)
func diamond(pos,r,c):
	var pts=PackedVector2Array([pos+Vector2.UP*r,pos+Vector2.RIGHT*r,pos+Vector2.DOWN*r,pos+Vector2.LEFT*r,pos+Vector2.UP*r])
	draw_polyline(pts,Color("121a20"),6,true)
	draw_polyline(pts,c,3,true)
func world_ring(place,r,col,fraction=1.):
	var center=arena.project(place)
	var path=PackedVector2Array()
	for i in 49:path.append(center+Vector2.from_angle(TAU*i/48.*fraction-PI/2)*Vector2(1,.66)*r*arena.factor)
	draw_polyline(path,Color("19211f91"),5,true)
	draw_polyline(path,col,3,true)

func _draw():
	if not sim:return
	w=size.x
	h=size.y
	v=sim.v
	p=sim.p
	enlarged=2 if sim.profile.prefs.large else 0
	for site in v.pads:
		world_ring(Data.point(site),4,MINT if site.progress>=1 else Color("8bbac9"))
		if site.progress>0 and site.progress<1:world_ring(Data.point(site),3.7,MINT,site.progress)
	objective_marks()
	var center=arena.project(p.pos,1.)
	for o in sim.agents:
		if o.uid==0 or o.hp<=0 or sim.hidden(o):continue
		var q=arena.project(o.pos,o.z+o.r+1.9)
		if q.distance_squared_to(center)>530000:continue
		var col=RED if o.team<0 else MINT
		var len=clampf(o.r*21,24,64)
		if o.flash>0:draw_circle(arena.project(o.pos,1.),o.r*20,Color(1,.84,.55,o.flash*2.4))
		meter(q.x-len*.5,q.y,len,o.hp/o.limit,col,4)
		if o.shield>0:meter(q.x-len*.5,q.y-5,len,o.shield/100.,MINT,3)
		if sim.protected(o):label(q.x,q.y-5,"SHIELD",15,MINT,true,1)
	var target=arena.project(v.reticle,1.1)
	var lock_color=MINT if v.aim>=0 else PALE
	var dir=target-center
	if dir.length()>95:
		draw_dashed_line(center+dir.normalized()*61,target-dir.normalized()*25,Color(.9,1,1,.56),1.5,8.)
	for i in 4:
		var a=i*PI/2
		draw_arc(target,20,a+.19,a+1.38,10,Color("172128"),5,true)
		draw_arc(target,20,a+.19,a+1.38,10,lock_color,2.6,true)
	draw_circle(target,2.5,lock_color)
	for b in v.shots:
		var q=arena.project(b.pos,1.3 if b.w!=8 else .24)
		var col=GOLD if b.team==1 else RED
		if b.w==8 or b.fuse>=0:ring(q,8,col,3)
		else:
			var tail=arena.project(b.pos-b.vel*.032,1.3)
			draw_line(tail,q,Color(col,.34),10,true)
			draw_line(tail,q,col,5,true)
			draw_circle(q,3,PALE)
	for b in v.warnings:
		var c=RED if b.team==-1 else MINT
		world_ring(b.pos,b.r,c)
		world_ring(b.pos,b.r*b.life/b.max,c)
	draw_fx()
	var goal=arena.project(v.goal,1.)
	var arrow=goal.clamp(Vector2(42,155),Vector2(w-42,h-174))
	if arrow.distance_to(center)<54:arrow.y-=86
	diamond(arrow,16,GOLD)
	if arrow.distance_to(goal)>30:label(arrow.x,arrow.y+41,"%d m"%p.pos.distance_to(v.goal),21,GOLD,true,1)
	if v.time-v.last_hit<.85:
		var a=v.hit_angle+.6435
		draw_arc(center,93,a-.35,a+.35,18,RED,6,true)
	if p.shield>0 or v.matrix>0 or v.invulnerable>0:world_ring(p.pos,2.62,Color("68daedaa"))
	instruments()

func draw_fx():
	for e in sim.effects:
		var k=e.life/e.max
		var q=arena.project(e.pos,.9)
		var r=e.r*arena.factor
		match e.type:
			"blast","muzzle":
				draw_circle(q,r*(1.36-k*.5),Color(1,.29,.02,k*.21))
				for j in 11:
					var d=Vector2.from_angle(j*2.4)
					var c=q+d*r*(1.-k)*(.55+.13*(j%4))
					c.y-=(1.-k)*r*.62
					var heat=clampf(k*1.7-j*.055,0.,1.)
					draw_circle(c,r*(.2+j%4*.07)*sqrt(k),Color("3b3a39").lerp(Color("ff8b23"),heat)*Color(1,1,1,k*.98))
					draw_line(c+d*r*.52,c+d*r*(1.-k*.18),Color(1,.8,.22,k),2.5,true)
				draw_circle(q,r*k*.52,Color(1,.94,.61,k))
			"dust":draw_circle(q,r*(1.1-k*.52),Color(.72,.64,.46,k*.32))
			"pulse":world_ring(e.pos,e.r*(1.-k),Color(.35,.93,.99,k))
			"spark":
				for j in 6:
					var d=Vector2.from_angle(j*1.02+k*.09)
					draw_line(q+d*r*(1.-k),q+d*r*(1.38-k),Color(1,.84,.45,k),2,true)
			"rail","arc":
				var dest=arena.project(e.dest,1.)
				draw_line(q,dest,Color(.14,.82,1,k*.42),10,true)
				draw_line(q,dest,Color(.87,1,1,k),3,true)

func radar():
	var pos=Vector2(w-194,20)
	panel(pos.x,pos.y,174,195)
	var origin=pos+Vector2(9,9)
	var scale_map=156./112
	for j in 8:
		draw_line(origin+Vector2(j*22,0),origin+Vector2(j*22,154),Color("273e46"))
		draw_line(origin+Vector2(0,j*22),origin+Vector2(154,j*22),Color("273e46"))
	var jam=v.scope<=0 and v.jam>0
	if not jam:
		for road in sim.level.roads:
			var q=origin+Vector2(road[0],road[1])*scale_map
			var line=Vector2.DOWN.rotated(road[4])*road[3]*.5*scale_map
			draw_line(q-line,q+line,Color("44555a"),4)
		for o in sim.agents:
			if o.hp>0 and not sim.hidden(o):draw_circle(origin+o.pos*scale_map,2.6,RED if o.team==-1 else MINT)
	if v.get("found",false) and not v.cipher:diamond(origin+Data.point(sim.level.cache)*scale_map,5,VIOLET)
	for node in v.nodes:
		if not node.done and v.mode!="recover":ring(origin+Data.point(node)*scale_map,4,MINT)
	for a in v.pads:ring(origin+Data.point(a)*scale_map,4,MINT)
	diamond(origin+v.goal*scale_map,6,GOLD)
	draw_circle(origin+p.pos*scale_map,4,PALE)
	label(pos.x+10,pos.y+185,"JAMMED" if jam else "RADAR",17,RED if jam else MINT,true)
	label(w-29,pos.y+185,"GRID ON" if v.power else "GRID OFF",17,FADE,true,2)

func instruments():
	var mission=sim.book.missions[v.id]
	panel(20,20,382,116)
	draw_rect(Rect2(20,20,5,116),GOLD)
	var code="%02d"%(v.id+1)
	if v.id>=16:code=["I","O","A"][v.f]+"-"+["01","02","X"][(v.id-16)%3]
	if v.id==15:code="WAVE %02d"%v.wave
	label(38,49,"TRAINING   /   %d OF 8"%v.drill if v.drill else code+"    /    "+mission.name.to_upper(),21,GOLD,true)
	label(38,86,v.order,30,PALE,true,0,352)
	label(38,118,prompt(v.detail),22,MINT,false,0,352)
	panel(w*.5-127,20,254,50)
	label(w*.5-106,54,Data.clock(v.time),24)
	label(w*.5+106,54,"%d CR"%v.cash,24,GOLD,true,2)
	radar()
	if v.radio_time>0:
		var cap_x=w*.5+64
		panel(cap_x-265,84,530,43)
		label(cap_x,113,"KESTREL    /    "+sim.book.calls[v.radio],21,MINT,false,1,508)
	if v.notice_time>0:label(w*.5,162,v.notice,25,GOLD,true,1)
	hints()
	var top=h-130
	panel(20,top,308,110)
	label(35,top+32,sim.book.hulls[v.hull].name.to_upper(),25,PALE,true)
	label(311,top+32,"%d HP"%ceil(p.hp),22,MINT,true,2)
	meter(36,top+46,274,p.hp/p.limit,RED if p.hp<p.limit*.27 else MINT,15)
	for j in range(1,13):draw_rect(Rect2(36+j*21,top+46,2,15),INK)
	label(36,top+91,["ROOKIE","VETERAN","ELITE","HERO"][v.promotion],18,GOLD,true)
	label(311,top+91,"SHIELD  %03d"%p.shield,18,FADE,false,2)
	var step=(w-700.)/3.
	for i in 3:
		var x=w/2+step*(i-1.5)
		var id=sim.kit.active[i] if i<2 else 0
		var spec=sim.book.skills[id]
		panel(x+3,top+13,step-6,97)
		var cap=pad.label(["first","second","boost"][i])
		label(x+16,top+43,cap,21,GOLD,true)
		if v.skills[i]>0:label(x+step-18,top+43,"%.1fs"%v.skills[i],21,FADE,false,2)
		label(x+16,top+78,spec[0] if i<2 else ("Jump" if v.hull==4 else "Boost"),22,PALE,false,0,step-29)
		meter(x+4,top+105,step-8,1.-v.skills[i]/spec[1],GOLD,4)
	meter(w*.5-1.5*step,top-2,step*3,v.energy/100.,MINT,6)
	var x=w-328
	panel(x,top,308,110)
	for i in 2:
		var names=[]
		for j in sim.kit.guns.size():
			var gun=sim.kit.guns[j]
			if gun>=0 and int(Data.alternate(v.hull,j))==i:names.append(sim.book.weapons[gun].name)
		label(x+15,top+30+i*31,pad.label("alt" if i else "fire"),21,GOLD,true)
		label(x+60,top+30+i*31," + ".join(names),20,PALE,false,0,239)
	meter(x+16,top+77,276,v.heat/100.,RED if v.hot else GOLD)
	label(x+16,top+103,"COOLING" if v.hot else "HEAT",16,RED if v.hot else FADE,true)
	label(w-35,top+103,pad.label("auto")+"   AUTO "+("ON" if v.automatic else "OFF"),16,MINT,true,2)

func prompt(message):
	for action in ["drive","aim","hack","swap","signal","fire","alt","boost","first"]:
		message=message.replace("{"+action+"}",pad.label(action))
	return message

func objective_marks():
	for pair in sim.level.links:
		var a=sim.units[pair[0]]
		var b=sim.units[pair[1]]
		if a.hp>0 and b.hp>0 and not sim.hidden(a) and not sim.hidden(b) and not v.drill:
			draw_dashed_line(arena.project(a.pos),arena.project(b.pos),Color("eeb84877") if v.power else Color("7897ac55"),2,7)
	if v.mode!="recover":
		for node in v.nodes:
			if node.done:continue
			var pt=Data.point(node)
			var tint=FADE if node.cool>0 else (GOLD if pt==v.goal else MINT)
			var radius=node.get("r",5)
			world_ring(pt,radius,tint)
			if node.progress>0:world_ring(pt,radius+.33,MINT,node.progress)
			if node.has("hold"):world_ring(pt,4.5,MINT if node.hold>=0 else RED,abs(node.hold))
			for i in 4:
				var at=arena.project(pt+Vector2.from_angle(PI*i*.5)*radius)
				draw_line(at,at-Vector2(0,16),tint,4,true)
	if v.get("found",false) and not v.cipher:
		var q=arena.project(Data.point(sim.level.cache))
		draw_circle(q,29,Color("ad52ff52"))
		draw_rect(Rect2(q-Vector2(22,12),Vector2(44,24)),INK)
		draw_rect(Rect2(q-Vector2(22,12),Vector2(44,24)),VIOLET,false,3)
		diamond(q,8,VIOLET)
		label(q.x,q.y-24,"CIPHER",18,VIOLET,true,1)
	if v.get("hack",0)>0 and v.near>=0:
		var u=sim.units[v.near]
		ring(arena.project(u.pos,u.r),42,MINT,6,v.hack)
	if v.drill in [1,8] or v.order=="Return to extraction":world_ring(v.goal,4,GOLD)

func hints():
	var hint=""
	if v.swap>0:
		hint="TRANSFER    /    "+sim.book.hulls[sim.profile.bay[v.change]].name+"    %.1f s"%v.swap
		world_ring(p.pos,2+v.swap,MINT)
	elif v.pad>=0 and v.pads[v.pad].progress>=1 and v.drop<=0:
		hint=pad.label("swap")+"    Swap to "+sim.book.hulls[sim.profile.bay[(v.slot+1)%3 if not v.drill else 0]].name
	elif v.near>=0:
		var o=sim.units[v.near]
		hint="Hold "+pad.label("hack")+"    /    Hack "+sim.book.names.get(o.kind,o.kind)
		if v.hack>0:hint+="    %d%%"%(v.hack*100)
	elif v.repair>0:hint="REPAIRING    /    Weapons offline"
	elif v.cloak>0:hint="CLOAKED    /    %.1f s"%v.cloak
	elif p.emp>0:hint="EMP    /    %.1f s"%p.emp
	elif v.fly>0:hint=pad.label("accept")+"    Skip flyover"
	elif sim.profile.prefs.tips and not v.drill:
		if v.id==0 and not v.phase:hint=pad.label("aim")+" aim    /    "+pad.label("auto")+" toggle auto fire"
		elif v.id==0 and v.phase==1 and v.link==0:hint="Clear hostiles and hold the pad"
		elif v.mode=="escort":hint=pad.label("signal")+"    Start or halt convoy"
		elif v.mode=="heist" and not v.phase:hint="Hack the lab to recover the core"
	if hint:
		var span=FONT.get_string_size(hint,0,-1,25+enlarged).x+52
		panel(w/2-span*.5,h-208,span,48)
		label(w/2,h-175,hint,25,GOLD,false,1)
