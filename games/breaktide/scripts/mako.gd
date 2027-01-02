extends RefCounted
## Mako's Practice animation. Positions are drawn in local pixels, facing right.
## Key times are combat ticks. Each row is a whole pose, grouped as follows:
##   pelvis, rib cage, head
##   back arm (shoulder, elbow, glove), then lead arm in the same order
##   back knee, lead knee, lead ankle
##   foot angles (back, lead), body turn and chin tilt in radians
## The support heel rotates about the toe. Cloth trails the actual drawings.
const Anatomy = preload("anatomy.gd")
enum { HIP, RIBS, HEAD, SHOULDER, ELBOW, FIST, LEAD, FORE, GLOVE,
	BACK_KNEE, KNEE, BOOT, FEET, TURN, COUNT }
const BACK = -92.0

# Two small weight transfers per loop. Lead hand tests the distance on the
# second beat. The other fist stays near the cheek even at the lowest point.
const STANCE = [

	[0, [Vector2(-12,-186),Vector2(8,-290),Vector2(31,-328),
		Vector2(-16,-288),Vector2(-22,-216),Vector2(32,-273),
		Vector2(42,-294),Vector2(95,-242),Vector2(129,-307),
		Vector2(-77,-117),Vector2(103,-136),Vector2(96,-29),
		Vector2(0,0),Vector2(-0.16,0.06)]],

	[10, [Vector2(-4,-171),Vector2(22,-273),Vector2(48,-307),
		Vector2(-5,-270),Vector2(-13,-200),Vector2(44,-256),
		Vector2(54,-275),Vector2(112,-230),Vector2(139,-295),
		Vector2(-69,-109),Vector2(113,-130),Vector2(96,-29),
		Vector2(0,0),Vector2(-0.32,0.13)]],

	[24, [Vector2(4,-193),Vector2(22,-297),Vector2(42,-337),
		Vector2(-6,-292),Vector2(-8,-222),Vector2(43,-281),
		Vector2(54,-299),Vector2(92,-239),Vector2(128,-301),
		Vector2(-65,-119),Vector2(112,-138),Vector2(96,-29),
		Vector2(0,0),Vector2(-0.08,0.04)]],

	[34, [Vector2(1,-188),Vector2(16,-293),Vector2(36,-332),
		Vector2(-13,-290),Vector2(-12,-219),Vector2(36,-282),
		Vector2(50,-295),Vector2(100,-244),Vector2(122,-315),
		Vector2(-70,-116),Vector2(110,-136),Vector2(96,-29),
		Vector2(0,0),Vector2(0.05,0.02)]],

	[44, [Vector2(-17,-173),Vector2(6,-275),Vector2(32,-311),
		Vector2(-20,-275),Vector2(-28,-205),Vector2(27,-261),
		Vector2(37,-277),Vector2(95,-235),Vector2(146,-285),
		Vector2(-87,-108),Vector2(102,-130),Vector2(96,-29),
		Vector2(0,0),Vector2(-0.28,0.11)]],

	[60, [Vector2(-23,-192),Vector2(-4,-296),Vector2(16,-335),
		Vector2(-29,-294),Vector2(-27,-221),Vector2(28,-272),
		Vector2(28,-297),Vector2(82,-248),Vector2(119,-310),
		Vector2(-91,-120),Vector2(91,-137),Vector2(96,-29),
		Vector2(0,0),Vector2(-0.19,0.04)]],
]
const GUARD = STANCE[0][1]
const DUCK = [
	Vector2(-32,-97),Vector2(12,-192),Vector2(42,-223),
	Vector2(-11,-193),Vector2(-20,-126),Vector2(48,-164),
	Vector2(45,-193),Vector2(100,-149),Vector2(132,-211),
	Vector2(-103,-79),Vector2(94,-104),Vector2(96,-29),
	Vector2(0,0),Vector2(-0.25,0.15)]

