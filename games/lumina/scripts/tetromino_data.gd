class_name TetrominoData
extends RefCounted

## Official Guideline SRS Tetromino shapes, wall-kick tables (in +Y down grid coordinates),
## piece colors, and musical scale degree mappings.

enum PieceType {
	NONE = -1,
	I = 0,
	O = 1,
	T = 2,
	S = 3,
	Z = 4,
	J = 5,
	L = 6,
}

# Explicit 4-rotation SRS coordinates within piece bounding boxes (+X right, +Y down)
const SHAPES: Dictionary = {
	PieceType.I: [
		[Vector2i(0, 1), Vector2i(1, 1), Vector2i(2, 1), Vector2i(3, 1)], # 0: Spawn
		[Vector2i(2, 0), Vector2i(2, 1), Vector2i(2, 2), Vector2i(2, 3)], # 1: R
		[Vector2i(0, 2), Vector2i(1, 2), Vector2i(2, 2), Vector2i(3, 2)], # 2: 180
		[Vector2i(1, 0), Vector2i(1, 1), Vector2i(1, 2), Vector2i(1, 3)], # 3: L
	],
	PieceType.O: [
		[Vector2i(1, 0), Vector2i(2, 0), Vector2i(1, 1), Vector2i(2, 1)],
		[Vector2i(1, 0), Vector2i(2, 0), Vector2i(1, 1), Vector2i(2, 1)],
		[Vector2i(1, 0), Vector2i(2, 0), Vector2i(1, 1), Vector2i(2, 1)],
		[Vector2i(1, 0), Vector2i(2, 0), Vector2i(1, 1), Vector2i(2, 1)],
	],
	PieceType.T: [
		[Vector2i(1, 0), Vector2i(0, 1), Vector2i(1, 1), Vector2i(2, 1)],
		[Vector2i(1, 0), Vector2i(1, 1), Vector2i(2, 1), Vector2i(1, 2)],
		[Vector2i(0, 1), Vector2i(1, 1), Vector2i(2, 1), Vector2i(1, 2)],
		[Vector2i(1, 0), Vector2i(0, 1), Vector2i(1, 1), Vector2i(1, 2)],
	],
	PieceType.S: [
		[Vector2i(1, 0), Vector2i(2, 0), Vector2i(0, 1), Vector2i(1, 1)],
		[Vector2i(1, 0), Vector2i(1, 1), Vector2i(2, 1), Vector2i(2, 2)],
		[Vector2i(1, 1), Vector2i(2, 1), Vector2i(0, 2), Vector2i(1, 2)],
		[Vector2i(0, 0), Vector2i(0, 1), Vector2i(1, 1), Vector2i(1, 2)],
	],
	PieceType.Z: [
		[Vector2i(0, 0), Vector2i(1, 0), Vector2i(1, 1), Vector2i(2, 1)],
		[Vector2i(2, 0), Vector2i(1, 1), Vector2i(2, 1), Vector2i(1, 2)],
		[Vector2i(0, 1), Vector2i(1, 1), Vector2i(1, 2), Vector2i(2, 2)],
		[Vector2i(1, 0), Vector2i(0, 1), Vector2i(1, 1), Vector2i(0, 2)],
	],
	PieceType.J: [
		[Vector2i(0, 0), Vector2i(0, 1), Vector2i(1, 1), Vector2i(2, 1)],
		[Vector2i(1, 0), Vector2i(2, 0), Vector2i(1, 1), Vector2i(1, 2)],
		[Vector2i(0, 1), Vector2i(1, 1), Vector2i(2, 1), Vector2i(2, 2)],
		[Vector2i(1, 0), Vector2i(1, 1), Vector2i(0, 2), Vector2i(1, 2)],
	],
	PieceType.L: [
		[Vector2i(2, 0), Vector2i(0, 1), Vector2i(1, 1), Vector2i(2, 1)],
		[Vector2i(1, 0), Vector2i(1, 1), Vector2i(1, 2), Vector2i(2, 2)],
		[Vector2i(0, 1), Vector2i(1, 1), Vector2i(2, 1), Vector2i(0, 2)],
		[Vector2i(0, 0), Vector2i(1, 0), Vector2i(1, 1), Vector2i(1, 2)],
	],
}

# Base glass, landing guide and particle colors
const BASE_COLORS: Dictionary = {
	PieceType.I: Color(0.18, 0.94, 1.00, 1.0), # Electric Cyan
	PieceType.O: Color(1.00, 0.86, 0.20, 1.0), # Solar Gold
	PieceType.T: Color(0.76, 0.28, 1.00, 1.0), # Amethyst Violet
	PieceType.S: Color(0.20, 0.96, 0.54, 1.0), # Emerald Biolume
	PieceType.Z: Color(1.00, 0.24, 0.48, 1.0), # Crimson Magenta
	PieceType.J: Color(0.26, 0.48, 1.00, 1.0), # Cobalt Sapphire
	PieceType.L: Color(1.00, 0.52, 0.16, 1.0), # Tangerine Amber
}

