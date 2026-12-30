extends SubViewport
## Render the current group of race models into one transparent strip when the paint changes.
## The menu reuses the texture while browsing and the viewport stays idle in races.
const Vehicles = preload("res://scripts/vehicles.gd")
const Truck = preload("res://scripts/truck.gd")
const CELL := Vector2i(576,402)
var camera := Camera3D.new()
var lineup := Node3D.new()
var paint := -1
var models: Array[Truck] = []

func _ready():
	size = Vector2i(CELL.x*Vehicles.STARTERS.size(),CELL.y)
	own_world_3d = true
	transparent_bg = true
	render_target_update_mode = UPDATE_DISABLED
	add_child(camera)
	camera.projection = Camera3D.PROJECTION_ORTHOGONAL
	camera.size = 5.24
	camera.position = Vector3(-10,8,-7)
	camera.look_at(Vector3.ZERO)
	camera.position.y += 1.11
	var sun := DirectionalLight3D.new()
	sun.basis = Basis.looking_at(Vector3(.54,-.83,-.18))
	add_child(sun)
	add_child(lineup)

func prepare(index: int, color: Color, material: Material, fleet: Dictionary, group: int):
	var count := 2 if group else Vehicles.STARTERS.size()
	while models.size()>count:
		var retired: Truck = models.pop_back()
		retired.hide()
		retired.queue_free()
	for i in count:
		var chassis: Dictionary = Vehicles.ALL[Vehicles.first(group)+i]
		var parts: Dictionary = fleet.get(chassis.id,{})
		if i<models.size():
			if paint==index and models[i].chassis==chassis and models[i].parts==parts: continue
			models[i].hide()
			models[i].queue_free()
		var model := Truck.new()
		lineup.add_child(model)
		model.build(color,material,index,chassis,parts)
		model.position = camera.basis.x*(i-1)*camera.size*CELL.aspect()
		if i<models.size(): models[i] = model
		else: models.append(model)
		render_target_update_mode = UPDATE_ONCE
	paint = index
