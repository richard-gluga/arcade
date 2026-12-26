extends Node3D

const Kit=preload("res://scripts/geometry.gd")
const INK:=Color("102135")
const ALLOY:=Color("95acc8")
var body:=Node3D.new()
var flashlight:=Node3D.new()
var flying: bool

func build(drone: bool, paint: Material, lit: Material, blend: Material):
	flying=drone
	var b:=Kit.new()
	var eye:=Kit.new()
	var base:=Kit.new()
	var shadow:=Kit.new()
	shadow.disc(Vector3.UP*.04,Vector2(.82,.65),Color("081321ae"))
	shadow.finish(self,blend,false)
	add_child(body)
	body.add_child(flashlight)
	if flying:
		b.lathe(Vector3.ZERO,[Vector3(-.32,0,0),Vector3(-.16,.46,.4),Vector3(.12,.5,.51),Vector3(.24,.32,.3),Vector3(.24,0,0)],INK)
		b.tube(Vector3.UP*.23,.28,.08,Color("ad6496"))
		for s in [-1,1]:
			b.box(Vector3(s*.53,.04,0),Vector3(.35,.14,.33),ALLOY)
			var offset:=Vector3(.85*s,.12,0)
			b.tube(offset,.39,.13,ALLOY,12)
			b.tube(offset+Vector3.UP*.07,.33,.035,INK,12)
			eye.tube(offset+Vector3.UP*.1,.23,.02,Color("ff82db"))
			b.tube(offset+Vector3.UP*.12,.16,.09,INK)
	else:
		base.tube(Vector3.UP*.13,.45,.28,INK)
		base.tube(Vector3.UP*.89,.112,1.71,ALLOY)
		base.tube(Vector3.UP*.49,.14,.48,Color("eb943c"))
		base.finish(self,paint)
		b.box(Vector3.ZERO,Vector3(.66,.48,.94),ALLOY)
		b.box(Vector3(0,.224,.05),Vector3(.72,.09,1.05),INK)
		b.box(Vector3(0,-.06,0),Vector3(.68,.14,.68),Color("f6a342"))
	b.box(Vector3(0,0,.47),Vector3(.57,.33,.15),INK)
	eye.box(Vector3(0,0,.56),Vector3(.43,.17,.04),Color("ff3627"))
	b.finish(body,paint)
	eye.finish(flashlight,lit,false)

func pose(pos: Vector2, angle: float, _stride: float, _quiet: bool, clock: float):
	position=Vector3(pos.x,0,pos.y)
	body.position.y=1.78
	if flying:
		body.position.y=1.52+.11*sin(clock*4) if flashlight.visible else .52
	body.rotation.y=PI*.5-angle
