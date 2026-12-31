extends Node2D

const R = preload("roster.gd")
const Duel = preload("duel.gd")
const Artist = preload("fighter.gd")
const Flint = preload("flint.gd")
const Stages = preload("stages.gd")
const RESULTS = ["Rematch","Change stage","Fighter select"]
var stage = Stages.new()
var stage_from = ""
var chosen = Stages.QUAY
var preview_time = 0.0
const HEADS = [
	preload("res://art/flint.png"),
	preload("res://art/rill.png"),
	preload("res://art/rook.png"),
	preload("res://art/nyx.png"),
	preload("res://art/kite.png"),
	preload("res://art/vex.png"),
	preload("res://art/mako.png"),
	preload("res://art/brass.png"),
	preload("res://art/peony.png"),
	preload("res://art/volt.png"),
	preload("res://art/sumi.png"),
	preload("res://art/taiga.png"),
	preload("res://art/regent.png"),
	preload("res://art/zeph.png"),
	preload("res://art/coral.png"),
	preload("res://art/crag.png"),
	preload("res://art/luma.png"),
	preload("res://art/briar.png"),
	preload("res://art/hex.png")
]
const FONT = preload("res://art/NotoSansDisplay-BlackItalic.ttf")
const BODY = preload("res://art/NotoSansDisplay-Bold.ttf")
const INK = Color("111027")
const GOLD = Color("ffcd36")
const ICE = Color("4ffbff")
const HOT = Color("ff4429")
const FLOOR_Y = 791.0
var artist = Artist.new()
var strokes = preload("strokes.gd").new(self)
var battle = Duel.new(R.MAKO,R.BRASS)
var clock = 0.0
var wide = 640.0
var full = true
var glow: GradientTexture2D
var view = Transform2D.IDENTITY

const Controls = preload("input.gd")
const Sound = preload("sound.gd")
const MODE = ["CPU DUEL","LOCAL VS","PRACTICE","TOURNAMENT"]
const TOURNAMENT = 3
const Cup = preload("tournament.gd")
var cup = Cup.new()
var trials = preload("trials.gd").new()
var draft
var titles = 0
var bout = 0
var outcome = ""
var boss_preview = Duel.Fighter.new(R.REGENT,-1)
const CPU = ["Rookie","Contender","Ace"]
var input = Controls.new()
var sound = Sound.new()
var screen = "select"
var phase = 0
var mode = 0
var pick = [R.MAKO,R.BRASS]
var difficulty = 1
var dummy = 0
var cursor = 0
var back_to = ""
var paused_from = ""
var timer = 0
var round_no = 1
var records = 0
var profile_path = "user://save.json"
var saved = true
var quality = "full"
var override_quality = ""
var music_on = true
var shake_on = true
var demo = false
var showcase_tick = -1
var tour = false
# Demo entries specify each matchup and its two opening inputs.
const EXHIBITION = [
	[R.MAKO,R.BRASS,"cast","cast"],
	[R.PEONY,R.VOLT,"super","cast"],
	[R.SUMI,R.TAIGA,"cast","rush"]
]
const TOUR = [
	[R.HEX,R.NYX,"rush","cast"],
	[R.TAIGA,R.FLINT,"cast","rush"],
	[R.CRAG,R.ROOK,"cast","rush"],
	[R.LUMA,R.SUMI,"super","cast"],
	[R.CORAL,R.RILL,"cast","rush"],
	[R.ROOK,R.KITE,"rush","cast"],
	[R.ZEPH,R.VOLT,"cast","rush"],
	[R.REGENT,R.VEX,"super","cast"],
	[R.BRIAR,R.BRASS,"cast","rush"],
	[R.KITE,R.PEONY,"rush","cast"]
]
var demo_match = []
var demo_length = 240
var first_pad = false

func _ready():
	Engine.max_fps = 60
	artist.kits = [preload("res://art/kit.png"),preload("res://art/kit2.png"),preload("res://art/kit3.png"),preload("res://art/kit4.png")]
	texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS
	glow = GradientTexture2D.new()
	glow.gradient = Gradient.new()
	glow.gradient.offsets = PackedFloat32Array([0,0.25,0.6,1])
	glow.gradient.colors = PackedColorArray([Color.WHITE,Color(1,1,1,0.61),Color(1,1,1,0.15),Color(1,1,1,0)])
	glow.fill = GradientTexture2D.FILL_RADIAL
	glow.fill_from = Vector2(0.5,0.5)
	glow.fill_to = Vector2(1,0.5)
	glow.width = 256
	glow.height = 256
	load_profile()
	stage.select(chosen)
	add_child(sound)
	sound.music.stream_paused = not music_on
	Input.joy_connection_changed.connect(change_pad)
	Input.use_accumulated_input = false
	for arg in OS.get_cmdline_user_args():
		if arg.begins_with("--quality="):
			override_quality = arg.get_slice("=",1)
		if arg in ["--demo","--showcase","--tour"]:
			tour = arg=="--tour"
			demo = true
			mode = 0
			difficulty = 2
			if arg!="--demo":
				showcase_tick = 0
			if tour:
				demo_length = 120
				stage.prepare_tour()
			begin_demo()
	full = (quality if override_quality.is_empty() else override_quality) not in ["debug","light","minimum"]
	if "--flint" in OS.get_cmdline_user_args() and not demo:
		mode = 2
		pick = [R.FLINT,R.ROOK]
		stage.select(Stages.QUAY)
		start()

func save_profile():
	if demo:
		return
	saved = false
	var file = FileAccess.open(profile_path+".tmp",FileAccess.WRITE)
	if not file:
		return
	file.store_string(JSON.stringify({"version":1,"wins":records,"titles":titles,"cup":cup.checkpoint(),"trials":trials.checkpoint(),"xbox":input.xbox,"difficulty":difficulty,
		"quality":quality,"music":music_on,"shake":shake_on,"stage":Stages.MAPS[chosen].title}))
	file.flush()
	var written = file.get_error()==OK
	file.close()
	if written:
		saved = DirAccess.rename_absolute(profile_path+".tmp",profile_path)==OK

func load_profile():
	if not FileAccess.file_exists(profile_path):
		return
	var data = JSON.parse_string(FileAccess.get_file_as_string(profile_path))
	if data is Dictionary and data.get("version")==1:
		records = maxi(0,int(data.get("wins",0)))
		var count = data.get("titles",0)
		if typeof(count) in [TYPE_INT,TYPE_FLOAT] and count==int(count):
			titles = maxi(0,int(count))
		trials.restore(data.get("trials",{}),titles)
		cup.restore(data.get("cup",{}),titles>0,trials.won)
		if cup.active():
			mode = TOURNAMENT
			trials.best = maxi(trials.best,cup.index)
			pick[0] = cup.player
			battle.fighters[0].id = pick[0]
		input.xbox = bool(data.get("xbox",false))
		difficulty = clampi(int(data.get("difficulty",1)),0,2)
		quality = "light" if data.get("quality")=="light" else "full"
		music_on = bool(data.get("music",true))
		shake_on = bool(data.get("shake",true))
		chosen = Stages.lookup(data.get("stage",""))

func _notification(what):
	if not is_node_ready():
		return
	if demo:
		if what==NOTIFICATION_WM_CLOSE_REQUEST:
			get_tree().quit()
		return
	match what:
		NOTIFICATION_APPLICATION_PAUSED,NOTIFICATION_APPLICATION_FOCUS_OUT:
			if screen in ["fight","intro"]:
				pause_game()
			input.clear()
			save_profile()
			sound.music.stream_paused = true
		NOTIFICATION_APPLICATION_RESUMED,NOTIFICATION_APPLICATION_FOCUS_IN:
			sound.music.stream_paused = not music_on
		NOTIFICATION_WM_GO_BACK_REQUEST:
			back()
			save_profile()
		NOTIFICATION_WM_CLOSE_REQUEST:
			save_profile()
			get_tree().quit()

