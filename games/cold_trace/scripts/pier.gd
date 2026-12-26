extends Node3D

const Layout = preload("res://scripts/mission.gd")
const Kit = preload("res://scripts/geometry.gd")
const Operator = preload("res://scripts/operative.gd")
const FONT = preload("res://art/fonts/display.tres")
const STEEL := Color("385672")
const EDGE := Color("819db4")
const NIGHT := Color("14283d")
const SNOW := Color("c0dbee")
const GOLD := Color("ffb138")
const HOT := Color("ff6730")
const ICE := Color("50f9fc")
const INK := Color("061928")
const AIR := Color("d9f9ff")
const CONTACT := Color("031124aa")

var shaft := ShaderMaterial.new()
var sea := ShaderMaterial.new()
var cover := ShaderMaterial.new()
var paint := Kit.paint()
var fabric := Kit.paint()
var lit := Kit.paint(true)
var blend := Kit.paint(true,true)
var b = Kit.new()
var fx = Kit.new()
var shade = Kit.new()
var rng := RandomNumberGenerator.new()
var sun := DirectionalLight3D.new()
var hero := Operator.new()
var watch: Array[Node3D] = []
var cones: Array[MeshInstance3D] = []
var outlines: Array[PackedVector2Array] = []
var last_view: Array[Vector4] = []
var grid := Node3D.new()
var rotors: Array[MeshInstance3D] = []
var camera := Camera3D.new()
var skiff := Node3D.new()
var cipher := Node3D.new()
var cable_lights: Array[OmniLight3D] = []
var bounds:=Layout.SIZE
var north_berth:=false
var file:=Node3D.new()
var scout:=Node3D.new()
var disguise:=Node3D.new()
var bloom := GradientTexture2D.new()

func build(sim):
	bounds=sim.bounds
	north_berth=sim.id==2
	rng.seed = 909
	var env := Environment.new()
	env.background_mode = Environment.BG_COLOR
	env.background_color = Color("102236")
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color("7697ca")
	env.ambient_light_energy = 0.51
	camera.environment = env
	camera.projection = Camera3D.PROJECTION_ORTHOGONAL
	camera.size = 15.1
	camera.rotation_degrees = Vector3(-39,45,0)
	camera.near = 1
	camera.far = 85
	add_child(camera)
	sun.light_color = Color("b6e1ff")
	sun.light_energy = 1.04
	sun.rotation_degrees = Vector3(-39,-65,0)
	sun.shadow_enabled = true
	sun.shadow_opacity = 0.92
	sun.directional_shadow_mode = DirectionalLight3D.SHADOW_ORTHOGONAL
	sun.directional_shadow_max_distance = 50
	sun.shadow_bias = 0.045
	add_child(sun)
	bloom.gradient = Gradient.new()
	bloom.gradient.offsets = PackedFloat32Array([0,0.09,0.27,0.65,1])
	bloom.gradient.colors = PackedColorArray([Color.WHITE, Color(1,1,1,0.69),Color(1,1,1,0.25),Color(1,1,1,0.04),Color(1,1,1,0)])
	bloom.width = 96
	bloom.height = 96
	bloom.fill = GradientTexture2D.FILL_RADIAL
	bloom.fill_from = Vector2(0.5,0.5)
	bloom.fill_to = Vector2(0.5,0)
	shaft.shader = preload("res://art/shaft.gdshader")
	cover.shader = preload("res://art/cover.gdshader")
	build_world(sim)
	add_child(hero)
	fabric.rim_enabled = true
	fabric.rim = .46
	fabric.rim_tint = .34
	fabric.roughness = .71
	hero.build(true,fabric,lit,blend)
	halo(Vector3(0,.34,-.445),ICE,.63,hero.body)
	add_child(file)
	file.position=Vector3(sim.intel_pos.x,.035,sim.intel_pos.y)
	var paper=Kit.new()
	paper.box(Vector3.ZERO,Vector3(.78,.05,.59),Color("a06a37"))
	for i in 3:
		paper.box(Vector3(.08*i,.05+.018*i,.07*i),Vector3(.42,.021,.56),SNOW)
	paper.box(Vector3(.19,.109,.08),Vector3(.3,.02,.08),HOT)
	paper.finish(file,paint)
	halo(Vector3(0,.16,0),ICE,1.3,file)
	add_child(scout)
	var tech=Kit.new()
	tech.box(Vector3.ZERO,Vector3(.55,.17,.49),INK)
	for a in [-1,1]:
		for c in [-1,1]:
			var hub=Vector3(a*.39,0,c*.34)
			tech.beam(Vector3.ZERO,hub,.075,EDGE)
			tech.tube(hub,.21,.069,ICE)
			tech.tube(hub+Vector3.UP*.032,.15,.08,INK)
	tech.finish(scout,paint)
	halo(Vector3(0,.12,0),ICE,.93,scout)
	hero.body.add_child(disguise)
	var vest=Kit.new()
	vest.lathe(Vector3.ZERO,[Vector3(.08,.41,.39),Vector3(.49,.42,.33),Vector3(.57,.34,.24)],Color("317b79"))
	vest.tube(Vector3.UP*.36,.428,.075,GOLD)
	vest.tube(Vector3.UP*.9,.44,.13,GOLD)
	vest.finish(disguise,paint)
	for g in sim.agents:
		watch.append(guard(g))
		var cone := MeshInstance3D.new()
		cone.mesh = ImmediateMesh.new()
		cone.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		add_child(cone)
		cones.append(cone)
		outlines.append(PackedVector2Array())
		last_view.append(Vector4.INF)
	sync(sim)

