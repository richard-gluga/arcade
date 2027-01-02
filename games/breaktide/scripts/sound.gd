extends Node
## Cut the mono PCM banks once at load. The combat loop only queues existing streams.
const R = preload("roster.gd")
const Banks = preload("res://audio/banks.gd")
# Short calls belong to an action (Riptide, Hull Clamp, Still Water, etc.).
# Other moves use a brief effort. Save the longest performance for Surge.
const SHOUT = {
	R.FLINT:"cast", R.RILL:"rise", R.ROOK:"rush", R.NYX:"rush", R.KITE:"rise",
	R.VEX:"rise", R.MAKO:"rush", R.BRASS:"rush", R.PEONY:"cast", R.VOLT:"rush",
	R.SUMI:"rush", R.TAIGA:"cast", R.REGENT:"signature", R.ZEPH:"rush",
	R.CORAL:"signature", R.CRAG:"rush", R.LUMA:"cast", R.BRIAR:"rush", R.HEX:"rush"
}
const LEVEL = {
	"swing":-16, "jump":-16, "land":-15, "hit":-11, "heavy":-9, "grab":-8,
	"block":-12, "finish":-9, "charge":-14, "impact":-12, "follow":-13, "super":-10,
	"click":-10, "lock":-10, "surge":-8, "grunt":-10, "shout":-8, "call":-6
}
var samples = {}
var fighters = []
var effects = []
var speakers = []
var index = 0
var music = AudioStreamPlayer.new()
var cooldown = [0,0]
var voices_on = true:
	set(enabled):
		voices_on = enabled
		if not enabled:
			for speaker in speakers:
				speaker.stop()
const RATE = 24000
# Menu cues use the original synthesizer.
const DESIGN = {
	"click":[0.075,1200,660,21,0.10,35], "lock":[0.2,230,1050,27,0.08,17],
	"surge":[0.68,65,1450,1.6,0.50,4]
}

func unpack(bank,keys):
	var wav: AudioStreamWAV = load("res://audio/%s.wav"%bank)
	var data = wav.data
	var start = 0
	var clips = {}
	for i in keys.size():
		var end = Banks.ENDS[bank][i]*2
		var clip = AudioStreamWAV.new()
		clip.format = AudioStreamWAV.FORMAT_16_BITS
		clip.mix_rate = wav.mix_rate
		clip.data = data.slice(start,end)
		clips[keys[i]] = clip
		start = end
	return clips

func _ready():
	samples = unpack("impact",Banks.COMMON)
	for fighter in R.DATA:
		fighters.append(unpack(fighter.name.to_lower(),Banks.MOVES))
	var rng = RandomNumberGenerator.new()
	rng.seed = 881
	for key in DESIGN:
		var params = DESIGN[key]
		var count = int(RATE*params[0])
		var data = PackedByteArray()
		data.resize(count*2)
		var phase = 0.0
		var low_pass = 0.0
		for n in count:
			var t = n/float(RATE)
			var freq = lerpf(params[2],params[1],exp(-t*params[3]))
			phase += TAU*freq/RATE
			var noise = rng.randf_range(-1,1)
			low_pass = lerpf(low_pass,noise,0.28)
			var grain = lerpf(low_pass*1.9,noise,exp(-t*55))
			var tone = sin(phase)+0.27*sin(phase*2.04)
			var value = (tone*0.65+grain*params[4])*exp(-t*params[5])*minf(1,(count-n)*0.002)
			data.encode_s16(n*2,int(clampf(value,-1,1)*26000))
		var wav = AudioStreamWAV.new()
		wav.format = AudioStreamWAV.FORMAT_16_BITS
		wav.mix_rate = RATE
		wav.data = data
		samples[key] = wav
	for n in 12:
		var player = AudioStreamPlayer.new()
		effects.append(player)
		add_child(player)
	# An impact flurry must never steal an in-progress voice.
	for side in 2:
		var speaker = AudioStreamPlayer.new()
		speakers.append(speaker)
		add_child(speaker)
	music.stream = preload("res://audio/quay.ogg")
	music.volume_db = -8.5
	add_child(music)
	if DisplayServer.get_name()!="headless":
		music.play()

const TRACKS = ["quay","neon","frost","forge","blossom","abyss","sands","fleet","keep","grove","carnival"]
var current = 0

func stage_music(index,on):
	if index!=current:
		current = index
		music.stream = load("res://audio/%s.ogg"%TRACKS[index])
		if DisplayServer.get_name()!="headless": music.play()
	music.stream_paused = not on

func reset_round():
	cooldown.fill(0)
	for player in speakers:
		player.stop()
	for player in effects:
		player.stop()

func play(key,id=-1,bus=&"Master"):
	var player = effects[index]
	player.stream = samples[key] if id<0 else fighters[id][key]
	player.volume_db = LEVEL.get(key,-11)
	player.bus = bus
	var variation = 0.055 if key in ["heavy","hit","block"] else 0.02
	player.pitch_scale = 1.0+((index*3)%5-2)*variation
	if DisplayServer.get_name()!="headless":
		player.play()
	index = (index+1)%effects.size()

func vocal(event):
	var side = event.side
	var surge = event.move=="super"
	# A Surge can replace an effort during a cancel. In infinite-meter
	# Practice, give a Surge time to finish before another can speak.
	var current = speakers[side].stream
	if not voices_on or (cooldown[side]>0 and (not surge or current==fighters[event.id].call)):
		return
	var key = "call" if surge else ("shout" if event.move==SHOUT[event.id] else "grunt")
	var player = speakers[side]
	player.stream = fighters[event.id][key]
	player.bus = event.bus
	player.volume_db = LEVEL[key]
	if DisplayServer.get_name()!="headless":
		player.play()
	cooldown[side] = 120 if surge else (96 if key=="shout" else 68)

func consume(events):
	for side in 2:
		cooldown[side] = maxi(0,cooldown[side]-1)
	# Simultaneous pellets and trades can produce several identical impacts.
	# A single attack transient preserves headroom and both character cues.
	for i in events.size():
		var event = events[i]
		if event is String:
			if events.find(event)==i:
				play(event)
		elif event.windup:
			vocal(event)
		else:
			play(event.move,event.id,event.bus)
	events.clear()
