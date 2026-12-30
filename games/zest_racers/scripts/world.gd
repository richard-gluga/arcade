extends Node3D
const Island = preload("res://scripts/island.gd")
const Kart = preload("res://scripts/kart.gd")
const Festival = preload("res://scripts/festival.gd")
var festival := Festival.new()
var camera := Camera3D.new()
var cameras := [camera]
var screens := []
var ghosts := []
var echoes := {}
var dancer
var race_ghost

func resize():
	var size := get_viewport().get_visible_rect().size
	for i in screens.size():
		var screen = screens[i]
		screen.position.y = size.y*i*0.5
		screen.size = size*Vector2(1,0.5)
		var px := get_window().size
		cameras[i].get_parent().size = Vector2i(px.x,px.y/2)

func split():
	cameras.append(Camera3D.new())
	for cam in cameras:
		var vp := SubViewport.new()
		vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
		add_child(vp)
		vp.add_child(cam)
		var screen := TextureRect.new()
		screen.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
		add_child(screen)
		screen.texture = vp.get_texture()
		screens.append(screen)
	resize()
	get_viewport().size_changed.connect(resize)

var island := Island.new()
var sun := DirectionalLight3D.new()
var kart_parts := []
var karts := []
var full := true
var trails := []

func build(race, quality):
	var env := Environment.new()
	env.background_mode = Environment.BG_SKY
	env.sky = Sky.new()
	var sky := ProceduralSkyMaterial.new()
	sky.sky_top_color = [Color("004cea"),Color("ff8541"),Color("4821cc"),Color("0357cc"),Color("701457"),Color("43baff"),Color("170c52"),Color("182d82"),Color("6bd6ff"),Color("121248"),Color("257af8"),Color("9b4ffb")][race.track.id]
	sky.sky_horizon_color = [Color("b5faff"),Color("ffecad"),Color("ffa4cb"),Color("28f9ef"),Color("ff7c38"),Color("fff6d4"),Color("aa60dd"),Color("7acfff"),Color("ffefad"),Color("f558b1"),Color("b5faff"),Color("ffd2dd")][race.track.id]
	sky.sky_curve = 0.255
	sky.ground_horizon_color = sky.sky_horizon_color
	sky.sun_angle_max = 4
	env.sky.sky_material = sky
	env.sky.radiance_size = Sky.RADIANCE_SIZE_128
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color("e4eeff")
	env.ambient_light_energy = 0.62
	env.reflected_light_source = Environment.REFLECTION_SOURCE_DISABLED
	env.fog_enabled = true
	env.fog_light_color = sky.sky_horizon_color
	env.fog_mode = Environment.FOG_MODE_DEPTH
	env.fog_depth_begin = 41.0
	env.fog_depth_end = 334.0 if race.track.id in [6,7,9] else 282.0
	env.fog_depth_curve = 1.28
	env.fog_density = 0.86
	env.fog_sky_affect = 0.0
	if race.humans==2:
		split()
	else:
		add_child(camera)
	for i in cameras.size():
		var cam = cameras[i]
		cam.environment = env
		cam.near = 0.15
		cam.far = 390
		cam.cull_mask = 1 | (2<<i)
	add_child(sun)
	sun.rotation_degrees = Vector3(-49,[-126,42,-58,111,-39,66,-78,137,34,-146,-126,42][race.track.id],0)
	sun.light_color = Color("fff0da")
	sun.light_energy = 1.28
	sun.directional_shadow_max_distance = 62
	sun.shadow_opacity = 0.68
	sun.directional_shadow_mode = DirectionalLight3D.SHADOW_PARALLEL_2_SPLITS
	quality_level(quality)
	add_child(island)
	add_child(festival)
	if race.arena:
		festival.build_arena(race.track)
	else:
		island.build(race.track)
		festival.build(race.track)
	build_props()
	for i in race.humans:
		var skid := preload("res://scripts/skid.gd").new()
		add_child(skid)
		trails.append(skid)
	for c in race.cars:
		var kart := Kart.new()
		add_child(kart)
		kart.build(c.driver,c.kart,race.PAINT[c.paint],c,race.humans==2 or karts.size()>0)
		karts.append(kart)
		kart_parts.append(kart.find_children("*","MeshInstance3D",true,false))
		ghosts.append(null)
	if not race.ghost.is_empty():
		race_ghost = copy_kart(race.rules.get("ghost_gear",race.cars[0]),Color(0.27,0.95,1,0.37))

	warm_effects()