func build_world(_sim):
	deck()
	warehouse()
	for i in Layout.CARGO.size():
		container(Layout.CARGO[i],[Color("d85024"),Color("266977"),Color("d05a29"),STEEL,Color("286774"),Color("34738b"),STEEL,STEEL][i])
		flush(true)
	for r in Layout.BOXES:
		crate(r)
	flush(true)
	add_child(grid)
	relay()
	flush(true)
	add_child(cipher)
	add_child(skiff)
	vault()
	rooftops()
	harbour()
	accents()

func guard(g):
	var sentry = Operator.new()
	add_child(sentry)
	sentry.build(false,fabric,lit,blend,g.get("role","patrol"))
	halo(Vector3(0,.79,.493),Color("ff3821"),.79,sentry.body)
	halo(Vector3(0,0,.046),Color("ffe6a5"),1.29,sentry.flashlight)
	# A soft inner beam on the physical lamp, well inside the red danger fan.
	var beam := Kit.new()
	for i in 10:
		var a := Vector2.from_angle(TAU*i/10)
		var end := a.rotated(TAU/10)
		var tip := Vector3(0,-.77,2.92)
		var u := Vector3(a.x,a.y,0)
		var v := Vector3(end.x,end.y,0)
		beam.quad(u*.067,v*.067,tip+v*.53,tip+u*.53,Color("ffdc8543"),Color("ffdf9300"))
	beam.finish(sentry.flashlight,blend,false)
	return sentry

func detail_key(_sim) -> int:
	return 0

func flush(cutaway := false):
	if not b.points.is_empty():
		b.finish(self,cover if cutaway else paint)
	if not fx.points.is_empty():
		fx.finish(self,lit,false)
	if not shade.points.is_empty():
		shade.finish(self,blend,false)
	b = Kit.new()
	fx = Kit.new()
	shade = Kit.new()

func box(x,y,z,w,h,d,c):
	b.box(Vector3(x,y,z),Vector3(w,h,d),c)

func stripe(x,z,w,d,c):
	b.box(Vector3(x,0.006,z),Vector3(w,0.009,d),c)

func stencil(mark: String,p: Vector3, height: float, yaw := 0.0, color := SNOW, floor_text := false):
	var label := Label3D.new()
	label.font = FONT
	label.font_size = 96
	label.outline_size = 0
	label.pixel_size = height/68.0
	label.modulate = color
	label.text = mark
	label.position = p
	label.rotation.y = yaw
	if floor_text:
		label.rotation.x = -PI*0.5
	add_child(label)

func lamp(pos: Vector3, tint: Color, radius: float, energy := 1.4) -> OmniLight3D:
	var point := OmniLight3D.new()
	point.position = pos
	point.light_color = tint
	point.light_energy = energy
	point.omni_range = radius
	point.omni_attenuation = 1.25
	point.distance_fade_enabled = true
	point.distance_fade_begin = 32
	point.distance_fade_length = 5
	add_child(point)
	return point

func halo(pos: Vector3, tint: Color, size: float, owner_node: Node3D = self):
	var sprite := Sprite3D.new()
	sprite.texture = bloom
	sprite.modulate = Color(tint,0.65)
	sprite.pixel_size = size/96
	sprite.position = pos
	sprite.billboard = BaseMaterial3D.BILLBOARD_ENABLED
	owner_node.add_child(sprite)

