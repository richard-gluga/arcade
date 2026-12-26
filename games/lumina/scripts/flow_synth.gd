extends RefCounted

## Real-time 10-Genre Procedural Synthesizer & Synesthetic SFX Engine (44.1 kHz Stereo).
## Every one of the 10 Levels / Trance Worlds has its own distinct musical genre:
##   0: Abyssal Drift         — Ambient Aquatic Deep Trance (D Dorian, 110..122 BPM)
##   1: Sakura Zen            — Lo-Fi Japanese Koto Chillstep (E Hirajoshi/Minor, 94..106 BPM)
##   2: Lotus Hypnosis        — Rolling Psy-Mandala Trance (F Lydian, 122..134 BPM)
##   3: Emerald Canopy        — Organic Kalimba Rainforest Breakbeat (G Mixolydian, 116..128 BPM)
##   4: Synthwave Astral      — 80s Outrun Analog Synthwave (A Minor, 114..126 BPM)
##   5: Arctic Aurora         — Crystalline Borealis 2-Step Garage (C Dorian/Eb Maj, 104..116 BPM)
##   6: Cybernetic Matrix     — Acid 303 Cyber-Techno (F# Phrygian, 128..140 BPM)
##   7: Volcanic Obsidian     — Tribal Taiko & Molten Industrial (D Phrygian Dom, 120..132 BPM)
##   8: Astral Singularity    — Cosmic Berlin-School Space Sequencer (C# Aeolian, 112..124 BPM)
##   9: Solaris Transcendence — Uplifting Euphoric Supersaw Trance (A Major/F#m, 130..142 BPM)
##
## Within EVERY genre, 5 adaptive stems crossfade smoothly with `flow_level` (0.0 -> 1.0)
## to keep the player locked in psychological flow.

const MIX_RATE: float = 44100.0
const DELAY_MAX_SAMPLES: int = 44100

