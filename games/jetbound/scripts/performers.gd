extends "res://scripts/ink.gd"

const Art = preload("res://scripts/view.gd")
const NAVY := Color("112245")
const CORAL := Color("ff402c")
const ICE := Color("60fff4")
var mended := false
var clock := 0.0


func gem(where: Vector2, scale: float):
	halo(where, scale * 1.25, Color("ffbe22e8"))
	sprite(STAR, where, Vector2(0.94, 1) * scale)
	glint(where + Vector2(-0.105, -0.22) * scale, scale * (0.18 + 0.1 * sin(clock * 6)), Color.WHITE, -0.19)


func wing_pair(at: Vector2, k: float):
	for side in [-1, 1]:
		draw_set_transform(at, 0, Vector2(k * side, k))
		for j in 3:
			var a := Vector2(23, -28 + j * 23)
			var tip := Vector2(155 - j * 28, -62 + j * 35)
			var b := a + Vector2(0, 26)
			var joint := tip + Vector2(-42 + 10 * j, 38 - j * 6)
			var pts := PackedVector2Array([a, tip, joint, b])
			polygon(pts, [WHITE, GOLD, CORAL][j])
			polygon([a.lerp(b, 0.57), tip, joint, b], [Color("7deafa"), Color("ff8b18"), Color("c3233c")][j])
			line([a, tip, joint, b, a], NAVY, 4)
	draw_set_transform(Vector2.ZERO)


func gauntlet(at: Vector2, k: float, turn: float):
	draw_set_transform(at, turn, Vector2.ONE * k)
	draw_rect(Rect2(-27, -13, 23, 28), INK)
	draw_rect(Rect2(-24, -9, 18, 20), GOLD)
	dot(Vector2.ZERO, 22, INK)
	dot(Vector2.ZERO, 17.7, Color("9fbcdd"))
	dot(Vector2(1, -3), 15, Color("fffbea"))
	line([Vector2(11, 0), Vector2(16, 1)], Color("7c91bc"), 2.0)
	dot(Vector2(-6, -9), 10.2, INK)
	dot(Vector2(-6, -9), 7.2, WHITE)


func leg(pose: Transform2D, knee: Vector2, shoe: Vector2, turn: float, near: bool, jet: float):
	var shade := Color.WHITE if near else Color("b3c2e5")
	var bone := PackedVector2Array([Vector2.ZERO, knee, shoe])
	line(bone, INK, 23)
	line(bone, Color("0a91c7") * shade, 14)
	dot(knee, 12, INK)
	dot(knee, 8, Color("19d8f7") * shade)
	draw_set_transform_matrix(pose * Transform2D(turn, shoe))
	if jet > 0.01:
		var tip := Vector2(-52 - jet * (118 + 23 * cos(clock * 49)), 6)
		halo(Vector2(-35, 4), 59 * jet, Color("56fffeaa"))
		polygon([Vector2(-23, -7), tip, Vector2(-26, 19)], Color("00deff"))
		polygon([Vector2(-26, -3), tip * 0.76, Vector2(-26, 14)], Color.WHITE)
	sprite(Art.BOOT, Vector2(6, 2), Vector2(80, 48), shade)


# Coordinates relative to the hips. Animate the scarf as a tapered strip
# anchored to the collar, letting its free end lag behind every change of pose.
func scarf(wind: float):
	var top := PackedVector2Array()
	var bottom := PackedVector2Array()
	for i in 26:
		var u := i / 25.0
		var wave := sin(10 * u - clock * 8)
		var p := Vector2(
			-9 - (125 + 83 * wind) * (0.62 if mended else 1.0) * u, -35 + u * (29 - 38 * wind) + (9 + u * 8) * wave
		)
		var w := 11 + u * 9
		top.append(p - Vector2(0, w))
		bottom.append(p + Vector2(0, w))
	var edge := top.duplicate()
	# Cut the fork along the animated centreline. A fixed horizontal
	# offset can cross the upper edge when the fabric curls.
	edge.append((top[23] + bottom[23]) / 2)
	bottom.reverse()
	edge.append_array(bottom)
	polygon(edge, CORAL)
	line(bottom, Color("c21835"), 8)
	line(top, Color("ff9954"), 4)
	line(edge, INK, 4.5)


