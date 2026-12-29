extends SceneTree

## 12-Circuit World Tour, Multi-Resolution & Multi-Quality Visual Review Harness for SOLSTICE GP
## Modes (via env REVIEW_MODE):
## - "menus": Career, free play, both shops, pack, chase, pause and results.
## - "all" (default): Captures World Tour Circuit Select, ALL 12 Tracks active gameplay with HUD visible,
##   4-tier quality comparison, Pause Visor, and Grand Prix Cup Championship Standings.
## - "widescreen": Captures matched 16:9 (1920x1080) gameplay & World Tour Circuit Select views.

const Pilot = preload("res://tests/pilot.gd")

var game: SolsticeGame
var out_dir: String = ""
var review_mode: String = "all"
var snapped: Dictionary = {}
var sim_time: float = 0.0
var temp_save: String = "user://solstice_review_tmp.save"


func _initialize() -> void:
	out_dir = OS.get_environment("CAPTURE_DIR")
	if out_dir.is_empty():
		out_dir = "/tmp/solstice_review"
	review_mode = OS.get_environment("REVIEW_MODE")
	if review_mode.is_empty():
		review_mode = "all"
	DirAccess.make_dir_recursive_absolute(out_dir)

	if FileAccess.file_exists(temp_save):
		DirAccess.remove_absolute(ProjectSettings.globalize_path(temp_save))

	game = SolsticeGame.new()
	game.headless_test = true
	game.save_path = temp_save
	root.add_child.call_deferred(game)
	run_captures.call_deferred()


func snap(name: String) -> void:
	if snapped.has(name):
		return
	snapped[name] = true
	game._elapsed_time = sim_time
	game.force_visual_sync()
	await process_frame
	game.force_visual_sync()
	await process_frame
	await process_frame
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	if img.get_format() >= Image.FORMAT_RF:
		img.convert(Image.FORMAT_RGBA8)
		img.linear_to_srgb()
	img.save_png(out_dir + "/" + name + ".png")
	print("  [SNAP] %s.png (%dx%d | 3D %dx%d | Track %02d %s | %s)" % [
		name, img.get_width(), img.get_height(),
		game.world_view.internal_size.x, game.world_view.internal_size.y,
		game.current_track_id + 1, game.track.short_name,
		FrameBudget.TIER_NAMES[game.world_view.quality_tier]
	])


func _drive_until_sightline(target_prog_m: float, prefer_drift: bool = true) -> void:
	var max_ticks := 120 * 24
	var half_len := game.track.total_length * 0.55
	for tick in range(max_ticks):
		Pilot.step_player(game.sim, true)
		sim_time += RaceSim.FIXED_DT
		game.sim.frame_events.clear()
		if (tick & 1) == 0:
			game.world_view.sync_scene(game.sim, RaceSim.FIXED_DT * 2.0, sim_time)
			game.budget.record_frame(int(sim_time * 1000000.0), RaceSim.FIXED_DT * 2.0)
		var p := game.sim.player
		if not game.sim.race_started:
			continue
		var prog := game.track.progress_from_start(p.s)
		if prog > half_len:
			continue # Car is still behind start_s on P6 grid launch!
		if prefer_drift and prog >= target_prog_m and p.is_drifting and p.get_drift_tier() >= 1:
			break
		if prog >= target_prog_m + 65.0:
			break
	game.world_view.sync_scene(game.sim, 0.016, sim_time)


