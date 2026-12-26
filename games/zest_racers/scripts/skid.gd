extends MultiMeshInstance3D
## A single batch of short-lived puffs left in world space by the two rear tires.
const COUNT := 16
const LIFE := 0.26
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

func update_tires(kart, c, time: float, arena: bool):
	var dusty: bool = not arena and absf(c.x)>8.97 and not c.branch
	var landing: bool = c.touchdown>0.16
	var skid: bool = c.drift>0.12 or c.spin or c.rail_lock or (arena and absf(c.steer)>0.82)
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
		var size := 0.49*sin(PI*pow(age/LIFE,0.69))
		multimesh.set_instance_transform(n,Transform3D(Basis.IDENTITY.scaled(Vector3.ONE*maxf(0.0001,size)),point))
