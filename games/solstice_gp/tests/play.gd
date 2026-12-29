extends SceneTree

## Headless Deterministic Verification Suite for SOLSTICE GP (12-Circuit World Tour)
## Validates all 12 track splines (non-intersection, curvature, elevation, banking, tunnels),
## all 12 bespoke 3D biome mesh & landmark builds, 120Hz vehicle physics, full 3-lap 6-car
## Arcade GP races across ALL 12 CIRCUITS, Time Trial ghosts, 4-race Grand Prix Cup progression,
## Supercar livery selection, FrameBudget scaling, and multi-track atomic save/restore.

const Pilot = preload("res://tests/pilot.gd")

var failures: int = 0
var checks: int = 0


func _initialize() -> void:
	run_all.call_deferred()


func check(cond: bool, label: String) -> void:
	checks += 1
	if not cond:
		failures += 1
		printerr("  [FAIL] %s" % label)


func run_all() -> void:
	print("=== SOLSTICE GP 12-Circuit World Tour Verification Suite ===")
	var art := PixelArt3D.new()
	art.build_shared_assets()

	var all_tracks := _test_all_12_tracks_and_meshes(art)
	var track0: TrackData = all_tracks[0]
	_test_powertrain_and_braking(track0)
	_test_starter_handling(track0)
	_test_weight_transfer_turn_in(track0)
	_test_drift_and_nitro_boost(track0)
	_test_surfaces_and_wall_deflection(track0)
	_test_checkpoint_anti_cheat(track0)
	_test_all_12_tracks_full_gp_races(all_tracks)
	_test_time_trial_ghost(track0)
	_test_upgrade_physics_and_3d_visuals(track0, art)
	await _test_game_lifecycle_cups_and_saves()
	await _test_career_economy_and_garage_shop()
	await _test_gt_career_special_events()
	await _test_car_dealership_8_cars_and_builds(track0, art)
	await _test_console_ready_reviewer_qa_regressions(track0)
	await _test_critical_reviewer_overhaul_regressions(all_tracks, art)

	print("=== Summary: %d/%d checks passed (%d failures) ===" % [checks - failures, checks, failures])
	quit(1 if failures > 0 else 0)


func _test_all_12_tracks_and_meshes(art: PixelArt3D) -> Array[TrackData]:
	print("[1/9] Validating All 12 Circuit Splines, Non-Overlap, Elevation & 3D Biome Meshes...")
	check(TrackCatalog.get_all_tracks().size() == 12, "TrackCatalog defines exactly 12 circuits")
	check(art.car_meshes.size() == CarCatalog.CAR_COUNT and CarCatalog.CAR_COUNT == 8 and art.car_meshes[0].get_surface_count() > 0,
		"8 distinct bespoke 3D Dealership car meshes built")
	check(CarModels3D.build_car_brake_lamp_mesh(0).get_surface_count() > 0 and CarModels3D.build_car_brake_lamp_mesh(7).get_surface_count() > 0,
		"8 bespoke 3D brake-lamp glow meshes built per car architecture")
	check(art.wheel_mesh != null and art.wheel_mesh.get_surface_count() > 0 and art.wheel_mesh_lod != null, "3D alloy wheel mesh + distance LOD built")

	var seen_biomes: Dictionary = {}
	var seen_names: Dictionary = {}
	var tracks: Array[TrackData] = []

	for tid in range(TrackCatalog.TRACK_COUNT):
		var t := TrackData.new(tid)
		tracks.append(t)
		seen_biomes[t.biome] = true
		seen_names[t.track_name] = true

		var g := t.validate_geometry()
		print("  Track %02d %-25s | %-9s | %.2f km | Elev %4.1fm | MaxK %.4f | Overlaps %d" % [
			tid + 1, t.track_name, t.biome, float(g["length"]) / 1000.0, t.elevation_span, float(g["max_curv"]), int(g["overlaps"])
		])
		check(bool(g["ok"]), "Track %02d (%s) geometry valid & zero self-overlaps (got %s)" % [tid + 1, t.track_name, str(g)])
		check(t.elevation_span >= 11.0, "Track %02d (%s) has >= 11m 3D vertical relief (%.1fm)" % [tid + 1, t.track_name, t.elevation_span])
		check(t.brake_apex_s.size() >= 2, "Track %02d (%s) defines >= 2 braking zones" % [tid + 1, t.track_name])

		var built := art.build_track_meshes(t)
		for key in ["road", "barrier", "cliff", "start_decal", "landmarks", "arch", "lamps", "prop_a_mesh", "prop_b_mesh", "lamp_mesh"]:
			var m: ArrayMesh = built.get(key, null)
			check(m != null and m.get_surface_count() > 0, "Track %02d mesh '%s' built with surfaces" % [tid + 1, key])
		for ckey in ["road_chunks", "barrier_chunks", "cliff_chunks"]:
			var carr: Array = built.get(ckey, [])
			check(carr.size() == PixelArt3D.TRACK_CHUNKS and (carr[carr.size() - 1] as ArrayMesh).get_surface_count() > 0,
				"Track %02d spatial '%s' built (%d sectors)" % [tid + 1, ckey, carr.size()])

	check(seen_biomes.size() == 12, "All 12 circuits have 12 unique environment biomes")
	check(seen_names.size() == 12, "All 12 circuits have 12 unique titles")
	return tracks


func _test_powertrain_and_braking(track: TrackData) -> void:
	print("[2/9] 6-Speed Powertrain Acceleration & Threshold Braking...")
	var car := CarPhysics.new()
	car.reset_on_grid(track, 0, 1)
	car.s = track.start_s

	var t_100 := -1.0
	var max_spd := 0.0
	var max_gear := 1
	var saw_upshift := false
	for tick in range(120 * 20):
		car.s = track.start_s
		car.lateral = 0.0
		car.rel_yaw = 0.0
		car.throttle_input = 1.0
		car.brake_input = 0.0
		car.steer_input = 0.0
		var ev := car.step(RaceSim.FIXED_DT, track, true)
		if bool(ev["upshift"]):
			saw_upshift = true
		if t_100 < 0.0 and car.speed >= 27.78:
			t_100 = float(tick + 1) * RaceSim.FIXED_DT
		max_spd = maxf(max_spd, car.speed)
		max_gear = maxi(max_gear, car.gear)

	print("  0-100 km/h: %.2fs | Natural Top Speed: %.1f km/h (Gear %d)" % [t_100, max_spd * 3.6, max_gear])
	check(t_100 > 3.3 and t_100 < 4.2, "Reference car progressive 0-100 km/h launch (%.2fs)" % t_100)
	check(max_gear == 6 and saw_upshift, "Reaches 6th gear with upshift events")
	check(max_spd > 63.0 and max_spd < 70.5, "Natural top speed ~230-250 km/h (got %.1f km/h)" % (max_spd * 3.6))

	car.speed = 56.0
	var max_dive_pitch := 0.0
	var stop_ticks := 0
	for tick in range(120 * 5):
		car.s = track.start_s
		car.throttle_input = 0.0
		car.brake_input = 1.0
		car.step(RaceSim.FIXED_DT, track, true)
		max_dive_pitch = maxf(max_dive_pitch, car.body_pitch)
		if car.speed <= 0.1:
			stop_ticks = tick + 1
			break
	check(stop_ticks > 120 and stop_ticks < 360, "200-0 km/h braking stops in %.2fs" % (float(stop_ticks) * RaceSim.FIXED_DT))
	check(max_dive_pitch > 0.015, "Visible forward suspension nose-dive under braking (%.3f rad)" % max_dive_pitch)


func _test_starter_handling(track: TrackData) -> void:
	var car := CarPhysics.new()
	car.apply_car_model(CarCatalog.STARTER_CAR_ID)
	car.reset_on_grid(track, 0, 1)
	car.throttle_input = 1.0
	var sprint := 0.0
	var near_top := 0.0
	for tick in range(120 * 18):
		car.s = track.start_s
		car.lateral = 0.0
		car.rel_yaw = 0.0
		car.step(RaceSim.FIXED_DT, track, true)
		if tick == 5:
			check(car.throttle_env > 0.0 and car.throttle_env < 0.5, "Digital throttle engages progressively")
			var restored := CarPhysics.new()
			restored.restore(car.snapshot(), track)
			check(restored.throttle_env == car.throttle_env and restored.body_pitch == car.body_pitch,
				"Suspended launch preserves throttle and weight transfer")
		if sprint == 0.0 and car.speed * 3.6 >= 100.0:
			sprint = (tick + 1) * RaceSim.FIXED_DT
		if car.speed >= car.base_top_speed * 0.95:
			near_top = (tick + 1) * RaceSim.FIXED_DT
			break
	print("  Stock #86 to 100 km/h %.2fs, to 95%% of top speed %.2fs" % [sprint, near_top])
	check(sprint > 3.5 and sprint < 4.5, "Stock starter launch stays controllable")
	check(near_top > 11.0 and near_top < 15.0, "Top speed requires a long straight")
	var impact_speeds: Array[float] = []
	for angle in [0.05, 0.72]:
		car.reset_on_grid(track, 0, 1)
		car.speed = 55.0
		car.lateral = float(track.sample_at_s(car.s)["half_width"]) + TrackData.APRON_EXTRA
		car.rel_yaw = angle
		car.step(RaceSim.FIXED_DT, track, true)
		impact_speeds.append(car.speed)
	check(impact_speeds[0] > 50.0 and impact_speeds[1] < 38.0, "A hard impact costs more speed than brushing the rail")


func _test_weight_transfer_turn_in(track: TrackData) -> void:
	print("[3/9] Longitudinal Weight Transfer (Trail-Brake vs Full-Throttle Turn-In)...")
	var car_full := CarPhysics.new()
	car_full.reset_on_grid(track, 0, 1)
	car_full.s = track.start_s
	car_full.speed = 46.0

	var car_trail := CarPhysics.new()
	car_trail.reset_on_grid(track, 0, 1)
	car_trail.s = track.start_s
	car_trail.speed = 46.0

	for _tick in range(42):
		car_full.s = track.start_s
		car_full.steer_input = 0.85
		car_full.throttle_input = 1.0
		car_full.brake_input = 0.0
		car_full.step(RaceSim.FIXED_DT, track, true)

		car_trail.s = track.start_s
		car_trail.steer_input = 0.85
		car_trail.throttle_input = 0.0
		car_trail.brake_input = 0.18
		car_trail.step(RaceSim.FIXED_DT, track, true)

	check(not car_full.is_drifting and not car_trail.is_drifting, "Both comparison cars remained in pure grip regime")
	check(car_trail.rel_yaw > car_full.rel_yaw * 1.08, "Trail-brake/lift-off shifts weight forward for tighter turn-in (%.3f vs %.3f rad)" % [car_trail.rel_yaw, car_full.rel_yaw])


func _test_drift_and_nitro_boost(track: TrackData) -> void:
	print("[4/9] Counter-Steerable Power-Slide Drift & 3-Tier Drift-Nitro Exit Boost...")
	var car_tight := CarPhysics.new()
	car_tight.reset_on_grid(track, 0, 1)
	car_tight.speed = 50.0

	var car_wide := CarPhysics.new()
	car_wide.reset_on_grid(track, 0, 1)
	car_wide.speed = 50.0

	for _t in range(48):
		for c in [car_tight, car_wide]:
			c.s = track.start_s
			c.lateral = 0.0
			c.rel_yaw = 0.0
			c.steer_input = 1.0
			c.throttle_input = 1.0
			c.drift_input = true
			c.step(RaceSim.FIXED_DT, track, true)

	check(car_tight.is_drifting and car_wide.is_drifting, "Power-slide drift initiates cleanly above 95 km/h")
	check(car_tight.drift_slip > deg_to_rad(18.0), "Drift slip angle > 18 deg (got %.1f deg)" % rad_to_deg(car_tight.drift_slip))
	check(car_tight.front_wheel_steer > 0.05, "Front 3D wheels visibly counter-steer into the slide!")

	for _t in range(48):
		car_tight.s = track.start_s; car_tight.lateral = 0.0; car_tight.rel_yaw = 0.0
		car_tight.steer_input = 1.0; car_tight.throttle_input = 1.0; car_tight.drift_input = true
		car_tight.step(RaceSim.FIXED_DT, track, true)

		car_wide.s = track.start_s; car_wide.lateral = 0.0; car_wide.rel_yaw = 0.0
		car_wide.steer_input = -0.35; car_wide.throttle_input = 1.0; car_wide.drift_input = true
		car_wide.step(RaceSim.FIXED_DT, track, true)

	check(car_tight.yaw_rate > car_wide.yaw_rate * 1.25, "Steering vs counter-steering actively modulates drift yaw rate")

	for _t in range(240):
		car_tight.s = track.start_s; car_tight.lateral = 0.0; car_tight.rel_yaw = 0.0
		car_tight.speed = maxf(car_tight.speed, 40.0)
		car_tight.steer_input = 1.0; car_tight.throttle_input = 1.0; car_tight.drift_input = true
		car_tight.step(RaceSim.FIXED_DT, track, true)
		if car_tight.get_drift_tier() == 3:
			break

	check(car_tight.get_drift_tier() == 3, "Charged Tier-3 ULTRA Drift-Nitro gauge")

	var released_tier := 0
	for _t in range(40):
		car_tight.s = track.start_s; car_tight.lateral = 0.0; car_tight.rel_yaw = 0.0
		car_tight.steer_input = 0.0; car_tight.throttle_input = 1.0; car_tight.drift_input = false
		var ev := car_tight.step(RaceSim.FIXED_DT, track, true)
		if int(ev["boost_release"]) > 0:
			released_tier = int(ev["boost_release"])
			break

	check(released_tier == 3 and car_tight.boost_timer > 1.5, "Straightening out releases Tier-3 Drift-Nitro boost!")
	check(car_tight.drift_score > 400, "Drift Trial points banked on clean exit (%d pts)" % car_tight.drift_score)

	car_tight.speed = 66.5
	for _t in range(110):
		car_tight.s = track.start_s; car_tight.lateral = 0.0; car_tight.rel_yaw = 0.0
		car_tight.steer_input = 0.0; car_tight.throttle_input = 1.0; car_tight.drift_input = false
		car_tight.step(RaceSim.FIXED_DT, track, true)
	check(car_tight.speed > 71.5, "Drift-Nitro surges speed past natural 245 km/h redline (reached %.1f km/h)" % (car_tight.speed * 3.6))


