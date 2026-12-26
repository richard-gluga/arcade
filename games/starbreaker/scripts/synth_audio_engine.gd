class_name SynthAudioEngine
extends Node

## Stereo synth and polyphonic effects for ten sectors. The audio worker
## mixes 44.1 kHz blocks and passes beat and envelope data back to the game.

signal beat_hit(beat_index: int)

const MIX_RATE: float = 44100.0
const DELAY_BUF_LEN: int = 33075

const SECTOR_MUSIC: Array[Dictionary] = [
	# 0: Sector 01 Stratosphere Dawn — Uplifting Orbital Synth-Trance (D Minor, 128 BPM)
	{
		"bpm": 128.0, "kick": 0x1111, "snare": 0x1010, "hat": 0x4444, "bass_mask": 0xEEEE, "acid": 0.25,
		"arp": [0, 1, 2, 3, 2, 1, 3, 2, 0, 2, 1, 3, 2, 3, 1, 2],
		"lead": [3, -1, 2, -1, 1, -1, 2, 3, -1, 2, 1, -1, 0, -1, 1, -1],
		"chords": [
			[38, 50, 53, 57, 62, 65, 69], # Dm
			[34, 46, 53, 58, 62, 65, 70], # Bbmaj7
			[36, 48, 52, 55, 60, 64, 67], # C
			[33, 45, 52, 57, 61, 64, 69], # A
		],
	},
	# 1: Sector 02 Neon Kowloon Abyss — Cyberpunk Darksynth Bass (E Phrygian, 118 BPM)
	{
		"bpm": 118.0, "kick": 0x1111, "snare": 0x1010, "hat": 0x5555, "bass_mask": 0xFFFF, "acid": 0.72,
		"arp": [0, 0, 2, 1, 0, 3, 2, 1, 0, 0, 2, 3, 1, 2, 0, 1],
		"lead": [0, -1, -1, 1, 2, -1, 1, -1, 0, -1, 3, -1, 2, 1, -1, -1],
		"chords": [
			[28, 40, 47, 52, 55, 59, 64], # Em
			[29, 41, 48, 53, 57, 60, 65], # Fmaj7
			[36, 48, 52, 55, 59, 64, 67], # Cmaj7
			[35, 47, 52, 55, 59, 62, 66], # Bm
		],
	},
	# 2: Sector 03 Abyssal Biolume Trench — Deep Aquatic Hydro-Trance (F Dorian, 122 BPM)
	{
		"bpm": 122.0, "kick": 0x1111, "snare": 0x1010, "hat": 0x2222, "bass_mask": 0xEEEE, "acid": 0.18,
		"arp": [0, 2, 3, 2, 1, 3, 2, 0, 0, 3, 2, 1, 2, 3, 1, 0],
		"lead": [2, -1, -1, 3, -1, 1, 2, -1, 3, -1, -1, 2, 1, -1, 0, -1],
		"chords": [
			[29, 41, 48, 51, 56, 60, 63], # Fm7
			[34, 46, 53, 58, 62, 65, 68], # Bb7
			[39, 51, 55, 58, 63, 67, 70], # Ebmaj7
			[36, 48, 51, 55, 60, 63, 67], # Cm7
		],
	},
	# 3: Sector 04 Shattered Kuiper Ring — Cosmic Arpeggio Breakbeat (G Dorian, 130 BPM)
	{
		"bpm": 130.0, "kick": 0x0441, "snare": 0x1010, "hat": 0xAAAA, "bass_mask": 0x2641, "acid": 0.35,
		"arp": [0, 2, 1, 3, 0, 3, 2, 1, 2, 0, 3, 1, 2, 3, 1, 0],
		"lead": [2, -1, 3, -1, -1, 2, 1, -1, 0, -1, 1, 2, -1, -1, 3, -1],
		"chords": [
			[31, 43, 50, 55, 58, 62, 67], # Gm
			[34, 46, 53, 58, 62, 65, 70], # Bb
			[36, 48, 52, 55, 60, 64, 67], # C
			[29, 41, 48, 53, 57, 60, 65], # F
		],
	},
	# 4: Sector 05 Dreadnought Graveyard — Heavy Orbital Electro-March (A Aeolian, 126 BPM)
	{
		"bpm": 126.0, "kick": 0x9111, "snare": 0x1010, "hat": 0x5555, "bass_mask": 0xF7F7, "acid": 0.65,
		"arp": [0, 1, 3, 1, 0, 2, 3, 2, 0, 1, 3, 2, 1, 3, 2, 0],
		"lead": [0, -1, 2, -1, 3, 2, -1, 1, 0, -1, 1, 2, -1, 3, -1, -1],
		"chords": [
			[33, 45, 52, 57, 60, 64, 69], # Am
			[29, 41, 48, 53, 57, 60, 65], # F
			[31, 43, 50, 55, 59, 62, 67], # G
			[28, 40, 47, 52, 56, 59, 64], # E
		],
	},
	# 5: Sector 06 Magma Foundry Core — Molten Industrial FM & Taiko Drive (D Phrygian Dom, 134 BPM)
	{
		"bpm": 134.0, "kick": 0x5959, "snare": 0x1010, "hat": 0xEEEE, "bass_mask": 0xDB6D, "acid": 0.85,
		"arp": [0, 1, 0, 2, 3, 2, 1, 0, 0, 1, 3, 2, 1, 2, 0, 1],
		"lead": [0, 1, -1, 2, 3, -1, 2, 1, 0, -1, 2, 1, -1, 0, -1, -1],
		"chords": [
			[38, 50, 54, 57, 62, 66, 69], # D
			[39, 51, 55, 58, 63, 67, 70], # Eb
			[36, 48, 51, 55, 60, 63, 67], # Cm
			[33, 45, 52, 57, 61, 64, 69], # A
		],
	},
	# 6: Sector 07 Verdant Xeno-Hive — Bio-Tribal Psy-Breakbeat (B Minor / Lydian, 136 BPM)
	{
		"bpm": 136.0, "kick": 0x4511, "snare": 0x9010, "hat": 0xAAAA, "bass_mask": 0xEEEE, "acid": 0.52,
		"arp": [0, 3, 1, 2, 0, 2, 3, 1, 3, 0, 2, 1, 0, 3, 2, 1],
		"lead": [3, 2, -1, 1, -1, 2, 3, -1, 1, -1, 0, 1, 2, -1, -1, -1],
		"chords": [
			[35, 47, 54, 57, 62, 66, 71], # Bm
			[31, 43, 50, 55, 59, 62, 67], # Gmaj7
			[38, 50, 54, 57, 62, 66, 69], # D
			[33, 45, 52, 57, 61, 64, 69], # A
		],
	},
	# 7: Sector 08 Cryo-Aurora Citadel — Crystalline Borealis Melodic DnB (C Minor, 140 BPM)
	{
		"bpm": 140.0, "kick": 0x0409, "snare": 0x1010, "hat": 0xFFFF, "bass_mask": 0x0C09, "acid": 0.30,
		"arp": [3, 2, 1, 0, 2, 3, 1, 2, 3, 1, 2, 0, 1, 2, 3, 2],
		"lead": [3, -1, -1, 2, -1, 1, 2, -1, 3, -1, 2, -1, 1, -1, 0, -1],
		"chords": [
			[36, 48, 51, 55, 60, 63, 67], # Cm
			[32, 44, 51, 56, 60, 63, 68], # Abmaj7
			[39, 51, 55, 58, 63, 67, 70], # Eb
			[34, 46, 53, 58, 62, 65, 70], # Bb
		],
	},
	# 8: Sector 09 Chrono-Matrix Core — Acid 303 Hyper-Techno Sequencer (C# Phrygian, 143 BPM)
	{
		"bpm": 143.0, "kick": 0x9111, "snare": 0x1010, "hat": 0xEEEE, "bass_mask": 0xFFFF, "acid": 0.92,
		"arp": [0, 3, 0, 2, 1, 3, 0, 3, 0, 2, 1, 3, 2, 3, 1, 3],
		"lead": [0, -1, 3, -1, 2, 1, -1, 0, 3, -1, 2, -1, 1, 0, -1, 2],
		"chords": [
			[37, 49, 56, 61, 64, 68, 73], # C#m
			[38, 50, 57, 62, 66, 69, 74], # Dmaj7 (bII)
			[35, 47, 54, 59, 63, 66, 71], # Bm
			[32, 44, 51, 56, 60, 63, 68], # G#
		],
	},
	# 9: Sector 10 Hyperion Singularity — Final Sector 148 BPM Euphoric Supersaw Climax (F# Minor, 148 BPM)
	{
		"bpm": 148.0, "kick": 0x1111, "snare": 0x1010, "hat": 0xEEEE, "bass_mask": 0xEEEE, "acid": 0.62,
		"arp": [0, 1, 2, 3, 1, 2, 3, 2, 0, 2, 1, 3, 1, 3, 2, 3],
		"lead": [3, -1, 2, 3, -1, 1, 2, -1, 3, -1, 2, 1, 2, -1, 0, -1],
		"chords": [
			[30, 42, 49, 54, 57, 61, 66], # F#m
			[38, 50, 54, 57, 62, 66, 69], # D
			[33, 45, 52, 57, 61, 64, 69], # A
			[40, 52, 56, 59, 64, 68, 71], # E
		],
	},
]