func run_captures() -> void:
	await process_frame
	await process_frame
	game.set_process(false)
	game.apply_quality_override("ultra")

	if review_mode == "menus":
		game.prefs["mode"] = RaceSim.Mode.CAREER
		game.open_track_select()
		await snap("01_career")
		game.hud.select_row = 8
		game.hud.selected_league = 4
		game.preview_career_event_in_selector(game.hud.get_highlighted_career_event_id())
		game.launch_from_track_select()
		await snap("02_locked")
		game.hud.selected_mode = RaceSim.Mode.ARCADE_GP
		game.hud.select_row = 0
		game.preview_track_in_selector(0)
		await snap("03_tour")
		game.open_dealership()
		game.hud.dealership_index = 7
		game._sync_dealership_preview_car()
		game.purchase_or_select_dealership_car(true)
		await snap("04_dealer")
		game.open_garage()
		await snap("05_tuning")
		game.hud.garage_row = 4
		game._adjust_garage_row(1)
		await snap("06_paint")
		game.close_garage()
		game.start_career_event(0)
		InputSetup.using_joypad = true
		game.prefs["nintendo_glyphs"] = true
		for tick in range(120 * 135):
			Pilot.step_player(game.sim, true)
			sim_time += RaceSim.FIXED_DT
			game._consume_feedback_events()
			if tick % 2 == 0 and tick <= 120 * 19:
				game.world_view.sync_scene(game.sim, RaceSim.FIXED_DT * 2.0, sim_time)
			if tick == 120 * 6 or tick == 120 * 19:
				var scene := "pack" if tick == 120 * 6 else "chase"
				for tier in ["ultra", "arcade", "saver", "fast", "auto"]:
					game.apply_quality_override(tier)
					await snap(scene + "_" + tier)
				game.apply_quality_override("ultra")
			if tick == 120 * 19:
				game.set_paused(true)
				game.hud.pause_index = 12
				await snap("07_pause")
				game.set_paused(false)
			if game.sim.race_finished:
				break
		await snap("08_results")
	elif review_mode == "overhaul":
		InputSetup.using_joypad = true
		game.prefs["nintendo_glyphs"] = true
		game.career["credits"] = 34500
		game.career["owned_cars"] = [0, 2, 6, 7]
		for eid in range(14):
			(game.career["event_medals"] as Dictionary)[str(eid)] = 1

		# 1. #40 Rosso Corsa F88 Stage-4 Works Rear-3/4 in 3D Tuning Shop (Single Bi-Wing, Smooth Widebody, Outboard Boosters, Context Exit!)
		CareerData.select_active_car(game.career, 6)
		game.career["owned_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
		game.career["equipped_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
		game.career["owned_underglows"] = [0, 1, 2]
		game.career["underglow_id"] = 1
		CareerData.sync_active_build_to_garage(game.career)
		game.open_garage("select")
		game._sync_garage_preview_car()
		game.world_view.garage_yaw = 0.66
		game.world_view.trigger_garage_rev_burst()
		sim_time = 1.4
		await snap("ov_01_garage_f88_works_rear")

		# 2. #01 Solstice 787XLM Stage-4 Works Front-3/4 in 3D Tuning Shop (Zero Duplicate Scoop/Fin, Tapered Group-C Snorkel, Connected Mirrors!)
		CareerData.select_active_car(game.career, 7)
		game.career["owned_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
		game.career["equipped_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
		game.career["underglow_id"] = 2
		CareerData.sync_active_build_to_garage(game.career)
		game._sync_garage_preview_car()
		game.world_view.garage_yaw = 2.46
		sim_time = 2.0
		await snap("ov_02_garage_787xlm_works_front")
		game.close_garage()

		# 3. GT Career Hall on Amalfi Cliffside GP (Event 10: Unowned #84 Raggio V12 -> Botanical Cypresses + RG477V [X]/[Y] Prompts!)
		CareerData.select_active_car(game.career, 2)
		game.open_track_select(false)
		game.hud.selected_mode = RaceSim.Mode.CAREER
		game.hud.selected_league = 2
		game.hud.select_row = 2 # Event 10: Festival Italia Raggio Cup (car 5 unowned!)
		game.preview_career_event_in_selector(10)
		game.launch_from_track_select(true) # Populate regulation fail_reason banner with RG477V [X] Dealership prompt!
		sim_time = 2.4
		await snap("ov_03_career_hall_amalfi_rg477v")

		# 4. Playable Curved Tunnel Scene on Track 06 (Kyoto Autumn Touge) across ULTRA HD, TURBO SAVER (68%) & PC SW PLAYTEST!
		game.prefs["livery_id"] = 2
		game.start_new_event(RaceSim.Mode.ARCADE_GP, 5)
		for tick in range(120 * 28):
			Pilot.step_player(game.sim, true)
			sim_time += RaceSim.FIXED_DT
			game.sim.frame_events.clear()
			if (tick & 1) == 0:
				game.world_view.sync_scene(game.sim, RaceSim.FIXED_DT * 2.0, sim_time)
			if game.sim.race_started and game.sim.player.in_tunnel > 0.88:
				break
		game.world_view.sync_scene(game.sim, 0.016, sim_time)
		await snap("ov_04_tunnel_touge_ultra")
		game.apply_quality_override("saver")
		await snap("ov_05_tunnel_touge_saver68")
		game.apply_quality_override("fast")
		await snap("ov_06_tunnel_touge_sw_playtest")
		game.apply_quality_override("ultra")

		# 5. Mid-Race Pause Visor Showing All 13 Rows (Including AI DIFFICULTY: < ARCADE >) + FrameBudget Pod!
		game.set_paused(true)
		game.hud.pause_index = 12
		await snap("ov_07_pause_visor_13rows")
		game.set_paused(false)

		# 6. Multi-Car Hairpin Drift Pack Action + Post-Race 6-Car Classification Standings Table!
		CareerData.select_active_car(game.career, 6)
		game.prefs["livery_id"] = 6
		game.start_new_event(RaceSim.Mode.ARCADE_GP, 9) # Amalfi Cliffside GP with Stage-4 Works pack!
		_drive_until_sightline(160.0, true)
		await snap("ov_08_race_amalfi_pack_vfx")

		for _t in range(120 * 140):
			Pilot.step_player(game.sim, true)
			sim_time += RaceSim.FIXED_DT
			game._consume_feedback_events()
			if game.sim.race_finished:
				break
		game.world_view.sync_scene(game.sim, 0.016, sim_time)
		await snap("ov_09_results_classification_6car")

	elif review_mode == "overhaul_wide":
		InputSetup.using_joypad = true
		game.prefs["nintendo_glyphs"] = true
		game.career["owned_cars"] = [0, 2, 6]
		CareerData.select_active_car(game.career, 6)
		game.career["owned_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
		game.career["equipped_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
		CareerData.sync_active_build_to_garage(game.career)
		game.prefs["livery_id"] = 6
		game.start_new_event(RaceSim.Mode.ARCADE_GP, 5)
		for tick in range(120 * 28):
			Pilot.step_player(game.sim, true)
			sim_time += RaceSim.FIXED_DT
			game.sim.frame_events.clear()
			if (tick & 1) == 0:
				game.world_view.sync_scene(game.sim, RaceSim.FIXED_DT * 2.0, sim_time)
			if game.sim.race_started and game.sim.player.in_tunnel > 0.88:
				break
		game.world_view.sync_scene(game.sim, 0.016, sim_time)
		await snap("wide_16x9_ov_tunnel_race")

		for _t in range(120 * 145):
			Pilot.step_player(game.sim, true)
			sim_time += RaceSim.FIXED_DT
			game._consume_feedback_events()
			if game.sim.race_finished:
				break
		game.world_view.sync_scene(game.sim, 0.016, sim_time)
		await snap("wide_16x9_ov_results_classification")

	elif review_mode == "qa_polish":
		# 1. Hood Cam Verification on #55 Thunder V8 Daytona (zero supercharger blockage!) & #01 Solstice 787XLM!
		InputSetup.using_joypad = true
		game.prefs["nintendo_glyphs"] = true
		game.prefs["livery_id"] = 3
		game.start_new_event(RaceSim.Mode.ARCADE_GP, 2)
		game.world_view.camera_mode = 1
		_drive_until_sightline(165.0, false)
		await snap("qa_01_hoodcam_thunder_v8")

		game.prefs["livery_id"] = 7
		game.start_new_event(RaceSim.Mode.ARCADE_GP, 1)
		game.world_view.camera_mode = 1
		_drive_until_sightline(170.0, false)
		await snap("qa_02_hoodcam_787xlm")
		game.world_view.camera_mode = 0

		# 2. Dynamic Per-Car Tuning Shop Specs + RG477V Nintendo [B]/[A]/[Y]/[X] Prompts on #01 Solstice 787XLM & #86 Hachiroku!
		game.career["owned_cars"] = [0, 7]
		CareerData.select_active_car(game.career, 7)
		game.career["owned_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
		game.career["equipped_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
		CareerData.sync_active_build_to_garage(game.career)
		game.open_garage("select")
		game._sync_garage_preview_car()
		game.world_view.garage_yaw = 2.48
		await snap("qa_03_garage_787xlm_dynamic_321kmh_rg477v")
		game.close_garage()

		# Switch to Desktop Keyboard Prompts ([ENTER]/[ESC]/[X]/[Y]) on #86 Hachiroku (261 KM/H Stage 4!)
		InputSetup.using_joypad = false
		CareerData.select_active_car(game.career, 0)
		game.career["owned_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
		game.career["equipped_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
		CareerData.sync_active_build_to_garage(game.career)
		game.open_garage("select")
		game._sync_garage_preview_car()
		game.world_view.garage_yaw = 2.48
		await snap("qa_04_garage_hachiroku_dynamic_261kmh_keyboard")
		game.close_garage()

		# 3. Reverse / Wrong-Way HUD Warning Banner & Elevated Chase Sightline
		game.start_new_event(RaceSim.Mode.TIME_TRIAL, 0)
		game.sim.race_started = true
		game.sim.countdown = 0.0
		game.sim.player.speed = -8.5
		game.sim.player.wrong_way_timer = 0.8
		sim_time = 0.125 # Even pulse frame so warning banner is lit
		game.world_view.sync_scene(game.sim, 0.016, sim_time)
		await snap("qa_05_reverse_warning_hud")

		# 4. Pause Visor showing PAD LABELS: RG477V (B/A/Y/X) toggle & Regulation Lock Notice
		InputSetup.using_joypad = true
		game.prefs["nintendo_glyphs"] = true
		game.set_paused(true)
		game.hud.pause_index = 11
		game.hud.pause_notice = "SAVED TO GARAGE — ACTIVE EVENT LOCKED TO REGULATION SPEC!"
		await snap("qa_06_pause_visor_rg477v_labels")

	elif review_mode == "dealership":
		# 1. Inspect EVERY SINGLE ONE of the 8 Unique 3D Cars on the 3D Dealership Showroom Pedestal!
		game.career["credits"] = 72500
		game.career["owned_cars"] = [0, 1, 2, 4]
		CareerData.select_active_car(game.career, 2) # Compare against owned #76 Kamata Solis GT!
		game.open_dealership("select")
		for cid in range(CarCatalog.CAR_COUNT):
			var c_slug := str(CarCatalog.get_car(cid)["slug"])
			game.hud.dealership_index = cid
			game._sync_dealership_preview_car()
			game.world_view.dealership_yaw = 2.48 # Front-3/4 angle showing nose, headlamps, greenhouse & profile!
			sim_time = 1.4 + float(cid) * 0.3
			await snap("dealer_car_%02d_%s_front" % [cid, c_slug])
			game.world_view.dealership_yaw = 0.66 # Rear-3/4 angle showing bespoke tail, wing, lamps & exhausts!
			await snap("dealer_car_%02d_%s_rear" % [cid, c_slug])

		# 2. Verify Stage-4 Works Custom Bodykit Fitment on Distinct Car Architectures in 3D Tuning Shop!
		game.close_dealership()
		game.career["owned_cars"] = [0, 1, 2, 3, 4, 5, 6, 7]
		for check_cid in [0, 1, 3, 7]:
			var c_slug := str(CarCatalog.get_car(check_cid)["slug"])
			CareerData.select_active_car(game.career, check_cid)
			game.career["owned_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
			game.career["equipped_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
			game.career["owned_paints"] = [0, 1, 2, 3, 4, 5]
			game.career["paint_id"] = 0
			game.career["owned_underglows"] = [0, 1, 2]
			game.career["underglow_id"] = (check_cid % 2) + 1
			CareerData.sync_active_build_to_garage(game.career)
			game.open_garage("select")
			game._sync_garage_preview_car()
			game.world_view.garage_yaw = 2.48
			await snap("garage_works_fit_%02d_%s" % [check_cid, c_slug])
			game.close_garage()

		# 3. GT Career Hall showing 3-Card Bottom Deck (DEALERSHIP [Y] | TUNING SHOP [X] | RACE >>)
		CareerData.select_active_car(game.career, 4)
		game.open_track_select(false)
		game.hud.selected_mode = RaceSim.Mode.CAREER
		game.hud.selected_league = 2
		game.hud.select_row = 2
		game.preview_career_event_in_selector(10)
		sim_time = 2.2
		await snap("dealer_ui_career_hall_deck")

		# 4. Playable Multi-Car In-Race Views WITH HUD VISIBLE across Distinct Car Architectures & Quality Tiers!
		#    4a. Starter #86 Hachiroku GT-Apex in Sunday Cup pack on Solis Harbor (Pop-up lamps + Sprinter tail!)
		CareerData.select_active_car(game.career, 0)
		game.career["equipped_levels"] = {"engine": 0, "aero": 0, "chassis": 0, "nitro": 0}
		game.career["underglow_id"] = 0
		CareerData.sync_active_build_to_garage(game.career)
		game.start_career_event(0)
		for tick in range(120 * 5):
			Pilot.step_player(game.sim, true)
			sim_time += RaceSim.FIXED_DT
			if (tick & 1) == 0:
				game.world_view.sync_scene(game.sim, RaceSim.FIXED_DT * 2.0, sim_time)
			game.sim.frame_events.clear()
		game.world_view.sync_scene(game.sim, 0.016, sim_time)
		await snap("race_car00_hachiroku_pack")

		#    4b. #55 Thunder V8 Daytona Supercharged Muscle on Redrock Canyon (Blower scoop + tri-bar tail + mixed rivals!)
		game.prefs["livery_id"] = 3
		game.start_new_event(RaceSim.Mode.ARCADE_GP, 2)
		_drive_until_sightline(165.0, true)
		await snap("race_car03_thunder_v8_canyon")

		#    4c. #01 Solstice 787XLM Group-C Le Mans Prototype (9,400 RPM Tach!) on Neo-Bay Night across Ultra / Saver / SW Playtest!
		CareerData.select_active_car(game.career, 7)
		game.career["owned_levels"] = {"engine": 3, "aero": 3, "chassis": 3, "nitro": 3}
		game.career["equipped_levels"] = {"engine": 3, "aero": 3, "chassis": 3, "nitro": 3}
		game.career["underglow_id"] = 1
		CareerData.sync_active_build_to_garage(game.career)
		game.start_career_event(19)
		_drive_until_sightline(170.0, true)
		await snap("race_car07_787xlm_ultra")
		game.apply_quality_override("saver")
		await snap("race_car07_787xlm_saver68")
		game.apply_quality_override("fast")
		await snap("race_car07_787xlm_sw_playtest")
		game.apply_quality_override("ultra")

	elif review_mode == "dealership_wide":
		game.career["credits"] = 115000
		game.career["owned_cars"] = [0, 1, 2, 4, 5]
		CareerData.select_active_car(game.career, 4)
		game.open_dealership("select")
		game.hud.dealership_index = 6 # Preview #40 Rosso Corsa F88 vs #32 Skyline GT-X at 1920x1080!
		game._sync_dealership_preview_car()
		game.world_view.dealership_yaw = 2.48
		sim_time = 1.8
		await snap("wide_16x9_dealership_f88")

		game.close_dealership()
		game.prefs["livery_id"] = 5 # #84 Synth Raggio V12 widebody exotic at 1920x1080!
		game.start_new_event(RaceSim.Mode.ARCADE_GP, 9)
		_drive_until_sightline(170.0, true)
		await snap("wide_16x9_race_raggio_v12")

	elif review_mode == "gt_career":
		# 1. GT Career Hall — Sunday League (Open Sunday Cups, Kamata One-Make & B-License Super-Lap!)
		game.career["credits"] = 18450
		game.career["event_medals"] = {"0": 1, "1": 1, "2": 2, "3": 1, "4": 1, "5": 1}
		game.open_track_select(false)
		game.hud.selected_mode = RaceSim.Mode.CAREER
		game.hud.selected_league = 0
		game.hud.select_row = 0
		game.preview_career_event_in_selector(0)
		sim_time = 1.6
		await snap("gt_01_hall_sunday_league")

		# 2. GT Career Hall — Special Events League (1v1 Wangan Duel, Caldera KO, Festival Italia, Glacier Test!)
		game.career["owned_levels"] = {"engine": 3, "aero": 3, "chassis": 3, "nitro": 3}
		game.career["equipped_levels"] = {"engine": 3, "aero": 3, "chassis": 3, "nitro": 3}
		game.hud.selected_league = 2
		game.hud.select_row = 0
		game.preview_career_event_in_selector(8)
		sim_time = 2.4
		await snap("gt_02_hall_special_events")

		# 3. In-Race 1v1 Boss Duel: Wangan Midnight King on Neo-Bay Expressway (1ST/2 + Live Boss Gap HUD Pod!)
		game.career["paint_id"] = 4
		game.career["underglow_id"] = 1
		game.start_career_event(8)
		_drive_until_sightline(165.0, true)
		await snap("gt_03_inrace_1v1_wangan_duel")

		# 4. In-Race Knockout Eliminator: Caldera Knockout Sprint (KO Timer HUD Pod + Active Knockout Banner!)
		game.start_career_event(9)
		for tick in range(120 * 24):
			Pilot.step_player(game.sim, true)
			sim_time += RaceSim.FIXED_DT
			if (tick & 1) == 0:
				game.world_view.sync_scene(game.sim, RaceSim.FIXED_DT * 2.0, sim_time)
			game._consume_feedback_events()
			if game.sim.elim_banner_timer > 1.8:
				break
		game.world_view.sync_scene(game.sim, 0.016, sim_time)
		await snap("gt_04_inrace_caldera_eliminator_ko")

		# 5. In-Race Rolling-Start Overtake Driving Mission (Route 86 Overtake @ 145 km/h — PASSED X/5 HUD Pod!)
		game.start_career_event(5)
		_drive_until_sightline(210.0, false)
		await snap("gt_05_inrace_rolling_overtake")

		# 6. In-Race Festival Italia One-Make (6 Identical #86 Rosso Veloce Supercars in Distinct Clearcoats!)
		game.prefs["livery_id"] = 2
		game.career["paint_id"] = 0
		game.start_career_event(10)
		for tick in range(120 * 5):
			Pilot.step_player(game.sim, true)
			sim_time += RaceSim.FIXED_DT
			if (tick & 1) == 0:
				game.world_view.sync_scene(game.sim, RaceSim.FIXED_DT * 2.0, sim_time)
			game.sim.frame_events.clear()
		game.world_view.sync_scene(game.sim, 0.016, sim_time)
		await snap("gt_06_inrace_onemake_rosso")

		# 7. In-Race B-License Super-Lap Time Attack (Amalfi Cliffside GP — GOLD/SILV/BRNZ Target Pod!)
		game.career["equipped_levels"] = {"engine": 1, "aero": 1, "chassis": 0, "nitro": 0}
		game.start_career_event(3)
		_drive_until_sightline(170.0, true)
		await snap("gt_07_inrace_license_superlap")

		# 8. In-Race 5-Lap Grand Endurance on Helios Eclipse Citadel (5 Lap Chevrons + Ultra / Saver / SW Playtest!)
		game.career["owned_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
		game.career["equipped_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
		game.career["paint_id"] = 5
		game.career["underglow_id"] = 2
		game.start_career_event(18)
		_drive_until_sightline(185.0, true)
		await snap("gt_08_inrace_endurance_5lap_ultra")
		game.apply_quality_override("saver")
		await snap("gt_09_inrace_endurance_5lap_saver68")
		game.apply_quality_override("fast")
		await snap("gt_10_inrace_endurance_5lap_sw_playtest")
		game.apply_quality_override("ultra")

		# 9. Post-Race 3-Race Career GT Championship Standings & Series Purse Breakdown!
		game.career["equipped_levels"] = {"engine": 2, "aero": 2, "chassis": 2, "nitro": 0}
		game.start_career_event(7)
		for r_idx in range(3):
			for _t in range(120 * 145):
				Pilot.step_player(game.sim, true)
				sim_time += RaceSim.FIXED_DT
				game._consume_feedback_events()
				if game.sim.race_finished:
					break
			if r_idx < 2:
				game.advance_career_stage()
		game.world_view.sync_scene(game.sim, 0.016, sim_time)
		await snap("gt_11_results_series_championship")

	elif review_mode == "gt_career_wide":
		game.career["credits"] = 42600
		for eid in range(16):
			(game.career["event_medals"] as Dictionary)[str(eid)] = 1 if (eid % 3 != 2) else 2
		game.career["owned_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
		game.career["equipped_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
		game.open_track_select(false)
		game.hud.selected_mode = RaceSim.Mode.CAREER
		game.hud.selected_league = 4
		game.hud.select_row = 3
		game.preview_career_event_in_selector(19)
		sim_time = 2.0
		await snap("wide_16x9_gt_hall_works")

		game.start_career_event(9)
		_drive_until_sightline(165.0, true)
		await snap("wide_16x9_gt_eliminator_race")

	elif review_mode == "career":
		# 1. 3D Tuning Shop Showroom — Stock Car with Stage-1 Live Preview & Green Stat Delta
		game.career["credits"] = 48500
		game.open_garage("select")
		game.hud.garage_row = 1 # Preview Aero splitter on turntable
		game.world_view.garage_yaw = 0.62 # Front-three-quarter angle
		sim_time = 1.2
		await snap("garage_01_stock_preview")

		# 2. Equip Full Stage-4 Works Upgrades + Custom Paint + Underglow & Inspect Front-3/4 + Rear-3/4 + Rev Flames!
		game.career["owned_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
		game.career["equipped_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
		game.career["owned_paints"] = [0, 1, 2, 3, 4, 5]
		game.career["paint_id"] = 1 # Midnight Wangan Purple Metallic Clearcoat
		game.career["owned_underglows"] = [0, 1, 2]
		game.career["underglow_id"] = 1 # Electric Cyan Neon Underglow
		game.career["credits"] = 14200
		game.hud.garage_row = 1
		game.hud.garage_notice = "INSTALLED STAGE 4 // WORKS GROUP-C BI-WING!"
		game._sync_garage_preview_car()
		game.world_view.garage_yaw = 0.68 # Front-3/4 showcasing FMIC, Splitter, Canards, Widebody, Forged Rims, Roof Scoop!
		await snap("garage_02_works_front")

		game.world_view.garage_yaw = 2.48 # Rear-3/4 showcasing Bi-Wing, Shark-Fin, N2O Tanks, 6-Pipe Plasma Flames & Underglow!
		game.world_view.trigger_garage_rev_burst()
		await snap("garage_03_works_rear_flames")

		# 3. Career World Tour Hub showing Class A Unlocked, Prize Purses, PI Comparison & Tuning Shop Card!
		game.career["stage_places"] = {"0": 1, "1": 1, "2": 2}
		game.close_garage()
		game.open_track_select(false)
		game.hud.selected_mode = RaceSim.Mode.CAREER
		game.hud.selected_cup = 1
		game.hud.select_row = 0
		game.preview_track_in_selector(4)
		sim_time = 2.1
		await snap("career_04_world_tour_hub")

		# 4. Active Playable Career Class-S Works Race WITH HUD VISIBLE (Player & Rivals in Widebody Works Kits + Underglow!)
		game.career["stage_places"]["4"] = 1
		game.career["stage_places"]["5"] = 1
		game.start_new_event(RaceSim.Mode.CAREER, 1) # Neo-Bay Expressway night neon showcase
		_drive_until_sightline(175.0, true)
		await snap("career_05_inrace_works_ultra")
		game.apply_quality_override("saver")
		await snap("career_06_inrace_works_saver68")
		game.apply_quality_override("fast")
		await snap("career_07_inrace_works_sw_playtest")
		game.apply_quality_override("ultra")

		# 5. Career Class-S Race on Solis Harbor during Nitro Overdrive Boost -> Finish & Prize Purse Breakdown!
		game.career["paint_id"] = 5 # Solstice 24K Obsidian Gold
		game.career["underglow_id"] = 2 # Flamingo Magenta
		game.start_new_event(RaceSim.Mode.CAREER, 8) # Class S Borealis Glacier Ring!
		for tick in range(120 * 195):
			Pilot.step_player(game.sim, true)
			sim_time += RaceSim.FIXED_DT
			if (tick & 3) == 0:
				game.world_view.sync_scene(game.sim, RaceSim.FIXED_DT * 4.0, sim_time)
			game._consume_feedback_events()
			if not snapped.has("career_08_inrace_nitro_boost") and game.sim.player.boost_timer > 0.5 and game.sim.player.speed > 74.0:
				await snap("career_08_inrace_nitro_boost")
			if game.sim.race_finished:
				break
		await snap("career_09_results_payout")

	elif review_mode == "career_wide":
		game.career["owned_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
		game.career["equipped_levels"] = {"engine": 4, "aero": 4, "chassis": 4, "nitro": 4}
		game.career["owned_paints"] = [0, 1, 4]
		game.career["paint_id"] = 4 # Miami Vice Turquoise
		game.career["owned_underglows"] = [0, 2]
		game.career["underglow_id"] = 2
		game.career["credits"] = 22850
		game.open_garage("select")
		game.world_view.garage_yaw = 0.72
		sim_time = 1.5
		await snap("wide_16x9_garage_works")

		game.close_garage()
		game.start_new_event(RaceSim.Mode.CAREER, 11)
		_drive_until_sightline(175.0, true)
		await snap("wide_16x9_career_works_race")

	elif review_mode == "widescreen":
		# 16:9 Widescreen Verification: World Tour Select + Cyber-Tokyo + Helios Eclipse Finale
		game.open_track_select(false)
		game.hud.selected_cup = 2
		game.hud.select_row = 3
		game.hud.selected_mode = RaceSim.Mode.GRAND_PRIX_CUP
		game.preview_track_in_selector(11)
		sim_time = 2.4
		await snap("wide_16x9_world_tour")

		game.prefs["livery_id"] = 1
		game.start_new_event(RaceSim.Mode.ARCADE_GP, 1)
		_drive_until_sightline(175.0, true)
		await snap("wide_16x9_track02_cyber")

		game.prefs["livery_id"] = 5
		game.start_new_event(RaceSim.Mode.ARCADE_GP, 11)
		_drive_until_sightline(185.0, true)
		await snap("wide_16x9_track12_eclipse")
	else:
		# 1. World Tour Circuit Select Screen (Aurora Cup / Kyoto Touge highlighted over live 3D flyover!)
		game.open_track_select(false)
		game.hud.selected_cup = 1
		game.hud.select_row = 1
		game.hud.selected_mode = RaceSim.Mode.GRAND_PRIX_CUP
		game.hud.selected_livery = 2
		game.preview_track_in_selector(5)
		sim_time = 1.8
		await snap("ui_world_tour_select")

		# 2. Representative Playable Gameplay Scenes WITH HUD VISIBLE across ALL 12 TRACKS!
		for tid in range(TrackCatalog.TRACK_COUNT):
			game.prefs["livery_id"] = tid % PixelArt3D.CAR_LIVERIES.size()
			game.start_new_event(RaceSim.Mode.ARCADE_GP, tid)
			var slug := str(game.track.definition["slug"])
			_drive_until_sightline(175.0, true)
			await snap("track_%02d_%s" % [tid + 1, slug])

			# On Track 01, also capture the 4-tier quality comparison at identical pose!
			if tid == 0:
				game.apply_quality_override("arcade")
				await snap("tier_arcade_82")
				game.apply_quality_override("saver")
				await snap("tier_saver_68")
				game.apply_quality_override("fast")
				await snap("tier_sw_playtest")
				game.apply_quality_override("ultra")

			# On Track 07 (Caldera Magma Core), also capture Pause Visor!
			if tid == 6:
				game.set_paused(true)
				await snap("ui_pause_visor")
				game.set_paused(false)

		# 3. Grand Prix Cup Championship Standings Results Overlay
		game.prefs["livery_id"] = 0
		game.start_grand_prix_cup(2) # Solstice Cup
		for _t in range(120 * 210):
			Pilot.step_player(game.sim, true)
			sim_time += RaceSim.FIXED_DT
			game._consume_feedback_events()
			if game.sim.race_finished:
				break
		game.world_view.sync_scene(game.sim, 0.016, sim_time)
		await snap("ui_cup_results")

	if FileAccess.file_exists(temp_save):
		DirAccess.remove_absolute(ProjectSettings.globalize_path(temp_save))
	quit(0)
