class_name RaceAudio
extends Node

## Low-Overhead 22.05 kHz Stereo 32-Bit Arcade Racing Audio Synthesizer
## Synthesizes a PolyBLEP Bandlimited Multi-Harmonic Engine Note with Per-Sample Pitch Smoothing,
## Stereo Rival Engine & Doppler Pass-By + Overtake Air Whoosh, Tire Slip Screech, Off-Track
## Gravel Rumble, Kerb Thump, Phase-Continuous Beeps, and a 64-Step Arcade Fusion Groove.

const MIX_RATE: float = 22050.0
const BUFFER_LEN_SEC: float = 0.055

var enabled: bool = true
var headless_silent: bool = false

var _player: AudioStreamPlayer
var _playback: AudioStreamGeneratorPlayback

var _eng_phase: float = 0.0
var _sub_phase: float = 0.0
var _eng_lp: float = 0.0
var _cur_eng_freq: float = 85.0
var _cur_load_gain: float = 0.0
var _cur_slip: float = 0.0
var _cur_offtrack: float = 0.0
var _gravel_lp: float = 0.0

var _riv_phase: float = 0.0
var _riv_lp: float = 0.0
var _cur_riv_freq: float = 110.0
var _cur_riv_gain: float = 0.0
var _cur_riv_pan: float = 0.0
var _cur_whoosh: float = 0.0
var _whoosh_lp: float = 0.0

var _kerb_phase: float = 0.0
var _beep_phase: float = 0.0
var _music_time: float = 0.0
var _bass_phase: float = 0.0
var _lead_phase: float = 0.0
var _pad_phase: float = 0.0
var _noise_seed: int = 0x4771234

# Live Vehicle Telemetry Targets
var target_rpm: float = 1500.0
var target_pitch_mult: float = 1.0
var target_throttle: float = 0.0
var target_tire_slip: float = 0.0
var target_kerb: float = 0.0
var target_offtrack: float = 0.0
var target_tunnel: float = 0.0
var target_rival_freq: float = 120.0
var target_rival_gain: float = 0.0
var target_rival_pan: float = 0.0
var target_rival_whoosh: float = 0.0
var music_duck: float = 1.0
var suppress_engine: bool = false

# Showroom Per-Car Rev-Burst Envelope (0..0.85s dynamic RPM sweep in Dealership / Tuning Shop!)
var _rev_burst_timer: float = 0.0
var _rev_burst_pitch: float = 1.0

# Transient One-Shot Envelopes
var _beep_env: float = 0.0
var _beep_freq: float = 440.0
var _boost_env: float = 0.0
var _pop_env: float = 0.0
var _crash_env: float = 0.0

# Default 128 BPM Coastal Arcade Fusion Progression (Dm9 -> G13 -> Cmaj9 -> A7alt)
const BASS_NOTES: Array[float] = [
	73.42, 73.42, 110.00, 146.83,
	98.00, 98.00, 123.47, 146.83,
	65.41, 65.41, 98.00, 130.81,
	110.00, 110.00, 138.59, 164.81,
]
const LEAD_NOTES: Array[float] = [
	587.33, 659.25, 783.99, 659.25,
	587.33, 493.88, 587.33, 783.99,
	659.25, 587.33, 523.25, 587.33,
	659.25, 698.46, 659.25, 554.37,
]

var _bpm: float = 128.0
var _bass_notes: Array[float] = BASS_NOTES.duplicate()
var _lead_notes: Array[float] = LEAD_NOTES.duplicate()


func set_music_theme(theme_idx: int) -> void:
	var themes := TrackCatalog.MUSIC_THEMES
	if themes.is_empty():
		return
	var th: Dictionary = themes[posmod(theme_idx, themes.size())]
	_bpm = float(th.get("bpm", 128.0))
	var b_arr: Array = th.get("bass", [])
	var l_arr: Array = th.get("lead", [])
	if b_arr.size() >= 16 and l_arr.size() >= 16:
		_bass_notes.resize(16)
		_lead_notes.resize(16)
		for i in range(16):
			_bass_notes[i] = float(b_arr[i])
			_lead_notes[i] = float(l_arr[i])