func _input(event):
	input.event(event)

func change_pad(_device,_connected):
	input.slots.assign(Input.get_connected_joypads())
	input.clear()
	if screen=="fight" and not _connected:
		pause_game()

func pause_game():
	paused_from = screen
	screen = "pause"
	cursor = 0
	sound.music.volume_db = -17
	input.clear()

func browse_stages():
	stage_from = screen
	screen = "stage"
	preview_time = clock
	if not stage.cards:
		stage.cards = load(Stages.THUMBS)
	input.clear()

func confirm_stage():
	chosen = stage.index
	if stage_from=="pause":
		screen = "pause"
		back()
	else:
		save_profile()
		start()

func back():
	match screen:
		"stage":
			stage.select(chosen)
			screen = stage_from
			input.clear()
		"select":
			if phase:
				phase = 0
			else:
				save_profile()
				get_tree().quit()
		"guide":
			screen = back_to
			input.clear()
		"fight","intro":
			pause_game()
		"pause":
			screen = paused_from
			sound.music.volume_db = -8.5
			save_profile()
			input.clear()
		"trials":
			var run = active_run()
			stage.select(Cup.ARENAS[run.index])
			screen = "ladder"
			input.clear()
		"ladder":
			if draft!=null and cup.active() and draft.player==cup.player:
				tournament_path()
			else:
				choose()
		"result","victory":
			choose()

func playable_count():
	return R.REGENT+int(titles>0)+trials.won.size()

func next_fighter(id,direction):
	if direction:
		id = posmod(id+direction,R.COUNT)
		while not trials.unlocked(id,titles):
			id = posmod(id+direction,R.COUNT)
	return id

func active_run():
	return draft if draft!=null else cup

func trial_board():
	trials.fighting = false
	screen = "trials"
	stage.select(trials.LIST[trials.slot].stage)
	sound.music.volume_db = -8.5
	input.clear()

func begin_trial():
	if trials.slot>trials.best:
		return
	trials.fighting = true
	trials.result = ""
	pick = [active_run().player,trials.rival()]
	start()

func tournament_path(new_run=false):
	draft = null
	if new_run or not cup.active():
		draft = Cup.new()
		draft.draw(pick[0],difficulty)
	var run = active_run()
	stage.select(Cup.ARENAS[run.index])
	screen = "ladder"
	sound.music.volume_db = -8.5
	input.clear()

func fight_bout():
	if draft!=null:
		cup = draft
		draft = null
		difficulty = cup.level
	bout = cup.index
	pick = [cup.player,cup.opponents[bout]]
	outcome = ""
	save_profile()
	start()

func resolve_bout():
	# Commit on the deciding hit so closing during the KO sequence is safe.
	if battle.winner==1:
		outcome = "loss"
	else:
		records += 1
		cup.index += 1
		trials.best = maxi(trials.best,mini(cup.index,Cup.FINAL))
		outcome = "win"
		if not cup.active():
			titles += 1
	save_profile()

func choose():
	artist.flint = null
	draft = null
	outcome = ""
	stage.select(chosen)
	if not trials.unlocked(pick[1],titles):
		pick[1] = R.BRASS
	screen = "select"
	sound.music.volume_db = -8.5
	input.local = false
	input.clear()
	phase = 0
	battle = Duel.new(pick[0],pick[1])
	save_profile()

func start(reset=true):
	var old = battle
	battle = Duel.new(pick[0],pick[1])
	battle.practice = mode==2
	if battle.practice and pick[0]==R.FLINT:
		if artist.flint==null:
			artist.flint = Flint.new()
	else:
		artist.flint = null
	battle.difficulty = cup.cpu_level() if mode==TOURNAMENT and not demo else difficulty
	if trials.fighting:
		battle.difficulty = active_run().level
		if trials.rival()==R.LUMA:
			battle.fighters[0].meter = 100
	elif reset and mode==TOURNAMENT and not demo and bout==Cup.FINAL:
		battle.fighters[1].meter = Cup.BOSS_METER
	if not reset:
		for i in 2:
			battle.fighters[i].wins = old.fighters[i].wins
			battle.fighters[i].meter = old.fighters[i].meter
		round_no += 1
	else:
		round_no = 1
	battle.rng.seed += round_no*17
	input.clear()
	input.local = mode==1
	input.keyboard_two = input.local and not first_pad and Input.get_connected_joypads().size()<=1
	sound.music.volume_db = -8.5
	screen = "fight" if mode==2 or demo else "intro"
	timer = 74 if screen=="intro" else 0
	if battle.practice:
		battle.fighters[0].meter = 100

func options():
	var items = ["Resume","Move list","Effects    "+("Full" if full else "Light"),
		"Shake    "+("On" if shake_on else "Off"),"Music    "+("On" if music_on else "Off"),
		"Buttons    "+("Xbox" if input.xbox else "RG477V"),"Change stage","Restart match","Fighter select"]
	if mode==TOURNAMENT:
		items.resize(6)
		items.append_array(["Restart trial","Leave trial"] if trials.fighting else ["Restart bout","Save and exit"])
	if mode==2:
		items.insert(2,"Dummy    "+["Stand","Block","Low guard","Spar"][dummy])
	return items

func option(direction):
	var n = cursor
	if mode==2:
		if n==2:
			dummy = posmod(dummy+direction,4)
			return
		if n>2:
			n -= 1
	if mode==TOURNAMENT and n>=6:
		n += 1
	match n:
		0: back()
		1:
			back_to = "pause"
			screen = "guide"
		2:
			full = not full
			quality = "full" if full else "light"
		3: shake_on = not shake_on
		4:
			music_on = not music_on
			sound.music.stream_paused = not music_on
		5: input.xbox = not input.xbox
		6: browse_stages()
		7: start()
		8:
			if trials.fighting:
				trial_board()
			else:
				choose()

func menu():
	var keys = input.taps[0].duplicate()
	keys.merge(input.taps[1])
	if keys.is_empty():
		return
	var dx = int(keys.has("right"))-int(keys.has("left"))
	var dy = int(keys.has("down"))-int(keys.has("up"))
	var ok = keys.has("accept") or keys.has("lk") or (keys.has("super") and not input.pad)
	if keys.has("pause") or (keys.has("mk") and screen in ["pause","guide","select","stage","result","ladder","trials","victory"] and (screen!="select" or phase>0)):
		back()
		return
	if screen=="guide":
		if ok or keys.has("guide"):
			back()
		return
	if keys.has("guide") and screen in ["fight","select","pause"]:
		back_to = screen
		screen = "guide"
		input.clear()
		return
	if screen in ["select","stage","pause","result","ladder","trials","victory"]:
		sound.play("lock" if ok else "click")
	match screen:
		"select":
			pick[phase] = next_fighter(pick[phase],dx)
			battle.fighters[phase].id = pick[phase]
			if not phase:
				mode = posmod(mode+dy,MODE.size())
			elif mode==0:
				difficulty = posmod(difficulty+dy,3)
			if keys.has("hp"):
				input.xbox = not input.xbox
				save_profile()
			if ok:
				if not phase:
					if mode==TOURNAMENT:
						tournament_path(cup.active() and cup.player!=pick[0])
						return
					first_pad = input.pad
					phase = 1
					if pick[1]==pick[0]:
						pick[1] = next_fighter(pick[1],1)
						battle.fighters[1].id = pick[1]
				else:
					browse_stages()
		"ladder":
			if draft!=null and (dx or dy):
				draft.level = posmod(draft.level+dx+dy,CPU.size())
			if keys.has("mp"):
				trials.open()
				if not draft and trials.LIST[cup.index].id not in trials.won:
					trials.slot = cup.index
				trial_board()
			elif keys.has("hp") and draft==null:
				tournament_path(true)
			elif ok:
				fight_bout()
		"trials":
			if dx or dy:
				trials.change(dx if dx else dy)
				stage.select(trials.LIST[trials.slot].stage)
			elif keys.has("hp") and trials.rival() in trials.won:
				mode = 2
				pick = [trials.rival(),active_run().player]
				choose()
				start()
			elif ok:
				begin_trial()
		"victory":
			if ok:
				mode = 0
				pick = [R.REGENT,R.MAKO]
				choose()
		"stage":
			if dx:
				stage.select(stage.index+dx)
			elif keys.has("hp"):
				stage.select(stage.index+randi_range(1,Stages.MAPS.size()-1))
			if ok:
				confirm_stage()
		"pause":
			cursor = posmod(cursor+dy,options().size())
			if ok or (dx and cursor>=2 and cursor<options().size()-(2 if mode==TOURNAMENT else 3)):
				option(-1 if dx<0 else 1)
		"result":
			cursor = posmod(cursor+dx+dy,RESULTS.size())
			if ok:
				match cursor:
					0: start()
					1: browse_stages()
					2: choose()

