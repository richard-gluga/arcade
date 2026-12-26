class_name PixelFont
extends RefCounted

## Custom 32-Bit Arcade Bitmap Pixel Font Atlas (Zero Vector Mixels, Zero System Font Hitching)
## Synthesizes a nearest-neighbor `ImageTexture` atlas of bold 5x7 pixel glyphs with a 1px dark
## outline inside 8x10 cells. Draws strictly at integer pixel coordinates and integer scales.

const CELL_W: int = 9
const CELL_H: int = 11
const COLS: int = 16

static var _atlas_tex: ImageTexture
static var _glyph_index: Dictionary = {}

const GLYPH_ROWS: Dictionary = {
	" ": [0, 0, 0, 0, 0, 0, 0],
	"0": [14, 17, 19, 21, 25, 17, 14],
	"1": [4, 12, 4, 4, 4, 4, 14],
	"2": [14, 17, 1, 6, 8, 16, 31],
	"3": [30, 1, 1, 14, 1, 1, 30],
	"4": [2, 6, 10, 18, 31, 2, 2],
	"5": [31, 16, 30, 1, 1, 17, 14],
	"6": [14, 16, 30, 17, 17, 17, 14],
	"7": [31, 1, 2, 4, 8, 8, 8],
	"8": [14, 17, 17, 14, 17, 17, 14],
	"9": [14, 17, 17, 15, 1, 1, 14],
	"A": [14, 17, 17, 31, 17, 17, 17],
	"B": [30, 17, 17, 30, 17, 17, 30],
	"C": [14, 17, 16, 16, 16, 17, 14],
	"D": [30, 17, 17, 17, 17, 17, 30],
	"E": [31, 16, 16, 30, 16, 16, 31],
	"F": [31, 16, 16, 30, 16, 16, 16],
	"G": [14, 17, 16, 23, 17, 17, 15],
	"H": [17, 17, 17, 31, 17, 17, 17],
	"I": [14, 4, 4, 4, 4, 4, 14],
	"J": [7, 2, 2, 2, 18, 18, 12],
	"K": [17, 18, 20, 24, 20, 18, 17],
	"L": [16, 16, 16, 16, 16, 16, 31],
	"M": [17, 27, 21, 21, 17, 17, 17],
	"N": [17, 25, 21, 19, 17, 17, 17],
	"O": [14, 17, 17, 17, 17, 17, 14],
	"P": [30, 17, 17, 30, 16, 16, 16],
	"Q": [14, 17, 17, 17, 21, 18, 13],
	"R": [30, 17, 17, 30, 20, 18, 17],
	"S": [15, 16, 16, 14, 1, 1, 30],
	"T": [31, 4, 4, 4, 4, 4, 4],
	"U": [17, 17, 17, 17, 17, 17, 14],
	"V": [17, 17, 17, 17, 17, 10, 4],
	"W": [17, 17, 17, 21, 21, 27, 17],
	"X": [17, 17, 10, 4, 10, 17, 17],
	"Y": [17, 17, 10, 4, 4, 4, 4],
	"Z": [31, 1, 2, 4, 8, 16, 31],
	":": [0, 4, 4, 0, 4, 4, 0],
	".": [0, 0, 0, 0, 0, 6, 6],
	",": [0, 0, 0, 0, 2, 2, 4],
	"-": [0, 0, 0, 31, 0, 0, 0],
	"+": [0, 4, 4, 31, 4, 4, 0],
	"/": [1, 2, 2, 4, 8, 8, 16],
	"!": [4, 4, 4, 4, 4, 0, 4],
	"?": [14, 17, 1, 6, 4, 0, 4],
	"#": [10, 31, 10, 10, 31, 10, 0],
	"%": [25, 26, 2, 4, 8, 19, 19],
	"(": [2, 4, 8, 8, 8, 4, 2],
	")": [8, 4, 2, 2, 2, 4, 8],
	"[": [14, 8, 8, 8, 8, 8, 14],
	"]": [14, 2, 2, 2, 2, 2, 14],
	"<": [2, 4, 8, 16, 8, 4, 2],
	">": [8, 4, 2, 1, 2, 4, 8],
	"*": [4, 21, 14, 31, 14, 21, 4],
	"=": [0, 0, 31, 0, 31, 0, 0],
	"_": [0, 0, 0, 0, 0, 0, 31],
}


