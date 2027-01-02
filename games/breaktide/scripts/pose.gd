extends RefCounted
## A single frame of the articulated fighter. All points are in forward-facing
## character space. The simulation owns travel, attack windows and hit stop.
const StylePoses = preload("style_poses.gd")
const Duel = preload("duel.gd")
const R = preload("roster.gd")
var id: int
var tick: int
var origin: Vector2
var dir: int
var time: float
var pose: String
var move = ""
var tech = ""
var shaft = -1.16
var length = 196.0
const ArtPoses = preload("art_poses.gd")
var hip: Vector2
var rear: Vector2
var front: Vector2
var far_hand: Vector2
var near_hand: Vector2
var lean: float
var boot_angle: float
var rear_angle: float
var head_tilt: float
var high_leg: bool
var cross: float
var wind: float
var wave: float
var t: float
var pull = 0.0
var elapsed = 0
var projectile = false
var surge = false
var pulse = 0.0
enum Contact { NONE, FAR, NEAR, PALMS, RISING_FOOT, KICK, LEADING }
var anchor = Contact.NONE
var tip: Vector2

var phase = 0.0
var gait_on = false
var gait_dir = 0.0
var twist = 0.0
var flex = 0.0
var vertical_speed = 0.0
var landing = 0
var landing_force = 0.0
var grounded = false
const Anatomy = preload("anatomy.gd")
var body: Anatomy
var cel: Array = []
var clip = ""
var cel_index = 0
var extension = 0.0
# Angles are relative to the forearm. Shoulder and hip offsets are in
# character pixels and move opposing sides of the girdle in opposite directions.
var near_wrist = 0.0
var far_wrist = 0.0
var shoulder_roll = 0.0
var hip_open = 0.0
var knee_lift = 0.0
var impact_sway = 0.0
var blending = false
const Mako = preload("mako.gd")
var keyed = false
var key_exit = 0

