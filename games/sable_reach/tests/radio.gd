extends SceneTree

const Game=preload("res://scripts/main.gd")
const Flight=preload("res://scripts/flight.gd")
const Profile=preload("res://scripts/profile.gd")
const Radio=preload("res://scripts/radio.gd")
var failures:=0
var earned:={}
var game: Game

func check(ok: bool,reason: String):
	if ok: return
	printerr("FAILED ",reason)
	failures+=1

func _initialize():
	var scratch:=OS.get_environment("SABLE_TEST_ROOT")
	if scratch.is_empty() or not OS.get_user_data_dir().begins_with(scratch+"/"):
		quit(2)
		return
	call_deferred("run")

func restored(f: Flight) -> Flight:
	var fresh:=Flight.new()
	var profile:=Profile.new()
	check(profile.save(f) and profile.restore(fresh),"load checkpoint")
	check(fresh.story.history==f.story.history and fresh.story.unread==f.story.unread,"recording order and read state")
	check(fresh.story.base==f.story.base and fresh.story.pending==f.story.pending,"order and queued calls")
	return fresh

func branches(alternate: bool):
	var f:=Flight.new()
	var p=f.pilot
	var a:=f.galaxy
	var s:=f.story
	s.collect(f)
	check(s.history.is_empty(),"no spoilers at launch")
	p.charted=true
	f.clamps=2
	f.decide(not alternate)
	s.collect(f)
	check(s.history==["buoy","broker" if alternate else "broadcast"],"recorder branch")
	p.convoy="active"
	if alternate: f.convoy_hit(100.)
	else: f.update_sector(f.STEP)
	s.collect(f)
	check(s.history.back()==("lost" if alternate else "safe"),"Lantern outcome")
	for i in 3: f.pass_gate()
	s.collect(f)
	check("choir" in s.history and "home" not in s.history,"survivors still at Choir")
	f.take_pod()
	f.dock(true)
	s.collect(f)
	s.send_ferry("lumen")
	check(s.base=="" and "home" not in s.history,"tow returns the pod")
	f.launch()
	f.take_pod()
	f.dock(false)
	s.collect(f)
	check("ferry" in s.history and "home" in s.history,"rescue complete")
	s.send_ferry("lumen" if alternate else "vesper")
	p.deliveries=1
	p.owned.append(5)
	f.op.record.wins.fill(1)
	f.op.record.fleet=1
	for i in range(1,49): a.d.flags[i]=126
	a.d.ports[1]=true
	a.d.ending=2 if alternate else 1
	s.collect(f)
	check(("citadel" in s.history)==alternate and ("refuge" in s.history)!=alternate,"ending consequences")
	check("reunion" in s.history and "all" not in s.history,"resolution without artefact spoilers")
	for region in 6: check("chapter%d"%region in s.history,"chapter "+str(region))
	var before:=s.history.duplicate()
	s.collect(f)
	check(before==s.history,"idempotent collection")
	restored(f)
	for id in [21,36]: a.d.echoes[id]=true
	a.d.echoes[84 if alternate else 69]=true
	a.recount()
	s.collect(f)
	check(("second" if alternate else "boots") in s.history and "footsteps" not in s.history,"one clue")
	a.d.echoes[84 if not alternate else 69]=true
	a.recount()
	s.collect(f)
	check("footsteps" in s.history,"linked discovery")
	restored(f)
	for id in range(1,97):
		a.d.echoes[id]=true
		a.d.flags[id]=126
	a.d.mythic.fill(true)
	a.recount()
	s.collect(f)
	check("six" in s.history and "mythic" in s.history,"endgame")
	var fresh:=restored(f)
	for key in fresh.story.history: earned[key]=true

func loading():
	var f:=Flight.new()
	f.pilot.charted=true
	var profile:=Profile.new()
	check(profile.save(f),"write fixture")
	var old: Dictionary=JSON.parse_string(FileAccess.get_file_as_string(Profile.PATH))
	old.erase("channel")
	for legacy in [true,false]:
		if not legacy:
			old.channel={"history":["home","ferry","vesper","buoy","buoy","fake"],"base":"vesper","unread":["home","ferry"]}
		var file:=FileAccess.open(Profile.PATH,FileAccess.WRITE)
		file.store_string(JSON.stringify(old,"",false,true))
		file.close()
		var fresh:=Flight.new()
		check(profile.restore(fresh),"optional radio block")
		check(fresh.story.history==["buoy"] and fresh.story.pending.is_empty() and fresh.story.base=="","quiet migration and no locked scenes")

func priority():
	var f:=Flight.new()
	var s:=f.story
	var sounds: Array=[]
	f.cue.connect(func(event): sounds.append(event))
	f.pilot.charted=true
	s.collect(f)
	f.air_time=0.
	f.remaining=0.
	s.tick(f,1.)
	check(s.live=="" and sounds.is_empty(),"nearby combat has priority")
	f.pos=f.SITES[3]
	s.tick(f,1.5)
	check(s.live=="buoy" and sounds.count("knock")==3,"three knocks")
	f.shots.append({"id":-1})
	s.tick(f,8.)
	check(s.live=="" and s.elapsed==1.5,"shot interrupts transmission")
	f.shots.clear()
	f.comm("Immediate order")
	s.tick(f,6.)
	check(s.live=="" and s.elapsed==1.5,"flight orders take priority")
	f.air_time=0.
	s.tick(f,4.5)
	check(sounds.count("knock")==4 and s.live=="buoy","fourth reply")
	var fresh:=restored(f)
	check(fresh.story.elapsed==s.BEAT,"resume at second speaker")
	fresh.story.tick(fresh,6.)
	check(fresh.story.pending.is_empty() and fresh.story.unread.is_empty(),"automatic receipt")
	check(restored(fresh).story.pending.is_empty(),"no repeats after saving")