# 16-step bitmask helper constants (bit 0 = step 0, bit 15 = step 15)
# 4-on-the-floor: steps 0, 4, 8, 12 -> 0x1111
const WORLD_PROFILES: Array[Dictionary] = [
	# 0: I • Abyssal Drift — Ambient Aquatic Deep Trance (D Dorian)
	{
		"bpm_min": 110.0, "bpm_max": 122.0,
		"pad_style": 0, "bass_style": 0, "arp_style": 0, "perc_style": 0, "delay_steps": 3,
		"kick_mask": 0x1111, "snare_mask": 0x1010, "bass_mask": 0xEEEE, "hat_mask": 0x4444,
		"arp_pat": [0, 1, 2, 3, 2, 1, 3, 2, 0, 2, 1, 3, 2, 3, 1, 2],
		"lead_pat": [3, -1, 2, -1, -1, 1, 2, -1, 3, -1, -1, 2, 1, -1, 0, -1],
		"chords": [
			[38, 50, 53, 57, 60, 64, 69, 72], # Dm9
			[36, 48, 52, 55, 59, 64, 67, 71], # Cmaj7
			[31, 47, 50, 55, 59, 62, 67, 71], # G6
			[33, 48, 52, 55, 57, 60, 64, 69], # Am7
		],
	},
	# 1: II • Sakura Zen — Lo-Fi Japanese Koto Chillstep (E Minor / Hirajoshi pentatonic colors)
	{
		"bpm_min": 94.0, "bpm_max": 106.0,
		"pad_style": 1, "bass_style": 1, "arp_style": 1, "perc_style": 1, "delay_steps": 4,
		"kick_mask": 0x0441, "snare_mask": 0x1010, "bass_mask": 0x0C43, "hat_mask": 0x5555,
		"arp_pat": [0, -1, 2, 3, -1, 2, 1, -1, 0, 2, -1, 3, 2, -1, 1, 0],
		"lead_pat": [2, -1, -1, 3, 2, -1, 0, -1, -1, 1, 2, -1, 3, -1, -1, -1],
		"chords": [
			[40, 52, 55, 59, 64, 66, 71, 74], # Em9
			[36, 48, 52, 55, 59, 64, 66, 71], # Cmaj7#11
			[33, 45, 52, 55, 59, 64, 67, 71], # Am9
			[35, 47, 52, 54, 59, 64, 66, 71], # B7sus4
		],
	},
	# 2: III • Lotus Hypnosis — Rolling Psy-Mandala Trance (F Lydian)
	{
		"bpm_min": 122.0, "bpm_max": 134.0,
		"pad_style": 2, "bass_style": 0, "arp_style": 0, "perc_style": 0, "delay_steps": 3,
		"kick_mask": 0x5111, "snare_mask": 0x1010, "bass_mask": 0xEEEE, "hat_mask": 0xEEEE,
		"arp_pat": [0, 2, 1, 3, 0, 3, 2, 1, 0, 2, 3, 1, 2, 3, 1, 0],
		"lead_pat": [3, 2, -1, 1, 2, -1, 3, -1, 2, 1, -1, 0, 1, 2, -1, -1],
		"chords": [
			[41, 53, 57, 60, 64, 67, 71, 76], # Fmaj9(#11)
			[43, 55, 59, 62, 64, 67, 71, 74], # G6
			[40, 52, 55, 59, 62, 67, 71, 74], # Em7
			[33, 52, 57, 60, 64, 67, 71, 76], # Am9
		],
	},
	# 3: IV • Emerald Canopy — Organic Kalimba Rainforest Breakbeat (G Mixolydian)
	{
		"bpm_min": 116.0, "bpm_max": 128.0,
		"pad_style": 1, "bass_style": 1, "arp_style": 2, "perc_style": 1, "delay_steps": 3,
		"kick_mask": 0x0241, "snare_mask": 0x9010, "bass_mask": 0x2641, "hat_mask": 0xAAAA,
		"arp_pat": [0, 2, -1, 1, 3, -1, 2, 0, 1, 3, -1, 2, 0, -1, 3, 1],
		"lead_pat": [1, -1, 2, 3, -1, -1, 2, 1, 0, -1, 1, 2, -1, -1, -1, -1],
		"chords": [
			[31, 50, 55, 59, 62, 67, 69, 74], # Gadd9
			[40, 52, 55, 59, 62, 67, 71, 74], # Em7
			[36, 48, 52, 55, 60, 62, 67, 69], # C6/9
			[38, 50, 54, 57, 60, 62, 69, 74], # D7sus/9
		],
	},
	# 4: V • Synthwave Astral — 80s Outrun Analog Synthwave (A Natural Minor)
	{
		"bpm_min": 114.0, "bpm_max": 126.0,
		"pad_style": 2, "bass_style": 2, "arp_style": 4, "perc_style": 2, "delay_steps": 4,
		"kick_mask": 0x0101, "snare_mask": 0x1010, "bass_mask": 0x5555, "hat_mask": 0x5555,
		"arp_pat": [0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 3, 2, 1, 0],
		"lead_pat": [3, -1, -1, 2, -1, -1, 1, -1, 2, -1, 3, -1, 1, -1, 0, -1],
		"chords": [
			[33, 45, 52, 57, 60, 64, 69, 72], # Am9
			[29, 48, 53, 57, 60, 64, 69, 72], # Fmaj7
			[36, 48, 52, 55, 60, 64, 67, 72], # Cmaj7
			[31, 50, 55, 59, 62, 67, 71, 74], # G6
		],
	},
	# 5: VI • Arctic Aurora — Crystalline Borealis 2-Step Future Garage (C Minor / Eb Lydian)
	{
		"bpm_min": 104.0, "bpm_max": 116.0,
		"pad_style": 1, "bass_style": 1, "arp_style": 3, "perc_style": 1, "delay_steps": 3,
		"kick_mask": 0x0409, "snare_mask": 0x1010, "bass_mask": 0x0C09, "hat_mask": 0x6A6A,
		"arp_pat": [3, -1, 2, 1, -1, 0, 2, -1, 3, 1, -1, 2, 0, -1, 1, -1],
		"lead_pat": [3, -1, -1, -1, 2, -1, 1, -1, -1, -1, 3, -1, 2, -1, -1, -1],
		"chords": [
			[36, 48, 51, 55, 58, 62, 67, 70], # Cm9
			[32, 48, 51, 55, 60, 63, 67, 70], # Abmaj9
			[39, 51, 55, 58, 62, 65, 67, 70], # Ebmaj9
			[34, 50, 53, 58, 62, 65, 69, 72], # Bb6/9
		],
	},
	# 6: VII • Cybernetic Matrix — Acid 303 Cyber-Techno (F# Phrygian)
	{
		"bpm_min": 128.0, "bpm_max": 140.0,
		"pad_style": 3, "bass_style": 3, "arp_style": 4, "perc_style": 2, "delay_steps": 3,
		"kick_mask": 0x9111, "snare_mask": 0x1010, "bass_mask": 0xFFFF, "hat_mask": 0x4444,
		"arp_pat": [0, 3, 0, 2, 1, 3, 0, 3, 0, 2, 1, 3, 2, 3, 1, 3],
		"lead_pat": [0, -1, 3, -1, 0, 2, -1, 1, 0, -1, 3, -1, 2, 1, 0, -1],
		"chords": [
			[30, 42, 49, 54, 57, 61, 64, 69], # F#m7
			[31, 43, 50, 54, 59, 62, 66, 71], # Gmaj7 (Phrygian bII)
			[28, 40, 47, 52, 55, 59, 64, 67], # Em7
			[37, 49, 52, 56, 61, 64, 68, 73], # C#m7
		],
	},
	# 7: VIII • Volcanic Obsidian — Tribal Taiko & Molten Industrial (D Phrygian Dominant)
	{
		"bpm_min": 120.0, "bpm_max": 132.0,
		"pad_style": 3, "bass_style": 3, "arp_style": 4, "perc_style": 3, "delay_steps": 2,
		"kick_mask": 0x4949, "snare_mask": 0x1010, "bass_mask": 0xDB6D, "hat_mask": 0xAAAA,
		"arp_pat": [0, 1, 0, 2, 3, 2, 1, 0, 0, 1, 3, 2, 1, 2, 0, 1],
		"lead_pat": [0, 1, -1, 2, 3, -1, 2, 1, 0, -1, 2, 1, -1, 0, -1, -1],
		"chords": [
			[38, 50, 54, 57, 60, 62, 66, 69], # D7(b9 color)
			[39, 51, 55, 58, 62, 67, 70, 74], # Ebmaj7
			[36, 48, 51, 55, 60, 63, 67, 70], # Cm7
			[33, 45, 52, 57, 61, 64, 67, 69], # A7
		],
	},
	# 8: IX • Astral Singularity — Cosmic Berlin-School Space Sequencer (C# Aeolian)
	{
		"bpm_min": 112.0, "bpm_max": 124.0,
		"pad_style": 0, "bass_style": 1, "arp_style": 0, "perc_style": 0, "delay_steps": 3,
		"kick_mask": 0x0101, "snare_mask": 0x1000, "bass_mask": 0x5555, "hat_mask": 0x4444,
		"arp_pat": [0, 1, 2, 3, 3, 2, 1, 0, 0, 1, 2, 3, 3, 2, 1, 0],
		"lead_pat": [3, -1, -1, -1, 2, -1, -1, -1, 1, -1, -1, -1, 2, -1, -1, -1],
		"chords": [
			[37, 49, 56, 59, 63, 64, 68, 71], # C#m9
			[33, 49, 52, 56, 61, 64, 68, 73], # Amaj7
			[35, 51, 54, 59, 63, 66, 71, 75], # B6
			[32, 51, 56, 59, 63, 66, 68, 71], # G#m7
		],
	},
	# 9: X • Solaris Transcendence — Uplifting Euphoric Supersaw Trance (F#m / A Major)
	{
		"bpm_min": 130.0, "bpm_max": 142.0,
		"pad_style": 2, "bass_style": 0, "arp_style": 4, "perc_style": 2, "delay_steps": 3,
		"kick_mask": 0x1111, "snare_mask": 0x1010, "bass_mask": 0xEEEE, "hat_mask": 0xEEEE,
		"arp_pat": [0, 1, 2, 3, 1, 2, 3, 2, 0, 2, 1, 3, 1, 3, 2, 3],
		"lead_pat": [3, -1, 2, 3, -1, 1, 2, -1, 3, -1, 2, 1, 2, -1, 0, -1],
		"chords": [
			[30, 54, 57, 61, 64, 68, 73, 76], # F#m9
			[38, 50, 54, 57, 61, 66, 69, 73], # Dmaj9
			[33, 49, 52, 57, 61, 64, 69, 73], # Amaj9
			[40, 52, 56, 59, 61, 64, 68, 73], # E6
		],
	},
]

