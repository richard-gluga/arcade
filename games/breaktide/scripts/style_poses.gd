extends RefCounted
## Each drawing gives the center of weight, spine angle, shoulder turn,
## two fists, lead ankle, rear ankle and boot roll in forward-facing space.
const R = preload("roster.gd")
const S = preload("styles.gd")
const POSES = {
	R.FLINT: [
		[Vector2(-31,-163),0.14,-0.66,Vector2(-42,-199),Vector2(119,-284),Vector2(97,-29),Vector2(-116,-29),0.00],
		[Vector2(42,-177),0.41,1.06,Vector2(216,-293),Vector2(124,-253),Vector2(118,-29),Vector2(-91,-46),0.00],
		[Vector2(20,-168),0.52,0.68,Vector2(159,-215),Vector2(121,-281),Vector2(121,-29),Vector2(-104,-39),0.00]],
	R.RILL: [
		[Vector2(-42,-112),0.62,-0.6,Vector2(-69,-80),Vector2(130,-200),Vector2(55,-60),Vector2(-101,-29),0.14],
		[Vector2(0,-82),-0.41,-0.85,Vector2(-164,-35),Vector2(85,-215),Vector2(212,-66),Vector2(-62,-30),-0.28],
		[Vector2(-44,-106),0.36,0.22,Vector2(-61,-55),Vector2(144,-118),Vector2(108,-44),Vector2(-124,-29),0.2]],
	R.ROOK: [
		[Vector2(-28,-221),-0.21,0.11,Vector2(-110,-456),Vector2(36,-471),Vector2(91,-29),Vector2(-113,-29),0.0],
		[Vector2(27,-135),0.56,0.41,Vector2(188,-220),Vector2(225,-246),Vector2(138,-29),Vector2(-110,-29),0.0],
		[Vector2(24,-121),0.85,0.53,Vector2(164,-122),Vector2(193,-141),Vector2(134,-29),Vector2(-101,-29),0.0]],
	R.NYX: [
		[Vector2(-44,-129),0.77,-0.72,Vector2(-115,-164),Vector2(94,-192),Vector2(104,-29),Vector2(-121,-29),0.00],
		[Vector2(33,-172),0.51,1.08,Vector2(168,-246),Vector2(-31,-192),Vector2(130,-29),Vector2(-118,-29),0.00],
		[Vector2(-29,-138),0.49,-0.57,Vector2(-97,-184),Vector2(81,-259),Vector2(84,-29),Vector2(-156,-29),0.00]],
	R.KITE: [
		[Vector2(-55,-181),-0.11,-0.60,Vector2(-148,-206),Vector2(56,-306),Vector2(21,-210),Vector2(-89,-29),0.59],
		[Vector2(6,-215),-0.63,-0.85,Vector2(-181,-161),Vector2(35,-358),Vector2(208,-226),Vector2(-59,-29),-0.45],
		[Vector2(-29,-154),0.31,0.44,Vector2(-118,-259),Vector2(144,-207),Vector2(124,-53),Vector2(-127,-29),0.24]],
	R.VEX: [
		[Vector2(-43,-159),-0.26,-0.64,Vector2(-153,-362),Vector2(96,-223),Vector2(86,-29),Vector2(-133,-29),0.00],
		[Vector2(24,-150),0.46,0.97,Vector2(151,-212),Vector2(190,-244),Vector2(152,-29),Vector2(-120,-29),0.00],
		[Vector2(36,-121),0.85,0.54,Vector2(114,-94),Vector2(172,-147),Vector2(148,-29),Vector2(-117,-29),0.00]],
	R.MAKO: [
		[Vector2(-20,-150),-0.07,-0.87,Vector2(-36,-211),Vector2(134,-278),Vector2(96,-29),Vector2(-100,-29),0.00],
		[Vector2(40,-181),0.44,1.04,Vector2(216,-293),Vector2(113,-232),Vector2(102,-29),Vector2(-89,-48),0.00],
		[Vector2(-24,-157),0.21,-0.22,Vector2(47,-214),Vector2(117,-267),Vector2(121,-29),Vector2(-146,-29),0.00]],
	R.BRASS: [
		[Vector2(-44,-166),-0.14,-0.88,Vector2(-95,-171),Vector2(37,-262),Vector2(112,-29),Vector2(-135,-29),0.00],
		[Vector2(16,-144),0.53,0.91,Vector2(152,-212),Vector2(45,-268),Vector2(147,-29),Vector2(-122,-29),0.00],
		[Vector2(-42,-151),-0.27,-0.77,Vector2(-107,-168),Vector2(75,-195),Vector2(101,-29),Vector2(-142,-29),0.00]],
	R.PEONY: [
		[Vector2(-42,-209),-0.14,-0.82,Vector2(-123,-374),Vector2(105,-261),Vector2(60,-102),Vector2(-97,-29),0.36],
		[Vector2(24,-189),0.32,0.92,Vector2(187,-260),Vector2(-50,-251),Vector2(122,-29),Vector2(-123,-29),0.00],
		[Vector2(-6,-188),-0.09,0.09,Vector2(15,-350),Vector2(106,-267),Vector2(79,-51),Vector2(-115,-29),0.08]],
	R.VOLT: [
		[Vector2(-22,-143),0.49,-0.29,Vector2(16,-217),Vector2(99,-251),Vector2(103,-29),Vector2(-113,-29),0.00],
		[Vector2(15,-168),0.44,0.61,Vector2(143,-248),Vector2(98,-296),Vector2(117,-29),Vector2(-96,-45),0.00],
		[Vector2(-25,-164),0.07,-0.62,Vector2(5,-267),Vector2(119,-296),Vector2(93,-29),Vector2(-127,-29),0.00]],
	R.SUMI: [
		[Vector2(-36,-199),-0.14,-0.40,Vector2(-38,-281),Vector2(115,-264),Vector2(50,-115),Vector2(-84,-29),0.24],
		[Vector2(13,-170),0.25,-0.65,Vector2(-53,-198),Vector2(193,-244),Vector2(137,-29),Vector2(-116,-29),0.00],
		[Vector2(5,-176),0.15,-0.45,Vector2(47,-259),Vector2(130,-185),Vector2(124,-29),Vector2(-114,-29),0.00]],
	R.TAIGA: [
		[Vector2(-31,-137),0.59,-0.96,Vector2(-113,-112),Vector2(153,-181),Vector2(104,-29),Vector2(-141,-29),0.00],
		[Vector2(19,-163),0.34,0.68,Vector2(114,-228),Vector2(153,-249),Vector2(124,-29),Vector2(-111,-29),0.00],
		[Vector2(-2,-197),-0.51,-0.51,Vector2(-96,-370),Vector2(-17,-405),Vector2(107,-29),Vector2(-124,-29),0.00]],
	R.REGENT: [
		[Vector2(-44,-203),-0.24,-0.67,Vector2(-25,-333),Vector2(47,-327),Vector2(97,-29),Vector2(-130,-29),0.00],
		[Vector2(20,-189),0.36,0.42,Vector2(197,-244),Vector2(218,-282),Vector2(153,-29),Vector2(-105,-33),0.00],
		[Vector2(13,-194),0.21,-0.39,Vector2(33,-163),Vector2(162,-296),Vector2(136,-29),Vector2(-117,-29),0.00]],
	R.ZEPH: [
		[Vector2(-30,-170),0.51,-0.91,Vector2(-135,-325),Vector2(122,-294),Vector2(31,-127),Vector2(-144,-129),0.39],
		[Vector2(17,-179),-0.39,-0.69,Vector2(-179,-303),Vector2(111,-361),Vector2(155,-160),Vector2(-109,-205),0.37],
		[Vector2(41,-148),0.35,0.22,Vector2(-72,-224),Vector2(160,-189),Vector2(143,-34),Vector2(-138,-41),0.00]],
	R.CORAL: [
		[Vector2(-26,-119),0.46,-0.52,Vector2(-24,-130),Vector2(99,-223),Vector2(113,-29),Vector2(-124,-29),0.00],
		[Vector2(21,-176),0.19,1.02,Vector2(171,-248),Vector2(95,-282),Vector2(118,-29),Vector2(-87,-48),0.00],
		[Vector2(12,-218),-0.23,0.80,Vector2(98,-431),Vector2(59,-308),Vector2(111,-29),Vector2(-68,-48),0.00]],
	R.CRAG: [
		[Vector2(-64,-121),0.85,-0.60,Vector2(-141,-150),Vector2(77,-190),Vector2(86,-29),Vector2(-162,-29),0.00],
		[Vector2(47,-145),1.02,-0.35,Vector2(-63,-136),Vector2(44,-94),Vector2(143,-29),Vector2(-116,-29),0.00],
		[Vector2(35,-118),0.79,0.41,Vector2(49,-94),Vector2(126,-122),Vector2(145,-29),Vector2(-129,-29),0.00]],
	R.LUMA: [
		[Vector2(-14,-214),-0.14,0.24,Vector2(-94,-427),Vector2(68,-455),Vector2(61,-101),Vector2(-73,-29),-0.26],
		[Vector2(1,-178),0.42,-0.49,Vector2(-86,-128),Vector2(131,-173),Vector2(124,-29),Vector2(-97,-29),0.00],
		[Vector2(-23,-184),0.19,0.19,Vector2(-77,-225),Vector2(89,-234),Vector2(109,-29),Vector2(-105,-29),0.00]],
	R.BRIAR: [
		[Vector2(-37,-191),0.04,-0.81,Vector2(-82,-371),Vector2(82,-251),Vector2(122,-29),Vector2(-136,-29),0.00],
		[Vector2(-2,-93),0.98,0.83,Vector2(140,-43),Vector2(152,-133),Vector2(129,-29),Vector2(-126,-29),0.00],
		[Vector2(-16,-107),0.68,0.27,Vector2(106,-90),Vector2(159,-224),Vector2(119,-29),Vector2(-120,-29),0.00]],
	R.HEX: [
		[Vector2(-37,-178),-0.38,-0.92,Vector2(-79,-313),Vector2(56,-167),Vector2(34,-103),Vector2(-102,-29),0.40],
		[Vector2(4,-129),0.85,0.98,Vector2(173,-93),Vector2(-76,-164),Vector2(147,-29),Vector2(-101,-29),0.00],
		[Vector2(-18,-170),0.46,-0.45,Vector2(-73,-181),Vector2(126,-293),Vector2(97,-29),Vector2(-119,-29),0.00]],
}

