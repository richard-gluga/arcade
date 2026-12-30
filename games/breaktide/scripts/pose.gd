extends RefCounted
## A single frame of the articulated fighter. All points are in forward-facing
## character space. The simulation owns travel, attack windows and hit stop.
const Duel = preload("duel.gd")
const R = preload("roster.gd")
var id: int
var tick: int
var origin: Vector2
var dir: int
var time: float
var pose: String
var move = ""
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
var retract = 0.0
var elapsed = 0
var projectile = false
var surge = false
var pulse = 0.0
var tip: Vector2

func _init(f,clock: float,frame_tick: int=0):
	id = f.id
	dir = f.dir
	origin = Vector2(f.x,f.y)
	time = clock
	tick = frame_tick
	wave = sin(clock*[5.6,4.7,4.3,5.4,6.7,4.1,5.2,3.2,4.1,8.5,3.1,4.5,3.6,6.1,7.8,3.8,3.4,5.2,7.3][id])
	hip = Vector2(-6+wave*5,-186+wave*6+[0,7,-16,13,-5,8,-8,-18,-2,5,13,17,-21,3,6,-22,-4,10,2][id])
	rear = Vector2(-129,-25)
	front = Vector2(103,-37)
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
	var bent = f.blend
	if f.step_blend:
		var step = sin(f.stride)*f.step_blend
		front += Vector2(42*step,-maxf(0,cos(f.stride))*28*f.step_blend)
		rear += Vector2(-42*step,minf(0,cos(f.stride))*29*f.step_blend)
		hip.y -= absf(step)*11
		lean += 0.115*f.walk
		far_hand.x -= step*24
		near_hand.x += step*23
	if f.y<0:
		var lift = clampf(-f.y/90.0,0,1)
		front = front.lerp(Vector2(70,-150+f.vy*1.8),lift)
		rear = rear.lerp(Vector2(-142,-84-f.vy*2),lift)
		rear_angle = 0.98*lift
		boot_angle = 0.64*lift
		lean += 0.13*lift
	if bent:
		hip += Vector2(-21,95)*bent
		rear.x += 32*bent
		lean += 0.26*bent
		far_hand = far_hand.lerp(Vector2(151,-158),bent)
		near_hand = near_hand.lerp(Vector2(20,-147),bent)
	if not a.is_empty():
		move = a.move
		elapsed = f.age-a.start
		pull = sin(PI*minf(1,float(f.age)/a.start))
		var back = clampf(float(elapsed-a.active)/(a.end-a.active-a.start),0,1)
		retract = sin(PI*back)*(1.0-back)
		hip += Vector2(-19,17)*pull
		lean -= 0.15*pull
		near_hand += Vector2(-38,36)*pull
		far_hand += Vector2(-16,19)*pull
		wind = maxf(wind,t)
	match pose:
		"cast","super","rush","rise":
			surge = pose=="super"
			projectile = pose=="cast" or (surge and R.DATA[id].ranged)
			if projectile:
				cast(a)
			elif pose=="rise":
				rise()
			else:
				rush(a)
		"attack":
			normal(f,a)
		"dash":
			var dip = sin(PI*(f.age+1)/12)
			hip.y += dip*23
			lean += 0.56*signf(f.vx*f.dir)*dip
			near_hand = near_hand.lerp(Vector2(-86,-153),dip)
			rear.x -= dip*44
		"guard":
			var brace = smoothstep(0,6,f.stun)
			var give = 1.0-smoothstep(0,6,f.age)
			hip += Vector2(-14,16)*give
			lean = lerpf(lean,0.09-give*0.27,brace)
			var shield = hip+Vector2(95-15*give,-132+f.blend*21)
			near_hand = near_hand.lerp(shield+Vector2(-24,-20),brace)
			far_hand = far_hand.lerp(shield+Vector2(20,13),brace)
		"hurt":
			var recoil = smoothstep(0,10,f.stun)
			var shock = recoil*(1.0-smoothstep(0,8,f.age))
			hip += Vector2(-21,9)*shock
			lean = lerpf(lean,-0.39-0.29*shock,recoil)
			head_tilt = -0.29*(shock+recoil)
			near_hand = near_hand.lerp(Vector2(-107,-169),recoil)
			far_hand = far_hand.lerp(Vector2(111,-214),recoil)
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
				var turn = smoothstep(0,11,f.age)
				lean = lerpf(-0.68,-1.4,turn)
				front = front.lerp(Vector2(181,-173),turn)
				rear = rear.lerp(Vector2(95,-74),turn)
				near_hand.x -= 88*turn
				far_hand.x -= 131*turn
				hip.y += smoothstep(5,15,f.vy)*104
		"down":
			var fall = clampf(f.stun/9.0,0,1)
			hip = hip.lerp(Vector2(0,-47),fall)
			lean = lerpf(lean,-1.53,fall)
			front = front.lerp(Vector2(190,-35),fall)
			rear = rear.lerp(Vector2(124,-30),fall)
			far_hand = far_hand.lerp(Vector2(-187,-26),fall)
			near_hand = near_hand.lerp(Vector2(-52,-31),fall)
			boot_angle = -1.07*fall
		"win":
			lean = -0.12
			near_hand = Vector2(-46,-440+wave*9)
			far_hand = Vector2(73,-213)

