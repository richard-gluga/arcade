extends Node
## Original course music, two throttle voices and pooled one-shot effects.
const TRACKS = [
	preload("res://art/sunshine.ogg"),preload("res://art/audio/canyon.ogg"),
	preload("res://art/audio/fair.ogg"),preload("res://art/audio/reef.ogg"),
	preload("res://art/audio/volcano.ogg"),preload("res://art/audio/toys.ogg"),
	preload("res://art/audio/comet.ogg"),preload("res://art/audio/polar.ogg"),
	preload("res://art/audio/garden.ogg"),preload("res://art/audio/night.ogg")]
var engines := []
var current := -1
var pitch := 1.0
var effects := 1.0
var fader: Tween
var last_cue := {}
var variants := {"spark1":1.4,"spark2":1.75,"spark3":2.05,"land":1.42,"bump":0.85,"hit":1.18,"star":1.35,"tag":1.68,"boost":1.75,"warp":0.84,"gate":1.12,"evade":1.63}
var music := AudioStreamPlayer.new()
var voices := []
var next := 0
var bank := {}

func _ready():
	if DisplayServer.get_name()=="headless":
		music.free()
		return
	add_child(music)
	for track in TRACKS:
		track.loop = true
	theme(0)
	for i in 7:
		var voice := AudioStreamPlayer.new()
		add_child(voice)
		voices.append(voice)
	for cue in [["tick",0.15,510,510],["go",0.38,870,870],["menu",0.065,880,460],
			["pickup",0.29,550,1500],["use",0.24,570,104],["guard",0.42,1500,810],
			["hit",0.37,187,34],["bump",0.14,98,52],["boost",0.49,92,314],
			["tag",0.14,745,945],["finish",0.64,410,1210],["lap",0.3,670,980]]:
		bank[cue[0]] = pcm(cue[1],cue[2],cue[3],cue[0])
	var pop = preload("res://art/audio/pop.wav")
	var impact = preload("res://art/audio/knock.wav")
	var spark = preload("res://art/audio/spark.wav")
	bank.merge({"gate":spark,"evade":pop,"bump":impact,"hit":impact,"land":impact,"tag":pop,"star":pop,"spark1":spark,
		"spark2":spark,"spark3":spark,"boost":preload("res://art/audio/rush.wav"),
		"warp":pop,"guard":preload("res://art/audio/clang.wav"),"finish":preload("res://art/audio/crowd.wav")},true)
	for i in 2:
		var engine := AudioStreamPlayer.new()
		add_child(engine)
		engine.stream = pcm(0.5,60+12*i,60+12*i,"engine")
		engine.volume_db = -80
		engine.play()
		engines.append(engine)

func theme(id: int):
	if id==current or not is_instance_valid(music):
		return
	current = id
	if fader:
		fader.kill()
	music.stream = TRACKS[id]
	music.volume_db = -30
	music.pitch_scale = 1.0
	music.play()
	fader = create_tween()
	fader.tween_property(music,"volume_db",-9.0,0.46)

func pcm(seconds: float, start: float, end: float, kind: String) -> AudioStreamWAV:
	var data := PackedByteArray()
	var count := int(22050*seconds)
	data.resize(2*count)
	var rng := RandomNumberGenerator.new()
	var noise := 0.0
	var loop := kind=="engine"
	for i in count:
		var t := float(i)/count
		var phase := TAU*t*seconds*lerpf(start,end,t*0.5)
		var v := 0.72*sin(phase)+0.26*sin(2*phase)
		if loop:
			v = (v+0.31*sin(phase*4))*(0.7+0.22*sin(phase*0.5))
		else:
			if kind in ["hit","boost","bump"]:
				noise = noise*0.72+0.28*rng.randf_range(-1,1)
				v = v*0.39+noise*1.4
			v *= minf(1,t*27)*pow(1-t,1.36)
		data.encode_s16(i*2,clampi(int(v*21000),-32767,32767))
	var wav := AudioStreamWAV.new()
	wav.format = AudioStreamWAV.FORMAT_16_BITS
	wav.mix_rate = 22050
	wav.data = data
	if loop:
		wav.loop_mode = AudioStreamWAV.LOOP_FORWARD
		wav.loop_end = count
	return wav

func cue(id):
	if voices.is_empty() or effects<=0:
		return
	var now := Time.get_ticks_msec()
	if now-last_cue.get(id,-500)<(155 if id=="boost" else 45):
		return
	last_cue[id] = now
	var voice = voices[next]
	next = (next+1)%voices.size()
	voice.stream = bank[id]
	voice.pitch_scale = variants.get(id,1.0)
	voice.volume_db = (-14 if id.begins_with("spark") else -10)+linear_to_db(effects)
	voice.play()

func mix(active: bool, race, music_on: bool, pause: bool, amount: float, dt: float):
	if voices.is_empty():
		return
	effects = amount
	music.stream_paused = not music_on or pause
	var last: bool = active and not race.arena and race.cars[0].cut_lap==2
	music.pitch_scale = move_toward(music.pitch_scale,1.045 if last else 1.0,dt*0.06)
	for i in engines.size():
		var engine = engines[i]
		var on: bool = active and effects>0 and i<race.humans and not race.inactive(race.cars[i])
		engine.stream_paused = not on
		if on:
			var c = race.cars[i]
			var gain: float = -30+c.speed*0.2-(3 if race.humans==2 else 0)-(5 if c.jump else 0)
			engine.volume_db = gain+linear_to_db(effects)
			var target: float = 0.85+c.speed*0.036+0.018*c.kart+(0.17 if c.drift else 0.0)
			engine.pitch_scale = move_toward(engine.pitch_scale,target,dt*5)

func stop_all():
	if voices.is_empty():
		return
	music.stop()
	for engine in engines:
		engine.stop()
	for voice in voices:
		voice.stop()
