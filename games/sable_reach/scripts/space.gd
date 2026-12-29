extends Node3D

const Models = preload("res://scripts/models.gd")
const Sim = preload("res://scripts/flight.gd")
var sky_id := -1
var home := Node3D.new()
var horizon := preload("res://scripts/horizon.gd").new()
var camera := Camera3D.new()
var ship: MeshInstance3D
var foes := []
var enemy_mesh: Mesh
var liveries := []
var sim: Sim
var meshes := Models.new()
var detail := 2
var fleet := preload("res://scripts/fleet.gd").new()
var traffic := preload("res://scripts/traffic.gd").new()
var quay: MeshInstance3D

func mesh(shape: Mesh, at: Vector3) -> MeshInstance3D:
	var instance := MeshInstance3D.new()
	instance.mesh = shape
	instance.position = at
	home.add_child(instance)
	return instance

func setup(f: Sim):
	sim = f
	camera.fov = 65
	camera.near = .45
	camera.far = 159000.
	add_child(camera)
	add_child(home)
	add_child(horizon)
	ship = mesh(meshes.fighter(),Vector3.ZERO)
	ship.reparent(self)
	landmarks()
	add_child(traffic)
	traffic.setup(f,meshes)
	var pirate := meshes.raider()
	enemy_mesh=pirate
	for e in f.enemies:
		foes.append(mesh(pirate,e.p))
		foes[-1].reparent(self)
	var field := {}
	for a in (Sim.new().rocks if f.outer() else f.rocks):
		var key := Vector3i(floori(a.p.x/500),floori(a.p.z/500),a.v)
		if not field.has(key): field[key] = []
		field[key].append(a)
	var stones := []
	for i in 8: stones.append(meshes.rock(721+i*3))
	add_child(fleet)
	fleet.setup(f,hulls,stones)
	horizon.setup(self,stones)
	var rng := RandomNumberGenerator.new()
	rng.seed = 602
	for key in field:
		var batch := MultiMesh.new()
		batch.transform_format = MultiMesh.TRANSFORM_3D
		batch.mesh = stones[key.z]
		batch.instance_count = field[key].size()
		for i in batch.instance_count:
			var a: Dictionary = field[key][i]
			var orientation := Basis.from_euler(Vector3(rng.randf()*6,rng.randf()*6,rng.randf()*6))
			batch.set_instance_transform(i,Transform3D(orientation.scaled(Vector3.ONE*a.r),a.p))
		var node := MultiMeshInstance3D.new()
		node.multimesh = batch
		node.visibility_range_end = 5200.
		home.add_child(node)
	var globe := SphereMesh.new()
	globe.radial_segments = 128
	globe.rings = 64
	globe.radius = Sim.RADIUS
	globe.height = Sim.RADIUS*2.
	var planet := ShaderMaterial.new()
	planet.shader = preload("res://shaders/planet.gdshader")
	planet.set_shader_parameter("surface_map",preload("res://art/tethra.png"))
	globe.material = planet
	mesh(globe,Sim.PLANET)
	var giant := SphereMesh.new()
	giant.radial_segments = 128
	giant.rings = 64
	giant.radius = Sim.GAS_RADIUS
	giant.height = Sim.GAS_RADIUS*2.
	var clouds_gas := ShaderMaterial.new()
	clouds_gas.shader = preload("res://shaders/aurelia.gdshader")
	clouds_gas.set_shader_parameter("bands",preload("res://art/stone.png"))
	giant.material = clouds_gas
	mesh(giant,Sim.GIANT)
	var ring := PlaneMesh.new()
	ring.size = Vector2.ONE*33500.
	var ice := ShaderMaterial.new()
	ice.shader = preload("res://shaders/rings.gdshader")
	ring.material = ice
	mesh(ring,Sim.GIANT).rotation = Vector3(.09,0,-.14)
	var moon := SphereMesh.new()
	moon.radius = 1250
	moon.height = 2500
	var ice_mat := planet.duplicate() as ShaderMaterial
	ice_mat.set_shader_parameter("surface_map",preload("res://art/stone.png"))
	moon.material = ice_mat
	mesh(moon,Sim.MOON)
	var sky := Sky.new()
	var clouds := ShaderMaterial.new()
	clouds.shader = preload("res://shaders/sky.gdshader")
	clouds.set_shader_parameter("panorama",preload("res://art/meridian.jpg"))
	sky.sky_material = clouds
	sky.radiance_size = Sky.RADIANCE_SIZE_128
	var env := Environment.new()
	env.background_mode = Environment.BG_SKY
	env.sky = sky
	env.ambient_light_source = Environment.AMBIENT_SOURCE_DISABLED
	env.reflected_light_source = Environment.REFLECTION_SOURCE_DISABLED
	camera.environment = env
	update_view(0.)

