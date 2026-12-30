extends RefCounted
## One shared, mipmapped strip. Lateral coordinates follow the bends even
## across sector boundaries. The lap closes on a whole number of repeats.
const SIDE := 256
const EDGE := 8.55
static var material: StandardMaterial3D

static func surface() -> StandardMaterial3D:
	if material:
		return material
	var rng := RandomNumberGenerator.new()
	rng.seed = 5733
	var grain := PackedByteArray()
	grain.resize(SIDE*SIDE)
	for y in SIDE:
		var t := TAU*y/SIDE
		var arc := 1.35*sin(t)+0.24*sin(2*t)
		for x in SIDE:
			var lane := EDGE*(2.0*(x+0.5)/SIDE-1.0)
			var curb := smoothstep(6.55,8.52,absf(lane))
			var rubber := absf(absf(lane-arc)-1.04)
			var wear := 1.0-smoothstep(0.08,0.48,rubber)
			# Low contrast wheel paths, sand aggregate and shaded shoulders.
			var value := 224-50*curb-16*wear*(0.55+0.45*cos(t))
			grain[y*SIDE+x] = clampi(roundi(value+rng.randf_range(-12,12)),0,255)
	var tile := Image.create_from_data(SIDE,SIDE,false,Image.FORMAT_L8,grain)
	tile.generate_mipmaps()
	material = StandardMaterial3D.new()
	material.albedo_texture = ImageTexture.create_from_image(tile)
	material.vertex_color_use_as_albedo = true
	material.vertex_color_is_srgb = true
	material.roughness = 0.86
	material.diffuse_mode = BaseMaterial3D.DIFFUSE_LAMBERT
	return material

static func segment(k,a: Transform3D,b: Transform3D,s: float,end: float,repeat: float,bridge: bool,color: Color):
	var left := 0.0 if bridge else -EDGE
	k.quad(a*Vector3(EDGE,0,0),
		a*Vector3(left,0,0),b*Vector3(left,0,0),b*Vector3(EDGE,0,0),color)
	var u := 0.5 if bridge else 0.0
	k.uv.append_array(PackedVector2Array([Vector2(1,s*repeat),Vector2(u,s*repeat),
		Vector2(1,end*repeat),Vector2(u,end*repeat)]))
