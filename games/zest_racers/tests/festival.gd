extends SceneTree
const Race = preload("res://scripts/race.gd")
const League = preload("res://scripts/league.gd")
const DT := 1.0/120
var issues := 0

func check(value, reason):
	if not value:
		printerr("FAIL ",reason)
		issues += 1

func _initialize():
	items()
	pickups()
	skills()
	events()
	competition()
	print("New powers, signatures, trick scoring, hazards, arena, elimination, daily and progression. Failures ",issues)
	quit(1 if issues else 0)

func items():
	for item in range(10,20):
		var r := Race.new()
		var p = r.cars[0]
		var b = r.cars[1]
		p.held = item
		b.s = p.s+5
		b.x = p.x
		if item==Race.REWIND:
			# Old saves can contain a position on the road before the fork.
			p.s = r.track.cut.start+37
			p.x = r.track.cut.lane
			p.branch = true
			p.history = [Vector4(1,p.s-60,0.1,34)]
			p.route_history = [false]
			p.spin = 0.5
			p.jammed = 1.0
		r.activate(0)
		check(p.held<0,"consume "+str(item))
		match item:
			Race.CHICKEN,Race.TWISTER,Race.FRUIT:
				if item==Race.CHICKEN:
					check(r.objects.size()==5,"flock")
				for f in 9:
					r.advance_objects(DT)
				check(b.hit>0 and p.hits>0,"attack "+str(item))
			Race.JELLY:
				check(p.jump and p.jelly,"bounce")
			Race.MAGNET:
				p.s = r.track.gates[0]-32
				r.collect(0,p.s)
				check(p.held>=0 and p.magnet_t>0,"magnet reach")
			Race.CLONE:
				r.spawn_object(1,Race.BEE,p.x,55,2.2,0,0)
				r.objects[0].s = p.s-14
				r.advance_objects(DT)
				check(r.objects[0].target<0,"break lock")
				r.hit(0,1,Race.JAM)
				check(p.hit==0 and p.clone==0,"decoy")
			Race.SLOW:
				check(b.slow>0,"slow")
			Race.REWIND:
				check(p.branch and p.x==r.track.cut.lane and p.s==r.track.cut.start+37,"rewind preserves pass and route")
				check(not p.spin and not p.jammed and p.boost>2,"rewind recovers in place")
			Race.DISCO:
				check(b.disco>0,"dance")
			Race.PORTAL:
				var s: float = r.objects[0].s
				p.s = s
				var rival_s: float = b.s
				r.advance_objects(DT)
				check(p.s==s and b.s==rival_s and p.boost>2 and b.boost>2,"shared boost without a jump")
				p.gate_cd = 0
				r.advance_objects(DT)
				check(p.turbo_count==1 and b.turbo_count==1,"one boost per kart per gate")
	var r := Race.new()
	var p = r.cars[0]
	r.spawn_object(1,Race.BEE,p.x,65,2.1)
	r.objects[0].s = p.s-18
	r.advance_objects(DT)
	check(p.warning>0,"rear threat")
	r.order = [0,1,2,3,4,5]
	var seen := {}
	for n in 200:
		var state := r.rng.state
		var item := r.draw_item(0)
		r.rng.state = state
		check(item==r.draw_item(5),"same roll for first and last")
		seen[item] = true
	check(seen.size()==Race.POWERS.size(),"full circuit item pool")

func pickups():
	var r := Race.new()
	var c = r.cars[0]
	c.s = r.track.gates[0]+0.1
	c.x = 0.0
	r.activate(0)
	check(c.item_status=="NO ITEM" and r.events.is_empty(),"empty press")
	r.collect(0,c.s-0.2)
	var first: int = c.held
	r.message(0,"LAP 2!")
	check(first>=0 and c.item_status=="PICKED UP" and c.item_flash>0 and r.events==["pickup"],"one pickup cue survives lap message")
	c.item_flash = 0.0
	c.s = r.track.gates[1]+0.1
	var seed_before := r.rng.state
	r.collect(0,c.s-0.2)
	check(c.held==first and c.item_status=="SLOT FULL" and r.cooldowns[4]==0 and r.rng.state==seed_before,"full slot leaves orange and RNG alone")
	c.spin = 0.4
	c.held = Race.CHICKEN
	r.activate(0)
	check(c.held==Race.CHICKEN and r.objects.is_empty(),"spin holds item")
	c.spin = 0.0
	r.activate(0)
	check(c.held<0 and c.last_item==Race.CHICKEN and c.item_status=="FIRED","shot confirmation")
	c.jump = 0.4
	r.collect(0,c.s-0.2)
	check(c.held<0,"jump misses orange")
	c.jump = 0.0
	r.collect(0,c.s-0.2)
	check(c.held>=0 and c.item_status=="PICKED UP","new orange replaces shot confirmation")
	r.activate(0)
	r.collect(0,c.s-0.2)
	check(c.held<0 and r.events.count("pickup")==2,"no duplicate pickup during cooldown")
	var arena := Race.new(0,0,0,10,1,false,942,{"mode":Race.BATTLE})
	c = arena.cars[0]
	arena.activate(0,true)
	check(c.item_status=="FIRED","battle ignores rear modifier")
	c.x = arena.track.gates[0].x
	c.s = arena.track.gates[0].y
	arena.collect(0,c.s)
	check(c.held>=0 and c.item_status=="PICKED UP" and arena.events.count("pickup")==1,"battle pickup feedback")

