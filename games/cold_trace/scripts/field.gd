extends "res://scripts/district.gd"

# These models use the same orientation and batching as the rest of the site.
var ride:=Node3D.new()
var carriage:=Node3D.new()
var moving:=Node3D.new()
var tech:=Operator.new()
var rotors_air:Array[Node3D]=[]
var launch:=Vector3.ZERO
var crew_lane:Array
var exit_kind:=""
var lights_machine:=Node3D.new()

func build_world(sim):
	super.build_world(sim)
	for node in [ride,carriage,moving,lights_machine]: add_child(node)
	# The rolling baggage cart and its handler use an existing clear aisle.
	for route in sim.paths:
		if route.size()>1 and route[0].distance_to(route[1])>=6:
			crew_lane=route
			break
	add_child(tech)
	if not crew_lane.is_empty():
		tech.build(false,fabric,lit,blend,"worker")
		tech.flashlight.visible=false
		box(0,.52,1.04,.84,.68,.71,Color("846044"))
		for i in [-1,1]:
			box(.26*i,.53,1.04,.088,.72,.74,GOLD)
			b.tube(Vector3(.29*i,.14,1.04),.1,.22,INK)
			b.beam(Vector3(.31*i,.93,.39),Vector3(.31*i,.53,.81),.05,EDGE)
		b.finish(tech,paint)
		b=Kit.new()
	var last:Array=sim.tasks[-1]
	if last[0]=="hide" and sim.id in [2,5,7,12,25,31,32,33,34,35,36]:
		var p:Vector2=sim.point(last[1])
		exit_kind=["launch","tram","launch","glider","tiltrotor"][zone]
		var side:float=-1 if north_berth else 1
		launch=Vector3(clampf(p.x,3.4,bounds.x-3.4),0,bounds.y+2.32 if side>0 else -2.24)
		if zone==3 and p.y<4:
			launch=Vector3(bounds.x+2.7,.82,3.44)
			ride.rotation.y=PI/2
		ride.position=launch
		build_transport(exit_kind,ride)
		if side>0 and p.y>bounds.y-3:
			box(launch.x,-.06,bounds.y+.57,1.94,.16,1.31,STEEL)
			for i in 7: box(launch.x,.03,bounds.y+.17*i,1.86,.033,.081,EDGE)
			flush()
	if sim.service_name!="": build_hazard(sim)
	# Warning beacons darken with the breakers. A fallen toolbox and paper
	# scuffs mark service activity at the foot of the controls.
	for token in pads:
		var pos:Vector2=sim.point(token)
		var mark:=Vector3(pos.x,0,pos.y)
		for j in 4:
			var dir:=Vector3.RIGHT.rotated(Vector3.UP,j*.26)
			var start:=mark+dir*.9
			b.beam(start,start+dir*.43+Vector3.UP*.01,.026,STEEL)
		if token in "12":
			b.box(mark+Vector3(.58,.13,-.61),Vector3(.31,.26,.54),HOT)
			b.box(mark+Vector3(.58,.28,-.61),Vector3(.21,.05,.36),INK)
			fx.tube(mark+Vector3(.58,.312,-.61),.058,.03,ICE)
	if not fx.points.is_empty(): fx.finish(lights_machine,lit,false)
	fx=Kit.new()
	flush()

