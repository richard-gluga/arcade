class_name CarPhysics
extends RefCounted

## 120Hz Arcade-Sim Hybrid Touring Sportscar Dynamics
## Models Frenet-ribbon racing-line geometry (inside apex = shorter arc!), longitudinal weight
## transfer (lift-off & trail-brake front bite), 6-speed gearbox, kerb/off-track grip & chatter,
## controlled counter-steerable power-slide drifting, 3-tier Drift-Nitro exit boost & slipstream.

const SURFACE_TARMAC: int = 0
const SURFACE_KERB: int = 1
const SURFACE_OFFTRACK: int = 2

const BASE_TOP_SPEED: float = 68.0      # 244.8 km/h natural redline in 6th gear
const BOOST_EXTRA_SPEED: float = 8.8    # +31.7 km/h during Drift-Nitro -> 276.5 km/h!
const DRAFT_EXTRA_SPEED: float = 4.6    # +16.5 km/h aerodynamic slipstream tow
const MAX_REVERSE_SPEED: float = -12.0

const GEAR_TOP_SPEEDS: Array[float] = [17.2, 28.2, 39.2, 49.6, 59.4, 68.3]

var car_id: int = 0
var livery_id: int = 0
var car_model_id: int = 2
var is_player: bool = false

# Per-Car Base Engineering Profile (defaults to #76 Kamata Solis GT 1.0 reference baseline)
var base_top_speed: float = BASE_TOP_SPEED
var base_redline_rpm: float = 8150.0
var audio_pitch_mult: float = 1.0
var _car_torque_mult: float = 1.0
var _car_grip_mult: float = 1.0
var _car_steer_mult: float = 1.0
var _car_brake_mult: float = 1.0
var _car_drift_charge_mult: float = 1.0
var _car_offtrack_resilience: float = 0.0
var _car_drag_mult: float = 1.0
var _car_half_w: float = 0.92
var _car_half_len: float = 2.20

# Tuning Shop Upgrade Levels (0 = Stock .. 4 = Works Prototype) & Visual Customization
var upg_engine: int = 0
var upg_aero: int = 0
var upg_chassis: int = 0
var upg_nitro: int = 0
var paint_id: int = 0
var underglow_id: int = 0

var _top_speed_bonus: float = 0.0
var _gear_scale: float = 1.0
var _torque_mult: float = 1.0
var _aero_grip_mult: float = 1.0
var _draft_bonus: float = 0.0
var _drag_mult: float = 1.0
var _brake_mult: float = 1.0
var _steer_rate_mult: float = 1.0
var _offtrack_scrub_mult: float = 1.0
var _roll_stiff_mult: float = 1.0
var _nitro_charge_mult: float = 1.0
var _nitro_speed_bonus: float = 0.0
var _nitro_dur_bonus: float = 0.0

# Track ribbon state
var s: float = 0.0
var total_distance: float = 0.0
var lateral: float = 0.0
var rel_yaw: float = 0.0      # velocity vector yaw relative to track tangent (+ = moving right)
var speed: float = 0.0        # m/s along velocity vector

# Cornering, Suspension & Drift state
var steer_input: float = 0.0
var throttle_input: float = 0.0
var brake_input: float = 0.0
var drift_input: bool = false

var steer_filtered: float = 0.0
var throttle_env: float = 0.0
var brake_env: float = 0.0
var yaw_rate: float = 0.0

var is_drifting: bool = false
var drift_dir: float = 0.0    # +1.0 = right-turn drift, -1.0 = left-turn drift
var drift_slip: float = 0.0   # visual & physical chassis slip angle relative to velocity (rad)
var drift_charge: float = 0.0 # 0..3.0 (Tier 1 >= 0.65, Tier 2 >= 1.45, Tier 3 >= 2.30)
var _drift_exit_hold: float = 0.0
var _last_drift_dir: float = 0.0
var _drift_flip_timer: float = 0.0
var _wall_sfx_cd: float = 0.0
var _bump_sfx_cd: float = 0.0
var _shift_cd: float = 0.0
var wrong_way_timer: float = 0.0
var elim_fade: float = 0.0

var boost_timer: float = 0.0
var boost_power: float = 0.0
var slipstream_level: float = 0.0 # 0..1 when drafting close behind a car ahead

# Powertrain & Suspension Telemetry
var gear: int = 1
var rpm: float = 1400.0
var shift_pop_timer: float = 0.0

