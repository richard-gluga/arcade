extends Node3D

const MeshKit = preload("res://scripts/geometry.gd")
const INK := Color("0c1724")
const BOOT := Color("1a2a39")
const ARMOR := Color("394c60")
const WHITE := Color("f6ffff")
const ICE := Color("a6d0dd")
const SEA := Color("07899c")
var flashlight: Node3D
var body: Node3D
var scarf: Node3D
var legs: Array[Node3D]
var hero: bool
var last_stride := 0.0
var last_clock := 0.0
var gait := 0.0

# Both rigs face local +Z. Squat, broad-shouldered proportions for the 4.7" screen.
func build(is_player: bool, matte: Material, light: Material, soft: Material, role := "patrol"):
	hero = is_player
	var shadow = MeshKit.new()
	shadow.disc(Vector3(0.04,0.052,0.04),Vector2(0.65,0.51),Color("031428ae"))
	shadow.finish(self,soft,false)
	var coat := WHITE if hero else ARMOR
	var trim := SEA if hero else Color("bd4539")
	match role:
		"worker":
			coat=Color("29665a")
			trim=Color("b3eb91")
		"response": coat=Color("9f3244")
		"officer":
			coat=Color("d88820")
			trim=Color("ffe494")
		"scout": coat=Color("963c42")
		"lookout": coat=Color("46446f")
	for i in [-1,1]:
		var leg = MeshKit.new()
		leg.box(Vector3(0,-0.19,0.025),Vector3(0.25,0.42,0.29),ARMOR if hero else BOOT)
		leg.box(Vector3(0,-0.47,-0.01),Vector3(0.21,0.39,0.23),INK)
		leg.box(Vector3(0,-.51,-.01),Vector3(.23,.061,.255),ARMOR)
		leg.box(Vector3(0,-0.39,0.13),Vector3(0.2,0.17,0.11),BOOT if hero else ARMOR)
		leg.box(Vector3(0,-0.68,0.05),Vector3(0.24,0.18,0.39),BOOT)
		leg.box(Vector3(0,-0.76,0.05),Vector3(0.25,0.06,0.4),INK)
		var knee = leg.finish(self,matte)
		knee.position = Vector3(i*0.17,0.8,i*0.08)
		legs.append(knee)
	body = Node3D.new()
	add_child(body)
	var b = MeshKit.new()
	var glow = MeshKit.new()
	b.lathe(Vector3.ZERO,[Vector3(-0.12,0,0),Vector3(-0.12,0.34,0.25),Vector3(0.37,0.39,0.26),Vector3(0.55,0.31,0.23),Vector3(0.56,0,0)],coat)
	b.box(Vector3(0,0.02,0),Vector3(0.69,0.13,0.51),INK)
	b.box(Vector3(0,0.27,-0.25),Vector3(0.52,0.55,0.22),BOOT)
	b.box(Vector3(0,0.29,-0.36),Vector3(0.41,0.35,0.07),ARMOR)
	b.box(Vector3(0,0.36,0.245),Vector3(0.5,0.32,0.1),BOOT)
	for i in [-1,1]:
		b.box(Vector3(i*0.17,0.25,0.32),Vector3(0.135,0.19,0.1),ARMOR)
		b.beam(Vector3(i*0.34,0.43,0),Vector3(i*0.48,0.14,0.19),0.23,coat)
		b.box(Vector3(i*0.405,0.398,0.05),Vector3(0.21,0.08,0.26),trim)
		b.beam(Vector3(i*0.47,0.16,0.15),Vector3(i*0.28,0.19,0.48),0.18,ICE if hero else BOOT)
		b.box(Vector3(i*0.27,0.19,0.49),Vector3(0.185,0.21,0.22),INK)
		b.box(Vector3(i*0.32,0.02,-0.03),Vector3(0.18,0.21,0.24),ARMOR)
		b.beam(Vector3(i*.195,.493,-.20),Vector3(i*.16,.46,.245),.066,BOOT)
		b.box(Vector3(i*.23,.23,-.366),Vector3(.062,.37,.065),INK)
		b.box(Vector3(i*.23,.19,-.399),Vector3(.083,.055,.029),ICE if hero else ARMOR)
	var h := Vector3(0,0.54,0.07)
	b.tube(h,0.365,0.19,trim)
	b.lathe(h,[Vector3(0,0.3,0.31),Vector3(0.17,0.385,0.38),Vector3(0.36,0.36,0.35),Vector3(0.5,0.24,0.23),Vector3(0.54,0,0)],coat,12)
	b.box(h+Vector3(0,0.19,0.305),Vector3(0.55,0.32,0.19),INK)
	b.box(h+Vector3(0,0.32,0.33),Vector3(0.64,0.07,0.17),coat)
	var lens := Color("49fff6") if hero else (Color("a6ed86") if role=="worker" else Color("ff5036"))
	glow.box(h+Vector3(0,0.238,0.405),Vector3(0.5,0.085,0.025),lens)
	glow.box(Vector3(0,0.34,-0.408),Vector3(0.28,0.058,0.03),lens)
	for s in [-1,1]:
		b.box(h+Vector3(s*.35,.23,.059),Vector3(.117,.214,.205),BOOT)
		b.box(h+Vector3(s*.415,.233,.057),Vector3(.038,.134,.137),SEA if hero else ARMOR)
		b.box(h+Vector3(s*.415,.237,.066),Vector3(.056,.036,.087),ICE if hero else INK)
	if hero:
		# Reinforced hood seam and compact radio on the field pack.
		b.beam(h+Vector3(0,.525,0),h+Vector3(0,.485,-.228),.034,ICE)
		b.beam(h+Vector3(0,.485,-.228),h+Vector3(0,.34,-.335),.034,ICE)
		b.box(Vector3(-.32,.38,-.245),Vector3(.16,.23,.16),INK)
		b.box(Vector3(0,.205,-.4),Vector3(.26,.072,.05),BOOT)
		var tail = MeshKit.new()
		tail.beam(Vector3.ZERO,Vector3(0.12,-0.14,-0.48),0.145,SEA)
		tail.beam(Vector3(0.12,-0.14,-0.48),Vector3(0.08,-0.1,-0.84),0.12,SEA)
		scarf = tail.finish(body,matte)
		scarf.position = Vector3(0.23,0.56,-0.14)
		b.box(Vector3(-0.36,0.44,-0.29),Vector3(0.06,0.76,0.08),INK)
	else:
		b.tube(h+Vector3.UP*0.34,0.404,0.115,INK)
		b.box(h+Vector3(0,.485,.025),Vector3(.185,.087,.445),Color("465e74"))
		b.box(h+Vector3(0,.425,.305),Vector3(.2,.16,.12),INK)
		b.box(h+Vector3(0,.44,.366),Vector3(.11,.065,.023),ARMOR)
		if role!="worker":
			b.box(Vector3(0.18,0.24,0.66),Vector3(0.17,0.2,0.8),INK)
			b.box(Vector3(0.18,0.27,1.1),Vector3(0.11,0.1,0.32),BOOT)
			b.box(Vector3(.284,.281,.85),Vector3(.143,.138,.32),ARMOR)
			b.box(Vector3(.18,.37,.63),Vector3(.104,.092,.21),BOOT)
			glow.box(Vector3(.284,.28,1.03),Vector3(.11,.1,.049),Color("fff3ba"))
		flashlight = Node3D.new()
		body.add_child(flashlight)
		flashlight.position = Vector3(.284,.28,1.055)
		for i in [-1,1]:
			glow.box(h+Vector3(i*0.38,0.29,0),Vector3(0.06,0.1,0.15),lens)
	if role=="officer":
		b.tube(h+Vector3.UP*.41,.37,.15,trim)
		b.box(Vector3(0,.25,-.42),Vector3(.43,.54,.21),coat)
	elif role=="lookout":
		b.box(Vector3(-.27,.68,-.24),Vector3(.06,1.34,.06),INK)
		glow.box(Vector3(-.27,1.36,-.24),Vector3(.08,.09,.08),lens)
	elif role=="scout":
		for i in [-1,1]:
			b.box(h+Vector3(.21*i,.415,0),Vector3(.087,.08,.51),trim)
	b.finish(body,matte)
	glow.finish(body,light,false)

func pose(pos: Vector2, angle: float, stride: float, quiet: bool, clock: float):
	position = Vector3(pos.x,0,pos.y)
	rotation.y = PI*0.5-angle
	var phase := stride*PI/0.87
	var elapsed := maxf(0.0,clock-last_clock)
	if elapsed>0:
		gait = move_toward(gait,1.0 if stride>last_stride else 0.0,elapsed*10)
	elif clock==0:
		gait = 0.0
	last_clock = clock
	last_stride = stride
	for i in 2:
		var step := gait*sin(phase)*(-1 if i == 0 else 1)
		legs[i].rotation.x = step*0.48
		legs[i].position.y = 0.8-absf(step)*0.05
	body.position.y = 0.854+gait*(cos(phase*2.0)-1.0)*0.034+sin(clock*3.7)*0.018-(0.19 if quiet else 0.0)
	body.rotation.x = 0.52 if quiet else (0.18 if hero else 0.09)
	body.rotation.y = gait*sin(phase)*0.085
	if hero:
		scarf.rotation.y = sin(clock*4.2)*0.28
		scarf.rotation.x = sin(clock*5)*0.12