func tap(key: JoyButton):
	for down in [true,false]:
		var input:=InputEventJoypadButton.new()
		input.button_index=key
		input.pressed=down
		Input.parse_input_event(input)
		Input.flush_buffered_events()
		await physics_frame
		await physics_frame

func controller():
	var f:=game.sim
	f.pilot.charted=true
	f.clamps=2
	f.decide(true)
	for i in 3: f.pass_gate()
	f.take_pod()
	f.dock(false)
	game.enter("dock",2)
	game.page=3
	game.save()
	var balance:=f.pilot.credits
	await tap(JOY_BUTTON_BACK)
	check(game.mode=="radio" and f.story.history[game.cursor]=="home","reunion on arrival")
	await tap(JOY_BUTTON_A)
	check(f.story.history[game.cursor]=="ferry","crew assignment")
	await tap(JOY_BUTTON_A)
	check(f.story.base=="vesper","Vesper patrol")
	await tap(JOY_BUTTON_B)
	check(game.mode=="dock" and game.page==3 and game.cursor==2,"refit selection preserved")
	f.launch()
	f.pos=f.PORT
	game.enter("flight")
	var tug:=game.world.traffic.ferry
	check(tug.visible and tug.position.distance_to(f.PORT)<320.,"at Vesper")
	game.enter("pause")
	var before:=f.time
	await tap(JOY_BUTTON_BACK)
	await tap(JOY_BUTTON_Y)
	await tap(JOY_BUTTON_DPAD_RIGHT)
	await tap(JOY_BUTTON_A)
	check(f.story.base=="lumen" and before==f.time and f.pilot.credits==balance,"move to Quay without charge or elapsed time")
	await tap(JOY_BUTTON_START)
	check(game.mode=="pause","return to pause")
	game.enter("flight")
	check(not tug.visible,"no duplicate at Vesper")
	f.pos=f.QUAY
	game.world.update_view(0.)
	check(tug.visible and tug.position.distance_to(f.QUAY)<320.,"at Lumen")
	restored(f)
	var a:=f.galaxy
	a.d.flags[1]=126
	a.d.flags[2]=126
	a.d.notice=0
	game.enter("chapter")
	game.save()
	await tap(JOY_BUTTON_BACK)
	check(f.story.history[game.cursor]=="chapter0","chapter shortcut")
	await tap(JOY_BUTTON_B)
	check(game.mode=="chapter" and a.d.notice==0,"chapter is still open")
	await tap(JOY_BUTTON_A)
	check(a.d.notice==-1 and game.mode=="flight","chapter confirmed")
	game.set_physics_process(false)
	a.d.ports[1]=true
	a.d.echoes[1]=true
	check(a.jump(f,1) and a.jump(f,0) and a.jump(f,1),"return to harbour")
	check("baking" in f.radio,"local return traffic")
	for id in range(1,49): a.d.flags[id]=126
	f.dock(false)
	game.enter("ending",1)
	game.atlas_input(true,false,0,0)
	check(game.mode=="workshop" and game.cursor==11 and "citadel" in f.story.history and "citadel" not in f.story.pending,"ending shown once")
	check(restored(f).galaxy.d.ending==2,"ending preserved")

func layout():
	var h:=game.hud
	for key in Radio.CALLS:
		var call: Array=Radio.CALLS[key]
		check(key in earned,"reachable "+key)
		check(call[1] in game.world.radio_models,"subject "+key)
		check(h.HEAD.get_string_size(call[0],HORIZONTAL_ALIGNMENT_LEFT,-1,30).x<341.,"title "+key)
		for j in [3,5]:
			var text: String=call[j]
			check(h.radio_ui.line_breaks(text,h.BODY,24,592.).size()<=2,"flight text "+key)
			check(h.radio_ui.line_breaks(text,h.BODY,26,692.).size()<=2,"log text "+key)
			if key.begins_with("chapter"):
				check(h.BODY.get_string_size(text,HORIZONTAL_ALIGNMENT_LEFT,-1,24).x<700.,"chapter text "+key)
				check(h.HEAD.get_string_size(call[j-1].to_upper(),HORIZONTAL_ALIGNMENT_LEFT,-1,24).x<237.,"speaker "+key)

func run():
	branches(false)
	branches(true)
	loading()
	priority()
	game=Game.new()
	game.sandbox=true
	root.add_child(game)
	layout()
	await controller()
	game.sound.stop_all()
	game.queue_free()
	await process_frame
	if not failures: print("Radio check passed, ",earned.size()," exchanges, both branches, old saves, input, delivery and harbour traffic")
	quit(int(failures>0))