var surface: int = SURFACE_TARMAC
var body_roll: float = 0.0    # rad (+ = leaning left on right turn)
var body_pitch: float = 0.0   # rad (+ = nose dive under braking, - = squat under boost)
var kerb_bounce: float = 0.0
var wheel_spin_angle: float = 0.0
var front_wheel_steer: float = 0.0
var wall_hit_impulse: float = 0.0
var bump_impulse: float = 0.0

# Lap, Checkpoint & Drift Score Progression
var lap: int = 1
var checkpoints_mask: int = 0 # bit 0 = Sector 1 split, bit 1 = Sector 2 split
var current_lap_time: float = 0.0
var last_lap_time: float = 0.0
var best_lap_time: float = 0.0
var total_race_time: float = 0.0
var finished: bool = false
var eliminated: bool = false
var finish_place: int = 0

var drift_score: int = 0
var active_drift_points: float = 0.0

# Cached 3D World Pose (updated every step)
var world_pos: Vector3 = Vector3.ZERO
var world_basis: Basis = Basis.IDENTITY
var track_forward: Vector3 = Vector3.FORWARD
var track_right: Vector3 = Vector3.RIGHT
var track_normal: Vector3 = Vector3.UP
var in_tunnel: float = 0.0

# AI Driver parameters
var ai_pace: float = 1.0
var ai_preferred_lane: float = 0.0
var ai_lane_offset: float = 0.0


func apply_car_model(model_id: int) -> void:
	car_model_id = posmod(model_id, CarCatalog.CAR_COUNT)
	livery_id = car_model_id
	var spec := CarCatalog.get_car(car_model_id)
	base_top_speed = float(spec.get("base_top_speed", BASE_TOP_SPEED))
	base_redline_rpm = float(spec.get("redline_rpm", 8150.0))
	audio_pitch_mult = float(spec.get("audio_pitch", 1.0))
	_car_torque_mult = float(spec.get("torque_mult", 1.0))
	_car_grip_mult = float(spec.get("grip_mult", 1.0))
	_car_steer_mult = float(spec.get("turn_in_mult", 1.0))
	_car_brake_mult = float(spec.get("brake_mult", 1.0))
	_car_drift_charge_mult = float(spec.get("drift_charge_mult", 1.0))
	_car_offtrack_resilience = float(spec.get("offtrack_resilience", 0.0))
	_car_drag_mult = float(spec.get("drag_mult", 1.0))
	_car_half_w = float(spec.get("half_w", 0.92))
	_car_half_len = maxf(absf(float(spec.get("nose_z", -2.20))), float(spec.get("tail_z", 2.16)))
	_recompute_effective_stats()


func apply_upgrade_levels(levels: Dictionary, p_paint_id: int = 0, p_underglow_id: int = 0) -> void:
	upg_engine = clampi(int(levels.get("engine", 0)), 0, 4)
	upg_aero = clampi(int(levels.get("aero", 0)), 0, 4)
	upg_chassis = clampi(int(levels.get("chassis", 0)), 0, 4)
	upg_nitro = clampi(int(levels.get("nitro", 0)), 0, 4)
	paint_id = maxi(0, p_paint_id)
	underglow_id = maxi(0, p_underglow_id)
	_recompute_effective_stats()


func _recompute_effective_stats() -> void:
	_top_speed_bonus = (base_top_speed - BASE_TOP_SPEED) + float(upg_engine) * 2.45
	_gear_scale = (BASE_TOP_SPEED + _top_speed_bonus) / BASE_TOP_SPEED
	_torque_mult = _car_torque_mult * (1.0 + float(upg_engine) * 0.075)

	_aero_grip_mult = _car_grip_mult * (1.0 + float(upg_aero) * 0.065)
	_draft_bonus = float(upg_aero) * 0.65
	_drag_mult = _car_drag_mult * (1.0 - float(upg_aero) * 0.035)

	_brake_mult = _car_brake_mult * (1.0 + float(upg_chassis) * 0.065)
	_steer_rate_mult = _car_steer_mult * (1.0 + float(upg_chassis) * 0.085)
	_offtrack_scrub_mult = clampf((1.0 - _car_offtrack_resilience) * (1.0 - float(upg_chassis) * 0.11), 0.18, 1.15)
	_roll_stiff_mult = 1.0 - float(upg_chassis) * 0.10

	_nitro_charge_mult = _car_drift_charge_mult * (1.0 + float(upg_nitro) * 0.11)
	_nitro_speed_bonus = float(upg_nitro) * 1.25
	_nitro_dur_bonus = float(upg_nitro) * 0.13