var flow_level: float = 0.15
var target_flow: float = 0.15
var rush := 0.
var overdrive_active: bool = false
var muted: bool = false
var master_volume: float = 0.78
var world_index: int = 0

var bpm: float = 114.0

# Real-time visual synesthesia telemetry (0.0 .. 1.5)
var env_bass: float = 0.0
var env_mid: float = 0.0
var env_high: float = 0.0
var spectrum_bins: PackedFloat32Array = PackedFloat32Array()
var _sfx_energy_accum: float = 0.0


# Musical transport state
var _step_phase: float = 0.0
var _step_index: int = 0
var _bar_index: int = 0


# Oscillator phases & envelopes
var _pad_phases: PackedFloat64Array = PackedFloat64Array([0.0, 0.0, 0.0, 0.0])
var _pad_freqs: PackedFloat64Array = PackedFloat64Array([110.0, 164.8, 220.0, 261.6])
var _pad_target_freqs: PackedFloat64Array = PackedFloat64Array([110.0, 164.8, 220.0, 261.6])
var _lfo_phase: float = 0.0

var _kick_phase: float = 0.0
var _kick_env: float = 0.0
var _kick_pitch_env: float = 0.0

var _snare_env: float = 0.0
var _snare_body_phase: float = 0.0

var _bass_phase: float = 0.0
var _bass_freq: float = 55.0
var _bass_env: float = 0.0
var _bass_lp: float = 0.0
var _bass_bp: float = 0.0

var _arp_phase: float = 0.0
var _arp_freq: float = 440.0
var _arp_env: float = 0.0
var _arp_lp1: float = 0.0
var _arp_lp2: float = 0.0

var _lead_phases: PackedFloat64Array = PackedFloat64Array([0.0, 0.0, 0.0, 0.0, 0.0])
var _lead_freq: float = 440.0
var _lead_env: float = 0.0

var _hat_env: float = 0.0
var _noise_seed: int = 0x13579BDF

var _delay_buf: PackedVector2Array = PackedVector2Array()
var _delay_write_idx: int = 0

# Typed voices avoid per-sample dictionary lookups. Equal-power pan is
# constant for the lifetime of each voice.
class Voice:
	var freq: float
	var phase := 0.0
	var age: float
	var dur: float
	var wave: int
	var gain: Vector4 # Left, right, left delay send, right delay send

var _voices: Array[Voice] = []
const BLOCK := 512
var output := PackedVector2Array()
var _sfx := PackedVector4Array()


func _init() -> void:
	output.resize(BLOCK)
	_sfx.resize(BLOCK)
	spectrum_bins.resize(16)
	_delay_buf.resize(DELAY_MAX_SAMPLES)

	_update_chord_targets()
	for i in range(4):
		_pad_freqs[i] = _pad_target_freqs[i]


func set_world(idx: int) -> void:
	world_index = posmod(idx, WORLD_PROFILES.size())
	_update_chord_targets()


func _current_profile() -> Dictionary:
	return WORLD_PROFILES[posmod(world_index, WORLD_PROFILES.size())]


# _step_index is the next sixteenth, not the last note played.
func beat_position() -> float:
	return (_bar_index * 16 + _step_index - 1 + _step_phase) * .25