# Jab. Raise the lead shoulder to cover the jaw, then withdraw the glove
# underneath the outgoing path before the body settles.
const JAB = [
	[0,GUARD],

	[2, [Vector2(-14,-181),Vector2(6,-285),Vector2(32,-322),
		Vector2(-21,-282),Vector2(-26,-213),Vector2(34,-267),
		Vector2(39,-289),Vector2(87,-238),Vector2(116,-305),
		Vector2(-78,-113),Vector2(104,-135),Vector2(96,-29),
		Vector2(0,0),Vector2(-0.27,0.09)]],

	[4, [Vector2(4,-185),Vector2(30,-286),Vector2(52,-319),
		Vector2(0,-280),Vector2(4,-211),Vector2(63,-267),
		Vector2(56,-300),Vector2(107,-296),Vector2(157,-303),
		Vector2(-62,-119),Vector2(118,-136),Vector2(96,-29),
		Vector2(0.17,0),Vector2(-0.72,0.13)]],

	[6, [Vector2(10,-180),Vector2(37,-279),Vector2(61,-312),
		Vector2(5,-273),Vector2(7,-204),Vector2(65,-261),
		Vector2(65,-295),Vector2(112,-293),Vector2(157,-303),
		Vector2(-57,-118),Vector2(121,-134),Vector2(96,-29),
		Vector2(0.23,0),Vector2(-0.8,0.14)]],

	[9, [Vector2(-1,-179),Vector2(19,-280),Vector2(46,-315),
		Vector2(-7,-277),Vector2(-20,-211),Vector2(39,-256),
		Vector2(51,-285),Vector2(110,-238),Vector2(159,-280),
		Vector2(-67,-113),Vector2(114,-130),Vector2(96,-29),
		Vector2(0.08,0),Vector2(-0.48,0.08)]],
	[14,GUARD]
]

# Body hook. Dip first, throw the elbow wide, roll the glove up and out.
const HOOK = [
	[0,GUARD],

	[3, [Vector2(-22,-155),Vector2(6,-252),Vector2(35,-288),
		Vector2(-26,-244),Vector2(-67,-189),Vector2(-4,-217),
		Vector2(37,-258),Vector2(103,-222),Vector2(118,-291),
		Vector2(-90,-104),Vector2(99,-122),Vector2(96,-29),
		Vector2(0.06,0),Vector2(-0.48,0.14)]],

	[5, [Vector2(0,-151),Vector2(22,-248),Vector2(47,-284),
		Vector2(8,-245),Vector2(-10,-180),Vector2(53,-211),
		Vector2(49,-253),Vector2(107,-208),Vector2(123,-281),
		Vector2(-66,-106),Vector2(117,-122),Vector2(96,-29),
		Vector2(0.32,0),Vector2(0.1,0.14)]],

	[7, [Vector2(20,-168),Vector2(53,-264),Vector2(75,-302),
		Vector2(67,-272),Vector2(131,-241),Vector2(191,-264),
		Vector2(45,-264),Vector2(76,-199),Vector2(119,-260),
		Vector2(-39,-119),Vector2(127,-127),Vector2(96,-29),
		Vector2(0.54,0),Vector2(0.95,0.08)]],

	[10, [Vector2(25,-180),Vector2(58,-276),Vector2(78,-315),
		Vector2(72,-285),Vector2(136,-249),Vector2(191,-264),
		Vector2(44,-272),Vector2(65,-202),Vector2(119,-259),
		Vector2(-35,-126),Vector2(127,-134),Vector2(96,-29),
		Vector2(0.58,0),Vector2(1.06,0.03)]],

	[13, [Vector2(18,-181),Vector2(40,-282),Vector2(64,-317),
		Vector2(49,-275),Vector2(108,-236),Vector2(159,-283),
		Vector2(35,-286),Vector2(62,-218),Vector2(104,-279),
		Vector2(-41,-123),Vector2(123,-134),Vector2(96,-29),
		Vector2(0.44,0),Vector2(0.89,0.02)]],

	[17, [Vector2(-6,-173),Vector2(7,-278),Vector2(33,-314),
		Vector2(-11,-276),Vector2(5,-206),Vector2(66,-252),
		Vector2(34,-279),Vector2(77,-225),Vector2(128,-279),
		Vector2(-73,-112),Vector2(114,-128),Vector2(96,-29),
		Vector2(0.12,0),Vector2(0.14,0.09)]],
	[22,GUARD]
]

