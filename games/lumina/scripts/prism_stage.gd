extends Node2D

## All playing pieces and previews share one bevelled mesh and material.
## The local height coordinate travels in UV.x through the canvas renderer.
const MAX_FRAGMENTS := 40
const CAPACITY := 10 * 20 + 4 + 6 * 4 + MAX_FRAGMENTS
const GLOW := preload("res://art/sparks.svg")
const DIRECTIONS := [Vector2i.UP, Vector2i.RIGHT, Vector2i.DOWN, Vector2i.LEFT]
var _batch := MultiMeshInstance2D.new()
var _material := ShaderMaterial.new()
var _used := 0
var _origin := Vector2.ZERO
var _offset := 0.0
var _tint := Color.WHITE
var _active_color := Color.WHITE
var _active := PackedVector2Array()
var _beat := 0.0
var _split_age := 1.0
var _fragments: Array = []
var _turn := 0.0
var _drift := 0.0
var _entry := false
var _dust_count := 0
var _clock := 0.0
var _stars := PackedVector3Array()


func _ready() -> void:
	var rng := RandomNumberGenerator.new()
	rng.seed = 477
	for i in 94:
		var a := rng.randf() * TAU
		_stars.append(Vector3(cos(a), sin(a), rng.randf()))
	var mm := MultiMesh.new()
	mm.transform_format = MultiMesh.TRANSFORM_2D
	mm.use_custom_data = true
	mm.mesh = _build_mesh()
	mm.instance_count = CAPACITY
	mm.visible_instance_count = 0
	_batch.multimesh = mm
	_material.shader = preload("res://shaders/prism.gdshader")
	_batch.material = _material
	add_child(_batch)


func set_detail(tier: int) -> void:
	_dust_count = [94,68,46,28][tier]


static func _build_mesh() -> ArrayMesh:
	# From the back plane to the polished face. Each ring defines a half
	# width, corner radius, height and upward component of the surface normal.
	var rings := [
		Vector4(.422, .098, .00, -.5),
		Vector4(.456, .102, .13, .0),
		Vector4(.456, .102, .35, .0),
		Vector4(.452, .102, .75, .12),
		Vector4(.437, .096, .86, .51),
		Vector4(.380, .086, .99, .87),
		Vector4(.358, .080, 1.0, 1.0)]
	var points := PackedVector2Array()
	var normals := PackedColorArray()
	var uv := PackedVector2Array()
	var indices := PackedInt32Array()
	const STEPS := 4
	const RIM := STEPS * 4
	for i in rings.size():
		var ring: Vector4 = rings[i]
		for j in RIM:
			var corner := j / STEPS
			var a := (corner + float(j % STEPS) / (STEPS - 1)) * PI * .5
			var side := Vector2.from_angle(a)
			var quadrant := Vector2.from_angle((corner + .5) * PI * .5).sign()
			points.append(quadrant * (ring.x - ring.y) + side * ring.y)
			var n := side * sqrt(1.0 - ring.w * ring.w)
			normals.append(Color(.5 + .5 * n.x, .5 + .5 * n.y, .5 + .5 * ring.w))
			uv.append(Vector2(ring.z, float(i) / (rings.size() - 1)))
			if i > 0:
				var x := i * RIM + j
				var y := i * RIM + (j + 1) % RIM
				indices.append_array(PackedInt32Array([x - RIM, y - RIM, y, y, x, x - RIM]))
	var start := points.size() - RIM
	for j in range(1, RIM - 1):
		indices.append_array(PackedInt32Array([start, start + j, start + j + 1]))
	var arrays := []
	arrays.resize(Mesh.ARRAY_MAX)
	arrays[Mesh.ARRAY_VERTEX] = points
	arrays[Mesh.ARRAY_TEX_UV] = uv
	arrays[Mesh.ARRAY_COLOR] = normals
	arrays[Mesh.ARRAY_INDEX] = indices
	var surface := ArrayMesh.new()
	surface.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, arrays)
	return surface