# Official SRS Wall-Kick offsets for J, L, S, T, Z converted to +Y DOWN coordinates (dy = -wiki_y)
const JLSTZ_KICKS: Dictionary = {
	"0>1": [Vector2i(0, 0), Vector2i(-1, 0), Vector2i(-1, -1), Vector2i(0, 2), Vector2i(-1, 2)],
	"1>0": [Vector2i(0, 0), Vector2i(1, 0), Vector2i(1, 1), Vector2i(0, -2), Vector2i(1, -2)],
	"1>2": [Vector2i(0, 0), Vector2i(1, 0), Vector2i(1, 1), Vector2i(0, -2), Vector2i(1, -2)],
	"2>1": [Vector2i(0, 0), Vector2i(-1, 0), Vector2i(-1, -1), Vector2i(0, 2), Vector2i(-1, 2)],
	"2>3": [Vector2i(0, 0), Vector2i(1, 0), Vector2i(1, -1), Vector2i(0, 2), Vector2i(1, 2)],
	"3>2": [Vector2i(0, 0), Vector2i(-1, 0), Vector2i(-1, 1), Vector2i(0, -2), Vector2i(-1, -2)],
	"3>0": [Vector2i(0, 0), Vector2i(-1, 0), Vector2i(-1, 1), Vector2i(0, -2), Vector2i(-1, -2)],
	"0>3": [Vector2i(0, 0), Vector2i(1, 0), Vector2i(1, -1), Vector2i(0, 2), Vector2i(1, 2)],
}

# Official SRS Wall-Kick offsets for I piece converted to +Y DOWN coordinates (dy = -wiki_y)
const I_KICKS: Dictionary = {
	"0>1": [Vector2i(0, 0), Vector2i(-2, 0), Vector2i(1, 0), Vector2i(-2, 1), Vector2i(1, -2)],
	"1>0": [Vector2i(0, 0), Vector2i(2, 0), Vector2i(-1, 0), Vector2i(2, -1), Vector2i(-1, 2)],
	"1>2": [Vector2i(0, 0), Vector2i(-1, 0), Vector2i(2, 0), Vector2i(-1, -2), Vector2i(2, 1)],
	"2>1": [Vector2i(0, 0), Vector2i(1, 0), Vector2i(-2, 0), Vector2i(1, 2), Vector2i(-2, -1)],
	"2>3": [Vector2i(0, 0), Vector2i(2, 0), Vector2i(-1, 0), Vector2i(2, -1), Vector2i(-1, 2)],
	"3>2": [Vector2i(0, 0), Vector2i(-2, 0), Vector2i(1, 0), Vector2i(-2, 1), Vector2i(1, -2)],
	"3>0": [Vector2i(0, 0), Vector2i(1, 0), Vector2i(-2, 0), Vector2i(1, 2), Vector2i(-2, -1)],
	"0>3": [Vector2i(0, 0), Vector2i(-1, 0), Vector2i(2, 0), Vector2i(-1, -2), Vector2i(2, 1)],
}

# 180-degree rotation kicks
const KICKS_180: Dictionary = {
	"0>2": [Vector2i(0, 0), Vector2i(0, -1), Vector2i(1, -1), Vector2i(-1, -1), Vector2i(1, 0), Vector2i(-1, 0)],
	"2>0": [Vector2i(0, 0), Vector2i(0, 1), Vector2i(-1, 1), Vector2i(1, 1), Vector2i(-1, 0), Vector2i(1, 0)],
	"1>3": [Vector2i(0, 0), Vector2i(1, 0), Vector2i(1, -2), Vector2i(1, -1), Vector2i(0, -2), Vector2i(0, -1)],
	"3>1": [Vector2i(0, 0), Vector2i(-1, 0), Vector2i(-1, -2), Vector2i(-1, -1), Vector2i(0, -2), Vector2i(0, -1)],
}

# Front-facing T corners for each rotation state (used for 3-corner T-Spin vs Mini T-Spin detection)
const T_FRONT_CORNERS: Array = [
	[Vector2i(0, 0), Vector2i(2, 0)], # 0: North-facing T
	[Vector2i(2, 0), Vector2i(2, 2)], # 1: East-facing T
	[Vector2i(0, 2), Vector2i(2, 2)], # 2: South-facing T
	[Vector2i(0, 0), Vector2i(0, 2)], # 3: West-facing T
]


static func get_cells(piece_type: int, rotation_idx: int) -> Array:
	var rots: Array = SHAPES.get(piece_type, [])
	if rots.is_empty():
		return []
	return rots[posmod(rotation_idx, 4)]


static func get_color(piece_type: int, flow_boost: float = 0.0) -> Color:
	var base: Color = BASE_COLORS.get(piece_type, Color.WHITE)
	if flow_boost <= 0.0:
		return base
	# Subtle luminance lift as player enters deep flow
	return Color(
		base.r * (1.0 + 0.35 * flow_boost),
		base.g * (1.0 + 0.35 * flow_boost),
		base.b * (1.0 + 0.35 * flow_boost),
		1.0
	)


static func get_kicks(piece_type: int, from_rot: int, to_rot: int) -> Array:
	var key := "%d>%d" % [posmod(from_rot, 4), posmod(to_rot, 4)]
	if posmod(to_rot - from_rot, 4) == 2:
		return KICKS_180.get(key, [Vector2i.ZERO])
	if piece_type == PieceType.O:
		return [Vector2i.ZERO]
	if piece_type == PieceType.I:
		return I_KICKS.get(key, [Vector2i.ZERO])
	return JLSTZ_KICKS.get(key, [Vector2i.ZERO])
