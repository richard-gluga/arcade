extends Node3D
const Kit = preload("res://scripts/mesh_kit.gd")
const INK = Color("211935")
const TIRE = Color("282442")
const METAL = Color("8099c9")
const MILK = Color("fff6de")
const GOLD = Color("ffbb18")
const RED = Color("ff3838")
const TEAL = Color("00debe")
var shield: MeshInstance3D
var pulse: MeshInstance3D
var bubble_paint := StandardMaterial3D.new()
var spark_paint := StandardMaterial3D.new()
var sparks: MeshInstance3D
var driver: MeshInstance3D
var wheels := []
var body: MeshInstance3D
var jets: MeshInstance3D
var distant: MeshInstance3D
var shadow: MeshInstance3D

var eyes: MeshInstance3D
var expression: MeshInstance3D
var dazed: MeshInstance3D

static var race_paint: ShaderMaterial

func race_surface():
	if not race_paint:
		var shader := Shader.new()
		shader.code = """
shader_type spatial;
render_mode diffuse_lambert;
varying float eye_dist;
void vertex(){
	eye_dist = distance(CAMERA_POSITION_WORLD,NODE_POSITION_WORLD);
	if (!OUTPUT_IS_SRGB) {
		COLOR.rgb = mix(pow((COLOR.rgb+vec3(0.055))/1.055,vec3(2.4)),COLOR.rgb/12.92,lessThan(COLOR.rgb,vec3(0.04045)));
	}
}
void fragment(){
	// Screen door fade without alpha sorting or a second render pass.
	ALPHA = 1.0;
	ALPHA_SCISSOR_THRESHOLD = 0.5;
	if (eye_dist<8.2) {
		float noise=fract(52.982*fract(dot(floor(FRAGCOORD.xy),vec2(.06711,.00584))));
		ALPHA = step(noise, smoothstep(4.8,8.2,eye_dist));
	}
	ALBEDO = COLOR.rgb;
	ROUGHNESS = .74;
}
"""
		race_paint = ShaderMaterial.new()
		race_paint.shader = shader
	for part in find_children("*","MeshInstance3D",true,false):
		if not part.material_override:
			part.material_override = race_paint