var muted: bool = false
var master_volume: float = 0.76
var sector_index: int = 0
var combat_intensity: float = 0.30
var target_intensity: float = 0.30
var boss_mode: bool = false

var env_bass: float = 0.0
var env_high: float = 0.0

var _player: AudioStreamPlayer
var _playback: AudioStreamGeneratorPlayback
var _reverb: AudioEffectReverb

var _step_phase: float = 0.0
var _step_index: int = 0
var _bar_index: int = 0
var _pending_beats: Array[int] = []

var _pad_phases: PackedFloat64Array = PackedFloat64Array([0.0, 0.0, 0.0])
var _pad_freqs: PackedFloat64Array = PackedFloat64Array([146.8, 220.0, 293.6])
var _bass_phase: float = 0.0
var _bass_freq: float = 73.4
var _bass_env: float = 0.0
var _arp_phase: float = 0.0
var _arp_freq: float = 440.0
var _arp_env: float = 0.0
var _lead_phases: PackedFloat64Array = PackedFloat64Array([0.0, 0.0, 0.0])
var _lead_freq: float = 587.3
var _lead_env: float = 0.0

var _kick_phase: float = 0.0
var _kick_env: float = 0.0
var _snare_env: float = 0.0
var _hat_env: float = 0.0
var _noise_seed: int = 0x477BEEF