# Cross. Load over the rear foot. The belt starts forward while the fist
# is still back, then the shoulder comes through. Roll down on the return.
const CROSS = [
	[0,GUARD],

	[4, [Vector2(-34,-164),Vector2(-21,-268),Vector2(3,-307),
		Vector2(-54,-258),Vector2(-96,-202),Vector2(-22,-218),
		Vector2(12,-277),Vector2(65,-228),Vector2(125,-269),
		Vector2(-103,-103),Vector2(88,-127),Vector2(96,-29),
		Vector2(0,0),Vector2(-0.74,0.15)]],

	[7, [Vector2(-21,-154),Vector2(-16,-258),Vector2(9,-295),
		Vector2(-55,-251),Vector2(-111,-209),Vector2(-40,-215),
		Vector2(20,-269),Vector2(78,-227),Vector2(126,-285),
		Vector2(-84,-98),Vector2(102,-122),Vector2(96,-29),
		Vector2(0.18,0),Vector2(-0.95,0.19)]],

	[9, [Vector2(15,-163),Vector2(39,-261),Vector2(66,-297),
		Vector2(11,-258),Vector2(-14,-195),Vector2(56,-226),
		Vector2(62,-266),Vector2(99,-211),Vector2(136,-275),
		Vector2(-49,-114),Vector2(125,-124),Vector2(96,-29),
		Vector2(0.43,0),Vector2(-0.08,0.19)]],

	[11, [Vector2(39,-181),Vector2(83,-274),Vector2(106,-307),
		Vector2(86,-291),Vector2(151,-285),Vector2(216,-293),
		Vector2(66,-268),Vector2(73,-197),Vector2(130,-243),
		Vector2(-20,-123),Vector2(135,-127),Vector2(96,-29),
		Vector2(0.65,0),Vector2(0.98,0.13)]],

	[15, [Vector2(44,-172),Vector2(92,-263),Vector2(117,-296),
		Vector2(96,-285),Vector2(157,-283),Vector2(216,-293),
		Vector2(68,-257),Vector2(64,-190),Vector2(127,-230),
		Vector2(-14,-121),Vector2(139,-123),Vector2(96,-29),
		Vector2(0.71,0),Vector2(1.12,0.18)]],

	[19, [Vector2(35,-155),Vector2(84,-243),Vector2(116,-273),
		Vector2(88,-253),Vector2(133,-199),Vector2(197,-229),
		Vector2(65,-241),Vector2(55,-179),Vector2(120,-213),
		Vector2(-25,-111),Vector2(136,-116),Vector2(96,-29),
		Vector2(0.62,0),Vector2(0.91,0.2)]],

	[24, [Vector2(-4,-159),Vector2(32,-255),Vector2(65,-287),
		Vector2(4,-251),Vector2(9,-180),Vector2(77,-217),
		Vector2(65,-256),Vector2(109,-207),Vector2(137,-273),
		Vector2(-63,-110),Vector2(118,-124),Vector2(96,-29),
		Vector2(0.24,0),Vector2(0.03,0.17)]],

	[28, [Vector2(-21,-179),Vector2(0,-282),Vector2(26,-318),
		Vector2(-27,-276),Vector2(-40,-206),Vector2(22,-252),
		Vector2(33,-288),Vector2(97,-252),Vector2(135,-313),
		Vector2(-85,-110),Vector2(102,-134),Vector2(96,-29),
		Vector2(0.02,0),Vector2(-0.35,0.08)]],
	[33,GUARD]
]