func deck():
	var noise := FastNoiseLite.new()
	noise.frequency = 0.058
	noise.fractal_octaves = 5
	var pixels := noise.get_seamless_image(512,512)
	pixels.generate_mipmaps()
	var frost := ImageTexture.create_from_image(pixels)
	cover.set_shader_parameter("frost",frost)
	var ice := ShaderMaterial.new()
	ice.shader = preload("res://art/deck.gdshader")
	ice.set_shader_parameter("frost",frost)
	ice.set_shader_parameter("extent",bounds)
	style_ground(ice)
	# Restrict per-mesh light lists to nearby lamps on Mobile.
	var plane := PlaneMesh.new()
	plane.size = bounds / 4.0
	plane.material = ice
	for i in 4:
		for j in 4:
			var ground := MeshInstance3D.new()
			ground.mesh = plane
			ground.position = Vector3((i+.5)*plane.size.x,0,(j+.5)*plane.size.y)
			ground.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
			add_child(ground)
	box(bounds.x*.5,-0.85,bounds.y*.5,bounds.x,1.68,bounds.y,NIGHT)
	var ocean := MeshInstance3D.new()
	var surface := PlaneMesh.new()
	surface.size = Vector2(110,110)
	ocean.position = Vector3(bounds.x*.5,-1.395,bounds.y*.5)
	ocean.mesh = surface
	sea.shader = preload("res://art/water.gdshader")
	sea.set_shader_parameter("swell",frost)
	ocean.material_override = sea
	ocean.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	add_child(ocean)
	if custom_perimeter(ocean): return
	for z in [10.95,13.05]:
		for i in 20:
			stripe(0.8+i*1.32,z,0.96,0.055,Color("dfbc72"))
	for x in [9.55,11.66]:
		for i in 14:
			stripe(x,0.88+i*1.55,0.95 if i == 0 else 0.052,1.0,SNOW)
	for i in 11:
		stripe(0.63,i*2+1,0.28,1.97,NIGHT)
		for j in 14:
			stripe(0.63,i*2+0.04+j*0.14,0.22,0.05,STEEL)
	for i in 12:
		stripe(i*2+1.1,20.96,1.6,0.13,GOLD)
		box(i*2+1.1,-0.18,22.02,1.96,0.39,0.16,STEEL)
	stencil("09",Vector3(4.9,0.019,18.4),1.3,0,Color("abc7d6"),true)
	stencil("B",Vector3(14.3,0.019,13.55),0.82,0,Color("abc7d6"),true)
	flush()

func light_shaft(pos: Vector3):
	var cone := ImmediateMesh.new()
	cone.surface_begin(Mesh.PRIMITIVE_TRIANGLE_STRIP,shaft)
	for s in [-1.0,1.0]:
		cone.surface_set_uv(Vector2(0.5+s*0.5,0))
		cone.surface_add_vertex(Vector3(0,0,s*.79))
		cone.surface_set_uv(Vector2(0.5+s*0.5,1))
		cone.surface_add_vertex(Vector3(1.28,-3.04,s*1.68))
	cone.surface_end()
	var beam := MeshInstance3D.new()
	beam.mesh = cone
	beam.position = pos
	beam.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	add_child(beam)

func warehouse():
	for i in 6:
		var z := 2.0+i*4
		box(-2,2,z,4,4,4,STEEL)
		for j in 18:
			box(0.02,2,z-1.9+j*0.22,0.09,4,0.07,Color("507189"))
		box(0.08,2,z-1.96,0.29,4.3,0.3,NIGHT)
		box(0.13,0.4,z,0.22,0.8,3.8,NIGHT)
		box(0.1,3.97,z,0.33,0.23,4,INK)
		box(-2,4.15,z,4.6,0.2,4,STEEL)
		if i == 2:
			box(0.165,2.17,z,0.1,2.8,3.5,Color("203953"))
			stencil("09",Vector3(0.235,1.97,z),1.75,PI/2)
			box(0.225,0.84,z,0.06,0.12,3.45,GOLD)
		if i == 3 or i == 1:
			box(0.11,1.46,z,0.18,2.92,3.4,INK)
			for j in 15:
				box(0.22,0.11+j*0.183,z,0.07,0.155,3.2,STEEL)
			for s in [-1,1]:
				box(0.2,0.59,z+s*1.57,0.21,1.16,0.24,GOLD)
		box(0.27,3.21,z,0.55,0.24,1.7,NIGHT)
		for t in [-1,1]:
			box(.21,3.42,z+t*.59,.16,.31,.097,NIGHT)
			box(.568,3.136,z+t*.61,.046,.124,.062,STEEL)
			box(.189,.56,z+t*1.89,.08,.091,.16,EDGE)
		box(.102,3.77,z,.18,.059,4,EDGE)
		fx.box(Vector3(0.47,3.1,z),Vector3(0.22,0.11,1.55),Color("fff5cd"))
		lamp(Vector3(1.05,2.35,z),Color("ffab56"),5.8,9.5)
		light_shaft(Vector3(.53,3.05,z))
		halo(Vector3(0.6,3.1,z),Color("ffa53d"),3.3)
		flush()