# Distinguish a short lead jab, turning body punch and rear cross. The knee
# chambers before extension, folds back on recovery and opens for low sweeps.
func normal(f,a):
	var heavy = a.strength==2
	var drive = [1.02,0.83,1.14,1.18,0.94,1.13,1.03,1.17,0.86,1.19,0.76,1.1,1.09,0.95,1.16,1.21,0.79,1.02,1.11][id]
	var target = Vector2(a.reach,-a.height)
	var coil = pull+retract
	var follow = t*smoothstep(0,a.active+1,elapsed)
	if move=="throw":
		var lift = smoothstep(0,7,elapsed)*float(f.connected)
		var shove = lift*t
		hip += Vector2(40,29)*t+Vector2(17,-50)*shove
		lean += 0.46*t-0.87*shove
		front.x += 35*t
		near_hand = near_hand.lerp(target+Vector2(10,36),t)+Vector2(70,-125)*shove
		far_hand = far_hand.lerp(target+Vector2(28,-23),t)+Vector2(37,-98)*shove
		cross = 52*t
		head_tilt = -0.28*shove
	elif move.ends_with("k"):
		high_leg = true
		var sweep = f.low
		var chamber = Vector2(58,-147-27*a.strength)
		if sweep:
			chamber = Vector2(15,-81)
		front = front.lerp(chamber,clampf(coil*1.23,0,1))
		front = front.lerp(target-Vector2(38,0 if sweep else 5),t)
		front.y += (17 if heavy else -11)*follow
		hip += Vector2(32,-14 if not sweep else 6)*t
		lean -= (0.33+a.height*0.0013)*t
		head_tilt += 0.23*t
		boot_angle = (-0.18 if sweep else -0.46-0.19*a.strength)*t-0.29*coil
		var support = Vector2(-60,-29)
		if sweep:
			support = Vector2(-116,-29)
			lean -= 0.34*t
			rear_angle = -0.2*t
		if a.air:
			support = Vector2(-114,-140)
			lean += t*0.28
			boot_angle = lerpf(boot_angle,0.38,t)
		rear = rear.lerp(support,t)
		near_hand = near_hand.lerp(hip+Vector2(-143*drive,-83+21*a.strength),t)
		far_hand = far_hand.lerp(hip+Vector2(87,-125),t)
	else:
		var body = move=="mp"
		var reach = target-Vector2(12,0)
		var shift = (16+15*a.strength)*drive*t
		hip += Vector2(shift,8*t+13*coil*drive)
		lean += (0.13+0.09*a.strength)*t
		lean -= (0.15 if heavy else 0.07)*coil
		head_tilt -= 0.17*t
		if not a.air:
			front.x += 15*t
			rear.x += shift*0.56
			rear_angle += 0.16*t
		else:
			lean += 0.26*t
			rear += Vector2(-23,35)*t
			front.y -= 38*t
		if heavy or body:
			cross = (67 if heavy else 51)*t
			near_hand += Vector2(-58,31 if heavy else 54)*coil
			near_hand = near_hand.lerp(reach,t)
			near_hand.y += (-24 if body else 13)*follow
			far_hand = far_hand.lerp(hip+Vector2(79,-116 if heavy else -148),t)
			lean += 0.15*follow
		else:
			far_hand = far_hand.lerp(reach,t)
			near_hand = near_hand.lerp(hip+Vector2(49,-86),t)
	if a.air:
		head_tilt += 0.19*t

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