static func apply(p,f):
	var a = f.action
	var frames = POSES[f.id]
	var windup = float(f.age)/a.start
	var load = smoothstep(0,0.58,windup)
	var strike = smoothstep(0.63,1,windup)
	var release = smoothstep(a.active-1,a.active+6,p.elapsed)
	var rest = 1-smoothstep(a.start+a.active+2,a.end,f.age)
	var weight = load*rest
	var pose = []
	for n in frames[0].size():
		pose.append(lerp(lerp(frames[0][n],frames[1][n],strike),frames[2][n],release))
	p.hip = p.hip.lerp(pose[0],weight)
	p.lean = lerpf(p.lean,pose[1],weight)
	p.twist = lerpf(p.twist,pose[2],weight)
	p.cross = p.twist*40
	p.flex = 0.16*weight
	p.head_tilt = -p.lean*0.32
	p.near_hand = p.near_hand.lerp(pose[3],weight)
	p.far_hand = p.far_hand.lerp(pose[4],weight)
	p.front = p.front.lerp(pose[5],weight)
	p.rear = p.rear.lerp(pose[6],weight)
	p.boot_angle = lerpf(p.boot_angle,pose[7],weight)
	p.shoulder_roll = (strike*25-11)*weight
	p.near_wrist = 0.33*(load-strike)-0.24*strike*rest
	p.extension = strike*(1-release)
	arc(p,f,rest,load,strike,release)
	p.high_leg = f.id in [R.RILL,R.KITE,R.ZEPH]
	p.anchor = p.Contact.KICK if p.high_leg else p.Contact.NEAR
	if f.id==R.SUMI or (f.id==R.VOLT and S.beat(f.id,p.elapsed)==1):
		p.anchor = p.Contact.FAR
	elif f.id in [R.TAIGA,R.REGENT,R.ROOK]:
		p.anchor = p.Contact.PALMS

