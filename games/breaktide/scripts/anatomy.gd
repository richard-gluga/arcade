extends RefCounted
## Draw-space landmarks for one 60 Hz sample. No constraint feeds back into combat.
var waist: Vector2
var ribs: Vector2
var neck: Vector2
var head: Vector2
var chin: float
var pelvis: float
var chest: float
var rotation: float
var far_shoulder: Vector2
var shoulder: Vector2
var far_elbow: Vector2
var elbow: Vector2
var thigh: Vector2
var rear_thigh: Vector2
var knee: Vector2
var rear_knee: Vector2
var hem: Vector2
var sleeve: float
var scarf: Vector2

# Ease through extension instead of snapping straight at exactly twice the
# segment length. At foreshortened angles the pole controls which way to fold.
static func hinge(base: Vector2,end: Vector2,length: float,pole: Vector2,arm: bool) -> Vector2:
	var span = end-base
	var d = span.length()
	var remaining = length*length-d*d*0.25
	var cushion = length*8.0
	var bend = sqrt(0.5*(remaining+sqrt(remaining*remaining+cushion*cushion)))
	var side = span.orthogonal()/maxf(d,1.0)
	if arm:
		side = -side
	# The elbow can pass behind the shoulder in projection. A continuous
	# pole avoids a half-turn when the hand passes right across the chest.
	var amount = smoothstep(length*0.22,length*1.43,d)
	if arm and span.x<0:
		amount *= smoothstep(-105,0,span.x)
	var normal = pole.lerp(side,amount)
	return (base+end)*0.5+normal*bend

static func socket(at: Vector2,hand: Vector2) -> Vector2:
	var d = hand-at
	return at+d.normalized()*clampf((d.length()-129)*0.43,0,22)

