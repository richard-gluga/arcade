extends Node3D
const Data=preload("res://scripts/catalog.gd")
const Armory=preload("res://scripts/armory.gd")
const ROT=0.643501
const TILT=.66
const UP=.751266
var camera=Camera3D.new()
var sun=DirectionalLight3D.new()
var library=Armory.new()
var surface=ShaderMaterial.new()
var field=Node3D.new()
var lighter=OmniLight3D.new()
var models=[]
var eye=Vector2.ZERO
var factor=34.0
var frame=Vector2(1280,960)
var bay=null
var spins=0.0
var reduced=false
var foliage=[]
var marks=[]
var last_mark=Vector2.ZERO
var dust=0.0
var mark_index=0
var deck=null
var deck_mesh
var deck_material=StandardMaterial3D.new()
var tracks
var shuttle
var field_id=-1

func _ready():
	add_child(field)
	add_child(camera)
	camera.projection=Camera3D.PROJECTION_ORTHOGONAL
	camera.far=200
	camera.current=true
	add_child(sun)
	sun.rotation_degrees=Vector3(-51,-67,0)
	sun.light_color=Color("fff0d5")
	sun.light_energy=1.04
	sun.shadow_enabled=true
	sun.directional_shadow_mode=DirectionalLight3D.SHADOW_ORTHOGONAL
	sun.directional_shadow_max_distance=125
	sun.shadow_bias=.025
	sun.shadow_normal_bias=.82
	sun.shadow_opacity=.82
	var env=Environment.new()
	env.background_mode=Environment.BG_COLOR
	env.background_color=Color("0b171e")
	env.ambient_light_source=Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color=Color("b6d6f5")
	env.ambient_light_energy=.46
	env.reflected_light_source=Environment.REFLECTION_SOURCE_DISABLED
	camera.environment=env
	add_child(lighter)
	lighter.omni_range=9
	lighter.light_color=Color("ffb24a")
	lighter.visible=false
	surface.shader=preload("res://art/ground.gdshader")
	surface.set_shader_parameter("grain",Armory.Atlas)
	surface.set_shader_parameter("strength",.76)
	deck_material.albedo_color=Color("28343c")
	deck_material.metallic=.51
	deck_material.roughness=.72
	deck_mesh=PlaneMesh.new()
	deck_mesh.size=Vector2(40,40)
	deck_mesh.material=deck_material

func adjust(tier):
	reduced=tier>=2
	get_viewport().scaling_3d_scale=[1.0,.83,.67][tier]
	for grass in foliage:grass.visible=not reduced

func track(center,zoom,offset=0.0):
	frame=get_viewport().get_visible_rect().size
	eye=center
	camera.size=28.5/zoom
	factor=frame.y/camera.size
	var focus=Data.plane(center)
	var dir=Vector3(sin(ROT+offset)*UP,TILT,cos(ROT+offset)*UP)
	camera.position=focus+dir*78
	camera.look_at(focus)

func project(pos:Vector2,z=0.0)->Vector2:
	var diff=(pos-eye).rotated(ROT)
	return frame*.5+Vector2(diff.x,diff.y*TILT-z*UP)*factor

func clear():
	for item in field.get_children():
		field.remove_child(item)
		item.queue_free()
	models.clear()
	foliage.clear()
	marks.clear()
	bay=null
	tracks=null
	field_id=-1
	lighter.visible=false

func showroom(hull,kit,classified=false):
	clear()
	library.colors(0,kit.paint)
	bay=library.build(field,"bay"+str(hull),kit.guns)
	if classified:
		var plate_shader=ShaderMaterial.new()
		plate_shader.shader=preload("res://art/blueprint.gdshader")
		for child in bay[0].find_children("*","MeshInstance3D",true,false):child.material_override=plate_shader
	bay[0].position.y=.22 if hull in [3,5,8] else 0.0
	library.part(field,deck_mesh)
	var plate=CylinderMesh.new()
	plate.top_radius=4.6
	plate.bottom_radius=4.7
	plate.height=.24
	plate.material=deck_material
	library.part(field,plate).position.y=-.09
	var brass=StandardMaterial3D.new()
	brass.albedo_color=Color("f3ba34")
	brass.emission_enabled=true
	brass.emission=Color("8e6311")
	for i in 48:
		var a=TAU*i/48
		var bar=BoxMesh.new()
		bar.size=Vector3(.38 if i%4 else .82,.04,.12)
		bar.material=brass
		var node=library.part(field,bar)
		node.position=Vector3(cos(a)*4.42,.04,sin(a)*4.42)
		node.rotation.y=-a-.52
	spins=.08
	show_turn(0)