func mix_block() -> void:
	const delta := BLOCK / MIX_RATE
	flow_level = lerpf(flow_level, target_flow, clampf(delta * 1.8, 0.0, 1.0))
	var prof := _current_profile()
	var b_min := float(prof["bpm_min"])
	var b_max := float(prof["bpm_max"])
	var desired_bpm := lerpf(b_min, b_max, clampf(flow_level, 0.0, 1.0)) + (6.0 if overdrive_active else 0.0)
	desired_bpm += 16. * rush
	bpm = lerpf(bpm, desired_bpm, clampf(delta * 1.8, 0.0, 1.0))

	if muted:
		output.fill(Vector2.ZERO)
		_voices.clear()
		# Keep the light choreography in phase through mute and unmute.
		_step_phase += delta * bpm / 15.0
		while _step_phase >= 1.0:
			_step_phase -= 1.0
			_step_index += 1
			if _step_index == 16:
				_step_index = 0
				_bar_index += 1
				_update_chord_targets()
	else:
		_fill_audio_buffer()
	_update_visual_telemetry(delta)


func _stem_level() -> float:
	return clampf(flow_level + .28 * rush + (.25 if overdrive_active else 0.), 0., 1.25)


func _update_visual_telemetry(delta: float) -> void:
	var f := _stem_level()
	var stem_pulse := .32 + .68 * smoothstep(.14, .38, f)
	var stem_arp := .12 + .88 * smoothstep(.20, .56, f)
	var stem_hats := maxf(rush, smoothstep(0.56, 0.78, f))
	var stem_lead := smoothstep(0.76, 0.98, f)

	var raw_bass := clampf((_kick_env * 0.95 + _bass_env * 0.55) * maxf(stem_pulse, 0.22), 0.0, 1.4)
	var raw_mid := clampf(0.22 + _arp_env * 0.75 * stem_arp + _snare_env * 0.35 + _lead_env * 0.45 * stem_lead, 0.0, 1.4)
	var raw_high := clampf(_hat_env * 0.75 * stem_hats + _lead_env * 0.55 * stem_lead + _sfx_energy_accum, 0.0, 1.5)

	var smooth_k := clampf(delta * 18.0, 0.0, 1.0)
	env_bass = lerpf(env_bass, raw_bass, smooth_k)
	env_mid = lerpf(env_mid, raw_mid, smooth_k)
	env_high = lerpf(env_high, raw_high, smooth_k)
	_sfx_energy_accum = move_toward(_sfx_energy_accum, 0.0, delta * 3.8)

	var arp_pat: Array = _current_profile()["arp_pat"]
	var arp_val := maxi(0, int(arp_pat[_step_index % 16]))
	var active_arp_bin := 4 + arp_val * 2
	for i in range(16):
		var target_b := 0.08
		if i < 4:
			target_b = env_bass * (1.0 - float(i) * 0.14)
		elif i < 11:
			var dist := absf(float(i - active_arp_bin))
			target_b = env_mid * (0.45 + 0.55 * exp(-dist * 0.75))
		else:
			target_b = env_high * (0.55 + 0.45 * sin(float(i * 3 + _step_index) * 0.9))
		spectrum_bins[i] = lerpf(spectrum_bins[i], clampf(target_b, 0.04, 1.35), clampf(delta * 16.0, 0.0, 1.0))


# --- Synesthetic Gameplay Triggers (Quantized to Active World Chord & Timbre) ---

func play_move(dir: int) -> void:
	var chord: Array = _current_chord()
	var midi: int = int(chord[5 if dir > 0 else 4]) + 12
	var wtype := 1 if (world_index == 1 or world_index == 5) else 0
	_spawn_voice(midi_to_hz(midi), 0.11, 0.09, wtype, dir * 0.25, 0.35)


func play_rotate(clockwise: bool) -> void:
	var chord: Array = _current_chord()
	var m1: int = int(chord[5]) + 12
	var m2: int = int(chord[6]) + 12
	if not clockwise:
		var tmp := m1
		m1 = m2
		m2 = tmp
	_spawn_voice(midi_to_hz(m1), 0.12, 0.10, 1, -0.2, 0.45)
	_spawn_voice(midi_to_hz(m2), 0.16, 0.11, 1, 0.2, 0.55)


func play_soft_drop() -> void:
	var chord: Array = _current_chord()
	_spawn_voice(midi_to_hz(int(chord[3]) + 12), 0.06, 0.055, 0, 0.0, 0.15)


func play_hard_drop() -> void:
	var chord: Array = _current_chord()
	var root_hz := midi_to_hz(int(chord[0]) + 12)
	_spawn_voice(root_hz, 0.22, 0.24, 2, 0.0, 0.20)
	_spawn_voice(midi_to_hz(int(chord[6]) + 12), 0.20, 0.13, 1, 0.0, 0.55)


func play_hold() -> void:
	var chord: Array = _current_chord()
	_spawn_voice(midi_to_hz(int(chord[4]) + 12), 0.18, 0.11, 1, -0.3, 0.5)
	_spawn_voice(midi_to_hz(int(chord[7]) + 12), 0.24, 0.11, 1, 0.3, 0.6)


func play_lock() -> void:
	var chord: Array = _current_chord()
	_spawn_voice(midi_to_hz(int(chord[1])), 0.11, 0.11, 0, 0.0, 0.2)