func _place(center: Vector2, size: float, color: Color, effect: float, mask := 0, angle := 0.0) -> void:
	var xform := Transform2D(angle, Vector2.ONE * size, 0.0, center)
	_batch.multimesh.set_instance_transform_2d(_used, xform)
	_batch.multimesh.set_instance_custom_data(_used, Color(color, 8.0 * mask + 1.0 + effect))
	_used += 1


static func _joints(cell: Vector2i, shape: Array) -> int:
	var mask := 0
	for i in 4:
		if shape.has(cell + DIRECTIONS[i]):
			mask |= 1 << i
	return mask


func turn(clockwise: bool) -> void:
	_turn = -.115 if clockwise else .115


func move(direction: int) -> void:
	_drift = -5.0 * direction


func split(cells: Array) -> void:
	_fragments = cells.slice(0, MAX_FRAGMENTS)
	_split_age = 0.0


func reset_motion() -> void:
	_turn = 0.0
	_drift = 0.0
	_fragments.clear()
	_split_age = 1.0


func _scatter(delta: float) -> void:
	_split_age += delta
	if _split_age > .46:
		_fragments.clear()
		return
	for entry: Dictionary in _fragments:
		var cell: Vector2i = entry.grid
		if cell.y < LuminaBoard.BUFFER_ROWS:
			continue
		var x := float(cell.x) - 4.5
		var delay := absf(x) * .017
		var t := clampf((_split_age - delay) / .37, 0.0, 1.0)
		var p := _origin + Vector2(cell.x + .5, cell.y + .5 - LuminaBoard.BUFFER_ROWS) * 40
		p.x += x * 19 * t
		p.y += 122 * t * t - (131 + 39 * sin(cell.x * 1.4 + cell.y * 5)) * t
		var size := 39 * (1.0 - t) * (1.0 - t)
		if size > .8:
			_place(p, size, TetrominoData.get_color(entry.type), 1.0 - t, 0, x * t * 1.4)


func _preview(id: int, center: Vector2, size: float, dim := false) -> void:
	var cells := TetrominoData.get_cells(id, 0)
	var dims := Rect2i(cells[0], Vector2i.ONE)
	for cell: Vector2i in cells:
		dims = dims.merge(Rect2i(cell, Vector2i.ONE))
	var mid := Vector2(dims.position) + Vector2(dims.size - Vector2i.ONE) * .5
	for cell: Vector2i in cells:
		_place(center + (Vector2(cell) - mid) * size, size, TetrominoData.get_color(id), -1 if dim else 0, _joints(cell, cells))