# Shin tap. Lift just enough to clear the floor, then snap back to stance.
const TAP = [
	[0,GUARD],

	[2, [Vector2(-25,-172),Vector2(-3,-275),Vector2(22,-310),
		Vector2(-30,-270),Vector2(-48,-204),Vector2(20,-234),
		Vector2(29,-277),Vector2(82,-232),Vector2(112,-299),
		Vector2(-83,-108),Vector2(94,-137),Vector2(75,-55),
		Vector2(0,-0.11),Vector2(-0.29,0.12)]],

	[5, [Vector2(-24,-192),Vector2(-26,-298),Vector2(-4,-337),
		Vector2(-53,-295),Vector2(-88,-232),Vector2(-28,-207),
		Vector2(6,-295),Vector2(68,-256),Vector2(93,-326),
		Vector2(-80,-119),Vector2(81,-180),Vector2(145,-113),
		Vector2(0.12,0.19),Vector2(-0.48,0.04)]],

	[8, [Vector2(-19,-191),Vector2(-25,-297),Vector2(-5,-337),
		Vector2(-50,-296),Vector2(-98,-246),Vector2(-46,-209),
		Vector2(7,-294),Vector2(72,-261),Vector2(92,-330),
		Vector2(-75,-121),Vector2(83,-178),Vector2(145,-113),
		Vector2(0.14,0.16),Vector2(-0.59,0.02)]],

	[11, [Vector2(-30,-184),Vector2(-20,-290),Vector2(4,-329),
		Vector2(-50,-291),Vector2(-76,-228),Vector2(-10,-207),
		Vector2(11,-289),Vector2(73,-253),Vector2(107,-316),
		Vector2(-88,-115),Vector2(86,-181),Vector2(55,-86),
		Vector2(0.04,0.33),Vector2(-0.39,0.06)]],

	[15, [Vector2(-19,-171),Vector2(4,-273),Vector2(32,-309),
		Vector2(-22,-271),Vector2(-26,-199),Vector2(37,-244),
		Vector2(34,-276),Vector2(101,-238),Vector2(126,-304),
		Vector2(-82,-107),Vector2(104,-130),Vector2(96,-29),
		Vector2(0,0),Vector2(-0.26,0.1)]],
	[18,GUARD]
]

# Heel thrust. Fold tightly before driving the heel forward at rib height.
const THRUST = [
	[0,GUARD],

	[3, [Vector2(-32,-162),Vector2(-7,-265),Vector2(23,-298),
		Vector2(-36,-263),Vector2(-56,-198),Vector2(12,-225),
		Vector2(25,-269),Vector2(92,-238),Vector2(118,-303),
		Vector2(-90,-98),Vector2(87,-136),Vector2(76,-46),
		Vector2(0,0.14),Vector2(-0.4,0.17)]],

	[6, [Vector2(-40,-201),Vector2(-45,-306),Vector2(-24,-342),
		Vector2(-71,-301),Vector2(-117,-248),Vector2(-55,-224),
		Vector2(-10,-304),Vector2(45,-260),Vector2(72,-328),
		Vector2(-92,-125),Vector2(68,-229),Vector2(28,-131),
		Vector2(0.14,0.72),Vector2(-0.62,0.04)]],

	[8, [Vector2(-23,-211),Vector2(-59,-311),Vector2(-45,-351),
		Vector2(-86,-302),Vector2(-147,-263),Vector2(-93,-221),
		Vector2(-29,-319),Vector2(33,-285),Vector2(62,-352),
		Vector2(-64,-134),Vector2(93,-217),Vector2(186,-207),
		Vector2(0.24,-0.49),Vector2(-0.86,-0.02)]],

	[12, [Vector2(-18,-211),Vector2(-61,-308),Vector2(-47,-349),
		Vector2(-86,-296),Vector2(-155,-269),Vector2(-101,-221),
		Vector2(-33,-315),Vector2(26,-287),Vector2(56,-352),
		Vector2(-58,-135),Vector2(96,-219),Vector2(186,-207),
		Vector2(0.28,-0.5),Vector2(-0.92,-0.04)]],

	[15, [Vector2(-30,-206),Vector2(-58,-309),Vector2(-44,-349),
		Vector2(-82,-302),Vector2(-142,-263),Vector2(-77,-232),
		Vector2(-24,-313),Vector2(42,-284),Vector2(70,-352),
		Vector2(-73,-129),Vector2(87,-249),Vector2(90,-157),
		Vector2(0.13,0.19),Vector2(-0.61,-0.01)]],

	[18, [Vector2(-41,-192),Vector2(-29,-297),Vector2(-3,-331),
		Vector2(-60,-295),Vector2(-96,-235),Vector2(-26,-221),
		Vector2(0,-296),Vector2(60,-253),Vector2(98,-316),
		Vector2(-102,-118),Vector2(68,-194),Vector2(26,-100),
		Vector2(0.05,0.63),Vector2(-0.32,0.06)]],

	[22, [Vector2(-16,-166),Vector2(12,-268),Vector2(41,-302),
		Vector2(-17,-266),Vector2(-29,-197),Vector2(35,-238),
		Vector2(45,-269),Vector2(113,-238),Vector2(137,-301),
		Vector2(-81,-105),Vector2(107,-129),Vector2(96,-29),
		Vector2(0,0),Vector2(-0.27,0.14)]],
	[26,GUARD]
]

