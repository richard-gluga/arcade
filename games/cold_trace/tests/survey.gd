extends SceneTree

const Campaign = preload("res://scripts/campaign.gd")
const Contract = preload("res://scripts/contract.gd")
const DT := 1.0/60
var m
var failures := 0

func check(ok: bool, reason: String):
	if not ok:
		push_error("%02d %s / %s"%[m.id,m.title,reason])
		failures+=1

func _initialize():
	var routes = JSON.parse_string(FileAccess.get_file_as_string("res://tests/routes.json"))
	var fingerprints := []
	for id in range(2,Campaign.COUNT+1):
		m=Contract.new(id)
		check(m.clear(m.player),"spawn")
		var fingerprint=[m.blocks,m.boxes]
		check(not fingerprints.has(fingerprint),"duplicate floor plan")
		fingerprints.append(fingerprint)
		for row in Campaign.FILES[id-1].map.strip_edges().split("\n"):
			check(row.length()*2==m.bounds.x,"map width")
		var seen := false
		for j in 1800:
			m.tick(DT,Vector2.ZERO,false)
			if m.watched: seen=true
		check(not seen,"unsafe insertion")
		for k in m.paths.size():
			if m.paths[k].size()>1 and not m.agents[k].get("standby",false):
				check(m.agents[k].stride>15,"stuck patrol")
		m=Contract.new(id)
		var actions=routes["%02d"%id]
		for i in actions.size():
			play(actions[i])
			if i==actions.size()/2:
				var snapshot=m.snapshot()
				m=Contract.new(id)
				m.restore(bytes_to_var(var_to_bytes(snapshot)))
				check(snapshot==m.snapshot(),"resume")
		check(m.outcome=="clear","failed route at %s"%m.verb())
		check(Campaign.bonus_met(m),"missed optional order")
		print("%02d  %s  %.1f  %s  alerts=%d"%[id,m.title,m.time,m.outcome,m.alerts])
		if OS.has_environment("DELAY_SWEEP") and id in [3,10,14,16,17,22,24,27,28,31]:
			check_delays(id,actions)
	print("Campaign / ",failures," failed checks")
	quit(int(failures>0))

# Give the player 300 ms of hesitation at each step in turn. Each attempt
# starts from the same patrol phase. Only completion is required here.
func check_delays(id: int,actions: Array):
	var clears:=0
	for delay in actions.size():
		m=Contract.new(id)
		for i in actions.size():
			if i==delay: rest(18)
			play(actions[i])
			if m.outcome!="": break
		check(m.outcome=="clear","timing at step %d"%delay)
		if m.outcome=="clear": clears+=1
	print("Timing %02d  %d/%d"%[id,clears,actions.size()])

func rest(count: int):
	for j in count: m.tick(DT,Vector2.ZERO,true)

# Recorded walks are grid destinations and sneak flags. Drive the real simulation
# at 60 Hz with collision, sight, hearing, active timers and one mid-route reload.
func play(act: Array):
	match act[0]:
		"extra":
			check(m.extra_prompt()!="","service prompt")
			m.extra_use()
		"use":
			check(m.in_reach(),"invalid interaction")
			m.use()
		"wait": rest(int(act[1]))
		"smoke":
			if m.selected!="Smoke": m.swap_tool()
			m.begin_aim()
			m.toss()
			rest(32)
			check(m.mist>0 and m.cloud==m.player,"smoke at feet")
		"bell","lure","jam":
			if act[0]=="jam" and m.selected!="Pulse" or act[0]=="bell" and m.selected!="Decoy": m.swap_tool()
			m.begin_aim()
			var dest: Vector2=Vector2(act[1],act[2])-m.player
			check(m.aiming and dest.length()<=7.001,"illegal throw")
			if act.size()>3:
				for j in 140:
					var delta: Vector2=dest-m.aim
					if delta.length()<.12: break
					m.tick(DT,Vector2.from_angle(roundf(delta.angle()/(PI/4))*PI/4),true)
			else:
				m.aim=dest
				rest(24)
			m.toss()
			rest(252 if act[0]=="lure" else 32)
		_:
			var target=Vector2(act[0],act[1])*2+Vector2.ONE
			var quiet=act[2]==1
			var step=(2.25 if quiet else 4.25)*(0.68 if m.carrying else 1.)*DT
			var duration=ceili(m.player.distance_to(target)/step)
			for j in duration+(110 if m.id in [33,35] else 0):
				if m.id>31 and m.player.distance_to(target)<.01: break
				var move:Vector2=(target-m.player)/step
				m.tick(DT,move.limit_length(1.),quiet)
			check(m.player.distance_to(target)<.01,"blocked route")