func begin_demo():
	var lineup = TOUR if tour else EXHIBITION
	var slot = maxi(showcase_tick,0)/demo_length%lineup.size()
	demo_match = lineup[slot]
	pick = [demo_match[0],demo_match[1]]
	stage.select(1+slot if tour else Stages.QUAY)
	start()
	battle.fighters[0].meter = 100

func simulate():
	var a = battle.fighters[0]
	var b = battle.fighters[1]
	var p1 = input.read(0,a.dir,a.meter,battle.freeze>0)
	var p2 = Duel.STILL.duplicate()
	if mode in [0,TOURNAMENT] or (mode==2 and dummy==3):
		p2 = battle.cpu(1)
	elif mode==1:
		p2 = input.read(1,b.dir,b.meter,battle.freeze>0)
	elif dummy:
		p2.x = -b.dir
		p2.down = dummy==2
		p2.anchor = true
	if demo:
		p1 = battle.cpu(0)
		# Open each exhibition with a legal special, then let both CPUs play.
		if showcase_tick>=0 and showcase_tick%demo_length==0:
			p1 = Duel.STILL.duplicate()
			p2 = Duel.STILL.duplicate()
			p1.button = demo_match[2]
			p2.button = demo_match[3]
	battle.step([p1,p2])
	record_motion()
	if battle.winner>=0:
		if trials.fighting:
			trials.finish(battle)
			save_profile()
		elif mode==TOURNAMENT and not demo and battle.winner<2 and battle.fighters[battle.winner].wins==2:
			resolve_bout()
		screen = "outro"
		timer = 113

func _physics_process(delta):
	if not demo:
		menu()
	elif input.taps[0].has("pause"):
		get_tree().quit()
	if screen in ["stage","ladder","trials","victory"]:
		preview_time += delta
	elif screen not in ["pause","guide","result"]:
		if not battle.freeze or screen=="select":
			clock += delta
		match screen:
			"intro":
				timer -= 1
				if timer==21:
					sound.play("lock")
				if timer<=0:
					screen = "fight"
			"fight":
				if showcase_tick>0 and showcase_tick%demo_length==0:
					begin_demo()
				simulate()
				if showcase_tick>=0:
					showcase_tick += 1
			"outro":
				timer -= 1
				battle.step([Duel.STILL,Duel.STILL])
				if timer==52 and battle.winner<2:
					battle.fighters[battle.winner].pose = "win"
				if timer==0:
					if trials.fighting:
						trial_board()
						if trials.result=="UNLOCKED":
							sound.play("surge")
					elif battle.winner<2 and battle.fighters[battle.winner].wins==2:
						if mode==TOURNAMENT and not demo:
							if cup.active():
								tournament_path()
							else:
								screen = "victory"
								preview_time = 0.0
								sound.play("surge")
							input.clear()
						else:
							screen = "result"
						cursor = 0
						if mode==0 and battle.winner==0 and not demo:
							records += 1
						save_profile()
					else:
						start(false)
		for key in battle.sounds:
			sound.play(key)
		battle.sounds.clear()
	input.next()
	queue_redraw()

func label(word:String,x:float,y:float,size:int,color=Color.WHITE,align=0,stroke=0,font=FONT):
	var at = Vector2(round(x-font.get_string_size(word,HORIZONTAL_ALIGNMENT_LEFT,-1,size).x*(align+1)/2), round(y))
	if stroke:
		draw_string_outline(font,at+Vector2(0,3),word,HORIZONTAL_ALIGNMENT_LEFT,-1,size,stroke,INK)
	draw_string(font,at,word,HORIZONTAL_ALIGNMENT_LEFT,-1,size,color)

# The renderer can batch three and four vertex primitives. Reserve polygon
# tessellation for actual curves and variable-length cloth ribbons.
func primitive(points:PackedVector2Array,c:Color):
	draw_primitive(points,PackedColorArray([c]),PackedVector2Array())

func quad(c: Color,x,y,w,h,slant=0):
	if w<=0 or h<=0:
		return
	primitive([Vector2(x+slant,y),Vector2(x+w+slant,y),Vector2(x+w,y+h),Vector2(x,y+h)],c)

func aura(at: Vector2, w: float, h: float, c: Color):
	draw_texture_rect(glow,Rect2(at-Vector2(w,h)/2,Vector2(w,h)),false,c)

func hud():
	for i in 2:
		var side = 1-2*i
		var f = battle.fighters[i]
		var c = ICE if i==0 else HOT
		draw_set_transform(Vector2.ZERO,0,Vector2(side,1))
		quad(INK,-610,33,524,48,21)
		quad(Color.WHITE,-601,37,513,37,16)
		quad(INK,-600,40,510,32,14)
		quad(HOT,-576,44,478*f.red/1000,24,10)
		var length = 478*f.hp/1000.0
		quad(Color("ff8b15"),-576,44,length,24,10)
		quad(Color("ffe139"),-572,44,length,15,6)
		quad(Color("fffbb5"),-568,44,length,4,2)
		quad(INK,-541,79,211,45,20)
		quad(c,-514,79,209,4,2)
		quad(INK,-623,19,115,114,21)
		quad(c,-618,23,106,105,20)
		quad(INK,-613,28,97,94,17)
		draw_texture_rect(HEADS[f.id],Rect2(-627,16,131,120),false)
		for k in (0 if trials.fighting else 2):
			draw_circle(Vector2(-103-28*k,99),12,INK)
			draw_circle(Vector2(-103-28*k,99),8,GOLD if f.wins>k else Color("565273"))
		quad(INK,-601,874,422,42,19)
		quad(Color("514c69"),-514,882,328,23,10)
		quad(c,-514,882,328*f.meter/100,23,10)
		for k in 10:
			quad(INK,-514+k*32.8,881,3,25,11)
		draw_set_transform_matrix(Transform2D.IDENTITY)
		label(R.DATA[f.id].name,-479*side,115,37,Color.WHITE,-side)
		label("P1" if i==0 else ("P2" if mode==1 else "CPU"),-279*side,111,26,c,-side,7)
		label("SURGE",-548*side,905,26,c)
		if f.meter>=100:
			label("READY",-348*side,904,26,Color.WHITE,0,7)
		if f.show>0 and battle.flash<=5:
			label(f.callout.to_upper(),-590*side,176,33,GOLD,-side,9)
		if f.chain_time>0 and (f.total>1 or mode==2):
			label("%d HIT   /   %d"%[f.total,f.damage],-584*side,229,39,Color.WHITE,-side,10)
	quad(INK,-74,17,148,85,0)
	quad(GOLD,-57,101,108,5,3)
	label("--" if mode==2 else "%02d"%ceili(battle.left/60.0),-4,86,74)
	label("TRIAL" if trials.fighting else ("PRACTICE" if mode==2 else "ROUND  %s"%round_no),0,138,24,GOLD,0,8)