# Some drivers compile a material on its first draw. Submit the common
# effects inside the opaque chassis for one frame before the lights change.
# These are rendering samples only. No driver or gameplay timers are touched.
func warm_effects():
	if DisplayServer.get_name()=="headless":
		return
	var samples := Node3D.new()
	karts[0].add_child(samples)
	samples.position.y = 0.59
	samples.scale = Vector3.ONE*0.025
	# Solo and nearby rival effects have different camera fade settings.
	for i in mini(2,karts.size()):
		for part in [karts[i].jets,karts[i].sparks,karts[i].shield]:
			var sample := MeshInstance3D.new()
			sample.mesh = part.mesh
			sample.material_override = part.material_override
			sample.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
			samples.add_child(sample)
	var ribbon := MeshInstance3D.new()
	ribbon.mesh = karts[0].jets.mesh
	ribbon.material_override = trails[0].rubber
	ribbon.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	samples.add_child(ribbon)
	var smoke := MultiMeshInstance3D.new()
	smoke.multimesh = trails[0].multimesh.duplicate()
	smoke.multimesh.visible_instance_count = 1
	smoke.multimesh.set_instance_transform(0,Transform3D.IDENTITY)
	smoke.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	samples.add_child(smoke)
	RenderingServer.frame_post_draw.connect(samples.queue_free,CONNECT_ONE_SHOT)

func copy_kart(c,tint: Color):
	var kart := Kart.new()
	add_child(kart)
	kart.build(c.driver,c.kart,Race.PAINT[c.paint],c)
	kart.tint(tint)
	kart.shadow.hide()
	kart.distant.hide()
	return kart

func celebrate(c):
	var vp := SubViewport.new()
	vp.own_world_3d = true
	vp.size = Vector2i(384,328)
	vp.transparent_bg = true
	add_child(vp)
	var cam := Camera3D.new()
	vp.add_child(cam)
	cam.position = Vector3(0,2.86,7)
	cam.look_at(Vector3(0,1.18,0))
	cam.fov = 34
	var light := DirectionalLight3D.new()
	vp.add_child(light)
	light.rotation_degrees = Vector3(-35,-26,0)
	dancer = Kart.new()
	vp.add_child(dancer)
	dancer.build(c.driver,c.kart,Race.PAINT[c.paint],c)
	dancer.distant.hide()
	return vp.get_texture()

func dance(t):
	dancer.rotation.y = PI+sin(t*3.2)*0.44
	dancer.rotation.z = 0.11*sin(t*8)
	dancer.dance(t)
	dancer.driver.rotation.y -= PI


func quality_level(level):
	full = level=="full"
	sun.shadow_enabled = full
	get_viewport().msaa_3d = Viewport.MSAA_4X if full else Viewport.MSAA_DISABLED

	for i in screens.size():
		cameras[i].get_parent().msaa_3d = get_viewport().msaa_3d

const Race = preload("res://scripts/race.gd")
const Kit = preload("res://scripts/mesh_kit.gd")
var templates := {}
var pool := []

func build_props():
	# A full-size melon or tornado can cover the entire racing line at
	# launch. Dither it per camera, keeping the silhouette at close range.
	var large_shot := Kart.race_material().duplicate() as ShaderMaterial
	large_shot.set_shader_parameter("fade_range",Vector2(11.5,17))
	large_shot.set_shader_parameter("min_opacity",0.30)
	for kind in [Race.JAM,Race.ICE,Race.TRAIL,Race.BEE,Race.CHICKEN,Race.TWISTER,Race.PORTAL,Race.FRUIT]:
		var k := Kit.new()
		match kind:
			Race.CHICKEN:
				Festival.chicken(k)
			Race.FRUIT:
				Festival.melon(k,2.07)
			Race.PORTAL:
				Festival.hoop(k,2.86,Color("d156ff"))
			Race.TWISTER:
				Festival.vortex(k,false)
			Race.JAM:
				k.oval(Vector3(0,0.14,0),Vector3(1.66,0.25,1.32),Color("ef1c7a"))
				for j in 4:
					k.oval(Vector3(cos(j*2.0),0.27,sin(j*2.0)),Vector3.ONE*0.33,Color("ff60ae"))
			Race.ICE:
				k.tube(Vector3(0,0.26,0),Vector3.UP,0.02,Color("16f7ff"),0.64,6)
				k.tube(Vector3.UP,Vector3(0,1.74,0),0.64,Color("c4fdff"),0.02,6)
			Race.TRAIL:
				k.tube(Vector3.ZERO,Vector3.UP,0.82,Color("ff4119"),0.0,7)
				k.oval(Vector3(0,0.19,0),Vector3(0.84,0.22,0.84),Color("ffda27"))
			Race.BEE:
				k.oval(Vector3.UP,Vector3(0.69,0.63,0.87),Color("ffcd21"))
				k.oval(Vector3.UP,Vector3(0.71,0.65,0.21),Color("342139"))
				for s in [-1,1]:
					k.oval(Vector3(0.78*s,1.34,0),Vector3(0.56,0.16,0.31),Color("e0ffff"))
					k.oval(Vector3(0.26*s,1.14,-0.767),Vector3.ONE*0.115,Color("342139"))
		var template := k.finish(self)
		if kind in [Race.FRUIT,Race.TWISTER]:
			template.mesh.surface_set_material(0,large_shot)
		templates[kind] = template.mesh
		template.free()

