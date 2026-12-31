extends Node3D

const Kit = preload("res://scripts/mesh.gd")
const Circuit = preload("res://scripts/circuit.gd")
const Truck = preload("res://scripts/truck.gd")
const Race = preload("res://scripts/race.gd")
const Vehicles = preload("res://scripts/vehicles.gd")
var LOOK := Vector3(1,1.17,1).normalized()
var camera := Camera3D.new()
var sun := DirectionalLight3D.new()
var mat := ShaderMaterial.new()
var trucks: Array = []
var pivots: Array[Node3D] = []
var crown: Node3D
var active_count := 0
var active_paint := -1
var active_vehicle := ""
var active_parts := {}
var race: Race
var works: Node3D
var stage: Node3D
const Signature=preload("res://scripts/signature.gd")
var gate_nodes := []
var replay: Array=[]
var ghost: Node3D
var variant := -1
var course_id := -1
var fx := preload("res://scripts/effects.gd").new()

func build(sim: Race):
	race = sim
	mat.shader = preload("res://scripts/paint.gdshader")
	var noise := FastNoiseLite.new()
	noise.frequency = .143
	var texture := noise.get_seamless_image(512,512)
	texture.generate_mipmaps()
	mat.set_shader_parameter("grit",ImageTexture.create_from_image(texture))
	add_child(camera)
	camera.projection = Camera3D.PROJECTION_ORTHOGONAL
	camera.near = 2
	camera.far = 155
	camera.basis = Basis.looking_at(-LOOK)
	add_child(sun)
	sun.basis = Basis.looking_at(Vector3(.54,-.83,-.18))
	sun.directional_shadow_mode = DirectionalLight3D.SHADOW_ORTHOGONAL
	sun.directional_shadow_max_distance = 140
	sun.shadow_bias = .028
	sun.shadow_normal_bias = .64
	sun.shadow_blur = 0.9
	sun.shadow_enabled = true
	for i in Race.League.GRID:
		var pivot := Node3D.new()
		add_child(pivot)
		pivots.append(pivot)
		var shadow := PlaneMesh.new()
		shadow.size = Vector2(4.6,6.65)
		var contact := ShaderMaterial.new()
		contact.shader = preload("res://scripts/contact.gdshader")
		shadow.material = contact
		var blob := MeshInstance3D.new()
		blob.mesh = shadow
		blob.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		pivot.add_child(blob)
		blob.position.y = .12
	add_child(fx)
	fx.build(race,mat)
	sync()

func animate():
	fx.animate()

func clear_fx():
	fx.reset()

func build_course():
	if stage:
		stage.hide()
		stage.queue_free()
	course_id = race.road.id
	variant=race.road.variant
	gate_nodes.clear()
	stage = Node3D.new()
	add_child(stage)
	var circuit := Circuit.new()
	stage.add_child(circuit)
	circuit.build(race.road,mat)
	for marker in race.road.gates:
		var gate:=Signature.obstacle(race.road.world,mat)
		stage.add_child(gate)
		gate_nodes.append(gate)
	var ground := Kit.new()
	var surface: int = [Kit.SAND,Kit.SAND,Kit.SAND,Kit.LAVA,Kit.SPACE][race.road.world]
	ground.box(Vector3(115,-1.34,0),Vector3(600,2.4,630),Color(race.road.theme.land),surface)
	ground.attach(stage,mat)
	works = preload("res://scripts/works.gd").new() if course_id==0 and variant==0 else preload("res://scripts/biomes.gd").new()
	stage.add_child(works)
	works.build(race.road,mat)
	active_paint = -1