func update_view(dt: float):
	var f := sim
	fleet.update(f)
	horizon.update(f)
	home.visible=not horizon.visible
	var sky_key:=f.galaxy.current() if horizon.visible else 0
	if sky_key!=sky_id:
		sky_id=sky_key
		var sky: ShaderMaterial=camera.environment.sky.sky_material
		var tone:=Color(f.galaxy.COLORS[f.galaxy.zone()])
		sky.set_shader_parameter("yaw",sky_id*.117)
		sky.set_shader_parameter("tint",Vector3(tone.r,tone.g,tone.b)*.36+Vector3.ONE*.71 if sky_id else Vector3.ONE)
	traffic.visible = not f.op.active() and home.visible
	if traffic.visible: traffic.update(f,dt)
	var pulse := Vector4.ZERO
	if f.muzzle_flash>0.:
		var jet := f.pos-f.basis.z*4.+f.basis.y*2.
		pulse = Vector4(jet.x,jet.y,jet.z,-f.muzzle_flash*225.)
	elif f.boost or f.spool>.3:
		var plume := f.pos+f.basis.z*6.
		pulse = Vector4(plume.x,plume.y,plume.z,-23.)
	for fx in f.effects:
		if fx.kind=="blast":
			pulse = Vector4(fx.p.x,fx.p.y,fx.p.z,fx.life*310.)
	RenderingServer.global_shader_parameter_set("pulse",pulse)
	ship.mesh = liveries[f.pilot.ship] if f.pilot.paint else hulls[f.pilot.ship]
	quay.rotation = Vector3(.24,-.56,-f.time*.063)
	port.rotation = Vector3(.24,-.56,f.time*.055)
	for i in veins.size():
		veins[i].visible = f.seams[i]>0
		veins[i].rotation.y = Sim.SEAMS[i].x+f.time*.053
	ship.transparency = .69 if f.drive.cloaked(f) else 0.
	ship.visible = not f.cockpit
	ship.transform = Transform3D(f.basis * Basis(Vector3.FORWARD,-f.bank) * Basis(Vector3.RIGHT,-f.steering.y*.12),f.pos)
	camera.transform = Transform3D(f.basis,f.pos+f.basis*Vector3(0,5.05,20.))
	if f.cockpit: camera.position = f.pos+f.basis.y*1.13-f.basis.z*1.86
	var rumble: float=f.drive.kick+f.flash*.43
	camera.position += f.basis*Vector3(sin(f.time*69.),cos(f.time*77.),0.)*rumble*.63
	camera.fov = lerpf(camera.fov,82. if f.vel.length()>265 else (75. if f.boost or f.drive.burning(f) or f.drive.drift>0 else 65.),1.-exp(-dt*5.))
	for i in foes.size():
		var e: Dictionary = f.enemies[i]
		foes[i].visible = e.hp>0 and e.v.length_squared()>.001
		if not foes[i].visible: continue
		var role: String=e.get("role","")
		var scale_factor: float=2.1*Sim.GRADES[i]
		foes[i].mesh=enemy_mesh
		if role=="warden":
			foes[i].mesh=liveries[5]
			scale_factor=3.3
		elif role=="ace":
			foes[i].mesh=liveries[[2,5,4,3][f.op.m.ace]]
			scale_factor=3.
		elif role in ["runner","relay","shadow"]: foes[i].mesh=hulls[1]
		elif role=="drone": scale_factor=1.25
		var up:=Vector3.UP if absf(e.v.normalized().y)<.995 else Vector3.BACK
		foes[i].transform = Transform3D(Basis.looking_at(e.v,up).rotated(e.v.normalized(),.52*sin(f.time*2+i)).scaled(Vector3.ONE*scale_factor),e.p)

var port: MeshInstance3D
var hulls := []
var veins := []
var preview_time := 0.