# High wheel. Pull the foot under the body and lead with the knee. The
# counterarm unfolds to balance the leg, then gathers as the boot circles in.
const CUTTER = [
	[0,GUARD],

	[4, [Vector2(-15,-165),Vector2(17,-264),Vector2(43,-295),
		Vector2(-10,-260),Vector2(-29,-195),Vector2(38,-225),
		Vector2(49,-267),Vector2(120,-258),Vector2(167,-207),
		Vector2(-80,-102),Vector2(106,-124),Vector2(96,-29),
		Vector2(0,0),Vector2(-0.26,0.18)]],

	[7, [Vector2(-35,-186),Vector2(-29,-291),Vector2(-5,-329),
		Vector2(-54,-285),Vector2(-61,-212),Vector2(3,-251),
		Vector2(6,-296),Vector2(76,-314),Vector2(126,-376),
		Vector2(-101,-110),Vector2(86,-128),Vector2(96,-29),
		Vector2(0.06,0),Vector2(0.28,0.03)]],

	[9, [Vector2(-32,-203),Vector2(-48,-308),Vector2(-29,-349),
		Vector2(-67,-305),Vector2(-52,-235),Vector2(-5,-296),
		Vector2(-13,-316),Vector2(48,-363),Vector2(62,-439),
		Vector2(-95,-125),Vector2(74,-137),Vector2(96,-29),
		Vector2(0.18,0),Vector2(0.59,-0.14)]],

	[11, [Vector2(0,-190),Vector2(18,-292),Vector2(41,-330),
		Vector2(-11,-283),Vector2(-56,-227),Vector2(-1,-180),
		Vector2(47,-307),Vector2(106,-356),Vector2(146,-413),
		Vector2(-64,-122),Vector2(107,-136),Vector2(96,-29),
		Vector2(0.31,0),Vector2(-0.22,0.03)]],

	[12, [Vector2(16,-172),Vector2(62,-263),Vector2(90,-294),
		Vector2(28,-253),Vector2(-37,-216),Vector2(-59,-144),
		Vector2(86,-277),Vector2(148,-309),Vector2(212,-343),
		Vector2(-45,-118),Vector2(122,-128),Vector2(96,-29),
		Vector2(0.45,0),Vector2(-0.71,0.17)]],

	[13, [Vector2(30,-149),Vector2(81,-232),Vector2(115,-255),
		Vector2(41,-226),Vector2(-29,-208),Vector2(-97,-179),
		Vector2(102,-242),Vector2(161,-228),Vector2(200,-222),
		Vector2(-33,-107),Vector2(134,-116),Vector2(96,-29),
		Vector2(0.61,0),Vector2(-1,0.24)]],

	[16, [Vector2(34,-137),Vector2(98,-216),Vector2(132,-234),
		Vector2(57,-215),Vector2(-11,-196),Vector2(-82,-189),
		Vector2(114,-224),Vector2(155,-167),Vector2(206,-126),
		Vector2(-29,-105),Vector2(139,-112),Vector2(96,-29),
		Vector2(0.64,0),Vector2(-1.1,0.27)]],

	[20, [Vector2(17,-142),Vector2(68,-229),Vector2(98,-253),
		Vector2(33,-224),Vector2(-35,-209),Vector2(-94,-171),
		Vector2(90,-232),Vector2(95,-164),Vector2(139,-115),
		Vector2(-45,-104),Vector2(130,-112),Vector2(96,-29),
		Vector2(0.47,0),Vector2(-0.87,0.19)]],

	[26, [Vector2(-14,-163),Vector2(18,-263),Vector2(44,-296),
		Vector2(-12,-257),Vector2(-49,-199),Vector2(21,-188),
		Vector2(50,-269),Vector2(108,-219),Vector2(174,-246),
		Vector2(-78,-106),Vector2(111,-123),Vector2(96,-29),
		Vector2(0.15,0),Vector2(-0.44,0.1)]],

	[33, [Vector2(-25,-191),Vector2(-11,-294),Vector2(14,-332),
		Vector2(-37,-290),Vector2(-40,-218),Vector2(24,-260),
		Vector2(20,-297),Vector2(76,-253),Vector2(107,-321),
		Vector2(-97,-115),Vector2(89,-135),Vector2(96,-29),
		Vector2(0,0),Vector2(-0.1,0.05)]],
	[39,GUARD]
]

