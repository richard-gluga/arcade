extends MultiMeshInstance3D
## World-space tire marks and a single batch of puffs per player.
const COUNT := 16
const LIFE := 0.26
const Race = preload("res://scripts/race.gd")
const TRACE_TIME := 0.23
var marks := ImmediateMesh.new()
var rubber := StandardMaterial3D.new()
var history: Array[Transform3D] = []
var times: Array[float] = []
var spawned := 0
var previous := -1.0
var birth := PackedFloat64Array()
var position_at_birth := PackedVector3Array()
var velocity := PackedVector3Array()

func _ready():
	cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	var puff := SphereMesh.new()
	puff.radial_segments = 7
	puff.rings = 4
	var mat := StandardMaterial3D.new()
	mat.vertex_color_use_as_albedo = true
	mat.roughness = 1
	puff.material = mat
	multimesh = MultiMesh.new()
	multimesh.transform_format = MultiMesh.TRANSFORM_3D
	multimesh.use_colors = true
	multimesh.mesh = puff
	multimesh.instance_count = COUNT
	multimesh.visible_instance_count = 0
	birth.resize(COUNT)
	birth.fill(-1)
	position_at_birth.resize(COUNT)
	velocity.resize(COUNT)
	var tracks := MeshInstance3D.new()
	tracks.mesh = marks
	tracks.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	rubber.vertex_color_use_as_albedo = true
	rubber.vertex_color_is_srgb = true
	rubber.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	rubber.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	rubber.cull_mode = BaseMaterial3D.CULL_DISABLED
	tracks.material_override = rubber
	add_child(tracks)

func update_tires(kart, c, time: float, arena: bool):
	var dusty: bool = not arena and absf(c.x)>8.97 and not c.branch
	var landing: bool = c.touchdown>0.16
	var skid: bool = c.drift>0.12 or c.spin or c.rail_lock or (arena and absf(c.steer)>0.82)
	tread(kart,c,time,skid and not dusty)
	if (landing or skid or dusty) and not c.invisible and not c.jump and c.speed>10 and time-previous>=0.041:
		previous = time
		for side in [-1,1]:
			var n := spawned%COUNT
			var spread := sin(time*67+side)
			birth[n] = time
			position_at_birth[n] = kart.transform*Vector3(side*1.01,0.16,1.05)
			velocity[n] = kart.basis*Vector3(side*(3.4+spread if landing else 1.45+spread),1.53+spread,3.4-c.speed*0.34)
			multimesh.set_instance_color(n,Color("f5ab59") if dusty else Color("dbf2ff"))
			spawned += 1
	if time-previous>LIFE:
		multimesh.visible_instance_count = 0
		return
	multimesh.visible_instance_count = mini(COUNT,spawned)
	for n in multimesh.visible_instance_count:
		var age := clampf(time-birth[n],0,LIFE)
		var point := position_at_birth[n]+velocity[n]*age
		var size := 0.36*sin(PI*pow(age/LIFE,0.69))
		multimesh.set_instance_transform(n,Transform3D(Basis.IDENTITY.scaled(Vector3.ONE*maxf(0.0001,size)),point))

# Draw one pair of short ribbons per player. Sample the rear axle so the
# wheels leave the marks behind as they turn, including on ramps.
func tread(kart, c, time: float, skid: bool):
	var active: bool = skid and not (c.jump or c.invisible or c.extra) and c.speed>10
	if times.is_empty() and not active:
		return
	marks.clear_surfaces()
	while times and time-times[0]>TRACE_TIME:
		times.pop_front()
		history.pop_front()
	if active and (not times or time-times[-1]>=0.015):
		var axle: Transform3D = kart.transform.translated_local(Vector3(0,0.068,0.84))
		if times and (time-times[-1]>0.075 or history[-1].origin.distance_squared_to(axle.origin)>16):
			history.clear()
			times.clear()
		history.append(axle)
		times.append(time)
	if times.size()<2:
		return
	var stage := Race.tier(c.drift)
	var color: Color = Race.SPARKS[stage-1] if stage else Color("201634")
	for side in [-1,1]:
		marks.surface_begin(Mesh.PRIMITIVE_TRIANGLE_STRIP)
		for j in history.size():
			var amount := (1.0-(time-times[j])/TRACE_TIME)*minf(1.0,j*0.54)
			var width := 0.27*amount
			for edge in [-1,1]:
				# The inner edge of a charged skid brightens along with the gauge.
				var paint: Color = color.lightened(0.47) if stage and edge!=side else color
				paint.a = amount*(0.84 if stage else 0.42)
				marks.surface_set_color(paint)
				marks.surface_add_vertex(history[j]*Vector3(side+edge*width,0,0))
		marks.surface_end()