var _delay_l: PackedFloat32Array = PackedFloat32Array()
var _delay_r: PackedFloat32Array = PackedFloat32Array()
var _delay_ptr: int = 0

# Polyphonic Arcade SFX Voices (`MAX_SFX_VOICES = 12`, pre-allocated!)
const MAX_SFX_VOICES: int = 12
var _sfx_active: PackedInt32Array = PackedInt32Array()
var _sfx_kind: PackedInt32Array = PackedInt32Array()
var _sfx_phase: PackedFloat32Array = PackedFloat32Array()
var _sfx_freq: PackedFloat32Array = PackedFloat32Array()
var _sfx_slide: PackedFloat32Array = PackedFloat32Array()
var _sfx_age: PackedFloat32Array = PackedFloat32Array()
var _sfx_dur: PackedFloat32Array = PackedFloat32Array()
var _sfx_amp: PackedFloat32Array = PackedFloat32Array()
var _sfx_noise: PackedFloat32Array = PackedFloat32Array()
var _sfx_cursor: int = 0

const BLOCK := 256
var _thread := Thread.new()
var _lock := Mutex.new()
var _stopping := false
var _queued := 0
var _write_slot := 0
var _names := PackedStringArray()
var _pitches := PackedFloat32Array()
var _next_sector := 0
var _next_boss := false
var _next_muted := false
var _next_volume := 0.76
var _next_intensity := 0.30
var _published_bass := 0.0
var _published_high := 0.0
var _beat := -1