func _init(f,clock: float,frame_tick: int=0,prev=null,mako_keys=false):
	id = f.id
	dir = f.dir
	origin = Vector2(f.x,f.y)
	time = clock
	tick = frame_tick
	var beat = clock*[5.6,4.7,4.3,5.4,6.7,4.1,5.2,3.2,4.1,8.5,3.1,4.5,3.6,6.1,7.8,3.8,3.4,5.2,7.3][id]
	var spring = 0.64 if id in [R.ROOK,R.BRASS,R.CRAG,R.REGENT] else 1.0
	wave = sin(beat)*0.76+0.24*sin(beat*2.0-0.68)
	var rock = sin(beat*0.5-0.3)
	var breath = cos(beat-0.45)
	grounded = f.y>=0
	vertical_speed = f.vy
	hip = Vector2(-6+wave*5,-186+wave*6+[0,7,-16,13,-5,8,-8,-18,-2,5,13,17,-21,3,6,-22,-4,10,2][id])
	rear = Vector2(-119,-29)
	front = Vector2(96,-29)
	lean = [0.17,0.05,0.22,0.37,0.08,0.30,0.10,0.18,-0.04,0.29,0.03,0.41,-0.02,0.28,0.16,0.34,-0.08,0.12,0.24][id]+wave*0.04
	far_hand = Vector2(138+wave*7,-308+wave*10)
	near_hand = Vector2(45+wave*6,-265+wave*4)
	match id:
		1:
			far_hand += Vector2(25,58)
			near_hand += Vector2(-67,45)
			front.x += 17
		2:
			far_hand += Vector2(6,-22)
			near_hand += Vector2(21,-6)
		3:
			near_hand = Vector2(-108,-177+wave*10)
			far_hand.y += 78
			rear.x -= 31
		4:
			near_hand += Vector2(-79,81)
			front += Vector2(-21,-23+wave*22)
			far_hand.y += 39
		5:
			far_hand += Vector2(13,46)
			near_hand += Vector2(-22,32)
		R.MAKO:
			far_hand = Vector2(159+wave*8,-258+wave*12)
			near_hand = Vector2(-52,-183+wave*9)
			front.x += 16
		R.BRASS:
			far_hand = Vector2(166,-277+wave*8)
			near_hand = Vector2(35,-205+wave*11)
			rear.x -= 7
			front.x += 29
		R.PEONY:
			far_hand = Vector2(138,-243+wave*16)
			near_hand = Vector2(-102,-309-wave*22)
			front.x -= 17
			rear.x += 31
		R.VOLT:
			var bob = sin(time*12)
			hip.x += 10*bob
			near_hand = Vector2(52+9*bob,-278+wave*9)
			far_hand = Vector2(137-7*bob,-338-wave*9)
			rear.x += 16
		R.SUMI:
			far_hand = Vector2(161,-206+wave*12)
			near_hand = Vector2(4,-202-wave*12)
			front.x += 29
			rear.x -= 18
		R.ZEPH:
			near_hand = Vector2(-102,-172+wave*13)
			far_hand = Vector2(153,-306-wave*7)
			front.y -= 19+14*wave
		R.CORAL:
			hip.x += wave*11
			near_hand = Vector2(61,-295+wave*17)
			far_hand = Vector2(152,-268-wave*18)
			rear.x += 14
		R.LUMA:
			near_hand = Vector2(-100,-252+wave*17)
			far_hand = Vector2(133,-201-wave*19)
			front.x += 23
			rear.x += 37
		R.BRIAR:
			near_hand = Vector2(-66,-144-wave*10)
			far_hand = Vector2(168,-237+wave*9)
			rear.x -= 16
			front.x += 20
		R.HEX:
			near_hand = Vector2(38,-186-wave*9)
			far_hand = Vector2(100+wave*17,-353)
			front.x += 14
		R.CRAG:
			front.x += 37
			far_hand = Vector2(168,-230+wave*8)
			near_hand = Vector2(-26,-171-wave*10)
		R.REGENT:
			far_hand = Vector2(163+wave*8,-273+wave*6)
			near_hand = Vector2(-74,-177+wave*10)
			front.x += 28
			rear.x -= 6
		R.TAIGA:
			far_hand = Vector2(177,-211+wave*16)
			near_hand = Vector2(-94,-142-wave*12)
			front.x += 31
			rear.x -= 14
	boot_angle = 0.0
	rear_angle = 0.0
	wind = f.wind
	pose = f.pose
	t = f.power
	var a = f.action
	head_tilt = 0.0
	high_leg = false
	cross = 0.0
	var bent = smoothstep(0,1,f.blend)
	# Hips lead the ribs. The guard circles on a different beat to the chin.
	var breathe = spring*(1.0-bent*0.69)*(1.0-t*0.87)
	hip += Vector2(11*rock,5*wave-4*breath)*breathe
	lean += (0.047*breath-0.075*rock)*breathe
	twist = (0.16*rock+0.108*breath)*breathe
	flex = 0.072*sin(beat-0.74)*breathe
	head_tilt = (-0.055*breath+0.036*wave)*breathe
	far_hand += Vector2(9*breath+7*rock,7*wave+9*rock)*breathe
	near_hand += Vector2(-12*breath+5*rock,12*wave-8*rock)*breathe
	# The gloves circle independently as weight changes feet. The heavy
	# guards stay compact, the lighter fighters probe with the lead hand.
	var probe = sin(beat-1.1)*breathe
	far_hand += Vector2(15*probe,-9*breath*breathe)
	near_hand += Vector2(-8*probe,7*wave*breathe)
	near_wrist = 0.18*probe
	far_wrist = -0.21*breath*breathe
	shoulder_roll = 5*probe
	hip_open = -4*rock*breathe
	if id==R.REGENT:
		near_hand = Vector2(88+6*rock,-170+8*wave)
		far_hand = Vector2(124,-265+7*wave)
	if id==R.SUMI:
		near_hand += Vector2(77,25)
	var custom = not f.grip and not f.carried and mako_keys and id==R.MAKO and Mako.applies(f) and not (pose=="ready" and f.brace>0)
	if mako_keys and id==R.MAKO and not custom:
		Mako.guard(self)
	if f.step_blend>0 and not custom:
		footwork(f,prev)
	if not custom and pose in ["ready","dash","attack"] and not (mako_keys and id==R.MAKO):
		StylePoses.carry(self,f)
	if f.y<0:
		airborne(f)
		StylePoses.flight(self,smoothstep(0,128,-f.y)*(1-t))
	elif prev!=null:
		if not prev.grounded:
			landing = 10
			landing_force = clampf(prev.vertical_speed/17.0,0.52,1.0)
		elif prev.landing>0:
			landing = prev.landing-1
			landing_force = prev.landing_force
		if landing>0 and pose!="down":
			var land = (1.0-t)*landing_force
			var squash = (1-smoothstep(8,11,landing))*smoothstep(1,8,landing)*land
			hip.y += 36*squash
			lean += 0.19*squash
			flex += 0.14*squash
			shoulder_roll -= 9*squash
			near_wrist += 0.29*squash
			far_wrist -= 0.23*squash
			near_hand += Vector2(-24,40)*squash
			far_hand += Vector2(18,28)*squash
	if bent:
		hip += Vector2(-21,95)*bent
		rear.x += 32*bent
		lean += 0.29*bent
		flex += 0.19*bent
		far_hand = far_hand.lerp(Vector2(151,-158),bent)
		near_hand = near_hand.lerp(Vector2(20,-147),bent)
	if not a.is_empty():
		move = a.move
		elapsed = f.age-a.start
		var windup = minf(1,float(f.age)/a.start)
		pull = smoothstep(0,0.55,windup)*(1-smoothstep(0.55,1,windup))
		pull *= minf(1.0,a.start/8.0)
		hip += Vector2(-19,17)*pull
		lean -= 0.15*pull
		near_hand += Vector2(-38,36)*pull
		far_hand += Vector2(-16,19)*pull
		wind = maxf(wind,t)
	if custom:
		Mako.draw_pose(self,f,prev)
		return
	match pose:
		"cast","super","rush","rise":
			surge = pose=="super"
			projectile = a.projectile
			if a.tech and a.tech!="classic":
				ArtPoses.apply(self,f)
			elif projectile:
				cast(a)
			elif pose=="rise":
				if id in Duel.Styles.PLANTED:
					StylePoses.planted_rise(self)
				else:
					rise()
			else:
				rush(a)
		"attack":
			if a.tech and a.tech!="classic":
				ArtPoses.apply(self,f)
			elif a.signature:
				StylePoses.apply(self,f)
			else:
				normal(f,a)
				StylePoses.basic(self,f)
		"dash":
			dash(f)
		"ready","guard":
			# Bring the leading forearm up before contact. Recoil is separate
			# so changing height never requires waiting for the pose to finish.
			var give = 1.0-smoothstep(0,6,f.age) if pose=="guard" else 0.0
			var brace = maxf(f.brace,give)
			if brace>0:
				twist -= 0.48*brace
				near_wrist -= 0.32*brace
				far_wrist += 0.28*brace
				shoulder_roll += 11*brace
				hip += Vector2(-11,8)*brace+Vector2(-13,11)*give
				lean = lerpf(lean,0.07+bent*0.36-give*0.21,brace)
				head_tilt += 0.13*brace
				var shield = hip+Vector2(99+bent*31-give*14,-143+bent*69)
				near_hand = near_hand.lerp(shield+Vector2(-28,-15),brace)
				far_hand = far_hand.lerp(shield+Vector2(27,19+bent*13),brace)
		"hurt":
			var recoil = smoothstep(0,10,f.stun)
			var shock = recoil*(1.0-smoothstep(0,8,f.age))
			var whip = sin(PI*clampf(f.age/9.0,0,1))*recoil
			flex = -0.24*shock+0.2*whip
			twist = -0.82*shock+0.42*whip
			shoulder_roll += 16*shock-11*whip
			near_wrist += 0.36*whip-0.25*shock
			far_wrist += 0.34*shock-0.23*whip
			hip += Vector2(-21,9)*shock
			lean = lerpf(lean,-0.39-0.29*shock,recoil)
			head_tilt = -0.29*(shock+recoil)
			near_hand = near_hand.lerp(Vector2(-107-19*whip,-169-69*whip),recoil)
			far_hand = far_hand.lerp(Vector2(111-75*whip,-214+41*whip),recoil)
			if f.impact_height<205:
				# Fold around a body blow, or lift the leading leg off a low kick.
				lean += recoil*0.74
				head_tilt += recoil*0.59
				front += Vector2(-37,-58)*shock
				near_hand = near_hand.lerp(hip+Vector2(45,-32),recoil)
			elif f.impact_height>282:
				near_hand.y -= 59*shock
				hip.y -= 25*shock
			if f.fall:
				var turn = smoothstep(0,14,f.age)
				lean = lerpf(-0.68,-1.4,turn)
				front = front.lerp(Vector2(181,-173),turn)
				rear = rear.lerp(Vector2(95,-74),turn)
				near_hand.x -= 88*turn
				far_hand.x -= 131*turn
				var impact = smoothstep(2,13,f.vy)
				hip.y += impact*133
				front.y += 115*impact
				rear.y += 38*impact
				far_hand = far_hand.lerp(Vector2(-154,-62),impact)
				near_hand = near_hand.lerp(Vector2(-67,-57),impact)
				boot_angle = -1.04*turn
				flex *= 1.0-turn
			elif not f.carried:
				hip.x -= f.force*19*whip
				lean += f.force*(0.22*whip-0.19*shock)
				rear.x -= 37*f.force*whip
				front.y -= 16*shock*f.force
		"down":
			knockdown(f)
			if f.roll:
				var gather = sin(PI*f.stun/10.0)
				hip.y += 52*gather
				front += Vector2(-46,-46)*gather
				flex += 0.65*gather
				lean += 0.43*gather
		"win":
			preload("rivals.gd").celebrate(self,f)

	if f.salute:
		preload("rivals.gd").salute(self,f)
	if f.grip or f.carried:
		Duel.Grapple.pose(self,f)
	elif not a.is_empty() and a.strength==2 and grounded and not a.air and move!="throw":
		var mass = 1.6 if id in [R.ROOK,R.CRAG,R.BRASS,R.REGENT] else 0.83
		var settle = sin(PI*clampf(float(elapsed-a.active)/(a.end-a.start-a.active),0,1))
		hip += Vector2(-10,14)*pull*mass+Vector2(11,9)*settle*mass
		head_tilt += mass*(0.16*pull-0.11*settle)
		shoulder_roll += mass*(-8*pull-7*settle)
		rear_angle -= 0.19*settle
	if prev!=null:
		transition(f,prev)
		if prev.keyed or prev.key_exit>0:
			Mako.release(self,prev,f)
	if grounded:
		# Keep a rolling heel above the ground even on the largest boot.
		front.y = minf(front.y,sole(boot_angle))
		rear.y = minf(rear.y,sole(rear_angle))
	# Attach the lights after blending so a cancel never leaves a glow
	# at the unblended wrist or boot.
	match anchor:
		Contact.FAR: tip = far_hand
		Contact.NEAR: tip = near_hand
		Contact.PALMS: tip = (far_hand+near_hand)*0.5
		Contact.RISING_FOOT: tip = front+Vector2(21,-31)
		Contact.KICK: tip = front+Vector2(31,-9)
		Contact.LEADING: tip = near_hand if near_hand.x>=far_hand.x else far_hand
	body = Anatomy.new(self,prev)
	if key_exit:
		Mako.ease_joints(body,prev.body,key_exit*0.2)

