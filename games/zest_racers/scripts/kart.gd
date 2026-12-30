extends Node3D
const Kit = preload("res://scripts/mesh_kit.gd")
const Drivers = preload("res://scripts/drivers.gd")
const Bodywork = preload("res://scripts/bodywork.gd")
const INK = Color("211935")
const TIRE = Color("282442")
const MILK = Color("fff6de")
const GOLD = Color("ffbb18")
const RED = Color("ff3838")
const TEAL = Color("00debe")
var accessory: MeshInstance3D
var character: int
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
var shadow_lift := 0.0

var eyes: MeshInstance3D
var expression: MeshInstance3D
var dazed: MeshInstance3D

static var race_paint: ShaderMaterial
static var showroom: ShaderMaterial
static var contact_plane: PlaneMesh

static func race_material() -> ShaderMaterial:
	if not race_paint:
		race_paint = ShaderMaterial.new()
		race_paint.shader = preload("res://scripts/enamel.gdshader")
	return race_paint

func race_surface(fade := true):
	if not showroom:
		showroom = race_material().duplicate()
		showroom.set_shader_parameter("min_opacity",1.0)
	# A trailing car can pass between the chase camera and the player.
	# Fade its exhaust and sparks as well as the body in that view.
	if fade:
		for fx in [jets.material_override,spark_paint]:
			fx.distance_fade_mode = BaseMaterial3D.DISTANCE_FADE_OBJECT_DITHER
			fx.distance_fade_min_distance = 4.8
			fx.distance_fade_max_distance = 8.1
	var paint := race_material() if fade else showroom
	for part in find_children("*","MeshInstance3D",true,false):
		if not part.material_override:
			part.material_override = paint

func build(who: int, kind: int, color: Color, gear := {}, fade := false):
	var k := Kit.new()
	Bodywork.build(k,kind,color)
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
			if j!=side:
				continue
			w.tube(a,a+Vector3(0.08*j,0,0),0.32,INK,-1,20)
			w.tube(a,a+Vector3(0.103*j,0,0),0.28,color,-1,16)
			w.tube(a,a+Vector3(0.12*j,0,0),0.169,MILK,-1,12)
			w.tube(a,a+Vector3(0.14*j,0,0),0.101,INK,-1,6)
		var teeth: int = [12,10,16,12,12,10][kind]
		var lug := kind in [1,5]
		for j in teeth:
			var rot := Basis(Vector3.RIGHT,TAU*j/teeth)
			w.box(rot*Vector3(0,0.44,0),Vector3(0.58,0.064,0.174) if lug else Vector3(0.53,0.028,0.116),Color("363354"),0,rot)
		if kind==0 or kind==5:
			w.star(Vector3(side*0.429,0,0),0.153,GOLD if kind==0 else TEAL,Basis(Vector3.UP,PI/2))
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
	character = who
	var suit: int = gear.get("costume",0)
	Drivers.build(self,who,color,suit)
	var face := Kit.new()
	var stars := Kit.new()
	var eye: Vector3 = Drivers.EYE[who]
	var z := eye.z-0.1
	for s in [-1,1]:
		var y := eye.y
		var x := eye.x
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
	var tip: Vector3 = Bodywork.NOZZLE[kind]
	var cold := kind in [2,5]
	for s in [-1,1]:
		if exhaust>0:
			for j in 7:
				var t := j/7.0
				flame.oval(Vector3(s*tip.x,0.17*t,0.22+j*0.266),Vector3.ONE*(0.23-0.14*t),Color.from_hsv(t,0.76,1) if exhaust==2 else TEAL,8,6)
			continue
		var nozzle := Vector3(s*tip.x,0,0)
		flame.tube(nozzle,nozzle+Vector3(0,0.12,1.96),0.246,Color("2669ff") if cold else Color("ff6321"),0.0,10)
		flame.tube(nozzle+Vector3(0,0.08,0.06),nozzle+Vector3(0,0.23,1.52),0.201,Color("16ffe8") if cold else Color("ffcf1c"),0.0,10)
		flame.tube(nozzle+Vector3(0,0.16,0.11),nozzle+Vector3(0,0.28,1.02),0.132,MILK,0.0,8)
	jets = flame.finish(self,false)
	var glow := StandardMaterial3D.new()
	glow.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	glow.vertex_color_use_as_albedo = true
	glow.vertex_color_is_srgb = true
	jets.material_override = glow
	jets.position = Vector3(0,tip.y,tip.z)
	jets.hide()
	if not contact_plane:
		contact_plane = PlaneMesh.new()
		contact_plane.size = Vector2(4.4,4.16)
		contact_plane.center_offset = Vector3.UP*0.052
	shadow = MeshInstance3D.new()
	shadow.mesh = contact_plane
	var footprint := ShaderMaterial.new()
	footprint.shader = preload("res://scripts/contact.gdshader")
	shadow.material_override = footprint
	shadow.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	add_child(shadow)

	var bubble := Kit.new()
	bubble.oval(Vector3(0,1.42,0),Vector3(1.93,1.96,1.93),TEAL,28,14)
	shield = bubble.finish(self,false)
	var glass := ShaderMaterial.new()
	glass.shader = preload("res://scripts/shield.gdshader")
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
	race_surface(fade)

func gesture(time: float, lean: float):
	match character:
		0: accessory.rotation.z = -0.15*sin(time*6.0)-lean*0.28
		1: accessory.rotation.z = 0.1*sin(time*5.2)+lean*0.28
		2: accessory.rotation.z = 0.17+0.13*sin(time*4.6)-lean*0.12
		3: accessory.rotation.y = -0.28+0.2*sin(time*9.2)-lean*0.36
		4: accessory.rotation.x = 0.42+0.27*sin(time*3.4)
		5: accessory.rotation.z = -lean*0.34+0.13*sin(time*5.3)
		6: accessory.rotation.z = time*0.68
		7: accessory.rotation.y = time*10.2

func animate(c, time: float, far: bool, height: float):
	# Let the ground shadow soften as the kart rises.
	var lift := smoothstep(0.65,4.0,height)
	if lift!=shadow_lift:
		shadow_lift = lift
		shadow.material_override.set_shader_parameter("lift",lift)
	shield.visible = c.guard>0 or c.ice>0 or c.slow>0 or c.disco>0
	if shield.visible:
		var tint_color := Color(0.68,0.82,1,0.32) if c.ice>0 else Color(0.11,0.96,1,0.07)
		if c.disco:
			tint_color = Color.from_hsv(fposmod(time*1.2,1),0.91,1,0.2)
		shield.material_override.set_shader_parameter("tint",tint_color)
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
	gesture(time,lean)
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
	jets.scale.z = 0.86+0.14*sin(time*33)

func dance(time: float):
	gesture(time,0.0)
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