func record_motion():
	for i in 2:
		var f = battle.fighters[i]
		var pose = artist.sample(f,i,clock+i*2,battle.ticks)
		# The attack and its contact coordinates stay locked during hit stop.
		# Only cloth and head follow through, returning by the release tick.
		pose.impact_sway = 0.0
		if battle.freeze>0 and (f.hit>0 or (f.connected and battle.fighters[1-i].hit>0)):
			var fraction = float(battle.impact_age)/(battle.impact_age+battle.freeze)
			pose.impact_sway = sin(PI*fraction)*(-1.0 if f.hit else 1.0)
		if i==0 and artist.flint!=null and f.connected:
			artist.flint.follow_through(pose,battle.impact_age)

func scene():
	var shake = battle.shake if shake_on else 0.0
	var wobble = battle.impact_age*0.94
	var jolt = Vector2(cos(wobble)*battle.impact_dir,-0.59*sin(wobble+0.84))*shake
	view = Transform2D(0.0,Vector2(-battle.camera,FLOOR_Y)+jolt)
	if battle.flash:
		var intensity = minf(1,battle.flash/11.0)
		quad(Color(0.054,0.028,0.18,0.68*intensity),-wide,0,wide*2,960)
		for j in 31:
			var y = fposmod(clock*410+j*539,950)
			quad(Color(0.95,0.85,1,0.14*intensity),-wide,y,wide*2,1+j%4,19)
	for i in 2:
		var f = battle.fighters[i]
		var p = artist.sample(f,i,clock+i*2,battle.ticks)
		var pos = view * Vector2(f.x,0)
		var contact = 1.0-smoothstep(0,235,-f.y)
		aura(pos,510,83,Color(0.05,0.02,0.10,0.48+0.27*contact))
		draw_set_transform(pos,0,Vector2(1,0.104))
		draw_circle(Vector2.ZERO,134+15*contact,Color(0.06,0.03,0.1,0.28+contact*0.19))
		for foot in [p.front,p.rear]:
			var weight = 1-smoothstep(30,88,-f.y-foot.y)
			if weight>0:
				draw_circle(Vector2((foot.x+11)*f.dir,0),41+22*weight,Color(0.04,0.01,0.08,0.65*weight))
		draw_set_transform_matrix(Transform2D.IDENTITY)
		if f.pose in Duel.SPECIAL:
			aura(pos,556,118,Color(R.DATA[f.id].power,f.power*0.74))
	# Draw the striking fighter over the defender on either side.
	var front = not battle.fighters[0].action.is_empty() and battle.fighters[1].action.is_empty()
	for i in ([1,0] if front else [0,1]):
		var f = battle.fighters[i]
		var p = artist.tracks[i].back()
		var tr = Transform2D(0.0,view*Vector2(f.x,f.y))
		tr.x.x = f.dir
		var c = R.DATA[f.id].power
		var shade = Stages.MAPS[stage.index].light
		for s in battle.shots:
			var proximity = maxf(0,1-s.pos.distance_to(f.at(0,-201))/400)
			shade += R.DATA[battle.fighters[s.owner].id].power*proximity*0.4
		if f.hit:
			shade += Color.WHITE*0.44
		if f.pose in Duel.SPECIAL:
			var origin = tr*Vector2(76,-211)
			var charge = 0.41*p.pull+0.66*p.t
			aura(origin,537,521,Color(c,charge))
			shade += c*charge*0.43
			if f.pose=="super" and f.age<9:
				for k in 22:
					var v = Vector2.from_angle(k*2.4)
					draw_line(origin+v*83,origin+v*(180+k%5*80),Color(c,0.76),3,true)
		var alt = i==1 and f.id==battle.fighters[0].id
		if full and f.pose in ["rush","rise","dash","super"] and artist.tracks[i].size()==5:
			var old = artist.tracks[i].front()
			var distance = p.origin.distance_to(old.origin)
			if distance>24:
				var trail = tr
				trail.origin = view*old.origin
				artist.paint(self,f,HEADS[f.id],trail,clock,Color(c,minf(0.33,distance/240.0)),alt,old)
		if f.pose in Duel.SPECIAL and not p.projectile and p.elapsed>=0:
			strokes.special(f,p,tr)
		artist.paint(self,f,HEADS[f.id],tr,clock,shade,alt,p)
		if f.pose=="attack":
			strokes.normal(f,p,tr)
		elif f.pose in Duel.SPECIAL and (p.projectile or p.elapsed<0):
			strokes.special(f,p,tr)
	# Paint the leading shot last so a travelling Surge has a clear front.
	for j in range(battle.shots.size()-1,-1,-1):
		var shot = battle.shots[j]
		if shot.delay<=0:
			orb(shot,battle.fighters[shot.owner].id)
	for e in battle.effects:
		burst(e)
	draw_set_transform_matrix(Transform2D.IDENTITY)

func orb(shot,id):
	var pos = view*shot.pos
	var r = shot.size*(0.65 if shot.hit else 1)
	var c = R.DATA[id].power
	var bright = c.lerp(Color.WHITE,0.55) if id!=R.FLINT else GOLD
	var light = 0.32 if shot.large or id==R.PEONY else 0.67
	aura(Vector2(pos.x,FLOOR_Y),r*7,106,Color(c,light))
	aura(pos,r*7,r*6,Color(c,light+0.1))
	strokes.wake(shot,view,r,c)
	draw_set_transform(pos,0,Vector2(shot.dir,1)*r)
	if shot.large:
		for i in [0,PI]:
			var angle = i+shot.age*0.15
			draw_arc(Vector2.ZERO,1.29,angle,angle+2.51,24,Color(Color.WHITE,0.87),0.062,true)
	if id>=R.MAKO:
		special_shape(id,c,bright)
	else:
		strokes.core(id,c,bright,shot.age,shot.large)
	draw_set_transform_matrix(Transform2D.IDENTITY)