func container(r: Rect2, color: Color):
	var side := r.size.y > r.size.x
	var mid := r.get_center()
	var angle := PI/2 if side else 0.0
	var len := maxf(r.size.x,r.size.y)
	var w := minf(r.size.x,r.size.y)
	var h := 2.02
	b.frame = Transform3D(Basis(Vector3.UP,angle),Vector3(mid.x,0,mid.y))
	shade.frame = b.frame
	shade.footprint(Vector2(len,w),CONTACT)
	box(0,h/2,0,len-0.09,h,w-0.12,color.darkened(0.30))
	for s in [-1,1]:
		for y in [0.13,h-0.08]:
			box(0,y,s*(w/2-0.04),len,0.16,0.14,color.lightened(0.06))
		for j in int(len/0.23)-1:
			var x := -len/2+0.22+j*0.23
			box(x,h/2,s*(w/2-0.04),0.125,h-0.23,0.105,color)
			if s == 1:
				box(x,h,0,0.14,0.067,w-0.17,EDGE)
		for t in [-1,1]:
			box(s*(len/2-0.05),h/2,t*(w/2-0.05),0.165,h+0.04,0.15,color)
			box(s*(len/2-0.05),h-0.26,t*w/2,0.12,0.16,0.05,SNOW)
			# Corner casting, recessed doors and lock rods.
			box(s*(len/2-.10),h+.025,t*(w/2-.095),.235,.07,.21,NIGHT)
			box(s*(len/2-.10),h+.065,t*(w/2-.095),.14,.02,.065,STEEL)
			box(s*len/2,h/2,t*w*0.224,0.07,h-0.29,w*0.418,color)
			box(s*(len/2+.038),h/2,t*w*.233,.013,h-0.52,w*.335,color.darkened(.16))
			box(s*(len/2+.094),.79,t*w*.198,.043,.057,.29,EDGE)
			box(s*(len/2+.105),.79,t*w*.24,.053,.076,.074,INK)
			box(s*(len/2+0.045),h/2,t*w*0.14,0.065,h-0.22,0.066,EDGE)
			for y in [0.4,1.58]:
				box(s*(len/2+0.07),y,t*w*0.22,0.055,0.085,w*0.38,NIGHT)
		box(s*len*.375,h*.745,w/2+.038,.39,.245,.039,GOLD if s==1 else SNOW)
		for i in 3:
			box(s*len*.375-.108+.081*i,h*.745,w/2+.061,.034,.154,.012,NIGHT)
		for t in [-1,1]:
			box(s*len*.36,.135,t*(w/2+.035),.56,.064,.019,Color("ffc569"))
		for y in [.25,1.85]:
			box(len/2+.066,y,s*w*.38,.03,.053,.113,SNOW)
	box(0,h,0,len-0.1,0.035,w-0.13,Color("536c82"))
	var sign_pos: Vector3 = b.frame * Vector3(-len*0.06,1.18,w/2+0.033)
	stencil("N O R D" if len>4.5 else "N • 09",sign_pos,0.46,angle,Color("ffeac8"))

func crate(r: Rect2):
	var mid := r.get_center()
	var w := r.size.x
	var d := r.size.y
	var h := 1.22
	b.frame = Transform3D(Basis.IDENTITY,Vector3(mid.x,0,mid.y))
	shade.frame = b.frame
	shade.footprint(r.size,CONTACT)
	box(0,h/2,0,w-0.08,h,d-0.08,Color("526b7c"))
	for y in [0.1,h-0.1]:
		box(0,y,0,w,0.13,d,NIGHT)
	for s in [-1,1]:
		box(s*(w/2-0.16),h/2,0,0.13,h+0.08,d+0.03,Color("243b4b"))
		box(0,h/2,s*(d/2-0.16),w+0.03,h+0.065,0.13,Color("243b4b"))
		box(s*w*0.28,h+0.04,0,0.075,0.035,d,Color("dc993d"))
		# The straps continue down the case to steel over-centre clasps.
		box(s*w*.28,h/2,d/2,.059,h,.027,Color("bd823f"))
		box(s*w*.28,.86,d/2+.028,.144,.27,.06,INK)
		box(s*w*.28,.88,d/2+.067,.086,.13,.025,EDGE)
		box(w/2,.65,s*d*.29,.037,.46,.068,STEEL)
		box(s*w*.28,h+.073,d*.30,.132,.036,.16,NIGHT)
		for t in [-1,1]:
			box(s*(w/2-.12),h+.043,t*(d/2-.12),.21,.046,.21,STEEL)
	box(0,h,0,w-.46,.06,d-.46,EDGE.darkened(.16))
	box(0,h+.036,0,w*.40,.014,d*.54,STEEL)
	for i in [-1,0,1]:
		box(0,h+.05,i*.125,w*.36,.029,.073,EDGE)
	box(0,.62,d/2,.43,.21,.024,SNOW)
	box(-.04,.643,d/2+.02,.29,.038,.032,NIGHT)
	box(-.092,.583,d/2+.02,.19,.029,.032,NIGHT)
	box(w/2,.88,0,.065,.19,d*.42,INK)
	box(w/2+.024,.915,0,.08,.053,d*.31,EDGE)
	b.frame = Transform3D.IDENTITY

