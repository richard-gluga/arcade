extends Node2D
const Journey = preload("res://scripts/journey.gd")
const Story = preload("res://scripts/story.gd")
var story: Story
const Race = preload("res://scripts/race.gd")
const View = preload("res://scripts/view.gd")
const HUD = preload("res://scripts/hud.gd")
const Intro = preload("res://scripts/intro.gd")

# The main scene opts in. Standalone gameplay replays start on the track.
@export var show_opening := false
var opening: Intro
var tap := false

const SOUNDS = {
	"burst": preload("res://sound/burst.wav"),
	"star": preload("res://sound/star.wav"),
	"rush": preload("res://sound/rush.wav"),
	"lift": preload("res://sound/lift.wav"),
	"rev": preload("res://sound/lift.wav"),
	"hit": preload("res://sound/hit.wav"),
	"hop": preload("res://sound/hop.wav")
}
var music := AudioStreamPlayer.new()
var players := {}
var race: Race
var view := View.new()
var hud := HUD.new()
# Course coordinates, stone IDs and times belong to this layout. Leave
# the original two runs and records intact in their old file.
const ROUTE_PROFILE := "user://jetbound-routes.save"
var profile := ROUTE_PROFILE
var since_save := 0.0
var managed := false
var active := false
var headless_test := false


func _ready():
	headless_test = headless_test or DisplayServer.get_name() == "headless"
	get_tree().set_auto_accept_quit(false)
	get_tree().set_quit_on_go_back(false)
	bind("left", [KEY_LEFT, KEY_A], [JOY_BUTTON_DPAD_LEFT], JOY_AXIS_LEFT_X, -1)
	bind("right", [KEY_RIGHT, KEY_D], [JOY_BUTTON_DPAD_RIGHT], JOY_AXIS_LEFT_X, 1)
	bind("up", [KEY_UP, KEY_W], [JOY_BUTTON_DPAD_UP], JOY_AXIS_LEFT_Y, -1)
	bind("down", [KEY_DOWN, KEY_S, KEY_X], [JOY_BUTTON_DPAD_DOWN, JOY_BUTTON_X], JOY_AXIS_LEFT_Y, 1)
	bind("jump", [KEY_SPACE, KEY_Z], [JOY_BUTTON_A, JOY_BUTTON_B])
	bind("pause", [KEY_ESCAPE, KEY_ENTER, KEY_P], [JOY_BUTTON_START])
	add_child(view)
	add_child(hud)
	view.texture_repeat = CanvasItem.TEXTURE_REPEAT_ENABLED
	music.stream = preload("res://sound/tailwind.ogg")
	music.volume_db = -12
	add_child(music)
	for key in SOUNDS:
		var channel := AudioStreamPlayer.new()
		channel.stream = SOUNDS[key]
		channel.volume_db = -17 if key == "star" else -7
		channel.max_polyphony = 4
		if key == "rev":
			channel.max_polyphony = 1
			channel.volume_db = -13
		add_child(channel)
		players[key] = channel
	if not headless_test:
		resume_save()
	if not race:
		install(Race.new())
	if show_opening:
		opening = Intro.new()
		opening.cue.connect(play_cue)
		add_child(opening)
		view.hide()
		hud.hide()
	active = true
	update_music()


func bind(action: String, keys: Array, buttons: Array, axis := -1, direction := 1):
	if InputMap.has_action(action):
		InputMap.erase_action(action)
	InputMap.add_action(action, 0.2)
	for key in keys:
		var event := InputEventKey.new()
		event.physical_keycode = key
		InputMap.action_add_event(action, event)
	for button in buttons:
		var event := InputEventJoypadButton.new()
		event.button_index = button
		InputMap.action_add_event(action, event)
	if axis >= 0:
		var event := InputEventJoypadMotion.new()
		event.axis = axis
		event.axis_value = direction
		InputMap.action_add_event(action, event)