func play_line_clear(lines: int, combo: int, is_tspin: bool, flourish := false) -> void:
	var chord: Array = _current_chord()
	# Climb through the realm's voicing so consecutive clears stay in key.
	var lift := clampi(combo, 0, 4)
	var count := clampi(lines + (2 if is_tspin else 1), 2, 6)
	var spacing := 7.5 / bpm if lines >= 4 else .038
	for i in range(count):
		var note_idx := mini(2 + lift, 8 - count) + i
		var midi := int(chord[note_idx]) + 12
		if i == count - 1 and lines >= 4:
			midi = int(chord[1]) + 36
		var pan := lerpf(-0.45, 0.45, float(i) / maxf(float(count - 1), 1.0))
		_spawn_voice(midi_to_hz(midi), 0.34 + float(i) * 0.07, 0.16, 1, pan, 0.72, i * spacing)

	if lines >= 4 or is_tspin:
		_spawn_voice(midi_to_hz(int(chord[0])), 0.55, 0.30, 2, 0.0, 0.25)
	if flourish:
		# Resolve the same arpeggio once, even on a perfect stage-ending quad.
		_spawn_voice(midi_to_hz(int(chord[2]) + 24), .48, .15, 1, -.28, .78, 45. / bpm)
		_spawn_voice(midi_to_hz(int(chord[0]) + 36), .66, .17, 1, .28, .82, 60. / bpm)


func play_flow_burst() -> void:
	var chord: Array = _current_chord()
	for i in range(5):
		var midi := int(chord[3 + (i % 5)]) + 12 + (12 if i >= 3 else 0)
		_spawn_voice(midi_to_hz(midi), 0.55, 0.17, 1, sin(float(i) * 1.3) * 0.5, 0.85, float(i) * 0.045)


func play_stage_unlock() -> void:
	var chord: Array = _current_chord()
	for i in range(7):
		var midi := int(chord[1 + (i % 7)]) + 12 + (12 if i >= 4 else 0)
		var pan := lerpf(-0.55, 0.55, float(i) / 6.0)
		_spawn_voice(midi_to_hz(midi), 0.62, 0.18, 1, pan, 0.88, float(i) * 0.055)
	_spawn_voice(midi_to_hz(int(chord[0])), 0.70, 0.28, 2, 0.0, 0.30)


func play_locked_buzz() -> void:
	var chord: Array = _current_chord()
	_spawn_voice(midi_to_hz(int(chord[1])), 0.12, 0.10, 0, -0.15, 0.15, 0.0)
	_spawn_voice(midi_to_hz(int(chord[1]) - 2), 0.16, 0.10, 0, 0.15, 0.20, 0.065)


func play_game_over() -> void:
	var chord: Array = _current_chord()
	for i in range(4):
		var midi := int(chord[6 - i])
		_spawn_voice(midi_to_hz(midi), 0.48, 0.15, 0, 0.0, 0.65, float(i) * 0.09)


func _spawn_voice(freq: float, duration: float, amp: float, wave_type: int, pan: float, delay_send: float, pre_delay: float = 0.0) -> void:
	_sfx_energy_accum = clampf(_sfx_energy_accum + amp * 2.2, 0.0, 1.1)
	if _voices.size() >= 18:
		_voices.pop_front()
	var v := Voice.new()
	v.freq = freq
	v.age = -pre_delay
	v.dur = maxf(duration, 0.03)
	v.wave = wave_type
	pan = clampf(pan, -.85, .85)
	var left := amp * sqrt(.5 * (1 - pan))
	var right := amp * sqrt(.5 * (1 + pan))
	v.gain = Vector4(left, right, left * delay_send, right * delay_send)
	_voices.append(v)


# Render one voice at a time into a reusable block. Keep the oscillator
# state local and maintain sample accuracy through delayed notes.
func _mix_voices() -> void:
	const DT := 1.0 / MIX_RATE
	_sfx.fill(Vector4.ZERO)
	for i in range(_voices.size() - 1, -1, -1):
		var v := _voices[i]
		var age := v.age
		var dur := v.dur
		var phase := v.phase
		var step := v.freq * TAU * DT
		var wave := v.wave
		var gain := v.gain
		for s in BLOCK:
			age += DT
			if age < 0.:
				continue
			if age >= dur:
				_voices.remove_at(i)
				break
			var left := 1. - age / dur
			var env := minf(age / .004, 1.) * pow(left, 2.1)
			phase += step * (1. + 1.4 * left * left * left) if wave == 2 else step
			if phase >= TAU:
				phase -= TAU
			var sig: float
			if wave == 1:
				sig = sin(phase + sin(phase * 2.) * .65 * left)
			elif wave == 2:
				sig = tanh(sin(phase) * 1.5)
			else:
				sig = sin(phase) * .78 + sin(phase * 3.) * .22 * left
			_sfx[s] += gain * (sig * env)
		v.age = age
		v.phase = phase