func _test_surfaces_and_wall_deflection(track: TrackData) -> void:
	print("[5/9] Rumble Kerb Chatter, Off-Track Scrub & Parallel Guardrail Deflection...")
	var car := CarPhysics.new()
	car.reset_on_grid(track, 0, 1)
	var smp := track.sample_at_s(track.start_s)
	var hw := float(smp["half_width"])

	car.s = track.start_s
	car.lateral = hw + 0.65
	car.speed = 42.0
	var max_kerb_bounce := 0.0
	for _t in range(30):
		car.lateral = hw + 0.65
		car.throttle_input = 1.0
		car.step(RaceSim.FIXED_DT, track, true)
		max_kerb_bounce = maxf(max_kerb_bounce, absf(car.kerb_bounce))
	check(car.surface == CarPhysics.SURFACE_KERB and max_kerb_bounce > 0.01, "Raised rumble kerb produces tactile suspension chatter")

	car.lateral = hw + TrackData.KERB_WIDTH + 1.2
	car.speed = 55.0
	for _t in range(60):
		car.s = track.start_s
		car.lateral = hw + TrackData.KERB_WIDTH + 1.2
		car.throttle_input = 0.5
		car.step(RaceSim.FIXED_DT, track, true)
	check(car.surface == CarPhysics.SURFACE_OFFTRACK and car.speed < 48.0, "Off-track turf apron scrubs excess speed cleanly")

	car.s = track.start_s
	car.lateral = hw + TrackData.APRON_EXTRA - 1.25
	car.rel_yaw = 0.42
	car.speed = 48.0
	var saw_wall_hit := false
	for _t in range(45):
		car.throttle_input = 1.0
		car.steer_input = 0.0
		var ev := car.step(RaceSim.FIXED_DT, track, true)
		if float(ev["wall_hit"]) > 0.1:
			saw_wall_hit = true
	check(saw_wall_hit and car.rel_yaw <= 0.02 and car.speed > 28.0, "Guardrail collision deflects car parallel to wall without sticky trap")


func _test_checkpoint_anti_cheat(track: TrackData) -> void:
	print("[6/9] Sector Checkpoints & Start-Line Anti-Cut Validation...")
	var car := CarPhysics.new()
	car.reset_on_grid(track, 0, 1)
	car.s = track.wrap_s(track.start_s - 4.0)
	car.speed = 35.0
	car.checkpoints_mask = 1 # Missing sector 2!
	for _t in range(40):
		car.throttle_input = 1.0
		car.step(RaceSim.FIXED_DT, track, true)
	check(car.lap == 1, "Crossing start/finish without both sector splits does NOT count a lap")


func _test_all_12_tracks_full_gp_races(all_tracks: Array[TrackData]) -> void:
	print("[7/9] Full 3-Lap 6-Car ARCADE GP Races Across ALL 12 Circuits...")
	var total_ticks := 0
	var t0_usec := Time.get_ticks_usec()

	for tid in range(all_tracks.size()):
		var t := all_tracks[tid]
		var sim := RaceSim.new(t)
		sim.setup_race(RaceSim.Mode.ARCADE_GP, 0.0, [], tid % CarCatalog.CAR_COUNT)

		var max_ticks := 120 * 240
		var boost_count := 0
		for _tick in range(max_ticks):
			Pilot.step_player(sim, true)
			total_ticks += 1
			for ev in sim.frame_events:
				if str(ev.get("type", "")) == "boost":
					boost_count += 1
			sim.frame_events.clear()
			if sim.race_finished:
				break

		var place := sim.get_player_place()
		print("  GP %02d %-25s -> P%d | Race %6.2fs | Best Lap %5.2fs | Boosts %2d | Drift %5d pts" % [
			tid + 1, t.track_name, place, sim.player.total_race_time, sim.player.best_lap_time, boost_count, sim.player.drift_score
		])
		check(sim.race_finished, "Track %02d (%s): Completed all 3 laps in 6-car GP" % [tid + 1, t.track_name])
		check(place >= 1 and place <= 3, "Track %02d (%s): Skilled pilot finishes on podium (P%d)" % [tid + 1, t.track_name, place])
		check(sim.player.best_lap_time > 22.0 and sim.player.best_lap_time < 75.0,
			"Track %02d (%s): Best lap in arcade range (%.2fs)" % [tid + 1, t.track_name, sim.player.best_lap_time])

	var us_per_tick := float(Time.get_ticks_usec() - t0_usec) / float(maxi(1, total_ticks))
	print("  12-Circuit 36-Lap 6-Car Physics Benchmark: %.1f us/tick" % us_per_tick)


func _test_time_trial_ghost(track: TrackData) -> void:
	print("[8/9] TIME TRIAL Ghost Car Recording & Live Playback...")
	var sim := RaceSim.new(track)
	sim.setup_race(RaceSim.Mode.TIME_TRIAL)

	var lap2_ghost_seen := false
	for _tick in range(120 * 115):
		Pilot.step_player(sim, true)
		sim.frame_events.clear()
		if sim.player.lap == 2 and sim.player.current_lap_time > 4.0:
			if sim.ghost_active and sim.ghost_pos.length() > 1.0:
				lap2_ghost_seen = true
				break

	check(sim.best_ghost_frames.size() > 50, "Lap 1 recorded compact 20Hz personal-best ghost (%d samples)" % sim.best_ghost_frames.size())
	check(lap2_ghost_seen, "Lap 2 activates live interpolated 3D ghost car on circuit")


func _test_game_lifecycle_cups_and_saves() -> void:
	print("[9/9] World Tour Circuit Switching, 4-Race Grand Prix Cup, Atomic Save & RG477V Lifecycle...")
	var test_save := "user://solstice_play_test.save"
	if FileAccess.file_exists(test_save):
		DirAccess.remove_absolute(ProjectSettings.globalize_path(test_save))

	var game := SolsticeGame.new()
	game.headless_test = true
	game.save_path = test_save
	root.add_child(game)
	await process_frame
	await process_frame

	game.set_process(false)

	# 1. Test World Tour Selector & Dynamic 3D Scene Switching across Cups + Supercar Picker
	game.open_track_select(false)
	check(game.hud.track_select_open and game.world_view.preview_orbit, "World Tour Circuit Select opens with live 3D preview orbit")
	game.hud.selected_cup = 1
	game.hud.select_row = 0
	game.hud.selected_livery = 2 # #86 ROSSO VELOCE
	game.hud.selected_mode = RaceSim.Mode.GRAND_PRIX_CUP
	game.preview_track_in_selector(game.hud.get_highlighted_track_id())
	check(game.current_track_id == 4 and game.track.biome == "alpine", "Previewing Aurora Cup Slot 0 dynamically loads Track 05 (Valkyrie Alpine Pass)")

	# Launch Aurora Cup (Tracks 4, 5, 6, 7) with Supercar #86 Rosso Veloce!
	game.launch_from_track_select()
	check(not game.hud.track_select_open and not game.world_view.preview_orbit, "Launching Cup closes Circuit Select and enters grid")
	check(game.cup_active and game.cup_id == 1 and game.cup_round == 0 and game.current_track_id == 4, "Aurora Cup starts at Round 1/4 (Track 4)")
	check(game.sim.player.livery_id == 2, "Player drives selected Supercar #86 Rosso Veloce (livery 2)")

	var unique_liveries: Dictionary = {}
	for c in game.sim.cars:
		unique_liveries[c.livery_id] = true
	check(unique_liveries.size() == 6, "All 6 supercars on grid have unique liveries (0..5)")

	# Complete Cup Race 1/4 and verify Championship Standings points!
	for _t in range(120 * 220):
		Pilot.step_player(game.sim, true)
		game._consume_feedback_events()
		if game.sim.race_finished:
			break
	check(game.sim.race_finished, "Completed Aurora Cup Race 1/4")
	var pts_sum := 0
	for k in game.cup_points.keys():
		pts_sum += int(game.cup_points[k])
	check(pts_sum == 26, "Championship points table [10,6,4,3,2,1] awarded cleanly across 6 drivers (sum=%d)" % pts_sum)

	# Advance to Cup Race 2/4 (Track 5: Kyoto Autumn Touge)
	game.advance_cup_race()
	check(game.cup_active and game.cup_round == 1 and game.current_track_id == 5 and game.track.biome == "kyoto",
		"advance_cup_race() progresses to Round 2/4 (Kyoto Autumn Touge)")

	# Advance 450 ticks into Kyoto Turn 1, then test Android APPLICATION_PAUSED atomic mid-cup save & restore!
	for _t in range(450):
		Pilot.step_player(game.sim, true)
		game.sim.frame_events.clear()

	var saved_s := game.sim.player.s
	var saved_spd := game.sim.player.speed
	var saved_pts_total := pts_sum

	game._notification(Node.NOTIFICATION_APPLICATION_PAUSED)
	check(game.hud.paused, "NOTIFICATION_APPLICATION_PAUSED pauses active Cup race immediately")
	check(FileAccess.file_exists(test_save) and not FileAccess.file_exists(test_save + ".tmp"), "Atomic save written cleanly")

	# Switch away to Track 0 & zero state, then cold-reload from atomic save!
	game.switch_track(0)
	game.cup_active = false
	game.cup_points.clear()
	game.sim.player.s = 0.0
	game.sim.player.speed = 0.0

	var resumed := game._load_profile_and_resume()
	var restored_pts := 0
	for k in game.cup_points.keys():
		restored_pts += int(game.cup_points[k])
	check(resumed and game.current_track_id == 5 and game.cup_active and game.cup_round == 1 and restored_pts == saved_pts_total,
		"Cold-boot resume restores exact non-zero Track 5, Aurora Cup Round 2/4 & Championship points")
	check(absf(game.sim.player.s - saved_s) < 0.05 and absf(game.sim.player.speed - saved_spd) < 0.05,
		"Suspended Cup race restores exact mid-corner position & velocity")

	# Verify per-track record isolation (Track 4 has best_lap > 0 while Track 11 is still untouched)
	check(float(game.get_track_record(4).get("best_lap", 0.0)) > 20.0 and float(game.get_track_record(11).get("best_lap", 0.0)) == 0.0,
		"Per-track lap records isolated per circuit in SaveStore")

	# Test Android Back Gesture toggle (NOTIFICATION_WM_GO_BACK_REQUEST)
	game._notification(Node.NOTIFICATION_WM_GO_BACK_REQUEST)
	check(not game.hud.paused, "NOTIFICATION_WM_GO_BACK_REQUEST toggles pause visor closed")
	game._notification(Node.NOTIFICATION_APPLICATION_FOCUS_OUT)
	check(game.hud.paused, "NOTIFICATION_APPLICATION_FOCUS_OUT pauses race safely")

	# Test FrameBudget adaptive downgrade & recovery hysteresis
	var fb := FrameBudget.new()
	fb.auto_enabled = true
	fb.tier = FrameBudget.Tier.HD_960P
	var fake_usec := 1000000
	for _i in range(22):
		fake_usec += 24000
		fb.record_frame(fake_usec, 0.024)
	check(fb.tier > FrameBudget.Tier.HD_960P, "FrameBudget steps down quality tier under sustained >19.5ms overload")

	var dropped_tier := fb.tier
	for _i in range(600):
		fake_usec += 11000
		fb.record_frame(fake_usec, 0.011)
	check(fb.tier < dropped_tier, "FrameBudget recovers quality tier after 6s sustained <13.5ms headroom")

	# Verify Desktop Software-Playtest <-> RG477V Ultra HD switching leaves 100% PBR features intact
	game.apply_quality_override("fast")
	check(game.world_view.quality_tier == FrameBudget.Tier.SW_PLAYTEST and not game.art.mat_road.normal_enabled,
		"SW_PLAYTEST tier disables CPU-heavy normal/clearcoat lobes cleanly")
	game.apply_quality_override("ultra")
	check(game.world_view.quality_tier == FrameBudget.Tier.HD_960P and game.art.mat_road.normal_enabled and game.world_view.sun_light.shadow_enabled,
		"Switching back to ULTRA HD restores 100% PBR normals, clearcoat, shadows & glow")

	game.queue_free()
	await process_frame
	if FileAccess.file_exists(test_save):
		DirAccess.remove_absolute(ProjectSettings.globalize_path(test_save))