func build_transport(kind:String,root_node:Node3D):
	var water:=kind=="launch"
	if kind in ["tram","express"]:
		for j in [-1,1]:
			var x:float=j*2.49
			box(x,1.01,0,4.79,1.81,1.99,NIGHT)
			box(x,1.91,0,4.76,.17,2.12,EDGE)
			box(x,.54,0,4.84,.57,2.07,Color("ac3e25"))
			box(x,1.99,0,2.37,.21,1.45,STEEL)
			for s in [-1,1]:
				for i in 5:
					fx.box(Vector3(x-1.83+i*.92,1.36,s*1.01),Vector3(.76,.6,.035),Color("7fe0ed") if i!=2 else GOLD)
				box(x+s*1.61,.21,0,1.18,.41,2.18,INK)
				fx.box(Vector3(x+j*2.41,.93,s*.68),Vector3(.042,.18,.34),AIR if j>0 else HOT)
	elif water:
		for side in [-1,1]:
			b.beam(Vector3(-2.24,-.34,.86*side),Vector3(2.42,-.34,.86*side),.47,NIGHT)
			b.beam(Vector3(-2.24,-.34,.86*side),Vector3(-3.23,-.2,0),.46,NIGHT)
			box(.1,-.27,side*1.11,4.36,.085,.05,GOLD)
			for i in 4: box(-1.63+i,-.34,.86*side,.17,.52,.57,EDGE)
			b.beam(Vector3(-1.7,0,.68*side),Vector3(-1.36,.74,.68*side),.082,EDGE)
			b.beam(Vector3(-1.36,.74,.68*side),Vector3(-.51,.83,.68*side),.082,SNOW)
		box(0,-.61,0,4.9,.47,1.95,STEEL)
		box(-1.24,-.04,0,.83,.67,1.38,EDGE)
		box(-1.28,.5,0,.36,.48,1.31,Color("206078"))
		box(2.53,-.25,0,.72,1.26,.91,INK)
		for i in 3: box(2.53,.39,(i-1)*.2,.5,.043,.111,HOT)
		for i in 2: box(i,-.15,0,.62,.32,1.43,Color("905139"))
		b.tube(Vector3(-.54,.59,-.67),.045,1.92,SNOW)
		fx.tube(Vector3(-.54,1.56,-.67),.11,.13,ICE)
	else:
		# Cockpit faces left. Twin nacelles have independent moving rotors.
		box(.04,.84,0,3.52,1.17,1.52,Color("366476"))
		box(.36,1.37,0,2.37,.39,1.23,SNOW)
		box(-1.89,.69,0,1.16,.64,1.24,EDGE)
		box(-1.65,1.13,0,1.14,.68,1.36,Color("0a243b"))
		b.beam(Vector3(1,.74,0),Vector3(3.2,1.52,0),.49,STEEL)
		box(3.17,1.79,0,.52,1.21,.18,HOT)
		box(2.96,1.66,0,.78,.14,2.24,SNOW)
		for s in [-1,1]:
			b.beam(Vector3(-2.12,.91,s*.55),Vector3(-1.55,1.5,s*.59),.105,SNOW)
			b.beam(Vector3(-.62,1.17,0),Vector3(.46,1.18,s*2.86),.53,EDGE)
			box(.15,.71,s*.79,.83,.84,.06,INK)
			box(.15,.68,s*.84,.082,.42,.055,ICE)
			box(.23,.14,s*.71,3.64,.14,.18,NIGHT)
			for i in [-1,1]: b.beam(Vector3(i,.54,s*.5),Vector3(i,.19,s*.69),.15,EDGE)
			box(.55,1.2,s*2.49,1.79,.61,.71,NIGHT)
			box(.54,1.28,s*2.49,1.23,.59,.74,Color("357485"))
			fx.box(Vector3(1.48,1.23,s*2.49),Vector3(.1,.33,.41),ICE)
			if kind=="tiltrotor":
				var arm:=Node3D.new()
				root_node.add_child(arm)
				arm.position=Vector3(.42,1.77,s*2.49)
				var blade:=Kit.new()
				blade.tube(Vector3.ZERO,.19,.38,GOLD)
				for j in 3: blade.beam(Vector3.ZERO,Vector3.RIGHT.rotated(Vector3.UP,j*TAU/3)*1.59,.099,INK)
				blade.finish(arm,paint)
				rotors_air.append(arm)
			else: b.beam(Vector3(.52,1.2,s*2.49),Vector3(1.54,1.48,s*3.9),.4,GOLD)
			fx.tube(Vector3(.51,1.53,s*2.8),.083,.12,HOT if s>0 else ICE)
	b.finish(root_node,paint)
	fx.finish(root_node,lit,false)
	b=Kit.new()
	fx=Kit.new()