# Passing poses between drawings establish which side leads. A second
# contact changes the point of attack on the same tick as the hit test.
static func arc(p,f,progress: float,load: float,strike: float,release: float):
	var swing = sin(PI*strike)
	var lift = sin(PI*load)
	var mid = sin(PI*release)
	var age = p.elapsed
	match f.id:
		R.RILL:
			p.front.y -= swing*41
			p.near_hand.x -= 36*mid
		R.ROOK:
			p.near_hand += Vector2(-121,-16)*lift+Vector2(117,-84)*swing
			p.far_hand += Vector2(96,0)*lift+Vector2(112,-68)*swing
		R.FLINT,R.MAKO:
			p.near_hand.y -= 55*swing
			p.cross += 13*strike*progress
			p.far_hand.y -= 31*mid
		R.KITE:
			p.front += Vector2(29,-179)*swing
			p.front.y -= mid*26
			p.boot_angle -= 1.24*swing
			p.knee_lift = load*(1-strike)
		R.ZEPH:
			p.front += Vector2(18,-68)*swing
			p.knee_lift = load*(1-strike)
			p.rear.y -= 60*swing
		R.VEX:
			p.near_hand += Vector2(86,-55)*swing
			p.far_hand += Vector2(-42,-119)*swing
		R.BRASS:
			p.near_hand.y -= 64*swing
			p.far_hand.x += mid*58
		R.SUMI:
			p.far_hand += Vector2(0,-61)*lift
			p.near_hand += Vector2(-48,29)*swing
		R.TAIGA:
			p.near_hand += Vector2(37,-52)*swing
			if f.connected:
				var toss = smoothstep(0,7,age)*(1-smoothstep(9,21,age))
				p.near_hand = p.near_hand.lerp(Vector2(46,-445),toss)
				p.far_hand = p.far_hand.lerp(Vector2(92,-442),toss)
				p.lean = lerpf(p.lean,-0.32,toss)
				p.hip.y -= 33*toss
		R.CORAL:
			p.near_hand.y += 58*swing
			p.near_hand.x += 46*mid
		R.CRAG:
			p.lean += swing*0.28
			p.far_hand.y -= 84*swing
		R.REGENT:
			p.near_hand.y -= 63*swing
			p.far_hand.y += 46*swing
		R.LUMA:
			p.far_hand.x += 97*swing
			p.near_hand.x -= 69*swing
		R.BRIAR:
			p.near_hand += Vector2(91,-41)*swing
			p.far_hand += Vector2(-29,-79)*swing
		R.PEONY:
			var cut = smoothstep(1,5,age)*progress
			p.near_hand += Vector2(20,-69)*swing+Vector2(-9,91)*cut
			p.lean += cut*0.21
			p.hip.y += cut*43
			p.near_wrist += cut*0.51
		R.NYX:
			var cut = smoothstep(2,6,age)*progress
			p.hip.y += cut*71
			p.lean += cut*0.44
			p.near_hand += Vector2(0,-85)*swing+Vector2(0,172)*cut
			p.far_hand.y -= 111*cut
		R.VOLT:
			var cross = smoothstep(1,4,age)*(1-smoothstep(5,8,age))
			var hook = smoothstep(5,8,age)*progress
			p.near_hand += Vector2(-113,40)*cross+Vector2(0,42)*hook
			p.far_hand += Vector2(45,-5)*cross
			p.cross -= 52*cross
			p.hip.y -= 29*cross-28*hook
			p.twist -= 1.24*cross
		R.HEX:
			var split = smoothstep(3,7,age)*progress
			var drop = smoothstep(8,11,age)*progress
			p.hip.y -= split*86-drop*27
			p.lean -= split*0.87-drop*0.46
			p.near_hand += Vector2(-124,-345)*split+Vector2(124,188)*drop
			p.far_hand += Vector2(160,-136)*split
			p.twist -= 1.32*split-1.05*drop