func _init(p=null,prior=null):
	if p==null:
		return
	rotation = clampf(p.twist,-1.2,1.2)
	var deep_bend = smoothstep(0.84,1.36,absf(p.lean))
	pelvis = p.lean*(0.53+0.47*deep_bend)-p.flex*0.39+rotation*0.11
	chest = p.lean+p.flex*0.82
	waist = p.hip+Vector2(0,-45).rotated(p.lean-p.flex*0.55)
	ribs = waist+Vector2(0,-63).rotated(p.lean+p.flex*0.43)
	neck = ribs+Vector2(8,-38).rotated(chest)
	var sway = Vector2.ZERO
	var lag = Vector2.ZERO
	if prior!=null:
		var prev = prior.body
		var velocity = p.origin-prior.origin
		velocity.x *= p.dir
		var travel = velocity+p.hip-prior.hip
		var motion = velocity+neck-prev.neck
		sway = prev.scarf.lerp(-travel.limit_length(30)*1.9,0.24)
		lag = (prev.head-prev.neck).lerp(-motion.limit_length(31)*0.39,0.49)
	scarf = sway
	hem = sway*0.38+Vector2(-12*p.wind,0)
	head = neck+lag
	chin = p.lean*0.33+p.head_tilt-0.06+p.flex*0.18
	var turn = p.cross
	var lift = 4*rotation+3*p.flex+p.shoulder_roll
	shoulder = socket(ribs+Vector2(-34+turn,6-lift),p.near_hand)
	far_shoulder = socket(ribs+Vector2(31-turn*0.72,lift),p.far_hand)
	elbow = hinge(shoulder,p.near_hand,77,Vector2(-0.58,0.86),true)
	far_elbow = hinge(far_shoulder,p.far_hand,76,Vector2(0.23,0.92),true)
	sleeve = 1.0+0.09*(1.0-smoothstep(72,149,shoulder.distance_to(p.near_hand)))
	thigh = p.hip+Vector2(19+p.hip_open,-5-p.hip_open*0.55).rotated(pelvis)
	rear_thigh = p.hip+Vector2(-20-p.hip_open,-4+p.hip_open*0.55).rotated(pelvis)
	knee = hinge(thigh,p.front,110,Vector2(0.89,-0.42),false)
	# A tightly folded leg has several valid projections. Carry the knee
	# forward and above the hip as the heel tucks, even at zero ankle span.
	knee = knee.lerp(thigh+Vector2(86,-46-56*p.extension),p.knee_lift)
	rear_knee = hinge(rear_thigh,p.rear,110,Vector2(0.62,0.42),false)
	# Open the back hip into depth for the side-on guard and deep crouch.
	var spread = smoothstep(12,112,rear_thigh.x-p.rear.x)
	var mid = (rear_thigh+p.rear)*0.5
	rear_knee = mid+(rear_knee-mid)*(1-1.17*spread)
	# A jab and a high kick project towards the camera. At contact an
	# apparent short reach is a foreshortened straight limb, not a bent one.
	var extend = p.extension
	if extend>0:
		if p.high_leg:
			knee = knee.lerp(thigh.lerp(p.front,0.49),extend*0.96)
		else:
			var near = smoothstep(86,141,p.near_hand.x)
			var far = smoothstep(86,141,p.far_hand.x)
			if p.move=="lp":
				near = 0.0
			elif p.move in ["mp","hp"]:
				far = 0.0
			elif p.move=="throw":
				near = 0.0
				far = 0.0
			elbow = elbow.lerp(shoulder.lerp(p.near_hand,0.51),0.93*extend*near)
			far_elbow = far_elbow.lerp(far_shoulder.lerp(p.far_hand,0.51),0.93*extend*far)
	if prior!=null:
		# Only damp the bend. The tracked glove and boot always stay on target.
		var prev = prior.body
		elbow = elbow.lerp(carry(elbow,prev.elbow,shoulder,p.near_hand),1-extend)
		far_elbow = far_elbow.lerp(carry(far_elbow,prev.far_elbow,far_shoulder,p.far_hand),1-extend)
		knee = knee.lerp(carry(knee,prev.knee,thigh,p.front),1-extend)
		rear_knee = carry(rear_knee,prev.rear_knee,rear_thigh,p.rear)

	# Preserve a visible contour even when the elbow crosses the hand in
	# projection. Apply this after the temporal bend correction, never to the
	# contact point. The soft margin eases into the minimum apparent length.
	elbow = retain_length(elbow,shoulder,p.near_hand,28)
	far_elbow = retain_length(far_elbow,far_shoulder,p.far_hand,28)
	knee = retain_length(knee,thigh,p.front,40)
	rear_knee = retain_length(rear_knee,rear_thigh,p.rear,40)

static func retain_length(point: Vector2,start: Vector2,end: Vector2,minimum: float) -> Vector2:
	var first = point.distance_squared_to(start)
	var last = point.distance_squared_to(end)
	var closest = sqrt(minf(first,last))
	if closest>=minimum+12:
		return point
	var base = start if first<=last else end
	var other = end if first<=last else start
	var margin = minimum+pow(maxf(closest-minimum+12,0),2)/48.0
	var offset = point-base
	# Near a collapsed projection guide the bend around the side of the
	# wrist. Use the same screen side for both ends of the same limb.
	var side = (end-start).orthogonal().normalized()
	if side==Vector2.ZERO:
		side = Vector2.RIGHT
	if side.dot(offset)<0:
		side = -side
	offset += side*minimum*0.6*(1-smoothstep(0,minimum,closest))
	var direction = offset.normalized()
	var joint = base+direction*margin
	if joint.distance_squared_to(other)<margin*margin:
		var span = other-base
		joint = base+span*0.5+side*sqrt(maxf(0,margin*margin-span.length_squared()*0.25))
	return joint

static func carry(point: Vector2,last: Vector2,start: Vector2,end: Vector2) -> Vector2:
	var axis = (end-start).normalized()
	var drag = (last-point).slide(axis)
	var carried = point+drag.limit_length(65)*0.38
	return carried.lerp(last,smoothstep(35,120,point.distance_to(last))*0.27)