# Unit radius follows the live collision size, including the expanding Ink Seal.
func special_shape(id,c,bright):
	var origin = Vector2.ZERO
	match id:
		R.MAKO:
			for i in 2:
				var a = clock*18+PI*i
				var v = Vector2.from_angle(a)
				draw_arc(origin,0.9,a,a+2.42,21,c,0.31,true)
				draw_arc(origin,1.06,a,a+2.6,21,GOLD,0.11,true)
				primitive([v*1.54,v.rotated(1.1)*0.9,-v*0.38],Color.WHITE)
			draw_circle(origin,0.44,INK)
			draw_circle(origin,0.32,ICE)
			draw_circle(origin,0.19,Color.WHITE)
		R.BRASS:
			for i in 8:
				var v = Vector2.from_angle(clock*3+i*TAU/8)
				draw_line(v*0.78,v*1.21,GOLD,0.29,true)
				draw_line(v*0.91,v*1.36,c,0.1,true)
			draw_circle(origin,1.0,GOLD)
			draw_circle(origin,0.89,INK)
			draw_circle(origin,0.71,c)
			draw_circle(origin,0.5+sin(clock*21)*0.16,Color.WHITE)
			draw_arc(origin,1.28,0,TAU,40,bright,0.043,true)
		R.PEONY:
			for i in 5:
				var v = Vector2.from_angle(clock*9+i*TAU/5)
				var center = v*0.62
				draw_circle(center,0.58,c)
				draw_circle(center,0.42,bright)
				primitive([v.rotated(-0.65)*0.5,v*1.13,v.rotated(0.65)*0.5],Color.WHITE)
			draw_circle(origin,0.38,GOLD)
			draw_circle(origin,0.23,Color.WHITE)
		R.VOLT:
			for i in [-1,1]:
				var last = Vector2(1.28,0)
				for k in 8:
					var next = Vector2(0.69-k*0.49,i*(0.24+sin(k*6.82+clock*27)*0.31+(k%2)*0.49))
					draw_line(last,next,c,0.24-k*0.027,true)
					draw_line(last,next,Color.WHITE,0.1-k*0.011,true)
					last = next
			primitive([Vector2(1.6,0),Vector2(-0.3,0.49),Vector2(-1.6,0),Vector2(-0.3,-0.49)],Color.WHITE)
		R.SUMI:
			draw_circle(origin,0.92,INK)
			for i in 6:
				var a = -clock*9+i*TAU/6
				draw_arc(origin,0.99,a,a+1.1,16,INK,0.42-i*0.05,true)
				draw_arc(origin,1.07,a,a+0.98,16,c,0.12-i*0.014,true)
				draw_arc(origin,0.62,a,a+0.99,16,Color.WHITE,0.05+i*0.026,true)
				draw_circle(Vector2.from_angle(a)*(1.27+0.28*sin(a*4)),0.06+i*0.017,INK)
			draw_circle(origin,0.28,c)
		R.ZEPH:
			for i in [-1,1]:
				primitive([Vector2(-1.2,i*1.14),Vector2(1.3,0),Vector2(-0.62,i*0.08)],c)
				primitive([Vector2(-0.84,i*0.61),Vector2(1.48,0),Vector2(-0.1,0)],Color.WHITE)
			draw_line(Vector2(-0.78,0),Vector2(1.14,0),GOLD,0.14)
		R.CORAL:
			draw_circle(origin,0.98,Color(c,0.51))
			draw_arc(origin,0.98,0,TAU,36,ICE,0.11,true)
			draw_arc(origin,0.82,3.5,5.7,19,Color.WHITE,0.21,true)
			draw_arc(origin,0.73,0.31,1.91,13,bright,0.17,true)
			for j in 4:
				draw_circle(Vector2.from_angle(clock*4+j*PI*0.5)*1.24,0.12,Color.WHITE)
		R.LUMA:
			draw_arc(origin,0.84,clock*9,clock*9+PI*1.43,21,GOLD,0.32,true)
			draw_arc(origin,0.71,clock*9,clock*9+PI,20,Color.WHITE,0.33,true)
			primitive([Vector2(-0.5,0),Vector2(0,-0.68),Vector2(0.5,0),Vector2(0,0.68)],bright)
		R.BRIAR:
			for j in 7:
				var leaf = Vector2.from_angle(clock*8+j*TAU/7)
				var thorn = leaf*1.34+leaf.orthogonal()*0.28
				primitive([leaf.rotated(-0.52)*0.42,thorn,leaf.rotated(0.54)*0.59],c)
				primitive([origin,thorn,leaf*0.69],Color.WHITE)
			draw_circle(origin,0.39,INK)
			draw_circle(origin,0.24,HOT)
		R.HEX:
			for j in 3:
				quad(c if j%2 else ICE,-1.6+0.2*sin(j+clock*13),-0.68+j*0.53,2.54,0.41)
			quad(INK,-0.72,-0.72,1.44,1.44)
			quad(c,-0.62,-0.62,1.24,1.24)
			quad(Color.WHITE,-0.32,-0.32,0.64,0.64)
		R.CRAG:
			for n in 5:
				var x = n*0.47-0.98
				var spike = Vector2(x+0.39,-0.65-absf(sin(n*3.91+clock*14))*0.79)
				primitive([Vector2(x-0.53,0.91),spike,Vector2(x+0.4,0.8)],c)
				primitive([Vector2(x,0.7),spike,Vector2(x+0.26,0.59)],Color.WHITE)
		R.REGENT:
			draw_circle(origin,0.83,INK)
			for j in 3:
				var theta = clock*6+TAU*j/3
				var v = Vector2.from_angle(theta)
				primitive([v.rotated(-0.72)*0.61,v*1.36,v.rotated(0.72)*0.61],GOLD)
				draw_arc(origin,0.93,theta,theta+1.86,18,c,0.13,true)
				draw_arc(origin,0.62,theta-0.65,theta+0.94,18,bright,0.15,true)
			primitive([Vector2(-0.33,0),Vector2(0,-0.53),Vector2(0.33,0),Vector2(0,0.53)],Color.WHITE)
		R.TAIGA:
			for i in 6:
				var v = Vector2.from_angle(clock*5+TAU*i/6)
				var w = v.orthogonal()*0.31
				primitive([w,v*1.33,-w],c)
				primitive([origin,v*1.33,-w],Color.WHITE)
				draw_line(v*0.46,v*0.62+w,bright,0.11,true)
				draw_line(v*0.46,v*0.62-w,bright,0.11,true)
			draw_circle(origin,0.42,Color.WHITE)

func burst(e):
	var t = 1-e.life/float(e.max)
	var pos = view*e.at
	if e.kind=="dust":
		stage.ground_burst(self,pos,t)
	else:
		strokes.impact(pos,e,t,R.DATA[battle.fighters[e.who].id].power)

func cut_in():
	# A short ink panel travels in from the attacker's side during super freeze.
	var i = battle.surge_side
	var f = battle.fighters[i]
	var c = R.DATA[f.id].power
	var face = 1-2*i
	var u = 30-battle.flash
	var slide = (1-smoothstep(0,5,u))+smoothstep(18,25,u)
	var x = -face*(wide+700)*slide
	draw_set_transform(Vector2(x,267),-0.034*face,Vector2(face,1))
	quad(c,-wide-55,-82,wide*2+90,161,55)
	quad(INK,-wide-55,-77,wide*2+90,149,55)
	aura(Vector2(-312,0),570,172,Color(c,0.85))
	for n in 19:
		var streak = fposmod(n*137+u*51,2*wide+470)-wide-470
		quad(Color(c,0.52),streak,-71+n*7.8,135+(n*89)%259,1+n%4,27)
	var rect = Artist.HEAD_RECT[f.id]
	var center = Vector2(-329+u*1.82,-7)
	draw_texture_rect(HEADS[f.id],Rect2(center-rect.size*1.16,rect.size*2.32),false)
	draw_set_transform(Vector2(x,267),-0.034*face)
	label("S U R G E",130*face,-13,25,c,0,6,BODY)
	label(R.DATA[f.id].moves[3],130*face,45,55,Color.WHITE,0,11)
	draw_set_transform_matrix(Transform2D.IDENTITY)

func panel(y,h,w=965):
	quad(INK,-w/2-9,y+8,w,h,18)
	quad(Color("343151"),-w/2,y,w,h,13)
	quad(INK,-w/2+5,y+5,w-10,h-10,13)
	quad(GOLD,-w/2+10,y,w,5,3)

func hint(msg,y=914):
	quad(INK,-wide,y-38,wide*2,60)
	label(msg,0,y,25,Color.WHITE,0,0,BODY)