func install(next: Race):
	if race and race.cue.is_connected(play_cue):
		race.cue.disconnect(play_cue)
	race = next
	race.cue.connect(play_cue)
	view.r = race
	view.set_course()
	hud.destination = race.act + (1 if race.act % 2 else -1)
	hud.r = race
	hud.paused = false
	hud.selected = 0
	since_save = 0
	queue_scene()


func queue_scene():
	view.queue_redraw()
	hud.queue_redraw()


func play_cue(key: String):
	if hud.sound and not headless_test:
		if key == "rev":
			players[key].pitch_scale = 0.95 + 0.15 * race.revs
		players[key].play()


func update_music():
	if not hud.sound or headless_test:
		music.stop()
		for channel in players.values():
			channel.stop()
	elif not music.playing:
		music.play()
	music.stream_paused = opening.suspended if opening else (story.suspended if story else hud.paused)


func toggle_pause():
	if not race.finished:
		hud.paused = not hud.paused
		hud.selected = 0
		hud.queue_redraw()
		update_music()
	save()


func _input(event: InputEvent):
	if (opening and not opening.suspended) or (story and not story.suspended):
		if event is InputEventScreenTouch and event.pressed:
			tap = true
		elif event is InputEventMouseButton and event.pressed and event.button_index == MOUSE_BUTTON_LEFT:
			tap = true


func advance_opening(dt: float, accept: bool):
	opening.advance(dt, accept)
	# Show the actual course underneath the second half of the wipe,
	# keeping the physics and timer still until the wipe finishes.
	if opening.exit_clock >= Intro.EXIT_TIME * 0.5 and not view.visible:
		view.show()
		hud.show()
		queue_scene()
	if opening.done:
		opening.queue_free()
		opening = null
		update_music()


func begin_act(act: int, intro := true):
	install(Race.new(act))
	if intro and act > 2 and act % 2 == 1:
		show_story(false)
	save()
	update_music()


func show_story(ending: bool):
	story = Story.new()
	story.setup(race, ending, view.backdrop)
	story.cue.connect(play_cue)
	add_child(story)
	hud.hide()
	view.hide()


func advance_story(dt: float, skip: bool):
	story.advance_scene(dt, skip)
	if story.done:
		story.queue_free()
		story = null
		view.show()
		hud.show()
		queue_scene()


func _physics_process(dt: float):
	var accept := Input.is_action_just_pressed("jump")
	var start := Input.is_action_just_pressed("pause")
	if opening:
		advance_opening(dt, accept or start or tap)
		tap = false
		return
	if story:
		advance_story(dt, accept or start or tap)
		tap = false
		return
	if race.finished:
		if accept or start:
			begin_act(Journey.next_act(race.act))
	elif start:
		toggle_pause()
	elif hud.paused:
		var dir := int(Input.is_action_just_pressed("down")) - int(Input.is_action_just_pressed("up"))
		hud.selected = posmod(hud.selected + dir, hud.options().size())
		if hud.selected == 3:
			var step := int(Input.is_action_just_pressed("right")) - int(Input.is_action_just_pressed("left"))
			hud.destination = posmod(hud.destination - 1 + step, Journey.COUNT) + 1
		if accept:
			select_option()
		hud.queue_redraw()
	else:
		var checkpoint := race.last_check
		race.step(
			Input.get_axis("left", "right"),
			accept,
			Input.is_action_pressed("jump"),
			Input.is_action_pressed("down"),
			Input.is_action_pressed("up")
		)
		since_save += Race.DT
		if race.finished:
			var index := race.act - 1
			if hud.best[index] == 0 or race.elapsed < hud.best[index]:
				hud.best[index] = race.elapsed
		if race.finished or race.last_check != checkpoint or (race.started and since_save >= 10):
			save()
		if race.finished and race.act > 2 and race.act % 2 == 0:
			show_story(true)
		queue_scene()


func select_option():
	match hud.selected:
		0:
			toggle_pause()
		1:
			race.respawn()
			toggle_pause()
		2, 3:
			begin_act(race.act if hud.selected == 2 else hud.destination, hud.selected == 3)
		4:
			hud.sound = not hud.sound
			update_music()
			save()
		5:
			close_game()