# The audio worker owns the oscillator, voice and envelope state.
var _samples := PackedVector2Array()
var _mix_sector := 0
var _mix_boss := false
var _mix_muted := false
var _mix_volume := 0.76
var _mix_intensity := 0.30
var _mix_bass := 0.0
var _mix_high := 0.0


func _ready() -> void:
	_delay_l.resize(DELAY_BUF_LEN)
	_delay_l.fill(0.0)
	_delay_r.resize(DELAY_BUF_LEN)
	_delay_r.fill(0.0)

	_sfx_active.resize(MAX_SFX_VOICES)
	_sfx_kind.resize(MAX_SFX_VOICES)
	_sfx_phase.resize(MAX_SFX_VOICES)
	_sfx_freq.resize(MAX_SFX_VOICES)
	_sfx_slide.resize(MAX_SFX_VOICES)
	_sfx_age.resize(MAX_SFX_VOICES)
	_sfx_dur.resize(MAX_SFX_VOICES)
	_sfx_amp.resize(MAX_SFX_VOICES)
	_sfx_noise.resize(MAX_SFX_VOICES)
	_sfx_active.fill(0)

	_names.resize(MAX_SFX_VOICES)
	_pitches.resize(MAX_SFX_VOICES)
	_next_muted = muted
	_setup_audio_bus_and_stream()
	_update_chord_frequencies()
	if _playback != null and _thread.start(_stream_audio) != OK:
		push_warning("Audio thread unavailable. Mixing on the main thread.")


func _exit_tree() -> void:
	_lock.lock()
	_stopping = true
	_lock.unlock()
	if _thread.is_started():
		_thread.wait_to_finish()
	_playback = null
	if _player != null:
		_player.stop()
		_player.stream = null
		remove_child(_player)
		_player.free()
		_player = null


func _setup_audio_bus_and_stream() -> void:
	var bus_name := "StarbreakerDSP"
	var bus_idx := AudioServer.get_bus_index(bus_name)
	if bus_idx == -1:
		bus_idx = AudioServer.bus_count
		AudioServer.add_bus(bus_idx)
		AudioServer.set_bus_name(bus_idx, bus_name)
		AudioServer.set_bus_send(bus_idx, "Master")

		_reverb = AudioEffectReverb.new()
		_reverb.room_size = 0.48
		_reverb.damping = 0.55
		_reverb.wet = 0.18
		_reverb.dry = 0.88
		AudioServer.add_bus_effect(bus_idx, _reverb)

		var comp := AudioEffectCompressor.new()
		comp.threshold = -6.0
		comp.ratio = 3.5
		AudioServer.add_bus_effect(bus_idx, comp)

	var gen := AudioStreamGenerator.new()
	gen.mix_rate = MIX_RATE
	gen.buffer_length = 0.06

	_player = AudioStreamPlayer.new()
	_player.stream = gen
	_player.bus = bus_name
	add_child(_player)
	_player.play()
	_playback = _player.get_stream_playback() as AudioStreamGeneratorPlayback


func set_sector(sec_idx: int) -> void:
	sector_index = posmod(sec_idx, GameData.SECTOR_COUNT)


func play_sfx(sfx_name: String, pitch: float = 1.0) -> void:
	if muted:
		return
	_lock.lock()
	# Only the last twelve events can occupy voices at the next mix block.
	_names[_write_slot] = sfx_name
	_pitches[_write_slot] = pitch
	_write_slot = (_write_slot + 1) % MAX_SFX_VOICES
	_queued = mini(MAX_SFX_VOICES, _queued + 1)
	_lock.unlock()


func _process(delta: float) -> void:
	var target := clampf(target_intensity + (0.28 if boss_mode else 0.0), 0.15, 1.25)
	combat_intensity = move_toward(combat_intensity, target, delta * 0.85)
	_lock.lock()
	_next_sector = sector_index
	_next_boss = boss_mode
	_next_muted = muted
	_next_volume = master_volume
	_next_intensity = combat_intensity
	var beat := _beat
	_beat = -1
	env_bass = _published_bass
	env_high = _published_high
	_lock.unlock()
	if beat >= 0:
		beat_hit.emit(beat)
	if not _thread.is_started() and _playback != null:
		_mix_available(_playback.get_frames_available())