func select():
	var who = pick[phase]
	var title = "CHOOSE  RIVAL" if phase else "CHOOSE  FIGHTER"
	var opponent = ["CPU","P2","DUMMY","BOSS"][mode]
	draw_set_transform(Vector2(0,144),-0.046)
	quad(HOT,-397,-49,765,41,60)
	label("BREAKTIDE",0,10,145,HOT,0,23)
	label("BREAKTIDE",0,-2,145,GOLD,0,9)
	label("BREAKTIDE",0,-8,145,Color("fff9dd"))
	draw_set_transform_matrix(Transform2D.IDENTITY)
	quad(INK,-206,185,396,52,23)
	label(title,0,223,36,GOLD)
	for i in 2:
		var f = boss_preview if mode==TOURNAMENT and i==1 else battle.fighters[i]
		var side = 1-2*i
		var x = -side*403
		aura(Vector2(x,639),482,92,Color(0.03,0.02,0.08,0.85))
		var tr = Transform2D(0.0,Vector2(x,635))
		tr.x.x = side*0.98
		tr.y.y = 0.98
		artist.paint(self,f,HEADS[f.id],tr,clock+i*2,Color.WHITE,i==1 and pick[0]==f.id)
		quad(INK,x-158,626,304,57,29)
		label(R.DATA[f.id].name,x,671,48,ICE if i==0 else HOT,0,4)
	if mode==TOURNAMENT:
		label("FINAL BOSS",441,190,28,GOLD,0,8)
		var resume = cup.active() and cup.player==pick[0]
		label("BOUT  %d / 6"%(cup.index+1) if resume else "6 BOUTS",0,336,45,GOLD,0,10)
		var info = "Regent + 6 trials" if not titles else "%d / 6 trophies"%trials.won.size()
		if cup.active():
			info = "Continue" if resume else "Saved  /  "+R.DATA[cup.player].name
		label(info,0,380,27,Color.WHITE,0,7,BODY)
	else:
		label("VS",0,361,96,Color.WHITE,0,15)
	quad(INK,-184,409,355,59,25)
	var choice = CPU[difficulty].to_upper() if mode==0 and phase else MODE[mode]
	label(choice,0,452,38,ICE,0)
	if not phase or mode==0:
		var prompt = "UP / DOWN   "+("LEVEL" if phase else "MODE")
		if mode==0 and not phase:
			prompt = "Up   Tournament     Down   VS"
		label(prompt,0,498,23,Color.WHITE,0,7,BODY)
	label(R.DATA[who].style.to_upper(),0,565,25,GOLD,0,7,BODY)
	label(R.DATA[who].moves[3],0,605,33,Color.WHITE,0,8)
	quad(Color(0.06,0.03,0.15,0.83),-wide,685,wide*2,275)
	roster_tiles(who,opponent)
	var layout = "Pad labels / "+("Xbox" if input.xbox else "RG477V")
	hint("Left / Right   Pick      %s   %s      %s   Moves      %s   %s"%[
		input.label("accept"),"Tournament" if mode==TOURNAMENT else ("Stage" if phase else "Lock in"),input.label("guide"),input.label("hp"),layout],938)

# Two centered rows leave room for names and both player markers on a 4:3 panel.
func roster_tiles(who,opponent):
	for j in R.COUNT:
		var x = (j%10-(4.5 if j<10 else 4.0))*119
		var y = 694 if j<10 else 796
		var selected = j==who
		var held = phase==1 and j==pick[0]
		var available = trials.unlocked(j,titles)
		var tint = HOT if phase and selected else ICE
		var color = tint if selected or held else (Color("73618d") if available else Color("52405b"))
		quad(color,x-61,y,111,95,11)
		quad(INK,x-57,y+4,103,87,11)
		if available:
			aura(Vector2(x,y+39),116,90,Color(R.DATA[j].power,0.79 if selected else 0.4))
		portrait_at(j,x,y+36,101,79 if selected else 70,1 if x<0 else -1,Color.WHITE if available else Color("856688"))
		if not available:
			draw_arc(Vector2(x-32,y+44),9,PI,TAU,12,INK,10,true)
			draw_arc(Vector2(x-32,y+44),9,PI,TAU,12,GOLD,4,true)
			quad(INK,x-48,y+42,32,25)
			quad(GOLD,x-45,y+44,26,20)
			draw_circle(Vector2(x-32,y+53),3.5,INK)
		var ink = Color.WHITE if available else Color("e1bfd0")
		label(R.DATA[j].name,x-2,y+87,22,tint if selected or held else ink,0,4)
		if selected or held:
			var tag = opponent if phase and selected else "P1"
			if held and selected:
				tag = "P1/"+tag
			label(tag,x+29,y+17,21 if held and selected else 25,tint,0,6)

func trophy(at,size,won):
	draw_set_transform(at,0,Vector2.ONE*size)
	var bronze = Color("67516e")
	var color = GOLD if won else Color("a48dab")
	for side in [-1,1]:
		draw_arc(Vector2(18*side,-11),15,-PI,PI,20,color,5,true)
	quad(color,-4,1,8,22)
	quad(color,-20,23,40,7)
	primitive([Vector2(-24,-31),Vector2(24,-31),Vector2(15,2),Vector2(-15,2)],color)
	primitive([Vector2(-16,0),Vector2(16,0),Vector2(0,14)],color)
	quad(Color.WHITE if won else bronze,-26,-35,52,6)
	primitive([Vector2(0,-24),Vector2(9,-14),Vector2(0,-3),Vector2(-9,-14)],INK)
	draw_set_transform_matrix(Transform2D.IDENTITY)

func trial_view():
	var choice = trials.LIST[trials.slot]
	var id = choice.id
	var held = id in trials.won
	var ready = trials.slot<=trials.best
	var prize = trials.result=="UNLOCKED"
	quad(Color(INK,0.36),-wide,0,wide*2,960)
	quad(Color(INK,0.88),-wide,0,wide*2,142)
	if prize:
		for i in (68 if full else 26):
			var px = fposmod(i*349.7,wide*2)-wide+32*sin(i+preview_time*2)
			var py = 144+fposmod(i*103.9+preview_time*(87+i%9*13),477)
			quad([GOLD,ICE,Color.WHITE][i%3],px,py,6,8+6*sin(preview_time*3+i),8*cos(i+preview_time))
		label(R.DATA[id].name+" UNLOCKED",-570,102,82,GOLD,-1)
	else:
		label("TROPHY TRIALS",-573,105,93,GOLD,-1)
	trophy(Vector2(363,73),1.14,trials.won.size()>0)
	label("%d / 6"%trials.won.size(),497,98,64,Color.WHITE)
	var x = 369
	aura(Vector2(x,361),638,537,Color(R.DATA[id].power,0.69))
	portrait_at(id,x,356+5*sin(preview_time*2),493,392,-1)
	quad(GOLD if held else HOT,x-224,515,417,70,35)
	quad(INK,x-217,514,403,64,35)
	label(R.DATA[id].name,x,563,55,ICE if held else Color.WHITE)
	quad(Color(INK,0.93),-619,189,696,396,46)
	quad(ICE if ready else HOT,-582,189,707,7,7)
	var left = -539
	var tag = "ONE ROUND   /   "+CPU[active_run().level].to_upper()
	if not ready:
		tag = "LOCKED   /   BEST RUN  %d OF 5"%trials.best
	elif not saved:
		tag = "SAVE FAILED   /   CHECK STORAGE"
	elif prize:
		tag = "ALL SIX TROPHIES EARNED" if trials.won.size()==6 else "TROPHY EARNED"
	elif not trials.result.is_empty():
		tag = trials.result+"   /   TRY AGAIN" if trials.result!="TRIAL CLEARED" else trials.result
	elif held:
		tag = "TROPHY EARNED   /   REPLAY"
	label(tag,left,252,31,ICE if ready else HOT,-1)
	label(choice.title,left,328,65,GOLD,-1)
	label(choice.goal,left,388,34,Color.WHITE,-1,0,BODY)
	var help = trials.tip(input)
	if not ready:
		help = "Win bout %d in Tournament to open this trial."%trials.slot
	elif prize:
		help = "You can now select "+R.DATA[id].name.capitalize()+" in every mode."
	label(help,left,441,24,Color("ddd6f1"),-1,0,BODY)
	label(R.DATA[active_run().player].name+"   /   "+Stages.MAPS[choice.stage].title.to_upper(),left,536,29,Color.WHITE,-1)
	quad(Color(INK,0.91),-wide,621,wide*2,340)
	label("Optional side battles keep your tournament progress intact.",0,669,26,Color.WHITE,0,0,BODY)
	for i in trials.LIST.size():
		var at = (i-2.5)*191
		var rival = trials.LIST[i].id
		var owned = rival in trials.won
		var current = i==trials.slot
		var top = 695 if current else 710
		var color = GOLD if current else (ICE if owned else Color("625779"))
		quad(color,at-91,top,162,861-top,20)
		quad(INK,at-85,top+5,151,851-top,20)
		portrait_at(rival,at,765,141,111,-1,Color.WHITE if i<=trials.best else Color("796489"))
		if owned:
			trophy(Vector2(at-48,top+28),0.63,true)
		label(R.DATA[rival].name,at,844,28,color if owned or current else Color.WHITE,0,4)
		if i>trials.best:
			label("BOUT %d"%i,at,top+23,21,GOLD,0,5)
	var action = input.label("accept")+"   "+("Replay" if held else ("Retry" if trials.result else "Fight"))
	if held:
		action += "       "+input.label("hp")+"   Practice as "+R.DATA[id].name.capitalize()
	hint("Left / Right   Browse       %s       %s   Tournament"%[action if ready else "Trial locked",input.label("mk" if input.pad else "pause")],920)