const MOVES = {"cast": CUTTER, "lp": JAB, "mp": HOOK, "hp": CROSS, "lk": TAP, "mk": THRUST}

# A monotone cubic keeps velocity through a passing pose, stops at a turn,
# and cannot overshoot a contact or push a planted boot through the floor.
static func slope(a: float,b: float) -> float:
	return 2.0*a*b/(a+b) if a*b>0 else 0.0

static func tangent(a: Vector2,b: Vector2) -> Vector2:
	return Vector2(slope(a.x,b.x),slope(a.y,b.y))

static func sample(keys: Array,tick: float,loop=false) -> Array:
	var i = 0
	while i+1<keys.size() and keys[i+1][0]<=tick:
		i += 1
	var j = (i+1)%keys.size()
	var a = keys[i][1]
	if tick==keys[i][0] or (j==0 and not loop):
		return a.duplicate()
	var b = keys[j][1]
	var before = keys[i-1] if i or loop else keys[i]
	var after = keys[(j+1)%keys.size()] if loop or j+1<keys.size() else keys[j]
	var span = float((keys[j][0] if j else 72)-keys[i][0])
	var start = maxf(1,keys[i][0]-before[0]+(72 if loop and i==0 else 0))
	var end = maxf(1,after[0]-keys[j][0]+(72 if loop and j==keys.size()-1 else 0))
	var u = (tick-keys[i][0])/span
	var out = []
	for k in COUNT:
		var speed = (b[k]-a[k])/span
		var incoming = tangent((a[k]-before[1][k])/start,speed)
		var outgoing = tangent(speed,(after[1][k]-b[k])/end)
		out.append(a[k].lerp(b[k],u*u*(3-2*u))+span*u*(1-u)*((1-u)*incoming-u*outgoing))
	return out

# The lead foot opens the stance on advance. The back foot moves first
# on retreat. Travel is measured in world pixels, including at the wall.
const STEP = 64.8
const WIDE = [
	Vector2(-5,-151),Vector2(29,-247),Vector2(57,-281),
	Vector2(2,-243),Vector2(-26,-177),Vector2(39,-210),
	Vector2(60,-251),Vector2(126,-214),Vector2(162,-277),
	Vector2(-101,-102),Vector2(120,-126)]