func set_grid():
	active_count = race.cars.size()
	active_paint = race.driver.paint
	active_vehicle = race.vehicle.id
	active_parts = race.parts
	# Rivals keep their grid slots. Only replace a model when the pairing changes.
	for i in race.cars.size():
		var model: Dictionary = race.vehicle if i==0 else Vehicles.ALL[[0,0,1,2,3,5][i]]
		var paint := race.paint_index(i)
		var parts := race.parts if i==0 else {}
		if race.road.boss and i==1:
			model = Vehicles.ALL[[4,6,7,10,12][race.road.world]]
			parts = {"engine":2,"armor":2,"rockets":2,"tires":2,"nitro":2}
		if i<trucks.size():
			if not (race.road.boss and i==1) and trucks[i].chassis==model and trucks[i].paint_index==paint and trucks[i].parts==parts: continue
			trucks[i].hide()
			trucks[i].queue_free()
		var truck := Truck.new()
		pivots[i].add_child(truck)
		var color: Color = Color("343144") if race.road.boss and i==1 else Race.PALETTE[paint]
		truck.build(color,mat,paint,model,parts)
		if i==1 and race.road.boss:
			var kit:=Kit.new()
			Signature.body(kit,race.road.world)
			crown=Node3D.new()
			truck.body.add_child(crown)
			kit.attach(crown,mat)
			truck.scale=Vector3.ONE*1.12
		if i<trucks.size(): trucks[i] = truck
		else: trucks.append(truck)

func set_ghost(samples: Array):
	replay=samples
	if ghost: ghost.queue_free()
	ghost=null
	if replay.is_empty(): return
	ghost=Node3D.new()
	add_child(ghost)
	var model:=Truck.new()
	ghost.add_child(model)
	model.build(Color("22ffdd"),mat,0,race.vehicle,race.parts)
	fade_ghost(model)

func fade_ghost(node: Node):
	if node is MeshInstance3D:
		node.transparency=.59
		node.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	for child in node.get_children(): fade_ghost(child)

func sync(grid := false, time := 0.0):
	if course_id!=race.road.id or variant!=race.road.variant: build_course()
	if active_count!=race.cars.size() or active_paint!=race.driver.paint or active_vehicle!=race.vehicle.id or active_parts!=race.parts: set_grid()
	var road := race.road
	for i in gate_nodes.size():
		var s: float=road.gates[i]
		gate_nodes[i].transform=road.frame(s,road.gate_x(i,race.elapsed))
	if ghost:
		var u:=maxf(0,race.elapsed-Race.STEP)*10
		var k:=int(u)
		ghost.visible=not grid and k+1<replay.size() and race.solo()
		if ghost.visible:
			var a: Array=replay[k]
			var b: Array=replay[k+1]
			ghost.transform=road.frame(lerpf(a[0],b[0],u-k),lerpf(a[1],b[1],u-k),lerpf(a[2],b[2],u-k))
	for i in pivots.size():
		if i>=race.cars.size():
			pivots[i].hide()
			continue
		var c: Dictionary = race.cars[i]
		var truck: Truck = trucks[i]
		truck.get_parent().transform = road.frame(c.s,c.x)
		truck.pose(c,race.elapsed)
		if road.boss and i==1 and is_instance_valid(crown):
			var pulse := sin(5*race.elapsed)*.08
			var opening := sin(race.warning*2.2) if race.warning>0 else 0.0
			crown.position.y = pulse+.43*opening
			crown.scale.x = 1.0+.23*opening+(.17*(c.lap-1) if road.world==4 else 0.0)
			if road.world==4: crown.rotation.z=pulse*2
		var to_ramp := road.gap(c.s,road.jump)
		if road.variant!=2 and to_ramp>0 and to_ramp<6.0:
			truck.position.y += (6.0-to_ramp)*1.15/6.0
			truck.body.rotation.x += .19
		truck.get_parent().visible = (not c.finish and not c.out) or i==0
	var p: Dictionary = race.cars[0]
	var look: float = 5.0+race.view_speed*.18
	var focus := road.pos(p.s,p.x*.73).lerp(road.pos(p.s+look*1.65),.54)
	camera.position = focus+LOOK*75
	# Keep the road moving past the player instead of zooming away at speed.
	camera.size = 34+minf(race.view_speed,36)*.105
	if grid:
		camera.size = 16.1
		camera.position = road.pos(p.s+.22,p.x-.1,1.28)+LOOK*75+camera.basis.y*1.31
		camera.position -= camera.basis.x*(2.0+.35*sin(time*.61))
	works.spin(race.elapsed)
	fx.sync(camera)