func portrait_at(id,x,y,w,h,facing=1,tint=Color.WHITE):
	var size = HEADS[id].get_size()
	size *= minf(w/size.x,h/size.y)
	draw_set_transform(Vector2(x,y),0,Vector2(facing,1))
	draw_texture_rect(HEADS[id],Rect2(-size*0.5,size),false,tint)
	draw_set_transform_matrix(Transform2D.IDENTITY)

func faceoff(player,rival):
	quad(Color(INK,0.4),-wide,0,wide*2,960)
	for i in 2:
		var id = player if not i else rival
		var dir = 1-i*2
		var x = -dir*365
		var color = ICE if not i else HOT
		aura(Vector2(x,347),640,458,Color(color,0.62))
		portrait_at(id,x,346+4*sin(preview_time*2+i),462,354,dir)
		quad(color,x-222,492,414,69,36)
		quad(INK,x-209,488,391,67,36)
		label(R.DATA[id].name,x,543,58,color,0,5)

func ladder():
	var run = active_run()
	var current = run.index
	var boss = current==Cup.FINAL
	faceoff(run.player,run.opponents[current])
	var heading = "TOURNAMENT"
	if not draft:
		heading = "TRY AGAIN" if outcome=="loss" else ("FINAL BOSS" if boss else "NEXT BOUT")
	label(heading,0,111,111,GOLD,0,20)
	quad(INK,-309,134,600,51,20)
	label("%s   /   %s"%["FINAL" if boss else "BOUT %d"%(current+1),Stages.MAPS[stage.index].title.to_upper()],0,172,36)
	label("VS",0,365,121,Color.WHITE,0,17)
	quad(INK,-149,404,281,53,20)
	label(("<  %s  >"%CPU[run.level]) if draft else CPU[run.cpu_level()],0,443,33,GOLD)
	label("Choose level" if draft else "CPU LEVEL",0,489,23,Color.WHITE,0,7,BODY)

	quad(Color(INK,0.87),-wide,595,wide*2,365)
	var line = "Beat Regent to unlock him." if not titles else "Win six bouts to claim another title."
	if trials.won.size()<trials.LIST.size():
		line += "   /   Win side battles for six more fighters."
	if not draft:
		line = ("Progress saved" if saved else "Save failed")+"   /   %d of 6 won"%current
		if boss:
			line += "   /   Regent starts with 50% Surge"
		if trials.LIST[current].id not in trials.won:
			line += "   /   "+input.label("mp")+"   Challenge "+R.DATA[trials.LIST[current].id].name.capitalize()
	elif cup.active():
		line = "Begin a new run? Your saved progress as "+R.DATA[cup.player].name.capitalize()+" will be lost."
	label(line,0,642,29,GOLD if draft and cup.active() else Color.WHITE,0,0,BODY)
	quad(Color("625576"),-472,763,945,8)
	quad(ICE,-472,763,current*189,8)
	for i in run.opponents.size():
		var id = run.opponents[i]
		var x = (i-2.5)*189
		var now = i==current
		var done = i<current
		var accent = GOLD if now else (ICE if done else Color("685e80"))
		var top = 674 if now else 690
		quad(accent,x-90,top,154,843-top,23)
		quad(INK,x-84,top+5,143,833-top,23)
		if now:
			aura(Vector2(x,759),205,198,Color(GOLD,0.45+0.16*sin(preview_time*5)))
		portrait_at(id,x,747,151,130 if now else 105,-1,Color.WHITE if now else Color("aba0bb"))
		label("WIN" if done else R.DATA[id].name,x,829,26,accent if now or done else Color.WHITE,0,5)
		if now or i==Cup.FINAL:
			label("BOSS" if i==Cup.FINAL else "FIGHT",x,top+15,25,GOLD if now else HOT,0,6)
	var action = "Retry" if outcome=="loss" else "Continue"
	if draft:
		action = "Replace save" if cup.active() else "Begin"
	var extra = "Left / Right   Level" if draft else input.label("hp")+"   New run"
	hint("%s   %s       %s   Trials  %d/6       %s       %s   Back"%[input.label("accept"),action,input.label("mp"),
		trials.won.size(),extra,input.label("mk" if input.pad else "pause")],920)

func victory():
	faceoff(cup.player,R.REGENT)
	for i in (86 if full else 38):
		var x = fposmod(i*331.7,2*wide)-wide+32*sin(i+preview_time*2)
		var y = fposmod(177.3*i+preview_time*(97+i%8*21),1010)-25
		quad([GOLD,HOT,ICE,Color.WHITE][i%4],x,y,6,3+14*absf(sin(i+preview_time*5)),7*cos(preview_time*4+i))
	label("CHAMPION",0,131,137,HOT,0,24)
	label("CHAMPION",0,118,137,GOLD,0,10)
	draw_set_transform(Vector2(0,339+sin(preview_time*2)*6),0)
	aura(Vector2.ZERO,428,365,Color(GOLD,0.81))
	for scale_factor in [1.13,1.0]:
		var c = INK if scale_factor>1 else GOLD
		var s = scale_factor
		quad(c,-88*s,66*s,176*s,15*s)
		draw_colored_polygon(PackedVector2Array([Vector2(-122,-69)*s,Vector2(-52,-20)*s,
			Vector2(0,-108)*s,Vector2(52,-20)*s,Vector2(122,-69)*s,
			Vector2(87,52)*s,Vector2(-87,52)*s]),c)
	primitive([Vector2(0,-43),Vector2(23,-2),Vector2(0,32),Vector2(-23,-2)],INK)
	primitive([Vector2(0,-29),Vector2(14,-2),Vector2(0,17),Vector2(-14,-2)],ICE)
	draw_set_transform_matrix(Transform2D.IDENTITY)
	quad(Color(INK,0.88),-wide,610,wide*2,350)
	var ending = "Six victories. The crown belongs to "+R.DATA[cup.player].name.capitalize()+"."
	label(ending if saved else "Save failed. Keep playing to retry saving your title.",0,672,35,Color.WHITE,0,0,BODY)
	quad(GOLD,-459,707,883,106,45)
	label("REGENT UNLOCKED" if titles==1 else "TITLE NO. %d"%titles,0,785,76,INK)
	hint("%s   Play as Regent            %s   Fighter select"%[input.label("accept"),input.label("mk" if input.pad else "pause")],920)