func reset_on_grid(track: TrackData, grid_slot: int, total_cars: int) -> void:
	# Slot 0 = P1 front-left, ..., player starts at rear or P1 in Time Trial
	var row := grid_slot / 2
	var col := grid_slot % 2
	var back_offset := 8.0 + float(row) * 9.5 + float(col) * 3.5
	s = track.wrap_s(track.start_s - back_offset)
	total_distance = -back_offset
	lateral = (-3.1 if col == 0 else 3.1) if total_cars > 1 else 0.0
	rel_yaw = 0.0
	speed = 0.0

	steer_filtered = 0.0
	throttle_env = 0.0
	brake_env = 0.0
	yaw_rate = 0.0
	is_drifting = false
	drift_dir = 0.0
	drift_slip = 0.0
	drift_charge = 0.0
	_drift_exit_hold = 0.0
	_last_drift_dir = 0.0
	_drift_flip_timer = 0.0
	_wall_sfx_cd = 0.0
	_bump_sfx_cd = 0.0
	_shift_cd = 0.0
	wrong_way_timer = 0.0
	elim_fade = 0.0
	boost_timer = 0.0
	boost_power = 0.0
	slipstream_level = 0.0

	gear = 1
	rpm = 1600.0
	shift_pop_timer = 0.0
	surface = SURFACE_TARMAC
	body_roll = 0.0
	body_pitch = 0.0
	kerb_bounce = 0.0
	wheel_spin_angle = 0.0
	front_wheel_steer = 0.0
	wall_hit_impulse = 0.0
	bump_impulse = 0.0

	lap = 1
	checkpoints_mask = 0
	current_lap_time = 0.0
	last_lap_time = 0.0
	total_race_time = 0.0
	finished = false
	eliminated = false
	finish_place = 0
	drift_score = 0
	active_drift_points = 0.0

	sync_world_transform(track)


func setup_rolling_start(track: TrackData, s_offset_from_start: float, lane_lat: float, start_kmh: float) -> void:
	reset_on_grid(track, 0, 1)
	s = track.wrap_s(track.start_s + s_offset_from_start)
	total_distance = s_offset_from_start
	lateral = lane_lat
	speed = maxf(0.0, start_kmh / 3.6)
	gear = 4 if start_kmh >= 152.0 else 3
	rpm = 6100.0
	sync_world_transform(track)


func get_drift_tier() -> int:
	if not is_drifting:
		return 0
	if drift_charge >= 2.30:
		return 3
	if drift_charge >= 1.45:
		return 2
	if drift_charge >= 0.65:
		return 1
	return 0


func get_speed_kmh() -> int:
	return maxi(0, roundi(absf(speed) * 3.6))