func build(who: int, kind: int, color: Color, gear := {}):
	var k := Kit.new()
	# Rubber bump rails, painted bathtub shell, inset seat and steering column.
	k.box(Vector3(0,0.32,0),Vector3(1.68,0.29,2.42),INK,0.115)
	k.box(Vector3(0,0.46,0),Vector3(1.77,0.18,2.46),MILK,0.086)
	k.box(Vector3(0,0.6,0),Vector3(1.72,0.35,2.35),color,0.17)
	k.box(Vector3(0,0.75,0.11),Vector3(1.18,0.26,1.26),INK,0.12)
	k.box(Vector3(0,0.82,-0.88),Vector3(1.43,0.35,0.78),color,0.15)
	k.box(Vector3(0,0.84,-0.88),Vector3(0.29,0.35,0.8),MILK,0.13)
	k.tube(Vector3(0,0.59,-0.66),Vector3(0,1.17,-0.42),0.085,INK)
	k.tube(Vector3(-0.35,1.16,-0.43),Vector3(0.35,1.16,-0.43),0.065,TIRE)
	for side in [-1,1]:
		k.box(Vector3(side*0.56,0.75,-1.205),Vector3(0.31,0.19,0.142),GOLD,0.06)
		k.box(Vector3(side*0.56,0.76,-1.25),Vector3(0.25,0.14,0.11),MILK,0.045)
		k.box(Vector3(side*0.72,0.78,0.0),Vector3(0.38,0.28,1.33),color,0.125)
		k.box(Vector3(side*0.6,0.74,1.06),Vector3(0.37,0.27,0.28),INK,0.10)
		k.box(Vector3(side*0.6,0.76,1.13),Vector3(0.3,0.19,0.21),RED,0.08)
		k.box(Vector3(side*0.6,0.805,1.187),Vector3(0.21,0.06,0.11),Color("ffb779"),0.025)
		var p := Vector3(side*0.305,0.43,1.1)
		k.tube(p,p+Vector3(0,0,0.29),0.19,METAL,0.23)
		k.tube(p,p+Vector3(0,0,0.3),0.165,INK)
		k.tube(p,p+Vector3(0,0,0.31),0.105,Color("ff6522"))
		match kind:
			0:
				k.box(Vector3(side*0.52,0.94,0.91),Vector3(0.085,0.4,0.16),TIRE,0.04)
				k.box(Vector3(side*0.92,1.144,0.97),Vector3(0.12,0.31,0.55),color,0.055)
			1: # Buggy with a roll hoop, lamps and spare tire.
				k.tube(Vector3(side*0.76,0.61,0.82),Vector3(side*0.76,1.49,0.62),0.085,TIRE)
				k.tube(Vector3(side*0.76,1.49,0.62),Vector3(side*0.43,1.6,0.49),0.085,TIRE)
				k.box(Vector3(side*0.98,0.97,0.735),Vector3(0.74,0.18,1.04),color,0.08)
				k.box(Vector3(side*0.65,1.1,-0.92),Vector3(0.31,0.28,0.24),GOLD,0.11)
			2: # Winged water jet.
				var fin := Basis(Vector3.FORWARD,side*0.41)
				k.oval(Vector3(side*1.0,1.09,0.79),Vector3(0.13,0.65,0.42),color,14,10,fin)
				k.oval(Vector3(side*1.087,1.25,0.79),Vector3(0.14,0.214,0.31),MILK,12,8,fin)
				k.oval(Vector3(side*0.87,0.82,-0.71),Vector3(0.27,0.25,1.06),color)
			3: # Scalloped fenders and a daisy on each hub.
				for j in [-1,1]:
					for t in [-1,0,1]:
						k.oval(Vector3(side*(1.0+0.23*t),0.9,j*0.78),Vector3(0.22,0.19,0.51-0.105*abs(t)),MILK if t else color)
					k.oval(Vector3(side*1.37,0.93,j*0.78),Vector3.ONE*0.16,GOLD)
	if kind==4:
		for s in [-1,1]:
			k.oval(Vector3(0.94*s,0.93,0.11),Vector3(0.44,0.215,1.23),color,16,9,Basis(Vector3.UP,-0.27*s))
			k.tube(Vector3(s*0.94,0.94,0.4),Vector3(s*1.24,1.52,1.16),0.31,GOLD,0.04)
			k.oval(Vector3(0.92*s,0.93,-0.92),Vector3.ONE*0.26,MILK)
	elif kind==5:
		k.box(Vector3(0,0.84,-1.14),Vector3(2.03,0.48,0.72),METAL,0.18)
		for s in [-1,1]:
			k.tube(Vector3(0.94*s,0.66,0.84),Vector3(1.12*s,1.43,1.05),0.29,color,0.24)
			k.oval(Vector3(1.12*s,1.46,1.05),Vector3.ONE*0.24,TEAL)
			k.oval(Vector3(s*0.57,0.88,-1.46),Vector3(0.31,0.14,0.095),color)
	elif kind==0:
		k.box(Vector3(0,1.128,0.95),Vector3(1.86,0.14,0.48),color,0.065)
		k.box(Vector3(0,1.142,0.956),Vector3(0.36,0.138,0.489),MILK,0.06)
	elif kind==1:
		k.tube(Vector3(-0.45,1.6,0.49),Vector3(0.45,1.6,0.49),0.09,TIRE)
		k.tube(Vector3(0,0.99,0.94),Vector3(0,0.99,1.28),0.406,INK)
		k.tube(Vector3(0,0.99,0.94),Vector3(0,0.99,1.29),0.276,color)
		k.tube(Vector3(0,0.99,0.94),Vector3(0,0.99,1.31),0.131,MILK)
	elif kind==2:
		k.oval(Vector3(0,0.81,-1.19),Vector3(0.62,0.28,0.62),color)
		k.box(Vector3(0,0.74,1.11),Vector3(0.84,0.137,0.35),TEAL,0.06)
	else:
		k.oval(Vector3(0,0.85,1.04),Vector3(0.48,0.18,0.21),color)
		k.oval(Vector3(0,0.87,1.211),Vector3.ONE*0.144,GOLD)
	body = k.finish(self)
	for i in 4:
		var side := -1 if i%2==0 else 1
		var w := Kit.new()
		if kind==3:
			for j in 5:
				w.oval(Basis(Vector3.RIGHT,j*TAU/5)*Vector3(side*0.416,0.189,0),Vector3(0.044,0.087,0.087),MILK,8,5)
		w.tube(Vector3(-0.285,0,0),Vector3(0.285,0,0),0.444,TIRE,-1,20)
		for j in [-1,1]:
			var a := Vector3(j*0.28,0,0)
			w.tube(a,a+Vector3(0.07*j,0,0),0.444,TIRE,0.385,20)
			w.tube(a,a+Vector3(0.08*j,0,0),0.32,INK,-1,20)
			w.tube(a,a+Vector3(0.103*j,0,0),0.28,color,-1,16)
			w.tube(a,a+Vector3(0.12*j,0,0),0.169,MILK,-1,12)
			w.tube(a,a+Vector3(0.14*j,0,0),0.101,INK,-1,6)
		for j in 12:
			var rot := Basis(Vector3.RIGHT,TAU*j/12)
			w.box(rot*Vector3(0,0.44,0),Vector3(0.53,0.028,0.13),Color("363354"),0,rot)
		var design: int = gear.get("wheel",0)
		if design:
			var rim: Color = GOLD if design==1 else TEAL
			w.tube(Vector3(side*0.33,0,0),Vector3(side*0.38,0,0),0.345,rim,-1,18)
			w.tube(Vector3(side*0.36,0,0),Vector3(side*0.414,0,0),0.21,INK,-1,6)
			for j in 8:
				var rr := Basis(Vector3.RIGHT,j*PI/4)
				w.box(rr*Vector3(0,0.452,0),Vector3(0.53,0.028,0.06),rim,0,rr)
		var wheel := w.finish(self)
		wheel.position = Vector3(side*1.004,0.455,0.745 if i>=2 else -0.745)
		if i<2:
			wheel.scale = Vector3.ONE*0.86
			wheel.position.y *= 0.86
		wheels.append(wheel)
	var simple := Kit.new()
	for wheel in wheels:
		var edge := Vector3.RIGHT*0.32
		simple.tube(wheel.position-edge,wheel.position+edge,0.43,TIRE,-1,9)
	distant = simple.finish(self,false)
	distant.hide()
	driver = animal(who,color)
	var suit: int = gear.get("costume",0)
	if suit:
		var costume := Kit.new()
		for j in 6:
			var a := Basis(Vector3.UP,j*TAU/6)
			costume.tube(a*Vector3(0.32,1.55,0),a*Vector3(0.46,2.05,0),0.23,GOLD if suit==1 else TEAL,0,7)
		costume.tube(Vector3(0,1.54,0),Vector3(0,1.78,0),0.51,GOLD if suit==1 else TEAL)
		costume.oval(Vector3(0,0.31,0.22),Vector3(0.61,0.19,0.43),RED if suit==1 else TEAL)
		costume.finish(driver)
	var face := Kit.new()
	var stars := Kit.new()
	for s in [-1,1]:
		var y := 1.45 if who==2 else 0.98
		var x := 0.46 if who==2 else 0.33
		var z := -0.675 if who==2 else -0.79
		for j in [-1,1]:
			face.tube(Vector3(s*x,y+0.082,z),Vector3(s*x+j*0.132,y-0.043,z),0.043,INK)
			stars.tube(Vector3(s*x-0.11,y+0.109*j,z),Vector3(s*x+0.11,y-0.109*j,z),0.046,RED)
	face.oval(Vector3(0,0.59,-0.752),Vector3(0.135,0.115,0.048),INK)
	face.oval(Vector3(0,0.525,-0.788),Vector3(0.088,0.058,0.037),RED)
	expression = face.finish(driver)
	dazed = stars.finish(driver)
	expression.hide()
	dazed.hide()
	var flame := Kit.new()
	var exhaust: int = gear.get("exhaust",0)
	for s in [-1,1]:
		if exhaust>0:
			for j in 7:
				var t := j/7.0
				flame.oval(Vector3(s*0.32,0.17*t,0.22+j*0.266),Vector3.ONE*(0.23-0.14*t),Color.from_hsv(t,0.76,1) if exhaust==2 else TEAL,8,6)
			continue
		flame.tube(Vector3(s*0.305,0,0),Vector3(s*0.305,0,1.6),0.22,Color("ff7b14"),0.0)
		flame.tube(Vector3(s*0.305,0,0.09),Vector3(s*0.305,0,0.86),0.227,Color("fff453"),0.0)
	jets = flame.finish(self,false)
	jets.position = Vector3(0,0.43,1.39)
	jets.hide()
	var contact := Kit.new()
	contact.oval(Vector3(0,0.018,0),Vector3(1.54,0.008,1.53),Color("443960"),24,4)
	shadow = contact.finish(self,false)

	var bubble := Kit.new()
	bubble.oval(Vector3(0,1.42,0),Vector3(1.93,1.96,1.93),TEAL,28,14)
	shield = bubble.finish(self,false)
	var glass := StandardMaterial3D.new()
	glass.albedo_color = Color(0.22,0.96,1.0,0.34)
	glass.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	glass.rim_enabled = true
	glass.rim = 1.0
	shield.material_override = glass
	shield.hide()
	var ring := Kit.new()
	for i in 32:
		var r := Basis(Vector3.UP,i*TAU/32)
		ring.box(r*Vector3(0,0.43,1),Vector3(0.192,0.32,0.066),GOLD if i%2 else MILK,0,r)
	pulse = ring.finish(self,false)
	bubble_paint.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	bubble_paint.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	pulse.hide()
	var fx := Kit.new()
	for i in 12:
		var side := -1 if i%2 else 1
		var p := Vector3(side*(1.14+sin(i*7.0)*0.42),0.19+0.12*(i%4),1.27+i*0.11)
		fx.tube(p,p+Vector3(0.32*side,0.26,0.42),0.081,TEAL if i%3 else MILK,0,5)
	sparks = fx.finish(self,false)
	spark_paint.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	sparks.material_override = spark_paint
	sparks.hide()