func relay():
	var p := Vector3(6.6,0,6.525)
	b.frame.origin = p
	shade.frame = b.frame
	shade.footprint(Layout.GENERATOR.size,CONTACT)
	box(0,0.8,0,3.2,1.6,1.85,STEEL)
	for y in [0.13,1.6]:
		box(0,y,0,3.28,0.21,1.9,NIGHT)
	for s in [-1,1]:
		for i in 9:
			box(s*1.03,0.44+i*0.113,0.94,0.78,0.07,0.06,INK)
		box(s*1.52,0.83,0,0.12,1.2,1.96,GOLD)
		b.tube(Vector3(s*0.8,1.74,0),0.59,0.11,EDGE,16)
		b.tube(Vector3(s*0.8,1.8,0),0.5,0.06,INK,16)
		var fan := Kit.new()
		for i in 5:
			fan.frame.basis = Basis(Vector3.UP,TAU*i/5)
			fan.box(Vector3(.276,0,.029),Vector3(.334,.035,.141),EDGE)
		var rotor := fan.finish(self,paint,false)
		rotor.position = p + Vector3(s*.8,1.852,0)
		rotors.append(rotor)
		b.tube(Vector3(s*.8,1.895,0),.12,.107,STEEL,12)
		for i in 5:
			box(s*.8,1.935,(i-2)*.156,.971-abs(i-2)*.093,.032,.033,NIGHT)
		for t in [-1,1]:
			box(s*1.42,1.742,t*.756,.18,.072,.099,GOLD)
		# Electrical junction and external service conduit on the right end.
		box(1.62,.90,s*.624,.106,1.17,.085,EDGE)
		box(1.655,.96,s*.624,.14,.114,.141,INK)
	box(1.664,1.012,0,.136,.665,.774,NIGHT)
	box(1.752,1.08,0,.069,.316,.541,EDGE)
	for i in 3:
		box(1.799,1.076,(i-1)*.112,.051,.203,.064,STEEL)
	box(0,0.91,1.02,0.94,1.22,0.24,GOLD)
	box(0,1.08,1.16,0.74,0.61,0.085,NIGHT)
	box(0,.611,1.162,.557,.18,.073,NIGHT)
	var power := Kit.new()
	power.box(p+Vector3(0,1.08,1.21),Vector3(.56,.42,.03),ICE)
	for i in 3:
		power.box(p+Vector3((i-1)*.14,.629,1.208),Vector3(.081,.072,.035),AIR)
	power.finish(grid,lit,false)
	lamp(p+Vector3(0,1.1,1.55),ICE,4.2,2.6).reparent(grid)
	halo(p+Vector3(0,1.1,1.28),ICE,1.6,grid)

func sync(sim):
	sea.set_shader_parameter("clock",sim.time)
	cover.set_shader_parameter("courier",sim.player)
	var center: Vector2 = (sim.player-Vector2(0.45,4.55)).clamp(Vector2(5.1,5.2),Vector2(20.8,16.4))
	if sim.id>1:
		center = (sim.player-Vector2(1.25,1.25)).clamp(Vector2(3.8,3.8),sim.bounds-Vector2(3.8,3.8))
	# Keep thrown decoys inside a HUD-safe rectangle, including at the pier corners.
	if sim.aiming or sim.flight>=0:
		var target: Vector2 = sim.player+sim.aim if sim.aiming else sim.lure
		var offset := (target-center).rotated(PI/4)
		center += (offset-offset.clamp(Vector2(-8.5,-7.9),Vector2(8.5,8.1))).rotated(-PI/4)
	file.visible=not sim.intel
	scout.visible=sim.scouting
	disguise.visible=sim.masked>0
	if sim.scouting:
		center=sim.probe
		scout.position=Vector3(center.x,2.62+sin(sim.time*8)*.11,center.y)
		scout.rotation.y=sim.time
	camera.position = Vector3(center.x,0,center.y)+camera.basis.z*30
	hero.visible=sim.departure<=0
	hero.pose(sim.player,sim.facing.angle(),sim.stride,sim.sneak,sim.time)
	for i in watch.size():
		var g: Dictionary = sim.agents[i]
		watch[i].visible=not g.get("standby",false)
		watch[i].pose(g.pos,g.angle,g.stride,g.get("inspect",false) and g.wait>.1,sim.time)
		watch[i].rotation.x=1.32 if g.get("sleep",0)>0 else 0.
		if g.get("sleep",0)>0: watch[i].position.y=.39
		var enabled: bool = sim.reach(g)>0
		cones[i].visible=enabled
		watch[i].flashlight.visible=enabled
		var view := Vector4(g.pos.x,g.pos.y,g.angle,sim.phase*2+int(g.sees)+detail_key(sim)*100+int(enabled)*50)
		if last_view[i] != view:
			last_view[i] = view
			outlines[i] = sim.vision_edge(g,48)
			if enabled: update_cone(outlines[i],g,cones[i].mesh)
			var reach := Layout.REACH
			for ray in range(17,32):
				reach = minf(reach,outlines[i][ray].distance_to(g.pos))
			watch[i].flashlight.scale = Vector3.ONE*clampf((reach-1.1)/2.92,.01,1.)
	sync_world(sim)