func _fill_audio_buffer() -> void:
	_mix_voices()
	var prof := _current_profile()
	var pad_style := int(prof["pad_style"])
	var bass_style := int(prof["bass_style"])
	var arp_style := int(prof["arp_style"])
	var perc_style := int(prof["perc_style"])
	var delay_steps := float(prof["delay_steps"])

	var inv_rate := 1.0 / MIX_RATE
	var steps_per_sec := (bpm / 60.0) * 4.0
	var step_inc := steps_per_sec * inv_rate

	var f := _stem_level()
	var stem_pulse := .32 + .68 * smoothstep(.14, .38, f)
	var stem_arp := .12 + .88 * smoothstep(.20, .56, f)
	var stem_hats := maxf(rush, smoothstep(0.56, 0.78, f))
	var stem_lead := smoothstep(0.76, 0.98, f)

	var delay_samples := clampi(int((delay_steps / maxf(steps_per_sec, 1.0)) * MIX_RATE), 2000, DELAY_MAX_SAMPLES - 2)
	var arp_cutoff := clampf(0.05 + 0.26 * f + .12 * rush, 0.04, 0.48)

	for s in BLOCK:
		_step_phase += step_inc
		if _step_phase >= 1.0:
			_step_phase -= 1.0
			_on_sequencer_step()

		for p_idx in range(4):
			_pad_freqs[p_idx] += (_pad_target_freqs[p_idx] - _pad_freqs[p_idx]) * 0.0015

		_lfo_phase = fposmod(_lfo_phase + 0.24 * TAU * inv_rate, TAU)
		var breathe := 0.82 + 0.18 * sin(_lfo_phase)
		var sidechain := 1.0 - clampf(_kick_env * 0.50 * stem_pulse, 0.0, 0.56)

		# 1. Multi-Timbre Stereo Ambient Pad
		var pad_l := 0.0
		var pad_r := 0.0
		for p_idx in range(4):
			var detune := 1.0 + (float(p_idx) - 1.5) * 0.0026
			var ph := _pad_phases[p_idx] + _pad_freqs[p_idx] * detune * TAU * inv_rate
			if ph >= TAU:
				ph -= TAU
			_pad_phases[p_idx] = ph

			var sig := 0.0
			if pad_style == 1: # Airy Glass FM Choir (Sakura, Canopy, Aurora)
				sig = sin(ph + sin(ph * 2.0) * 0.34) * 0.72 + sin(ph * 3.0) * 0.14
			elif pad_style == 2: # Lush Analog String Pad (Lotus, Synthwave, Solaris)
				var nph := ph / TAU
				var tri_p := 1.0 - 4.0 * absf(nph - 0.5)
				sig = sin(ph) * 0.55 + tri_p * 0.45
			elif pad_style == 3: # Dark Resonant Cyber/Obsidian Drone
				sig = tanh(sin(ph) * 1.35 + sin(ph * 1.5) * 0.28) * 0.75
			else: # Warm Deep Sine-Octave (Abyssal, Singularity)
				sig = sin(ph) * 0.74 + sin(ph * 2.0) * 0.18

			if (p_idx & 1) == 0:
				pad_l += sig
				pad_r += sig * 0.55
			else:
				pad_r += sig
				pad_l += sig * 0.55
		pad_l *= 0.072 * breathe * sidechain
		pad_r *= 0.072 * breathe * sidechain

		# 2. Kick & Multi-Genre Bassline
		var kick_sig := 0.0
		if _kick_env > 0.0005:
			var base_k := 54.0 if perc_style == 3 else 46.0
			var k_freq := base_k + 112.0 * _kick_pitch_env * _kick_pitch_env
			_kick_phase = fposmod(_kick_phase + k_freq * TAU * inv_rate, TAU)
			kick_sig = tanh(sin(_kick_phase) * 1.5) * _kick_env * 0.34 * stem_pulse
			_kick_env *= 0.9983
			_kick_pitch_env *= 0.9935

		var bass_sig := 0.0
		if _bass_env > 0.0005 and stem_pulse > 0.001:
			_bass_phase = fposmod(_bass_phase + _bass_freq * inv_rate, 1.0)
			if bass_style == 1: # Velvety Sub-808 / Lo-Fi / Garage Sine-Sub
				var sub_s := tanh(sin(_bass_phase * TAU) * 1.35)
				_bass_lp += (sub_s - _bass_lp) * 0.08
				bass_sig = _bass_lp * _bass_env * 0.25 * stem_pulse
			elif bass_style == 2: # Driving 80s Outrun Sawtooth Chug
				var saw80 := (_bass_phase * 2.0 - 1.0) * 0.72 + (1.0 if _bass_phase < 0.5 else -1.0) * 0.28
				_bass_lp += (saw80 - _bass_lp) * (0.08 + 0.14 * _bass_env)
				bass_sig = _bass_lp * _bass_env * 0.23 * stem_pulse * sidechain
			elif bass_style == 3: # Squelchy Resonant Acid 303 / Industrial FM Bass
				var acid_raw := (_bass_phase * 2.0 - 1.0) + sin(_bass_phase * TAU * 2.0) * 0.35
				var cut303 := clampf(0.04 + 0.26 * _bass_env * _bass_env, 0.03, 0.38)
				var hp := acid_raw - _bass_lp - _bass_bp * 0.42 # High-resonance 2-pole SVF!
				_bass_bp += hp * cut303
				_bass_lp += _bass_bp * cut303
				bass_sig = tanh((_bass_lp + _bass_bp * 0.55) * 1.6) * _bass_env * 0.22 * stem_pulse
			else: # Warm Trance Saw+Sub
				var raw_saw := (_bass_phase * 2.0 - 1.0) * 0.55 + sin(_bass_phase * TAU) * 0.65
				_bass_lp += (raw_saw - _bass_lp) * (0.048 + 0.085 * _bass_env)
				bass_sig = _bass_lp * _bass_env * 0.24 * stem_pulse * (0.55 + 0.45 * sidechain)
			_bass_env *= 0.9989

		# 3. Multi-Timbre Arpeggiator / Pluck (Koto, Kalimba, Celesta, Acid, Trance)
		var arp_sig := 0.0
		if _arp_env > 0.0005 and stem_arp > 0.001:
			_arp_phase = fposmod(_arp_phase + _arp_freq * inv_rate, 1.0)
			var ph_a := _arp_phase * TAU
			if arp_style == 1: # Japanese Plucked Koto Harp
				var koto := sin(ph_a + sin(ph_a * 2.0) * 0.85 * _arp_env) * 0.7 + sin(ph_a * 3.0) * 0.3 * _arp_env
				arp_sig = koto * _arp_env * _arp_env * 0.165 * stem_arp
				_arp_env *= 0.9982
			elif arp_style == 2: # Wooden Rainforest Kalimba / Marimba
				var kal := sin(ph_a) * 0.82 + sin(ph_a * 4.0) * 0.28 * _arp_env * _arp_env
				arp_sig = kal * _arp_env * 0.175 * stem_arp
				_arp_env *= 0.9980
			elif arp_style == 3: # Crystalline Borealis Celesta / Ice Bell
				var bell := sin(ph_a + sin(ph_a * 3.0) * 0.75 * _arp_env)
				arp_sig = bell * _arp_env * 0.15 * stem_arp
				_arp_env *= 0.9984
			else: # Filtered Trance / Bright Supersaw Pluck
				var tri := 1.0 - 4.0 * absf(_arp_phase - 0.5)
				var saw := _arp_phase * 2.0 - 1.0
				var raw_arp := (saw * 0.75 + tri * 0.25) if arp_style == 4 else (tri * 0.55 + saw * 0.45)
				_arp_lp1 += (raw_arp - _arp_lp1) * arp_cutoff
				_arp_lp2 += (_arp_lp1 - _arp_lp2) * arp_cutoff
				arp_sig = _arp_lp2 * _arp_env * 0.165 * stem_arp
				_arp_env *= 0.9986

		# 4. Genre Percussion: Hi-Hats + Snare / Wooden Rim / 80s Gated Snare / Taiko
		var hat_sig := 0.0
		var snare_sig := 0.0
		if (_hat_env > 0.0005 or _snare_env > 0.0005) and (stem_hats > 0.001 or stem_pulse > 0.2):
			_noise_seed = (_noise_seed * 1664525 + 1013904223) & 0x7FFFFFFF
			var white := (float(_noise_seed) / 1073741824.0) - 1.0

			if _hat_env > 0.0005 and stem_hats > 0.001:
				hat_sig = white * _hat_env * 0.072 * stem_hats
				_hat_env *= 0.9945

			if _snare_env > 0.0005:
				var perc_gain := clampf(stem_pulse * 0.5 + stem_hats * 0.65, 0.0, 1.0)
				if perc_style == 1: # Crisp Lo-Fi / Garage Wooden Rimshot
					_snare_body_phase = fposmod(_snare_body_phase + 410.0 * TAU * inv_rate, TAU)
					snare_sig = (sin(_snare_body_phase) * 0.75 + white * 0.25) * _snare_env * _snare_env * 0.14 * perc_gain
					_snare_env *= 0.9935
				elif perc_style == 2: # 80s Gated Synthwave Snare / Trance Clap
					_snare_body_phase = fposmod(_snare_body_phase + 185.0 * TAU * inv_rate, TAU)
					snare_sig = (sin(_snare_body_phase) * _snare_env * 0.42 + white * 0.58) * _snare_env * 0.145 * perc_gain
					_snare_env *= 0.9972
				elif perc_style == 3: # Tribal Taiko Tom + Anvil Transient
					var taiko_hz := 72.0 + 65.0 * _snare_env
					_snare_body_phase = fposmod(_snare_body_phase + taiko_hz * TAU * inv_rate, TAU)
					snare_sig = tanh(sin(_snare_body_phase) * 1.4 + white * 0.35 * _snare_env) * _snare_env * 0.20 * perc_gain
					_snare_env *= 0.9968
				else: # Soft Airy Brush Backbeat
					snare_sig = white * _snare_env * 0.075 * stem_hats
					_snare_env *= 0.9960

		# 5. Euphoric 5-Voice Stereo Unison Supersaw / FM Lead Synth (Dimensity 8300 upgrade)
		var lead_l := 0.0
		var lead_r := 0.0
		if _lead_env > 0.0005 and stem_lead > 0.001:
			if arp_style == 1 or arp_style == 3:
				_lead_phases[0] = fposmod(_lead_phases[0] + _lead_freq * 0.996 * inv_rate, 1.0)
				_lead_phases[1] = fposmod(_lead_phases[1] + _lead_freq * 1.004 * inv_rate, 1.0)
				var la := sin(_lead_phases[0] * TAU + sin(_lead_phases[0] * TAU * 2.0) * 0.45)
				var lb := sin(_lead_phases[1] * TAU + sin(_lead_phases[1] * TAU * 2.0) * 0.45)
				lead_l = la * _lead_env * 0.105 * stem_lead * sidechain
				lead_r = lb * _lead_env * 0.105 * stem_lead * sidechain
			else:
				# 5-voice stereo detuned unison supersaw (-1.1%, -0.45%, 0%, +0.45%, +1.1%)
				const DETUNES: Array[float] = [0.989, 0.9955, 1.0, 1.0045, 1.011]
				var sum_l := 0.0
				var sum_r := 0.0
				for u_i in range(5):
					var ph_u := fposmod(_lead_phases[u_i] + _lead_freq * DETUNES[u_i] * inv_rate, 1.0)
					_lead_phases[u_i] = ph_u
					var saw_u := ph_u * 2.0 - 1.0
					if u_i == 0 or u_i == 1:
						sum_l += saw_u * 0.85
						sum_r += saw_u * 0.25
					elif u_i == 3 or u_i == 4:
						sum_r += saw_u * 0.85
						sum_l += saw_u * 0.25
					else:
						sum_l += saw_u * 0.60
						sum_r += saw_u * 0.60
				lead_l = sum_l * 0.36 * _lead_env * 0.11 * stem_lead * sidechain
				lead_r = sum_r * 0.36 * _lead_env * 0.11 * stem_lead * sidechain
			_lead_env *= 0.9993

		# 6. Gameplay voices and their delay sends
		var sfx := _sfx[s]
		var delay_send_l := arp_sig * 0.56 + lead_l * 0.48 + snare_sig * 0.22 + sfx.z
		var delay_send_r := arp_sig * 0.26 + lead_r * 0.48 + snare_sig * 0.28 + sfx.w

		# 7. Stereo Ping-Pong Delay Buffer
		var read_idx := _delay_write_idx - delay_samples
		if read_idx < 0:
			read_idx += DELAY_MAX_SAMPLES
		var delayed: Vector2 = _delay_buf[read_idx]
		_delay_buf[_delay_write_idx] = Vector2(
			clampf(delay_send_l + delayed.y * 0.45, -1.2, 1.2),
			clampf(delay_send_r + delayed.x * 0.45, -1.2, 1.2)
		)
		_delay_write_idx += 1
		if _delay_write_idx >= DELAY_MAX_SAMPLES:
			_delay_write_idx = 0

		var center_mono := kick_sig + bass_sig + arp_sig * 0.85 + snare_sig * 0.92
		var mix_l := (pad_l + center_mono + hat_sig * 0.85 + lead_l + sfx.x + delayed.x * 0.46) * master_volume
		var mix_r := (pad_r + center_mono + hat_sig * 1.15 + lead_r + sfx.y + delayed.y * 0.46) * master_volume

		output[s] = Vector2(tanh(mix_l), tanh(mix_r))