func _ready() -> void:
	if headless_silent or DisplayServer.get_name() == "headless":
		return
	var gen := AudioStreamGenerator.new()
	gen.mix_rate = MIX_RATE
	gen.buffer_length = BUFFER_LEN_SEC
	_player = AudioStreamPlayer.new()
	_player.stream = gen
	_player.volume_db = -4.5
	add_child(_player)
	_player.play()
	_playback = _player.get_stream_playback() as AudioStreamGeneratorPlayback


func trigger_event(ev: Dictionary) -> void:
	var t := str(ev.get("type", ""))
	match t:
		"countdown_beep":
			_beep_freq = 523.25
			_beep_env = 0.24
		"countdown_go":
			_beep_freq = 1046.50
			_beep_env = 0.42
		"upshift":
			_pop_env = 0.16
		"boost":
			_boost_env = 0.55
		"wall_hit", "car_bump":
			_crash_env = clampf(float(ev.get("strength", 0.5)) * 0.35, 0.12, 0.38)
		"lap_complete", "race_finish":
			_beep_freq = 880.0
			_beep_env = 0.36
		"purchase_upgrade":
			_beep_freq = 1174.66
			_beep_env = 0.24
			_boost_env = 0.34
			_pop_env = 0.14
			_rev_burst_pitch = float(ev.get("pitch", target_pitch_mult))
			_rev_burst_timer = 0.76
		"purchase_car":
			_beep_freq = 1318.51
			_beep_env = 0.32
			_boost_env = 0.42
			_pop_env = 0.18
			_rev_burst_pitch = float(ev.get("pitch", target_pitch_mult))
			_rev_burst_timer = 0.88
		"menu_tick":
			_beep_freq = 659.25
			_beep_env = 0.06
		"elim_tick":
			_beep_freq = 783.99
			_beep_env = 0.16
		"elimination_ko":
			_beep_freq = 293.66
			_beep_env = 0.34
			_crash_env = 0.24
		"autofit":
			_beep_freq = 987.77
			_beep_env = 0.18
			_pop_env = 0.10
			_rev_burst_pitch = float(ev.get("pitch", target_pitch_mult))
			_rev_burst_timer = 0.58


func update_from_car(p: CarPhysics, is_paused: bool, in_menu_or_results: bool = false) -> void:
	if p == null:
		return
	suppress_engine = is_paused or in_menu_or_results
	target_rpm = p.rpm
	target_pitch_mult = p.audio_pitch_mult
	target_throttle = 0.0 if suppress_engine else p.throttle_input
	var slip := 0.0
	if not suppress_engine:
		if p.is_drifting and p.surface != CarPhysics.SURFACE_OFFTRACK:
			slip = clampf(absf(p.drift_slip) * 1.4, 0.2, 1.0)
		elif p.brake_env > 0.75 and p.speed > 18.0:
			slip = 0.35
	target_tire_slip = slip
	target_kerb = 1.0 if (not suppress_engine and p.surface == CarPhysics.SURFACE_KERB and absf(p.speed) > 8.0) else 0.0
	target_offtrack = clampf(absf(p.speed) / 36.0, 0.0, 1.0) if (not suppress_engine and p.surface == CarPhysics.SURFACE_OFFTRACK and absf(p.speed) > 6.5) else 0.0
	target_tunnel = 0.0 if suppress_engine else p.in_tunnel
	if suppress_engine:
		target_rival_gain = 0.0
		target_rival_whoosh = 0.0
	music_duck = 0.42 if is_paused else (0.86 if in_menu_or_results else 1.0)