static func planted_rise(p):
	var t = p.t
	var lift = smoothstep(-2,6,p.elapsed)
	var start = p.pull
	p.hip.y += 57*start-17*t
	p.lean += 0.38*start-0.2*t
	p.twist = lerpf(p.twist,0.8,t)
	p.near_hand.y += 41*start
	p.far_hand.y += 57*start
	p.front.x += 27*t
	p.anchor = p.Contact.FAR
	match p.id:
		R.ROOK:
			p.cross = 50*t
			p.near_hand = p.near_hand.lerp(Vector2(159-72*lift,-294-140*lift),t)
			p.far_hand = p.far_hand.lerp(Vector2(92,-235),t)
			p.anchor = p.Contact.NEAR
		R.BRASS:
			p.far_hand = p.far_hand.lerp(Vector2(163-57*lift,-289-115*lift),t)
			p.near_hand = p.near_hand.lerp(Vector2(98-71*lift,-298-96*lift),t)
		R.SUMI:
			p.far_hand = p.far_hand.lerp(Vector2(132,-303-93*lift),t)
			p.near_hand = p.near_hand.lerp(Vector2(-87,-163),t)
			p.front.y -= 94*t
		R.CRAG:
			p.lean += 0.76*t-0.57*lift*t
			p.hip += Vector2(41,58-66*lift)*t
			p.near_hand = p.near_hand.lerp(Vector2(-74,-133),t)
			p.far_hand = p.far_hand.lerp(Vector2(145,-283-113*lift),t)
		R.REGENT:
			p.lean -= 0.11*t
			p.far_hand = p.far_hand.lerp(Vector2(145,-240-149*lift),t)
			p.near_hand = p.near_hand.lerp(Vector2(-108,-268),t)
		R.LUMA:
			p.far_hand = p.far_hand.lerp(Vector2(89,-346-83*lift),t)
			p.near_hand = p.near_hand.lerp(Vector2(-76,-386-74*lift),t)
			p.rear.x += 39*t

