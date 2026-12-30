extends Node
## Short, original PCM effects precomputed before the grid appears.
const Race = preload("res://scripts/race.gd")
const SCORE := [
	[preload("res://art/overdrive.ogg"),preload("res://art/audio/ferrum_b.ogg")],
	[preload("res://art/audio/boreal_a.ogg"),preload("res://art/audio/boreal_b.ogg")],
	[preload("res://art/audio/vesper_a.ogg"),preload("res://art/audio/vesper_b.ogg")],
	[preload("res://art/audio/cinder_a.ogg"),preload("res://art/audio/cinder_b.ogg")],
	[preload("res://art/audio/zenith_a.ogg"),preload("res://art/audio/zenith_b.ogg")]
]
const BOSSES := [preload("res://art/audio/boss0.ogg"),preload("res://art/audio/boss1.ogg"),
	preload("res://art/audio/boss2.ogg"),preload("res://art/audio/boss3.ogg"),preload("res://art/audio/boss4.ogg")]
const CALLS := {
	"go":preload("res://art/audio/call_go.ogg"),
	"wreck":preload("res://art/audio/call_wreck.ogg"),
	"lap":preload("res://art/audio/call_lap.ogg"),
	"first":preload("res://art/audio/call_first.ogg"),
	"close":preload("res://art/audio/call_close.ogg"),
	"boss":preload("res://art/audio/call_boss.ogg"),
	"pass":preload("res://art/audio/call_pass.ogg"),
	"record":preload("res://art/audio/call_record.ogg"),
	"inside":preload("res://art/audio/call_inside.ogg"),
	"champion":preload("res://art/audio/call_champion.ogg"),
}
var radio := AudioStreamPlayer.new()
var speech := true
var call_delay := 0.0
var stinger := false
var timbre := 1.0
var motor := AudioStreamPlayer.new()
var tires := AudioStreamPlayer.new()
var music := AudioStreamPlayer.new()
var silent := DisplayServer.get_name() == "headless"
var clips := {}
var voices: Array[AudioStreamPlayer] = []
var cursor := 0
var rng := RandomNumberGenerator.new()
const RATE := 22050

func _ready():
	rng.seed = 438
	menu()
	add_child(radio)
	radio.volume_db = -1
	music.volume_db = -13
	add_child(music)
	for key in ["engine","slide","blast","go","beep","boost","launch","drop","wall","lap"]:
		clips[key] = synth(key)
	for i in 8:
		var voice := AudioStreamPlayer.new()
		add_child(voice)
		voices.append(voice)
	for sound in [motor,tires]:
		add_child(sound)
		sound.stream = clips.engine if sound==motor else clips.slide
		sound.volume_db = -70

func menu():
	stinger = false
	music.stream = preload("res://art/audio/menu.ogg")
	radio.stop()

func grid_track(race: Race):
	var world := race.road.world
	stinger = false
	radio.stop()
	call_delay = 0
	timbre = [.94,1.18,.68,1.13,.61,1.24,.74,1.28,1.39,.81,.65,1.48,1.32][Race.Vehicles.ALL.find(race.vehicle)]
	if race.road.boss and not race.solo():
		music.stream = BOSSES[world]
		if race.countdown>0: say("boss")
	else:
		music.stream = SCORE[world][(race.road.id+race.heat+race.series)%2]

func podium(race: Race,record: bool):
	stinger = true
	music.stream = preload("res://art/audio/win.ogg") if race.victory() else preload("res://art/audio/lose.ogg")
	if music_enabled and not silent: music.play()
	if race.series==Race.League.VERSUS and not race.target_time: return
	call_delay = 0
	if race.victory():
		say("champion" if race.road.boss and not race.solo() else ("record" if record else "first"))
	else: say("close")

func say(line: String):
	if silent or not speech or call_delay>0: return
	radio.stream = CALLS[line]
	radio.play()
	call_delay = 2.8 if line=="boss" else 6.0

var music_enabled := true

func synth(key: String) -> AudioStreamWAV:
	var sound := AudioStreamWAV.new()
	sound.mix_rate = RATE
	sound.format = AudioStreamWAV.FORMAT_16_BITS
	var duration: float = {"engine":1.0,"slide":1.0,"beep":.14,"go":.38,"blast":.78,
		"wall":.28,"boost":.78,"lap":.48,"launch":.36,"drop":.23}[key]
	var n := roundi(duration*RATE)
	var bytes := PackedByteArray()
	bytes.resize(n*2)
	var noise := 0.0
	for i in n:
		var t := float(i)/RATE
		var u := t/duration
		var phase := TAU*t
		var v := rng.randf_range(-1,1)
		noise = lerpf(noise,v,.17)
		var value := 0.0
		match key:
			"engine":
				var f: float = phase*48+sin(phase*12)*.18
				value = tanh(sin(f)+.63*sin(f*2)+.41*sin(f*4)+noise*(1.1+sin(f*2))+.25*sin(phase*121))
			"slide": value = v*.18+noise*.68+sin(phase*811+sin(phase*13)*6)*.26
			"go","beep","lap":
				var f: float = phase*(950 if key=="go" else 475 if key=="beep" else 620+u*370)
				value = .53*sin(f)+.14*sin(f*2)
			"boost": value = (noise*1.64+sin(phase*(120+u*243))*.26)*sin(PI*sqrt(u))
			"launch": value = noise*1.52+sin(phase*(500-u*236))*.38
			"drop": value = sin(phase*(325-u*131))*.6+v*.23
			"wall": value = v*.32+noise+sin(phase*136)*.34
			"blast": value = tanh(2.8*noise+sin(phase*(104-u*44))*1.14+v*.29)
		if key not in ["engine","slide"]:
			value *= minf(1.0,t*420)*(1-u)*(1-u*.7)
		bytes.encode_s16(i*2,roundi(clampf(value,-1,1)*31500))
	if key in ["engine","slide"]:
		sound.loop_mode = AudioStreamWAV.LOOP_FORWARD
		sound.loop_end = n
	sound.data = bytes
	return sound

func play(key: String, gain := 0.0):
	if silent: return
	key = {"shield":"go","exit":"boost","pulse":"blast","bump":"wall","land":"wall","wreck":"blast","finish":"lap","clear_mine":"wall"}.get(key,key)
	if not clips.has(key): return
	var voice := voices[cursor]
	cursor = (cursor+1)%voices.size()
	voice.stream = clips[key]
	voice.volume_db = -11+gain
	voice.play()

func mix(active: bool, enabled: bool, car: Dictionary, throttle: bool):
	if silent: return
	call_delay=maxf(0,call_delay-Race.STEP)
	music_enabled = enabled
	if not speech and radio.playing: radio.stop()
	music.stream_paused = not enabled
	if enabled and not stinger and not music.playing: music.play()
	var target := -3.8 if active else -10.0
	if radio.playing: target-=9
	music.volume_db = lerpf(music.volume_db,target,.055)
	if active:
		if not motor.playing: motor.play()
		var pitch: float = .76+car.speed*.044+(.16 if throttle else 0.0)+.34*fmod(car.speed,9.0)/9
		motor.pitch_scale = timbre*pitch*(.75 if car.wear>0 else 1.0)
		motor.volume_db = -27 if throttle else -30
		if car.slide and not tires.playing: tires.play()
		tires.volume_db = -18 if car.slide else -70
	else:
		motor.stop()
		tires.stop()
