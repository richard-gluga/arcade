class_name FlowMusicEngine
extends Node

signal beat_hit(beat_index: int, bar_index: int)

const Synth := preload("res://scripts/flow_synth.gd")
var flow_level: float = 0.15
var target_flow: float = 0.15
var rush := 0.
var overdrive_active: bool = false
var muted: bool = false
var world_index: int = 0

var bpm: float = 114.0
var song_beat := -.25
var _device_latency := 0.0

# Real-time visual synesthesia telemetry (0.0 .. 1.5)
var env_bass: float = 0.0
var env_mid: float = 0.0
var env_high: float = 0.0
var spectrum_bins: PackedFloat32Array = PackedFloat32Array()

var _player: AudioStreamPlayer
var _playback: AudioStreamGeneratorPlayback
var _reverb_effect: AudioEffectReverb
var _worker := Thread.new()
var _mix := Mixer.new()


# Only this RefCounted and the generator playback are accessed by the
# producer. Never hold the lock during DSP, audio submission or signal emission.
class Mixer:
	var synth := Synth.new()
	var lock := Mutex.new()
	var stopping := false
	var events: Array[Callable] = []
	var batch: Array[Callable] = []
	var world := 0
	var flow := .15
	var rush := 0.
	var overdrive := false
	var mute := false
	var level := .15
	var tempo := 114.0
	var energy := Vector3.ZERO
	var bins := PackedFloat32Array()
	var position := -.25
	var capacity := 0
	var refill_space := Synth.BLOCK

	func _init() -> void:
		bins.resize(16)

	func stream(playback: AudioStreamGeneratorPlayback) -> void:
		while true:
			lock.lock()
			var stop := stopping
			lock.unlock()
			if stop:
				return
			if playback.can_push_buffer(refill_space):
				submit(playback)
			else:
				OS.delay_usec(2000)

	func submit(playback: AudioStreamGeneratorPlayback) -> void:
		lock.lock()
		var next_world := world
		synth.target_flow = flow
		synth.rush = rush
		synth.overdrive_active = overdrive
		synth.muted = mute
		var empty := batch
		batch = events
		events = empty
		lock.unlock()

		if synth.world_index != next_world:
			synth.set_world(next_world)
		for event in batch:
			event.call()
		batch.clear()
		synth.mix_block()
		playback.push_buffer(synth.output)

		lock.lock()
		level = synth.flow_level
		tempo = synth.bpm
		energy = Vector3(synth.env_bass, synth.env_mid, synth.env_high)
		for i in 16:
			bins[i] = synth.spectrum_bins[i]
		# The synthesis head leads the audible output by the queued PCM.
		var queued := maxi(0, capacity - playback.get_frames_available())
		position = synth.beat_position() - queued / Synth.MIX_RATE * tempo / 60.0
		lock.unlock()


func _ready() -> void:
	process_priority = -20
	spectrum_bins.resize(16)
	_device_latency = AudioServer.get_output_latency()
	_mix.mute = muted
	var bus_name := "LuminaReverb"
	var bus_idx := AudioServer.get_bus_index(bus_name)
	if bus_idx == -1:
		AudioServer.add_bus()
		bus_idx = AudioServer.bus_count - 1
		AudioServer.set_bus_name(bus_idx, bus_name)
		AudioServer.set_bus_send(bus_idx, "Master")
		_reverb_effect = AudioEffectReverb.new()
		_reverb_effect.room_size = 0.78
		_reverb_effect.damping = 0.40
		_reverb_effect.spread = 1.0
		_reverb_effect.hipass = 0.14
		_reverb_effect.dry = 0.88
		_reverb_effect.wet = 0.22
		AudioServer.add_bus_effect(bus_idx, _reverb_effect)
	else:
		if AudioServer.get_bus_effect_count(bus_idx) > 0:
			_reverb_effect = AudioServer.get_bus_effect(bus_idx, 0) as AudioEffectReverb

	_player = AudioStreamPlayer.new()
	_player.bus = bus_name
	var gen := AudioStreamGenerator.new()
	gen.mix_rate = Synth.MIX_RATE
	# The driver can ask for a whole callback in one go. A 4095-frame
	# ring cannot serve a 4096-frame callback, even with a silent synth.
	var period := AudioServer.get_time_since_last_mix() + AudioServer.get_time_to_next_mix()
	var target := queue_target(period) if not OS.has_feature("movie") else 7 * Synth.BLOCK
	gen.buffer_length = (target + Synth.BLOCK - 1) / Synth.MIX_RATE
	_player.stream = gen
	_player.volume_db = -1.5
	add_child(_player)
	_player.play()
	_playback = _player.get_stream_playback() as AudioStreamGeneratorPlayback
	if _playback:
		_mix.capacity = _playback.get_frames_available()
		# Godot rounds the ring size up. Stop at the target so the extra
		# capacity doesn't add another callback of latency to player input.
		_mix.refill_space = maxi(Synth.BLOCK, _mix.capacity - target + 1)
		# Movie capture advances on a fixed clock, so use the synchronous
		# path there to supply one frame of audio even during slow renders.
		if not OS.has_feature("movie") and _worker.start(_mix.stream.bind(_playback)) != OK:
			push_warning("Using synchronous audio fallback")


