extends RefCounted
## Player one's Flint in Practice. Duel still owns reach, timing and damage.
const Book = preload("res://art/flint_cels/frames.gd")
const MOVES = {
	"lp":"Jab", "mp":"Cross", "hp":"Heavy", "throw":"Throw",
	"lk":"LowKick", "mk":"BodyKick", "hk":"HighKick",
	"cast":"Sun", "super":"Horizon", "rush":"Cinder", "rise":"Mast"
}
# Authored contact ticks. Resample startup and recovery independently so
# changes of strength can't move the contact off the first active tick.
const CONTACT = {
	"Jab":4, "Cross":7, "Heavy":11, "Throw":5, "LowKick":5, "BodyKick":8,
	"HighKick":13, "LowPunch":10, "Sweep":10, "Dive":8, "AirFist":8,
	"Sun":13, "Horizon":10, "Mast":6, "Cinder":10
}
var pages: Array[Texture2D] = []

func _init():
	for i in Book.PAGES:
		pages.append(load("res://art/flint_cels/flint_%02d.png"%i))

static func strike(a):
	if a.move=="ultimate": return "Heavy"
	if a.air:
		return "Dive" if a.move.ends_with("k") else "AirFist"
	if a.move!="throw" and a.height in [56,161]:
		return "Sweep" if a.move.ends_with("k") else "LowPunch"
	return MOVES[a.move]

static func resample(clip,age,a):
	var contact = CONTACT[clip]
	var last = Book.DATA[clip].size()-1
	if age<=a.start:
		return remap(age,0,a.start,0,contact)
	return remap(age,a.start,a.end-1,contact,last)

func sample(f,p,prev):
	var clip = "Guard"
	var frame = 0.0
	if not f.action.is_empty():
		clip = strike(f.action)
		frame = resample(clip,f.age,f.action)
	elif f.pose=="down":
		clip = "Stand"
		frame = f.age
	elif f.pose=="hurt":
		clip = "Fall" if f.fall else "Reel"
		frame = f.age
	elif f.pose=="guard" or (f.pose=="ready" and f.brace>0):
		clip = "Duck" if f.crouch else "Block"
		frame = 5 if f.pose=="guard" else roundi(5*f.brace)
	elif f.pose=="dash":
		clip = "Dash" if f.vx*f.dir>0 else "Retreat"
		frame = f.age
	elif not p.grounded:
		clip = "Jump"
		frame = (f.vy+21.6)/1.05-1
	elif p.landing>0:
		clip = "Land"
		frame = 10-p.landing
	elif f.blend>0:
		clip = "Duck"
		frame = f.blend*5
	elif p.gait_on:
		var stride = fposmod(p.phase*12,24)
		if not f.walk:
			# Pick the exit nearest the last planted foot. Each group has
			# four distinct drawings as the walk blend decays to zero.
			clip = "Plant"
			var exit = posmod(roundi(stride/3.0),8)
			frame = exit*4+clampi(3-floori(f.step_blend*4),0,3)
		elif f.step_blend<1 and (prev==null or not prev.gait_on or prev.clip in ["AdvanceIn","RetreatIn"]):
			clip = "AdvanceIn" if f.walk>0 else "RetreatIn"
			frame = clampi(ceili(f.step_blend*4)-1,0,3)
		else:
			clip = "Footwork"
			frame = stride
	elif prev!=null and prev.clip=="Guard":
		frame = (prev.cel_index+1)%Book.DATA.Guard.size()
	p.clip = clip
	p.cel_index = posmod(roundi(frame),24) if clip=="Footwork" else clampi(roundi(frame),0,Book.DATA[clip].size()-1)
	p.cel = Book.DATA[clip][p.cel_index]
	var r = p.cel
	# Projected landmarks baked from the same animated bones as the pixels.
	p.hip = Vector2(r[7],r[8])
	p.front = Vector2(r[9],r[10])
	p.rear = Vector2(r[11],r[12])
	p.far_hand = Vector2(r[13],r[14])
	p.near_hand = Vector2(r[15],r[16])
	match p.move:
		"cast", "super": p.tip = (p.near_hand+p.far_hand)*0.5
		"rush": p.tip = p.front+Vector2(26,-8)
		"rise": p.tip = p.near_hand

func follow_through(p,age):
	# Hit stop holds the gameplay pose. Only the crest, head and tails
	# finish moving. Both impact actions pin the hand or boot throughout.
	if p.elapsed!=0:
		return
	if p.clip=="Heavy":
		p.cel = Book.DATA.Impact[clampi(age,0,8)]
	elif p.clip=="HighKick":
		p.cel = Book.DATA.KickImpact[clampi(age,0,9)]

func paint(canvas,tr,p,tint):
	var r = p.cel
	canvas.draw_set_transform_matrix(tr)
	var size = Vector2(r[3],r[4])
	var dst = Rect2(-Vector2(r[5],r[6])/Book.SCALE,size/Book.SCALE)
	canvas.draw_texture_rect_region(pages[r[0]],dst,Rect2(Vector2(r[1],r[2]),size),tint)
	canvas.draw_set_transform_matrix(Transform2D.IDENTITY)
