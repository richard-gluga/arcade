extends SceneTree
## Fixed-tick edge cases and event progression, independent of the invoking profile.
const Game = preload("res://scripts/game.gd")
const Race = Game.Race
const League = Race.League
const FULL := {"engine":2,"tires":2,"armor":2,"rockets":2,"nitro":2}
const GAS := {"gas":true,"brake":false,"steer":0.0,"mine":false,"rocket":false,"boost":false}
var failed := false
var checked := 0

func expect(test: bool, description: String):
	checked+=1
	if not test:
		failed=true
		push_error(description)

func _initialize():
	var race:=Race.new()
	race.reset()
	race.countdown=0
	for n in 2:
		var car: Dictionary=race.cars[n]
		car.s=race.road.length*3-(.22 if n==0 else .12)
		car.lap=3
		car.speed=24
	race.tick(GAS)
	expect(race.cars[0].finish>race.cars[1].finish and race.rank_of(race.cars[0])==2,"photo finish orders sub-tick crossings")
	race.cars[1].finish=race.cars[0].finish
	expect(race.rank_of(race.cars[0])+race.rank_of(race.cars[1])==3,"same tick has one winner")
	race.reset()
	race.countdown=0
	var player: Dictionary=race.cars[0]
	player.speed=13
	player.charge=.99
	expect(not race.nitro_ready(player),"partial bars never report ready")
	var push:=GAS.duplicate()
	push.boost=true
	race.tick(push)
	for i in 8: race.tick(GAS)
	expect(player.boost>0 and player.charge==0,"late boost tap buffered")
	player.charge=.2
	push.shield=true
	race.shots.append({"s":player.s,"x":player.x,"owner":5,"mine":true,"ttl":5.0})
	var restored:=Race.new()
	expect(restored.restore(JSON.parse_string(JSON.stringify(race.snapshot()))),"sixth rival shot restores")
	restored.tick(push)
	expect(restored.cars[0].charge>.5 and restored.cars[0].hit==0,"shield parry earns charge")
	var league:=League.new()
	var tour:=Game.Tour.new()
	expect(not league.lock_message(League.CUP,tour).is_empty(),"cup locked at start")
	var shop:=Game.Shop.new()
	for id in 25:
		tour.record(id,1,100)
		race.reset(Race.Drivers.JETT,Race.Vehicles.RAZOR,FULL,id,League.PLUS)
		expect(race.road.variant==1 and race.road.length>0,"reverse road")
		race.cars[0].finish=80
		expect(league.record(race)>=850 and league.plus==id+1,"advance reverse series")
		expect(not league.record(race),"no duplicate medals or series prizes")
		if id%5==4:
			race.reset(Race.Drivers.JETT,Race.Vehicles.RAZOR,FULL,id,League.CUP)
			race.cars[0].finish=90
			expect(league.record(race)>=1350 and league.cup_car=="razor","single-car cup")
	expect(league.cup==5 and league.lock_message(League.SECRET,tour).is_empty(),"bonus course unlocked")
	for index in range(1,League.NAMES.size()):
		var track:=league.course(index,4)
		race.reset(Race.Drivers.KITE,Race.Vehicles.RAZOR,FULL,track,index,2)
		race.countdown=0
		for frame in 14400:
			race.tick({},true)
			if frame==194:
				expect(restored.restore(JSON.parse_string(JSON.stringify(race.snapshot(),"",true,true))),"resume event %d"%index)
				restored.tick({},true)
			if frame==195:
				expect(is_equal_approx(restored.cars[0].s,race.cars[0].s) and restored.series==index,"deterministic replay")
			if race.cars[0].finish: break
		expect(race.cars[0].finish>0,"event %d terminates"%index)
		if not race.armed(): expect(race.shots.is_empty() and race.strikes==0,"no weapons")
		if index==League.TIME:
			expect(league.record(race)>0 and league.ghosts["4"].size()>500,"personal best saved")
		if index==League.VERSUS:
			expect(not league.record(race) and league.duel_time>0,"P1 ghost")
			var loaded:=League.new()
			loaded.restore(JSON.parse_string(JSON.stringify(league.snapshot())),shop)
			expect(loaded.course(index,0)==4 and loaded.duel.parts.engine==2 and loaded.ghosts.has("4"),"handoff retains build and time trial")
			race.target_time=loaded.duel_time+1
			loaded.record(race)
			expect(race.victory() and loaded.duel_time==0 and loaded.previous.is_empty(),"P2 clears handoff")
		if index==League.DERBY: expect(absf(race.elapsed-90)<.02,"90 second timer")
		if index==League.OUT: expect(race.failed or race.eliminated==4,"pairs cut from knockout")
		print("Event ",League.NAMES[index]," finished in ",snappedf(race.elapsed,.1),"s, wrecks ",race.wrecks)
	print("EVENTS ", "FAIL" if failed else "PASS"," / ",checked," checks")
	quit(int(failed))
