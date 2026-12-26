extends Node
const J = preload("res://scripts/journey.gd")
const TRACKS = [
	"title",
	"chart",
	"tailwind",
	"orchard",
	"reef",
	"cinder",
	"paper",
	"wood",
	"sand",
	"prism",
	"storm",
	"dawn",
	"comet",
	"lagoon",
	"race",
	"crown",
	"wave",
	"press",
	"diver",
	"ram",
	"dance",
	"wing",
	"shark",
	"echo",
	"fleet",
	"keeper",
	"victory",
	"guard",
	"credits",
	"mini",
	"vault",
	"tide",
	"ember",
	"frost",
	"sail"
]
const NAMES = [
	"Two Flashes Home",
	"Paper Atlas",
	"Tailwind",
	"Orange Zest",
	"Glass Cathedral",
	"Rivet Run",
	"Fire Flowers",
	"Listen to the Rain",
	"Dune Rider",
	"Blue Refraction",
	"Over the Mast",
	"Before the Sun",
	"Violet Orbit",
	"Moonwash",
	"Star Current",
	"Finders Keepers",
	"White Water",
	"Sugar Rush",
	"Depth Charge",
	"Full Steam",
	"Silken Fire",
	"Hush",
	"Sands of Time",
	"Afterimage",
	"Lightning Rod",
	"One Last Turn",
	"Delivered",
	"Sun Guard",
	"Home at Last",
	"Intruder",
	"Lost Machines",
	"Breakaway",
	"Blast Furnace",
	"Thin Ice",
	"Updraft"
]
const SFX = [
	"tick",
	"accept",
	"cancel",
	"gem",
	"trick",
	"skid",
	"steam",
	"land",
	"kick",
	"warning",
	"flag",
	"crack",
	"bolt",
	"gear",
	"gravel",
	"flap"
]
const ALIAS = {"combo": "accept", "rail": "gear", "pop": "kick", "gate": "gem"}
var deck: Array[AudioStreamPlayer] = []
var now := 0
var current := ""
var ambience := AudioStreamPlayer.new()
var air := -1
var mix := 1.0
var enabled := false
var fading := 0.0
var opts: Dictionary


func _ready():
	for j in 2:
		var ch := AudioStreamPlayer.new()
		add_child(ch)
		deck.append(ch)
	add_child(ambience)
	set_process(false)


func prepare(options: Dictionary, players: Dictionary, live: bool):
	opts = options
	enabled = live
	for effect in SFX:
		var player := AudioStreamPlayer.new()
		add_child(player)
		player.max_polyphony = 3
		player.stream = stream(effect, false)
		players[effect] = player
	for key in ALIAS:
		players[key] = players[ALIAS[key]]
	balance(players)


func stream(key: String, repeat: bool):
	var path := "res://sound/score/%s.ogg" % key if key != "tailwind" else "res://sound/tailwind.ogg"
	var s = load(path)
	if s is AudioStreamOggVorbis:
		s.loop = repeat
	return s


func balance(players: Dictionary):
	mix = opts.music * 0.1
	for key in players:
		players[key].volume_db = (
			linear_to_db(maxf(0.00001, opts.sfx * 0.1))
			- (13 if key in ["star", "tick", "land", "rail", "gear", "warning"] else 6)
		)
	ambience.volume_db = linear_to_db(maxf(0.00001, opts.sfx * 0.1)) - 17
	if deck:
		deck[now].volume_db = linear_to_db(maxf(mix, 0.00001)) - 6


func wind(idx: int):
	if idx == air or not enabled:
		return
	air = idx
	ambience.stop()
	if air >= 0:
		ambience.stream = stream("air%d" % air, true)
		ambience.play()


func play(key: String):
	if key == current or not enabled:
		return
	current = key
	now = 1 - now
	deck[now].stop()
	deck[now].stream = stream(key, key not in ["victory", "credits"])
	deck[now].volume_db = -72
	deck[now].play()
	fading = 0.36
	set_process(true)


func _process(dt):
	fading = maxf(0, fading - dt)
	var a := fading / 0.36
	deck[now].volume_db = linear_to_db(maxf(0.00001, mix * (1 - a))) - 6
	deck[1 - now].volume_db = linear_to_db(maxf(0.00001, mix * a)) - 6
	if a <= 0:
		deck[1 - now].stop()
		set_process(false)


func pause_mix(on: bool):
	for d in deck:
		d.stream_paused = on
	ambience.stream_paused = on


func shutdown():
	enabled = false
	set_process(false)
	ambience.stop()
	for d in deck:
		d.stop()


func follow(r):
	var w := J.level(r.act)
	wind([0, 1, 2, 3, 1, 1, 4, 4, 4, 3, 4, 0][w - 1])
	if r.finished:
		play("victory")
	elif r.arena:
		play("mini" if r.act in range(21, 31) else ("vault" if w > 10 else TRACKS[15 + w]))
	elif r.powers.has(0):
		play("guard")
	elif r.act > 20 and r.course.stage.chase_at(r) >= 0:
		play(
			["tide", "ember", "tide", "ember", "sail", "sail", "ember", "frost", "sail", "frost", "sail", "tide"][
				w - 1
			]
		)
	elif r.act > 30:
		play(TRACKS[w + 1])
	elif J.ordinal(r.act) == 3 and r.pos.x > r.course.finish * 0.63:
		play(["tide", "ember", "tide", "ember", "sail", "sail", "ember", "frost", "sail", "frost"][w - 1])
	else:
		play(TRACKS[w + 1])