func update_stage(board: LuminaBoard, origin: Vector2, margin: float, accent: Color, beat: float,
		clock: float, motion: bool, hold_pop: float, tilt: Vector2, delta: float) -> void:
	_used = 0
	_origin = origin
	_offset = margin
	_tint = accent
	if not motion:
		reset_motion()
	_turn = move_toward(_turn, 0.0, delta * 1.1)
	_drift = move_toward(_drift, 0.0, delta * 90)
	_beat = beat if motion else 0.0
	_clock = clock if motion else 0.0
	_material.set_shader_parameter("clock", _clock)
	_material.set_shader_parameter("pulse", _beat)
	_material.set_shader_parameter("tilt", tilt if motion else Vector2.ZERO)
	_material.set_shader_parameter("accent", Vector3(accent.r, accent.g, accent.b))
	# Far rows first, then the active piece floating above the stack.
	for r in range(LuminaBoard.TOTAL_ROWS - 1, LuminaBoard.BUFFER_ROWS - 1, -1):
		var row := r - LuminaBoard.BUFFER_ROWS - board.row_drop_offsets[r]
		if row < -.8:
			continue
		for c in LuminaBoard.COLS:
			var id: int = board.grid[r][c]
			if id < 0:
				continue
			var flash: float = board.lock_flash_grid[r][c]
			var center := origin + Vector2(c + .5, row + .5) * 40
			var mask := 0
			if c > 0 and board.grid[r][c-1] == id:
				mask |= 8
			if c < 9 and board.grid[r][c+1] == id:
				mask |= 2
			if r > LuminaBoard.BUFFER_ROWS and board.grid[r-1][c] == id and is_equal_approx(board.row_drop_offsets[r], board.row_drop_offsets[r-1]):
				mask |= 1
			if r + 1 < LuminaBoard.TOTAL_ROWS and board.grid[r+1][c] == id and is_equal_approx(board.row_drop_offsets[r], board.row_drop_offsets[r+1]):
				mask |= 4
			_place(center, 40, TetrominoData.get_color(id), flash if motion else 0.0, mask)
	if not _fragments.is_empty():
		_scatter(delta)
	_active.clear()
	_entry = false
	_active_color = TetrominoData.get_color(board.active_type)
	var lock := board.get_lock_progress()
	var pop := board.spawn_pop_anim if motion else 0.0
	var cells := board.get_active_world_cells()
	var pivot := Vector2.ZERO
	for cell in cells:
		pivot += Vector2(cell) * .25
	var size := 40 + 2.2 * sin(pop * PI)
	for cell in cells:
		if cell.y < LuminaBoard.BUFFER_ROWS - 2:
			continue
		_entry = _entry or cell.y < LuminaBoard.BUFFER_ROWS
		var center := origin + (pivot + Vector2(.5, .5 - LuminaBoard.BUFFER_ROWS)) * 40
		center += (Vector2(cell) - pivot).rotated(_turn) * size
		center.x += _drift
		_active.append(center)
		_place(center, size, _active_color, 2.0 + lock, _joints(cell, cells), _turn)
	if board.hold_type >= 0:
		_preview(board.hold_type, Vector2(margin + 301, 176), 30 + hold_pop * 3, board.hold_used_this_turn)
	for i in mini(board.next_queue.size(), 5):
		var y := 176.0 if i == 0 else 281.0 + (i - 1) * 74
		_preview(board.next_queue[i], Vector2(margin + 979, y + board.queue_slide_anim * 12), 30 if i == 0 else 22)
	_batch.multimesh.visible_instance_count = _used
	queue_redraw()


func _draw() -> void:
	for rect: Rect2 in [Rect2(206, 96, 190, 134), Rect2(884, 96, 190, 134), Rect2(913, 243, 132, 298)]:
		rect.position.x += _offset
		var tl := rect.position
		var br := rect.end
		var contour := PackedVector2Array([tl + Vector2(15,0), Vector2(br.x,tl.y), br - Vector2(0,15),
			br - Vector2(15,0), Vector2(tl.x,br.y), tl + Vector2(0,15), tl + Vector2(15,0)])
		draw_colored_polygon(contour, Color("050d23de"))
		draw_polyline(contour, Color(_tint,.57),1.5,true)
		draw_line(contour[0],contour[0] + Vector2(52,0),_tint,2)
	# Receding dust is underneath the pieces and the landing guide.
	for i in _dust_count:
		var star := _stars[i]
		var age := fposmod(_clock * .0625 + star.z,1.)
		var p := _origin + Vector2(200,342) + Vector2(star.x,star.y) * Vector2(198,330) * age * age
		var size := Vector2.ONE * (5. + 10. * age)
		draw_texture_rect_region(GLOW, Rect2(p-size*.5,size),Rect2(64,0,64,64),
				Color(_tint.lightened(.50),age * (1.0-age) * (1.15 + _beat * .54)))
	if _active.is_empty():
		return
	if _entry:
		draw_rect(Rect2(_origin - Vector2(0, 84), Vector2(400,84)), Color("050d23be"))
	for p in _active:
		draw_texture_rect_region(GLOW, Rect2(p - Vector2.ONE * 69, Vector2.ONE * 138),
				Rect2(64,0,64,64), Color(_active_color, .69 + _beat * .28))

