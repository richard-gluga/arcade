class_name TestPilot
extends RefCounted

## Deterministic Skilled Test Driver for SOLSTICE GP (Solis Harbor Circuit)
## Exercises real racing lines, overtaking lane shifts, threshold braking, intentional
## power-slide drifting through Turn 1 & Turn 4, and 3-tier Drift-Nitro exit boosts.

static func step_player(sim: RaceSim, enable_drifts: bool = true) -> void:
	var c := sim.player
	if c == null:
		return
	if not sim.race_started:
		# Rev engine on starting grid for crisp launch
		sim.step_tick(0.0, 0.88, 0.0, false)
		return

	var track := sim.track
	var look_near := track.sample_at_s(c.s + maxf(15.0, c.speed * 0.48))
	var look_mid := track.sample_at_s(c.s + maxf(30.0, c.speed * 0.78))
	var look_far := track.sample_at_s(c.s + maxf(48.0, c.speed * 1.12))

	var curv_near := float(look_near["curvature"])
	var curv_mid := float(look_mid["curvature"])
	var curv_far := float(look_far["curvature"])
	var hw := float(look_near["half_width"])

	# 1. Racing Line Target + Clean Overtake Offset around Slower AI Rivals Ahead
	var apex_target := clampf(curv_near * 245.0, -1.0, 1.0) * (hw - 3.2)
	var overtake_bias := 0.0
	for other in sim.cars:
		if other == c or other.eliminated:
			continue
		var ahead_ds := fposmod(other.s - c.s, track.total_length)
		if ahead_ds > 0.4 and ahead_ds < 25.0 and absf(other.lateral - apex_target) < 2.45:
			# Pick the wider open side of the road
			var room_left := other.lateral - (-hw + 1.8)
			var room_right := (hw - 1.8) - other.lateral
			overtake_bias = 3.1 if room_right >= room_left else -3.1
			break

	var target_lat := clampf(apex_target + overtake_bias, -(hw - 1.4), hw - 1.4)
	var lat_err := target_lat - c.lateral

	# 2. Corner Speed Estimation & Threshold Braking (scales with Aero & Engine upgrades!)
	var max_k := maxf(absf(curv_near), maxf(absf(curv_mid) * 0.96, absf(curv_far) * 0.88))
	var safe_spd := 79.0 + c._top_speed_bonus + c._nitro_speed_bonus
	if max_k > 0.0034:
		safe_spd = minf(safe_spd, sqrt((24.6 * c._aero_grip_mult) / max_k))

	var throttle := 1.0
	var brake := 0.0
	var steer := 0.0
	var drift_btn := false

	if c.is_drifting:
		# Modulate steering during power-slide to track the apex cleanly, then straighten on corner exit!
		var desired_yaw := clampf(lat_err * 0.070, -0.45, 0.45) + curv_near * 5.8
		var yaw_err := desired_yaw - c.rel_yaw
		var dir := c.drift_dir
		if curv_near * dir < 0.0045 and (c.get_drift_tier() >= 1 or curv_mid * dir < 0.0 or c.surface == CarPhysics.SURFACE_OFFTRACK):
			# Corner is opening up -> counter-steer / straighten to cash in Drift-Nitro boost!
			steer = -dir * 0.72
			drift_btn = false
			throttle = 1.0
		else:
			# Positive steer_into tightens drift arc; negative widens drift arc
			var steer_into := clampf(yaw_err * dir * 3.2, -0.75, 1.0)
			steer = clampf(dir * steer_into, -1.0, 1.0)
			drift_btn = true
			throttle = 1.0 if c.speed <= safe_spd + 6.0 else 0.35
			if c.speed > safe_spd + 12.0:
				brake = 0.35
	else:
		var desired_yaw_g := clampf(lat_err * 0.082, -0.52, 0.52) + curv_near * 5.5
		steer = clampf((desired_yaw_g - c.rel_yaw) * 2.9, -1.0, 1.0)

		if c.speed > safe_spd + 4.0:
			throttle = 0.0
			brake = clampf((c.speed - safe_spd) * 0.11, 0.22, 0.95)
		elif c.speed > safe_spd:
			throttle = 0.42
			brake = 0.0
		else:
			throttle = 1.0
			brake = 0.0

		# Initiate intentional power-slide drift entering medium/tight bends (Turn 1, Esses, Sunset Hairpin)
		if enable_drifts and absf(curv_near) > 0.014 and c.speed > 28.5 and c.speed < safe_spd + 9.0 and absf(c.lateral) < hw - 0.8:
			var turn_dir := signf(curv_near)
			steer = turn_dir * maxf(0.68, absf(steer))
			drift_btn = true

	sim.step_tick(steer, throttle, brake, drift_btn)