func update_rival_from_sim(sim: RaceSim) -> void:
	if sim == null or sim.player == null or suppress_engine or sim.cars.size() <= 1:
		target_rival_gain = 0.0
		target_rival_whoosh = 0.0
		return
	var p := sim.player
	var best_c: CarPhysics = null
	var best_d2 := 784.0 # 28.0 m radius squared
	for c in sim.cars:
		if c.is_player or c.eliminated:
			continue
		var d2 := c.world_pos.distance_squared_to(p.world_pos)
		if d2 < best_d2:
			best_d2 = d2
			best_c = c
	if best_c == null:
		target_rival_gain = 0.0
		target_rival_whoosh = 0.0
		return

	var d := sqrt(maxf(0.25, best_d2))
	var rel := best_c.world_pos - p.world_pos
	var dir := rel / d
	target_rival_pan = clampf(rel.dot(p.world_basis.x) / maxf(2.4, d), -0.92, 0.92)

	var p_vel := (-p.world_basis.z) * p.speed
	var r_vel := (-best_c.world_basis.z) * best_c.speed
	var closing := (p_vel - r_vel).dot(dir)
	var doppler := clampf(1.0 + closing / 165.0, 0.78, 1.26)
	target_rival_freq = clampf((best_c.rpm / 60.0) * 3.0 * best_c.audio_pitch_mult * doppler, 40.0, 680.0)

	var prox := pow(clampf(1.0 - d / 28.0, 0.0, 1.0), 1.65)
	target_rival_gain = prox * (0.078 + best_c.throttle_input * 0.055)
	var rel_spd := absf(p.speed - best_c.speed)
	target_rival_whoosh = (clampf((1.0 - d / 8.5) * (rel_spd / 25.0), 0.0, 1.0) * 0.13) if (d < 8.5 and rel_spd > 4.5) else 0.0