func step(dt: float, track: TrackData, race_live: bool) -> Dictionary:
	var events := {
		"upshift": false,
		"boost_release": 0,
		"wall_hit": 0.0,
		"lap_completed": false,
		"sector_split": -1,
	}

	wall_hit_impulse = move_toward(wall_hit_impulse, 0.0, dt * 4.0)
	bump_impulse = move_toward(bump_impulse, 0.0, dt * 4.0)
	shift_pop_timer = maxf(0.0, shift_pop_timer - dt)
	_drift_flip_timer = maxf(0.0, _drift_flip_timer - dt)
	_wall_sfx_cd = maxf(0.0, _wall_sfx_cd - dt)
	_bump_sfx_cd = maxf(0.0, _bump_sfx_cd - dt)
	_shift_cd = maxf(0.0, _shift_cd - dt)
	if eliminated:
		if absf(speed) < 3.5:
			elim_fade = move_toward(elim_fade, 1.0, dt * 1.35)

	if not race_live:
		# Pre-start grid revving (or rolling-start launch hold!)
		if speed > 1.0:
			wheel_spin_angle = fposmod(wheel_spin_angle + (speed / 0.34) * dt, TAU)
			rpm = lerpf(rpm, 5800.0 + throttle_input * 1450.0, clampf(dt * 12.0, 0.0, 1.0))
		else:
			var rev_target := 1650.0 + throttle_input * 5400.0
			rpm = lerpf(rpm, rev_target, clampf(dt * 12.0, 0.0, 1.0))
		body_pitch = lerpf(body_pitch, -throttle_input * 0.012, clampf(dt * 10.0, 0.0, 1.0))
		sync_world_transform(track)
		return events

	if not finished:
		current_lap_time += dt
		total_race_time += dt
		if speed < -2.0 or (absf(rel_yaw) > 1.04 and absf(speed) > 2.0):
			wrong_way_timer += dt
		else:
			wrong_way_timer = maxf(0.0, wrong_way_timer - dt * 3.5)

	var smp := track.sample_at_s(s)
	var hw := float(smp["half_width"])
	var curv := float(smp["curvature"])
	var bank := float(smp["bank"])
	var slope := float(smp["slope"])
	in_tunnel = float(smp["tunnel"])

	# 1. Surface Classification (Tarmac vs Raised Rumble Kerb vs Coastal Turf Apron)
	var abs_lat := absf(lateral)
	var grip_mult := 1.0
	if abs_lat <= hw - 0.12:
		surface = SURFACE_TARMAC
		grip_mult = 1.0
	elif abs_lat <= hw + TrackData.KERB_WIDTH + 0.15:
		surface = SURFACE_KERB
		grip_mult = minf(1.02, 0.96 + _car_offtrack_resilience * 0.06 + float(upg_chassis) * 0.01)
	else:
		surface = SURFACE_OFFTRACK
		grip_mult = clampf(0.68 + _car_offtrack_resilience * 0.24 + float(upg_chassis) * 0.035, 0.62, 0.96)

	# 2. Smooth Digital-Friendly Steering & Progressive Threshold Brake Envelope
	var steer_rate := (6.4 if absf(steer_input) > absf(steer_filtered) else 10.5) * _steer_rate_mult
	steer_filtered = move_toward(steer_filtered, clampf(steer_input, -1.0, 1.0), steer_rate * dt)

	# A digital trigger takes up the driveline progressively, but lifts quickly.
	var pedal := clampf(throttle_input, 0.0, 1.0)
	throttle_env = move_toward(throttle_env, pedal, dt * (5.0 if pedal > throttle_env else 12.0))
	if brake_input > 0.01:
		brake_env = move_toward(brake_env, brake_input, dt * 7.0)
	else:
		brake_env = move_toward(brake_env, 0.0, dt * 16.0)

	# 3. Longitudinal Powertrain, Gravity Slope, Slipstream & Drift-Nitro Boost
	if boost_timer > 0.0:
		boost_timer = maxf(0.0, boost_timer - dt)
		if boost_timer <= 0.0:
			boost_power = 0.0

	var top_spd := BASE_TOP_SPEED + _top_speed_bonus + slipstream_level * (DRAFT_EXTRA_SPEED + _draft_bonus)
	if boost_timer > 0.0:
		top_spd += (BOOST_EXTRA_SPEED + _nitro_speed_bonus) * boost_power

	var accel := 0.0
	if throttle_env > 0.0 and brake_env < 0.55:
		if speed < -0.35:
			accel += pedal * 29.0 * _brake_mult
		else:
			# Tractive effort tapers in the tall gears. Ease out the last bit
			# of drive near redline so a draft ending doesn't hit a hard brake.
			var ratio := clampf(speed / top_spd, 0.0, 1.03)
			var drive := 9.1 * _torque_mult * (1.0 - 0.36 * ratio * ratio)
			var shift_mult := 0.40 if shift_pop_timer > 0.065 else 1.0
			var limiter := 1.0 - smoothstep(0.99, 1.018, ratio)
			var corner_load := clampf(absf(yaw_rate * speed) / (24.8 * _aero_grip_mult), 0.0, 1.0)
			var traction := grip_mult * (1.0 - 0.21 * corner_load * corner_load)
			accel += throttle_env * drive * shift_mult * limiter * traction

	if boost_timer > 0.0:
		accel += (10.2 + float(upg_nitro) * 0.90) * boost_power

	if brake_env > 0.01:
		if speed > 1.2:
			accel -= brake_env * (19.5 * _brake_mult) * (0.85 + 0.15 * grip_mult)
		else:
			accel -= brake_env * 9.5

	# Aerodynamic drag, engine-braking on lift-off, hill gravity & off-track turf scrub
	var aero_drag := (0.00088 * _drag_mult) * speed * absf(speed)
	var rolling_drag := (0.58 + 1.65 * (1.0 - throttle_env)) * signf(speed) if absf(speed) > 0.2 else 0.0
	var hill_accel := -slope * 9.2
	accel += hill_accel - aero_drag - rolling_drag

	if surface == SURFACE_OFFTRACK and speed > 18.0:
		accel -= (speed - 18.0) * (0.62 * _offtrack_scrub_mult)
	if is_drifting:
		var into_slide := maxf(0.0, steer_filtered * drift_dir)
		accel -= (2.4 + into_slide * 3.8) * clampf(speed / 45.0, 0.3, 1.1)

	var max_clamp_spd := maxf(85.0, BASE_TOP_SPEED + _top_speed_bonus + DRAFT_EXTRA_SPEED + _draft_bonus + (BOOST_EXTRA_SPEED + _nitro_speed_bonus) * 1.15 + 8.0)
	speed = clampf(speed + accel * dt, MAX_REVERSE_SPEED, max_clamp_spd)
	if absf(speed) < 0.18 and throttle_input < 0.02 and brake_env < 0.02:
		speed = 0.0

	# 6-Speed Automatic Gearbox with Upshift/Downshift Hysteresis & True 6th-Gear Redline!
	var prev_gear := gear
	var abs_spd := absf(speed)
	var cur_g := clampi(gear, 1, GEAR_TOP_SPEEDS.size())
	while cur_g < GEAR_TOP_SPEEDS.size() and abs_spd > (GEAR_TOP_SPEEDS[cur_g - 1] * _gear_scale) * 0.945:
		cur_g += 1
	while cur_g > 1 and abs_spd < (GEAR_TOP_SPEEDS[cur_g - 2] * _gear_scale) * 0.805:
		cur_g -= 1
	gear = cur_g
	if gear > prev_gear and speed > 14.0 and _shift_cd <= 0.0:
		shift_pop_timer = 0.14
		_shift_cd = 0.22
		events["upshift"] = true

	var g_lo := 0.0 if gear <= 1 else (GEAR_TOP_SPEEDS[gear - 2] * _gear_scale) * 0.74
	var g_hi := GEAR_TOP_SPEEDS[gear - 1] * _gear_scale
	var gear_frac := clampf((abs_spd - g_lo) / maxf(4.0, g_hi - g_lo), 0.0, 1.045)
	var redline_rpm := base_redline_rpm + float(upg_engine) * 185.0
	var target_rpm := lerpf(3050.0, redline_rpm, gear_frac) if abs_spd > 0.6 else (1500.0 + throttle_input * 2400.0)
	rpm = lerpf(rpm, target_rpm, clampf(dt * 16.0, 0.0, 1.0))

	# 4. Longitudinal Weight Transfer -> Front Turn-In Bite + Controlled Arcade Drift State Machine!
	var front_bite := 1.0 + clampf(body_pitch * 6.0, -0.10, 0.19) # Lift-off / trail-brake shifts load to front tires!

	if not is_drifting:
		# Check Drift Initiation: Drift button OR Brake-Tap while steering at speed >= 26 m/s (94 km/h)
		var wants_drift := (drift_input or brake_env > 0.22) and absf(steer_filtered) > 0.40 and speed > 26.5 and surface != SURFACE_OFFTRACK
		if wants_drift:
			is_drifting = true
			drift_dir = signf(steer_filtered)
			drift_charge = 0.0
			_drift_exit_hold = 0.0
			active_drift_points = 0.0

	var bank_assist_omega := (sin(bank) * 9.81) / maxf(absf(speed), 12.0)

	if is_drifting:
		# Counter-steerable Arcade Power-Slide!
		# steer_into in [-1 (full counter-steer) .. +1 (full lock into corner)]
		var steer_into := steer_filtered * drift_dir
		var target_slip := drift_dir * deg_to_rad(25.5 + steer_into * 12.5)
		drift_slip = lerpf(drift_slip, target_slip, clampf(dt * 7.5, 0.0, 1.0))

		# Base drift arc carves smoothly; steering into drift tightens radius, counter-steering widens exit!
		# The higher-grip cars retain some cornering advantage in a slide.
		var drift_grip := 1.0 + float(upg_aero) * 0.04 + maxf(0.0, _car_grip_mult - 1.05) * 0.6
		var drift_lat_accel := (19.8 + steer_into * 10.6) * grip_mult * drift_grip
		var target_omega := drift_dir * (drift_lat_accel / maxf(speed, 13.0)) + bank_assist_omega
		yaw_rate = lerpf(yaw_rate, target_omega, clampf(dt * 9.0, 0.0, 1.0))

		# Charge 3-Tier Drift-Nitro Gauge & Drift Challenge Score while sliding cleanly on road/kerbs!
		# Anti-snaking: reward carving real corner apexes and penalize straight-line left-right zig-zagging!
		if surface != SURFACE_OFFTRACK and speed > 21.0:
			var is_snake_flip := (_drift_flip_timer > 0.0 and absf(_last_drift_dir) > 0.5 and (drift_dir * _last_drift_dir) < -0.5 and absf(curv) < 0.008)
			var corner_align := curv * drift_dir
			var corner_pts_mult := 0.35
			if corner_align >= 0.0055:
				corner_pts_mult = clampf(1.0 + (corner_align - 0.0055) * 6.5, 1.0, 1.36)
			elif corner_align < -0.003:
				corner_pts_mult = 0.22
			var snake_mult := 0.16 if is_snake_flip else 1.0

			var charge_rate := (0.88 + maxf(0.0, steer_into) * 0.46 + (0.18 if surface == SURFACE_KERB else 0.0)) * _nitro_charge_mult * snake_mult
			drift_charge = minf(3.0, drift_charge + charge_rate * dt)
			var pts_rate := (180.0 + absf(rad_to_deg(drift_slip)) * 8.5) * (1.35 if surface == SURFACE_KERB else 1.0) * corner_pts_mult * snake_mult
			active_drift_points += pts_rate * dt
		elif surface == SURFACE_OFFTRACK:
			drift_charge = maxf(0.0, drift_charge - dt * 1.4)

		# Exit Drift cleanly when driver straightens/counter-steers with throttle, or slows below 18 m/s
		var straightening := (steer_into < -0.58) or (absf(steer_filtered) < 0.20 and not drift_input and brake_env < 0.1)
		if straightening:
			_drift_exit_hold += dt
		else:
			_drift_exit_hold = maxf(0.0, _drift_exit_hold - dt * 2.0)

		if _drift_exit_hold >= 0.17 or speed < 18.0:
			var earned_tier := get_drift_tier()
			if earned_tier > 0 and surface != SURFACE_OFFTRACK and speed >= 18.0:
				var durs: Array[float] = [0.0, 0.78 + _nitro_dur_bonus * 0.55, 1.28 + _nitro_dur_bonus * 0.80, 1.82 + _nitro_dur_bonus]
				var pwrs: Array[float] = [0.0, 0.72, 0.88, 1.05]
				boost_timer = maxf(boost_timer, durs[earned_tier])
				boost_power = maxf(boost_power, pwrs[earned_tier])
				events["boost_release"] = earned_tier
			if active_drift_points >= 25.0:
				drift_score += roundi(active_drift_points * (1.0 + float(earned_tier) * 0.25))
			_last_drift_dir = drift_dir
			_drift_flip_timer = 1.45
			active_drift_points = 0.0
			is_drifting = false
			drift_charge = 0.0
			_drift_exit_hold = 0.0
	else:
		drift_slip = lerpf(drift_slip, steer_filtered * 0.055 * clampf(speed / 50.0, 0.0, 1.0), clampf(dt * 9.5, 0.0, 1.0))
		# Speed-sensitive grip turning radius (Car turn-in agility & Aero downforce scale cornering authority!)
		var low_spd_turn := clampf(absf(speed) / 8.0, 0.0, 1.0) * ((1.95 * _car_steer_mult + float(upg_chassis) * 0.08) / (1.0 + absf(speed) * 0.036))
		var lat_g_cap := (24.8 * _aero_grip_mult * grip_mult * front_bite) / maxf(absf(speed), 11.5)
		var max_omega := minf(low_spd_turn, lat_g_cap)
		var dir_sign := -1.0 if speed < -0.2 else 1.0
		var target_omega_g := steer_filtered * max_omega * dir_sign + (bank_assist_omega if speed > 5.0 else 0.0)
		yaw_rate = lerpf(yaw_rate, target_omega_g, clampf(dt * 9.0, 0.0, 1.0))

	# 5. Frenet Track-Ribbon Integration (Inside Apex = Shorter Arc via `1 - curv * lateral`!)
	var arc_factor := clampf(1.0 - curv * lateral, 0.38, 1.85)
	var ds := (speed * cos(rel_yaw) / arc_factor) * dt
	var d_lat := speed * sin(rel_yaw) * dt

	var prev_s := s
	s = track.wrap_s(s + ds)
	total_distance += ds
	lateral += d_lat
	rel_yaw = clampf(rel_yaw + yaw_rate * dt - curv * ds, -1.22, 1.22)

	# 6. Oriented-Bumper Guardrail Collision & dt-Scaled Rail Scrape Friction (no 120Hz exponential glue!)
	var total_ang := rel_yaw + drift_slip
	var oriented_margin := maxf(1.05, absf(cos(total_ang)) * _car_half_w + absf(sin(total_ang)) * (_car_half_len * 0.78) + 0.14)
	var wall_limit := maxf(1.5, hw + TrackData.APRON_EXTRA - oriented_margin)
	if absf(lateral) > wall_limit:
		var wall_side := signf(lateral)
		lateral = wall_side * wall_limit
		var into_wall := rel_yaw * wall_side
		var impact_sin := absf(sin(maxf(0.0, into_wall)))
		if into_wall > 0.0:
			# One-time normal-component impact momentum loss proportional to collision angle
			if into_wall > 0.045:
				speed *= clampf(1.0 - impact_sin * (0.28 + 0.36 * impact_sin), 0.30, 0.995)
			rel_yaw = -wall_side * (0.028 + impact_sin * 0.14)
		# Continuous frame-rate-independent rail-scrape friction along the barrier
		var pressing_into := 1.15 if (steer_filtered * wall_side > 0.10) else 0.55
		speed = move_toward(speed, 0.0, (9.0 + absf(speed) * 0.16) * pressing_into * dt)
		if is_drifting and into_wall > 0.10:
			is_drifting = false
			drift_charge = 0.0
			active_drift_points = 0.0
		var hit_strength := clampf(impact_sin * (absf(speed) / 38.0) + 0.22, 0.2, 1.0)
		var should_emit_wall := (_wall_sfx_cd <= 0.0) or (hit_strength > wall_hit_impulse + 0.26)
		if hit_strength > wall_hit_impulse:
			wall_hit_impulse = hit_strength
		if should_emit_wall:
			_wall_sfx_cd = 0.30
			events["wall_hit"] = hit_strength

	# 7. Checkpoints & Lap Crossing Validation (Prevents backward start-line exploits!)
	_advance_checkpoints_and_laps(prev_s, s, ds, track, events)

	# 8. Visible 3D Suspension Roll, Brake Dive, Turbo Squat & Counter-Steering Front Wheels!
	var lat_g_est := yaw_rate * speed
	var target_roll := clampf(lat_g_est * 0.0046 * _roll_stiff_mult, -0.115, 0.115)
	body_roll = lerpf(body_roll, target_roll, clampf(dt * 7.2, 0.0, 1.0))

	var target_pitch := clampf(-accel * 0.0026 + wall_hit_impulse * 0.026, -0.045, 0.060)
	body_pitch = lerpf(body_pitch, target_pitch, clampf(dt * 7.5, 0.0, 1.0))

	if surface == SURFACE_KERB and absf(speed) > 8.0:
		kerb_bounce = sin(total_distance * 2.4) * 0.032
	elif surface == SURFACE_OFFTRACK and absf(speed) > 6.5:
		var gravel_amp := 0.026 * (1.0 - _car_offtrack_resilience * 0.42) * clampf(absf(speed) / 36.0, 0.35, 1.0)
		kerb_bounce = (sin(total_distance * 4.3) * 0.58 + cos(total_distance * 7.1) * 0.42) * gravel_amp
	else:
		kerb_bounce = move_toward(kerb_bounce, 0.0, dt * 0.4)

	wheel_spin_angle = fposmod(wheel_spin_angle - (speed / 0.34) * dt, TAU)
	var desired_wheel_steer := -steer_filtered * 0.44
	if is_drifting:
		# Authentic counter-steer wheel angle pointing into the direction of travel!
		desired_wheel_steer = clampf(drift_slip * 0.72 - steer_filtered * 0.22, -0.52, 0.52)
	front_wheel_steer = lerpf(front_wheel_steer, desired_wheel_steer, clampf(dt * 14.0, 0.0, 1.0))

	sync_world_transform(track)
	return events


