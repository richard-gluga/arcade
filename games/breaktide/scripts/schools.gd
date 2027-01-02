extends RefCounted
## A clean first blow opens one otherwise illegal link. No second reward
## until the opponent recovers, even if the ender has several hits.
const R = preload("roster.gd")
const BOOK = [
	["mp","lk","Furnace","Stock a white-hot shot and cancel into fire."],
	["mk","lk","Undertow","Drag the rival in for a grounded follow-up."],
	["mp","cast","Bear hug","Chain a body blow straight into Bear Trap."],
	["mk","cast","Back door","Warp behind and cut back through their guard."],
	["mk","mp","Updraft","Ride the launch and strike in midair."],
	["lk","mk","Blood oath","Spend 24 HP for a marked lunge. Feed with heavy kick."],
	["mk","lk","Kickstart","Rebound to safety and throw a cutter."],
	["mk","mp","Keelhaul","Reel in a rival and reverse positions."],
	["mp","mk","Fan dance","Vault backward and spread a fan on landing."],
	["mk","lp","Live wire","Cancel the final jab into a free forward dash."],
	["mk","mp","Inkwell","Bank ink for a faster, heavier shot. Parries also fill it."],
	["lk","hk","Pelt snare","Turn a close knee into a guaranteed maul."],
	["mp","lk","Tribute","Steal up to 16 meter on the sweep."],
	["mp","mk","Thermal","Lift off with a fresh airborne dive."],
	["mp","lk","Tide pool","Plant a bubble. Tap either way to steer it."],
	["mp","mk","Bedrock","Carry one hit of armor into your next attack."],
	["mk","mp","Moonwalk","Spring out to column range and recover early."],
	["mk","lk","Bramble","Bind the rival in place for a thorn setup."],
	["mk","mp","Afterimage","Repeat the slash after a delay at the same spot."]]

static func link(f,next):
	var book = BOOK[f.id]
	return f.action.get("confirm",false) and f.action.move==book[0] and next==book[1] and f.y==0

static func prepare(f,linked):
	var a = f.action
	if f.stock and a.move in ["cast","rise","rush","hp","hk"]:
		if f.id==R.CRAG:
			f.armor = true
			f.stock = false
		elif f.id==R.SUMI and a.move=="cast":
			a.damage += 28
			a.end -= a.start-7
			a.start = 7
			f.stock = false
	if not linked: return
	a.link = true
	a.end -= a.start-7
	a.start = 7
	if f.id==R.VEX and f.hp>24:
		f.hp -= 24
		a.damage += 46 if f.hp>300 else 65

static func hit(d,i,last):
	var f = d.fighters[i]
	var o = d.fighters[1-i]
	var a = f.action
	if a.is_empty() or not last or a.air: return
	if a.move==BOOK[f.id][0] and not f.rewarded:
		a.confirm = true
	if not a.get("link",false) or f.rewarded: return
	f.rewarded = true
	f.links += 1
	f.callout = BOOK[f.id][2]
	f.show = 52
	d.effect("guard",o.at(0,-182),i,10,0.64)
	var dir = f.dir
	match f.id:
		R.FLINT:
			f.ember = 240
			o.vx = dir*3
		R.RILL:
			o.vx = -dir*14
			o.stun += 6
		R.ROOK:
			o.crushed = true
			o.vy = -22
		R.NYX:
			o.vx = dir*15
			f.invul = 8
		R.KITE,R.ZEPH:
			o.vy = -15
			o.fall = true
			f.vy = -14 if f.id==R.KITE else -18
			f.vx = 5*dir
			f.air_cast = false
			d.neutral(f)
		R.VEX:
			o.curse = 180
			o.vx = 0
		R.MAKO:
			f.vx = -22*dir
			f.invul = 6
		R.BRASS:
			var x = f.x
			f.x = o.x
			o.x = x
			f.dir = -dir
			o.dir = dir
			o.vx = 0
		R.PEONY:
			f.vx = -8*dir
			f.vy = -9
			f.fan = true
		R.VOLT:
			d.neutral(f)
			f.pose = "dash"
			f.vx = 12*dir
			f.invul = 5
		R.SUMI,R.CRAG: f.stock = true
		R.TAIGA:
			o.vx = -dir*11
			o.vy = -18
		R.REGENT:
			var tax = mini(16,o.meter)
			o.meter -= tax
			f.meter = mini(100,f.meter+tax)
		R.CORAL,R.HEX:
			f.copy_low = false
			d.Fields.place(d,i)
			var zone = d.fields.back()
			zone.x = clampf(o.x+dir*(145 if f.id==R.CORAL else 43),-838,838)
			zone.power = 42
			if f.id==R.HEX:
				zone.age = -28
				zone.wait = 27
				o.vx = dir*8
		R.LUMA:
			f.vx = -31*dir
			a.end = f.age+5
		R.BRIAR: o.bound = 85