static func sole(angle):
	return -maxf(26.0*cos(angle)-29*sin(angle),28*cos(angle)+51*sin(angle))

func transition(f,prev):
	# Both arms and the support leg carry a signature's silhouette. Its
	# passing poses already interpolate both sides of each contact.
	if (tech or Duel.Styles.signature(f)) and extension>=1.0:
		return
	# Overlap the chest and the balance arm with fast changes of guard.
	# The attacking hand and foot remain locked to their authored paths.
	var travel = (hip-prev.hip).length()
	var drag = 0.48*smoothstep(6,42,travel)
	hip = hip.lerp(prev.hip,drag)
	lean = lerpf(lean,prev.lean,0.36*smoothstep(0.04,0.41,absf(lean-prev.lean)))
	flex = lerpf(flex,prev.flex,0.21)
	var lag = 0.3*(1-extension)
	near_wrist = lerpf(near_wrist,prev.near_wrist,lag)
	far_wrist = lerpf(far_wrist,prev.far_wrist,lag)
	shoulder_roll = lerpf(shoulder_roll,prev.shoulder_roll,lag)
	hip_open = lerpf(hip_open,prev.hip_open,lag)
	if pose=="ready" or (pose=="attack" and (high_leg or move=="lp")):
		near_hand = near_hand.lerp(prev.near_hand,0.56*smoothstep(14,79,near_hand.distance_to(prev.near_hand)))
	if pose=="ready" or (pose=="attack" and move not in ["lp","throw"]):
		far_hand = far_hand.lerp(prev.far_hand,0.56*smoothstep(14,79,far_hand.distance_to(prev.far_hand)))
	if not f.action.is_empty() and f.age<f.action.start:
		var exit = minf(5,f.action.start)
		if f.age<exit and ((f.age==0 and prev.pose!="ready") or prev.blending):
			blending = true
			bridge(prev,0.86*(1-smoothstep(0,exit,f.age)))
	elif pose in ["guard","hurt"] and f.age<3:
		# Read impact immediately, then let the rest of the body catch up.
		var ratio = 0.43 if pose=="hurt" else 0.56
		bridge(prev,ratio*(1-smoothstep(0,3,f.age)))
	elif pose=="ready" and f.age<5 and (prev.pose!="ready" or prev.blending):
		blending = true
		bridge(prev,0.69*(1-smoothstep(0,5,f.age)))
	elif pose=="win" and (prev.pose!="win" or prev.blending):
		blending = prev.near_hand.distance_to(near_hand)>5
		bridge(prev,0.74)