func pip(hips: Vector2, k: float, look: float, flight: float, bend := 0.0, surprised := false, tuck := 0.0):
	var float_y := sin(clock * 3.4)
	var lean := flight * 0.14 + bend * 0.25 + tuck * 1.57
	var body := Transform2D(lean, hips).scaled_local(Vector2.ONE * k)
	draw_set_transform_matrix(body)
	if tuck < 0.65:
		scarf(flight * (1 - tuck))
	var far_foot := Vector2(-22, 57).lerp(Vector2(-100, 26 + float_y * 6), flight)
	far_foot.y -= bend * 21
	far_foot = far_foot.lerp(Vector2(-9, 5), tuck)
	leg(
		body,
		Vector2(-13 - 22 * flight, 27 - bend * 14),
		far_foot,
		-0.14 + flight * 0.59,
		false,
		flight * (1 - tuck)
	)
	draw_set_transform_matrix(body)
	var hand := Vector2(34, 2).lerp(Vector2(104, -23 + float_y * 6), flight)
	hand = hand.lerp(Vector2(34, -39), tuck)
	var arm := PackedVector2Array(
		[Vector2(15, -21), Vector2(40 + 28 * flight, -4).lerp(Vector2(33, -7), tuck), hand]
	)
	line(arm, INK, 24)
	line(arm, Color("0886cc"), 15)
	gauntlet(body * hand, k * (0.87 + flight * 0.36), lean - 0.37)
	draw_set_transform_matrix(body)
	dot(Vector2(0, -12), 34, INK)
	dot(Vector2(0, -12), 29, Color("1362a7"))
	dot(Vector2(5, -16), 25, Color("01bdd7"))
	dot(Vector2(12, -12), 17, Color("faeed7"))
	line([Vector2(-25, -6), Vector2(8, 7), Vector2(29, 3)], INK, 10)
	dot(Vector2(12, 6), 6, GOLD)
	var knee := Vector2(19, 26).lerp(Vector2(42, 6 + float_y * 3), flight) + Vector2(12, -9) * bend
	var shoe := Vector2(25, 57).lerp(Vector2(16, 46 + float_y * 5), flight)
	shoe.y -= bend * 21
	shoe = shoe.lerp(Vector2(13, 3), tuck)
	leg(body, knee, shoe, -lean + 0.2 * flight, true, flight * (1 - tuck))
	draw_set_transform_matrix(body)
	var elbow := Vector2(-44, -8).lerp(Vector2(-61, -27), flight)
	var fist := Vector2(-32, 11).lerp(Vector2(-79, -3 + float_y * 6), flight)
	line([Vector2(-12, -20), elbow, fist], INK, 24)
	line([Vector2(-12, -20), elbow, fist], Color("08bfdf"), 14)
	gauntlet(body * fist, k, lean + 1.7 + flight * 0.65)
	draw_set_transform_matrix(body)
	line([Vector2(-30, -37), Vector2(-2, -30), Vector2(29, -35)], INK, 18)
	line([Vector2(-30, -37), Vector2(-2, -30), Vector2(29, -35)], CORAL, 12)
	var face := Vector2(14 + 19 * flight, -82 + 4 * float_y + bend * 16)
	face = face.lerp(Vector2(16, -37), tuck)
	var head := body * Transform2D(look - lean + 1.84 * tuck, face)
	for i in 2:
		var root := Vector2(-33 + 29 * i, -31)
		var ear := lerpf(0.72 + 0.42 * i, 0.08 + 0.27 * i, flight) + 0.09 * sin(clock * 5 + i) + bend * 0.38
		draw_set_transform_matrix(head * Transform2D(ear, root))
		sprite(Art.EAR, Vector2(-51, 0), Vector2(122, 54), Color.WHITE if i == 0 else Color("e0cadd"))
	draw_set_transform_matrix(head)
	sprite(Art.FACE, Vector2.ZERO, Vector2(152, 127))
	if surprised:
		dot(Vector2(40.5, 31.0), 11.3, Color("fff5d8"))
		dot(Vector2(41, 32), 6.2, INK)
		dot(Vector2(41, 34), 2.5, CORAL)
	glint(Vector2(-22, -49), pow(maxf(0.0, sin(clock * 3.4)), 8.0) * 24, Color.WHITE, 0.16)
	draw_set_transform(Vector2.ZERO)


func gale(at: Vector2, k: float, pitch: float):
	var flap := sin(clock * 8.5) * 0.27
	var pose := Transform2D(pitch, at).scaled_local(Vector2(-k, k))
	draw_set_transform_matrix(pose)
	var end := Vector2(239 + 14 * sin(clock * 54), 16)
	polygon([Vector2(90, -12), end, Vector2(92, 41)], Color("4a80ff"))
	polygon([Vector2(100, 0), end, Vector2(104, 32)], ICE)
	polygon([Vector2(116, 8), end * 0.84, Vector2(120, 27)], WHITE)
	sprite(Art.RAY, Vector2.ZERO, Vector2(300, 200))
	draw_set_transform_matrix(pose * Transform2D(flap, Vector2(13, -8)))
	sprite(Art.FIN, Vector2(48, -19), Vector2(119, 61))
	if mended:
		for j in 2:
			var a := Vector2(31 + 12 * j, -31)
			draw_line(a, a + Vector2(9, 32), INK, 17, true)
			draw_line(a, a + Vector2(9, 32), CORAL, 12, true)
		polygon([Vector2(57, -18), Vector2(104, -7), Vector2(84, 11)], CORAL)
	draw_set_transform(Vector2.ZERO)
