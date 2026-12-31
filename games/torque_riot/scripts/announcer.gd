extends AudioStreamPlayer
## One voice at a time. Keep the call pools across races and discard stale reactions.
const Race = preload("res://scripts/race.gd")
const League = Race.League
const WEATHER := ["dust","ice","bloom","heat","orbit"]
const RACE_LIMITS := {"block":1,"spin":1,"pass":1,"wreck":3}
const QUIET_SECONDS := 5.0
const MIN_GAP := .35
const CALLS := {
	"go":[
		preload("res://art/audio/radio/go_gas.ogg"),
		preload("res://art/audio/radio/go_racing.ogg"),
		preload("res://art/audio/radio/go_piece.ogg"),
	],
	"pass":[
		preload("res://art/audio/radio/pass_natural.ogg"),
		preload("res://art/audio/radio/pass_lead.ogg"),
		preload("res://art/audio/radio/pass_wave.ogg"),
	],
	"wreck":[
		preload("res://art/audio/radio/wreck_car.ogg"),
		preload("res://art/audio/radio/wreck_engine.ogg"),
		preload("res://art/audio/radio/wreck_buff.ogg"),
		preload("res://art/audio/radio/wreck_radio.ogg"),
		preload("res://art/audio/radio/wreck_silence.ogg"),
		preload("res://art/audio/radio/wreck_compact.ogg"),
	],
	"boss":[
		preload("res://art/audio/radio/boss_busy.ogg"),
		preload("res://art/audio/radio/boss_fired.ogg"),
		preload("res://art/audio/radio/boss_dent.ogg"),
	],
	"dust":[
		preload("res://art/audio/radio/dust_memory.ogg"),
	],
	"ice":[
		preload("res://art/audio/radio/ice_steer.ogg"),
	],
	"bloom":[
		preload("res://art/audio/radio/bloom_plants.ogg"),
	],
	"heat":[
		preload("res://art/audio/radio/heat_duck.ogg"),
	],
	"orbit":[
		preload("res://art/audio/radio/orbit_ceiling.ogg"),
	],
	"lap":[
		preload("res://art/audio/radio/lap_final.ogg"),
		preload("res://art/audio/radio/lap_expensive.ogg"),
		preload("res://art/audio/radio/lap_tires.ogg"),
		preload("res://art/audio/radio/lap_home.ogg"),
	],
	"heat_safe":[
		preload("res://art/audio/radio/heat_safe_oven.ogg"),
	],
	"spin":[
		preload("res://art/audio/radio/spin_sport.ogg"),
		preload("res://art/audio/radio/spin_important.ogg"),
		preload("res://art/audio/radio/spin_door.ogg"),
	],
	"block":[
		preload("res://art/audio/radio/block_scratch.ogg"),
		preload("res://art/audio/radio/block_delivery.ogg"),
		preload("res://art/audio/radio/block_button.ogg"),
	],
	"close":[
		preload("res://art/audio/radio/close_cork.ogg"),
		preload("res://art/audio/radio/close_bumper.ogg"),
	],
	"loss":[
		preload("res://art/audio/radio/loss_blame.ogg"),
		preload("res://art/audio/radio/loss_practice.ogg"),
		preload("res://art/audio/radio/loss_edit.ogg"),
		preload("res://art/audio/radio/loss_testing.ogg"),
	],
	"first":[
		preload("res://art/audio/radio/first_photographer.ogg"),
		preload("res://art/audio/radio/first_park.ogg"),
		preload("res://art/audio/radio/first_bucks.ogg"),
	],
	"record":[
		preload("res://art/audio/radio/record_stopwatch.ogg"),
		preload("res://art/audio/radio/record_ghost.ogg"),
		preload("res://art/audio/radio/record_fastest.ogg"),
	],
	"champion":[
		preload("res://art/audio/radio/champion_chair.ogg"),
		preload("res://art/audio/radio/champion_paperwork.ogg"),
	],
	"win":[
		preload("res://art/audio/radio/win_planned.ogg"),
		preload("res://art/audio/radio/win_helmet.ogg"),
		preload("res://art/audio/radio/win_taught.ogg"),
	],
}

var bags := {}
var previous := {}
var counts := {}
var queued := ""
var cooldown := 0.0
var last_weather := ""
var enabled := true:
	set(value):
		enabled = value
		if not enabled: reset()

func reset():
	stop()
	counts.clear()
	queued = ""
	cooldown = 0.0

func draw_call(key: String) -> AudioStreamOggVorbis:
	var bag: Array = bags.get(key,[])
	if bag.is_empty():
		bag = CALLS[key].duplicate()
		bag.shuffle()
		if bag.size()>1 and bag.back()==previous.get(key):
			bag.push_front(bag.pop_back())
		bags[key] = bag
	var clip: AudioStreamOggVorbis = bag.pop_back()
	previous[key] = clip
	return clip

func say(key: String, priority := false) -> bool:
	if not enabled or key.is_empty(): return false
	if key in RACE_LIMITS and counts.get(key,0)>=RACE_LIMITS[key]: return false
	if not priority and (cooldown>0 or playing or not queued.is_empty()): return false
	# Only lap and result calls can wait. A newer milestone supersedes an older one.
	if playing or cooldown>QUIET_SECONDS-MIN_GAP:
		queued = key
		return true
	queued = ""
	stream = draw_call(key)
	play()
	counts[key] = counts.get(key,0)+1
	cooldown = QUIET_SECONDS
	return true

func tick():
	if playing: return
	cooldown = maxf(0,cooldown-Race.STEP)
	if not queued.is_empty() and cooldown<=QUIET_SECONDS-MIN_GAP: say(queued,true)

func lap(race: Race):
	if race.cars[0].lap==3:
		say("lap",true)
		return
	# Leave a lap quiet between repeats of the same planet's weather gag.
	var key: String = WEATHER[race.road.world]
	if key=="heat" and not race.armed(): key="heat_safe"
	if last_weather==key:
		last_weather = ""
	elif say(key,true):
		last_weather = key

static func result(race: Race, improved: bool) -> String:
	if race.series==League.VERSUS and not race.target_time: return ""
	var place := race.rank_of(race.cars[0])
	var standard := race.series in [League.TOUR,League.PLUS,League.CUP,League.CLEAN,League.OUT,League.SECRET]
	if race.victory():
		if standard and race.road.boss: return "champion"
		if improved: return "record"
		return "first" if standard else "win"
	if not race.failed:
		var target := race.target_time if race.solo() else 0.0
		if standard and place==2:
			for rival in race.cars:
				if race.rank_of(rival)==1: target=rival.finish
		if target>0 and absf(race.cars[0].finish-target)<=.15: return "close"
	return "loss"
