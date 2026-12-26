extends MeshInstance2D

## Each ribbon is a strip of (path fraction, side) pairs. Paths are projected
## in the vertex shader, so the CPU only sends music and camera parameters.
const FANS := [7, 5, 4, 3]
const ORBITS := [6, 5, 4, 3]
const RIBBONS := [7, 5, 4, 3]
const STEPS := [240, 200, 160, 120]
const FIREFLIES := [440, 305, 200, 104]
const SKY := preload("res://shaders/concert.gdshader")
var _light := ShaderMaterial.new()
var _meshes: Array[ArrayMesh] = []


func _ready() -> void:
	_light.shader = SKY
	material = _light
	_meshes.resize(FANS.size())
	for tier in FANS.size():
		_meshes[tier] = _mesh(tier)
	set_detail(0)


func set_detail(tier: int) -> void:
	mesh = _meshes[tier]
	_light.set_shader_parameter("quality", 1.0 - float(tier) / 3.0)


func resize_stage(size: Vector2) -> void:
	position = size * .5
	_light.set_shader_parameter("extent", size)


func conduct(song_beat: float, tint: Color, spectrum: Vector3, overdrive: float, impact: float,
		rush: float, finale_age: float, menu: bool, style: Vector4, incoming: Vector4, mix_amount: float) -> void:
	_light.set_shader_parameter("beat", song_beat)
	_light.set_shader_parameter("color", Vector3(tint.r, tint.g, tint.b))
	_light.set_shader_parameter("levels", spectrum)
	_light.set_shader_parameter("impact", impact)
	_light.set_shader_parameter("power", overdrive)
	_light.set_shader_parameter("rush", rush)
	_light.set_shader_parameter("finale_age", finale_age)
	_light.set_shader_parameter("menu", menu)
	_light.set_shader_parameter("style", style)
	_light.set_shader_parameter("incoming", incoming)
	_light.set_shader_parameter("fade", mix_amount)


static func _mesh(tier: int) -> ArrayMesh:
	var vertices := PackedVector2Array()
	var uv := PackedVector2Array()
	var indices := PackedInt32Array()
	var counts := [FANS[tier] * 2, ORBITS[tier], RIBBONS[tier], 3 if tier < 2 else 2, FIREFLIES[tier]]
	var sections := [6, STEPS[tier], STEPS[tier] / 2, 96, 1]
	for kind in counts.size():
		var n: int = counts[kind]
		var steps: int = sections[kind]
		for i in n:
			var strand := float(i) / (n - 1)
			if kind == 0:
				var side := -1.0 if i < n / 2 else 1.0
				strand = side * (.01 + .99 * float(i % (n / 2)) / (n / 2 - 1))
			for j in steps + 1:
				var index := vertices.size()
				var t := float(j) / steps
				vertices.append(Vector2(t,-1))
				vertices.append(Vector2(t,1))
				uv.append(Vector2(kind, strand))
				uv.append(Vector2(kind, strand))
				if j > 0:
					indices.append_array(PackedInt32Array([index - 2, index - 1, index, index, index - 1, index + 1]))
	var arrays := []
	arrays.resize(Mesh.ARRAY_MAX)
	arrays[Mesh.ARRAY_VERTEX] = vertices
	arrays[Mesh.ARRAY_TEX_UV] = uv
	arrays[Mesh.ARRAY_INDEX] = indices
	var surface := ArrayMesh.new()
	surface.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, arrays)
	surface.custom_aabb = AABB(Vector3(-2500,-1400,-1),Vector3(5000,2800,2))
	return surface

