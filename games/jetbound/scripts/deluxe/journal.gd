extends RefCounted

# The old profile is always read-only. New slots are committed independently.
const Race = preload("res://scripts/race.gd")
const J = Race.Journey
const SCENERY = ["Full", "Auto", "Light"]
var root := "user://jetbound3-"
var slot := 1
var data: Dictionary
var settings: Dictionary
var recovered := false
var ok := true


static func blank() -> Dictionary:
	return {
		"version": 3,
		"rush": INF,
		"rush31": INF,
		"id": 0,
		"run": {},
		"clears": {},
		"times": {},
		"ranks": {},
		"fragments": {},
		"gates": {},
		"stars": {},
		"hero": 0,
		"paint": 0,
		"trail": 0,
		"legacy": [],
		"active": 1,
		"tasks": {},
		"towns": {},
		"hard": {},
		"total": 0.0,
		"theme": 0,
		"skates": 0
	}


func _init():
	data = blank()
	settings = {
		"music": 7,
		"sfx": 8,
		"quiet": false,
		"rumble": true,
		"contrast": false,
		"assist": false,
		"scenery": "Auto" if OS.has_feature("android") else "Full",
		"stats": false,
		"big": false,
		"binds": {},
		"slot": 1,
		"shake": true
	}


func fetch(file: String) -> Dictionary:
	if not FileAccess.file_exists(file):
		return {}
	var f := FileAccess.open(file, FileAccess.READ)
	if not f or f.get_length() < 8:
		return {}
	var size := f.get_32()
	if size != f.get_length() - 4 or size > 2000000:
		return {}
	f.seek(0)
	var payload = f.get_var(false)
	if not payload is Dictionary:
		return {}
	return payload


func write(file: String, body: Dictionary) -> bool:
	var f := FileAccess.open(file + ".new", FileAccess.WRITE)
	if not f:
		return false
	f.store_var(body)
	f.flush()
	var clean := f.get_error() == OK
	f.close()
	if not clean or fetch(file + ".new") != body:
		return false
	if not fetch(file).is_empty() and DirAccess.copy_absolute(file, file + ".bak") != OK:
		return false
	return DirAccess.rename_absolute(file + ".new", file) == OK


func path(n: int) -> String:
	return root + "slot%d.save" % n


func read_slot(n: int) -> Dictionary:
	for name in [path(n), path(n) + ".bak"]:
		var src := fetch(name)
		if src.get("version") != 3:
			continue
		var body := blank()
		var valid := true
		for k in body:
			if src.has(k):
				if typeof(body[k]) != typeof(src[k]):
					valid = false
					break
				body[k] = src[k]
		if not valid or body.active < 1 or body.active > 40:
			continue
		if body.hero < 0 or body.hero > 2 or body.theme < 0 or body.theme > 1:
			continue
		if (
			body.paint < 0
			or body.paint > 3
			or body.skates < 0
			or body.skates > 3
			or body.trail < 0
			or body.trail > 3
		):
			continue
		for score in body.ranks.values():
			if not score is int or score < 0 or score > 5:
				valid = false
		if not valid:
			continue
		if body.run and not Race.restore(body.run):
			continue
		if name.ends_with(".bak"):
			body["recovered"] = true
		return body
	return {}


func load_slot(n: int):
	slot = n
	data = read_slot(slot)
	if data.is_empty():
		data = blank()
	recovered = data.erase("recovered")
	settings.slot = n
	if recovered and FileAccess.file_exists(path(n)):
		DirAccess.rename_absolute(path(n), path(n) + ".damaged")


func load_settings():
	var src := fetch(root + "controls")
	if not src:
		src = fetch(root + "controls.bak")
	# Keep an explicit Light choice from 3.1.0. Its default Off setting
	# inherits the platform default so existing handhelds get Auto too.
	if src.get("scenery") not in SCENERY:
		src.erase("scenery")
		if src.get("simple", false):
			src.scenery = "Light"
	for key in settings:
		if typeof(src.get(key)) == typeof(settings[key]):
			settings[key] = src[key]
	for action in settings.binds.keys():
		var value = settings.binds[action]
		if (
			action not in ["left", "right", "up", "down", "jump", "trick", "pause"]
			or not value is Dictionary
			or not value.get("pad", 0) is int
			or not value.get("key", 0) is int
		):
			settings.binds.erase(action)
	load_slot(clampi(settings.slot, 1, 3))