# Each step spans two shifts of support. During stance the ankle travels one
# local pixel back for each pixel the body advances. Only the free foot swings.
func footwork(f,prev):
	var step = f.step_blend
	var distance = float(Duel.Styles.BOOK[id].stride)
	if prev!=null and prev.gait_on and not prev.keyed:
		phase = prev.phase
	if f.walk:
		var travel = (origin.x-prev.origin.x)*dir if prev!=null else 0.0
		if prev==null or not prev.gait_on or prev.keyed:
			phase = 0.5 if f.walk>0 else 1.5
		phase = fposmod(phase+travel/distance,2.0)
	gait_on = step>0
	front.y = -29.0 if f.walk else lerpf(front.y,-29,step)
	var s = phase if phase<1.0 else phase-1.0
	var air = sin(PI*s)
	var lift = air*air*step
	var x1 = distance*(2*smoothstep(0,1,s)-s-0.5)
	var x2 = distance*(0.5-s)
	var w = 1.0 if f.walk else smoothstep(0,1,step)
	var swing = Vector2(x1*w,-lift*(34+13*(1-s)))
	var plant = Vector2(x2*w,0)
	front += swing if phase<1 else plant
	rear += plant if phase<1 else swing
	var roll = lift*(0.28-0.57*s)
	if phase<1:
		boot_angle = roll
	else:
		rear_angle = roll
	if not f.walk:
		# A last short shuffle under the hips as the walk button is released.
		var tap = sin(PI*step)*17
		front.y -= tap if phase<1 else 0.0
		rear.y -= tap if phase>=1 else 0.0
	var shift = sin(PI*phase)
	var float_up = sin(PI*s)
	gait_dir = f.walk if f.walk else (prev.gait_dir if prev!=null else 0.0)
	var counter = step*cos(PI*phase-0.65)
	hip += Vector2(shift*17+gait_dir*6,9-21*float_up)*step
	hip_open -= 8*counter
	shoulder_roll += 9*counter
	near_wrist += 0.19*shift*step
	far_wrist -= 0.16*counter
	head_tilt -= 0.085*shift*step
	lean += step*(0.12*gait_dir-0.087*shift)
	twist += 0.34*step*cos(PI*phase-0.6)
	flex += 0.09*step*sin(PI*phase-0.8)
	near_hand += step*Vector2(31*cos(PI*phase-0.44),17*shift-8*float_up)
	far_hand += step*Vector2(-22*cos(PI*phase-0.58),-12*shift-9*float_up)

func airborne(f):
	# Compress as the feet leave, fold into the apex, reach down before landing.
	var up = smoothstep(0,118,-f.y)
	var climb = smoothstep(-2,19,-f.vy)
	var drop = smoothstep(-4,17,f.vy)
	var reach = smoothstep(0,80,-f.y)
	var apex = 1.0-climb-drop
	hip += Vector2(9*climb-14*drop,13*apex-6*climb)*up
	front = front.lerp(Vector2(91-47*apex,-128-72*climb-58*apex+75*drop),up)
	rear = rear.lerp(Vector2(-84-52*climb,-68-89*apex-28*drop),reach)
	rear_angle = (0.48+0.56*climb)*up
	boot_angle = (-0.29*climb+0.55*apex+0.32*drop)*up
	lean += (0.31*apex+0.3*drop-0.17*climb)*up
	flex += up*(0.21*apex-0.13*climb)
	twist += (climb-drop)*0.65*up
	shoulder_roll += (16*drop-19*climb)*up
	hip_open += (10*apex-7*drop)*up
	knee_lift = (0.63*apex+0.52*climb)*up
	near_wrist += (0.32*climb-0.18*drop)*up
	far_wrist += (0.32*drop-0.17*climb)*up
	head_tilt += (0.31*climb-0.20*drop)*up
	far_hand = far_hand.lerp(Vector2(105+51*drop,-350+112*drop),up*0.81)
	near_hand = near_hand.lerp(Vector2(-86+136*drop,-192-132*apex-59*drop),up*0.85)

# Long movements have a push, flight and a braking step, in either direction.
func dash(f):
	var age = float(f.age)
	var drive = smoothstep(-1,4,age)*(1-smoothstep(6,11,age))
	var reach = smoothstep(0,6,age)*(1-smoothstep(7,11,age))
	var push = sin(PI*clampf((age+1)/5,0,1))
	var brake = sin(PI*clampf((age-6)/5,0,1))
	var heading = signf(f.vx*f.dir)
	hip += Vector2((18*drive-22*brake)*heading,25*push-8*drive+30*brake)
	lean += (0.58*drive-0.15*brake)*heading
	head_tilt -= drive*0.21*heading
	flex += 0.14*(push-brake)
	twist += (0.5*push-0.45*reach)*heading
	near_hand = near_hand.lerp(Vector2(-138,-174),drive)
	far_hand = far_hand.lerp(Vector2(148,-219),reach)
	front += Vector2(-43*push+39*reach,-56*push-9*drive)
	rear += Vector2(-43*drive+42*brake,-19*drive-35*brake)
	shoulder_roll += (11*brake-13*drive)*heading
	near_wrist += 0.29*drive
	far_wrist -= 0.2*reach
	rear_angle += 0.47*drive
	boot_angle -= 0.25*reach

func knockdown(f):
	# Back hits first, knees carry over and the palm plants for the get-up.
	var recovery = smoothstep(0,16,f.stun)
	var roll = smoothstep(7,16,f.stun)
	var bounce = sin(PI*clampf(f.age/8.0,0,1))
	var tuck = sin(PI*recovery)
	hip = hip.lerp(Vector2(-17,-47-17*bounce),recovery)+Vector2(-15,54)*tuck
	lean = lerpf(lean,-1.45,roll)+0.51*tuck
	flex += 0.32*tuck+0.15*bounce
	head_tilt += -0.48*roll+0.29*tuck
	front = front.lerp(Vector2(180,-35-38*bounce),recovery)+Vector2(-82,-19)*tuck
	rear = rear.lerp(Vector2(105,-28-22*bounce),roll)
	far_hand = far_hand.lerp(Vector2(-166,-39-12*bounce),recovery)
	near_hand = near_hand.lerp(Vector2(-68,-28),smoothstep(0,7,f.stun))
	boot_angle = -1.02*roll
	rear_angle = -0.48*roll

