extends Node

const SAMPLES := {
	"snow": preload("res://audio/snow.wav"),
	"boot": preload("res://audio/boot.wav"),
	"radio": preload("res://audio/squelch.wav"),
	"departure": preload("res://audio/departure.wav"),
	"relay": preload("res://audio/relay.wav"),
	"lure": preload("res://audio/lure.wav"),
	"alarm": preload("res://audio/alarm.wav"),
	"accept": preload("res://audio/accept.wav"),
}
const MUSIC:=[preload("res://audio/pier.ogg"),preload("res://audio/ember.ogg"),
	preload("res://audio/glass.ogg"),preload("res://audio/heights.ogg"),preload("res://audio/array.ogg")]
const AIR:=preload("res://audio/wind.ogg")
const PLANT:=preload("res://audio/motor.ogg")
var score:=AudioStreamPlayer.new()
var chase:=AudioStreamPlayer.new()
var bed:=AudioStreamPlayer.new()
var voices: Array[AudioStreamPlayer] = []
var index:=0
var gain:=.8
var music:=.6
var zone:=-1
var tension:=0.
var suspended:=false
var stride:=[]
var muted:=false
var powered:=true

func _ready():
	for node in [score,chase,bed]: add_child(node)
	chase.stream=preload("res://audio/hunt.ogg")
	for i in 10:
		var player:=AudioStreamPlayer.new()
		add_child(player)
		voices.append(player)
	for i in 5:
		var bus:="CT pan "+str(i)
		if AudioServer.get_bus_index(bus)>=0: continue
		AudioServer.add_bus()
		var at:=AudioServer.bus_count-1
		AudioServer.set_bus_name(at,bus)
		var pan:=AudioEffectPanner.new()
		pan.pan=(i-2)*.36
		AudioServer.add_bus_effect(at,pan)

func location(district:int):
	stride=[]
	tension=0
	powered=true
	chase.stop()
	apply_mix()
	if zone==district: return
	zone=district
	score.stream=MUSIC[zone]
	bed.stream=PLANT if zone in [1,2,4] else AIR
	if DisplayServer.get_name()!="headless":
		score.play()
		bed.play()

func stop_all():
	for track in [score,chase,bed]: track.stop()

func apply_mix():
	score.volume_linear=music*(1.-tension*.86)
	chase.volume_linear=music*tension
	bed.volume_linear=gain*(.16 if powered else .046)*(.36 if muted else 1.)

func follow(m,dt:float):
	var target:=.0
	if m.id>1 and m.verb()=="hide": target=.34
	if m.alarm>0: target=.89
	elif m.detection>0: target=maxf(target,.28)
	tension=move_toward(tension,target,dt*(1.1 if target>tension else .52))
	powered=m.phase==0 if m.id==1 else m.powered
	apply_mix()
	if tension>0 and not chase.playing and DisplayServer.get_name()!="headless": chase.play()
	if tension<=0 and chase.playing: chase.stop()
	for i in m.agents.size():
		var g:Dictionary=m.agents[i]
		if i>=stride.size(): stride.append(0)
		var step:=floori(g.stride/.97)
		if step==stride[i]: continue
		stride[i]=step
		if g.get("role")=="drone": continue
		var line:Vector2=(g.pos-m.player).rotated(PI/4)
		var dist:=line.length()
		if dist<9: cue("boot",clampf(line.x/6,-1.,1.),.33*(1.-dist/9.))

func levels(options:Dictionary,paused:bool):
	var master:=0.0 if options.mute else .85
	muted=paused
	music=options.music*.1*master*(.38 if paused else .81)
	gain=options.effects*.1*master
	apply_mix()
	if gain<=0:
		for voice in voices: voice.stop()

func suspend(value:bool):
	suspended=value
	for track in [score,chase,bed]: track.stream_paused=value
	for voice in voices: voice.stream_paused=value

func cue(sound:String,pan:=.0,volume:=1.):
	if gain<=0 or suspended or DisplayServer.get_name()=="headless": return
	var voice:=voices[index]
	index=(index+1)%voices.size()
	var step:=sound in ["snow","soft"]
	voice.stream=SAMPLES[("boot" if zone in [1,3] else "snow") if step else sound]
	voice.bus="CT pan "+str(roundi(pan*2)+2)
	voice.pitch_scale=randf_range(.89,1.12) if step else 1.
	voice.volume_linear=gain*volume*float({"soft":.07,"snow":.24,"alarm":.37,"radio":.23,"departure":.45}.get(sound,.69))
	voice.play()