func sync_world(sim):
	grid.visible = sim.phase == 0
	if grid.visible:
		for fan in rotors:
			fan.rotation.y = sim.time*3.65
	for point in cable_lights:
		point.light_color = Color("ff4123") if grid.visible else ICE
	cipher.visible = sim.phase < 2
	var elapsed:=maxf(0.,sim.departure-.52)
	skiff.position.x=20.-6.*elapsed*elapsed
	if sim.departure>0: boarding(sim,skiff.position,true)
	skiff.position.y = sin(sim.time*2.3)*0.06
	skiff.rotation.x = cos(sim.time*1.9)*0.018

func update_cone(outline: PackedVector2Array,g,mesh: ImmediateMesh):
	mesh.clear_surfaces()
	mesh.surface_begin(Mesh.PRIMITIVE_TRIANGLE_STRIP,blend)
	var tone := Color("ff2014") if g.sees else Color("ff532e")
	var start := Vector3(g.pos.x,0.066,g.pos.y)
	for i in outline.size():
		mesh.surface_set_color(Color(tone,0.64))
		mesh.surface_add_vertex(start)
		mesh.surface_set_color(Color(tone,0.7 if i==0 or i==48 else 0.31))
		mesh.surface_add_vertex(Vector3(outline[i].x,start.y,outline[i].y))
	mesh.surface_end()
	mesh.surface_begin(Mesh.PRIMITIVE_TRIANGLE_STRIP,blend)
	mesh.surface_set_color(Color("ffac79bb") if not g.sees else Color("fff0bf"))
	for point in outline:
		var tip := Vector3(point.x,start.y,point.y)
		mesh.surface_add_vertex(tip)
		mesh.surface_add_vertex(tip.move_toward(start,0.053))
	mesh.surface_end()

func north_wall():
	for i in 7:
		if north_berth and i>=4: continue
		var x := i*4.0+1
		box(x,1.9,-2.2,4,4,4.4,STEEL)
		box(x,4,-2.2,4,0.34,4.6,NIGHT)
		box(x,4.2,-2.2,4,0.12,4.3,EDGE)
		box(x,2.69,0.1,3.83,1.09,0.21,INK)
		box(x,2.165,.224,3.91,.084,.23,STEEL)
		box(x,2.78,.243,3.88,.054,.083,NIGHT)
		box(x,3.228,.186,3.92,.106,.341,NIGHT)
		box(x,1.58,.046,3.76,.083,.097,NIGHT)
		for j in 8:
			fx.box(Vector3(x-1.56+j*0.45,2.69,0.22),Vector3(0.395,0.87,0.04),
				Color("ffbc66") if rng.randf()>0.3 else STEEL)
		for h in [0.32,0.77,1.25]:
			box(x,h,0.065,4,0.19,0.2,EDGE)
		box(x-1.95,2,0.12,0.19,4,0.32,NIGHT)
		if i%2 == 1:
			lamp(Vector3(x,2.54,1),Color("ffb557"),4.8,3.7)
		flush()

func vault():
	north_wall()
	stencil("ARCHIVE",Vector3(21,3.57,0.18),0.62)
	box(21,0.46,1.45,1.9,0.92,1.3,STEEL)
	box(21,0.91,1.45,2.07,0.14,1.35,INK)
	box(21,.459,2.112,1.31,.544,.114,INK)
	for i in 5:
		box(21,.282+i*.083,2.174,1.182,.042,.054,STEEL)
	fx.box(Vector3(21,.86,2.15),Vector3(1.17,.036,.048),YELLOW_LIGHT)
	halo(Vector3(21,.874,2.202),YELLOW_LIGHT,1.22)
	lamp(Vector3(21,1.75,1.82),YELLOW_LIGHT,2.55,2.6)
	for s in [-1,1]:
		box(21+s*0.82,0.5,2.12,0.12,0.65,0.06,GOLD)
		var x: float = 21+s*3.6
		box(x,0.99,6.08,0.29,1.98,0.46,INK)
		for y in [0.36,0.94,1.52]:
			box(x,y,6.085,0.32,0.17,0.51,GOLD)
		cable_lights.append(lamp(Vector3(x,1.5,6.6),Color("ff4123"),3.65,3.6))
	var loot := Kit.new()
	loot.box(Vector3(21,1.19,1.45),Vector3(1.15,0.36,0.71),GOLD)
	loot.box(Vector3(21,1.19,1.45),Vector3(1.18,0.06,0.73),INK)
	for s in [-1,1]:
		loot.box(Vector3(21+s*0.39,1.19,1.45),Vector3(0.09,0.38,0.75),INK)
		loot.box(Vector3(21+s*.39,1.185,1.849),Vector3(.107,.123,.048),EDGE)
		loot.box(Vector3(21+s*.18,1.18,1.878),Vector3(.048,.057,.152),NIGHT)
	loot.box(Vector3(21,1.18,1.953),Vector3(.402,.056,.049),INK)
	loot.box(Vector3(21,1.377,1.45),Vector3(.323,.023,.16),Color("ffe5a0"))
	loot.finish(cipher,lit,false)
	halo(Vector3(21,1.46,1.45),YELLOW_LIGHT,2.4,cipher)
	var beams := Kit.new()
	for y in [0.36,0.94,1.52]:
		beams.box(Vector3(21,y,6.08),Vector3(7.14,0.038,0.035),Color("ff4732"))
		for s in [-1,1]:
			halo(Vector3(21+3.42*s,y,6.08),Color("ff290a"),1.45,grid)
	beams.finish(grid,lit,false)
	for i in 18:
		stripe(17.62+i*0.4,6.49,0.24,0.2,GOLD)
	flush()