# Give each idle and walk a different center of gravity. Leave the ankles
# to the world-space footwork solver so a change of guard never slides a foot.
static func carry(p,f):
	var w = p.wave
	var stride = sin(p.phase*PI)*f.step_blend
	var step = absf(stride)
	var rock = cos(p.phase*PI)*f.step_blend
	var weight = 1.0-f.blend
	if not f.action.is_empty():
		weight *= 1.0-p.t
	if not p.grounded:
		weight *= 1-smoothstep(0,94,-p.origin.y)
	var hip = Vector2.ZERO
	var near = Vector2.ZERO
	var far = Vector2.ZERO
	var lean = 0.0
	match p.id:
		R.FLINT: # High guard, slip the center line on the leading step.
			hip = Vector2(12*stride,13*absf(w))
			near = Vector2(-5,-33+10*stride)
			far = Vector2(-22+18*w,-7)
			lean = 0.14*stride
		R.RILL: # Low skater
			hip = Vector2(-14,36+18*step)
			near = Vector2(-81-31*rock,40)
			far = Vector2(12,25+18*w)
			lean = 0.26
		R.ROOK:
			hip = Vector2(0,13+17*step)
			near = Vector2(-36,24)
			far = Vector2(-27,28-30*rock)
			lean = -0.12
		R.NYX:
			hip = Vector2(0,24-10*step)
			near = Vector2(-24,4-19*stride)
			far = Vector2(-16,-54+18*rock)
			lean = 0.23*f.step_blend
		R.KITE:
			hip = Vector2(0,-11+19*step)
			near = Vector2(-43,-73+29*w)
			far = Vector2(-12,-30-15*w)
			lean = -0.22+0.13*rock
		R.VEX:
			hip = Vector2(11,24+19*w)
			near = Vector2(-97,-14-36*stride)
			far = Vector2(17,29+26*stride)
			lean = 0.14*w
		R.MAKO:
			near = Vector2(79,-84)
			far = Vector2(-24,-46)
			lean = 0.14+0.1*rock
		R.BRASS:
			hip = Vector2(-12,12+18*step)
			near = Vector2(-35,31+14*stride)
			far = Vector2(-36,19)
			lean = 0.27
		R.PEONY:
			hip = Vector2(-12,-12)
			near = Vector2(18+24*rock,-41+15*w)
			far = Vector2(-32,48*stride)
			lean = -0.14+0.16*stride
		R.VOLT:
			hip = Vector2(14*w,19*absf(w))
			near = Vector2(-15+23*rock,13)
			far = Vector2(-20-24*rock,11)
			lean = 0.16*w
		R.SUMI:
			near = Vector2(-97,5+18*w)
			far = Vector2(-38,23-15*w)
			lean = -0.14
		R.TAIGA:
			hip = Vector2(-17,24+10*step)
			near = Vector2(19,-19-23*w)
			far = Vector2(0,41+25*w)
			lean = 0.1+0.19*stride
		R.REGENT:
			hip = Vector2(3,-12)
			near = Vector2(-9,-17)
			far = Vector2(-44,-41+12*step)
			lean = -0.16
		R.ZEPH:
			hip = Vector2(17,-9+28*step)
			near = Vector2(-57,-43+34*w)
			far = Vector2(18,12-29*w)
			lean = 0.2*rock
		R.CORAL:
			hip = Vector2(6,28+17*stride)
			near = Vector2(-21,22+9*w)
			far = Vector2(-34,-6)
			lean = 0.16*stride
		R.CRAG:
			hip = Vector2(16,35+15*step)
			near = Vector2(-32,39)
			far = Vector2(-16,68+27*stride)
			lean = 0.26
		R.LUMA:
			hip = Vector2(0,-8+7*w)
			near = Vector2(-18,-48-23*w)
			far = Vector2(12,29+23*w)
			lean = -0.11
		R.BRIAR:
			hip = Vector2(-15,30+20*step)
			near = Vector2(-29,36+27*stride)
			far = Vector2(6,-41)
			lean = 0.26
		R.HEX:
			hip = Vector2(24*rock,14+16*step)
			near = Vector2(-36+31*rock,-14)
			far = Vector2(29-31*rock,31)
			lean = 0.17*rock
	p.hip += hip*weight
	p.near_hand += near*weight
	p.far_hand += far*weight
	p.lean += lean*weight