func _process(_delta: float) -> void:
	if _playback == null:
		return
	var avail := _playback.get_frames_available()
	if avail <= 0:
		return
	var frames := mini(avail, 1024)
	if not enabled:
		for _i in range(frames):
			_playback.push_frame(Vector2.ZERO)
		return

	var inv_sr := 1.0 / MIX_RATE
	var eff_rpm := target_rpm
	var eff_pitch := target_pitch_mult
	var eff_thr := target_throttle
	var eng_active := not suppress_engine
	if _rev_burst_timer > 0.0:
		# Dynamic Showroom Rev Sweep (2,200 -> 7,900 -> 2,600 RPM) pitched to showcased car!
		eng_active = true
		eff_pitch = _rev_burst_pitch
		var prog := clampf(1.0 - (_rev_burst_timer / 0.85), 0.0, 1.0)
		var rev_curve := sin(pow(prog, 0.62) * PI)
		eff_rpm = 2100.0 + rev_curve * 5850.0
		eff_thr = rev_curve

	var eng_freq := clampf((eff_rpm / 60.0) * 3.0 * eff_pitch, 42.0, 620.0)
	var load_gain := ((0.14 + eff_thr * 0.13) * (1.22 if target_tunnel > 0.25 else 1.0) * (1.0 if _rev_burst_timer > 0.0 else music_duck)) if eng_active else 0.0

	for _i in range(frames):
		if _rev_burst_timer > 0.0:
			_rev_burst_timer = maxf(0.0, _rev_burst_timer - inv_sr)

		# Fast Xorshift PRNG for tire screech, turbo air, snare fills & exhaust pop
		_noise_seed ^= (_noise_seed << 13)
		_noise_seed ^= (_noise_seed >> 17)
		_noise_seed ^= (_noise_seed << 5)
		var white := float(_noise_seed & 0xFFFF) / 32768.0 - 1.0

		# 1. PolyBLEP Bandlimited Multi-Harmonic Engine Note with Per-Sample Pitch & Gain Smoothing
		_cur_eng_freq += (eng_freq - _cur_eng_freq) * 0.0045
		_cur_load_gain += (load_gain - _cur_load_gain) * 0.0065
		_cur_slip += (target_tire_slip - _cur_slip) * 0.008
		_cur_offtrack += (target_offtrack - _cur_offtrack) * 0.008

		var eng_l := 0.0
		var eng_r := 0.0
		if _cur_load_gain > 0.0005:
			var eng_dt := _cur_eng_freq * inv_sr
			_eng_phase = fposmod(_eng_phase + eng_dt, 1.0)
			_sub_phase = fposmod(_sub_phase + (eng_dt * 0.5), 1.0)
			var blep := 0.0
			if _eng_phase < eng_dt:
				var u := _eng_phase / maxf(0.00001, eng_dt)
				blep = u + u - u * u - 1.0
			elif _eng_phase > 1.0 - eng_dt:
				var u := (_eng_phase - 1.0) / maxf(0.00001, eng_dt)
				blep = u * u + u + u + 1.0
			var saw := (_eng_phase * 2.0 - 1.0) - blep
			var h2 := sin(_eng_phase * TAU * 2.0) * 0.42
			var sub := sin(_sub_phase * TAU) * 0.34
			var raw_eng := tanh((saw + h2 + sub) * (1.28 + eff_thr * 0.85))
			var lp_a := clampf(0.26 + eff_thr * 0.34 + (_cur_eng_freq / 980.0), 0.24, 0.80)
			_eng_lp += (raw_eng - _eng_lp) * lp_a
			var eng_mono := _eng_lp * _cur_load_gain
			var tun_spread := target_tunnel * 0.14
			eng_l = eng_mono * (1.0 + tun_spread * sub)
			eng_r = eng_mono * (1.0 - tun_spread * sub)

		# 1B. Stereo Rival Engine & Doppler Pass-By + Overtake Slipstream Air Whoosh
		_cur_riv_freq += (target_rival_freq - _cur_riv_freq) * 0.005
		_cur_riv_gain += (target_rival_gain - _cur_riv_gain) * 0.006
		_cur_riv_pan += (target_rival_pan - _cur_riv_pan) * 0.006
		_cur_whoosh += (target_rival_whoosh - _cur_whoosh) * 0.007
		var riv_l := 0.0
		var riv_r := 0.0
		if _cur_riv_gain > 0.0005 or _cur_whoosh > 0.0005:
			var r_dt := _cur_riv_freq * inv_sr
			_riv_phase = fposmod(_riv_phase + r_dt, 1.0)
			var r_blep := 0.0
			if _riv_phase < r_dt:
				var ru := _riv_phase / maxf(0.00001, r_dt)
				r_blep = ru + ru - ru * ru - 1.0
			elif _riv_phase > 1.0 - r_dt:
				var ru := (_riv_phase - 1.0) / maxf(0.00001, r_dt)
				r_blep = ru * ru + ru + ru + 1.0
			var r_saw := (_riv_phase * 2.0 - 1.0) - r_blep
			var r_raw := tanh((r_saw + sin(_riv_phase * TAU * 2.0) * 0.36) * 1.35)
			_riv_lp += (r_raw - _riv_lp) * 0.44
			_whoosh_lp += (white - _whoosh_lp) * 0.22
			var riv_sig := (_riv_lp * _cur_riv_gain + _whoosh_lp * _cur_whoosh) * music_duck
			var pan_l := sqrt(clampf(0.5 * (1.0 - _cur_riv_pan), 0.0, 1.0))
			var pan_r := sqrt(clampf(0.5 * (1.0 + _cur_riv_pan), 0.0, 1.0))
			riv_l = riv_sig * pan_l
			riv_r = riv_sig * pan_r

		# 2. Tire Slip Screech, Rumble Kerb Thump & Off-Track Gravel Rumble
		var screech := 0.0
		if _cur_slip > 0.015:
			screech = (sin(_eng_phase * 17.0 * TAU) * 0.50 + white * 0.50) * _cur_slip * 0.13 * music_duck

		var kerb := 0.0
		if target_kerb > 0.5 or _cur_offtrack > 0.015:
			_kerb_phase = fposmod(_kerb_phase + (92.0 if target_kerb > 0.5 else 48.0) * inv_sr, 1.0)
			if target_kerb > 0.5:
				kerb += sin(_kerb_phase * TAU) * (0.16 if (_kerb_phase < 0.5) else 0.06) * music_duck
			if _cur_offtrack > 0.015:
				_gravel_lp += (white - _gravel_lp) * 0.17
				kerb += _gravel_lp * (0.72 + 0.28 * sin(_kerb_phase * TAU)) * _cur_offtrack * 0.17 * music_duck

		# 3. Phase-Continuous Beeps, Upshift Pop, Turbo Boost & Impact
		var sfx := 0.0
		if _beep_env > 0.001:
			_beep_phase = fposmod(_beep_phase + _beep_freq * inv_sr, 1.0)
			sfx += sin(_beep_phase * TAU) * minf(1.0, _beep_env * 8.0) * 0.20
			_beep_env = maxf(0.0, _beep_env - inv_sr)
		if _pop_env > 0.001:
			sfx += white * (_pop_env / 0.16) * 0.24
			_pop_env = maxf(0.0, _pop_env - inv_sr)
		if _boost_env > 0.001:
			sfx += (white * 0.6 + sin(_music_time * 680.0 * TAU) * 0.4) * (_boost_env / 0.55) * 0.17
			_boost_env = maxf(0.0, _boost_env - inv_sr)
		if _crash_env > 0.001:
			sfx += white * _crash_env * 0.50
			_crash_env = maxf(0.0, _crash_env - inv_sr * 1.5)

		# 4. 64-Step (4-Section) Evolving Arcade Synth-Fusion / Eurobeat Arrangement + Drum Fills!
		_music_time += inv_sr
		var step_f := _music_time * (_bpm / 60.0) * 2.0 # 8th-note grid
		var step_64 := int(step_f) & 63
		var section := step_64 >> 4 # 0 = A (Hook), 1 = A' (Counter-Harmony), 2 = B (Bridge Lift), 3 = C (Climax + Fill)
		var step_i := step_64 & 15
		var sub_step := fposmod(step_f, 1.0)
		var step_env := 1.0 - sub_step

		var b_freq := _bass_notes[step_i]
		var l_freq := _lead_notes[step_i]
		if section == 1:
			# Section A': Walking octave bass bounce + counter-melody inversion on off-beats
			if (step_i & 1) == 1:
				b_freq *= 2.0
				l_freq = _lead_notes[15 - step_i] * 1.25
		elif section == 2:
			# Section B: Subdominant (+5 semitones = 4/3) modulated bridge with smoother pad focus
			b_freq *= 1.33484
			l_freq = _lead_notes[(step_i + 4) & 15] * 1.12246
		elif section == 3:
			# Section C: Turnaround climax + octave lead soar on bars 7-8
			if step_i >= 8:
				l_freq *= 1.49831
			if (step_i & 3) == 2:
				b_freq *= 1.5

		_bass_phase = fposmod(_bass_phase + b_freq * inv_sr, 1.0)
		_lead_phase = fposmod(_lead_phase + l_freq * inv_sr, 1.0)
		_pad_phase = fposmod(_pad_phase + (b_freq * 2.003) * inv_sr, 1.0)

		var bass := sin(_bass_phase * TAU + sin(_bass_phase * TAU * 2.0) * 0.58) * step_env * 0.105
		var lead_gate := 0.55 if (section == 2 and (step_i & 1) == 1) else 1.0
		var lead := (sin(_lead_phase * TAU) * 0.72 + sin(_lead_phase * TAU * 2.0) * 0.28) * pow(step_env, 1.45) * 0.056 * lead_gate
		var pad_l := sin(_pad_phase * TAU) * 0.030
		var pad_r := cos(_pad_phase * TAU) * 0.030

		# Punchy 4-on-the-floor kick, crisp 16th hi-hats, backbeat snare & Section-C 4-beat drum fill!
		var kick := 0.0
		if (step_i & 1) == 0:
			var k_env := maxf(0.0, 1.0 - sub_step * 4.2)
			kick = sin(sub_step * (125.0 - sub_step * 70.0) * TAU * 0.22) * k_env * k_env * 0.085
		var snare := 0.0
		var is_fill := (section == 3 and step_i >= 12)
		if (step_i & 3) == 2 or is_fill:
			var s_rate := 5.5 if not is_fill else 4.0
			var s_env := maxf(0.0, 1.0 - sub_step * s_rate)
			var tom_f := 190.0 - float(step_i - 12) * 24.0 if is_fill else 175.0
			snare = (white * 0.65 + sin(sub_step * tom_f * TAU * 0.24) * 0.35) * s_env * s_env * (0.062 if is_fill else 0.045)
		var hat := white * pow(maxf(0.0, 1.0 - fposmod(step_f * 2.0, 1.0) * 5.2), 2.0) * 0.028

		var rhythm := bass + kick + snare + hat
		var music_l := (rhythm + lead * 1.08 + pad_l) * music_duck
		var music_r := (rhythm + lead * 0.92 + pad_r) * music_duck

		var mix_l := clampf(eng_l + riv_l + screech * 0.85 + kerb + sfx + music_l, -0.95, 0.95)
		var mix_r := clampf(eng_r + riv_r + screech * 1.15 + kerb + sfx + music_r, -0.95, 0.95)
		_playback.push_frame(Vector2(mix_l, mix_r))