const YELLOW_LIGHT := Color("ffcc69")

func rooftops():
	# Low-contrast roof detail comes into view on a wide display.
	for side in 2:
		var north := side == 0
		if north and north_berth: continue
		b.frame = Transform3D(Basis(Vector3.UP,0 if north else PI/2),
			Vector3(0,4.26,0) if north else Vector3(0,4.25,24))
		var span := 26.0 if north else 24.0
		for i in int(span/2):
			box(i*2+0.8,0,-2,0.065,0.1,3.85,STEEL if north else NIGHT)
		box(span/2,0.125,-3.8,span,0.25,0.15,NIGHT)
		for lane in [2.95,3.34]:
			box(span/2,0.165,-lane,span,0.24,0.22,STEEL)
			for i in 8:
				box(i*3+0.65,0.165,-lane,0.13,0.28,0.27,NIGHT)
		for x in [2,9,16,23]:
			box(x,0.21,-1.66,3.03,0.45,1.36,STEEL)
			box(x,0.47,-1.66,3.12,0.075,1.41,EDGE)
			for s in [-1,1]:
				b.tube(Vector3(x+s*0.73,0.52,-1.66),0.58,0.12,NIGHT,12)
				for i in 9:
					box(x+s*0.73,0.59,-1.66+(i-4)*0.11,1.04-abs(i-4)*0.08,0.04,0.04,STEEL)
		flush()

func harbour():
	if north_berth: return
	# Quay lip, buffers and striped mooring cleats on both open edges.
	for side in 2:
		var basis := Transform3D(Basis(Vector3.UP,0 if side==0 else PI/2), Vector3(0,0,22) if side==0 else Vector3(26,0,22))
		b.frame = basis
		fx.frame = basis
		for i in (13 if side==0 else 11):
			var x := i*2+1.0
			box(x,-0.68,0.08,1.93,0.8,0.27,Color("263f50"))
			box(x,-0.04,-0.05,1.98,0.16,0.36,EDGE)
			for s in [-1,1]:
				b.tube(Vector3(x+s*.806,.047,-.089),.051,.024,STEEL,6)
			if side == 1:
				box(x,0.006,-0.73,1.8,0.01,0.1,GOLD)
			if i%2 == 0 and (side == 1 or i != 10):
				box(x,0.08,-0.23,0.79,0.16,0.61,INK)
				b.tube(Vector3(x,0.31,-0.23),0.205,0.45,Color("e89729"))
				b.tube(Vector3(x,0.56,-0.23),0.32,0.14,NIGHT)
				b.tube(Vector3(x,.36,-.23),.213,.082,NIGHT)
				b.tube(Vector3(x,.646,-.23),.235,.034,STEEL)
				for s in [-1,1]:
					b.tube(Vector3(x+s*.286,.179,-.068),.049,.056,EDGE,6)
				box(x,-0.52,0.26,0.55,1.01,0.36,INK)
				for h in [-0.28,-0.77]:
					box(x,h,0.28,0.58,0.095,0.37,STEEL)
			elif i%2 != 0:
				fx.box(Vector3(x,0.052,-0.1),Vector3(0.46,0.07,0.18),AIR)
				halo(basis*Vector3(x,0.15,-0.1),ICE,1.3)
				lamp(basis*Vector3(x,0.55,-0.57),Color("65dbff"),2.65,1.35)
		flush()
	# Ice-line ladders hang outside the walkable deck.
	for x in [4.35,12.38,18.11]:
		for s in [-1,1]:
			box(x+s*.34,-.54,22.32,.084,1.52,.084,GOLD)
			box(x+s*.34,.194,22.089,.084,.084,.537,GOLD)
			box(x+s*.34,.11,21.846,.084,.22,.084,GOLD)
		for j in 5:
			box(x,-.048-.264*j,22.321,.695,.062,.071,EDGE)
	flush()
	for i in 330:
		var x := rng.randf_range(-20,46)
		var z := rng.randf_range(0,46)
		if x<26.8 and z<22.75: continue
		if rng.randf()<0.3:
			b.tube(Vector3(x,-1.39,z),rng.randf_range(0.1,0.87),rng.randf_range(0.05,0.17),EDGE,5)
		else:
			box(x,-1.376,z,rng.randf_range(0.21,1.43),0.01,rng.randf_range(0.025,0.12),STEEL)
	flush()
	# Inflatable extraction launch. Its origin is at the waterline.
	skiff.position = Vector3(20,0,23.75)
	box(0,-0.85,0,4.6,0.59,1.87,INK)
	box(0,-0.5,0,4.53,0.12,1.75,STEEL)
	for j in 15:
		box(j*.28-1.97,-.421,0,.17,.036,1.42,Color("2d4456"))
	box(1.51,-.25,0,.68,.45,.94,INK)
	box(1.51,.009,0,.64,.127,.86,STEEL)
	box(1.51,.079,0,.22,.022,.85,NIGHT)
	fx.box(Vector3(1.155,-.142,0),Vector3(.04,.088,.38),ICE)
	b.tube(Vector3(1.75,.31,-.65),.032,1.22,EDGE)
	fx.tube(Vector3(1.75,.96,-.65),.056,.132,Color("ffd885"))
	halo(Vector3(1.75,.97,-.65),Color("ffb34e"),1.2,skiff)
	for s in [-1,1]:
		b.beam(Vector3(-2.32,-0.52,s*0.86),Vector3(2.13,-0.52,s*0.86),0.42,NIGHT)
		b.beam(Vector3(-2.32,-0.52,s*0.86),Vector3(-3.18,-0.47,0),0.43,NIGHT)
		box(-.08,-.499,s*1.082,4.43,.058,.041,Color("ad6441"))
		for i in 4:
			box(i-1.85,-0.51,s*0.86,0.11,0.46,0.48,STEEL)
			if i<3:
				b.beam(Vector3(i-1.85,-.242,s*.86),Vector3(i-1.35,-.293,s*.886),.034,EDGE)
				b.beam(Vector3(i-1.35,-.293,s*.886),Vector3(i-.85,-.242,s*.86),.034,EDGE)
		fx.box(Vector3(-2.12,-0.26,s*0.86),Vector3(0.23,0.09,0.17),ICE)
		box(s*0.7,-0.34,0,0.52,0.32,1.32,Color("91623b"))
	box(2.4,-0.51,0,0.76,1,0.81,INK)
	box(2.4,-0.006,0,0.73,0.08,0.72,HOT)
	for i in [-1,0,1]:
		box(2.46,.047,.129*i,.32,.027,.065,NIGHT)
	lamp(Vector3(18,-.035,24.31),ICE,2.65,1.84)
	lamp(Vector3(21.6,.54,23.54),Color("ffb271"),2.9,2.4)
	for s in [-1,1]:
		box(s*.7,-.167,0,.058,.043,1.28,Color("604835"))
	b.finish(skiff,paint)
	fx.finish(skiff,lit,false)
	b = Kit.new()
	fx = Kit.new()
	for s in [-1,1]:
		stripe(20+1.55*s,21.45,0.12,0.96,SNOW)
		stripe(20+1.15*s,21.01,0.8,0.12,SNOW)
	flush()