func stage_picker():
	# Keep the skyline unobstructed between the matchup and the title.
	for i in 2:
		var side = 1-2*i
		var col = ICE if i==0 else HOT
		draw_set_transform(Vector2.ZERO,0,Vector2(side,1))
		quad(INK,-602,31,368,71,22)
		quad(col,-602,96,368,6,2)
		quad(col,-607,19,110,92,14)
		quad(INK,-600,24,99,82,13)
		draw_texture_rect(HEADS[pick[i]],Rect2(-600,13,114,100),false)
		draw_set_transform_matrix(Transform2D.IDENTITY)
		label(R.DATA[pick[i]].name,-369*side,82,44,col)
	quad(HOT,-238,38,456,82,26)
	quad(INK,-232,26,440,82,26)
	label("CHOOSE STAGE",0,87,53,GOLD)
	quad(Color(0.038,0.028,0.104,0.9),-wide,712,wide*2,248)
	quad(HOT,-425,638,809,104,37)
	quad(INK,-413,626,790,106,37)
	label(Stages.MAPS[stage.index].title.to_upper(),0,699,64,Color.WHITE,0,6)
	for sign_x in [-1,1]:
		var x = sign_x*(348+sin(preview_time*5)*5)
		primitive([Vector2(x,679),Vector2(x-23*sign_x,659),Vector2(x-23*sign_x,699)],GOLD)
	for i in Stages.MAPS.size():
		var x = (i-(Stages.MAPS.size()-1)*0.5)*109
		var focus = i==stage.index
		var y = 754 if focus else 770
		if focus:
			quad(GOLD,x-54,y-6,108,106,0)
		var cell = Rect2(Vector2(0,i*Stages.TILE.y),Stages.TILE)
		draw_texture_rect_region(stage.cards,Rect2(x-48,y,96,72),cell,Color.WHITE if focus else Color("a6aec5"))
		quad(INK,x-48,y+70,96,25)
		label("%02d"%(i+1),x,y+91,21,GOLD if focus else Color.WHITE)
	var confirm = "Resume" if stage_from=="pause" else "Fight"
	var cancel = input.label("mk" if input.pad else "pause")
	hint("Left / Right   Browse       %s   Random       %s   %s       %s   Back"%[
		input.label("hp"),input.label("accept"),confirm,cancel],924)

func flint_pause():
	var p = artist.sample(battle.fighters[0],0,clock,battle.ticks)
	quad(Color(0.04,0.02,0.12,0.74),-wide,0,wide*2,960)
	var items = options()
	draw_set_transform(Vector2(-356,0))
	panel(58,800,488)
	label("PAUSED",0,134,54,GOLD)
	for i in items.size():
		var y = 205+i*59
		if cursor==i:
			quad(ICE,-208,y-38,412,50,18)
		var item = items[i].to_upper()
		if i==2:
			item = "<   "+item+"   >"
		label(item,0,y,32,INK if i==cursor else Color.WHITE)
	draw_set_transform_matrix(Transform2D.IDENTITY)
	label("FLINT",274,131,68,Color.WHITE,0,8)
	label("PRACTICE",274,176,31,ICE,0,5)
	aura(Vector2(268,533),755,720,Color(0.18,0.34,0.65,0.35))
	aura(Vector2(266,780),533,62,Color(0.02,0.02,0.06,0.84))
	var tr = Transform2D(0.0,Vector2(265,779)).scaled_local(Vector2(1.23,1.23))
	artist.flint.paint(self,tr,p,Color.WHITE)
	var nameplate = p.clip.capitalize().to_upper()
	var caption = "%s   /   %02d"%[nameplate,p.cel_index+1]
	label(caption,266,847,28,GOLD,0,5)
	hint("%s    Select        %s    Resume"%[input.label("accept"),input.label("pause")],917)

func overlay():
	quad(Color(0.04,0.02,0.11,0.63),-wide,0,wide*2,960)
	if screen=="guide":
		panel(79,790,1108)
		var who = pick[phase] if back_to=="select" else pick[0]
		label(R.DATA[who].name+"    /    MOVE LIST",0,157,54,GOLD)
		var attacks = []
		for a in ["lp","mp","hp","lk","mk","hk"]:
			attacks.append(input.label(a))
		label("PUNCH     %s   %s   %s           KICK     %s   %s   %s"%attacks,0,218,33,ICE)
		label("Light, medium, heavy   /   Chain into stronger strikes, then a special.",0,265,25,Color.WHITE,0,0,BODY)
		var cmds = ["Down, forward + punch","Forward, down, down-forward + punch","Down, back + kick","Down, forward twice + punch"]
		var quick = [input.label("cast"),input.label("rise"),input.label("rush"),input.label("super")]
		for j in 4:
			var y = 337+j*62
			label(R.DATA[who].moves[j].to_upper(),-486,y,30,GOLD if j==3 else ICE,-1)
			label(cmds[j],-111,y,25,Color.WHITE,-1,0,BODY)
			if not input.pad or j==3:
				label(quick[j],490,y,26,GOLD,1)
		label("Forward faces your rival. Surge needs a full gauge.",0,582,26,GOLD,0,0,BODY)
		var rows = [
			"Hold back to guard. Hold down-back for lows. Stand to block jumping attacks.",
			"Tap forward twice to deflect normal shots. Light punch + light kick throws.",
			"Move with the D-pad or left stick. Up jumps and down crouches." if input.pad else "Move with WASD or arrows. Up jumps and down crouches.",
			"P2 uses a second pad or arrows with number pad 4 5 6 / 1 2 3." if mode==1 else R.DATA[who].tip
		]
		for j in rows.size():
			label(rows[j],0,651+j*52,25,Color.WHITE,0,0,BODY)
		hint(input.label("guide")+"    Back         "+input.label("pause")+"    Close",926)
		return
	var paused = screen=="pause"
	var items = options() if paused else RESULTS
	var y0 = (70 if mode==2 else 100) if paused else 248
	panel(y0,items.size()*62+168,726)
	var winner = battle.fighters[clampi(battle.winner,0,1)]
	label("PAUSED" if paused else R.DATA[winner.id].name+" WINS",0,y0+78,62,GOLD)
	for i in items.size():
		var y = y0+145+i*62
		if i==cursor:
			quad(ICE,-278,y-41,546,54,23)
		label(items[i].to_upper(),0,y,34,INK if i==cursor else Color.WHITE)
	hint("%s    Select        %s    %s        CPU wins    %d"%[input.label("accept"),input.label("pause"),"Resume" if paused else "Back",records],925)

func _draw():
	var size = get_viewport_rect().size
	wide = size.x/2
	position = Vector2(wide,(size.y-960)/2)
	if screen in ["ladder","trials","victory"]:
		stage.draw(self,0.0,preview_time)
		if screen=="trials":
			trial_view()
		elif screen=="ladder":
			ladder()
		else:
			victory()
		return
	if screen=="stage":
		stage.draw(self,0.0,preview_time)
		stage_picker()
		return
	stage.draw(self,battle.camera,clock)
	if screen=="pause" and artist.flint!=null:
		flint_pause()
		return
	if screen=="select" or (screen=="guide" and back_to=="select"):
		select()
	else:
		scene()
		if battle.flash>5:
			cut_in()
		hud()
		if mode==TOURNAMENT:
			quad(INK,-158,874,303,42,15)
			if trials.fighting:
				label(trials.status(battle),0,904,26,ICE if trials.met(battle) else GOLD)
			else:
				label("FINAL BOSS" if bout==Cup.FINAL else "BOUT  %d / 6"%(bout+1),0,905,28,GOLD)
		if tour:
			quad(INK,-163,874,311,42,16)
			label(Stages.MAPS[stage.index].title.to_upper(),0,905,26,GOLD)
		if screen=="intro":
			label(Stages.MAPS[stage.index].title.to_upper() if timer>21 else "FIGHT!",0,359,77 if timer>21 else 115,GOLD,0,16)
		elif screen=="outro" and timer>28:
			label("TIME" if battle.left<=0 else ("DRAW" if battle.winner==2 else "K.O."),0,389,128,GOLD,0,18)
		elif screen=="fight" and mode==2:
			label("%s    Moves      %s    Pause"%[input.label("guide"),input.label("pause")],0,950,22,Color.WHITE,0,6,BODY)
	if screen in ["pause","result","guide"]:
		overlay()