static func slide(p,f,prev,points: Array):
	var distance = (p.origin.x-prev.origin.x)*p.dir if prev!=null else 0.0
	p.gait_on = true
	p.phase = fposmod((prev.phase if prev!=null and prev.gait_on and prev.keyed else 0.0)+distance/STEP,2.0)
	var t = fposmod(p.phase,1.0)
	var lift = sin(t*PI)
	var swing = Vector2(STEP*(2*smoothstep(0,1,t)-t),-20*lift)
	var support = Vector2(-STEP*t,0)
	var lead = swing if p.phase<1 else support+Vector2(STEP,0)
	var back = support if p.phase<1 else swing-Vector2(STEP,0)
	var spread = 0.5-0.5*cos(p.phase*PI)
	var weight = 1.0 if f.walk else smoothstep(0,1,f.step_blend)
	var shift = Vector2(f.walk*9*f.step_blend,-6*lift)
	for k in WIDE.size():
		points[k] = points[k].lerp(WIDE[k],spread*weight)+shift*(0.5 if k>=BACK_KNEE else 1.0)
	points[ELBOW] += Vector2(-12,5)*sin(p.phase*PI)*weight
	points[GLOVE] += Vector2(13,-6)*sin(p.phase*PI)*weight
	points[BACK_KNEE] += Vector2(0,back.y*0.51)
	points[KNEE] += Vector2(0,lead.y*0.51)
	points[BOOT] += lead*weight
	p.rear += back*weight
	if not f.walk:
		# Lift a heel as the stance narrows after releasing the direction.
		var tap = 14*spread*sin(PI*weight)
		points[BOOT].y -= tap*smoothstep(0.4,0.8,weight)
		p.rear.y -= tap*(1-smoothstep(0.2,0.6,weight))

static func applies(f) -> bool:
	return f.y==0 and (f.pose=="ready" or (f.pose in ["attack","cast"] and not f.crouch and not f.action.air and MOVES.has(f.action.move)))

# Start standard moves from the same guard. A jump can end with a high
# action age, so the handoff is timed from the switch between renderers.
static func guard(p):
	var points = sample(STANCE,fposmod(p.time*60,72),true)
	p.hip = points[HIP]
	p.near_hand = points[FIST]
	p.far_hand = points[GLOVE]
	p.front = points[BOOT]
	p.rear = Vector2(BACK,-29)
	p.lean = (points[RIBS]-p.hip).angle()+PI/2
	p.twist = points[TURN].x

static func release(p,prev,f):
	if f.pose in ["hurt","down","guard"] or (not f.action.is_empty() and p.elapsed>=0):
		return
	p.key_exit = 3 if prev.keyed else prev.key_exit-1
	if p.key_exit and not p.blending:
		p.bridge(prev,p.key_exit*0.2)

static func ease_joints(b,previous,weight: float):
	for key in ["ribs","head","chin","shoulder","elbow","far_shoulder","far_elbow","knee","rear_knee"]:
		b[key] = lerp(b[key],previous[key],weight)