func _stream_audio() -> void:
	# A single producer writes the playback ring. No scene or audio-bus
	# mutations here. The player stays alive until this thread has joined.
	while true:
		_lock.lock()
		var done := _stopping
		_lock.unlock()
		if done:
			return
		if _playback.get_frames_available() >= BLOCK:
			_mix_available(BLOCK)
		else:
			OS.delay_usec(2000)


func _mix_available(frames: int) -> void:
	if frames <= 0:
		return
	_lock.lock()
	var changed := _mix_sector != _next_sector
	_mix_sector = _next_sector
	_mix_boss = _next_boss
	_mix_muted = _next_muted
	_mix_volume = _next_volume
	_mix_intensity = _next_intensity
	while _queued > 0:
		var index := posmod(_write_slot - _queued, MAX_SFX_VOICES)
		_start_voice(_names[index], _pitches[index])
		_queued -= 1
	_lock.unlock()
	if changed:
		_update_chord_frequencies()
	_fill_audio_buffer(frames)
	_lock.lock()
	if not _pending_beats.is_empty():
		_beat = _pending_beats[-1]
		_pending_beats.clear()
	_published_bass = _mix_bass
	_published_high = _mix_high
	_lock.unlock()


static func _midi_to_hz(note: int) -> float:
	return 440.0 * pow(2.0, float(note - 69) / 12.0)


func _update_chord_frequencies() -> void:
	var prof: Dictionary = SECTOR_MUSIC[_mix_sector]
	var chords: Array = prof["chords"]
	var chord: Array = chords[_bar_index % chords.size()]
	_bass_freq = _midi_to_hz(int(chord[0]))
	_pad_freqs[0] = _midi_to_hz(int(chord[1]))
	_pad_freqs[1] = _midi_to_hz(int(chord[2]))
	_pad_freqs[2] = _midi_to_hz(int(chord[3]))