# The belt starts the turn, the shoulder overtakes it, then the limb snaps.
# Sample contact in combat time, so even a three-tick jab arrives exactly on cue.
func normal(f,a):
	var strength = a.strength
	var heavy = strength==2
	var u = clampf(1.0+float(elapsed)/a.start,0,1)
	var back = clampf(float(elapsed-a.active)/(a.end-a.active-a.start),0,1)
	var load_up = smoothstep(0.0,0.46,u)*(1-smoothstep(0.46,0.86,u))
	var push = smoothstep(0.32,0.96,u)*(1-smoothstep(0.07,0.88,back))
	var turn = smoothstep(0.49,1,u)*(1-smoothstep(0,0.69,back))
	var striking = minf(5,a.start)
	var snap = smoothstep(-striking,0,elapsed)*(1-smoothstep(0,0.54,back))
	var follow = smoothstep(0,a.active+1,elapsed)*(1-smoothstep(0.1,0.65,back))
	var settle = sin(PI*smoothstep(0.37,1.0,back))
	var target = Vector2(a.reach,-a.height)
	extension = snap
	var drive = [1.02,0.83,1.14,1.18,0.94,1.13,1.03,1.17,0.86,1.19,0.76,1.1,1.09,0.95,1.16,1.21,0.79,1.02,1.11][id]
	if move=="throw":
		var lift = smoothstep(0,6,elapsed)*float(f.connected)
		var heave = lift*push
		hip += Vector2(41,39)*push+Vector2(10,-67)*heave
		lean += 0.56*turn-0.96*heave
		flex += 0.22*turn-0.39*heave
		twist += 0.83*heave
		front.x += 35*push
		near_hand = near_hand.lerp(target+Vector2(10,36),t)+Vector2(70,-125)*heave
		far_hand = far_hand.lerp(target+Vector2(28,-23),t)+Vector2(37,-98)*heave
		shoulder_roll += 17*turn-34*heave
		near_wrist += 0.36*turn-0.56*heave
		far_wrist -= 0.42*turn-0.32*heave
		cross = 52*turn
		head_tilt = -0.28*heave
		return
	if move.ends_with("k"):
		high_leg = true
		var sweep = f.low
		# The knee stays high on the return. The heel comes back under it
		# before the leg descends, following a different path to the strike.
		var fold = smoothstep(0.04,0.59,u)*(1-smoothstep(0.36,0.94,back))
		var arc = sin(PI*snap)
		# Open the hip before the shin unfolds. Keep the heel underneath
		# the knee on the way out and sweep it back in a higher arc.
		var chamber = Vector2(39,-128-16*strength)
		var recoil = arc if elapsed>0 else 0.0
		hip_open += (8*load_up+15*turn-7*settle)*drive
		shoulder_roll += 13*turn-11*load_up-8*settle
		near_wrist += 0.36*turn-0.23*load_up-0.3*follow
		far_wrist -= 0.25*turn-0.23*settle
		if not sweep:
			knee_lift = fold*(1-snap)
			hip += Vector2(-14,7)*load_up
			hip.y -= 9*turn
			front.y -= 12*load_up
		if sweep:
			chamber = Vector2(64,-68)
		elif a.air:
			chamber = Vector2(75,-147)
		front = front.lerp(chamber+Vector2(7,-18)*follow,fold)
		front = front.lerp(target-Vector2(36,4),snap)
		if sweep:
			front.y += 13*arc-28*recoil
		else:
			front += Vector2(17,14 if heavy else -10)*arc+Vector2(-21,-21)*recoil
		front.y += (14 if heavy else -10)*follow
		front.y -= 23*load_up
		hip += Vector2(19 if sweep else 4,12 if sweep else -23)*push+Vector2(-14,11)*settle
		lean -= (0.27+a.height*0.0015)*turn
		flex += 0.26*load_up-0.18*turn+0.17*follow
		twist -= (0.48+0.19*strength)*turn-0.34*load_up
		head_tilt += 0.22*turn-0.09*settle
		boot_angle = (-0.16 if sweep else -0.36-0.22*strength)*snap+0.26*fold*(1-snap)
		boot_angle += 0.34*load_up+0.23*recoil
		var support = Vector2(-80,-29)
		if sweep:
			support = Vector2(-116,-29)
			lean -= 0.42*turn
			rear_angle = -0.2*turn
		elif a.air:
			support = Vector2(-124,-155)
			lean += turn*0.28
			boot_angle = lerpf(boot_angle,0.38,turn)
		else:
			rear_angle = 0.33*push
		rear = rear.lerp(support,push)
		near_hand = near_hand.lerp(hip+Vector2(-151*drive,-91+22*strength),turn)
		near_hand += Vector2(-8,-63)*follow+Vector2(43,-27)*settle
		far_hand = far_hand.lerp(hip+Vector2(83,-128),push)
		far_hand.x += 16*settle
	else:
		var jab = move=="lp"
		var hook = move=="mp"
		var level = 0.43 if jab else (0.78 if hook else 1.0)
		var shift = (9+10*strength)*drive
		var reach = target-Vector2(14,0)
		var side = -1.0 if jab else 1.0
		var arc = sin(PI*snap)
		var recoil = arc if elapsed>0 else 0.0
		hip_open += side*level*(9*load_up-7*push+4*settle)
		shoulder_roll += side*level*(7*turn-21*load_up-5*follow)
		var wrist = 0.39*load_up-0.18*turn+0.22*follow-0.26*recoil
		if jab:
			far_wrist += wrist
			near_wrist -= 0.26*push
		else:
			near_wrist += wrist*(-1.0 if hook else 1.0)
			far_wrist += 0.27*load_up-0.32*push
		hip += Vector2(shift+14*level,4-10*level)*push+Vector2(-27,31)*level*load_up
		hip += Vector2(-13,11)*level*settle
		lean += level*(0.26*turn-0.14*load_up+0.08*follow-0.1*settle)
		flex += level*(0.26*turn-0.21*load_up-0.14*follow)
		twist += (-0.76 if jab else 1.0)*(turn-0.76*load_up-0.21*settle)
		head_tilt -= 0.28*turn+0.09*follow-0.15*load_up-0.09*settle
		if not a.air:
			front.x += 16*push
			front.y -= 14*load_up
			# Pivot about the ball of the back foot, using the toe in sole().
			rear_angle += 0.54*level*push
			rear.x += 51*(1-cos(rear_angle))+28*sin(rear_angle)
			front.y -= 9*settle
		else:
			lean += 0.24*turn
			rear += Vector2(-27,34)*turn
			front.y -= 41*push
		if jab:
			far_hand = far_hand.lerp(reach,snap)
			far_hand.y += 30*recoil-18*arc
			near_hand = near_hand.lerp(hip+Vector2(52,-107),push)
			cross = -12*turn
		else:
			cross = (39 if heavy else 34)*turn-17*load_up
			# Bring a trailing guard in to the ribs before driving forward.
			# Keep the fist tucked through the turn even for an open stance.
			var gather = smoothstep(0.0,0.43,u)*(1-smoothstep(0.45,0.94,back))
			var tuck = Vector2(-12,-81 if heavy else -47)
			tuck += Vector2(71,-37)*smoothstep(0,0.49,back)
			near_hand = near_hand.lerp(hip+tuck,gather)
			near_hand = near_hand.lerp(reach,snap)
			# Hooks roll up under the guard. Crosses return underneath it.
			near_hand.y += (57 if hook else -16)*arc+(-88 if hook else 54)*recoil
			near_hand.y += (-24 if hook else 19)*follow
			far_hand = far_hand.lerp(hip+Vector2(73,-122 if heavy else -148),push)
			far_hand += Vector2(31,-15)*settle
	if a.air:
		head_tilt += 0.19*turn