# A track object just behind a kart would sit between it and the chase camera.
# Keep it visible independently to any player still approaching it.
func road_layers(race,s: float) -> int:
	var mask := 0
	for j in race.humans:
		if race.gap(race.cars[j].s,s)> -0.6:
			mask |= 2<<j
	return mask

func update(race):
	var track = race.track
	var me = race.cars[0]
	for i in karts.size():
		var c = race.cars[i]
		var kart = karts[i]
		var ds: float = race.gap(me.s,c.s)
		if echoes.has(i):
			for echo_kart in echoes[i]:
				echo_kart.hide()
		if ghosts[i]:
			ghosts[i].hide()
		kart.visible = i<race.humans or ((race.arena or race.humans==2 or (ds> -9 and ds<165)) and not race.inactive(c))
		if not kart.visible:
			continue
		if race.humans==2 and not race.arena:
			# Each player can still see a rival alongside their rear wheels.
			var layers := 0
			for j in 2:
				if i==j or (not race.inactive(c) and race.gap(race.cars[j].s,c.s)> -9):
					layers |= 2<<j
			if kart.body.layers!=layers:
				for part in kart_parts[i]:
					part.layers = layers
		var ground: Transform3D = track.cut.pose(c.s,c.x) if c.branch else track.pose(c.s,c.x)
		kart.transform = ground
		var height: float = race.altitude(c)
		kart.position.y += height
		var spin := TAU*smoothstep(0.0,c.spin_duration,c.spin)
		kart.rotate_object_local(Vector3.UP,-c.angle-c.steer*0.13-c.yaw*0.33+spin)
		if c.jump>0:
			var pitch := -0.16*cos(c.jump*PI/c.air)*smoothstep(0.0,0.14,c.jump)
			kart.translate_object_local(Vector3.UP)
			kart.rotate_object_local(Vector3.RIGHT,pitch+TAU*smoothstep(0,1,c.flip))
			kart.translate_object_local(Vector3.DOWN)
		elif height>0:
			kart.rotate_object_local(Vector3.RIGHT,height*0.21)
		if c.extra:
			kart.translate_object_local(Vector3.UP*1.35)
			kart.rotate_object_local(Vector3.BACK,TAU*smoothstep(0.0,1.4,c.extra))
			kart.translate_object_local(Vector3.DOWN)
		kart.scale = Vector3.ONE*(1.38 if c.big>0 else 1.0)
		kart.shadow.global_transform = ground
		kart.animate(c,race.time,ds>28 and not race.arena and race.humans==1,height)
		if i<race.humans:
			trails[i].update_tires(kart,c,race.time,race.arena)
		if c.invisible:
			kart.hide()
			# Circuit passes must remain visible even while the kart is
			# intangible. Arena Vanish still conceals it from other players.
			if not race.arena or i<race.humans:
				if not ghosts[i]:
					ghosts[i] = copy_kart(c,Color(0.91,0.62,1,0.28))
				var mask: int = 2<<i if race.arena else kart.body.layers
				if ghosts[i].body.layers!=mask:
					for mesh in ghosts[i].find_children("*","MeshInstance3D",true,false):
						mesh.layers = mask
				ghosts[i].transform = kart.transform
				ghosts[i].show()
		elif c.clone:
			if not echoes.has(i):
				echoes[i] = [copy_kart(c,Color(1,0.85,0.34,0.48)),copy_kart(c,Color(1,0.85,0.34,0.48))]
			for j in 2:
				var echo_kart = echoes[i][j]
				echo_kart.transform = kart.transform
				echo_kart.translate_object_local(Vector3((2*j-1)*3.15,0,sin(6*race.time+j*PI)*1.5))
				echo_kart.show()
	if race.arena:
		for j in festival.pickup.size():
			var gem = festival.pickup[j]
			gem.visible = race.cooldowns[j]<=0
			gem.position.y = 1.58+0.27*sin(race.time*4+j)
			gem.rotation.y = race.time*2
	else:
		island.overpass.update(race)
		festival.update(track,race.time)
		# Keep passing gates and tall obstacles out of each chase camera.
		for n in festival.moving.size():
			var zone = track.zones[n]
			if zone.type==track.BRIDGE:
				continue
			var mask := road_layers(race,zone.s)
			var prop = festival.moving[n]
			prop.layers = mask
			if prop.get_child_count():
				prop.get_child(0).layers = mask
		for g in track.gates.size():
			var s: float = track.gates[g]
			var mask := road_layers(race,s)
			for lane in 3:
				var i: int = g*3+lane
				var f = island.fruit[i]
				f.visible = not race.trial and race.cooldowns[i]<=0 and mask!=0
				if f.visible:
					f.layers = mask
					f.rotation.y = track.pose(s).basis.get_euler().y+sin(race.time*2+i)*0.75
					f.position = track.pose(s,(lane-1)*5.4).origin+Vector3.UP*(1.38+0.21*sin(race.time*3+i))
	if race_ghost:
		var v: Vector4 = race.ghost_pose()
		race_ghost.visible = (absf(v.x-me.s)>1.9 or absf(v.y-me.x)>2.5) and race.time*20<race.ghost.size()
		race_ghost.transform = track.cut.pose(v.x,v.y) if race.ghost_branch() else track.pose(v.x,v.y)
		race_ghost.position.y += v.w
		race_ghost.rotate_object_local(Vector3.UP,-v.z)
	for i in race.cars.size():
		var c = race.cars[i]
		if c.magnet_t>0:
			var id: int = c.magnet_id
			var start = track.pose(track.gates[id/3],(id%3-1)*5.4).origin+Vector3.UP*1.38
			island.fruit[id].layers = 1
			island.fruit[id].show()
			island.fruit[id].position = start.lerp(karts[i].position+Vector3.UP,1-c.magnet_t/0.32)
	while pool.size()<race.objects.size():
		var prop := MeshInstance3D.new()
		add_child(prop)
		pool.append(prop)
	for n in pool.size():
		pool[n].visible = n<race.objects.size()
		if pool[n].visible:
			var obj = race.objects[n]
			# Rear shots and dropped items move away. Keep approaching shots visible.
			pool[n].layers = 1 if race.arena or obj.speed>0 else road_layers(race,obj.s)
			pool[n].mesh = templates[obj.kind]
			pool[n].transform = track.cut.pose(obj.s,obj.x) if obj.branch else track.pose(obj.s,obj.x)
			if race.arena:
				pool[n].rotate_object_local(Vector3.UP,-atan2(obj.vx,obj.speed))
			match obj.kind:
				Race.BEE:
					pool[n].position.y += 0.46+sin(22*race.time)*0.19
				Race.CHICKEN:
					pool[n].position.y += 1.4+sin(race.time*19)*0.39
					pool[n].rotate_object_local(Vector3.BACK,0.33*sin(16*race.time))
				Race.TWISTER:
					pool[n].rotate_object_local(Vector3.UP,race.time*9)
				Race.FRUIT:
					pool[n].position.y += 2.04
					pool[n].rotate_object_local(Vector3.RIGHT,-obj.age*18)
	for i in cameras.size():
		follow(cameras[i],race.cars[i],race)

