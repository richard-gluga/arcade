extends Node

const SAMPLES := {
	"snow": preload("res://audio/snow.wav"),
	"crunch": preload("res://audio/crunch.wav"),
	"boot": preload("res://audio/boot.wav"),
	"guard_left": preload("res://audio/guard_left.wav"),
	"guard_right": preload("res://audio/guard_right.wav"),
	"glimpse": preload("res://audio/glimpse.wav"),
	"heartbeat": preload("res://audio/heartbeat.wav"),
	"stand_down": preload("res://audio/stand_down.wav"),
	"caught": preload("res://audio/caught.wav"),
	"radio": preload("res://audio/squelch.wav"),
	"departure": preload("res://audio/departure.wav"),
	"relay": preload("res://audio/relay.wav"),
	"lure": preload("res://audio/lure.wav"),
	"alarm": preload("res://audio/alarm.wav"),
	"accept": preload("res://audio/accept.wav"),
}
const VOLUME := {
	"soft":.07, "snow":.18, "alarm":.37, "radio":.26, "departure":.45,
	"glimpse":.38, "stand_down":.26, "heartbeat":.55, "caught":.6,
}
const MUSIC:=[preload("res://audio/pier.ogg"),preload("res://audio/ember.ogg"),
	preload("res://audio/glass.ogg"),preload("res://audio/heights.ogg"),preload("res://audio/array.ogg")]
const AIR:=preload("res://audio/wind.ogg")
const PLANT:=preload("res://audio/motor.ogg")
var score:=AudioStreamPlayer.new()
var chase:=AudioStreamPlayer.new()
var search:=AudioStreamPlayer.new()
var bed:=AudioStreamPlayer.new()
var voices: Array[AudioStreamPlayer] = []
var index:=0
var gain:=.8
var music:=.6
var zone:=-1
var pursuit:=0.
var searching:=0.
var pressure:=0.
var beat_in:=0.
var radio_delay:=0.
var glimpse_delay:=0.
var exposed:=false
var alerted:=false
var finished:=false
var suspended:=false
var stride:=[]
var left_step:=false
var paused_mix:=false
var powered:=true

func _ready():
	for node in [score,chase,search,bed]: add_child(node)
	chase.stream=preload("res://audio/hunt.ogg")
	search.stream=preload("res://audio/search.ogg")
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
	left_step=false
	finished=false
	powered=true
	reset_alert()
	if zone==district: return
	zone=district
	score.stream=MUSIC[zone]
	bed.stream=PLANT if zone in [1,2,4] else AIR
	if DisplayServer.get_name()!="headless":
		score.play()
		bed.play()

func reset_alert():
	pursuit=0.
	searching=0.
	pressure=0.
	beat_in=0.
	radio_delay=0.
	glimpse_delay=0.
	exposed=false
	alerted=false
	for voice in voices: voice.stop()
	chase.stop()
	search.stop()
	apply_mix()

func finish(success:bool):
	# The simulation stops ticking on both result screens.
	finished=true
	reset_alert()
	if not success: cue("caught")

func stop_all():
	for track in [score,chase,search,bed]: track.stop()
	for voice in voices: voice.stop()

func apply_mix():
	var district:=maxf(0.,1.-pursuit-searching)*(1.-pressure*.72)
	score.volume_linear=music*(.35 if finished else district)
	chase.volume_linear=music*pursuit*1.2
	search.volume_linear=music*searching
	bed.volume_linear=gain*(.16 if powered else .046)*(.36 if paused_mix else 1.)

func play_layer(track:AudioStreamPlayer,level:float):
	if level<=0:
		if track.playing: track.stop()
	elif not track.playing and DisplayServer.get_name()!="headless":
		track.play()

func follow(m,dt:float):
	if finished or suspended or paused_mix or m.outcome!="": return
	radio_delay=maxf(0.,radio_delay-dt)
	glimpse_delay=maxf(0.,glimpse_delay-dt)
	var nearby:=patrols(m)
	if alerted and m.alarm<=0: cue("stand_down")
	alerted=m.alarm>0
	# The alarm stays at nine while in sight. Keep the drums for the first
	# moments behind cover, then hand off to the quieter radio search.
	var chase_target:=smoothstep(5.,6.,m.alarm)
	var hiding:bool=m.id>1 and m.verb()=="hide"
	var search_target:=1.-chase_target if alerted or hiding else 0.
	pursuit=move_toward(pursuit,chase_target,dt*5.)
	searching=move_toward(searching,search_target,dt*(5. if chase_target>0 else 1.5))
	var danger:=maxf(nearby,clampf(m.detection*2.,0.,1.))
	if m.watched: danger=maxf(.72,danger)
	if alerted: danger=maxf(danger,m.alarm/9.)
	pressure=move_toward(pressure,danger,dt*(7. if danger>pressure else .85))
	beat_in=maxf(0.,beat_in-dt)
	if pressure>.12 and beat_in<=0:
		cue("heartbeat",0.,pressure)
		beat_in=lerpf(.92,.46,pressure)
	powered=m.phase==0 if m.id==1 else m.powered
	apply_mix()
	play_layer(chase,pursuit)
	play_layer(search,searching)

func patrols(m)->float:
	var closest:=INF
	var bearing:=0.
	var nearby:=0.
	for i in m.agents.size():
		var g:Dictionary=m.agents[i]
		var line:Vector2=(g.pos-m.player).rotated(PI/4)
		var dist:=line.length()
		if g.sees and dist<closest:
			closest=dist
			bearing=clampf(line.x/maxf(dist,.01),-1.,1.)
		var step:=floori(g.stride/.97)
		if i>=stride.size(): stride.append(step)
		if g.get("role") in ["drone","camera"] or g.get("standby",false) or g.get("sleep",0)>0: continue
		nearby=maxf(nearby,.72*(1.-smoothstep(1.,4.,dist)))
		if step==stride[i]: continue
		stride[i]=step
		if dist<9:
			cue("guard_left" if step%2 else "guard_right",clampf(line.x/4,-1.,1.),.48*(1.-dist/9.))
	if m.watched and not exposed and not m.confirmed and glimpse_delay<=0:
		cue("glimpse",bearing)
		glimpse_delay=.75
	exposed=m.detection>0
	return nearby

func levels(options:Dictionary,paused:bool):
	var master:=0.0 if options.mute else .85
	paused_mix=paused
	music=options.music*.1*master*(.38 if paused else .81)
	gain=options.effects*.1*master
	apply_mix()
	if gain<=0:
		for voice in voices: voice.stop()

func suspend(value:bool):
	suspended=value
	for track in [score,chase,search,bed]: track.stream_paused=value
	for voice in voices: voice.stream_paused=value

func cue(sound:String,pan:=.0,volume:=1.):
	if gain<=0 or suspended or DisplayServer.get_name()=="headless": return
	# Confirmation also dispatches a radio call on the very same tick.
	if sound=="radio" and radio_delay>0: return
	if sound=="alarm": radio_delay=.18
	var voice:=voices[index]
	index=(index+1)%voices.size()
	var step:=sound in ["snow","soft"]
	var sample:=sound
	if step:
		left_step=not left_step
		sample="boot" if zone in [1,3] else ("snow" if left_step else "crunch")
	voice.stream=SAMPLES[sample]
	voice.bus="CT pan "+str(roundi(pan*2)+2)
	voice.pitch_scale=randf_range(.89,1.12) if step else 1.
	voice.volume_linear=gain*volume*float(VOLUME.get(sound,.69))
	voice.play()