func landmarks():
	hulls = [ship.mesh,meshes.freighter(),meshes.osprey()]
	var builder:=preload("res://scripts/fleet_models.gd").new()
	for kind in [3,4,5]: hulls.append(builder.special(kind))
	for hull in hulls:
		var copy: ArrayMesh=hull.duplicate()
		var paint: ShaderMaterial=hull.surface_get_material(0).duplicate()
		paint.set_shader_parameter("livery",true)
		copy.surface_set_material(0,paint)
		liveries.append(copy)
	port = mesh(meshes.station(),Sim.PORT)
	quay = mesh(port.mesh,Sim.QUAY)
	quay.scale = Vector3.ONE*1.16
	var arrays := MeshInstance3D.new()
	arrays.mesh = meshes.sails()
	quay.add_child(arrays)
	var hub := mesh(meshes.gate(),Sim.QUAY+Vector3(0,98,0))
	hub.rotation.x = PI*.5
	mesh(meshes.satellite(),Sim.SITES[2])
	var wreck := mesh(hulls[1],Sim.SITES[3])
	wreck.scale = Vector3.ONE*5.
	wreck.rotation = Vector3(1.,-.58,2.1)
	var ore := meshes.rock(907)
	ore.surface_get_material(0).set_shader_parameter("ore",true)
	for p in Sim.SEAMS:
		var node := mesh(ore,p)
		node.scale = Vector3.ONE*22.
		node.rotation = Vector3(1.,p.x,2.)
		veins.append(node)

func preview(dt: float, title: bool, hull_id: int):
	preview_time += dt
	if sim.outer():
		horizon.update(sim)
	home.visible = not sim.outer()
	horizon.visible = sim.outer()
	fleet.visible = false
	traffic.visible = false
	RenderingServer.global_shader_parameter_set("pulse",Vector4.ZERO)
	# A separate camera pose keeps the showroom independent of the save point.
	camera.fov = 54.
	camera.transform = Transform3D(Basis.IDENTITY,Vector3(0,205,-387))
	if sim.outer():
		var spot:=Vector3(0.,319.,0.)
		var planet: Vector3=sim.galaxy.bodies[1][0]
		camera.transform=Transform3D(Basis.looking_at(planet-spot).rotated(Vector3.UP,.41),spot)
	ship.mesh = liveries[hull_id] if sim.pilot.paint else hulls[hull_id]
	ship.transparency = 0.
	ship.visible = true
	var facing := .96+sin(preview_time*.42)*.18 if title else preview_time*.37
	var offset := Vector3(6.32,1.24,-19.65) if title else Vector3(6.97,1.13,-21.45)
	var pose := Basis.looking_at(offset)*Basis(Vector3.BACK,.14)*Basis(Vector3.RIGHT,.71)*Basis(Vector3.UP,facing)
	ship.transform = camera.transform*Transform3D(pose,offset)
	for e in foes: e.visible = false

# These are real locations. Move only the lens so waiting for the next
# transmission cannot advance a fight, move a ship or affect a checkpoint.
func transmission(phase: int, t: float):
	var guide := sim.lesson
	update_view(0.)
	camera.fov = 46.
	ship.visible = false
	for foe in foes: foe.visible = false
	var point: Vector3
	var offset: Vector3
	var track := 1.-exp(-.22*t)
	match phase:
		guide.WRECK:
			point = Sim.SITES[3]
			offset = Vector3(87.,27.,105.).rotated(Vector3.UP,-.55*track)
		guide.VESPER:
			point = Sim.PORT
			offset = Vector3(-118.,96.,365.).rotated(Vector3.UP,.48*track)
			port.rotation.z = t*.065
		guide.REPLY:
			ship.visible = true
			var forward: Vector3 = (sim.SITES[2]-sim.pos).normalized()
			var axis := Basis.looking_at(forward,Vector3.UP)
			camera.position = sim.pos+axis*Vector3(9.-track*4.,3.1,22.)
			camera.look_at(sim.pos+axis*Vector3(1.7,-.65,-9.),Vector3.UP)
			return
		_:
			point = Sim.SITES[2]
			offset = Vector3(52.,22.,76.).rotated(Vector3.UP,-.62*track)
	offset *= 1.-.12*track
	camera.position = point+offset
	camera.look_at(point-Vector3.UP*offset.length()*.09,Vector3.UP)