static func follow(cam: Camera3D,me,race):
	cam.fov = 56+me.speed*0.13
	var road = race.track
	if race.arena:
		cam.transform = road.pose(me.s,me.x)
		cam.rotate_object_local(Vector3.UP,-me.angle)
		cam.translate_object_local(Vector3(0,7.4,11.42))
		cam.rotate_object_local(Vector3.RIGHT,-0.378)
		return

	# Look into the next bend without swinging with a bump or rail bounce.
	var lead := minf(12.0,me.speed*0.36)
	var ahead: Vector3 = road.forward(me.s+lead)
	if me.branch:
		var cut = road.cut
		var progress: float = cut.progress(me.s)
		cam.transform = cut.pose(me.s,me.x)
		# Spread the tightest part of a shortcut turn over the first
		# and last twelve metres. Keep the camera anchored to the kart.
		var blend: float = 12.0/cut.length
		if progress<blend or progress>1.0-blend:
			var a := 0.0 if progress<blend else 1.0-blend
			var start: Basis = cut.at(a).basis
			cam.basis = start.slerp(cut.at(a+blend).basis,(progress-a)/blend)
		var left: float = (1.0-progress)*cut.length
		var direction: Vector3 = -cut.at(progress+lead/cut.length).basis.z if left>=lead else road.forward(cut.end+lead-left)
		ahead = ahead.slerp(direction,smoothstep(0.0,22.0,progress*cut.length))
	else:
		cam.transform = road.pose(me.s,me.x)
	cam.translate_object_local(Vector3(0,4.76+race.altitude(me)*0.53,9.4))
	var turn := atan2(-ahead.dot(cam.basis.x),-ahead.dot(cam.basis.z))
	cam.rotate_object_local(Vector3.UP,clampf(turn*0.29,-0.13,0.13)-me.steer*0.039)
	cam.rotate_object_local(Vector3.RIGHT,-0.24)
	cam.rotate_object_local(Vector3.BACK,me.yaw*0.034)