# Gather energy between the hands or along the throwing arm. The hand reaches
# the live projectile origin at release, followed by a short recoil.
func cast(a):
	var release = smoothstep(-5,0,elapsed)
	var gather = smoothstep(0,0.53,1+float(elapsed)/a.start)*(1-release)
	var kickback = sin(PI*clampf(elapsed/8.0,0,1))
	var y = -R.DATA[id].shot.height
	var low = id in [R.RILL,R.TAIGA,R.BRASS,R.CRAG,R.BRIAR]
	var single = id in [R.MAKO,R.PEONY,R.SUMI,R.KITE,R.VEX,R.VOLT,R.ZEPH,R.CORAL,R.BRIAR]
	var spread = 66 if id==R.LUMA else (48 if id==R.NYX else 24)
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
	elif id==R.KITE:
		far_hand.y -= 85*gather
		front += Vector2(-31,-85)*gather
	elif id==R.ROOK:
		near_hand += Vector2(-54,43)*gather
		hip.x -= 23*gather
	elif id==R.PEONY:
		near_hand = near_hand.lerp(Vector2(3,-294),gather)
	elif id==R.SUMI:
		lean -= 0.31*t
		far_hand += Vector2(-17,-106)*gather
	elif id==R.REGENT:
		near_hand += Vector2(-66,71)*gather
		far_hand += Vector2(11,-83)*gather
		lean += 0.17*t
	elif id==R.TAIGA:
		near_hand += Vector2(-59,-17)*gather
	elif id==R.VOLT:
		near_hand = near_hand.lerp(Vector2(51,-281),gather)
	far_hand = far_hand.lerp(aim+Vector2(3,0 if single else -spread),t)
	if single:
		var off = Vector2(-103,-181)
		match id:
			R.PEONY: off = Vector2(-127,-338)
			R.SUMI: off = Vector2(-112,-234)
			R.VOLT: off = Vector2(91,-275)
			R.KITE: off = Vector2(-79,-131)
			R.VEX: off = Vector2(-85,-292)
			R.ZEPH: off = Vector2(-145,-217)
			R.CORAL: off = Vector2(83,-287)
			R.BRIAR: off = Vector2(-91,-225)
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
	head_tilt -= t*0.12
	tip = far_hand if single else (far_hand+near_hand)*0.5

func rise():
	var climb = smoothstep(-1,8,elapsed)
	var twist = sin(clampf(elapsed/12.0,0,1)*PI)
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
		var leg = Vector2(154-50*climb,-285-100*climb)
		match id:
			R.ZEPH:
				leg.x += 36*twist
				rear.x -= 77*climb
			R.LUMA:
				leg.y -= 47*twist
				far_hand.x += 51*t
			R.BRIAR:
				leg.x -= 43*climb
				rear.y += 54*climb
			R.RILL:
				leg.x += twist*21
				rear.x -= 46*twist
			R.KITE:
				leg.y -= 25*climb
				rear.y -= 107*twist
			R.MAKO:
				leg.x += 38
				lean -= 0.32*twist
				rear.x -= 61*twist
			R.PEONY:
				leg.x -= 38*climb
				far_hand.x += 47*t
		front = front.lerp(leg,t)
		boot_angle = -(0.81+climb*0.68)*t
		near_hand = near_hand.lerp(Vector2(-138,-243 if id==R.PEONY else -141),t)
		lean -= 0.53*t
		tip = front+Vector2(21,-31)
		return
	var punch = Vector2(158-58*climb,-325-123*climb)
	cross = 65*t
	match id:
		R.REGENT:
			punch.x += 36*twist
			far_hand = far_hand.lerp(Vector2(-47,-216),t)
			front.y -= 62*t
		R.HEX:
			punch.x += 51*twist
			far_hand = far_hand.lerp(Vector2(123,-348+78*twist),t)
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
			punch.x += 32*twist
			far_hand = far_hand.lerp(Vector2(110,-317),t)
		R.BRASS,R.TAIGA,R.CRAG:
			far_hand = far_hand.lerp(punch+Vector2(18,-6),t)
			punch.x -= 87
			cross = 20*t
			if id==R.TAIGA:
				front.y -= 36*t
				lean -= 0.18*twist
		R.SUMI:
			far_hand = far_hand.lerp(punch,t)
			punch = Vector2(-105,-230)
			cross = 0
			front.y -= 47*t
		R.VOLT:
			far_hand = far_hand.lerp(Vector2(77+66*twist,-302-93*twist),t)
			punch.x -= twist*43
	near_hand = near_hand.lerp(punch,t)
	tip = far_hand if id in [R.SUMI,R.BRASS,R.TAIGA,R.CRAG] else near_hand

func rush(a):
	var count = Duel.hit_count(id,pose)
	# Each new contact extends the driving limb. Stay extended on the last hit.
	var turns = clampf(float(elapsed*count)/a.active,0,count-1)
	pulse = cos(PI*turns)
	var chamber = sin(PI*turns)
	var fold = absf(chamber)
	var surge_end = smoothstep(0.61,0.91,float(elapsed)/a.active)*t if surge else 0.0
	var height = R.DATA[id].rush.height
	var reach = R.DATA[id].rush.reach
	var kicking = id in [R.FLINT,R.RILL,R.KITE,R.MAKO,R.PEONY,R.ZEPH,R.BRIAR,R.LUMA]
	head_tilt = -0.19*t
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
		front = front.lerp(foot,t)
		rear = rear.lerp(back,t)
		tip = front+Vector2(31,-9)
		return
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
		tip = far_hand
	else:
		near_hand = near_hand.lerp(upper,t)
		far_hand = far_hand.lerp(lower,t)
		tip = near_hand if near_hand.x>=far_hand.x else far_hand
	hip += Vector2(24,-16)*surge_end
	lean -= 0.19*surge_end