func bridge(prev,weight: float):
	hip = hip.lerp(prev.hip,weight)
	front = front.lerp(prev.front,weight)
	rear = rear.lerp(prev.rear,weight)
	far_hand = far_hand.lerp(prev.far_hand,weight)
	near_hand = near_hand.lerp(prev.near_hand,weight)
	lean = lerpf(lean,prev.lean,weight)
	boot_angle = lerpf(boot_angle,prev.boot_angle,weight)
	rear_angle = lerpf(rear_angle,prev.rear_angle,weight)
	cross = lerpf(cross,prev.cross,weight)
	head_tilt = lerpf(head_tilt,prev.head_tilt,weight)
	wind = lerpf(wind,prev.wind,weight)
	extension = lerpf(extension,prev.extension,weight)
	twist = lerpf(twist,prev.twist,weight)
	flex = lerpf(flex,prev.flex,weight)
	near_wrist = lerpf(near_wrist,prev.near_wrist,weight)
	far_wrist = lerpf(far_wrist,prev.far_wrist,weight)
	shoulder_roll = lerpf(shoulder_roll,prev.shoulder_roll,weight)
	hip_open = lerpf(hip_open,prev.hip_open,weight)
	knee_lift = lerpf(knee_lift,prev.knee_lift,weight)

# Gather energy between the hands or along the throwing arm. The hand reaches
# the live projectile origin at release, followed by a short recoil.
func cast(a):
	extension = t
	var release = smoothstep(-5,0,elapsed)
	var gather = smoothstep(0,0.53,1+float(elapsed)/a.start)*(1-release)
	var kickback = sin(PI*clampf(elapsed/9.0,0,1))
	var turn = smoothstep(-7,-1,elapsed)*t
	twist += (0.72*gather-0.89*turn if id in [R.MAKO,R.SUMI,R.PEONY] else 0.69*turn-0.52*gather)
	flex += 0.31*gather+0.24*turn-0.35*kickback
	rear_angle += 0.26*turn
	rear.y -= 11*turn
	front.y -= 17*gather
	var y = -R.DATA[id].shot.height
	var low = id in [R.TAIGA,R.BRASS]
	var single = id in [R.MAKO,R.PEONY,R.SUMI]
	var spread = 24
	shoulder_roll += (-16 if single else 9)*turn+12*gather-9*kickback
	far_wrist += 0.34*gather-0.29*turn+0.27*kickback
	near_wrist += -0.29*gather+0.26*turn-0.23*kickback
	hip_open += 8*gather-9*turn
	var cradle = Vector2(64,-191 if low else -231)
	var aim = Vector2(203,y)
	hip += Vector2(42,73 if low else 18)*t
	hip.y += 24*gather if surge else 8*gather
	lean += t*(0.48 if low else 0.26)-0.19*kickback
	near_hand = near_hand.lerp(cradle+Vector2(-17,spread),gather)
	far_hand = far_hand.lerp(cradle+Vector2(16,-spread),gather)
	if id==R.MAKO:
		far_hand += Vector2(-130,-114)*gather
		lean -= 0.27*gather
	elif id==R.PEONY:
		near_hand = near_hand.lerp(Vector2(3,-294),gather)
	elif id==R.SUMI:
		lean -= 0.31*t
		far_hand += Vector2(-17,-106)*gather
	elif id==R.TAIGA:
		near_hand += Vector2(-59,-17)*gather
	far_hand = far_hand.lerp(aim+Vector2(3,0 if single else -spread),t)
	if single:
		var off = Vector2(-103,-181)
		match id:
			R.PEONY: off = Vector2(-127,-338)
			R.SUMI: off = Vector2(-112,-234)
		near_hand = near_hand.lerp(off,t)
	else:
		near_hand = near_hand.lerp(aim+Vector2(-9,spread),t)
		cross = 49*t
	if surge:
		front.x += 36*t
		hip.x += 12*t
		lean += 0.09*t
		rear_angle = 0.25*t
	var recoil = Vector2(-30,-21)*kickback
	far_hand += recoil
	near_hand += recoil*0.62
	var unwind = sin(PI*clampf(float(elapsed-a.active)/(a.end-a.start-a.active),0,1))
	far_hand += Vector2(-22,-46 if single else 24)*unwind
	near_hand += Vector2(-17,39 if single else -34)*unwind
	twist -= 0.48*unwind
	lean -= 0.14*unwind
	head_tilt -= t*0.12
	anchor = Contact.FAR if single else Contact.PALMS