func _advance_checkpoints_and_laps(prev_s: float, cur_s: float, ds: float, track: TrackData, events: Dictionary) -> void:
	if ds <= 0.0 or finished:
		return
	for cp_i in range(track.sector_splits_s.size()):
		var bit := 1 << cp_i
		if (checkpoints_mask & bit) == 0 and _crossed_forward(prev_s, cur_s, track.sector_splits_s[cp_i], track.total_length):
			checkpoints_mask |= bit
			events["sector_split"] = cp_i

	if checkpoints_mask == 3 and _crossed_forward(prev_s, cur_s, track.start_s, track.total_length):
		last_lap_time = current_lap_time
		if best_lap_time <= 0.0 or last_lap_time < best_lap_time:
			best_lap_time = last_lap_time
		current_lap_time = 0.0
		checkpoints_mask = 0
		lap += 1
		events["lap_completed"] = true


func apply_collision_shift_s(delta_s: float, track: TrackData) -> Dictionary:
	# Keeps `total_distance` 100% locked to `s` and validates sector/finish crossings on bumper pushes!
	var ev := {
		"upshift": false,
		"boost_release": 0,
		"wall_hit": 0.0,
		"lap_completed": false,
		"sector_split": -1,
	}
	var prev_s := s
	s = track.wrap_s(s + delta_s)
	total_distance += delta_s
	_advance_checkpoints_and_laps(prev_s, s, delta_s, track, ev)
	sync_world_transform(track)
	return ev


