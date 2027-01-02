extends "res://tests/review.gd"
## Deterministic, HUD-visible contact sheets from live combat.
const R = Game.R
const NORMAL = ["lp","mp","hp","lk","mk","hk","throw"]

func run():
	game = Game.new()
	# Ignore window focus changes while stepping the capture by hand.
	game.demo = true
	game.profile_path = "user://motion-check.json"
	root.add_child(game)
	game.set_physics_process(false)
	await process_frame
	var args = OS.get_cmdline_user_args()
	print("Motion review ",root.size," Full ",game.full)
	if "--highlights" in args:
		await highlights()
	elif "--techniques" in args:
		for id in R.COUNT:
			for move in ["mp","mk","hk","super"]:
				await sample(id,move)
	elif "--roster" in args:
		for id in R.COUNT:
			for move in (Duel.SPECIAL if "--specials" in args else NORMAL+Duel.SPECIAL):
				await sample(id,move)
	elif "--timing" in args:
		for move in ["hp","hk","throw","cast","rush","rise","super"]:
			await sample(R.FLINT,move,true)
	else:
		for move in NORMAL+Duel.SPECIAL:
			await sample(R.FLINT,move)
		for id in [R.VOLT,R.PEONY,R.BRASS,R.SUMI]:
			for move in Duel.SPECIAL:
				await sample(id,move)
	await finish()

func sample(id,move,timing=false):
	var venue = Game.Stages.QUAY
	if id==R.REGENT:
		venue = Game.Stages.KEEP
	if id in [R.NYX,R.VOLT,R.MAKO]:
		venue = Game.Stages.NEON
	game.stage.select(venue)
	setup(id,(id+2)%R.COUNT)
	var d = game.battle
	var a = d.fighters[0]
	var b = d.fighters[1]
	var range_x = 300
	var form = Duel.Arts.BOOK[id].get(move,[])
	var projectile = not form and (move=="cast" or (move=="super" and R.DATA[id].ranged))
	if move=="throw":
		range_x = 168
	elif move=="rise":
		range_x = 184
	elif form:
		if form[0] in ["sow","copy","eclipse","pump","whirlpool","flood"]:
			range_x = 287
		else:
			range_x = form[5]+min(70,form[7])+44
	elif projectile:
		range_x = 810
	elif move in ["rush","super"]:
		range_x = 485
	else:
		range_x = Duel.NORMAL[move][4]+54
	a.x = -range_x/2.0
	b.x = -a.x
	a.meter = 100 if move=="super" else 35
	var cmd = Duel.STILL.duplicate()
	cmd.button = move
	if move in NORMAL:
		cmd.strength = NORMAL.find(move)%3
	d.step([cmd,Duel.STILL])
	var start = a.action.start
	var active = a.action.active
	var label = "%02d-%s"%[id,move]
	var when = start+(8 if projectile else (5 if move=="rush" else (7 if move=="super" else (3 if move=="rise" else 0))))
	if a.action.rule=="pool":
		when = start+min(17,a.action.end-start-1)
	var frames = [when]
	if timing:
		frames = [roundi(start*0.5),start-1,start,start+3,start+active+2,a.action.end-4]
	for target in frames:
		for i in 140:
			if a.age>=target:
				break
			if not d.freeze:
				game.clock += 1.0/60
			d.step([Duel.STILL,Duel.STILL])
			game.record_motion()
		assert(a.age==target and not a.action.is_empty())
		await snap(label+("-"+str(target) if timing else ""))

func advance_to(tick: int,left: Dictionary,right: Dictionary):
	var d = game.battle
	for frame in 180:
		if d.ticks>=tick:
			return
		if not d.freeze:
			game.clock += 1.0/60
		d.step([left if frame==0 else Duel.STILL,right if frame==0 else Duel.STILL])
		game.record_motion()
	assert(false,"move review stalled")

func highlights():
	for pair in [[R.MAKO,"cast"],[R.FLINT,"hk"],[R.KITE,"super"],[R.NYX,"rise"],
		[R.VOLT,"rush"],[R.BRASS,"rush"],[R.TAIGA,"cast"],[R.PEONY,"super"]]:
		await sample(pair[0],pair[1])
	game.stage.select(Game.Stages.NEON)
	setup(R.MAKO,R.TAIGA)
	await snap("stance")
	var cmd = Duel.STILL.duplicate()
	cmd.button = "cast"
	game.battle.fighters[0].x = -440
	game.battle.fighters[1].x = 440
	advance_to(40,cmd,Duel.STILL)
	assert(game.battle.shots.size()==1 and game.battle.shots[0].dir==-1)
	await snap("return")
	setup(R.SUMI,R.VOLT)
	var a = game.battle.fighters[0]
	var b = game.battle.fighters[1]
	a.x = -115
	b.x = 115
	cmd.button = "hk"
	cmd.down = true
	cmd.strength = 2
	advance_to(14,Duel.STILL,cmd)
	await snap("sweep")
	setup(R.PEONY,R.ROOK)
	game.battle.fighters[0].x = -132
	game.battle.fighters[1].x = 132
	cmd.button = "hp"
	cmd.down = false
	var guard = Duel.STILL.duplicate()
	guard.x = -1
	guard.anchor = true
	for frame in 13:
		game.battle.step([guard,cmd if frame==0 else Duel.STILL])
		game.record_motion()
	await snap("block")
	game.stage.select(Game.Stages.QUAY)
	setup(R.FLINT,R.BRASS)
	cmd.button = "cast"
	advance_to(10,cmd,Duel.STILL)
	await snap("gather")
	setup(R.RILL,R.MAKO)
	game.battle.fighters[0].x = -190
	game.battle.fighters[1].x = 190
	cmd.jump = true
	cmd.x = -1
	cmd.button = ""
	advance_to(1,Duel.STILL,cmd)
	cmd.jump = false
	cmd.button = "hk"
	advance_to(15,Duel.STILL,cmd)
	await snap("air")
	setup(R.VEX,R.PEONY)
	game.battle.fighters[0].meter = 100
	cmd.button = "super"
	cmd.x = 0
	advance_to(32,cmd,Duel.STILL)
	await snap("finish")