func _start_voice(sfx_name: String, pitch: float) -> void:
	if _mix_muted:
		return
	var idx := _sfx_cursor
	_sfx_cursor = (_sfx_cursor + 1) % MAX_SFX_VOICES

	_sfx_active[idx] = 1
	_sfx_phase[idx] = 0.0
	_sfx_age[idx] = 0.0
	_sfx_kind[idx] = 0

	match sfx_name:
		"vulcan":
			_sfx_freq[idx] = 920.0 * pitch
			_sfx_slide[idx] = -6800.0
			_sfx_dur[idx] = 0.065
			_sfx_amp[idx] = 0.16
			_sfx_noise[idx] = 0.12
		"laser":
			_sfx_kind[idx] = 1
			_sfx_freq[idx] = 520.0 * pitch
			_sfx_slide[idx] = 420.0
			_sfx_dur[idx] = 0.09
			_sfx_amp[idx] = 0.13
			_sfx_noise[idx] = 0.08
		"plasma":
			_sfx_freq[idx] = 440.0 * pitch
			_sfx_slide[idx] = -1800.0
			_sfx_dur[idx] = 0.12
			_sfx_amp[idx] = 0.22
			_sfx_noise[idx] = 0.18
		"railgun":
			_sfx_kind[idx] = 1
			_sfx_freq[idx] = 1480.0 * pitch
			_sfx_slide[idx] = -7200.0
			_sfx_dur[idx] = 0.16
			_sfx_amp[idx] = 0.26
			_sfx_noise[idx] = 0.42
		"missile":
			_sfx_freq[idx] = 360.0 * pitch
			_sfx_slide[idx] = 1100.0
			_sfx_dur[idx] = 0.14
			_sfx_amp[idx] = 0.16
			_sfx_noise[idx] = 0.55
		"dash":
			_sfx_freq[idx] = 310.0 * pitch
			_sfx_slide[idx] = 2400.0
			_sfx_dur[idx] = 0.15
			_sfx_amp[idx] = 0.22
			_sfx_noise[idx] = 0.35
		"overdrive":
			_sfx_kind[idx] = 2
			_sfx_freq[idx] = 220.0 * pitch
			_sfx_slide[idx] = 880.0
			_sfx_dur[idx] = 0.58
			_sfx_amp[idx] = 0.36
			_sfx_noise[idx] = 0.25
		"explosion":
			_sfx_freq[idx] = 145.0 * pitch
			_sfx_slide[idx] = -280.0
			_sfx_dur[idx] = 0.24
			_sfx_amp[idx] = 0.28
			_sfx_noise[idx] = 0.78
		"explosion_major":
			_sfx_freq[idx] = 98.0 * pitch
			_sfx_slide[idx] = -140.0
			_sfx_dur[idx] = 0.46
			_sfx_amp[idx] = 0.38
			_sfx_noise[idx] = 0.84
		"boss_defeat":
			_sfx_freq[idx] = 74.0 * pitch
			_sfx_slide[idx] = -65.0
			_sfx_dur[idx] = 0.88
			_sfx_amp[idx] = 0.45
			_sfx_noise[idx] = 0.88
		"powerup", "upgrade":
			_sfx_kind[idx] = 2
			_sfx_freq[idx] = 523.25 * pitch
			_sfx_slide[idx] = 1650.0
			_sfx_dur[idx] = 0.28
			_sfx_amp[idx] = 0.26
			_sfx_noise[idx] = 0.04
		"shard":
			_sfx_kind[idx] = 2
			_sfx_freq[idx] = 880.0 * pitch
			_sfx_slide[idx] = 1800.0
			_sfx_dur[idx] = 0.075
			_sfx_amp[idx] = 0.14
			_sfx_noise[idx] = 0.0
		"graze":
			_sfx_kind[idx] = 1
			_sfx_freq[idx] = 1750.0 * pitch
			_sfx_slide[idx] = 2200.0
			_sfx_dur[idx] = 0.045
			_sfx_amp[idx] = 0.12
			_sfx_noise[idx] = 0.25
		"shield_hit", "shield_reflect":
			_sfx_kind[idx] = 2
			_sfx_freq[idx] = 680.0 * pitch
			_sfx_slide[idx] = -900.0 if sfx_name == "shield_hit" else 1400.0
			_sfx_dur[idx] = 0.20
			_sfx_amp[idx] = 0.28
			_sfx_noise[idx] = 0.20
		"hull_hit":
			_sfx_freq[idx] = 130.0 * pitch
			_sfx_slide[idx] = -220.0
			_sfx_dur[idx] = 0.26
			_sfx_amp[idx] = 0.34
			_sfx_noise[idx] = 0.68
		"warning":
			_sfx_kind[idx] = 1
			_sfx_freq[idx] = 640.0 * pitch
			_sfx_slide[idx] = -380.0
			_sfx_dur[idx] = 0.36
			_sfx_amp[idx] = 0.28
			_sfx_noise[idx] = 0.10
		"weapon_switch", "ui_confirm":
			_sfx_kind[idx] = 2
			_sfx_freq[idx] = 660.0 * pitch
			_sfx_slide[idx] = 1200.0
			_sfx_dur[idx] = 0.12
			_sfx_amp[idx] = 0.20
			_sfx_noise[idx] = 0.02
		_: # ui_move
			_sfx_freq[idx] = 740.0 * pitch
			_sfx_slide[idx] = 400.0
			_sfx_dur[idx] = 0.045
			_sfx_amp[idx] = 0.12
			_sfx_noise[idx] = 0.0


func _trigger_sequencer_step() -> void:
	var prof: Dictionary = SECTOR_MUSIC[_mix_sector]
	var bit := 1 << _step_index
	var chords: Array = prof["chords"]
	var chord: Array = chords[_bar_index % chords.size()]

	if (_step_index & 3) == 0:
		_pending_beats.append(_step_index >> 2)

	if _mix_intensity > 0.38 and (int(prof["kick"]) & bit) != 0:
		_kick_env = 1.0
		_kick_phase = 0.0

	if _mix_intensity > 0.45 and (int(prof["snare"]) & bit) != 0:
		_snare_env = 1.0

	if _mix_intensity > 0.34 and (int(prof["hat"]) & bit) != 0:
		_hat_env = 0.85 if (_step_index & 1) == 0 else 0.55

	if _mix_intensity > 0.32 and (int(prof["bass_mask"]) & bit) != 0:
		_bass_env = 1.0
		var octave_jump := 12 if ((_step_index & 3) == 2 and float(prof["acid"]) > 0.5) else 0
		_bass_freq = _midi_to_hz(int(chord[0]) + octave_jump)

	var arp_pat: Array = prof["arp"]
	var arp_deg := int(arp_pat[_step_index])
	if arp_deg >= 0:
		_arp_env = 1.0
		_arp_freq = _midi_to_hz(int(chord[clampi(3 + arp_deg, 1, chord.size() - 1)]))

	if _mix_intensity > 0.55:
		var lead_pat: Array = prof["lead"]
		var lead_deg := int(lead_pat[_step_index])
		if lead_deg >= 0:
			_lead_env = 1.0
			_lead_freq = _midi_to_hz(int(chord[clampi(3 + lead_deg, 1, chord.size() - 1)]) + 12)