func accents():
	for z in [4.45,16.3,20.2]:
		for i in 2:
			var x := 0.39+i*0.39
			b.tube(Vector3(x,2.05,z),0.175,4.15,Color("65879c"))
			for h in [0.6,1.2,2.9,3.72]:
				b.tube(Vector3(x,h,z),0.213,0.12,GOLD if i==1 else NIGHT)
		flush()
	for pos in [Vector3(3.4,4.2,15),Vector3(15,3.4,13),Vector3(20,3.8,18)]:
		lamp(pos,Color("83e8ff"),7.4,1.95)
	for i in 2:
		var x := 0.25 if i==0 else 25.8
		for z in [3,10,17,21.6]:
			if (i==0 and z<21) or (i==1 and z==3): continue
			var p := Vector3(x,0,z)
			b.tube(p+Vector3.UP*1.95,0.082,4,NIGHT)
			b.tube(p+Vector3.UP*0.4,0.19,0.86,GOLD)
			b.box(p+Vector3.UP*3.87,Vector3(1.12,0.24,0.33),INK)
			fx.box(p+Vector3.UP*3.75,Vector3(0.92,0.07,0.34),Color("fff4c0"))
			halo(p+Vector3.UP*3.73,Color("ffbf57"),2.6)
			lamp(p+Vector3(0,2.66,0),Color("ff9f4a"),5.37,6.8)
			flush()


func style_ground(_ice: ShaderMaterial):
	pass

func custom_perimeter(_ocean: MeshInstance3D) -> bool:
	return false

# Keep the courier in view until the deck or cabin takes over.
func boarding(sim,destination:Vector3,open_boat:bool):
	var clock:float=sim.departure
	var t:=smoothstep(0.,.52,clock)
	var end:=Vector2(destination.x,destination.z)
	var pos:Vector2=sim.player.lerp(end,t)
	hero.visible=clock<.52 or open_boat
	hero.pose(pos,sim.player.direction_to(end).angle(),sim.stride+t*2.8,t>.76,sim.time+clock)
	hero.position.y=lerpf(0.,destination.y+(-.26 if open_boat else .38),t)+sin(t*PI)*.56
	camera.position+=Vector3(end.x-sim.player.x,0,end.y-sim.player.y)*t*.4