func save():
	if not active:
		return
	since_save = 0
	var out := FileAccess.open(profile + ".tmp", FileAccess.WRITE)
	if out == null:
		push_warning("Could not open save")
		return
	var revisions := []
	for i in Journey.COUNT:
		revisions.append(Journey.revision(i + 1))
	out.store_var(
		{"version": 2, "revisions": revisions, "best": hud.best, "sound": hud.sound, "run": race.snapshot()}
	)
	out.flush()
	var ok := out.get_error() == OK
	out.close()
	if not ok or DirAccess.rename_absolute(profile + ".tmp", profile) != OK:
		push_warning("Could not commit save")


func resume_save():
	if not FileAccess.file_exists(profile):
		if profile == ROUTE_PROFILE and FileAccess.file_exists("user://jetbound.save"):
			var legacy := FileAccess.open("user://jetbound.save", FileAccess.READ)
			if legacy:
				var data = legacy.get_var(false)
				if data is Dictionary:
					hud.sound = data.get("sound", true) == true
		return
	var f := FileAccess.open(profile, FileAccess.READ)
	if not f:
		return
	var data = f.get_var(false)
	if not data is Dictionary or not data.get("version") in [1, 2] or not data.get("run") is Dictionary:
		return
	var saved: Race = Race.restore(data.run)
	if saved:
		install(saved)
		hud.paused = saved.started and not saved.finished
	hud.sound = data.get("sound", true) == true
	var best = data.get("best")
	var revisions = data.get("revisions", [1, 1])
	if best is Array and revisions is Array:
		for i in mini(Journey.COUNT, mini(best.size(), revisions.size())):
			if revisions[i] == Journey.revision(i + 1) and best[i] is float and is_finite(best[i]) and best[i] >= 0:
				hud.best[i] = best[i]


func _notification(what: int):
	if managed or not active:
		return
	if story:
		match what:
			NOTIFICATION_APPLICATION_PAUSED, NOTIFICATION_APPLICATION_FOCUS_OUT:
				story.suspended = true
				tap = false
				update_music()
				save()
			NOTIFICATION_APPLICATION_RESUMED, NOTIFICATION_APPLICATION_FOCUS_IN:
				story.suspended = false
				update_music()
			NOTIFICATION_WM_GO_BACK_REQUEST:
				advance_story(0, true)
			NOTIFICATION_WM_CLOSE_REQUEST:
				close_game()
		return
	if opening:
		match what:
			NOTIFICATION_APPLICATION_PAUSED, NOTIFICATION_APPLICATION_FOCUS_OUT:
				opening.suspended = true
				tap = false
				update_music()
				save()
			NOTIFICATION_APPLICATION_RESUMED, NOTIFICATION_APPLICATION_FOCUS_IN:
				opening.suspended = false
				update_music()
			NOTIFICATION_WM_GO_BACK_REQUEST:
				if not opening.exiting:
					if opening.clock < Intro.TITLE:
						advance_opening(0, true)
					else:
						close_game()
			NOTIFICATION_WM_CLOSE_REQUEST:
				close_game()
		return
	match what:
		NOTIFICATION_APPLICATION_PAUSED, NOTIFICATION_APPLICATION_FOCUS_OUT:
			if not race.finished and (race.started or what == NOTIFICATION_APPLICATION_PAUSED):
				hud.paused = true
				hud.selected = 0
				hud.queue_redraw()
				update_music()
			save()
		NOTIFICATION_WM_GO_BACK_REQUEST:
			toggle_pause()
		NOTIFICATION_WM_CLOSE_REQUEST:
			close_game()


func close_game():
	if not active:
		return
	save()
	active = false
	set_physics_process(false)
	music.stop()
	for channel in players.values():
		channel.stop()
	# Let the audio mixer release its current buffer before the tree goes away.
	await get_tree().create_timer(0.12).timeout
	get_tree().quit()


func _exit_tree():
	active = false
	music.stop()