static func ensure_built() -> void:
	if _atlas_tex != null:
		return

	var keys := GLYPH_ROWS.keys()
	var rows_count := ceili(float(keys.size()) / float(COLS))
	var img_w := COLS * CELL_W
	var img_h := maxi(1, rows_count) * CELL_H
	var img := Image.create(img_w, img_h, false, Image.FORMAT_RGBA8)
	img.fill(Color(0.0, 0.0, 0.0, 0.0))

	var outline_col := Color(0.025, 0.035, 0.085, 0.98)
	var drop_col := Color(0.015, 0.020, 0.055, 0.92)

	for idx in range(keys.size()):
		var ch: String = str(keys[idx])
		_glyph_index[ch] = idx
		var cx := (idx % COLS) * CELL_W
		var cy := (idx / COLS) * CELL_H
		var mask_rows: Array = GLYPH_ROWS[ch]

		# Pass 0: Crisp 2px bottom-right arcade cabinet drop shadow
		for ry in range(7):
			var bits := int(mask_rows[ry])
			for rx in range(5):
				if ((bits >> (4 - rx)) & 1) != 0:
					img.set_pixel(cx + 1 + rx + 2, cy + 1 + ry + 2, drop_col)
					img.set_pixel(cx + 1 + rx + 1, cy + 1 + ry + 2, drop_col)
					img.set_pixel(cx + 1 + rx + 2, cy + 1 + ry + 1, drop_col)

		# Pass 1: 8-neighbor 1px dark arcade outline
		for ry in range(7):
			var bits := int(mask_rows[ry])
			for rx in range(5):
				if ((bits >> (4 - rx)) & 1) != 0:
					var px := cx + 1 + rx
					var py := cy + 1 + ry
					for oy in range(-1, 2):
						for ox in range(-1, 2):
							img.set_pixel(px + ox, py + oy, outline_col)

		# Pass 2: Chiseled 3-band arcade sprite gradient core (modulated by draw color at runtime)
		for ry in range(7):
			var bits := int(mask_rows[ry])
			var core_c := Color(1.0, 1.0, 1.0, 1.0)
			if ry >= 2 and ry <= 4:
				core_c = Color(0.95, 0.97, 1.0, 1.0)
			elif ry >= 5:
				core_c = Color(0.84, 0.88, 0.96, 1.0)
			for rx in range(5):
				if ((bits >> (4 - rx)) & 1) != 0:
					img.set_pixel(cx + 1 + rx, cy + 1 + ry, core_c)

	_atlas_tex = ImageTexture.create_from_image(img)


static func measure_width(text: String, scale: int = 2) -> float:
	if text.is_empty():
		return 0.0
	return float(text.length() * (6 * scale) + 2 * scale)


static func draw_text(
	canvas: CanvasItem,
	pos: Vector2,
	text: String,
	scale: int,
	color: Color,
	align: int = HORIZONTAL_ALIGNMENT_LEFT
) -> float:
	ensure_built()
	var upper := text.to_upper()
	var total_w := measure_width(upper, scale)
	var x0 := floorf(pos.x)
	if align == HORIZONTAL_ALIGNMENT_CENTER:
		x0 = floorf(pos.x - total_w * 0.5)
	elif align == HORIZONTAL_ALIGNMENT_RIGHT:
		x0 = floorf(pos.x - total_w)
	var y0 := floorf(pos.y)

	var step_x := float(6 * scale)
	var dst_sz := Vector2(float(CELL_W * scale), float(CELL_H * scale))
	var len_s := upper.length()
	for i in range(len_s):
		var ch := upper.substr(i, 1)
		var g_idx: int = int(_glyph_index.get(ch, _glyph_index.get("?", 0)))
		if ch == " ":
			continue
		var src_rect := Rect2(
			float((g_idx % COLS) * CELL_W),
			float((g_idx / COLS) * CELL_H),
			float(CELL_W),
			float(CELL_H)
		)
		var dst_rect := Rect2(Vector2(x0 + float(i) * step_x, y0), dst_sz)
		canvas.draw_texture_rect_region(_atlas_tex, dst_rect, src_rect, color, false)
	return total_w
