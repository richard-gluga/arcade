extends "res://scripts/sortie.gd"

const MOUNTS = [Vector3(-234,110,98),Vector3(234,110,98),Vector3(-260,0,-15),Vector3(260,0,-15),Vector3(0,0,83)]
const DECKS = [AABB(Vector3(-552,-138,-165),Vector3(1104,98,310)),
	AABB(Vector3(-501,42,-151),Vector3(1002,47,271)),
	AABB(Vector3(-503,-41,-161),Vector3(1006,89,92)),
	AABB(Vector3(-94,-40,-99),Vector3(188,82,163)),
	AABB(Vector3(-117,86,-114),Vector3(234,92,131))]

func solid(at: Vector3) -> bool:
	if not active(): return false
	if job()==7 and stage()!="escape":
		for box in DECKS:
			if box.has_point(at-ARENA): return true
	for a in rocks:
		if at.distance_squared_to(a.p)<a.r*a.r*.74: return true
	return false

func collide(f,old: Vector3):
	for a in rocks:
		if f.pos.distance_squared_to(a.p)<(a.r+20.)*(a.r+20.):
			f.drive.graze(f,a)
			f.collide(a.p,a.r*.89)
	if job()!=7: return
	if stage()=="escape":
		for i in 26: f.collide(debris_position(i),10.)
		return
	for box in DECKS:
		var shell: AABB = box.grow(5.)
		if not shell.has_point(f.pos-ARENA): continue
		var normal := Vector3.ZERO
		var local: Vector3 = old-ARENA
		for k in 3:
			if local[k]<=shell.position[k]: normal[k] = -1.
			elif local[k]>=shell.end[k]: normal[k] = 1.
		if normal.is_zero_approx(): normal = Vector3.BACK
		normal = normal.normalized()
		if f.vel.dot(normal)<-24.: f.damage(18.,old-normal*10.)
		f.pos = old+normal*2.
		f.vel = f.vel.slide(normal)+normal*28.
		f.drive.drift = 0.

func deploy(f,num: int,level: int,at_deck:=false):
	reset_targets(f)
	for i in num:
		var offset := Vector3([0.,177.,-174.,-93.,104.][i],[14.,52.,-37.,-71.,98.][i],-370.-i*65.)
		var at: Vector3 = f.pos+f.basis*offset
		if at_deck: at = ARENA+Vector3(-330+i*214,9+sin(i*2.)*17,160+i*15)
		if solid(at): at = ARENA+Vector3(-140+i*90,260,390)
		spawn(f,i,at,"guard",minf(370.,124.+level*25.+i*17.),"SABRE %02d"%(i+1))
	f.cycle()

func hardpoints(f,start: int,end: int):
	reset_targets(f)
	for i in range(start,end):
		var role := "turret" if i<2 else ("node" if i<4 else "core")
		spawn(f,i,ARENA+MOUNTS[i],role,[175.,175.,195.,195.,530.][i],
			["PORT GUN","STBD GUN","RELAY A","RELAY B","REACTOR"][i])
		f.enemies[i].v = Vector3.ZERO
	f.cycle()

func begin_siege(f):
	f.pos = ARENA+Vector3(18,185,890)
	f.basis = Basis.looking_at(ARENA-f.pos)
	phase(f,"screen","Clear the launch bays")
	deploy(f,4,2,true)
	f.comm("WING   /   Incoming fighters. Make a path for us.")

func siege(f,dt: float,clear: bool):
	match stage():
		"screen":
			if clear:
				phase(f,"guns","Silence both deck guns")
				hardpoints(f,0,2)
		"guns":
			if clear:
				phase(f,"relays","Hit both relays inside the trench")
				hardpoints(f,2,4)
				f.comm("WING   /   Approach from the open side, below the deck.")
		"relays":
			if clear:
				phase(f,"bombers","Cover the bombing run",23.)
				m.friend = ARENA+Vector3(0,168,1010)
				deploy(f,4,3,true)
		"bombers":
			m.friend = ARENA+Vector3(0,168,260+750*maxf(0.,m.left/23.))
			if m.support<=0:
				finish(f,false,"Bomber wing lost")
			elif m.left<=0 or (clear and m.elapsed>8):
				for i in 5: f.burst(ARENA+Vector3(i*38.-76,43.,115.),true)
				f.cue.emit("blast")
				phase(f,"core","Destroy the exposed reactor")
				hardpoints(f,4,5)
				f.comm("WING   /   Core exposed. Boost clear when it blows.")
		"core":
			if clear:
				phase(f,"escape","Boost beyond the shockwave",16.)
				reset_targets(f)
				f.cue.emit("blast")
				f.energy = 100.
				f.winded = false
		"escape":
			m.wake -= dt
			if m.wake<=0:
				m.wake = .32
				f.burst(ARENA+Vector3(480*sin(m.elapsed*16.),95*cos(m.elapsed*6.),142),true)
				if int(m.elapsed*3.)%4==0: f.cue.emit("blast")
			if f.pos.distance_to(ARENA)>1250.: finish(f,true,"Dreadnought destroyed")
			elif m.left<=0:
				f.hull = 0.
				finish(f,false,"Caught in the blast")

# The same trajectory drives the armour plates in flight and collision tests.
func debris_position(i: int) -> Vector3:
	var t: float=m.elapsed
	var start:=Vector3(sin(4.3*i)*465,cos(i*2.14)*82.,130)
	var speed:=Vector3(cos(1.7*i)*64,sin(i*2.37)*31.,70+(i%7)*13)
	return ARENA+start+speed*t