static func draw_pose(p,f,prev):
	p.keyed = true
	var points = sample(STANCE,fposmod(p.time*60,72),true)
	p.rear = Vector2(BACK,-29)
	p.gait_on = false
	if f.pose!="ready":
		var keys = MOVES[p.move]
		var age = float(f.age)
		if f.pose=="cast":
			p.projectile = true
			p.anchor = p.Contact.FAR
			# Map all three strengths to the drawing at release.
			if p.elapsed<=0:
				age = 13.0*f.age/f.action.start
			else:
				age = 13.0+26.0*p.elapsed/(f.action.end-f.action.start)
		var attack = sample(keys,age)
		# Enter from this beat of the guard and recover to the current beat.
		var weight = smoothstep(0,keys[1][0],age)*(1-smoothstep(keys[-2][0],keys[-1][0],age))
		for k in COUNT:
			points[k] = points[k].lerp(attack[k],weight)
		p.high_leg = p.move.ends_with("k")
		p.extension = smoothstep(-3,0,p.elapsed)*(1-smoothstep(f.action.active-1,f.action.active+4,p.elapsed))
		if p.move in ["lp","mp","lk","mk"]:
			var target = Vector2(f.action.reach,-f.action.height)
			var joint = BOOT if p.high_leg else (GLOVE if p.move=="lp" else FIST)
			target -= Vector2(36,4) if p.high_leg else Vector2(14,0)
			points[joint] = points[joint].lerp(target,p.extension)
	elif f.walk or (f.step_blend>0 and not f.crouch and prev!=null and prev.gait_on and prev.keyed):
		slide(p,f,prev,points)
	else:
		var low = smoothstep(0,1,f.blend)
		if p.landing>0:
			low = maxf(low,p.landing_force*0.39*sin(PI*p.landing/10))
		if low>0:
			for k in COUNT:
				points[k] = points[k].lerp(DUCK[k],low)

	p.hip = points[HIP]
	p.front = points[BOOT]
	p.near_hand = points[FIST]
	p.far_hand = points[GLOVE]
	p.rear_angle = points[FEET].x
	p.boot_angle = points[FEET].y
	p.rear += Vector2(51,28)-Vector2(51,28).rotated(p.rear_angle)
	p.front.y = minf(p.front.y,p.sole(p.boot_angle))
	p.twist = points[TURN].x
	p.lean = (points[RIBS]-p.hip).angle()+PI/2
	p.near_wrist = 0
	p.far_wrist = 0
	var b = Anatomy.new()
	p.body = b
	b.ribs = points[RIBS]
	b.head = points[HEAD]
	b.chin = points[TURN].y
	b.shoulder = points[SHOULDER]
	b.elbow = points[ELBOW]
	b.far_shoulder = points[LEAD]
	b.far_elbow = points[FORE]
	b.knee = points[KNEE]
	b.rear_knee = points[BACK_KNEE]

	# Keep the previous drawing through a cancel, then catch the new pose
	# before its first active tick. Ease both feet home when stopping early.
	if prev!=null:
		var amount = 0.0
		if f.pose!="ready" and f.age<3 and (prev.move!=p.move or prev.blending):
			amount = 1-smoothstep(-1,3,f.age)
		elif f.pose=="ready" and (not prev.keyed or prev.blending):
			amount = 0.64*(1-smoothstep(0,5,mini(f.age,10-p.landing)))
		if amount>0:
			p.blending = true
			p.bridge(prev,amount)
			ease_joints(b,prev.body,amount)
		elif not p.gait_on and f.step_blend>0 and prev.keyed:
			var end = f.step_blend/(f.step_blend+0.22)
			p.front = p.front.lerp(prev.front,end)
			p.rear = p.rear.lerp(prev.rear,end)
			b.knee = b.knee.lerp(prev.body.knee,end)
			b.rear_knee = b.rear_knee.lerp(prev.body.rear_knee,end)
		var travel = Vector2((p.origin.x-prev.origin.x)*p.dir,p.origin.y-prev.origin.y)
		b.scarf = prev.body.scarf.lerp(-(travel+p.hip-prev.hip).limit_length(32)*1.9,0.25)
	p.tip = p.far_hand if p.projectile else Vector2.ZERO
	b.hem = b.scarf*0.38+Vector2(-12*p.wind,0)
	b.neck = b.head+Vector2(-7,5)
	b.rotation = p.twist
	b.chest = p.lean+0.07
	b.pelvis = p.lean*0.57+p.twist*0.09
	b.waist = p.hip.lerp(b.ribs,0.42)+Vector2(-4,0)
	b.thigh = p.hip+Vector2(19,-5).rotated(b.pelvis)
	b.rear_thigh = p.hip+Vector2(-20,-4).rotated(b.pelvis)
	b.sleeve = 1.0+0.08*(1-p.extension)
