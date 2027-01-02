extends Node
# Reuse Breachline's original music and voice recordings. The short combat
# transients are synthesized once, so repeated impacts do not allocate streams.
const SCORE=[preload("res://audio/iron.mp3"),preload("res://audio/steel.mp3"),preload("res://audio/ice.mp3"),preload("res://audio/siege.mp3")]
const RADIO=preload("res://audio/kestrel.mp3")
const CUES={
	"ui":[610,810,.07,.055,.0],"mg":[175,62,.09,.1,.06],"shot":[300,48,.18,.09,.12],
	"cannon":[124,27,.41,.25,.31],"beam":[410,195,.14,.06,.0],"rail":[1140,60,.29,.13,.17],
	"charge":[101,924,.48,.065,0.],"hit":[125,32,.24,.11,.22],"ping":[1740,960,.13,.05,.0],
	"grid":[289,910,.32,.09,.0],"crush":[139,28,.53,.095,.33],"blast":[80,24,.65,.2,.42],
	"boost":[90,330,.48,.09,.13],"warn":[650,330,.6,.095,.0],"won":[350,1400,1.,.12,.0],
	"lost":[177,35,1.,.12,.08]}
var clips={}
var pool=[]
var music=[]
var speech=AudioStreamPlayer.new()
var voice_left=0.
var prefs={}
var index=0
var throttle={}
var selected=1
var motor=AudioStreamPlayer.new()
var silent=DisplayServer.get_name()=="headless"

func _ready():
	var noise=RandomNumberGenerator.new()
	noise.seed=971
	for key in CUES:
		var c=CUES[key]
		var clip=AudioStreamWAV.new()
		clip.format=AudioStreamWAV.FORMAT_16_BITS
		clip.mix_rate=22050
		var n=int(22050*c[2])
		var pcm=PackedByteArray()
		pcm.resize(n*2)
		var phase=0.
		var tail=0.
		for j in n:
			var t=float(j)/n
			phase+=TAU*lerpf(c[0],c[1],sqrt(t))/22050.
			tail=lerpf(tail,noise.randf_range(-1,1),.52)
			var amp=(sin(phase)*c[3]+tail*c[4])*pow(1.-t,1.8)*minf(1.,j*.016)
			pcm.encode_s16(j*2,int(amp*32767))
		clip.data=pcm
		clips[key]=clip
	for i in 12:
		var player=AudioStreamPlayer.new()
		pool.append(player)
		add_child(player)
	for track in SCORE:
		track.loop=true
		var player=AudioStreamPlayer.new()
		music.append(player)
		add_child(player)
		player.stream=track
		player.volume_db=-60
	add_child(speech)
	speech.stream=RADIO
	add_child(motor)
	var loop=AudioStreamWAV.new()
	loop.format=AudioStreamWAV.FORMAT_16_BITS
	loop.mix_rate=22050
	loop.loop_mode=AudioStreamWAV.LOOP_FORWARD
	loop.loop_end=22050
	var raw=PackedByteArray()
	raw.resize(44100)
	for i in 22050:
		var t=i*TAU/22050.
		raw.encode_s16(i*2,int(5800*sin(58*t)+2200*sin(116*t+sin(t*11))+1300*sin(174*t)))
	loop.data=raw
	motor.stream=loop
	motor.volume_db=-60

func play(cue):
	if silent or not prefs.get("sound",true) or not clips.has(cue):return
	if throttle.get(cue,0)>0:return
	throttle[cue]=.06
	var player=pool[index]
	index=(index+1)%pool.size()
	player.stream=clips[cue]
	player.volume_db=-13. if voice_left>0 or (speech.playing and prefs.radio) else -4.
	player.play()

func update(dt,sim,active):
	if silent:
		if sim:
			sim.audio.clear()
			sim.voice=-1
		return
	for k in throttle:throttle[k]-=dt
	voice_left-=dt
	if sim:
		if sim.voice>=0 and prefs.radio and prefs.sound:
			speech.play(sim.voice*3.6)
			voice_left=3.39
		sim.voice=-1
		for cue in sim.audio:play(cue)
		sim.audio.clear()
	if not prefs.radio or not prefs.sound or voice_left<=0:speech.stop()
	selected=1
	if active:
		selected=3 if sim.v.mode in ["boss","recover","endless"] or sim.p.hp<sim.p.limit*.34 else sim.v.f
	if active and prefs.sound:
		if not motor.playing:motor.play()
		var power=clampf(sim.p.vel.length()*.085,0.,1.)
		motor.pitch_scale=lerpf(motor.pitch_scale,.72+power*.85,minf(dt*7.,1.))
		motor.volume_db=-27+power*9.
	elif motor.playing:motor.stop()
	for i in music.size():
		var channel=music[i]
		var enabled=prefs.music and i==selected
		if enabled and not channel.playing:channel.play()
		if channel.playing:
			var target=(-22. if speech.playing else (-12. if active else -15.)) if enabled else -60.
			channel.volume_db=move_toward(channel.volume_db,target,dt*42.)
			if not enabled and channel.volume_db<=-59:channel.stop()

func sleep(value):
	for child in get_children():child.stream_paused=value

func _exit_tree():
	for child in get_children():child.stop()
