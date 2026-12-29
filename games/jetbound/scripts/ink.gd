extends Node2D

const INK = Color("161736")
const WHITE = Color("fffbe7")
const GOLD = Color("ffcc2d")
const F = preload("res://art/NotoSansDisplay-BlackItalic.ttf")
const SMALL = preload("res://art/NotoSansDisplay-Bold.ttf")
const STAR = preload("res://art/sun.svg")
var aa := true


func sprite(tex: Texture2D, at: Vector2, size: Vector2, tint := Color.WHITE):
	draw_texture_rect(tex, Rect2(at - size / 2, size), false, tint)


func line(points: PackedVector2Array, color: Color, width: float):
	if points.size() == 2:
		draw_line(points[0], points[1], color, width, aa)
		return
	draw_polyline(points, color, width, aa)


func polygon(points: PackedVector2Array, color: Color):
	if points.size() == 3:
		draw_primitive(points, [color], [])
		return
	draw_colored_polygon(points, color)


func dot(p: Vector2, r: float, c: Color):
	draw_circle(p, r, c, true, -1, aa)


func label(s: String, x: float, y: float, size: int, c := WHITE, font: Font = F, center := false):
	if center:
		x -= font.get_string_size(s, 0, -1, size).x * 0.5
	draw_string(font, Vector2(roundf(x), roundf(y)), s, HORIZONTAL_ALIGNMENT_LEFT, -1, size, c)


# Shared radial falloff for small, local pools of light. The pointed core
# carries the silhouette even against white clouds and sea foam.
const HALO = preload("res://art/halo.tres")


func halo(p: Vector2, radius: float, tint: Color):
	sprite(HALO, p, Vector2.ONE * (radius * 2), tint)


func glint(p: Vector2, radius: float, tint: Color, turn := 0.0, aspect := 0.74):
	if radius < 1.2:
		return
	var a := Vector2.from_angle(turn) * radius
	var b := a.orthogonal()
	var u := a * aspect
	var h := a * 0.15
	var v := b * 0.16
	# The four convex tips share the same batch, including across a burst.
	var colors := PackedColorArray([tint])
	draw_primitive([p, p + h - v, p + u, p + h + v], colors, [])
	draw_primitive([p, p + h + v, p + b, p - h + v], colors, [])
	draw_primitive([p, p - h + v, p - u, p - h - v], colors, [])
	draw_primitive([p, p - h - v, p - b, p + h - v], colors, [])


const SKILLS = preload("res://art/skills.svg")


func emblem(kind: int, p: Vector2, width: float):
	if kind >= 6:
		var k := width / 2.0
		var tint: Color = preload("res://scripts/powers.gd").TINT[kind]
		dot(p, k, INK)
		draw_arc(p, k * 0.91, 0, TAU, 28, tint, k * 0.09, true)
		match kind:
			6:
				for j in [0.0, 0.42]:
					line(
						[
							p + Vector2(-0.49, j + 0.01) * k,
							p + Vector2(0, j - 0.46) * k,
							p + Vector2(0.49, j + 0.01) * k
						],
						tint,
						k * 0.19
					)
			7:
				for i in range(-1, 2):
					draw_arc(p + Vector2(k * i * 0.36, 0), k * 0.34, 0, TAU, 20, tint, k * 0.09, true)
			8:
				dot(p, k * 0.55, tint)
				dot(p - Vector2.ONE * k * 0.17, k * 0.18, WHITE)
			9:
				polygon([p + Vector2(-0.6, 0.48) * k, p + Vector2(0, -0.47) * k, p + Vector2(0.59, 0.13) * k], tint)
				dot(p + Vector2(0.23, -0.23) * k, k * 0.4, GOLD)
		return
	var cell := SKILLS.get_height()
	draw_texture_rect_region(
		SKILLS, Rect2(p - Vector2.ONE * (width / 2), Vector2.ONE * width), Rect2(kind * cell, 0, cell, cell)
	)