func show_turn(dt):
	if not bay:return
	spins+=dt*.22
	var wide=get_viewport().get_visible_rect().size.aspect()
	track(Vector2(2.2,-1.65)*wide+Vector2(-.7,-.93),2.25)
	bay[0].rotation.y=spins
	bay[1].rotation.y=sin(spins)*.36

func batch(key,mesh,instances,mat=null,shadow=true):
	var n=MultiMeshInstance3D.new()
	n.name=key
	var mm=MultiMesh.new()
	mm.transform_format=MultiMesh.TRANSFORM_3D
	mm.mesh=mesh
	mm.instance_count=instances.size()
	for i in instances.size():mm.set_instance_transform(i,instances[i])
	n.multimesh=mm
	if mat:n.material_override=mat
	if not shadow:n.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	field.add_child(n)
	return n

func plant(groups,shape,pos,height,scale,angle):
	var key=Vector3i(int(pos.x/20),int(pos.y/20),shape)
	if not groups.has(key):groups[key]=[]
	groups[key].append(Transform3D(Basis(Vector3.UP,angle).scaled_local(scale),Data.plane(pos,height)))

func scenery(level,f):
	var groups={}
	var rng=RandomNumberGenerator.new()
	rng.seed=field_id*143+55
	for i in 640:
		var pos=Vector2(rng.randf_range(-23,135),rng.randf_range(-23,135))
		if Rect2(-3,-3,118,118).has_point(pos):continue
		var size=rng.randf_range(5,16)
		plant(groups,12+i%3,pos,0,Vector3(1.35,.72,1)*size,i)
	for obj in level.units:
		if obj.kind!="cliff":continue
		for j in 13:
			var size=obj.r*rng.randf_range(.46,1.2)
			var spot=Data.point(obj)+Vector2.from_angle(j*2.4)*obj.r*sqrt(j/15.0)
			plant(groups,12+j%3,spot,.09*size,Vector3(1.3,.83,1.1)*size,j*.77)
	for j in 630:
		var q=Vector2(rng.randf()*112,rng.randf()*112)
		var path=false
		for road in level.roads:
			var delta=(q-Vector2(road[0],road[1])).rotated(-road[4])
			if abs(delta.x)<road[2]*.5+1 and abs(delta.y)<road[3]*.5+1:path=true;break
		if path:continue
		for water in level.water:
			if abs(q.x-water.x)<water.w*.5+1 and abs(q.y-water.y)<water.l*.5+1:path=true;break
		if path:continue
		for obj in level.units:
			if q.distance_squared_to(Data.point(obj))<pow(obj.r+1.7,2):path=true;break
		if path:continue
		if j<150 and f!=1 and level.theme not in ["city","airstrip","port"]:
			for k in 3:
				var point=q+Vector2.from_angle(k*2)*1.25
				plant(groups,15,point,0,Vector3(.97,1.42,.97)*rng.randf_range(1.5,3.0),j+k)
		for k in 4:
			plant(groups,16,q+Vector2.from_angle(k*1.9)*1.46,0,Vector3(1.36,.8,1.2)*rng.randf_range(.4,1.),j+k)
	var leaves=[]
	for c in [["253f27","674934","355050"][f],["8c873d","a47743","859995"][f]]:
		var mat=StandardMaterial3D.new()
		mat.albedo_color=Color(c)
		mat.roughness=1
		leaves.append(mat)
	for key in groups:
		var shape=key.z
		var material=library.stone if shape<15 else leaves[shape-15]
		var prop=batch("Grove",library.baked("prop"+str(shape))[0],groups[key],material,shape!=16)
		if shape==16:
			foliage.append(prop)
			prop.visible=not reduced

func load_zone(sim):
	clear()
	var level=sim.level
	field_id=sim.v.zone
	library.colors(sim.v.f,sim.kit.paint)
	var terrain=PlaneMesh.new()
	terrain.size=Vector2(194,194)
	surface.set_shader_parameter("maps",load("res://art/ground_"+str(field_id)+".webp"))
	surface.set_shader_parameter("zone",float(sim.v.f))
	terrain.material=surface
	library.part(field,terrain).position=Vector3(56,-.035,56)
	for water in level.water:
		var m=PlaneMesh.new()
		m.size=Vector2(water.w,water.l)
		m.material=preload("res://art/water.tres")
		library.part(field,m).position=Data.plane(Data.point(water),.004)
	scenery(level,sim.v.f)
	var strip=BoxMesh.new()
	strip.size=Vector3(.43,.012,.44)
	var rubber=StandardMaterial3D.new()
	rubber.albedo_color=Color("1b2224a4")
	rubber.transparency=BaseMaterial3D.TRANSPARENCY_ALPHA
	strip.material=rubber
	for i in 144:marks.append(Transform3D(Basis(),Vector3(0,-4,0)))
	tracks=batch("Treads",strip,marks,null,false).multimesh
	mark_index=0
	for index in sim.units.size():add_model(sim,index)
	last_mark=sim.p.pos
	shuttle=library.build(field,"jet")[0]
	shuttle.visible=false
	shuttle.scale=Vector3.ONE*1.5