func skills():
	for i in 8:
		var r := Race.new(i)
		var p = r.cars[0]
		var b = r.cars[1]
		r.signature(0)
		check(p.charge==0,"recharge "+str(i))
		match i:
			0: check(p.dodge and p.immune,"dodge")
			1:
				check(p.double and p.jump,"hop")
				r.signature(0)
				check(not p.double and p.lift>3.6,"double hop")
			2: check(p.pull and p.target==1,"tongue")
			3: check(p.jump and p.slam,"slam")
			4:
				r.hit(0,1,Race.ICE)
				check(p.invisible and not p.hit,"vanish")
			5: check(p.trail and p.trail_kind==Race.ICE,"ice trail")
			6: check(b.slow,"sun blast")
			7: check(p.extra and p.boost,"roll")
	var r := Race.new()
	var p = r.cars[0]
	r.countdown = 0.6
	for i in 73:
		r.tick(DT,0,true,false,false)
	check(p.combo==1 and p.boost,"perfect start")
	r.jump(0,1.2,3)
	for i in 146:
		r.tick(DT,0,true,false,i==6)
	check(p.combo>=2 and p.peak>=2,"flip into chain")
	r.near_miss(0)
	check(p.combo>=3,"near miss")
	for i in 3:
		check(Race.tier(Race.THRESHOLDS[i])==i+1,"drift tier")
		p.drift = Race.THRESHOLDS[i]
		p.boost = 0
		r.drive(0,DT,0,true,false,false)
		check(p.boost>0.79+i*0.54,"drift boost")

func events():
	for id in Race.Course.COUNT:
		var r := Race.new(0,0,0,id)
		var c = r.cars[0]
		for z in r.track.zones:
			r.time = 0.0
			var pos: Vector3 = r.track.motion(z,r.time)
			for n in 60:
				if (z.type==r.track.BRIDGE and pos.y>=-1) or (z.type in [r.track.FISH,r.track.DOLPHIN,r.track.DRONE] and pos.y>=3.2) or (z.type==r.track.VENT and pos.y<2):
					r.time += 0.1
					pos = r.track.motion(z,r.time)
			c.s = z.s
			c.x = pos.x
			for key in Race.TIMERS:
				c[key] = 0.0
			r.track.interact(r,0,c.s-0.1,DT)
			check(c.s==z.s and c.x==pos.x,"zone moved kart "+r.track.NAMES[z.type])
			if z.type==r.track.FALLS:
				check(c.boost>2 and c.warp,"waterfall rewards driving through")
			check(c.hit or c.jump or c.warp or (z.type==r.track.EXPRESS and c.boost>1.9),"zone "+r.track.NAMES[z.type])
	var cut := Race.new(0,0,0,0,1,false,12,{"mode":Race.CUT})
	cut.countdown = 0.0
	for i in 5:
		cut.time = cut.cut_at
		cut.cars[0].s = 110.0
		cut.tick(DT,0,true,false,false)
		check(cut.survivors==5-i,"cut count")
	check(cut.done and cut.position==1,"cut winner")
	for id in [Race.Arena.BOWL,Race.Arena.BOWL+1]:
		var arena := Race.new(0,1,3,id,1,false,27,{"mode":Race.BATTLE})
		arena.countdown = 0
		for n in 9100:
			arena.tick(DT,0.37,true,false,n%23==1,true,n%100==3)
			if arena.done:
				break
		var lead = arena.cars[arena.order[0]]
		print(Race.TRACKS[id],"  ",snappedf(arena.time,0.1)," s   ",lead.score," hits")
		check(arena.done and (lead.score>=9 or arena.time>=75),"battle end")
		check(lead.score>0,"battle scoring")
		for c in arena.cars:
			check(arena.track.resolve(Vector2(c.x,c.s),1.3).distance_to(Vector2(c.x,c.s))<0.22,"arena bounds")

func competition():
	var settings := League.daily("2026-12-26")
	check(settings==League.daily("2026-12-26") and settings.seed!=League.daily("2026-12-27").seed,"daily schedule")
	var p = {"daily":"","stars":0,"mode":Race.DAILY,"trophies":{},"level":1}
	var r := Race.new(0,0,0,2,1,false,9,{"mode":Race.DAILY,"day":settings.day})
	League.award(p,r,3,false,false)
	League.award(p,r,1,false,false)
	check(p.stars==7,"daily bonus awarded once")
	p.mode = Race.SKY
	League.award(p,r,1,true,false)
	League.award(p,r,3,true,false)
	check(p.trophies[League.prize_key(p)]==3,"cup medal")
	for key in ["driver","kart","wheel","exhaust","costume"]:
		check(League.count(key,0)+2==League.count(key,20),"unlock "+key)