func _on_sequencer_step() -> void:
	var prof := _current_profile()
	var chord: Array = _current_chord()
	var bit := 1 << _step_index

	# Per-genre custom Kick groove
	if (int(prof["kick_mask"]) & bit) != 0:
		_kick_env = 1.0
		_kick_pitch_env = 1.0
		_kick_phase = 0.0

	# Per-genre custom Snare / Rim / Clap / Taiko groove
	if (int(prof["snare_mask"]) & bit) != 0:
		_snare_env = 1.0
		_snare_body_phase = 0.0
	elif rush > .55 and _bar_index % 2 == 1 and _step_index >= 13:
		# Three ghost strokes lead back into the downbeat every other bar.
		_snare_env = rush * (.38 + .18 * (_step_index - 13))
		_snare_body_phase = 0.

	# Per-genre custom Bassline groove
	if (int(prof["bass_mask"]) & bit) != 0:
		var b_style := int(prof["bass_style"])
		var oct := 0
		if b_style == 3: # Acid 303 octave & fifth jumps!
			oct = 12 if ((_step_index % 3) == 1) else (7 if (_step_index == 14) else 0)
		elif (_step_index % 4) == 2 and b_style == 0:
			oct = 12
		_bass_freq = midi_to_hz(int(chord[0]) + oct)
		_bass_env = 0.96 if ((_step_index % 4) == 2) else 0.74

	# Per-genre Arpeggiator / Pluck pattern (supports rests via -1!)
	var arp_pat: Array = prof["arp_pat"]
	var arp_slot := int(arp_pat[_step_index])
	if arp_slot >= 0:
		var arp_oct := 12 if ((_step_index + _bar_index) % 8 >= 5) else 0
		_arp_freq = midi_to_hz(int(chord[4 + arp_slot]) + arp_oct)
		_arp_env = 0.96

	# Per-genre Hi-Hat groove
	if (int(prof["hat_mask"]) & bit) != 0:
		_hat_env = 1.0 if ((_step_index % 4) == 2) else 0.48
	elif (_step_index % 2) == 1:
		_hat_env = 0.22
	if _step_index % 2 == 1:
		_hat_env = maxf(_hat_env, rush * .85)

	# Euphoric / Thematic Lead Motif
	var lead_pat: Array = prof["lead_pat"]
	var lead_deg := int(lead_pat[_step_index])
	if lead_deg >= 0:
		_lead_freq = midi_to_hz(int(chord[4 + lead_deg]) + 12)
		_lead_env = 0.95
	elif rush > .68 and _step_index % 2 == 1:
		# Answer the lead on empty sixteenths without adding another voice.
		_lead_freq = midi_to_hz(int(chord[4 + (_step_index / 2 + _bar_index) % 4]) + 12)
		_lead_env = .65 * rush

	_step_index += 1
	if _step_index >= 16:
		_step_index = 0
		_bar_index += 1
		if (_bar_index % 2) == 0:
			_update_chord_targets()


func _current_chord() -> Array:
	var chords: Array = _current_profile()["chords"]
	var chord_idx := posmod(_bar_index >> 1, chords.size())
	return chords[chord_idx]


func _update_chord_targets() -> void:
	var chord: Array = _current_chord()
	_pad_target_freqs[0] = midi_to_hz(int(chord[1]))
	_pad_target_freqs[1] = midi_to_hz(int(chord[2]))
	_pad_target_freqs[2] = midi_to_hz(int(chord[3]))
	_pad_target_freqs[3] = midi_to_hz(int(chord[4]))


static func midi_to_hz(midi_note: int) -> float:
	return 440.0 * pow(2.0, (float(midi_note) - 69.0) / 12.0)