func animal(who: int, color: Color) -> MeshInstance3D:
	var k := Kit.new()
	var pupils := Kit.new()
	var fur: Color = [Color("ff7622"),Color("fff0f3"),Color("6ddc41"),MILK,Color("ae86ed"),Color("244982"),Color("ffce39"),Color("54ced9")][who]
	var scarf: Color = [Color("00c6bd"),RED,Color("ec3895"),TEAL,GOLD,RED,RED,INK][who]
	k.oval(Vector3(0,0,0),Vector3(0.47,0.48,0.38),color)
	for s in [-1,1]:
		k.tube(Vector3(s*0.34,0.13,0),Vector3(s*0.29,0.02,-0.45),0.141,fur)
		k.oval(Vector3(s*0.29,0.02,-0.45),Vector3.ONE*0.158,INK)
	k.oval(Vector3(0,0.305,0),Vector3(0.59,0.195,0.5),scarf)
	k.oval(Vector3(0.27,0.332,0.389),Vector3(0.154,0.143,0.137),scarf)
	k.box(Vector3(0.54,0.28,0.51),Vector3(0.56,0.19,0.09),scarf,0.04,Basis(Vector3.FORWARD,0.45))
	k.oval(Vector3(0,0.943,0),Vector3(0.817,0.701,0.68),fur,24,16)
	for s in [-1,1]:
		var r := Basis(Vector3.FORWARD,s*0.37)
		match who:
			0:
				k.oval(Vector3(s*0.55,1.58,0),Vector3(0.244,0.478,0.166),INK,14,10,r)
				k.oval(Vector3(s*0.53,1.508,0),Vector3(0.264,0.392,0.18),fur,14,10,r)
				k.oval(Vector3(s*0.538,1.55,-0.089),Vector3(0.168,0.277,0.11),Color("ffaf95"),12,8,r)
			1:
				r = Basis(Vector3.FORWARD,s*0.16)
				k.oval(Vector3(s*0.37,1.821,0),Vector3(0.232,0.684,0.174),fur,16,12,r)
				k.oval(Vector3(s*0.38,1.88,-0.086),Vector3(0.141,0.516,0.127),Color("ff9199"),14,10,r)
			2:
				var p := Vector3(s*0.471,1.446,-0.198)
				k.oval(p,Vector3.ONE*0.343,fur,16,10)
				k.oval(p+Vector3(0,0,-0.105),Vector3.ONE*0.295,MILK,16,10)
				pupils.oval(p+Vector3(0,0,-0.302),Vector3.ONE*0.143,INK)
				pupils.oval(p+Vector3(0.05,0.056,-0.428),Vector3.ONE*0.039,MILK)
			3:
				k.oval(Vector3(s*0.552,1.46,0),Vector3(0.316,0.325,0.23),INK,16,10,r)
				k.oval(Vector3(s*0.368,0.97,-0.546),Vector3(0.245,0.28,0.121),TIRE,16,10,r)
			4:
				k.tube(Vector3(s*0.51,1.369,0),Vector3(s*0.717,1.929,0),0.326,fur,0.035,6)
				k.tube(Vector3(s*0.557,1.46,-0.179),Vector3(s*0.70,1.825,-0.059),0.149,Color("ff9389"),0.025,6)
				for j in 3:
					k.oval(Vector3(s*0.638,0.93+j*0.14,0.36),Vector3(0.151,0.04,0.132),Color("7940bf"))
			6:
				for j in 5:
					var root := Vector3(0,0.97,0)
					var ray := Basis(Vector3.FORWARD,s*(j*0.59+0.22))*Vector3.UP
					k.tube(root+ray*0.62,root+ray*1.06,0.23,Color("ff7c18"),0.034,8)
			7:
				k.oval(Vector3(s*0.74,1.32,0),Vector3(0.456,0.521,0.172),fur,16,10,r)
				k.oval(Vector3(s*0.77,1.37,-0.08),Vector3(0.347,0.384,0.138),Color("ffc4ee"),16,10,r)
			5:
				k.oval(Vector3(s*0.248,0.866,-0.446),Vector3(0.389,0.451,0.269),MILK,18,12)
				k.oval(Vector3(s*0.12,1.63,0),Vector3(0.12,0.27,0.103),fur,12,8,r)
		if who==2:
			k.tube(Vector3(0,0.731,-0.668),Vector3(s*0.32,0.808,-0.632),0.032,INK)
			k.oval(Vector3(s*0.592,0.902,-0.45),Vector3(0.115,0.075,0.044),Color("ff9390"))
			continue
		k.oval(Vector3(s*0.296,0.694,-0.22),Vector3(0.51,0.362,0.45),MILK,18,12)
		pupils.oval(Vector3(s*0.329,0.975,-0.69),Vector3(0.093,0.141,0.068),INK,14,10)
		pupils.oval(Vector3(s*0.343,1.028,-0.742),Vector3.ONE*0.03,MILK)
		k.oval(Vector3(s*0.535,0.808,-0.59),Vector3(0.115,0.06,0.04),Color("ff9378"))
		k.oval(Vector3(s*0.083,0.717,-0.663),Vector3(0.175,0.141,0.138),MILK)
	if who==5:
		k.oval(Vector3(0,0.768,-0.767),Vector3(0.223,0.098,0.171),GOLD)
	elif who!=2:
		k.oval(Vector3(0,0.817,-0.775),Vector3(0.13,0.096,0.085),INK)
	if who in [0,1,5]:
		# Flying goggles and a wide, double-piped strap read from the chase camera.
		k.oval(Vector3(0,1.207,0),Vector3(0.811,0.259,0.695),INK,24,10)
		k.oval(Vector3(0,1.198,0),Vector3(0.815,0.153,0.703),GOLD,24,8)
		for s in [-1,1]:
			k.oval(Vector3(s*0.264,1.345,-0.506),Vector3(0.285,0.247,0.139),INK,16,10)
			k.oval(Vector3(s*0.264,1.352,-0.536),Vector3(0.245,0.207,0.142),GOLD,16,10)
			k.oval(Vector3(s*0.264,1.352,-0.566),Vector3(0.203,0.175,0.137),Color("136295"),16,10)
			k.oval(Vector3(s*0.264-0.057,1.424,-0.675),Vector3(0.09,0.042,0.021),Color("91ffff"),10,6,Basis(Vector3.FORWARD,-0.44))
	else:
		k.tube(Vector3(0,1.5,0),Vector3(0,1.749,0),0.371,scarf,0.165)
		k.oval(Vector3(0,1.751,0),Vector3.ONE*0.122,GOLD)
	var model := k.finish(self)
	model.position = Vector3(0,1.115,0.09)
	eyes = pupils.finish(model)
	return model