func rise():
	var climb = smoothstep(-1,8,elapsed)
	var spin = sin(clampf(elapsed/12.0,0,1)*PI)
	var corkscrew = sin(PI*clampf((elapsed+1)/16.0,0,1))
	twist += 0.74*t-0.74*pull-1.2*corkscrew
	shoulder_roll += 19*t-14*pull-18*corkscrew
	near_wrist += 0.32*pull-0.24*t+0.27*spin
	far_wrist -= 0.31*spin
	hip_open += 10*t-14*spin
	flex += 0.42*pull-0.36*t+0.27*corkscrew
	hip += Vector2(18,-17)*t+Vector2(-3,38)*pull
	lean += 0.32*pull-0.31*t
	head_tilt = -0.27*t
	front = front.lerp(Vector2(87,-145),t)
	rear = rear.lerp(Vector2(-71,-40-climb*71),t)
	rear_angle = 0.77*t
	near_hand += Vector2(-22,55)*pull
	far_hand = far_hand.lerp(Vector2(92,-223),t)
	high_leg = id in [R.RILL,R.KITE,R.MAKO,R.PEONY,R.ZEPH,R.BRIAR,R.LUMA]
	if high_leg:
		front = front.lerp(Vector2(47,-142),pull)
		extension = t*climb
		knee_lift = pull*(1-t)
		var leg = Vector2(154-50*climb,-285-100*climb)
		match id:
			R.ZEPH:
				leg.x += 36*spin
				rear.x -= 77*climb
			R.LUMA:
				leg.y -= 47*spin
				far_hand.x += 51*t
			R.BRIAR:
				leg.x -= 43*climb
				rear.y += 54*climb
			R.RILL:
				leg.x += spin*21
				rear.x -= 46*spin
			R.KITE:
				leg.y -= 25*climb
				rear.y -= 107*spin
			R.MAKO:
				leg.x += 38
				lean -= 0.32*spin
				rear.x -= 61*spin
			R.PEONY:
				leg.x -= 38*climb
				far_hand.x += 47*t
		front = front.lerp(leg,t)
		boot_angle = -(0.81+climb*0.68)*t
		near_hand = near_hand.lerp(Vector2(-138,-243 if id==R.PEONY else -141),t)
		lean -= 0.53*t
		anchor = Contact.RISING_FOOT
		return
	extension = t*climb
	var punch = Vector2(158-58*climb,-325-123*climb)
	cross = 65*t
	match id:
		R.REGENT:
			punch.x += 36*spin
			far_hand = far_hand.lerp(Vector2(-47,-216),t)
			front.y -= 62*t
		R.HEX:
			punch.x += 51*spin
			far_hand = far_hand.lerp(Vector2(123,-348+78*spin),t)
		R.CORAL:
			punch.x += 44*climb
			lean -= 0.33*t
			far_hand = far_hand.lerp(Vector2(56,-289),t)
		R.ROOK:
			punch.x += 21
			lean += 0.18*t
			front.y += 44*t
		R.NYX:
			punch.x -= 33*climb
			far_hand = far_hand.lerp(Vector2(-82,-173),t)
		R.VEX:
			punch.x += 32*spin
			far_hand = far_hand.lerp(Vector2(110,-317),t)
		R.BRASS,R.TAIGA,R.CRAG:
			far_hand = far_hand.lerp(punch+Vector2(18,-6),t)
			punch.x -= 87
			cross = 20*t
			if id==R.TAIGA:
				front.y -= 36*t
				lean -= 0.18*spin
		R.SUMI:
			far_hand = far_hand.lerp(punch,t)
			punch = Vector2(-105,-230)
			cross = 0
			front.y -= 47*t
		R.VOLT:
			far_hand = far_hand.lerp(Vector2(77+66*spin,-302-93*spin),t)
			punch.x -= spin*43
	near_hand = near_hand.lerp(punch,t)
	anchor = Contact.FAR if id in [R.SUMI,R.BRASS,R.TAIGA,R.CRAG] else Contact.NEAR