func _test_upgrade_physics_and_3d_visuals(track: TrackData, art: PixelArt3D) -> void:
	print("[10/11] Upgraded vs Stock Supercar Performance & 3D Bodykit/Wheel/Paint/Showroom Meshes...")
	var stock := CarPhysics.new()
	stock.reset_on_grid(track, 0, 1)

	var works := CarPhysics.new()
	works.apply_upgrade_levels({"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}, 1, 2)
	works.reset_on_grid(track, 0, 1)

	var t100_stock := -1.0
	var t100_works := -1.0
	var max_stock := 0.0
	var max_works := 0.0
	for tick in range(120 * 20):
		for pair in [[stock, false], [works, true]]:
			var c: CarPhysics = pair[0]
			c.s = track.start_s; c.lateral = 0.0; c.rel_yaw = 0.0
			c.throttle_input = 1.0; c.brake_input = 0.0; c.steer_input = 0.0
			c.step(RaceSim.FIXED_DT, track, true)
		if t100_stock < 0.0 and stock.speed >= 27.78:
			t100_stock = float(tick + 1) * RaceSim.FIXED_DT
		if t100_works < 0.0 and works.speed >= 27.78:
			t100_works = float(tick + 1) * RaceSim.FIXED_DT
		max_stock = maxf(max_stock, stock.speed)
		max_works = maxf(max_works, works.speed)

	print("  Stock 0-100: %.2fs (Top %.1f km/h) vs Works Lv4 0-100: %.2fs (Top %.1f km/h)" % [
		t100_stock, max_stock * 3.6, t100_works, max_works * 3.6
	])
	check(t100_works < t100_stock * 0.84, "Works Engine Lv4 cuts 0-100 km/h sprint substantially (%.2fs vs %.2fs)" % [t100_works, t100_stock])
	check(max_works > max_stock + 8.0, "Works Engine+Aero Lv4 raises natural top speed by >30 km/h (%.1f vs %.1f km/h)" % [max_works * 3.6, max_stock * 3.6])

	# Threshold braking comparison from 58 m/s (209 km/h)
	stock.speed = 58.0; works.speed = 58.0
	var stop_stock := 999; var stop_works := 999
	for tick in range(120 * 4):
		stock.s = track.start_s; stock.throttle_input = 0.0; stock.brake_input = 1.0
		stock.step(RaceSim.FIXED_DT, track, true)
		if stop_stock == 999 and stock.speed <= 0.1:
			stop_stock = tick + 1
		works.s = track.start_s; works.throttle_input = 0.0; works.brake_input = 1.0
		works.step(RaceSim.FIXED_DT, track, true)
		if stop_works == 999 and works.speed <= 0.1:
			stop_works = tick + 1
	check(stop_works < int(float(stop_stock) * 0.86), "Works Carbon-Ceramic Brakes Lv4 stop noticeably shorter (%d vs %d ticks)" % [stop_works, stop_stock])

	# Flying Lap-Time Benchmark on Solis Harbor: Stock PI-500 vs Works PI-948!
	var sim_stock := RaceSim.new(track)
	sim_stock.setup_race(RaceSim.Mode.TIME_TRIAL, 0.0, [], 0, {"engine": 0, "aero": 0, "chassis": 0, "nitro": 0})
	for _t in range(120 * 60):
		Pilot.step_player(sim_stock, true)
		sim_stock.frame_events.clear()
		if sim_stock.player.lap >= 2:
			break

	var sim_works := RaceSim.new(track)
	sim_works.setup_race(RaceSim.Mode.TIME_TRIAL, 0.0, [], 0, {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}, 5, 1)
	for _t in range(120 * 60):
		Pilot.step_player(sim_works, true)
		sim_works.frame_events.clear()
		if sim_works.player.lap >= 2:
			break

	print("  Solis Harbor Lap 1: Stock PI-500 = %.2fs vs Works PI-948 = %.2fs (Delta -%.2fs)" % [
		sim_stock.player.best_lap_time, sim_works.player.best_lap_time,
		sim_stock.player.best_lap_time - sim_works.player.best_lap_time
	])
	check(sim_works.player.best_lap_time < sim_stock.player.best_lap_time - 3.2,
		"Works Lv4 supercar laps Solis Harbor >3.2s faster than stock (%.2fs vs %.2fs)" % [sim_works.player.best_lap_time, sim_stock.player.best_lap_time])

	# Verify 3D Visual Upgrade Meshes, 4 Custom Forged Wheels, 5 Custom Paints & 3D Showroom!
	var cols := CarUpgrades3D.resolve_car_colors(0, 1)
	check(CarUpgrades3D.build_upgrade_kit_mesh(art, 0, 0, 0, 0, 0, cols) == null, "Stock Lv0 produces zero extra kit overhead")
	for lv in range(1, 5):
		var km := CarUpgrades3D.build_upgrade_kit_mesh(art, lv, lv, lv, lv, lv, cols)
		check(km != null and km.get_surface_count() >= 1, "Stage %d 3D bodykit mesh built cleanly (%d surfaces)" % [lv, km.get_surface_count() if km != null else 0])
		var wm := CarUpgrades3D.get_wheel_mesh(art, lv)
		check(wm != null and wm != art.wheel_mesh and wm.get_surface_count() == 2, "Stage %d bespoke 3D forged wheel mesh built" % lv)
	for pid in range(1, CareerData.PAINT_FINISHES.size()):
		var pm := CarUpgrades3D.get_body_material(art, 0, pid)
		check(pm != null and pm != art.car_body_mats[0], "Custom clearcoat paint #%d material generated" % pid)
	var showroom := CarUpgrades3D.build_garage_showroom(art)
	check(showroom.get("root") != null and showroom.get("turntable") != null, "3D Garage Showroom & Rotating Turntable built")
	(showroom["root"] as Node3D).free()


func _test_career_economy_and_garage_shop() -> void:
	print("[11/12] Career GT League Progression, Prize Money, 3D Tuning Shop Purchases & Persistence...")
	var career_save := "user://solstice_career_test.save"
	if FileAccess.file_exists(career_save):
		DirAccess.remove_absolute(ProjectSettings.globalize_path(career_save))

	var game := SolsticeGame.new()
	game.headless_test = true
	game.save_path = career_save
	root.add_child(game)
	await process_frame
	await process_frame
	game.set_process(false)

	# 1. Verify initial Career wallet & 5-League GT Hall unlock gates (Sunday League unlocked, Clubman..Works locked)
	var start_cr := int(game.career["credits"])
	check(start_cr == CareerData.STARTING_CREDITS, "New Career profile starts with %d CR signing bonus" % CareerData.STARTING_CREDITS)
	check(CareerData.is_league_unlocked(game.career, 0) and not CareerData.is_league_unlocked(game.career, 1) and not CareerData.is_league_unlocked(game.career, 4),
		"Sunday League unlocked initially; Clubman..Works Leagues require Career medals")

	# Verify locked Clubman League event blocks launch in Career Mode with clear medal requirement banner
	game.open_track_select(false)
	game.hud.selected_mode = RaceSim.Mode.CAREER
	game.hud.selected_league = 1
	game.hud.select_row = 0
	check(not game.launch_from_track_select() and not game.hud.select_notice.is_empty(),
		"Attempting to launch locked Clubman League event displays medal requirement")

	game.hud.selected_league = 0
	game.hud.select_row = 1
	game.hud.select_row = 8
	check(game.hud.get_highlighted_career_event_id() == 1 and game.hud.get_highlighted_track_id() == 3,
		"Race button retains the chosen event and preview track")
	game.hud.selected_mode = RaceSim.Mode.ARCADE_GP
	game.hud.selected_cup = 2
	game.hud.select_row = 0
	game.hud.select_row = 5
	check(game.hud.get_highlighted_track_id() == 8, "Changing machines retains free-play circuit")

	# 2. Win both Sunday Cups (Event 0 Harbor Breeze & Event 1 Lagoon Sprint) to earn Credits & unlock Clubman League!
	for ev_id in [0, 1]:
		game.start_career_event(ev_id)
		check(game.sim.total_laps == 2, "Sunday Cup Event %d uses breezy 2-lap GT Sunday Cup format" % ev_id)
		if ev_id == 0:
			check(game.sim.cars[0].ai_pace > 0.96, "Sunday Cup leader runs close to full pace")
		for _t in range(120 * 160):
			Pilot.step_player(game.sim, true)
			game._consume_feedback_events()
			if game.sim.race_finished:
				break
		check(game.sim.race_finished and game.sim.get_player_place() == 1 and int(game.last_payout.get("total_cr", 0)) >= 4200,
			"Sunday Cup Event %02d won Gold (+%d CR)" % [ev_id + 1, int(game.last_payout.get("total_cr", 0))])

	var earned_wallet := int(game.career["credits"])
	print("  Wallet after 2 Sunday Cup Wins: %s (Clubman League Unlocked: %s)" % [
		CareerData.format_credits(earned_wallet), str(CareerData.is_league_unlocked(game.career, 1))
	])
	check(earned_wallet > start_cr + 12000, "Earned >12,000 CR from two Sunday Cup Golds + medal/drift/record bonuses")
	check(CareerData.is_league_unlocked(game.career, 1), "Winning 2 Career Medals unlocks League 2 (Clubman & Street)!")

	# 3. Enter 3D Tuning Shop & Buy Engine Lv1, Aero Lv1, Chassis Lv1, Nitro Lv1 + Custom Clearcoat Paint!
	game.open_garage("results")
	check(game.hud.garage_open and game.world_view.garage_mode, "3D Tuning Shop opens & activates 3D Showroom Turntable")

	for row_idx in range(4):
		game.hud.garage_row = row_idx
		game._sync_garage_preview_car()
		var bought := game.purchase_or_equip_garage_row()
		check(bought, "Purchased Stage-1 upgrade on row %d (%s)" % [row_idx, CareerData.UPGRADE_KEYS[row_idx]])

	# Buy Custom Metallic Clearcoat Paint #1 (Midnight Wangan Purple)
	game.hud.garage_row = 4
	game.hud.preview_paint_id = 1
	check(game.purchase_or_equip_garage_row() and int(game.career["paint_id"]) == 1,
		"Purchased & equipped Custom Metallic Clearcoat Paint #1 (Midnight Wangan Purple)")

	var post_shop_cr := int(game.career["credits"])
	check(post_shop_cr < earned_wallet - 10000, "Credits deducted accurately in Tuning Shop (%d -> %d CR)" % [earned_wallet, post_shop_cr])

	# Close Garage & launch Clubman Street 620 Regulation Cup (Event 4, PI 612 <= MAX PI 620)!
	game.close_garage()
	game.start_career_event(4)
	check(game.sim.player.upg_engine == 1 and game.sim.player.upg_aero == 1 and game.sim.player.upg_chassis == 1 and game.sim.player.upg_nitro == 1 and game.sim.player.paint_id == 1,
		"Player car on Clubman Street 620 grid equips all purchased Stage-1 upgrades & custom paint (PI 612 <= 620)")
	check(game.sim.cars[0].upg_aero >= 1 and game.sim.cars[0].upg_engine >= 1,
		"Clubman Career AI rivals equip tuned Street Stage-1 upgrades")

	# Verify 3D WorldView rig reflects visible kit, lowered stance, widened forged wheels & neon underglow!
	var p_rig: Dictionary = game.world_view.car_rigs[game.world_view.car_rigs.size() - 1]
	check((p_rig["kit"] as MeshInstance3D).visible and (p_rig["underglow"] as MeshInstance3D).visible,
		"Player 3D car rig displays attached 3D upgrade bodykit AND glowing asphalt underglow")
	var stock_track_x := float(CarCatalog.get_car(game.sim.player.livery_id)["track_front_x"])
	check((p_rig["pivot"] as Node3D).position.y < 0.315 and ((p_rig["wheels"] as Array)[1] as MeshInstance3D).position.x > stock_track_x + 0.005,
		"Player 3D car rig visibly lowers coilover stance & widens forged wheel track")

	# 4. Atomic Save & Cold-Boot Persistence of Career Wallet, Upgrades, Paint & GT Event Medals
	game.commit_save(false)
	game.career = CareerData.make_default_state()
	game._load_profile_and_resume()
	check(int(game.career["credits"]) == post_shop_cr and int((game.career["equipped_levels"] as Dictionary)["engine"]) == 1 and int(game.career["paint_id"]) == 1 and CareerData.is_league_unlocked(game.career, 1),
		"Cold-boot reload restores exact Career wallet, upgrades, custom paint & Clubman League unlock")

	game.queue_free()
	await process_frame
	if FileAccess.file_exists(career_save):
		DirAccess.remove_absolute(ProjectSettings.globalize_path(career_save))


func _test_gt_career_special_events() -> void:
	print("[12/12] Gran Turismo Career Leagues, Special Race Formats, Regulations & Championships...")
	check(CareerData.LEAGUES.size() == 5 and CareerData.CAREER_EVENTS.size() == 20,
		"CareerData defines 5 GT Leagues and 20 Signature Career Events")

	var seen_formats: Dictionary = {}
	var seen_slugs: Dictionary = {}
	var seen_tracks: Dictionary = {}
	for i in range(CareerData.TOTAL_EVENTS):
		var ev := CareerData.get_event(i)
		check(int(ev["id"]) == i and int(ev["league"]) == i / 4, "Event %02d ID & League index aligned" % i)
		seen_formats[int(ev["format"])] = true
		seen_slugs[str(ev["slug"])] = true
		seen_tracks[int(ev["track_id"])] = true
		if ev.get("series_tracks") is Array:
			for stv in (ev["series_tracks"] as Array):
				seen_tracks[int(stv)] = true
	check(seen_formats.size() == 9, "All 9 Gran Turismo EventFormat types represented across the 20 events (got %d)" % seen_formats.size())
	check(seen_slugs.size() == 20, "All 20 Career Events have unique slugs")
	check(seen_tracks.size() == 12, "All 12 World Tour circuits featured in GT Career Events")

	var gt_save := "user://solstice_gt_events_test.save"
	if FileAccess.file_exists(gt_save):
		DirAccess.remove_absolute(ProjectSettings.globalize_path(gt_save))

	var game := SolsticeGame.new()
	game.headless_test = true
	game.save_path = gt_save
	root.add_child(game)
	await process_frame
	await process_frame
	game.set_process(false)

	# 1. Test Hard Upgrade Regulation Block (Twin-Turbo Cup requires Engine Lv 2+)
	for eid in range(13):
		(game.career["event_medals"] as Dictionary)[str(eid)] = 1
	game.open_track_select(false)
	game.hud.selected_mode = RaceSim.Mode.CAREER
	game.hud.selected_league = 3 # Pro GT & Turbo
	game.hud.select_row = 0      # Event 12: Twin-Turbo Sports Cup (req engine >= 2)
	check(not game.launch_from_track_select() and game._pending_autofit_event_id == -1,
		"Stock Lv0 car blocked from Twin-Turbo Sports Cup (requires Engine Stage 2+ purchase)")

	# 2. Test One-Make Dealership Ownership Block -> Dealership Purchase -> 1-Button Auto-Switch (Event 10: Festival Italia Raggio Cup, #84 Synth Raggio V12)
	game.hud.selected_league = 2
	game.hud.select_row = 2 # Event 10: Festival Italia Raggio Cup (req_livery = 5, #84 Synth Raggio V12)
	check(not game.launch_from_track_select() and game._pending_autofit_event_id == -1,
		"Unowned One-Make exotic (#84 Synth Raggio V12) blocks launch & directs player to Car Dealership")

	# Buy #76 Kamata Solis (car 2), #84 Synth Raggio V12 (car 5), and #40 Rosso Corsa F88 (car 6) in Dealership!
	game.career["credits"] = 180000
	game.open_dealership("select")
	for buy_cid in [2, 5, 6]:
		game.hud.dealership_index = buy_cid
		check(game.purchase_or_select_dealership_car(), "Purchased Dealership Car #%d (%s)" % [buy_cid, str(CarCatalog.get_car(buy_cid)["name"])])
	game.close_dealership()
	CareerData.select_active_car(game.career, 5)
	game.career["owned_levels"] = {"engine": 3, "aero": 3, "chassis": 3, "nitro": 3}
	game.career["equipped_levels"] = {"engine": 2, "aero": 2, "chassis": 2, "nitro": 2}
	CareerData.select_active_car(game.career, 2) # Currently active in Garage: #76 Kamata Solis GT (not #84 Synth Raggio V12!)
	game.prefs["livery_id"] = 2
	game.hud.selected_livery = 2
	game.open_track_select(false)
	game.hud.selected_mode = RaceSim.Mode.CAREER
	game.hud.selected_league = 2
	game.hud.select_row = 2 # Event 10: Festival Italia Raggio Cup (req_livery = 5)
	check(not game.launch_from_track_select() and game._pending_autofit_event_id == 10,
		"First [A] on owned One-Make car prompts 1-button Auto-Switch to #84 Synth Raggio V12")
	check(game.launch_from_track_select() and game.sim.player.livery_id == 5 and int(game.career["active_car_id"]) == 5,
		"Second [A] Auto-Switches active Garage car to #84 Synth Raggio V12 and launches Festival Italia One-Make")
	var all_raggio := (game.sim.cars.size() == 6)
	var distinct_paints: Dictionary = {}
	for c in game.sim.cars:
		if c.livery_id != 5:
			all_raggio = false
		distinct_paints[c.paint_id] = true
	check(all_raggio and distinct_paints.size() >= 5,
		"One-Make grid spawns 6 identical #84 Synth Raggio V12 supercars in distinct metallic clearcoats")

	# 3. Test Street PI Cap Auto-Restrictor on #76 Kamata Solis GT (Event 4: Street 620 Regulation Cup while at Works PI 920)
	CareerData.select_active_car(game.career, 2)
	game.prefs["livery_id"] = 2
	game.career["owned_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
	game.career["equipped_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
	game.open_track_select(false)
	game.hud.selected_mode = RaceSim.Mode.CAREER
	game.hud.selected_league = 1
	game.hud.select_row = 0 # Event 4: MAX PI 620
	check(not game.launch_from_track_select() and game._pending_autofit_event_id == 4,
		"Works PI 920 car triggers Max-PI 620 regulation restrictor prompt")
	check(game.launch_from_track_select(), "Second [A] Auto-Detunes equipped stages to <= PI 620 while keeping Stage-4 ownership")
	var detuned_pi := int(CareerData.compute_stats(game.get_equipped_upgrades(), int(game.career["active_car_id"]))["pi"])
	check(detuned_pi <= 620 and int((game.career["owned_levels"] as Dictionary)["engine"]) == 4,
		"Auto-Restrictor brought PI to %d (<= 620) without losing owned Stage-4 parts" % detuned_pi)

	# 4. B-License Super-Lap Time Attack (Event 3: Amalfi Cliffside GP, MAX PI 580) -> GOLD Trophy!
	game.career["equipped_levels"] = {"engine": 1, "aero": 1, "chassis": 0, "nitro": 0} # PI 558 <= 580
	game.start_career_event(3)
	check(game.sim.cars.size() == 1 and game.sim.is_solo_format() and game.sim.uses_ghost_car() and game.sim.total_laps == 2,
		"B-License Super-Lap launches solo 2-lap Time Attack with Ghost")
	for _t in range(120 * 110):
		Pilot.step_player(game.sim, true)
		game._consume_feedback_events()
		if game.sim.race_finished:
			break
	print("  B-License Amalfi Super-Lap: Best %.2fs (Gold <= %.2fs) -> Medal %s" % [
		game.sim.player.best_lap_time, game.sim.target_medals[0], CareerData.medal_label(game.sim.get_player_place())
	])
	check(game.sim.race_finished and game.sim.get_player_place() == 1,
		"B-License Super-Lap beaten for GOLD Trophy (%.2fs <= %.2fs)" % [game.sim.player.best_lap_time, game.sim.target_medals[0]])

	# 5. Kyoto Touge Drift GP (Event 6: 2-Lap Drift Showdown) -> GOLD Trophy!
	game.career["equipped_levels"] = {"engine": 2, "aero": 2, "chassis": 2, "nitro": 2}
	game.start_career_event(6)
	for _t in range(120 * 120):
		Pilot.step_player(game.sim, true)
		game._consume_feedback_events()
		if game.sim.race_finished:
			break
	print("  Kyoto Touge Drift GP: %d PTS (Gold >= %.0f PTS) -> Medal %s" % [
		game.sim.player.drift_score, game.sim.target_medals[0], CareerData.medal_label(game.sim.get_player_place())
	])
	check(game.sim.race_finished and game.sim.get_player_place() == 1,
		"Kyoto Touge Drift GP beaten for GOLD Trophy (%d pts)" % game.sim.player.drift_score)

	# 6. Driving Mission: Rolling-Start Overtake Challenge (Event 5: Route 86 Overtake @ 145 km/h)
	game.career["equipped_levels"] = {"engine": 2, "aero": 2, "chassis": 2, "nitro": 2}
	game.start_career_event(5)
	check(game.sim.player.speed > 38.0 and game.sim.get_player_place() == 6 and game.sim.get_overtakes_completed() == 0,
		"Rolling-Start Overtake begins at 145 km/h in P6 behind 5 staggered cars (+24..155m ahead)")
	for _t in range(120 * 130):
		Pilot.step_player(game.sim, true)
		game._consume_feedback_events()
		if game.sim.race_finished:
			break
	print("  Route 86 Overtake Mission: Passed %d/5 cars -> P%d (%.2fs)" % [
		game.sim.get_overtakes_completed(), game.sim.get_player_place(), game.sim.player.total_race_time
	])
	check(game.sim.race_finished and game.sim.get_player_place() == 1 and game.sim.get_overtakes_completed() == 5,
		"Overtake Driving Mission: Passed all 5 staggered rivals within 2 sprint laps!")

	# 7. 1v1 Rival Boss Showdown (Event 8: 1v1 Wangan Midnight King on Neo-Bay Expressway)
	game.career["equipped_levels"] = {"engine": 3, "aero": 3, "chassis": 3, "nitro": 3}
	game.start_career_event(8)
	check(game.sim.cars.size() == 2 and game.sim.boss_name == "MIDNIGHT KING" and game.sim.cars[0].paint_id == 1,
		"1v1 Touge/Wangan Duel spawns 2-car head-to-head grid vs #01 MIDNIGHT KING")
	for _t in range(120 * 165):
		Pilot.step_player(game.sim, true)
		game._consume_feedback_events()
		if game.sim.race_finished:
			break
	print("  1v1 Wangan Midnight King: P%d / 2 | Gap %.2fs" % [game.sim.get_player_place(), game.sim.get_duel_gap_seconds()])
	check(game.sim.race_finished and game.sim.get_player_place() == 1,
		"Defeated 1v1 Boss 'MIDNIGHT KING' on Neo-Bay Expressway!")

	# 8. Knockout Eliminator (Event 9: Caldera Knockout Sprint — both Player-KO and Full Survivor Win!)
	# 8a. Stationary player in P6 gets knocked out cleanly on first 17.5s timer expiry:
	game.start_career_event(9)
	for _t in range(120 * 24):
		game.sim.step_tick(0.0, 0.0, 1.0, false)
		game._consume_feedback_events()
		if game.sim.race_finished:
			break
	check(game.sim.race_finished and game.sim.player.eliminated and game.sim.get_player_place() == 6,
		"Knockout Eliminator: Stationary P6 car is eliminated at 17.5s KO timer")

	# 8b. Skilled driver climbs out of the KO zone and wins Caldera Knockout Sprint:
	game.start_career_event(9)
	for _t in range(120 * 175):
		Pilot.step_player(game.sim, true)
		game._consume_feedback_events()
		if game.sim.race_finished:
			break
	var ko_victims := 0
	for c in game.sim.cars:
		if c.eliminated:
			ko_victims += 1
	print("  Caldera Knockout Sprint: P%d | Rivals Knocked Out: %d/5" % [game.sim.get_player_place(), ko_victims])
	check(game.sim.race_finished and not game.sim.player.eliminated and game.sim.get_player_place() == 1 and ko_victims >= 4,
		"Knockout Eliminator: Outlasted knocked-out rivals (%d KOs) to win 1ST!" % ko_victims)

	# 9. 5-Lap Works Grand Endurance in Dealership Homologation Supercar (#40 Rosso Corsa F88, Works PI 1130)
	CareerData.select_active_car(game.career, 6)
	game.prefs["livery_id"] = 6
	game.career["owned_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
	game.career["equipped_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
	game.start_career_event(18)
	check(game.sim.total_laps == 5 and game.sim.player.livery_id == 6, "Helios Grand Endurance configures 5-lap marathon in #40 Rosso Corsa F88")
	for _t in range(120 * 260):
		Pilot.step_player(game.sim, true)
		game._consume_feedback_events()
		if game.sim.race_finished:
			break
	print("  Helios 5-Lap Endurance: P%d | Total %.2fs | Earned +%s" % [
		game.sim.get_player_place(), game.sim.player.total_race_time, CareerData.format_credits(int(game.last_payout.get("total_cr", 0)))
	])
	check(game.sim.race_finished and game.sim.get_player_place() <= 2 and int(game.last_payout.get("base_cr", 0)) >= 18000,
		"Completed 5-Lap Helios Grand Endurance on podium with endurance purse")

	# 10. Multi-Race Career GT Championship Series (Event 7: Sunset Clubman Series, 3 Races x 2 Laps, MAX PI 680)
	CareerData.select_active_car(game.career, 2)
	game.prefs["livery_id"] = 2
	(game.career["event_medals"] as Dictionary).erase("7")
	game.career["equipped_levels"] = {"engine": 2, "aero": 2, "chassis": 2, "nitro": 0} # PI 668 <= 680
	game.start_career_event(7)
	check(game.career_series_active and game.get_series_total_rounds() == 3 and game.current_track_id == 0,
		"Sunset Clubman Series starts Round 1/3 on Solis Harbor")
	for round_idx in range(3):
		for _t in range(120 * 150):
			Pilot.step_player(game.sim, true)
			game._consume_feedback_events()
			if game.sim.race_finished:
				break
		check(game.sim.race_finished, "Completed Career GT Championship Round %d/3" % (round_idx + 1))
		if round_idx < 2:
			game.advance_career_stage()
			check(game.career_series_active and game.career_series_round == round_idx + 1,
				"Advanced Career GT Championship to Round %d/3" % (round_idx + 2))
	print("  Sunset Clubman 3-Race Series Finale: Rank #%d | Series Bonus +%s | Total Finale Payout +%s" % [
		game.get_player_cup_rank(),
		CareerData.format_credits(int(game.last_payout.get("series_cr", 0))),
		CareerData.format_credits(int(game.last_payout.get("total_cr", 0)))
	])
	check(game.get_player_cup_rank() == 1 and int(game.last_payout.get("series_cr", 0)) == 9000 and CareerData.get_event_best_place(game.career, 7) == 1,
		"Won 3-Race Sunset Clubman Championship with +9,000 CR Series Cup Bonus & Gold Trophy!")

	game.queue_free()
	await process_frame
	if FileAccess.file_exists(gt_save):
		DirAccess.remove_absolute(ProjectSettings.globalize_path(gt_save))


func _test_car_dealership_8_cars_and_builds(track: TrackData, art: PixelArt3D) -> void:
	print("[13/13] 3D Car Dealership, 8 Unique Car Architectures, Per-Car Physics & Garage Build Isolation...")
	check(CarCatalog.CARS.size() == 8, "CarCatalog defines 8 Dealership machines across ascending price points")

	# 1. Verify strictly ascending price ladder (0 CR -> 95,000 CR) & Base PI progression, PLUS 8 truly unique 3D meshes!
	var prev_price := -1
	var prev_pi := 0
	var mesh_signatures: Dictionary = {}
	for cid in range(CarCatalog.CAR_COUNT):
		var c := CarCatalog.get_car(cid)
		var price := int(c["price"])
		var base_pi := int(c["base_pi"])
		check(price > prev_price and base_pi > prev_pi,
			"Car #%d (%s) ascends cleanly in price (%d CR) & Base PI (%d)" % [cid, str(c["name"]), price, base_pi])
		prev_price = price
		prev_pi = base_pi

		var m: ArrayMesh = art.car_meshes[cid]
		var aabb := m.get_aabb()
		var total_verts := 0
		for s_idx in range(m.get_surface_count()):
			var arr := m.surface_get_arrays(s_idx)
			total_verts += (arr[Mesh.ARRAY_VERTEX] as PackedVector3Array).size()
		var sig := "%d_%.2f_%.2f_%.2f" % [total_verts, aabb.size.x, aabb.size.y, aabb.size.z]
		mesh_signatures[sig] = true
		print("  Car #%d %-22s | %6d CR | PI %3d | %-3s | %4d verts | AABB %.2fx%.2fx%.2fm" % [
			cid, str(c["name"]), price, base_pi, str(c["drivetrain"]), total_verts, aabb.size.x, aabb.size.y, aabb.size.z
		])
		check(total_verts >= 600 and aabb.size.x > 1.55 and aabb.size.z > 3.60,
			"Car #%d (%s) high-polygon 3D body built (%d verts)" % [cid, str(c["name"]), total_verts])

		# Verify custom-anchored Stage-4 upgrade kit (2 surfaces: carbon/metallic kit + HDR emissive LEDs) & clearcoat build cleanly!
		var cols := CarUpgrades3D.resolve_car_colors(cid, 1)
		var kit_m := CarUpgrades3D.build_upgrade_kit_mesh(art, 4, 4, 4, 4, 2, cols, cid)
		check(kit_m != null and kit_m.get_surface_count() == 2,
			"Car #%d (%s) custom-fitted Stage-4 3D bodykit built cleanly" % [cid, str(c["name"])])
		var custom_mat := CarUpgrades3D.get_body_material(art, cid, 2)
		check(custom_mat != null, "Car #%d bespoke procedural clearcoat livery generated" % cid)

	check(mesh_signatures.size() == 8, "All 8 Dealership 3D car models have 8 completely distinct geometries & dimensions (zero cloned hulls!)")

	var d_showroom := CarModels3D.build_dealership_showroom(art)
	check(d_showroom.get("root") != null and d_showroom.get("turntable") != null,
		"3D Luxury Auto Dealership Showroom & Champagne-Gold Pedestal built")
	(d_showroom["root"] as Node3D).free()

	# 2. Verify Authentic Per-Car 120Hz Physics Signatures:
	#    - #86 Hachiroku (0 CR FR Touge) vs #14 Stratos Delta (6,500 CR Group-B AWD off-track resilience!)
	#    - #55 Thunder V8 (19,000 CR Muscle torque vs heavier turn-in) vs #01 Solstice 787XLM (95,000 CR Group-C prototype!)
	var car_86 := CarPhysics.new()
	car_86.apply_car_model(0)
	car_86.reset_on_grid(track, 0, 1)

	var car_awd := CarPhysics.new()
	car_awd.apply_car_model(1)
	car_awd.reset_on_grid(track, 0, 1)

	var car_v8 := CarPhysics.new()
	car_v8.apply_car_model(3)
	car_v8.reset_on_grid(track, 0, 1)

	var car_lm := CarPhysics.new()
	car_lm.apply_car_model(7)
	car_lm.reset_on_grid(track, 0, 1)

	for _tick in range(120 * 20):
		for c in [car_86, car_awd, car_v8, car_lm]:
			c.s = track.start_s; c.lateral = 0.0; c.rel_yaw = 0.0
			c.throttle_input = 1.0; c.brake_input = 0.0; c.steer_input = 0.0
			c.step(RaceSim.FIXED_DT, track, true)

	print("  Stock Top Speeds -> #86 Hachiroku: %.1f km/h | #14 Delta AWD: %.1f km/h | #55 Thunder V8: %.1f km/h | #01 787XLM: %.1f km/h" % [
		car_86.speed * 3.6, car_awd.speed * 3.6, car_v8.speed * 3.6, car_lm.speed * 3.6
	])
	check(car_86.speed < car_awd.speed and car_awd.speed < car_v8.speed and car_v8.speed < car_lm.speed - 6.0,
		"Stock natural top speeds scale monotonically across Dealership tiers (%.1f -> %.1f km/h)" % [car_86.speed * 3.6, car_lm.speed * 3.6])
	check(car_lm.speed * 3.6 > 282.0, "#01 Solstice 787XLM reaches >282 km/h stock top speed (%.1f km/h)" % (car_lm.speed * 3.6))

	# Test Group-B AWD Off-Track Resilience (#14 Stratos Delta vs #86 Hachiroku FR on dirt apron!)
	var smp := track.sample_at_s(track.start_s)
	var dirt_lat := float(smp["half_width"]) + TrackData.KERB_WIDTH + 1.25
	car_86.speed = 54.0; car_awd.speed = 54.0
	for _t in range(75):
		for c in [car_86, car_awd]:
			c.s = track.start_s; c.lateral = dirt_lat; c.rel_yaw = 0.0
			c.throttle_input = 0.75; c.brake_input = 0.0; c.steer_input = 0.0
			c.step(RaceSim.FIXED_DT, track, true)
	check(car_awd.speed > car_86.speed + 3.2,
		"#14 Stratos Delta AWD retains significantly more speed off-track than FR coupe (%.1f vs %.1f km/h)" % [car_awd.speed * 3.6, car_86.speed * 3.6])

	# Test Agile Hairpin Turn-In (#86 Hachiroku featherweight 940 kg FR vs #55 Thunder V8 heavy muscle at 65 km/h hairpin apex)
	car_86.reset_on_grid(track, 0, 1); car_86.s = track.start_s; car_86.speed = 18.0
	car_v8.reset_on_grid(track, 0, 1); car_v8.s = track.start_s; car_v8.speed = 18.0
	for _t in range(36):
		for c in [car_86, car_v8]:
			c.s = track.start_s; c.steer_input = 0.85; c.throttle_input = 0.35; c.brake_input = 0.0
			c.step(RaceSim.FIXED_DT, track, true)
	check(car_86.rel_yaw > car_v8.rel_yaw * 1.15,
		"#86 Hachiroku rotates noticeably sharper at hairpin turn-in than heavy #55 Thunder V8 (%.3f vs %.3f rad)" % [car_86.rel_yaw, car_v8.rel_yaw])

	# Flying Lap Benchmark on Solis Harbor (2 Laps so Lap 2 crosses start/finish at full flying speed!):
	# Stock Starter #86 Hachiroku (0 CR) vs Stock Flagship #01 Solstice 787XLM (95,000 CR)
	var sim_starter := RaceSim.new(track)
	sim_starter.setup_race(RaceSim.Mode.TIME_TRIAL, 0.0, [], 0)
	for _t in range(120 * 110):
		Pilot.step_player(sim_starter, true)
		sim_starter.frame_events.clear()
		if sim_starter.player.lap >= 3:
			break

	var sim_hyper := RaceSim.new(track)
	sim_hyper.setup_race(RaceSim.Mode.TIME_TRIAL, 0.0, [], 7)
	for _t in range(120 * 110):
		Pilot.step_player(sim_hyper, true)
		sim_hyper.frame_events.clear()
		if sim_hyper.player.lap >= 3:
			break

	print("  Solis Harbor Flying Lap -> #86 Hachiroku (0 CR): %.2fs vs #01 Solstice 787XLM (95,000 CR): %.2fs (Delta -%.2fs)" % [
		sim_starter.player.best_lap_time, sim_hyper.player.best_lap_time,
		sim_starter.player.best_lap_time - sim_hyper.player.best_lap_time
	])
	check(sim_hyper.player.best_lap_time < sim_starter.player.best_lap_time - 4.0,
		"Flagship #01 Solstice 787XLM laps Solis Harbor >4.0s faster stock than starter #86 Hachiroku")

	# 3. Interactive 3D Dealership Flow, Credit Checks, Independent Per-Car Tuning Builds & v5 Save Persistence
	var dealer_save := "user://solstice_dealership_test.save"
	if FileAccess.file_exists(dealer_save):
		DirAccess.remove_absolute(ProjectSettings.globalize_path(dealer_save))

	var game := SolsticeGame.new()
	game.headless_test = true
	game.save_path = dealer_save
	root.add_child(game)
	await process_frame
	await process_frame
	game.set_process(false)

	check(int(game.career["active_car_id"]) == 0 and CareerData.get_owned_car_ids(game.career).size() == 1,
		"Fresh Career owns starter #86 Hachiroku GT-Apex (car 0)")

	# Upgrade starter #86 Hachiroku to Stage-2 Engine & Custom Paint #1
	game.career["credits"] = 45000
	game.open_garage("select")
	game.hud.garage_row = 0
	check(game.purchase_or_equip_garage_row() and game.purchase_or_equip_garage_row(),
		"Upgraded #86 Hachiroku Engine to Stage 2")
	game.hud.garage_row = 4
	game.hud.preview_paint_id = 1
	check(game.purchase_or_equip_garage_row(), "Painted #86 Hachiroku in Midnight Wangan Purple")
	game.close_garage()

	# Enter 3D Auto Dealership Showroom!
	game.open_dealership("select")
	check(game.hud.dealership_open and game.world_view.dealership_mode,
		"open_dealership() activates 3D Luxury Dealership Showroom & Champagne-Gold Pedestal")

	# Verify insufficient credits blocks 95,000 CR #01 Solstice 787XLM cleanly
	game.hud.dealership_index = 7
	game._sync_dealership_preview_car()
	check(not game.purchase_or_select_dealership_car() and not CareerData.is_car_owned(game.career, 7),
		"Insufficient credits cleanly blocks 95,000 CR #01 Solstice 787XLM purchase")

	# Buy #32 Skyline Apex GT-X (28,000 CR, car_id = 4) -> auto-equips as active car with fresh stock Lv0 build!
	var cr_before_buy := int(game.career["credits"])
	game.hud.dealership_index = 4
	game._sync_dealership_preview_car()
	check(game.purchase_or_select_dealership_car(), "Purchased #32 Skyline Apex GT-X (28,000 CR) in 3D Dealership")
	check(int(game.career["credits"]) == cr_before_buy - 28000 and int(game.career["active_car_id"]) == 4,
		"Dealership deducts exact 28,000 CR & sets #32 Skyline Apex GT-X as active Garage machine")
	check(int((game.career["equipped_levels"] as Dictionary)["engine"]) == 0 and int(game.career["paint_id"]) == 0,
		"Newly purchased #32 Skyline Apex GT-X starts with clean independent stock Lv0 build")

	# Cycle back to #86 Hachiroku in Garage and verify its Stage-2 Engine & Midnight Purple paint were preserved!
	game.close_dealership()
	game.cycle_owned_garage_car(-1)
	check(int(game.career["active_car_id"]) == 0 and int((game.career["equipped_levels"] as Dictionary)["engine"]) == 2 and int(game.career["paint_id"]) == 1,
		"Switching back to #86 Hachiroku restores its independent Stage-2 Engine & Midnight Purple build")
	game.cycle_owned_garage_car(1)
	check(int(game.career["active_car_id"]) == 4 and int((game.career["equipped_levels"] as Dictionary)["engine"]) == 0,
		"Cycling forward returns to #32 Skyline Apex GT-X stock build")

	# Cold-boot v5 Save Persistence of Owned Dealership Fleet & Per-Car Builds
	game.commit_save(false)
	game.career = CareerData.make_default_state()
	game._load_profile_and_resume()
	check(CareerData.is_car_owned(game.career, 0) and CareerData.is_car_owned(game.career, 4) and int(game.career["active_car_id"]) == 4,
		"v5 atomic save restores owned Dealership fleet [0, 4] & active #32 Skyline Apex GT-X")
	var saved_86_build := CareerData.get_car_build(game.career, 0)
	check(int((saved_86_build["equipped_levels"] as Dictionary)["engine"]) == 2 and int(saved_86_build["paint_id"]) == 1,
		"v5 atomic save preserves independent per-car Tuning Shop builds across cold reboot")

	game.queue_free()
	await process_frame
	if FileAccess.file_exists(dealer_save):
		DirAccess.remove_absolute(ProjectSettings.globalize_path(dealer_save))


func _test_console_ready_reviewer_qa_regressions(track: TrackData) -> void:
	print("[14/14] Console-Ready Reviewer QA Regression Suite (All 12 Audit Fixes)...")
	InputSetup.configure()

	# 1. Adaptive Keyboard vs RG477V Nintendo vs Xbox Prompts & Conflict-Free Keyboard Hotkeys
	InputSetup.using_joypad = false
	check(InputSetup.glyph("confirm", false) == "[ENTER]" and InputSetup.glyph("cancel", false) == "[ESC]" and InputSetup.glyph("garage", false) == "[X]" and InputSetup.glyph("dealer", false) == "[Y]",
		"Keyboard mode displays accurate [ENTER]/[ESC]/[X]/[Y] prompts")
	InputSetup.using_joypad = true
	check(InputSetup.glyph("confirm", true) == "[B]" and InputSetup.glyph("cancel", true) == "[A]" and InputSetup.glyph("garage", true) == "[Y]" and InputSetup.glyph("dealer", true) == "[X]",
		"RG477V Nintendo layout displays physical [B]/[A]/[Y]/[X] diamond prompts")
	check(InputSetup.glyph("confirm", false) == "[A]" and InputSetup.glyph("cancel", false) == "[B]",
		"Xbox layout displays [A]/[B]/[X]/[Y] prompts")

	var key_x := InputEventKey.new(); key_x.physical_keycode = KEY_X
	var key_y := InputEventKey.new(); key_y.physical_keycode = KEY_Y
	var key_b := InputEventKey.new(); key_b.physical_keycode = KEY_B
	check(InputMap.event_is_action(key_x, "menu_garage") and not InputMap.event_is_action(key_x, "menu_cancel"),
		"Keyboard [X] opens Tuning Shop without colliding with menu_cancel")
	check(InputMap.event_is_action(key_y, "menu_dealership") and InputMap.event_is_action(key_b, "menu_cancel") and not InputMap.event_is_action(key_b, "menu_dealership"),
		"Keyboard [Y] opens Dealership and [B]/[ESC] cleanly exits")

	# 2. Bumper Collision `total_distance` Synchronization, Checkpoint-Safe Finish Push & Cooldown
	var sim_col := RaceSim.new(track)
	sim_col.setup_race(RaceSim.Mode.ARCADE_GP, 0.0, [], 2)
	sim_col.race_started = true
	sim_col.countdown = 0.0
	for idx in range(1, 5):
		sim_col.cars[idx].s = track.wrap_s(track.start_s + 500.0 + float(idx) * 35.0)
		sim_col.cars[idx].total_distance = 500.0 + float(idx) * 35.0
	var ai0 := sim_col.cars[0]
	var pl := sim_col.player
	ai0.s = track.wrap_s(track.start_s + 30.0); ai0.total_distance = 30.0; ai0.lateral = 0.0; ai0.speed = 55.0
	pl.s = track.wrap_s(track.start_s + 33.0); pl.total_distance = 33.0; pl.lateral = 0.0; pl.speed = 38.0
	var bump_cnt := 0
	for _t in range(120 * 2):
		# Keep both pinned in center lane to stress-test repeated longitudinal bumper pushes
		ai0.lateral = 0.0; pl.lateral = 0.0
		sim_col.step_tick(0.0, 0.35, 0.0, false)
		for ev in sim_col.frame_events:
			if str(ev.get("type", "")) == "car_bump":
				bump_cnt += 1
		sim_col.frame_events.clear()
	var s_lead := fposmod(pl.s - ai0.s + track.total_length * 0.5, track.total_length) - track.total_length * 0.5
	var td_lead := pl.total_distance - ai0.total_distance
	check(absf(s_lead - td_lead) < 0.02, "Bumper collisions keep total_distance 100%% synced with s (delta=%.4fm)" % absf(s_lead - td_lead))
	check(bump_cnt <= 10, "car_bump audio/haptic events rate-limited cleanly (%d in 2s)" % bump_cnt)

	# Verify rear-end collision pushing car across start/finish line with both sector splits STILL counts the lap!
	pl.lap = 1
	pl.checkpoints_mask = 3
	pl.s = track.wrap_s(track.start_s - 0.20)
	pl.total_distance = -0.20
	var ev_push := pl.apply_collision_shift_s(0.65, track)
	check(bool(ev_push["lap_completed"]) and pl.lap == 2,
		"Bumper push across start/finish line with checkpoints_mask==3 increments lap cleanly")

	# 3. Anti-Snaking Curvature Gate & Fast Reverse Recovery + Wrong-Way Alert
	var c_snake := CarPhysics.new()
	c_snake.apply_car_model(0)
	c_snake.reset_on_grid(track, 0, 1)
	c_snake.s = track.start_s; c_snake.speed = 45.0
	var s_dir := 1.0
	var s_phase := 0
	for _t in range(120 * 12):
		# Pin onto synthetic 0-curvature straightaway to test worst-case straight-line zig-zagging
		c_snake.s = track.start_s
		c_snake.throttle_input = 1.0
		if not c_snake.is_drifting and s_phase == 0:
			c_snake.steer_input = s_dir; c_snake.drift_input = true
		elif c_snake.is_drifting:
			if c_snake.get_drift_tier() >= 1 and absf(c_snake.lateral) > 3.2:
				s_phase = 1; c_snake.steer_input = -c_snake.drift_dir; c_snake.drift_input = false
			else:
				c_snake.steer_input = c_snake.drift_dir * 0.6; c_snake.drift_input = true
		else:
			c_snake.steer_input = -c_snake.rel_yaw * 2.5; c_snake.drift_input = false
			if absf(c_snake.rel_yaw) < 0.08:
				s_phase = 0; s_dir = -s_dir
		c_snake.step(RaceSim.FIXED_DT, track, true)
	print("  Anti-Snaking 12s Straightaway Drift Score: %d PTS (was 3692 PTS before fix)" % c_snake.drift_score)
	check(c_snake.drift_score < 1200, "Straight-line snaking penalized (<1200 pts in 12s vs 3400 Gold target, got %d)" % c_snake.drift_score)

	var c_rev := CarPhysics.new()
	c_rev.reset_on_grid(track, 0, 1)
	c_rev.speed = -9.0
	for _t in range(60):
		c_rev.s = track.start_s; c_rev.throttle_input = 0.0; c_rev.brake_input = 1.0
		c_rev.step(RaceSim.FIXED_DT, track, true)
	check(c_rev.wrong_way_timer > 0.35, "Sustained reverse travel activates wrong-way/reverse HUD warning timer")
	var recov_ticks := 999
	for tick in range(90):
		c_rev.s = track.start_s; c_rev.throttle_input = 1.0; c_rev.brake_input = 0.0
		c_rev.step(RaceSim.FIXED_DT, track, true)
		if c_rev.speed >= 0.0:
			recov_ticks = tick + 1
			break
	check(recov_ticks <= 55, "Reverse -> Full Throttle stops backward motion in %.2fs (<0.46s)" % (float(recov_ticks) * RaceSim.FIXED_DT))

	# 4. AI Slipstream Overtaking Lane-Change Verification
	var t_cyber := TrackData.new(1) # Neo-Bay straight
	var sim_ov := RaceSim.new(t_cyber)
	sim_ov.setup_race(RaceSim.Mode.ARCADE_GP, 0.0, [], 2)
	sim_ov.race_started = true; sim_ov.countdown = 0.0
	for idx in range(1, 5):
		sim_ov.cars[idx].s = t_cyber.wrap_s(t_cyber.start_s + 600.0 + float(idx) * 30.0)
	var chaser := sim_ov.cars[0]
	var slow_p := sim_ov.player
	chaser.s = t_cyber.wrap_s(t_cyber.start_s - 22.0); chaser.lateral = 0.0; chaser.ai_preferred_lane = 0.0; chaser.ai_lane_offset = 0.0; chaser.speed = 58.0
	slow_p.s = t_cyber.wrap_s(t_cyber.start_s - 6.0); slow_p.lateral = 0.0; slow_p.speed = 24.0
	var max_pass_lat := 0.0
	for _t in range(135):
		slow_p.lateral = 0.0
		sim_ov.step_tick(0.0, 0.25, 0.0, false)
		max_pass_lat = maxf(max_pass_lat, absf(chaser.lateral))
		sim_ov.frame_events.clear()
	check(max_pass_lat > 1.35, "AI rival pulls laterally out of slipstream to overtake slower player (lat=%.2fm)" % max_pass_lat)

	# 5. Per-Car Unobstructed Hood Camera Anchors & Dynamic Per-Car Tuning Shop Copy
	for cid in range(CarCatalog.CAR_COUNT):
		var cspec := CarCatalog.get_car(cid)
		check(cspec.has("hood_cam") and (cspec["hood_cam"] is Vector3), "Car #%d defines bespoke Hood Cam anchor" % cid)
		var st4 := CareerData.compute_stats({"engine": 4, "aero": 0, "chassis": 0, "nitro": 0}, cid)
		var dcp := CareerData.get_dynamic_upgrade_copy(cid, "engine", 4)
		check(str(dcp["perf"]).begins_with("%d KM/H" % int(st4["top_kmh"])),
			"Car #%d Stage-4 Engine card speed matches Dyno (%d KM/H) 1:1" % [cid, int(st4["top_kmh"])])
	check((CarCatalog.get_car(3)["hood_cam"] as Vector3).z <= -1.60,
		"#55 Thunder V8 Hood Cam sits cleanly ahead of z=-1.54 supercharger blower scoop")

	# 6. Mid-Race Pause Regulation Lock, Non-Destructive Auto-Restrictor, Entrant Championship Scoring,
	#    Pause Race-Abort Guard, Safe Results Mode Switch, and Menu/Results Engine Silence + Showroom Rev
	var qa_save := "user://solstice_qa_test.save"
	if FileAccess.file_exists(qa_save):
		DirAccess.remove_absolute(ProjectSettings.globalize_path(qa_save))

	var game := SolsticeGame.new()
	game.headless_test = true
	game.save_path = qa_save
	root.add_child(game)
	await process_frame
	await process_frame
	game.set_process(false)

	game.career["credits"] = 250000
	for eid in range(20):
		(game.career["event_medals"] as Dictionary)[str(eid)] = 1
	game.open_dealership("select")
	for buy_cid in [2, 4, 7]:
		game.hud.dealership_index = buy_cid
		game.purchase_or_select_dealership_car()
	game.close_dealership()

	# 6a. Non-Destructive Auto-Restrictor -> Auto-Restores Full Works Power on Open Events!
	CareerData.select_active_car(game.career, 2) # #76 Kamata Solis
	game.prefs["mode"] = RaceSim.Mode.CAREER
	game.prefs["livery_id"] = 2
	game.career["owned_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
	game.career["equipped_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
	CareerData.sync_active_build_to_garage(game.career)
	game.open_track_select(false)
	game.hud.selected_mode = RaceSim.Mode.CAREER
	game.hud.selected_league = 1
	game.hud.select_row = 0 # Event 4: Street 620 (MAX PI 620)
	check(not game.launch_from_track_select() and game.launch_from_track_select(),
		"Auto-Restrictor launches Street 620 Cup from Works PI 920 build")
	var restricted_pi := int(CareerData.compute_stats(game.get_equipped_upgrades(), 2)["pi"])
	check(restricted_pi <= 620, "Active race runs restricted PI %d <= 620" % restricted_pi)

	# Attempt Mid-Race Pause Cheat: try re-equipping Stage-4 Works OR switching to #01 Solstice 787XLM from Pause!
	game.set_paused(true)
	game.open_garage("pause")
	game.career["equipped_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
	game.close_garage()
	var live_race_pi := int(CareerData.compute_stats({
		"engine": game.sim.player.upg_engine, "aero": game.sim.player.upg_aero,
		"chassis": game.sim.player.upg_chassis, "nitro": game.sim.player.upg_nitro
	}, game.sim.player.livery_id)["pi"])
	check(live_race_pi <= 620 and not game.hud.pause_notice.is_empty(),
		"Mid-race Pause -> Garage blocks illegal PI > 620 upgrade on active Street 620 car (live PI=%d)" % live_race_pi)

	game.open_dealership("pause")
	game.hud.dealership_index = 7 # #01 Solstice 787XLM (PI 825 > 620!)
	game.purchase_or_select_dealership_car()
	game.close_dealership()
	check(game.sim.player.livery_id == 2,
		"Mid-race Pause -> Dealership blocks swapping into illegal #01 Solstice 787XLM during Street 620 Cup")

	# Now switch back to #76 Kamata Solis and enter Open-Entry Event 9 (Caldera Knockout) -> Auto-Restores Full PI 920!
	CareerData.select_active_car(game.career, 2)
	game.start_career_event(9)
	var restored_open_pi := int(CareerData.compute_stats(game.get_equipped_upgrades(), 2)["pi"])
	check(restored_open_pi == 920 and game.sim.player.upg_engine == 4,
		"Entering unrestricted Open Event automatically restores full Works PI 920 power!")

	# 6b. Pause Left/Right on Row 4 & Row 5 Never Aborts an Active Race!
	for _t in range(120):
		Pilot.step_player(game.sim, true)
		game.sim.frame_events.clear()
	var dist_before := game.sim.player.total_distance
	game.set_paused(true)
	game.hud.pause_index = 4
	game.activate_pause_option(1, true)
	game.hud.pause_index = 5
	game.activate_pause_option(1, true)
	check(game.hud.paused and absf(game.sim.player.total_distance - dist_before) < 0.01 and game.sim.career_event_id == 9,
		"Left/Right on Pause Rows 4 & 5 previews mode safely without aborting active race")

	# 6c. Entrant-Keyed Championship Standings Survive Mid-Series Car Swaps With Exactly 6 Rows!
	CareerData.select_active_car(game.career, 0) # #86 Hachiroku tuned to Clubman PI 630 (<= 680)
	game.career["owned_levels"] = {"engine": 2, "aero": 2, "chassis": 2, "nitro": 2}
	game.career["equipped_levels"] = {"engine": 2, "aero": 2, "chassis": 2, "nitro": 2}
	CareerData.sync_active_build_to_garage(game.career)
	game.start_career_event(7) # Sunset Clubman 3-Race Series
	var r1_rival_liv := game.series_rival_liveries[0]
	for _t in range(120 * 150):
		Pilot.step_player(game.sim, true)
		game._consume_feedback_events()
		if game.sim.race_finished:
			break
	var r1_pts := game.get_player_cup_points()
	# Swap player into the exact car model that AI Rival #1 was driving (`r1_rival_liv`)!
	CareerData.unlock_and_select_car(game.career, r1_rival_liv)
	game.advance_career_stage()
	var standings := game.get_sorted_cup_standings()
	check(standings.size() == 6 and game.get_player_cup_points() == r1_pts and r1_pts == 10,
		"Entrant-keyed Championship Standings keep 6 rows & preserve player's 10 pts even when swapping into a rival's car model")

	# 6d. Free-Play Results `SWITCH MODE` Cycles Without Mutating Finished `sim.mode` + Audio Menu Silence
	game.start_new_event(RaceSim.Mode.TIME_TRIAL, 0)
	game.sim.player.finished = true
	game.sim.race_finished = true
	game.hud.results_next_mode = game.sim.mode
	game.hud.results_index = 4
	for _i in range(5):
		game.activate_results_option(1, true)
		check(game.sim.mode == RaceSim.Mode.TIME_TRIAL,
			"Cycling Results SWITCH MODE through CAREER does not mutate finished sim.mode")

	game.audio.update_from_car(game.sim.player, false, true)
	check(game.audio.suppress_engine, "Post-race Results & Menus silence continuous engine drone cleanly")
	game.audio.trigger_event({"type": "purchase_car", "pitch": 0.72})
	check(game.audio._rev_burst_timer > 0.75 and absf(game.audio._rev_burst_pitch - 0.72) < 0.01,
		"Showroom purchase triggers pitched per-car dynamic engine rev sweep")

	game.queue_free()
	await process_frame
	if FileAccess.file_exists(qa_save):
		DirAccess.remove_absolute(ProjectSettings.globalize_path(qa_save))


func _test_critical_reviewer_overhaul_regressions(all_tracks: Array[TrackData], art: PixelArt3D) -> void:
	print("[15/15] Critical Reviewer Overhaul Regression Suite (Physics, 3D Kits, AI, UX & Audio)...")
	var track0: TrackData = all_tracks[0]

	# 1. All 8 Cars Reach >=95% Advertised Redline RPM in 6th Gear + Zero Shift-Boundary Hysteresis Spam
	for cid in range(CarCatalog.CAR_COUNT):
		var c := CarPhysics.new()
		c.apply_car_model(cid)
		c.reset_on_grid(track0, 0, 1)
		for _t in range(120 * 16):
			c.s = track0.start_s; c.lateral = 0.0; c.rel_yaw = 0.0
			c.throttle_input = 1.0; c.brake_input = 0.0; c.steer_input = 0.0
			c.step(RaceSim.FIXED_DT, track0, true)
		var rpm_ratio := c.rpm / maxf(1.0, c.base_redline_rpm)
		check(c.gear == 6 and rpm_ratio >= 0.95,
			"Car #%d reaches 6th-gear redline band (%.0f / %.0f RPM = %.1f%%)" % [cid, c.rpm, c.base_redline_rpm, rpm_ratio * 100.0])

	var c_hyst := CarPhysics.new()
	c_hyst.apply_car_model(2)
	c_hyst.reset_on_grid(track0, 0, 1)
	c_hyst.gear = 4
	var boundary_spd := CarPhysics.GEAR_TOP_SPEEDS[3] * 0.945
	var spam_upshifts := 0
	for tick in range(120):
		c_hyst.s = track0.start_s; c_hyst.lateral = 0.0; c_hyst.rel_yaw = 0.0
		c_hyst.speed = boundary_spd + sin(float(tick) * 0.65) * 0.25
		c_hyst.throttle_input = 0.65
		var ev_h := c_hyst.step(RaceSim.FIXED_DT, track0, true)
		if bool(ev_h["upshift"]):
			spam_upshifts += 1
		c_hyst.speed = boundary_spd + sin(float(tick) * 0.65) * 0.25
	check(spam_upshifts <= 1, "Gearbox hysteresis + shift cooldown prevents boundary upshift spam (%d in 1.0s)" % spam_upshifts)

	# Full Stage-4 Works #01 787XLM + Tier-3 Nitro + Slipstream Headroom (>350 km/h uncapped!)
	var c_hyper := CarPhysics.new()
	c_hyper.apply_car_model(7)
	c_hyper.apply_upgrade_levels({"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}, 0, 0)
	c_hyper.reset_on_grid(track0, 0, 1)
	c_hyper.speed = 88.0
	c_hyper.boost_timer = 2.2
	c_hyper.boost_power = 1.0
	c_hyper.slipstream_level = 1.0
	for _t in range(140):
		c_hyper.s = track0.start_s; c_hyper.lateral = 0.0; c_hyper.rel_yaw = 0.0
		c_hyper.throttle_input = 1.0
		c_hyper.step(RaceSim.FIXED_DT, track0, true)
	check(c_hyper.speed * 3.6 > 350.0,
		"Works #01 787XLM + Nitro + Draft surges past 350 km/h without artificial speed ceiling (%.1f km/h)" % (c_hyper.speed * 3.6))

	# 2. Shallow 1.7-deg High-Speed Guardrail Brush Retains >200 km/h (No 120Hz Wall-Glue!)
	var c_brush := CarPhysics.new()
	c_brush.apply_car_model(2)
	c_brush.reset_on_grid(track0, 0, 1)
	var hw0 := float(track0.sample_at_s(track0.start_s)["half_width"])
	c_brush.s = track0.start_s
	c_brush.lateral = hw0 + TrackData.APRON_EXTRA - 0.95
	c_brush.rel_yaw = 0.030 # ~1.7 degrees shallow brush
	c_brush.speed = 65.0    # 234 km/h
	for _t in range(30):    # 250 ms scrape
		c_brush.s = track0.start_s
		c_brush.throttle_input = 1.0
		c_brush.steer_input = 0.15 # Lightly pressing toward barrier
		c_brush.step(RaceSim.FIXED_DT, track0, true)
	print("  250ms 1.7-deg Wall Brush @ 234 km/h -> %.1f km/h (was 52.0 km/h before fix)" % (c_brush.speed * 3.6))
	check(c_brush.speed * 3.6 > 200.0,
		"250ms shallow guardrail brush at 234 km/h retains >200 km/h momentum (%.1f km/h)" % (c_brush.speed * 3.6))

	# 3. Removable Factory Wing Meshes (`car_wing_meshes`) & Flying-Start Time Trial + Mid-Lap Ghost Snapshot
	check(art.car_wing_meshes.size() == CarCatalog.CAR_COUNT and art.car_wing_meshes[6].get_surface_count() > 0 and art.car_wing_meshes[7].get_surface_count() > 0,
		"Separate removable factory rear-wing meshes built for clean Stage-4 Bi-Wing replacement")

	var sim_fly := RaceSim.new(track0)
	sim_fly.setup_race(RaceSim.Mode.TIME_TRIAL, 0.0, [], 2)
	check(sim_fly.rolling_start_kmh >= 165.0 and sim_fly.player.speed * 3.6 >= 165.0,
		"Time Trial launches with rolling flying start (%.0f km/h)" % (sim_fly.player.speed * 3.6))
	for _t in range(120 * 16):
		Pilot.step_player(sim_fly, true)
		sim_fly.frame_events.clear()
	var snap_mid_tt := sim_fly.snapshot()
	var pre_ghost_cnt := sim_fly._cur_lap_ghost.size()
	var sim_resumed_tt := RaceSim.new(track0)
	check(sim_resumed_tt.restore(snap_mid_tt, 0.0, []) and sim_resumed_tt._cur_lap_ghost.size() == pre_ghost_cnt and pre_ghost_cnt > 40,
		"Mid-lap Time Trial snapshot/restore preserves in-progress 20Hz ghost recording (%d samples)" % pre_ghost_cnt)
	for _t in range(120 * 40):
		Pilot.step_player(sim_resumed_tt, true)
		sim_resumed_tt.frame_events.clear()
		if sim_resumed_tt.player.lap >= 2:
			break
	check(sim_resumed_tt.best_ghost_frames.size() > pre_ghost_cnt,
		"Completing resumed Time Trial lap saves full personal-best ghost (%d frames)" % sim_resumed_tt.best_ghost_frames.size())

	# 4. Track-Adaptive AI Hairpin Drifting on Previously-Dead Low-Curvature Circuit (Track 04: Alpine Pass, peak_k=0.0366)
	var t_alpine: TrackData = all_tracks[4]
	var sim_alp := RaceSim.new(t_alpine)
	sim_alp.setup_race(RaceSim.Mode.ARCADE_GP, 0.0, [], 2)
	var ai_drifted_alpine := false
	for _t in range(120 * 45):
		Pilot.step_player(sim_alp, true)
		sim_alp.frame_events.clear()
		for c in sim_alp.cars:
			if not c.is_player and c.is_drifting:
				ai_drifted_alpine = true
				break
		if ai_drifted_alpine:
			break
	check(ai_drifted_alpine, "Track-adaptive curvature gate enables AI power-slides on Valkyrie Alpine Pass")

	# 5. Eliminator Off-Track Apron Pull-Off & Retirement Fade + Post-Race 6-Car Classification Table
	var sim_ko := RaceSim.new(all_tracks[6])
	sim_ko.setup_race(RaceSim.Mode.CAREER, 0.0, [], 4, {"engine": 2, "aero": 2, "chassis": 2, "nitro": 2}, 0, 0, 9)
	var ko_car: CarPhysics = null
	for _t in range(120 * 35):
		Pilot.step_player(sim_ko, true)
		sim_ko.frame_events.clear()
		if ko_car == null:
			for c in sim_ko.cars:
				if not c.is_player and c.eliminated:
					ko_car = c
					break
		elif ko_car.elim_fade >= 0.99:
			break
	var ko_hw := float(all_tracks[6].sample_at_s(ko_car.s)["half_width"]) if ko_car != null else 10.0
	check(ko_car != null and absf(ko_car.lateral) > ko_hw + TrackData.KERB_WIDTH + 1.0 and ko_car.elim_fade >= 0.99,
		"Eliminated AI pulls off-track clear of apex kerb (lat=%.2fm > %.2fm) & fades out cleanly" % [
			absf(ko_car.lateral) if ko_car != null else 0.0, ko_hw + TrackData.KERB_WIDTH
		])

	var cls_rows := sim_alp.get_results_classification()
	check(cls_rows.size() == 6 and not str(cls_rows[0]["time_or_gap"]).begins_with("+") and str(cls_rows[1]["time_or_gap"]).begins_with("+"),
		"Post-Race classification returns all 6 ordered entrants with winner time & +X.XXS split gaps")

	# 6. Upgrade-Scaled Free-Play AI + Non-Compounding AI Difficulty Toggle + RG477V Nintendo Prompts
	var sim_fp_works := RaceSim.new(track0)
	sim_fp_works.setup_race(RaceSim.Mode.ARCADE_GP, 0.0, [], 6, {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}, 0, 0, -1, [], 1)
	check(sim_fp_works.cars[0].upg_engine == 4 and sim_fp_works.cars[0].upg_aero == 4,
		"Free-Play Arcade GP scales lead AI rivals to match player's Stage-4 Works build")
	var pace_arc := sim_fp_works.cars[0].ai_pace
	sim_fp_works.set_ai_difficulty(0)
	var pace_nov := sim_fp_works.cars[0].ai_pace
	sim_fp_works.set_ai_difficulty(2)
	var pace_pro := sim_fp_works.cars[0].ai_pace
	sim_fp_works.set_ai_difficulty(1)
	check(pace_nov < pace_arc and pace_pro > pace_arc and absf(sim_fp_works.cars[0].ai_pace - pace_arc) < 0.0001,
		"AI Difficulty scales pace monotonically (Novice %.3f < Arcade %.3f < Pro %.3f) without compounding" % [pace_nov, pace_arc, pace_pro])

	InputSetup.using_joypad = true
	var c_test := CareerData.make_default_state()
	var chk_onemake_nin := CareerData.check_event_regulation(10, c_test, 0, true) # Needs unowned #84 Raggio in Dealership
	var chk_upg_nin := CareerData.check_event_regulation(12, c_test, 0, true)     # Needs Engine Lv2+ in Tuning Shop
	(c_test["owned_levels"] as Dictionary)["engine"] = 4
	(c_test["equipped_levels"] as Dictionary)["engine"] = 4
	(c_test["owned_levels"] as Dictionary)["aero"] = 4
	(c_test["equipped_levels"] as Dictionary)["aero"] = 4
	CareerData.sync_active_build_to_garage(c_test)
	var chk_cap_nin := CareerData.check_event_regulation(3, c_test, 0, true)      # Over Max PI 580 -> press [B] to Auto-Restrictor
	check(str(chk_onemake_nin["fail_reason"]).contains("[X]") and not str(chk_onemake_nin["fail_reason"]).contains("[Y]"),
		"RG477V Nintendo prompt for Dealership uses physical [X]: '%s'" % str(chk_onemake_nin["fail_reason"]))
	check(str(chk_upg_nin["fail_reason"]).contains("[Y]") and not str(chk_upg_nin["fail_reason"]).contains("[X]"),
		"RG477V Nintendo prompt for Tuning Shop uses physical [Y]: '%s'" % str(chk_upg_nin["fail_reason"]))
	check(str(chk_cap_nin["fail_reason"]).contains("[B]") and not str(chk_cap_nin["fail_reason"]).contains("[A]"),
		"RG477V Nintendo prompt for Auto-Restrictor confirm uses physical [B]: '%s'" % str(chk_cap_nin["fail_reason"]))

	# 7. Full SolsticeGame Integration: Pause -> Career Hall -> Browse -> Cancel Preserves Mid-Race Progress Bit-for-Bit,
	#    START Never Buys Items, 2-Press Confirm Protects Wallet, Stage-4 Hides Factory Wing, & Rival Doppler Audio Works!
	var ov_save := "user://solstice_overhaul_test.save"
	if FileAccess.file_exists(ov_save):
		DirAccess.remove_absolute(ProjectSettings.globalize_path(ov_save))

	var game := SolsticeGame.new()
	game.headless_test = true
	game.save_path = ov_save
	root.add_child(game)
	await process_frame
	await process_frame
	game.set_process(false)

	game.career["credits"] = 180000
	for eid in range(20):
		(game.career["event_medals"] as Dictionary)[str(eid)] = 1

	# 7a. Dealership & Garage: START (`pause` action) never spends credits; interactive `require_confirm=true` requires 2 presses!
	game.open_dealership("select")
	game.hud.dealership_index = 2 # #76 Kamata Solis GT (12,500 CR)
	var wallet_start := int(game.career["credits"])
	var ev_pause := InputEventAction.new()
	ev_pause.action = "pause"
	ev_pause.pressed = true
	game._handle_dealership_input(ev_pause)
	check(int(game.career["credits"]) == wallet_start and not CareerData.is_car_owned(game.career, 2),
		"Pressing START (pause action) in Dealership never triggers an accidental car purchase")
	check(not game.purchase_or_select_dealership_car(true) and game._pending_buy_car_id == 2 and int(game.career["credits"]) == wallet_start,
		"First interactive press on unowned Dealership car prompts confirmation without spending credits")
	check(game.purchase_or_select_dealership_car(true) and CareerData.is_car_owned(game.career, 2) and int(game.career["credits"]) == wallet_start - 12500,
		"Second interactive press confirms Dealership car purchase")
	game.close_dealership()

	# Stage-4 Aero on #76 Kamata Solis GT hides factory rear wing (`wing_mi.visible == false`)
	game.open_garage("select")
	game.hud.garage_row = 1 # Aero
	game.purchase_or_equip_garage_row(false) # Lv 1 (2,500 CR)
	game.purchase_or_equip_garage_row(false) # Lv 2 (5,800 CR)
	var w_pre_lv3 := int(game.career["credits"])
	game._handle_garage_input(ev_pause)
	check(int(game.career["credits"]) == w_pre_lv3, "Pressing START in Tuning Shop never triggers an accidental part purchase")
	check(not game.purchase_or_equip_garage_row(true) and int(game.career["credits"]) == w_pre_lv3,
		"First interactive press on >=9,500 CR Stage-3 Aero prompts confirmation")
	check(game.purchase_or_equip_garage_row(true), "Second interactive press installs Stage-3 Widebody Aero")
	game.purchase_or_equip_garage_row(false) # Lv 4 (17,500 CR)
	game.close_garage()

	game.start_new_event(RaceSim.Mode.ARCADE_GP, 0)
	var p_rig: Dictionary = game.world_view.car_rigs[game.world_view.car_rigs.size() - 1]
	var wing_mi: MeshInstance3D = p_rig.get("wing", null)
	check(wing_mi != null and not wing_mi.visible,
		"Stage-4 Works Bi-Wing automatically hides factory rear wing (zero double-stacked wings!)")

	# 7b. Mid-Race Pause -> GT Career Hall -> Browse Other Leagues/Events -> Cancel Restores Exact Active Race!
	game.start_career_event(0)
	for _t in range(120 * 20):
		Pilot.step_player(game.sim, true)
		game._consume_feedback_events()
	var active_dist := game.sim.player.total_distance
	var active_time := game.sim.player.total_race_time
	var active_spd := game.sim.player.speed
	check(active_dist > 400.0, "Player drove %.1fm into Event 0 before pausing" % active_dist)

	game.set_paused(true)
	game.open_track_select(true)
	# Browse across different Career events & tracks in the 3D flyover selector!
	game.hud.selected_league = 3
	game.hud.select_row = 1
	game.preview_career_event_in_selector(game.hud.get_highlighted_career_event_id())
	check(game.current_track_id == 10, "Career Hall flyover previewed Event 13 on Track 10 (Spaceport)")
	# First press of Launch while paused mid-race triggers 2-press abort confirmation guard!
	check(not game.launch_from_track_select(true) and game._pending_abort_race_confirm,
		"Launching new event while paused mid-race requires 2-press abort confirmation")
	# Now press Cancel (`menu_cancel`) -> restores exact paused Event 0 race state bit-for-bit!
	var ev_cancel := InputEventAction.new()
	ev_cancel.action = "menu_cancel"
	ev_cancel.pressed = true
	game._handle_track_select_input(ev_cancel)
	check(game.hud.paused and not game.hud.track_select_open and game.current_track_id == 0 and game.current_career_event_id == 0,
		"Pressing Cancel in Career Hall returns cleanly to Mid-Race Pause Visor on original Track 0")
	check(absf(game.sim.player.total_distance - active_dist) < 0.02 and absf(game.sim.player.total_race_time - active_time) < 0.01 and absf(game.sim.player.speed - active_spd) < 0.02,
		"Mid-race distance (%.1fm), timer (%.2fs) & velocity restored bit-for-bit after browsing Career Hall!" % [
			game.sim.player.total_distance, game.sim.player.total_race_time
		])

	# 7c. Stereo Rival Doppler Audio Telemetry Verification
	game.set_paused(false)
	game.sim.cars[0].world_pos = game.sim.player.world_pos + game.sim.player.world_basis.x * 4.2 - game.sim.player.world_basis.z * 3.0
	game.sim.cars[0].speed = game.sim.player.speed - 14.0
	game.sim.cars[0].rpm = 7400.0
	game.audio.update_from_car(game.sim.player, false, false)
	game.audio.update_rival_from_sim(game.sim)
	check(game.audio.target_rival_gain > 0.02 and game.audio.target_rival_pan > 0.25 and game.audio.target_rival_whoosh > 0.01,
		"Stereo rival Doppler pass-by computes proximity gain (%.3f), right-side pan (%.2f) & air whoosh (%.3f)" % [
			game.audio.target_rival_gain, game.audio.target_rival_pan, game.audio.target_rival_whoosh
		])

	game.queue_free()
	await process_frame
	if FileAccess.file_exists(ov_save):
		DirAccess.remove_absolute(ProjectSettings.globalize_path(ov_save))