func animate(c, time: float, far: bool):
	shield.visible = c.guard>0 or c.ice>0 or c.slow>0 or c.disco>0
	if shield.visible:
		shield.material_override.albedo_color = Color(0.68,0.82,1,0.54) if c.ice>0 else Color(0.22,0.96,1.0,0.34)
		if c.disco:
			shield.material_override.albedo_color = Color.from_hsv(fposmod(time*1.2,1),0.91,1,0.42)
	distant.visible = far
	pulse.visible = c.pulse>0
	if pulse.visible:
		var power = preload("res://scripts/race.gd")
		var special: bool = c.pulse_kind in [power.SLOW,power.DISCO]
		pulse.material_override = bubble_paint if special else null
		bubble_paint.albedo_color = Color.from_hsv(fposmod(time*4,1),0.77,1,0.94) if c.pulse_kind==power.DISCO else Color(0.21,0.91,1,0.95)
		var radius: float = 1.0+(22 if special else 14)*(1-c.pulse/0.48)
		pulse.scale = Vector3(radius,1,radius)
	var stage := preload("res://scripts/race.gd").tier(c.drift)
	sparks.visible = stage>0 or c.hit>0
	spark_paint.albedo_color = preload("res://scripts/race.gd").SPARKS[stage-1] if stage else GOLD
	sparks.position.z = fposmod(time*10.0,0.44)
	sparks.scale.x = (1.22 if c.drift>1.48 else 1.0)+0.08*sin(time*50)
	var lean: float = c.steer*minf(1.0,c.speed/8.0)
	driver.rotation.z = -lean*0.185
	driver.rotation.y = -lean*0.29
	var compression := sin(PI*c.touchdown/0.26)
	driver.position.y = 1.115+0.025*sin(time*15.0)-0.14*compression
	body.position.y = -0.075*compression
	body.rotation.z = -lean*0.045
	for i in 4:
		wheels[i].visible = not far
		if far:
			continue
		wheels[i].basis = Basis(Vector3.UP,-lean*0.34 if i<2 else 0.0)*Basis(Vector3.RIGHT,-c.roll).scaled(Vector3.ONE*(0.86 if i<2 else 1.0))
	expression.visible = c.taunt>0 or c.disco>0
	dazed.visible = c.spin>0
	eyes.visible = not (expression.visible or dazed.visible)
	if c.taunt>0 or c.disco>0:
		dance(time)
	if c.spin>0:
		driver.position.y += sin(c.spin*5.4)*0.61
		driver.rotation.z = sin(time*27)*0.55
		driver.rotation.y = PI
	driver.scale = Vector3(1.18,0.75,1.17) if c.hit>0.2 else Vector3.ONE
	jets.visible = c.boost>0
	jets.scale.z = 0.73+0.23*sin(time*41)

func dance(time: float):
	eyes.hide()
	expression.show()
	driver.rotation.y = PI+sin(time*9)*0.38
	driver.rotation.z = sin(time*13)*0.28
	driver.position.y = 1.19+absf(sin(time*8))*0.31

func tint(color: Color):
	var mat := StandardMaterial3D.new()
	mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	mat.albedo_color = color
	mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	for node in find_children("*","MeshInstance3D",true,false):
		node.material_override = mat
