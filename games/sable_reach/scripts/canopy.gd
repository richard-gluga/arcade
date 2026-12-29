extends RefCounted

# Painted in screen space at native resolution, with a separate first-person camera.
const GRAPHITE = Color("061122")
const ARMOUR = Color("253950")
const RIM = Color("52718a")
const GLASS = Color("1f719927")
const MINT = Color("70fff0")
const AMBER = Color("ffb357")
var h
var w: float
var side: int

func point(x: float,y: float) -> Vector2:
	return Vector2(x if side<0 else w-x,y)

func plate(points: Array, col: Color):
	var p := PackedVector2Array()
	for i in range(0,points.size(),2): p.append(point(points[i],points[i+1]))
	h.draw_colored_polygon(p,col)

func seam(x,y,b,c,col,width:=2.):
	h.draw_line(point(x,y),point(b,c),col,width,true)

func paint(hud):
	h = hud
	w = h.size.x
	for sign_value in [-1,1]:
		side = sign_value
		plate([0,0,312,0,238,40,95,205,0,536],GLASS)
		plate([0,0,355,0,233,56,88,225,28,520,0,566],GRAPHITE)
		plate([0,16,206,16,68,185,0,465],Color("071d36"))
		plate([0,8,209,8,165,46,0,162],Color("16283d"))
		plate([318,0,219,39,77,201,8,501,43,209,196,40],ARMOUR)
		seam(230,54,89,224,RIM,5)
		seam(92,225,25,530,ARMOUR,8)
		seam(232,58,331,11,AMBER)
		seam(95,225,78,309,MINT,3.)
		for i in 6:
			seam(54+i*5,238-i*6,66+i*5,243-i*6,GRAPHITE,4)
		plate([0,484,125,727,363,789,446,960,0,960],GRAPHITE)
		plate([0,568,89,745,297,784,45,749],ARMOUR)
		seam(4,508,123,729,RIM,6.)
		seam(20,548,62,632,AMBER,4.)
		seam(132,734,358,792,RIM,3.)
		plate([0,691,63,748,355,805,431,960,0,960],ARMOUR)
		plate([0,709,60,765,348,814,412,960,0,960],GRAPHITE)
		for i in 8:
			seam(159+i*15,761+i*3,168+i*15,763+i*3,MINT if i<5 else RIM,4)
		# Extend the dashboard on a widescreen display.
		var x := w*.5-248.
		plate([0,760,x,780,x+78,899,w*.5,899,w*.5,960,0,960],GRAPHITE)
		seam(x,782,x+76,900,RIM,5.)
		seam(x+14,811,x+45,862,MINT,3.)
		seam(x+76,900,w*.5,900,ARMOUR,6.)
	if hud.f.pilot.trim:
		for sign_value in [-1,1]:
			side=sign_value
			seam(290,28,227,53,AMBER,6.)
			seam(227,53,91,222,AMBER,4.)
			for j in 5: seam(110+j*11,730+j*3,120+j*11,735+j*3,AMBER,4.)
	if hud.f.local_threat() or hud.f.target>=0: scope(hud.f,Vector2(w*.5-460,633))
	h = null

# Looking down on the ship, with forward at the top. A stem shows altitude.
func scope(f, center: Vector2):
	const R := 67.
	h.draw_circle(center,R+5.,Color("061327c9"))
	for radius in [R*.5,R]:
		h.draw_arc(center,radius,0,TAU,48,Color("89d9e577"),1.8,true)
	for i in 4:
		var dir := Vector2.from_angle(i*PI*.5)
		h.draw_line(center+dir*8.,center+dir*(R+2.),Color("a2d4e366"),1.4,true)
	for sign_value in [-1,1]:
		h.draw_line(center+Vector2(0,-7),center+Vector2(5*sign_value,5),MINT,2.5,true)
	for i in f.enemies.size():
		var enemy: Dictionary = f.enemies[i]
		if enemy.hp<=0 or enemy.p.distance_to(f.pos)>1800.: continue
		var local: Vector3 = f.basis.inverse()*(enemy.p-f.pos)
		var xy := Vector2(local.x,local.z)
		var base := center+xy.normalized()*(R*.85*sqrt(minf(1.,xy.length()/720.)))
		var mark := base-Vector2(0,clampf(local.y*.08,-19.,19.))
		h.draw_line(base,mark,Color("ff9073"),2.,true)
		h.draw_circle(mark,4.4,Color("ff6146"))
		if i==f.target: h.draw_arc(mark,8.,0,TAU,16,AMBER,2.,true)
