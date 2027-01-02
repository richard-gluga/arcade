extends RefCounted
## Body drawings for standing attacks and techniques that replace a projectile.
## Windup, extension and release track combat ticks, so a freeze holds contact.
const R = preload("roster.gd")

static func apply(p,f):
	var a = f.action
	var k = a.tech
	var age = p.elapsed
	var load = smoothstep(-a.start,-a.start*0.48,age)*(1-smoothstep(-a.start*0.48,0,age))
	var hit = smoothstep(-mini(6,a.start),0,age)
	var relax = smoothstep(a.active-1,a.active+0.72*(a.end-a.start-a.active),age)
	var drive = hit*(1-relax)
	var end = 1-smoothstep(a.start+a.active-1,a.end,f.age)
	var turn = smoothstep(-a.start*0.8,0,age)*end
	var swing = sin(PI*hit)+sin(PI*relax)*0.5
	var tip = Vector2(a.reach,-a.height)
	p.extension = drive
	p.tech = k
	p.anchor = p.Contact.NEAR
	p.lean += 0.25*turn
	p.shoulder_roll += 30*turn-14*load
	p.near_wrist += 0.42*drive-0.31*load
	p.twist += 0.8*turn-0.74*load
	p.hip += Vector2(28,11)*turn
	p.front.x += 20*turn
	p.flex += 0.15*turn
	match k:
		"haft","thrust","fork","harpoon","reap":
			var angle = {"haft":-0.07,"thrust":-0.04,"fork":-0.64,"harpoon":0.07,"reap":0.34}[k]
			p.shaft = lerp_angle(-1.16-0.9*load,angle,drive)
			var axis = Vector2.from_angle(p.shaft)
			p.length = lerpf(196,242 if k=="harpoon" else 190,drive)
			var grip = tip-Vector2.from_angle(angle)*p.length
			p.hip.y += 73*turn if k=="reap" else -22*turn if k=="fork" else 15*turn
			p.lean -= 0.46*turn if k=="fork" else -0.15*turn
			p.near_hand = p.near_hand.lerp(Vector2(-93,-251),load).lerp(grip,drive)
			if a.count>1:
				# Each prong thrust reaches its apex on the next impact.
				var beat = sin(PI*age*a.count/a.active)*drive
				p.near_hand += Vector2(-76*absf(beat),beat*41)
				p.twist -= 0.86*absf(beat)
			p.far_hand = p.far_hand.lerp(p.near_hand+axis*91,maxf(load,drive))
			p.front.x += 31*turn
		"sweep":
			p.high_leg = true
			p.anchor = p.Contact.KICK
			p.hip += Vector2(-45,81)*turn
			p.lean -= 0.8*turn
			p.front = p.front.lerp(tip,drive)+Vector2(-30,-62)*swing
			p.near_hand = p.near_hand.lerp(Vector2(-148,-48),turn)
			p.far_hand = p.far_hand.lerp(Vector2(64,-201),turn)
			p.boot_angle = -0.28*drive
		"shin","heel","whirl","scissor","talon","rudder","sky","blink","skip","dropkick","dive":
			p.high_leg = true
			p.anchor = p.Contact.KICK
			p.hip_open = 19*drive-8*load
			p.boot_angle = -0.34*drive
			var foot = tip-Vector2(34,6)
			p.front = p.front.lerp(Vector2(34,-143),load).lerp(foot,drive)
			p.front.y -= swing*(23 if f.low else 64)
			p.hip.y -= 13*load
			p.near_hand = p.near_hand.lerp(Vector2(-106,-238),turn)
			p.far_hand = p.far_hand.lerp(Vector2(102,-281),turn)
			p.lean -= 0.69*turn
			match k:
				"scissor":
					var snap = smoothstep(0.1,0.6,float(age)/a.active)*drive
					p.front.y -= 92*snap
					p.front.x -= 51*sin(snap*PI)
					p.twist -= snap
				"heel","whirl","sky":
					p.hip.y -= 35*turn
					p.lean -= 0.37*turn
					p.boot_angle -= 0.49*drive
					p.near_hand.y += 97*turn
					p.front.y += (74 if k=="sky" else -52)*swing
				"rudder":
					p.hip.y += 73*turn
					p.lean -= 0.75*turn
					p.near_hand = p.near_hand.lerp(Vector2(-169,-34),turn)
					p.rear.x += 53*turn
				"talon","skip":
					p.front.y -= 42*swing
					p.far_hand.x -= 146*turn
					p.near_hand.y += 83*turn
				"dropkick","dive","blink":
					p.lean -= (0.94 if k=="dropkick" else 0.46)*turn
					p.hip.y -= 38*turn
					p.front.y -= 70*swing
					p.far_hand = p.far_hand.lerp(Vector2(-88,-341),turn)
					if k=="dropkick":
						p.rear = p.rear.lerp(foot+Vector2(-43,55),turn)
						p.rear_angle = -0.33*turn
					else:
						p.rear = p.rear.lerp(Vector2(-110,-155),turn)
						p.near_hand = p.near_hand.lerp(Vector2(-186,-199),turn)
		"knee","stomp","quake":
			var stamp = k!="knee"
			p.front = p.front.lerp(Vector2(7,-145),load).lerp(Vector2(142,-33) if stamp else Vector2(59,-98),drive)
			p.hip.y += (67 if stamp else -26)*turn-23*load
			p.lean -= (0.14 if stamp else 0.56)*turn
			p.knee_lift = turn if not stamp else load*0.77
			p.high_leg = true
			p.near_hand = p.near_hand.lerp(Vector2(-61,-368),load).lerp(Vector2(-6,-148) if stamp else Vector2(89,-238),turn)
			p.far_hand = p.far_hand.lerp(Vector2(152,-203) if stamp else Vector2(127,-281),turn)
			if k=="quake":
				p.lean += 0.56*turn
				p.near_hand = p.near_hand.lerp(Vector2(159,-38),drive)
				p.far_hand = p.far_hand.lerp(Vector2(207,-66),drive)
		"vault","cartwheel":
			# Plant a hand on the deck before transferring weight to the
			# opposite boot. Let the other foot chase the leading arc.
			var flip = smoothstep(-a.start*0.63,0,age)*end
			var follow = smoothstep(0,a.active*0.8,age)
			var split = sin(follow*PI)
			p.hip = p.hip.lerp(Vector2(11,-216),flip)
			p.lean = lerpf(p.lean,-2.48+0.45*follow,flip)
			p.near_hand = p.near_hand.lerp(Vector2(-128,-29),flip)
			p.far_hand = p.far_hand.lerp(Vector2(18,-36),flip)
			p.front = p.front.lerp(Vector2(211-107*follow,-279-95*split),flip)
			p.rear = p.rear.lerp(Vector2(-98+302*follow,-382+104*follow),flip)
			p.rear_angle = -1.2*flip
			p.boot_angle = -0.7*flip
			p.high_leg = true
			p.anchor = p.Contact.KICK
			p.twist = -0.4*flip
			p.flex = 0.0
		"shoulder","bulldoze","horn","haftbutt","beak","elbow":
			var ram = k in ["bulldoze","horn","haftbutt","beak"]
			p.hip.y += 58*turn if ram else 25*turn
			p.lean += (0.73 if ram else 0.5)*turn
			p.front.x += 52*turn
			p.rear.x += 47*turn
			p.far_hand = p.far_hand.lerp(Vector2(59,-177),turn)
			p.near_hand = p.near_hand.lerp(Vector2(-85,-106) if ram else Vector2(75,-258),turn)
			p.twist += 0.4*turn
			if k=="horn":
				# Drive upward from a squat. The longer bulldoze stays level.
				p.hip.y += 52*load-43*turn
				p.lean -= 0.26*turn
				p.near_hand = p.near_hand.lerp(Vector2(142,-197),turn)
				p.far_hand = p.far_hand.lerp(Vector2(173,-231),turn)
			elif k=="bulldoze":
				p.rear.x -= 63*turn
				p.near_hand = p.near_hand.lerp(Vector2(-142,-211),turn)
				p.far_hand = p.far_hand.lerp(Vector2(46,-109),turn)
			p.extension = 0
		"bear","maul","winch","pounce","lunge":
			var grapple = smoothstep(0,a.active+6,age)*float(f.connected)*end
			p.hip += Vector2(5,47)*turn-Vector2(20,67)*grapple
			p.lean += 0.24*turn-0.94*grapple
			p.far_hand += Vector2(5,-86)*load
			p.near_hand += Vector2(-48,76)*load
			p.near_hand = p.near_hand.lerp(Vector2(minf(tip.x,201),tip.y+41),drive)+Vector2(-70,-114)*grapple
			p.far_hand = p.far_hand.lerp(Vector2(minf(tip.x,209),tip.y-38),drive)+Vector2(-48,-75)*grapple
			p.front.x += 32*turn
			if k=="bear" and f.connected:
				var slam = smoothstep(8,15,age)*end
				p.lean += 1.48*slam
				p.hip.y += 88*slam
				p.near_hand = p.near_hand.lerp(Vector2(183,-57),slam)
				p.far_hand = p.far_hand.lerp(Vector2(191,-92),slam)
			p.anchor = p.Contact.PALMS
		"eclipse","sow","whirlpool","pump","copy","flood":
			var floor_cast = k in ["sow","whirlpool","flood"]
			if floor_cast:
				p.hip.y += 83*turn
				p.lean += 0.55*turn
				p.near_hand = p.near_hand.lerp(Vector2(171,-36),drive)
				p.far_hand = p.far_hand.lerp(Vector2(-65,-265),turn)
				p.front.x += 29*turn
			elif k=="copy":
				p.near_hand = p.near_hand.lerp(Vector2(117,-219),drive)
				p.far_hand = p.far_hand.lerp(Vector2(112,-352),turn)
				p.hip.x -= turn*47
				p.lean -= 0.5*turn
			else:
				p.near_hand = p.near_hand.lerp(Vector2(52,-163),load).lerp(Vector2(-45,-432),turn)
				p.far_hand = p.far_hand.lerp(Vector2(145,-313),turn)
				p.lean -= 0.38*turn
				p.hip.y -= 28*turn
		"claw","rip","rake","knife","reverse","ambush","fan","bloom","parasol","chop","wing":
			var backhand = k in ["reverse","rip","fan","wing"]
			var lift = -1 if backhand else 1
			var end_x = minf(189,tip.x-26)
			p.near_hand = p.near_hand.lerp(Vector2(-69,-238-lift*108),load)
			p.near_hand = p.near_hand.lerp(Vector2(end_x,tip.y),drive)
			p.near_hand.y -= 87*lift*swing
			p.near_hand.y += 97*lift*turn*smoothstep(0,a.active+4,age)
			p.near_wrist += 1.11*turn*lift
			p.far_hand = p.far_hand.lerp(Vector2(19,-264+71*lift),turn)
			p.twist -= 1.63*turn if backhand else 0.0
			p.front.x += 29*turn
			if k in ["rake","parasol","ambush"]:
				var cut = sin(PI*clampf(age*float(a.count)/a.active,0,a.count))*drive
				p.far_hand = p.far_hand.lerp(Vector2(207,tip.y-71*cut),absf(cut))
				p.near_hand.x -= 88*absf(cut)
				p.twist -= 1.18*absf(cut)
		"piston","cable","drag","anchor":
			var angle = (0.47 if k=="drag" else 0.17 if k=="anchor" else 0.02)
			p.shaft = lerp_angle(-0.4-1.98*load,angle,drive)
			p.length = lerpf(54,maxf(58,tip.x-134),drive)
			p.hip.y += (54 if k=="drag" else 3)*turn
			p.lean += 0.35*turn if k=="drag" else -0.19*turn
			p.near_hand = p.near_hand.lerp(Vector2(-46,-342),load).lerp(tip-Vector2.from_angle(angle)*p.length,drive)
			p.far_hand = p.far_hand.lerp(Vector2(144,-274),turn)
		"quill","brush","script","glyph","thorn","vine","lash","snag":
			var low = k in ["script","lash"]
			p.shaft = lerp_angle(-1.05-1.5*load,0.59 if low else -0.06,drive)
			p.length = lerpf(138,157 if low else 139,drive)
			p.hip.y += 57*turn if low else 0.0
			p.lean += 0.3*turn if low else -0.23*turn
			p.near_hand = p.near_hand.lerp(Vector2(-119,-272),load).lerp(tip-Vector2.from_angle(p.shaft)*p.length,drive)
			p.near_hand.y -= 59*swing
			p.far_hand = p.far_hand.lerp(Vector2(53,-293),turn)
			p.front.x += 36*turn
		"moon","orbit","halo","arc","pixel","slice","crash":
			p.lean -= 0.51*turn
			p.hip.x -= 38*turn
			p.near_hand = p.near_hand.lerp(Vector2(-83,-315),load).lerp(Vector2(117,tip.y),drive)
			p.far_hand = p.far_hand.lerp(Vector2(-85,-167),turn)
			p.front.y -= 45*turn
			if k=="crash":
				p.hip.y += 54*turn
				p.near_hand.y += 108*turn*cos(PI*clampf(float(age)/a.active,0,1))
			if k=="arc":
				p.lean += 0.59*turn
				p.near_hand.x += 61*drive
				p.front.y += 45*turn
		"jab","body","paddle","scoop","loop","flurry","drum","palm":
			var arc = 1 if k in ["scoop","loop","paddle"] else -1
			var fist = tip-Vector2(12,0)
			var close = Vector2(43,-278)
			var combo = clampf(float(age)/a.active,0,1)
			var beat = sin(PI*combo*a.count)*drive
			var change = absf(beat) if a.count>1 else 0.0
			p.near_hand = p.near_hand.lerp(close+Vector2(-91,72*arc),load).lerp(fist.lerp(close,change),drive)
			p.near_hand.y += (67*arc*swing+42*beat)
			p.far_hand = p.far_hand.lerp(close.lerp(fist,change),turn)
			p.twist -= 1.57*change
			if k=="jab":
				p.anchor = p.Contact.FAR
				p.far_hand = p.far_hand.lerp(fist,drive)
				p.near_hand = p.near_hand.lerp(close,turn)
				p.twist -= 1.62*turn
			if k in ["scoop","paddle","body"]:
				p.hip.y += 39*turn
				p.lean += 0.28*turn
			if k=="loop" or k=="drum":
				p.hip.y += 45*load-24*turn
				p.near_hand.y += 31*swing
				p.front.x -= 43*turn
			if k=="palm":
				p.lean -= 0.19*turn
				p.front.y -= 72*turn
	p.cross = clampf(p.twist,-1,1)*39
	p.head_tilt = -p.lean*0.3