func add_model(sim,index):
	var o=sim.units[index]
	var id=o.kind
	var guns=[]
	if index==0:
		id="hull"+str(sim.v.hull)
		guns=sim.kit.guns
		library.colors(sim.v.f,sim.kit.paint)
	elif o.has("hull"):
		id="hull"+str(int(o.hull))
		guns=o.get("weapons",[])
	elif id in ["ace","boss"] and sim.v.f:id+=str(sim.v.f)
	elif id=="gridmine":id="mine"
	var node=library.build(field,id,guns) if library.assemblies.has(id) else []
	if index>=models.size():models.append(node)
	else:
		if models[index]:models[index][0].queue_free()
		models[index]=node

func update_world(sim,dt):
	var p=sim.p
	var v=sim.v
	var focus=p.pos+p.vel*.16-Vector2(.68,.92)
	if v.fly>0:
		focus=focus.lerp(v.goal,smoothstep(0.,2.6,v.fly)*.58)
	var amount=v.shake if sim.profile.prefs.shake else 0.
	focus+=Vector2(cos(v.time*141),sin(v.time*168))*amount
	track(focus,1.-.3*smoothstep(0.,2.6,v.fly))
	library.stone.set_shader_parameter("pilot",p.pos)
	library.armor.set_shader_parameter("pilot",p.pos)
	surface.set_shader_parameter("anchor",p.pos)
	surface.set_shader_parameter("hit_at",v.flare)
	surface.set_shader_parameter("flash",v.light)
	lighter.visible=v.light>.01 and not reduced
	lighter.position=Data.plane(v.flare,2.4)
	lighter.light_energy=v.light*4
	shuttle.visible=v.swap>0
	if shuttle.visible:
		var progress=1.-v.swap/(2.5 if sim.profile.trees[1]>=3 else 4.)
		var distance=49.*pow(absf(progress-.5)*2.,3)*signf(progress-.5)
		shuttle.position=Data.plane(p.pos+Vector2(.8,-.6)*distance,5.+absf(distance)*.25)
		shuttle.rotation.y=ROT
		shuttle.rotation.z=clampf(distance*.02,-.24,.24)
	if v.hull not in [3,5,8] and last_mark.distance_to(p.pos)>.39:
		for side in [-1,1]:
			var where=p.pos+Vector2.from_angle(p.a+PI/2)*side*p.scale
			tracks.set_instance_transform(mark_index,Transform3D(Basis(Vector3.UP,-p.a),Data.plane(where,-.019)))
			mark_index=(mark_index+1)%tracks.instance_count
		last_mark=p.pos
	for i in sim.units.size():
		if i>=models.size():add_model(sim,i)
		var part=models[i]
		if part.is_empty():continue
		var o=sim.units[i]
		var n=part[0]
		var alive=o.hp>0
		var visible_now=o.pos.distance_squared_to(focus)<1800 and (alive or (o.solid and o.kind!="wall") or i==sim.ref("prize"))
		visible_now=visible_now and not sim.hidden(o)
		if n.visible!=visible_now:n.visible=visible_now
		if not visible_now:continue
		var lift=o.z
		if alive:
			if o.air or lift>.25:lift+=.1*sin(v.time*4+i)
			elif o.vel.length_squared()>2:lift+=.037*sin(v.time*17)
		if not alive:lift=0
		n.position=Data.plane(o.pos,lift)
		if n.has_meta("legs"):
			var legs=n.get_meta("legs")
			legs.set_shader_parameter("stride",minf(.57,o.vel.length()*.11))
			legs.set_shader_parameter("beat",v.time*6.4)
		n.rotation.y=-o.a
		n.scale=Vector3(1,1 if alive else .12,1)*o.scale
		part[1].rotation.y=o.a-o.t
		for barrel in part[2]:barrel.position.x=-o.recoil*.4