static func queue_target(period: float) -> int:
	var callback := roundi(clampf(period, 0., .20) * Synth.MIX_RATE)
	return maxi(7 * Synth.BLOCK, callback + Synth.BLOCK)


func _exit_tree() -> void:
	if _worker.is_started():
		_mix.lock.lock()
		_mix.stopping = true
		_mix.lock.unlock()
		_worker.wait_to_finish()
	_player.stop()
	_player.stream = null
	_playback = null


func set_world(idx: int) -> void:
	world_index = posmod(idx, Synth.WORLD_PROFILES.size())


func _process(delta: float) -> void:
	_mix.lock.lock()
	_mix.world = world_index
	_mix.flow = target_flow
	_mix.rush = rush
	_mix.overdrive = overdrive_active
	_mix.mute = muted
	bpm = _mix.tempo
	flow_level = _mix.level
	env_bass = _mix.energy.x
	env_mid = _mix.energy.y
	env_high = _mix.energy.z
	for i in 16:
		spectrum_bins[i] = _mix.bins[i]
	var heard := _mix.position - _device_latency * bpm / 60.0
	_mix.lock.unlock()
	# Interpolate between 512-frame updates. Correct small timing errors
	# gradually, and skip missed cues if the app was backgrounded.
	var previous := floori(song_beat)
	var predicted := song_beat + delta * bpm / 60.0
	var error := heard - predicted
	if absf(error) > .35:
		song_beat = heard
	else:
		song_beat = maxf(song_beat, predicted + error * minf(1, delta * 9.0))
	var now := floori(song_beat)
	if now >= 0 and now > previous:
		beat_hit.emit(now % 4, now / 4)
	if _playback and not _worker.is_started():
		for i in _mix.capacity / Synth.BLOCK:
			if not _playback.can_push_buffer(_mix.refill_space):
				break
			_mix.submit(_playback)
	if _reverb_effect != null:
		var rev_flow := clampf(flow_level + (0.25 if overdrive_active else 0.0), 0.0, 1.0)
		_reverb_effect.wet = lerpf(0.16, 0.34, rev_flow)
		_reverb_effect.room_size = lerpf(0.70, 0.88, rev_flow)


func _post(event: Callable) -> void:
	if muted:
		return
	_mix.lock.lock()
	# A realm change and its clear can arrive before the next game frame.
	_mix.world = world_index
	if _mix.events.size() < 32:
		_mix.events.append(event)
	_mix.lock.unlock()


func play_move(dir: int) -> void:
	_post(_mix.synth.play_move.bind(dir))


func play_rotate(clockwise: bool) -> void:
	_post(_mix.synth.play_rotate.bind(clockwise))


func play_soft_drop() -> void:
	_post(_mix.synth.play_soft_drop)


func play_hard_drop() -> void:
	_post(_mix.synth.play_hard_drop)


func play_hold() -> void:
	_post(_mix.synth.play_hold)


func play_lock() -> void:
	_post(_mix.synth.play_lock)


func play_line_clear(lines: int, combo: int, is_tspin: bool, flourish := false) -> void:
	_post(_mix.synth.play_line_clear.bind(lines, combo, is_tspin, flourish))


func play_flow_burst() -> void:
	_post(_mix.synth.play_flow_burst)


func play_stage_unlock() -> void:
	_post(_mix.synth.play_stage_unlock)


func play_locked_buzz() -> void:
	_post(_mix.synth.play_locked_buzz)


func play_game_over() -> void:
	_post(_mix.synth.play_game_over)