func rush(a):
	var count = Duel.hit_count(id,pose)
	# Each new contact extends the driving limb. Stay extended on the last hit.
	var turns = clampf(float(elapsed*count)/a.active,0,count-1)
	pulse = cos(PI*turns)
	var chamber = sin(PI*turns)
	var fold = absf(chamber)
	var surge_end = smoothstep(0.61,0.91,float(elapsed)/a.active)*t if surge else 0.0
	var pace = clampf(float(elapsed)/a.active,0,1)
	var surge_wave = sin(PI*pace)
	twist += t*(0.69*pulse+0.24*chamber)-0.52*pull
	flex += t*(0.26*fold-0.11*pulse)+0.14*pull
	shoulder_roll += t*(15*pulse-6*chamber)-9*pull
	hip_open += 9*t*chamber-8*pull
	near_wrist += 0.29*t*chamber-0.24*pull
	far_wrist -= 0.3*t*pulse-0.21*pull
	hip.y += t*(11*chamber-17*surge_wave)
	lean += t*(0.12*chamber-0.09*surge_wave)
	var height = R.DATA[id].rush.height
	var reach = R.DATA[id].rush.reach
	extension = t*(1-0.83*fold)
	var kicking = id in [R.FLINT,R.RILL,R.KITE,R.MAKO,R.PEONY,R.ZEPH,R.BRIAR,R.LUMA]
	head_tilt = -0.19*t-0.13*chamber*t
	hip += Vector2(-11,15)*pull
	if kicking:
		high_leg = true
		front = front.lerp(Vector2(42,-149),pull)
		near_hand = near_hand.lerp(Vector2(-153,-168),t)
		far_hand = far_hand.lerp(Vector2(76,-286),t)
		lean -= 0.81*t
		boot_angle = -0.5*t
		var foot = Vector2(reach-16-57*fold,-height-63*chamber)
		var back = Vector2(-108,-78+46*chamber)
		match id:
			R.ZEPH:
				lean -= 0.22*t
				rear_angle += 0.6*t
				back = Vector2(-156,-138+59*chamber)
			R.LUMA:
				foot -= Vector2(10,32)*pulse
				hip.y -= 19*t
				near_hand = near_hand.lerp(Vector2(-125,-313),t)
			R.BRIAR:
				hip += Vector2(12,91)*t
				foot.y = -77-34*fold
				near_hand = near_hand.lerp(Vector2(-112,-66),t)
				back = Vector2(-115,-34)
			R.FLINT:
				hip += Vector2(12,-13)*t
				foot.y += (pulse*29-19)*t
				back.y -= 47*fold
			R.RILL:
				hip += Vector2(14,101)*t
				foot = Vector2(211,-65)
				back = Vector2(-88,-29)
				boot_angle = -0.19*t
				near_hand = near_hand.lerp(Vector2(-135,-51),t)
			R.KITE:
				hip += Vector2(1,-37)*t
				back.y -= 75*fold
				lean -= (0.2*chamber+0.13)*t
				foot.y -= 71*surge_end
			R.MAKO:
				lean -= 0.26*t
				back = Vector2(-144,-129)
				foot.y -= 25*t
				rear_angle += 0.57*t
			R.PEONY:
				near_hand = near_hand.lerp(Vector2(-151,-305),t)
				hip.y -= 31*t
				foot.y += 61*chamber+25*pulse
				back = Vector2(-74,-85)
		# Let the back foot leave last. The rising, suspended and landing
		# silhouettes are distinct even for a single-contact flying kick.
		var glide = smoothstep(-3,5,elapsed)*(1-smoothstep(a.active-4,a.active+6,elapsed))
		var recover = smoothstep(a.active-1,a.active+6,elapsed)*(1-smoothstep(a.active+6,a.active+14,elapsed))
		var arc = sin(PI*pace)
		if id in [R.RILL,R.BRIAR]:
			# The supporting heel skims the boards through the low slide.
			hip.y += 12*glide
			foot.y -= 15*arc
			foot.x += 14*pace
			near_hand.y += 11*arc*t
			far_hand = far_hand.lerp(Vector2(101,-152),glide)
			rear_angle -= 0.17*glide
		else:
			var spring = 1.24 if id in [R.KITE,R.LUMA] else 1.0
			var hop = 1.0 if grounded and id not in [R.PEONY,R.ZEPH] else 0.0
			hip += Vector2(-16*arc,29*recover-spring*hop*arc*31)
			lean += 0.27*recover-0.11*arc
			flex += 0.17*recover
			back = Vector2(-79,-33).lerp(back,glide)
			back += Vector2(-37+96*pace, -34*arc*hop)*glide
			if id in [R.ZEPH,R.PEONY] and not grounded:
				back.y -= 47*(1-glide)
			back.y = minf(back.y,-31)
			rear_angle += 0.39*glide
			boot_angle += (0.23*chamber-0.21*arc)*t
			near_hand += Vector2(48*chamber,56*pulse-41*arc)*t
			far_hand += Vector2(29*pulse,-37*chamber-19*arc)*t
			foot.x -= 54*recover
			foot.y += 68*recover
		front = front.lerp(foot,t)
		rear = rear.lerp(back,t)
		anchor = Contact.KICK
		return
	# The forward burst is a series of short, alternating drives. Plant
	# under the shoulder at each change of hands and brake on the lead foot.
	var run = float(elapsed+3)/(a.active+3)
	var beat = clampf(run,0,1)*PI*(4 if surge else 2)
	var sprint = sin(beat)
	var step = smoothstep(-4,0,elapsed)*(1-smoothstep(a.active-3,a.active+5,elapsed))
	var brake = sin(PI*clampf(float(elapsed-a.active+3)/12,0,1))
	if grounded:
		front += Vector2(-47*sprint,-maxf(0,cos(beat))*48)*step
		rear += Vector2(48*sprint,minf(0,cos(beat))*56)*step
		rear_angle += step*(0.26+0.27*sprint)
		boot_angle -= 0.29*step*maxf(0,cos(beat))
		hip.y += (15*absf(sprint)-15)*step
	hip += Vector2(15,32)*brake
	lean += 0.17*brake
	twist -= 0.25*brake
	hip += Vector2(32,15)*t
	lean += 0.31*t
	cross = 51*t
	rear.x += 25*t
	var upper: Vector2
	var lower: Vector2
	match id:
		R.CORAL:
			upper = Vector2(161+58*pulse,-251-23*chamber)
			lower = Vector2(152-64*pulse,-214+37*chamber)
			cross = (43+37*pulse)*t
			hip.x += 19*chamber*t
		R.HEX:
			upper = Vector2(173+42*pulse,-247-72*chamber)
			lower = Vector2(163-46*pulse,-214+37*chamber)
			front.x += 23*t
			lean += 0.25*fold*t
		R.CRAG:
			upper = Vector2(176+31*pulse,-244)
			lower = Vector2(193-27*pulse,-202-47*fold)
			lean += 0.31*t
			head_tilt -= 0.2*t
			front.x += 30*t
		R.ROOK:
			upper = Vector2(185+25*pulse,-267+38*chamber)
			lower = Vector2(156-31*pulse,-219)
			hip.x += 14*t
			lean += 0.11*t
			head_tilt = -0.03*t
		R.NYX:
			upper = Vector2(220,-253+53*chamber)
			lower = Vector2(-72,-116)
			cross = 0
			lean += 0.17*t
			rear += Vector2(-31,-47)*t
		R.VEX,R.VOLT:
			var spread = 61 if id==R.VEX else 55
			upper = Vector2(168+spread*pulse,-height-35*chamber)
			lower = Vector2(168-spread*pulse,-height+42*chamber)
			cross = (35+pulse*32)*t
			hip.x += 11*pulse*t
			lean -= (0.11+chamber*0.2)*t
		R.BRASS:
			var clamp_amount = smoothstep(0,6,elapsed)
			upper = Vector2(182,-166-39*clamp_amount)
			lower = Vector2(184,-298+32*clamp_amount)
			near_hand += Vector2(-31,82)*pull
			if surge:
				upper.x += 37*pulse
				lower.x -= 37*pulse
		R.SUMI:
			near_hand = near_hand.lerp(Vector2(143,-214),pull)
			far_hand = far_hand.lerp(Vector2(105,-302),pull)
			upper = Vector2(244 if a.get("counter",false) else 216,-214)
			lower = Vector2(-78,-158)
			cross = 0
		R.REGENT:
			upper = Vector2(158+53*pulse,-240-61*chamber)
			lower = Vector2(151-62*pulse,-268+33*chamber)
			lean += 0.26*t
			front.x += 39*t
			rear.y -= 61*t
			cross = (31+31*pulse)*t
		R.TAIGA:
			upper = Vector2(214,-199+39*chamber)
			lower = Vector2(193,-138-55*chamber)
			lean += 0.19*t
			rear.y -= 72*t
	if id in [R.NYX,R.SUMI]:
		far_hand = far_hand.lerp(upper,t)
		near_hand = near_hand.lerp(lower,t)
		anchor = Contact.FAR
	else:
		near_hand = near_hand.lerp(upper,t)
		far_hand = far_hand.lerp(lower,t)
		anchor = Contact.LEADING
	hip += Vector2(24,-16)*surge_end
	lean -= 0.19*surge_end