static func _crossed_forward(prev_s: float, cur_s: float, mark_s: float, track_len: float) -> bool:
	var d_prev := fposmod(mark_s - prev_s, track_len)
	var d_step := fposmod(cur_s - prev_s, track_len)
	return d_step > 0.0 and d_step < track_len * 0.25 and d_prev <= d_step


func sync_world_transform(track: TrackData) -> void:
	var smp := track.sample_at_s(s)
	track_forward = smp["forward"]
	track_right = smp["right"]
	track_normal = smp["normal"]

	var ground_p: Vector3 = (smp["pos"] as Vector3) + track_right * lateral
	world_pos = ground_p + track_normal * maxf(0.0, kerb_bounce)

	# Base track ribbon frame: Forward = -Z (so basis.z = -track_forward), Right = +X, Up = +Y
	var ribbon_basis := Basis(track_right, track_normal, -track_forward).orthonormalized()
	var total_visual_yaw := -(rel_yaw + drift_slip) # negative around +Y turns nose right (+X)!
	world_basis = ribbon_basis * Basis(Vector3.UP, total_visual_yaw)


func snapshot() -> Dictionary:
	return {
		"s": s, "td": total_distance, "lat": lateral, "ry": rel_yaw, "spd": speed,
		"sf": steer_filtered, "be": brake_env, "yr": yaw_rate,
		"throttle": throttle_env, "pitch": body_pitch, "roll": body_roll,
		"shift": shift_pop_timer, "shift_cd": _shift_cd, "wall": wall_hit_impulse,
		"dr": is_drifting, "dd": drift_dir, "ds": drift_slip, "dc": drift_charge,
		"bt": boost_timer, "bp": boost_power, "gear": gear, "rpm": rpm,
		"lap": lap, "cp": checkpoints_mask, "clt": current_lap_time,
		"llt": last_lap_time, "blt": best_lap_time, "trt": total_race_time,
		"fin": finished, "elim": eliminated, "ef": elim_fade, "fpl": finish_place, "dsc": drift_score, "adp": active_drift_points,
		"cmid": car_model_id,
		"upgs": {"engine": upg_engine, "aero": upg_aero, "chassis": upg_chassis, "nitro": upg_nitro},
		"pid": paint_id, "uid": underglow_id,
	}


