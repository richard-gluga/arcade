extends Node3D
const Kit = preload("res://scripts/mesh_kit.gd")
const Kart = preload("res://scripts/kart.gd")
const Race = preload("res://scripts/race.gd")
var kart
var camera := Camera3D.new()
var turntable := Node3D.new()
var sun := DirectionalLight3D.new()
var age := 0.0

func build(p, quality):
	var env := Environment.new()
	env.background_mode = Environment.BG_CANVAS
	env.background_canvas_max_layer = -1
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color("e4eeff")
	env.ambient_light_energy = 0.62
	var sky := WorldEnvironment.new()
	sky.environment = env
	add_child(sky)
	camera.fov = 40
	add_child(camera)
	camera.position = Vector3(0,2.67,9.12)
	camera.look_at(Vector3(0,0.702,0))
	add_child(sun)
	sun.rotation_degrees = Vector3(-48,-43,0)
	sun.light_energy = 0.89
	sun.shadow_enabled = quality=="full"
	sun.directional_shadow_max_distance = 15
	sun.shadow_opacity = 0.54
	add_child(turntable)
	turntable.position = Vector3(2.0,-0.10,0)
	turntable.scale = Vector3.ONE*0.793
	var kit := Kit.new()
	kit.tube(Vector3(0,-0.56,0),Vector3(0,-0.12,0),2.33,Color("1c2450"),-1,72)
	kit.tube(Vector3(0,-0.34,0),Vector3(0,-0.24,0),2.342,Color("ff7041"),-1,72)
	kit.tube(Vector3(0,-0.16,0),Vector3.ZERO,2.354,Color("fff5d6"),-1,72)
	kit.tube(Vector3.ZERO,Vector3(0,0.005,0),2.1,Color("a9e4ed"),-1,72)
	kit.finish(turntable)
	select(p)

func select(p):
	if kart:
		kart.free()
	kart = Kart.new()
	turntable.add_child(kart)
	kart.build(p.driver,p.kart,Race.PAINT[p.paint],p)
	kart.set_meta("preview_exhaust",p.exhaust>0)
	age = 0.0
	pose(0.0)

func pose(dt):
	age += dt
	# Pause on the face, then show the sides and the racing silhouette.
	var turn := TAU*smoothstep(2.5,11.5,fmod(age,12.0))
	kart.rotation.y = 2.40-0.46*exp(-age*6)+turn
	kart.jets.visible = kart.get_meta("preview_exhaust",false)
	kart.jets.scale.z = 0.76+0.12*sin(age*22)
	kart.gesture(age,0.0)
	kart.driver.position.y = 1.115+sin(age*3.8)*0.033
	kart.driver.rotation.y = 0.19+sin(age*1.7)*0.14
	kart.driver.rotation.z = 0.041*sin(age*2.9)
