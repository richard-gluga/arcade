extends Node

var music := AudioStreamPlayer.new()
var motor := AudioStreamPlayer.new()
var pool := []
var samples := {}
var cursor := 0

# Bake the small sound bank once. The mixer varies pitch with engine load.
func sound(seconds: float, start: float, end: float, noise: float, looped := false) -> AudioStreamWAV:
	var rng := RandomNumberGenerator.new()
	rng.seed = 75
	var n := int(22050*seconds)
	var buf := PackedByteArray()
	buf.resize(n*2)
	var phase := 0.
	var hiss := 0.
	for i in n:
		var t := float(i)/n
		var pitch := lerpf(start,end,1.-pow(1.-t,4.))
		phase += pitch*TAU/22050.
		hiss = lerpf(hiss,rng.randf_range(-1,1),minf(.65,.09+pitch*.00035))
		var env := 1. if looped else minf(1.,i/75.)*pow(1.-t,2.)
		var signal_value := (.56*sin(phase)+.19*sin(phase*2.))*(1.-noise)+hiss*noise*2.
		buf.encode_s16(i*2,int(clampf(signal_value,-1.,1.)*env*30000))
	var wav := AudioStreamWAV.new()
	wav.format = AudioStreamWAV.FORMAT_16_BITS
	wav.mix_rate = 22050
	wav.data = buf
	if looped:
		wav.loop_mode = AudioStreamWAV.LOOP_FORWARD
		wav.loop_end = n
	return wav

func _ready():
	if DisplayServer.get_name()=="headless":
		music.free()
		motor.free()
		return
	add_child(music)
	music.stream = preload("res://art/corridor.ogg")
	music.volume_db = -8
	add_child(motor)
	motor.stream = sound(1.,68.,68.,.54,true)
	motor.volume_db = -80
	motor.play()
	for i in 12:
		var voice := AudioStreamPlayer.new()
		pool.append(voice)
		add_child(voice)
	samples = {"knock":sound(.21,170,42,.31),"gun":sound(.18,935,64,.33),"missile":sound(.57,125,1660,.66),
		"enemy":sound(.19,310,88,.25),"blast":sound(.94,158,28,.81),
		"impact":sound(.43,220,45,.79),"ui":sound(.086,530,870,.06),
		"reward":sound(.36,498,1160,.12),"launch":sound(.67,36,284,.62)}

func play(event: String):
	if pool.is_empty(): return
	var voice: AudioStreamPlayer = pool[cursor]
	cursor = (cursor+1)%pool.size()
	voice.stream = samples[event]
	voice.volume_db = {"ui":-20,"enemy":-19,"blast":-3,"impact":-6,"gun":-11}.get(event,-10)
	voice.pitch_scale = .98+.009*(cursor%5)
	voice.play()

func update(enabled: bool, flight: bool, speed: float):
	if pool.is_empty(): return
	if enabled and not music.playing: music.play()
	if not enabled and music.playing: music.stop()
	speed = minf(speed, 220.)  # Keep the mixer in range at cruise velocity.
	motor.volume_db = -25.+speed*.031 if flight else -80.
	motor.pitch_scale = .64+speed*.006

func stop_all():
	if pool.is_empty(): return
	music.stop()
	motor.stop()
	for voice in pool: voice.stop()
