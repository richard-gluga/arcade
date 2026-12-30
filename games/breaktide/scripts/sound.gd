extends Node
## One-shot effects are precomputed into short PCM buffers during loading.
var samples = {}
var voices = []
var index = 0
var music = AudioStreamPlayer.new()
const RATE = 24000
# Length, start and end pitch, pitch decay, noise, amplitude decay.
const DESIGN = {
	"click":[0.075,1200,660,21,0.10,35], "lock":[0.2,230,1050,27,0.08,17],
	"swing":[0.14,460,64,9,0.93,10], "jump":[0.18,116,514,8,0.81,10],
	"hit":[0.18,401,49,32,0.55,23], "heavy":[0.32,235,38,28,0.75,13],
	"land":[0.23,187,42,42,0.82,17], "block":[0.19,1860,357,35,0.38,20],
	"bolt":[0.44,1260,64,10,0.62,8], "surge":[0.68,65,1450,1.6,0.50,4],
	"finish":[0.91,201,33,8,0.48,4]
}

func _ready():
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
			if key=="swing" or key=="jump":
				value = low_pass*sin(PI*n/count)*0.65
			data.encode_s16(n*2,int(clampf(value,-1,1)*26000))
		var wav = AudioStreamWAV.new()
		wav.format = AudioStreamWAV.FORMAT_16_BITS
		wav.mix_rate = RATE
		wav.data = data
		samples[key] = wav
	for n in 10:
		var voice = AudioStreamPlayer.new()
		voices.append(voice)
		add_child(voice)
	music.stream = preload("res://audio/quay.ogg")
	music.volume_db = -8.5
	add_child(music)
	if DisplayServer.get_name()!="headless":
		music.play()

func play(key):
	if DisplayServer.get_name()=="headless":
		return
	var voice = voices[index]
	voice.stream = samples[key]
	voice.volume_db = -10 if key in ["click","lock"] else -4
	voice.pitch_scale = 0.95+(index%5)*0.025
	voice.play()
	index = (index+1)%voices.size()