func migrate(file: String):
	if FileAccess.file_exists(path(1)) or slot != 1:
		return
	var old := fetch(file)
	if old.get("version", 0) not in [1, 2]:
		return
	var saved = Race.restore(old.get("run", {}))
	if saved:
		data.run = saved.snapshot()
		data.active = saved.act
		if saved.finished:
			data.clears[saved.act] = true
	if old.get("best") is Array:
		data.legacy = old.best.duplicate()
		for i in mini(20, data.legacy.size()):
			if data.legacy[i] is float and data.legacy[i] > 0:
				data.clears[i + 1] = true
	if not old.get("sound", true):
		settings.music = 0
		settings.sfx = 0
		prefs()
	commit()


func commit():
	ok = write(path(slot), data)
	return ok


func prefs():
	ok = write(root + "controls", settings)


func open_act(id: int) -> bool:
	if id > 30:
		var found: int = data.stars.size()
		return (
			(found >= (3 if id <= 35 else 7) and (id in [31, 36] or data.clears.has(id - 1))) or data.clears.has(id)
		)
	var n := J.number(id)
	return (
		n == 1
		or data.clears.has(id)
		or data.clears.has(J.ORDER[n - 2])
		or (id == data.active and data.run.size() > 0)
	)


func count_shards(w := 0) -> int:
	var num := 0
	for id in data.fragments:
		if w > 0 and J.level(id) != w:
			continue
		for k in 3:
			if data.fragments[id] & (1 << k):
				num += 1
	return num


func unlocked() -> int:
	return 3 if data.clears.has(20) and data.stars.size() >= 5 else (2 if data.clears.has(20) else 1)


func goal(id: int) -> String:
	match (id - 1) % 5:
		0:
			return "Clear without damage"
		1:
			return "Reach a chain of 4"
		2:
			return "Collect 120 sunstones"
		3:
			return "Break 8 drones"
		_:
			return "Finish without a retry"


func passed(r) -> bool:
	return [r.run.damage == 0, r.run.best >= 4, r.collected.size() >= 120, r.broken.size() >= 8, r.restarts == 0][
		(r.act - 1) % 5
	]


static func rank(r) -> int:
	var clean: int = int(r.run.damage == 0)
	var quick: int = int(r.elapsed < r.course.finish / 840.0 + (32 if J.combat(r.act) else 0))
	return clampi(
		(
			1
			+ clean
			+ quick
			+ int(r.collected.size() >= r.course.stones.size() * 0.44)
			+ int(r.run.best >= 4)
			- mini(3, r.restarts)
		),
		1,
		5
	)


func record(r, mode: String, eligible: bool) -> bool:
	var id: int = r.act
	if mode == "Story":
		data.clears[id] = true
		if not r.run.get("assisted", r.run.assist):
			data.ranks[id] = maxi(rank(r), data.ranks.get(id, 0))
	if mode == "Hard" and eligible:
		data.hard[id] = true
	if mode == "Challenge":
		if not eligible or not passed(r):
			return false
		data.tasks[id] = true
	if not eligible or mode not in ["Story", "Hard", "Time Attack", "Arcade", "Challenge"]:
		return false
	var key := record_key(r, mode)
	if data.times.get(key, INF) <= r.elapsed:
		return false
	data.times[key] = r.elapsed
	return true


func record_key(r, mode: String) -> String:
	return time_key(r.act, r.run.hero if r.run else 0, mode)


# Old ghosts can have different collision timing or a different course. Leave
# their records in the file, separate from the new competitive season.
static func time_key(id: int, hero: int, mode: String) -> String:
	return "31-%d-%d-%s" % [id, hero, mode]


func ghost_path(r, mode: String) -> String:
	return root + "%d-%d-%s.ghost" % [slot, data.id, record_key(r, mode)]