func build_hazard(sim):
	for token in "jz":
		var p:Vector2=sim.markers[token]
		box(p.x,.041,p.y,1.73,.082,1.4,NIGHT)
		for j in 8: box(p.x-.69+.2*j,.103,p.y,.1,.061,1.27,EDGE)
		for s in [-1,1]: fx.box(Vector3(p.x,.12,p.y+s*.62),Vector3(1.68,.042,.071),ICE)
		lamp(Vector3(p.x,.79,p.y),ICE,2.52,1.41)
	flush()
	if sim.id<=31: return
	var z:float=sim.band
	if zone==0: build_transport("express",carriage)
	for s in [-1,1]:
		if zone<2: box(bounds.x*.5,.044,z+s*.86,bounds.x,.08,.11,EDGE)
		if zone<4: stripe(bounds.x*.5,z+s*1.44,bounds.x,.068,GOLD if zone<2 else tint)
	if zone<2: box(bounds.x*.5,.001,z,bounds.x,.058,1.66,INK)
	flush()
	for i in int(bounds.x):
		match zone:
			0:
				box(i,.055,z,.24,.066,1.8,STEEL)
				if i%4==0: fx.tube(Vector3(i,.13,z+1.23),.135,.09,HOT)
			1,3:
				for sign_z in [-1,1]:
					fx.beam(Vector3(i,.084,z+sign_z*.51),Vector3(i+.45,.084,z),.069,tint)
				if zone==1: box(i,.043,z,.93,.041,1.58,STEEL)
			2:
				for j in 3:
					var loc:=Vector3(i+j*.31,.2+fposmod(i*.53+j*.9,1.8),z+sin(i+j))
					fx.beam(loc,loc+Vector3(.05,.29,.01),.023,tint)
				if i%3==0: b.tube(Vector3(i,.12,z-1.32),.15,.23,STEEL)
			4:
				fx.box(Vector3(i+.5,.09,0),Vector3(.91,.03,.082),Color("ff5842"))
				fx.box(Vector3(i+.5,.09,.5),Vector3(.91,.03,.041),GOLD)
	if not fx.points.is_empty(): fx.finish(moving,lit,false)
	fx=Kit.new()
	flush()

func sync_world(sim):
	super.sync_world(sim)
	lights_machine.visible=sim.powered
	if not crew_lane.is_empty():
		var a:Vector2=crew_lane[0]
		var c:Vector2=crew_lane[1]
		var leg:=a.distance_to(c)
		var shift:=fposmod(sim.time*.81+leg*.52,leg*2+5)
		var away:=shift<leg+2.5
		var d:=minf(leg,shift if away else shift-leg-2.5)
		var point:=a.move_toward(c,d) if away else c.move_toward(a,d)
		var side:=a.direction_to(c).orthogonal()*.63
		# Yield the aisle to the playable figures.
		tech.visible=sim.clear(point+side,.28) and point.distance_to(sim.player)>1.36
		for g in sim.agents:
			if point.distance_to(g.pos)<1.6: tech.visible=false
		tech.pose(point+side,a.direction_to(c).angle()+(0 if away else PI),sim.time*.81 if d<leg else tech.last_stride,d>=leg,sim.time)
	if exit_kind!="":
		var t:float=maxf(0.,sim.departure-.52)
		var fly:=exit_kind in ["glider","tiltrotor"]
		ride.position=launch+Vector3(-1 if launch.x>bounds.x*.5 else 1,0,0)*t*t*4
		if fly: ride.position.y+=t*2.5+sin(sim.time*2.4)*.075
		elif exit_kind=="launch": ride.position.y=sin(sim.time*2.2)*.06
		for rotor in rotors_air: rotor.rotation.y=(sim.time+sim.departure)*19
		if sim.departure>0: boarding(sim,ride.position,exit_kind=="launch")
	if sim.id<=31: return
	match zone:
		0:
			carriage.position=Vector3(sim.train_x(),0,sim.band)
			moving.visible=fmod(sim.time,1)<.65
		1,3:
			moving.visible=sim.powered if zone==1 else sim.cycle()<7
			moving.position.x=fposmod(sim.time*2.9,1.) if sim.cycle()<6 and zone==1 else -fposmod(sim.time*2.9,1.)
			moving.rotation.y=0 if zone==1 and sim.cycle()<6 else PI
			if moving.rotation.y!=0:
				moving.position=Vector3(moving.position.x+bounds.x,0,sim.band*2)
			else: moving.position.z=0
		2:
			moving.visible=sim.cycle()<8
			moving.position.y=-fposmod(sim.time*3.2,.48)
		4:
			moving.visible=sim.powered
			moving.position.z=sim.scan_y()