static func flight(p,weight):
	match p.id:
		R.ROOK,R.BRASS,R.TAIGA,R.CRAG:
			p.near_hand = p.near_hand.lerp(Vector2(-89,-303),weight)
			p.far_hand = p.far_hand.lerp(Vector2(113,-316),weight)
			p.front += Vector2(33,-19)*weight
			p.lean += 0.23*weight
		R.ZEPH,R.KITE,R.PEONY,R.LUMA:
			p.near_hand = p.near_hand.lerp(Vector2(-156,-385),weight)
			p.far_hand = p.far_hand.lerp(Vector2(121,-395),weight)
			p.rear += Vector2(-37,29)*weight
			p.lean -= 0.26*weight
		R.NYX,R.VEX,R.RILL,R.BRIAR,R.HEX:
			p.near_hand = p.near_hand.lerp(Vector2(-121,-159),weight)
			p.far_hand = p.far_hand.lerp(Vector2(172,-228),weight)
			p.front += Vector2(-27,-17)*weight
			p.lean += 0.37*weight
		_:
			p.near_hand = p.near_hand.lerp(Vector2(30,-291),weight)
			p.far_hand = p.far_hand.lerp(Vector2(128,-327),weight)

# Alter the path before and after contact. The combat endpoint never moves.
static func basic(p,f):
	var bend = sin(PI*p.extension)
	var sign_y = -1.0 if p.elapsed<0 else 1.0
	match f.id:
		R.FLINT,R.CORAL,R.VOLT:
			p.lean += 0.17*p.pull
			if p.high_leg:
				p.near_hand = p.near_hand.lerp(Vector2(32,-284),p.t)
			else:
				p.near_hand.y -= (45 if f.id==R.CORAL else 21)*sign_y*bend
				p.far_hand.x -= 32*bend
		R.BRASS,R.ROOK,R.TAIGA,R.CRAG:
			p.hip.y += 28*p.pull
			p.far_hand += Vector2(24,41)*bend
			p.near_hand.y += 65*sign_y*bend
			p.front.x -= 23*bend
		R.PEONY,R.LUMA,R.ZEPH,R.KITE:
			p.near_hand.y -= 59*p.t if p.high_leg else 41*bend
			p.front.y -= 58*bend
			p.far_hand.y -= 51*bend
		R.NYX,R.VEX,R.HEX:
			p.lean += 0.26*p.pull
			p.far_hand += Vector2(-74,32)*bend
			p.near_hand += Vector2(32,55*sign_y)*bend
		R.RILL,R.BRIAR,R.SUMI:
			p.hip.y += 34*p.pull
			p.near_hand.x -= 41*bend
			p.far_hand.y += 52*bend