func restore(data: Dictionary, track: TrackData) -> void:
	if data.has("cmid"):
		apply_car_model(int(data["cmid"]))
	if data.get("upgs") is Dictionary:
		apply_upgrade_levels(data["upgs"], int(data.get("pid", 0)), int(data.get("uid", 0)))
	s = float(data.get("s", s))
	total_distance = float(data.get("td", total_distance))
	lateral = float(data.get("lat", lateral))
	rel_yaw = float(data.get("ry", rel_yaw))
	speed = float(data.get("spd", speed))
	steer_filtered = float(data.get("sf", 0.0))
	brake_env = float(data.get("be", 0.0))
	throttle_env = float(data.get("throttle", 0.0))
	body_pitch = float(data.get("pitch", 0.0))
	body_roll = float(data.get("roll", 0.0))
	shift_pop_timer = float(data.get("shift", 0.0))
	_shift_cd = float(data.get("shift_cd", 0.0))
	wall_hit_impulse = float(data.get("wall", 0.0))
	yaw_rate = float(data.get("yr", 0.0))
	is_drifting = bool(data.get("dr", false))
	drift_dir = float(data.get("dd", 0.0))
	drift_slip = float(data.get("ds", 0.0))
	drift_charge = float(data.get("dc", 0.0))
	boost_timer = float(data.get("bt", 0.0))
	boost_power = float(data.get("bp", 0.0))
	gear = int(data.get("gear", 1))
	rpm = float(data.get("rpm", 1600.0))
	lap = int(data.get("lap", 1))
	checkpoints_mask = int(data.get("cp", 0))
	current_lap_time = float(data.get("clt", 0.0))
	last_lap_time = float(data.get("llt", 0.0))
	best_lap_time = float(data.get("blt", 0.0))
	total_race_time = float(data.get("trt", 0.0))
	finished = bool(data.get("fin", false))
	eliminated = bool(data.get("elim", false))
	elim_fade = float(data.get("ef", 1.0 if eliminated else 0.0))
	finish_place = int(data.get("fpl", 0))
	drift_score = int(data.get("dsc", 0))
	active_drift_points = float(data.get("adp", 0.0))
	sync_world_transform(track)