func _fill_audio_buffer(frames: int) -> void:
	var prof: Dictionary = SECTOR_MUSIC[_mix_sector]
	var bpm := float(prof["bpm"]) * (1.05 if _mix_boss else 1.0)
	var step_hz := (bpm / 60.0) * 4.0
	var dt := 1.0 / MIX_RATE
	var acid := float(prof["acid"])

	var bass_peak := 0.0
	var high_peak := 0.0

	_samples.resize(frames)
	for _f in range(frames):
		_step_phase += step_hz * dt
		if _step_phase >= 1.0:
			_step_phase -= 1.0
			_trigger_sequencer_step()
			_step_index = (_step_index + 1) & 15
			if _step_index == 0:
				_bar_index += 1
				_update_chord_frequencies()

		if _mix_muted:
			_samples[_f] = Vector2.ZERO
			continue

		# White noise PRNG
		_noise_seed = (_noise_seed * 1664525 + 1013904223) & 0x7FFFFFFF
		var white := (float(_noise_seed) / float(0x3FFFFFFF)) - 1.0

		# 1. Warm Stereo Pad
		var pad_l := 0.0
		var pad_r := 0.0
		for p_i in range(3):
			_pad_phases[p_i] = fmod(_pad_phases[p_i] + _pad_freqs[p_i] * dt, 1.0)
			var tri := absf(float(_pad_phases[p_i]) * 4.0 - 2.0) - 1.0
			if p_i == 0:
				pad_l += tri * 0.55
				pad_r += tri * 0.45
			elif p_i == 1:
				pad_l += tri * 0.38
				pad_r += tri * 0.62
			else:
				pad_l += tri * 0.62
				pad_r += tri * 0.38
		pad_l *= 0.075
		pad_r *= 0.075

		# 2. Driving Analog / Acid Bass
		var bass_sig := 0.0
		if _bass_env > 0.001:
			_bass_phase = fmod(_bass_phase + _bass_freq * dt, 1.0)
			var saw := _bass_phase * 2.0 - 1.0
			var sq := 1.0 if _bass_phase < 0.5 else -1.0
			bass_sig = lerpf(saw, sq * 0.85, acid * _bass_env) * _bass_env * 0.20 * clampf(_mix_intensity, 0.25, 1.0)
			_bass_env *= 0.9986

		# 3. Crystalline Arpeggiator (feeds stereo ping-pong delay)
		var arp_sig := 0.0
		if _arp_env > 0.001:
			_arp_phase = fmod(_arp_phase + _arp_freq * dt, 1.0)
			var pulse := (1.0 if _arp_phase < 0.35 else -0.6) + sin(_arp_phase * TAU) * 0.4
			arp_sig = pulse * _arp_env * 0.085
			_arp_env *= 0.9981

		# 4. 3-Voice Unison Supersaw Lead (emerges in intense combat & boss battles!)
		var lead_l := 0.0
		var lead_r := 0.0
		if _lead_env > 0.001 and _mix_intensity > 0.52:
			var lead_gain := clampf((_mix_intensity - 0.52) * 1.6, 0.0, 1.0) * 0.085 * _lead_env
			_lead_phases[0] = fmod(_lead_phases[0] + _lead_freq * 0.993 * dt, 1.0)
			_lead_phases[1] = fmod(_lead_phases[1] + _lead_freq * dt, 1.0)
			_lead_phases[2] = fmod(_lead_phases[2] + _lead_freq * 1.007 * dt, 1.0)
			var s0 := float(_lead_phases[0]) * 2.0 - 1.0
			var s1 := float(_lead_phases[1]) * 2.0 - 1.0
			var s2 := float(_lead_phases[2]) * 2.0 - 1.0
			lead_l = (s0 * 0.85 + s1 * 0.6 + s2 * 0.25) * lead_gain
			lead_r = (s2 * 0.85 + s1 * 0.6 + s0 * 0.25) * lead_gain
			_lead_env *= 0.9989

		# 5. Punchy Electronic Drums (Kick, Snare, Hi-Hat)
		var kick_sig := 0.0
		if _kick_env > 0.001:
			var k_freq := 50.0 + 135.0 * (_kick_env * _kick_env * _kick_env)
			_kick_phase = fmod(_kick_phase + k_freq * dt, 1.0)
			kick_sig = sin(_kick_phase * TAU) * _kick_env * 0.34
			_kick_env *= 0.9974

		var snare_sig := 0.0
		if _snare_env > 0.001:
			snare_sig = (white * 0.78 + sin(_snare_env * 42.0) * 0.25) * _snare_env * 0.19
			_snare_env *= 0.9972

		var hat_sig := 0.0
		if _hat_env > 0.001:
			hat_sig = white * _hat_env * 0.075
			_hat_env *= 0.9945

		bass_peak = maxf(bass_peak, absf(kick_sig + bass_sig))
		high_peak = maxf(high_peak, absf(hat_sig + arp_sig))

		# Stereo Ping-Pong Delay for Arp & Lead
		var del_l := _delay_l[_delay_ptr]
		var del_r := _delay_r[_delay_ptr]
		_delay_l[_delay_ptr] = (arp_sig + lead_l) * 0.45 + del_r * 0.36
		_delay_r[_delay_ptr] = (arp_sig * 0.6 + lead_r) * 0.45 + del_l * 0.36
		_delay_ptr = (_delay_ptr + 1) % DELAY_BUF_LEN

		var mix_l := pad_l + bass_sig + kick_sig + snare_sig + hat_sig * 0.85 + arp_sig * 0.9 + lead_l + del_l * 0.52
		var mix_r := pad_r + bass_sig + kick_sig + snare_sig + hat_sig * 1.15 + arp_sig * 0.7 + lead_r + del_r * 0.52

		# 6. Mix Polyphonic Arcade SFX Voices
		for v in range(MAX_SFX_VOICES):
			if _sfx_active[v] == 0:
				continue
			var age := _sfx_age[v] + dt
			var dur := _sfx_dur[v]
			if age >= dur:
				_sfx_active[v] = 0
				continue
			_sfx_age[v] = age
			var env := 1.0 - (age / dur)
			env *= env
			var freq := maxf(28.0, _sfx_freq[v] + _sfx_slide[v] * age)
			var ph := fmod(_sfx_phase[v] + freq * dt, 1.0)
			_sfx_phase[v] = ph

			var kind := _sfx_kind[v]
			var tone := 0.0
			if kind == 1:
				tone = 1.0 if ph < 0.42 else -1.0
			elif kind == 2:
				tone = sin(ph * TAU) * 0.72 + sin(ph * TAU * 2.0) * 0.28
			else:
				tone = (ph * 2.0 - 1.0) * 0.65 + sin(ph * TAU) * 0.35

			var sig := lerpf(tone, white, _sfx_noise[v]) * env * _sfx_amp[v]
			mix_l += sig
			mix_r += sig

		mix_l = tanh(mix_l * _mix_volume)
		mix_r = tanh(mix_r * _mix_volume)
		_samples[_f] = Vector2(mix_l, mix_r)

	_playback.push_buffer(_samples)

	_mix_bass = lerpf(_mix_bass, clampf(bass_peak * 2.4, 0.0, 1.4), 0.35)
	_mix_high = lerpf(_mix_high, clampf(high_peak * 3.2, 0.0, 1.4), 0.35)
