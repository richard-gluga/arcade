class_name RaceHud
extends Node2D

## Sleek High-Resolution 80s-Retro "Ridge Racer" Vector Motorsport Telemetry,
## Gran Turismo 5-League / 20-Event Career Hall, 3D Tuning Shop & Showroom, and Championship Visor UI.

const BASE_W: float = 1280.0
const BASE_H: float = 960.0

const FONT_ITALIC: FontFile = preload("res://art/NotoSansDisplay-BlackItalic.ttf")
const FONT_BOLD: FontFile = preload("res://art/NotoSansDisplay-Bold.ttf")

var paused: bool = false
var pause_index: int = 0
var pause_next_mode: int = 0
var pause_notice: String = ""
var results_index: int = 0
var results_next_mode: int = 0

# World Tour & Gran Turismo Career Hall State
var track_select_open: bool = false
var selected_cup: int = 0        # 0..2 Free-Play Cups (Sunset, Aurora, Solstice)
var selected_league: int = 0     # 0..4 Career GT Leagues (Sunday, Clubman, Special, Pro GT, Works)
var _event_row: int = 0
var select_row: int = 0:
	set(value):
		select_row = value
		if value >= 0 and value < 4:
			_event_row = value
var selected_mode: int = 4       # Default Career GT League
var selected_livery: int = 0
var select_notice: String = ""

# 3D Car Dealership & 3D Tuning Shop State
var dealership_open: bool = false
var dealership_index: int = 0
var dealership_notice: String = ""

var garage_open: bool = false
var garage_row: int = 0          # 0..3 = Engine/Aero/Chassis/Nitro, 4 = Paint, 5 = Underglow, 6 = Garage Car, 7 = Exit
var preview_paint_id: int = 0
var preview_underglow_id: int = 0
var garage_notice: String = ""

var _view_w: float = BASE_W
var _view_h: float = BASE_H
var _ox: float = 0.0
var _ui_time: float = 0.0
var _aa_lines: bool = true

# Cached static circuit radar & radial tachometer vector polylines
var _map_cache_track_id: int = -1
var _map_cache_c: Vector2 = Vector2(-9999.0, -9999.0)
var _map_cache_r: float = -1.0
var _map_poly_bg: PackedVector2Array = PackedVector2Array()
var _map_poly_s1: PackedVector2Array = PackedVector2Array()
var _map_poly_s2: PackedVector2Array = PackedVector2Array()
var _map_poly_s3: PackedVector2Array = PackedVector2Array()
var _map_sf_2d: Vector2 = Vector2.ZERO

var _tach_cache_c: Vector2 = Vector2(-9999.0, -9999.0)
var _tach_bg_poly: PackedVector2Array = PackedVector2Array()
var _tach_ring_poly: PackedVector2Array = PackedVector2Array()
var _tach_seg_polys: Array[PackedVector2Array] = []

var touch_boxes: Array[Dictionary] = []


func _ready() -> void:
	texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR


func invalidate_minimap() -> void:
	_map_cache_track_id = -1
	_map_poly_bg.clear()


func get_highlighted_career_event_id() -> int:
	var row_in_lg := _event_row
	return clampi(selected_league, 0, CareerData.LEAGUE_COUNT - 1) * CareerData.EVENTS_PER_LEAGUE + row_in_lg


func get_highlighted_track_id() -> int:
	if selected_mode == RaceSim.Mode.CAREER:
		var ev := CareerData.get_event(get_highlighted_career_event_id())
		return posmod(int(ev["track_id"]), TrackCatalog.TRACK_COUNT)
	var row_in_cup := _event_row
	return clampi(selected_cup, 0, TrackCatalog.CUP_COUNT - 1) * 4 + row_in_cup


func update_clock(delta: float, viewport_size: Vector2) -> void:
	_ui_time += delta
	if viewport_size.x >= 320.0 and viewport_size.y >= 240.0:
		_view_w = viewport_size.x
		_view_h = viewport_size.y
	_ox = (_view_w - BASE_W) * 0.5
	queue_redraw()


static func format_time(sec: float) -> String:
	if sec <= 0.0:
		return "--:--.--"
	var total_cs := maxi(0, roundi(sec * 100.0))
	var mins := total_cs / 6000
	var secs := (total_cs / 100) % 60
	var cs := total_cs % 100
	return "%d:%02d.%02d" % [mins, secs, cs]


static func place_label(place: int) -> String:
	match place:
		1: return "1ST"
		2: return "2ND"
		3: return "3RD"
		_: return "%dTH" % place


static func trophy_label(rank: int) -> String:
	match rank:
		1: return "GOLD CUP"
		2: return "SILVER CUP"
		3: return "BRONZE CUP"
		_: return ""


static func medal_color(place: int) -> Color:
	match place:
		1: return Color(1.00, 0.88, 0.24)
		2: return Color(0.82, 0.92, 1.00)
		3: return Color(0.96, 0.62, 0.34)
		_: return Color(0.68, 0.78, 0.92)


static func _draw_text_crisp(
	canvas: CanvasItem,
	font: Font,
	pos: Vector2,
	text: String,
	size: int,
	col: Color,
	align: int = HORIZONTAL_ALIGNMENT_LEFT,
	outline_px: int = 4
) -> void:
	var str_sz := font.get_string_size(text, HORIZONTAL_ALIGNMENT_LEFT, -1, size)
	var x := pos.x
	if align == HORIZONTAL_ALIGNMENT_CENTER:
		x -= str_sz.x * 0.5
	elif align == HORIZONTAL_ALIGNMENT_RIGHT:
		x -= str_sz.x
	var baseline := Vector2(x, pos.y + font.get_ascent(size))
	if outline_px > 0:
		canvas.draw_string_outline(font, baseline, text, HORIZONTAL_ALIGNMENT_LEFT, -1, size, outline_px, Color(0.02, 0.03, 0.09, 0.94))
	canvas.draw_string(font, baseline, text, HORIZONTAL_ALIGNMENT_LEFT, -1, size, col)


static func _draw_sleek_pod(
	canvas: CanvasItem,
	rect: Rect2,
	accent_a: Color,
	accent_b: Color,
	bg_alpha: float = 0.80,
	slant_ratio: float = 0.16,
	highlight: bool = false,
	aa: bool = true
) -> void:
	var sl := rect.size.y * slant_ratio
	var tl := Vector2(rect.position.x + sl, rect.position.y)
	var tr := Vector2(rect.end.x + sl * 0.35, rect.position.y)
	var br := Vector2(rect.end.x - sl * 0.65, rect.end.y)
	var bl := Vector2(rect.position.x, rect.end.y)

	var sh_off := Vector2(5.0, 6.0)
	var sh_pts := PackedVector2Array([tl + sh_off, tr + sh_off, br + sh_off, bl + sh_off])
	var sh_col := Color(0.01, 0.015, 0.05, bg_alpha * 0.65)
	canvas.draw_colored_polygon(sh_pts, sh_col)

	var c_top := Color(0.10, 0.14, 0.30, minf(0.96, bg_alpha + 0.08)) if highlight else Color(0.045, 0.065, 0.165, bg_alpha)
	var c_bot := Color(0.05, 0.08, 0.20, minf(0.96, bg_alpha + 0.08)) if highlight else Color(0.022, 0.032, 0.095, bg_alpha + 0.06)
	var pts := PackedVector2Array([tl, tr, br, bl])
	var cols := PackedColorArray([c_top, c_top, c_bot, c_bot])
	canvas.draw_polygon(pts, cols)

	var mid_l := tl.lerp(bl, 0.36)
	var mid_r := tr.lerp(br, 0.36)
	var sheen_pts := PackedVector2Array([tl, tr, mid_r, mid_l])
	var sheen_cols := PackedColorArray([
		Color(1.0, 1.0, 1.0, 0.10), Color(1.0, 1.0, 1.0, 0.05),
		Color(1.0, 1.0, 1.0, 0.0), Color(1.0, 1.0, 1.0, 0.01),
	])
	canvas.draw_polygon(sheen_pts, sheen_cols)

	canvas.draw_line(tl, tr, accent_a, 3.2, aa)
	canvas.draw_line(tl, bl, accent_a, 2.8, aa)
	canvas.draw_line(tr, br, accent_b.darkened(0.15), 2.2, aa)
	canvas.draw_line(bl, br, accent_b, 2.4, aa)


func render_all(
	canvas: CanvasItem,
	game: SolsticeGame,
	sim: RaceSim,
	world_view: WorldView3D,
	budget: FrameBudget,
	records: Dictionary,
	prefs: Dictionary
) -> void:
	touch_boxes.clear()
	if sim == null or sim.player == null:
		return
	_aa_lines = (world_view == null) or (world_view.quality_tier != FrameBudget.Tier.SW_PLAYTEST)

	if dealership_open:
		_draw_dealership_showroom(canvas, game)
		return

	if garage_open:
		_draw_garage_tuning_shop(canvas, game)
		return

	if track_select_open:
		_draw_track_select(canvas, game, sim, records)
		return

	if paused:
		_draw_pause_menu(canvas, game, sim, world_view, budget, prefs)
	elif sim.race_finished:
		_draw_results_overlay(canvas, game, sim, records)
	else:
		_draw_driving_hud(canvas, game, sim, records)


func _draw_driving_hud(canvas: CanvasItem, game: SolsticeGame, sim: RaceSim, records: Dictionary) -> void:
	var p := sim.player
	var cx := _view_w * 0.5
	var t_def := sim.track.definition
	var biome_acc: Color = t_def.get("accent", Color(0.24, 0.92, 1.0))
	var biome_sec: Color = t_def.get("secondary", Color(1.0, 0.24, 0.68))

	# 1. TOP-LEFT: ITALIC POSITION POD, SUPERCAR PI SPEC BADGE & DYNAMIC LAP CHEVRONS
	var tl := Rect2(_ox + 22.0, 18.0, 286.0, 108.0)
	var pos_num := sim.get_player_place()
	var pos_col := Color(1.0, 0.84, 0.22) if pos_num == 1 else (Color(0.24, 0.94, 1.0) if pos_num <= 3 else Color(1.0, 0.30, 0.66))
	_draw_sleek_pod(canvas, tl, pos_col, biome_acc, 0.78, 0.16, false, _aa_lines)

	var liv: Dictionary = CarCatalog.get_car(p.livery_id)
	var p_stats := CareerData.compute_stats({"engine": p.upg_engine, "aero": p.upg_aero, "chassis": p.upg_chassis, "nitro": p.upg_nitro}, p.livery_id)
	var car_badge := "#%s • %s (%d)" % [str(liv["num"]), str(p_stats["class_tag"]), int(p_stats["pi"])]
	if game.is_any_series_active():
		car_badge = "R%d/%d • #%s (%d)" % [game.get_series_current_round() + 1, game.get_series_total_rounds(), str(liv["num"]), int(p_stats["pi"])]

	var is_career_solo := (sim.mode == RaceSim.Mode.CAREER) and sim.is_solo_format()
	if not sim.is_solo_format():
		var active_cnt := sim.get_active_car_count()
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(tl.position.x + 24.0, tl.position.y + 4.0), place_label(pos_num), 46, pos_col, HORIZONTAL_ALIGNMENT_LEFT, 5)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(tl.position.x + 122.0, tl.position.y + 24.0), "/ %d" % active_cnt, 22, Color(0.78, 0.86, 0.98), HORIZONTAL_ALIGNMENT_LEFT, 3)
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(tl.end.x - 8.0, tl.position.y + 12.0), car_badge, 13, Color(1.0, 0.78, 0.34) if int(p_stats["pi"]) > 500 else Color(1.0, 0.56, 0.76), HORIZONTAL_ALIGNMENT_RIGHT, 3)
	elif is_career_solo:
		var solo_hdr := "SUPER-LAP" if sim.event_format == CareerData.EventFormat.TIME_ATTACK else "DRIFT GP"
		var live_rk := sim.get_live_medal_rank()
		var rk_txt := CareerData.medal_label(live_rk) if (live_rk >= 1 and live_rk <= 3) else car_badge
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(tl.position.x + 22.0, tl.position.y + 10.0), solo_hdr, 28, Color(0.28, 0.94, 1.0) if sim.event_format == CareerData.EventFormat.TIME_ATTACK else Color(1.0, 0.36, 0.76), HORIZONTAL_ALIGNMENT_LEFT, 4)
		_draw_text_crisp(canvas, FONT_ITALIC if (live_rk >= 1 and live_rk <= 3) else FONT_BOLD, Vector2(tl.end.x - 10.0, tl.position.y + 14.0), rk_txt, 16 if (live_rk >= 1 and live_rk <= 3) else 13, medal_color(live_rk), HORIZONTAL_ALIGNMENT_RIGHT, 3)
	elif sim.mode == RaceSim.Mode.TIME_TRIAL:
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(tl.position.x + 24.0, tl.position.y + 12.0), "TIME ATTACK", 30, Color(0.28, 0.94, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 4)
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(tl.end.x - 8.0, tl.position.y + 48.0), car_badge, 13, Color(1.0, 0.80, 0.32), HORIZONTAL_ALIGNMENT_RIGHT, 2)
	else:
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(tl.position.x + 24.0, tl.position.y + 12.0), "DRIFT TRIAL", 30, Color(1.0, 0.36, 0.72), HORIZONTAL_ALIGNMENT_LEFT, 4)

	var tot_laps := maxi(1, sim.total_laps)
	var disp_lap := mini(p.lap, tot_laps)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(tl.position.x + 18.0, tl.position.y + 70.0), "LAP  %d / %d" % [disp_lap, tot_laps], 20, Color(0.96, 0.98, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 3)

	var pip_area_w := 104.0
	var pip_step := pip_area_w / float(tot_laps)
	var pip_w := clampf(pip_step - 6.0, 12.0, 24.0)
	for lp_i in range(tot_laps):
		var pip_on := (lp_i < disp_lap)
		var pip_cur := (lp_i == disp_lap - 1) and not p.finished
		var pip_c := pos_col if pip_cur else (Color(0.24, 0.96, 0.62) if pip_on else Color(0.14, 0.20, 0.34, 0.85))
		var px := tl.end.x - pip_area_w - 8.0 + float(lp_i) * pip_step
		var py := tl.position.y + 77.0
		var pip_pts := PackedVector2Array([
			Vector2(px + 4.0, py), Vector2(px + pip_w + 4.0, py),
			Vector2(px + pip_w, py + 14.0), Vector2(px, py + 14.0),
		])
		canvas.draw_colored_polygon(pip_pts, pip_c)

	# 1B. CAREER GT EVENT LIVE TELEMETRY POD (Below Top-Left Position Pod!)
	if sim.mode == RaceSim.Mode.CAREER and sim.career_event_id >= 0:
		_draw_career_event_hud_pod(canvas, game, sim)

	# 2. TOP-CENTER: PRECISION DIGITAL STOPWATCH & SECTOR / KNOCKOUT ALERTS
	var tc := Rect2(cx - 190.0, 18.0, 380.0, 86.0)
	_draw_sleek_pod(canvas, tc, Color(1.0, 0.68, 0.20), biome_sec, 0.78, 0.14, false, _aa_lines)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(tc.position.x + 24.0, tc.position.y + 12.0), "LAP TIME", 16, Color(1.0, 0.78, 0.32), HORIZONTAL_ALIGNMENT_LEFT, 3)
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(tc.end.x - 18.0, tc.position.y + 4.0), format_time(p.current_lap_time), 34, Color(1.0, 0.99, 0.96), HORIZONTAL_ALIGNMENT_RIGHT, 4)

	var best_lap := p.best_lap_time if p.best_lap_time > 0.0 else float(records.get("best_lap", 0.0))
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(tc.position.x + 18.0, tc.position.y + 52.0), "BEST LAP", 15, Color(0.42, 0.90, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 3)
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(tc.end.x - 22.0, tc.position.y + 48.0), format_time(best_lap), 22, Color(0.76, 0.95, 1.0), HORIZONTAL_ALIGNMENT_RIGHT, 3)

	if p.speed < -2.2 or p.wrong_way_timer > 0.35:
		if int(_ui_time * 8.0) % 2 == 0:
			var ww_box := Rect2(cx - 196.0, 112.0, 392.0, 38.0)
			_draw_sleek_pod(canvas, ww_box, Color(1.0, 0.22, 0.36), Color(1.0, 0.82, 0.20), 0.94, 0.16, true, _aa_lines)
			var ww_txt := "<< REVERSE GEAR // CHECK DIRECTION >>" if p.speed < -1.5 else "<< CHECK TRACK DIRECTION >>"
			_draw_text_crisp(canvas, FONT_ITALIC, Vector2(cx, 116.0), ww_txt, 18, Color(1.0, 0.92, 0.36), HORIZONTAL_ALIGNMENT_CENTER, 4)
	elif sim.elim_banner_timer > 0.0 and not sim.elim_banner_text.is_empty():
		var eb_box := Rect2(cx - 220.0, 112.0, 440.0, 38.0)
		_draw_sleek_pod(canvas, eb_box, Color(1.0, 0.28, 0.44), Color(1.0, 0.82, 0.24), 0.92, 0.16, true, _aa_lines)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(cx, 116.0), sim.elim_banner_text, 19, Color(1.0, 0.92, 0.38), HORIZONTAL_ALIGNMENT_CENTER, 4)
	elif sim.split_banner_timer > 0.0:
		var sp_good := sim.split_delta_sec <= 0.0
		var sp_col := Color(0.24, 0.98, 0.62) if sp_good else Color(1.0, 0.32, 0.44)
		var sp_box := Rect2(cx - 116.0, 112.0, 232.0, 36.0)
		_draw_sleek_pod(canvas, sp_box, sp_col, sp_col.darkened(0.2), 0.88, 0.16, true, _aa_lines)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(cx, 115.0), sim.split_label, 22, sp_col, HORIZONTAL_ALIGNMENT_CENTER, 3)

	# 3. TOP-RIGHT: NEON CIRCUIT RADAR & PLAYER/RIVAL MARKERS
	var tr := Rect2(_ox + BASE_W - 208.0, 18.0, 186.0, 160.0)
	_draw_sleek_pod(canvas, tr, biome_acc, biome_sec, 0.74, 0.10, false, _aa_lines)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(tr.position.x + 20.0, tr.position.y + 6.0), sim.track.short_name, 13, biome_acc.lightened(0.25), HORIZONTAL_ALIGNMENT_LEFT, 2)

	var map_c := tr.get_center() + Vector2(2.0, 8.0)
	var map_r := 58.0
	if _map_cache_track_id != sim.track.track_id or map_c.distance_squared_to(_map_cache_c) > 0.25 or absf(map_r - _map_cache_r) > 0.25 or _map_poly_bg.is_empty():
		_rebuild_minimap_cache(sim.track, map_c, map_r)
	canvas.draw_polyline(_map_poly_bg, Color(0.02, 0.03, 0.10, 0.92), 7.5, _aa_lines)
	canvas.draw_polyline(_map_poly_s1, Color(0.26, 0.92, 1.0), 3.2, _aa_lines)
	canvas.draw_polyline(_map_poly_s2, Color(1.0, 0.80, 0.24), 3.2, _aa_lines)
	canvas.draw_polyline(_map_poly_s3, Color(1.0, 0.32, 0.68), 3.2, _aa_lines)

	canvas.draw_circle(_map_sf_2d, 5.0, Color(0.04, 0.05, 0.12))
	canvas.draw_circle(_map_sf_2d, 3.5, Color(1.0, 0.92, 0.32))

	if sim.ghost_active:
		var gp_2d := map_c + sim.track.world_to_minimap(sim.ghost_pos) * map_r
		canvas.draw_circle(gp_2d, 4.5, Color(0.28, 0.96, 1.0, 0.90))

	for c in sim.cars:
		if c.is_player or c.eliminated:
			continue
		var cp_2d := map_c + sim.track.world_to_minimap(c.world_pos) * map_r
		var lc: Color = CarUpgrades3D.resolve_car_colors(c.livery_id, c.paint_id)["body"]
		canvas.draw_circle(cp_2d, 4.8, Color(0.02, 0.03, 0.09))
		canvas.draw_circle(cp_2d, 3.4, lc)

	var pp_2d := map_c + sim.track.world_to_minimap(p.world_pos) * map_r
	canvas.draw_circle(pp_2d, 6.8, Color(1.0, 0.20, 0.44, 0.45))
	canvas.draw_circle(pp_2d, 5.2, Color(0.02, 0.03, 0.09))
	canvas.draw_circle(pp_2d, 3.8, Color(1.0, 0.98, 0.96))

	# 4. STARTING GRID COUNTDOWN SIGNAL GANTRY
	if not sim.race_started:
		var cd_box := Rect2(cx - 172.0, 144.0, 344.0, 84.0)
		_draw_sleek_pod(canvas, cd_box, Color(1.0, 0.22, 0.44), Color(1.0, 0.72, 0.20), 0.88, 0.14, false, _aa_lines)
		var lit_lamps := clampi(4 - ceili(sim.countdown), 1, 3)
		for l_i in range(3):
			var l_pos := Vector2(cx - 72.0 + float(l_i) * 72.0, 174.0)
			var l_on := (l_i < lit_lamps)
			canvas.draw_circle(l_pos, 15.0, Color(0.03, 0.04, 0.10))
			if l_on:
				canvas.draw_circle(l_pos, 18.0, Color(1.0, 0.18, 0.34, 0.34))
				canvas.draw_circle(l_pos, 12.5, Color(1.0, 0.20, 0.32))
				canvas.draw_circle(l_pos - Vector2(3.0, 3.0), 4.5, Color(1.0, 0.82, 0.82))
			else:
				canvas.draw_circle(l_pos, 12.0, Color(0.22, 0.10, 0.16))
		var cd_msg := ("ROLLING %.0f KM/H // GET READY" % sim.rolling_start_kmh) if sim.rolling_start_kmh > 0.0 else "GET READY  //  REV ENGINE"
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(cx, 198.0), cd_msg, 18, Color(1.0, 0.86, 0.36), HORIZONTAL_ALIGNMENT_CENTER, 3)
	elif p.total_race_time < 0.85 and p.lap == 1:
		var go_box := Rect2(cx - 110.0, 144.0, 220.0, 56.0)
		_draw_sleek_pod(canvas, go_box, Color(0.22, 1.0, 0.62), Color(0.24, 0.90, 1.0), 0.90, 0.18, true, _aa_lines)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(cx, 149.0), "GO!!", 38, Color(0.36, 1.0, 0.68), HORIZONTAL_ALIGNMENT_CENTER, 5)

	# 5. BOTTOM-LEFT: 3-CHAMBER NITRO OVERDRIVE GAUGE & CIRCUIT BADGE
	var bl := Rect2(_ox + 22.0, _view_h - 122.0, 336.0, 100.0)
	var tier := p.get_drift_tier()
	var nitro_col := biome_acc
	if p.boost_timer > 0.0:
		nitro_col = Color(1.0, 0.74, 0.18)
	elif tier == 2:
		nitro_col = Color(1.0, 0.78, 0.18)
	elif tier >= 3:
		nitro_col = Color(1.0, 0.24, 0.76)
	_draw_sleek_pod(canvas, bl, nitro_col, biome_sec, 0.80, 0.16, p.boost_timer > 0.0 or tier >= 2, _aa_lines)

	var status_txt := "DRIFT NITRO"
	if p.boost_timer > 0.0:
		status_txt = "<< NITRO OVERDRIVE >>"
	elif p.is_drifting:
		status_txt = "DRIFT  +%d PTS" % roundi(p.active_drift_points)
	elif p.slipstream_level > 0.35:
		status_txt = ">> SLIPSTREAM TOW <<"
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(bl.position.x + 22.0, bl.position.y + 8.0), status_txt, 20, nitro_col, HORIZONTAL_ALIGNMENT_LEFT, 3)

	var max_b_dur := 1.82 + float(p.upg_nitro) * 0.13
	var total_charge := (p.boost_timer / max_b_dur) * 3.0 if p.boost_timer > 0.0 else p.drift_charge
	var tank_cols: Array[Color] = [Color(0.24, 0.92, 1.0), Color(1.0, 0.76, 0.18), Color(1.0, 0.22, 0.76)]
	for t_i in range(3):
		var tx := bl.position.x + 20.0 + float(t_i) * 98.0
		var ty := bl.position.y + 42.0
		var tw := 88.0
		var th := 18.0
		var t_sl := 8.0
		var bg_t := PackedVector2Array([
			Vector2(tx + t_sl, ty), Vector2(tx + tw + t_sl, ty),
			Vector2(tx + tw, ty + th), Vector2(tx, ty + th),
		])
		canvas.draw_colored_polygon(bg_t, Color(0.08, 0.11, 0.22, 0.95))

		var fill := clampf(total_charge - float(t_i), 0.0, 1.0)
		if fill > 0.01:
			var fw := tw * fill
			var fg_t := PackedVector2Array([
				Vector2(tx + t_sl, ty), Vector2(tx + fw + t_sl, ty),
				Vector2(tx + fw, ty + th), Vector2(tx, ty + th),
			])
			canvas.draw_colored_polygon(fg_t, tank_cols[t_i])
			var gl_t := PackedVector2Array([
				Vector2(tx + t_sl, ty + 2.0), Vector2(tx + fw + t_sl - 1.0, ty + 2.0),
				Vector2(tx + fw + t_sl - 3.0, ty + 6.0), Vector2(tx + t_sl - 2.0, ty + 6.0),
			])
			canvas.draw_colored_polygon(gl_t, Color(1.0, 1.0, 1.0, 0.42))
		canvas.draw_polyline(PackedVector2Array([bg_t[0], bg_t[1], bg_t[2], bg_t[3], bg_t[0]]), tank_cols[t_i].darkened(0.35), 1.6, _aa_lines)

	var is_drift_focus := (sim.mode == RaceSim.Mode.DRIFT_TRIAL) or (sim.mode == RaceSim.Mode.CAREER and sim.event_format == CareerData.EventFormat.DRIFT_SHOWDOWN) or (p.drift_score > 0)
	var sub_txt := ("STYLE  %d PTS" % p.drift_score) if is_drift_focus else ("%02d // %s" % [sim.track.track_id + 1, sim.track.track_name])
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(bl.position.x + 16.0, bl.position.y + 68.0), sub_txt, 15, Color(0.86, 0.92, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 3)

	# 6. BOTTOM-RIGHT: SWEEPING RADIAL ARC TACHOMETER, NEEDLE, GEAR & ITALIC SPEEDOMETER!
	var br := Rect2(_ox + BASE_W - 332.0, _view_h - 146.0, 310.0, 124.0)
	var max_rpm := p.base_redline_rpm + float(p.upg_engine) * 185.0
	var redline := p.rpm >= (max_rpm - 550.0) and (int(_ui_time * 18.0) % 2 == 0)
	var tach_acc := Color(1.0, 0.20, 0.42) if redline else biome_acc
	_draw_sleek_pod(canvas, br, tach_acc, Color(1.0, 0.72, 0.20), 0.82, 0.14, redline, _aa_lines)

	var dial_c := Vector2(br.position.x + 76.0, br.position.y + 72.0)
	var dial_r := 50.0
	var a_start := deg_to_rad(145.0)
	var a_span := deg_to_rad(235.0)
	if dial_c.distance_squared_to(_tach_cache_c) > 0.25 or _tach_seg_polys.is_empty():
		_rebuild_tach_cache(dial_c, dial_r, a_start, a_span)

	canvas.draw_polyline(_tach_bg_poly, Color(0.10, 0.14, 0.28, 0.95), 11.0, _aa_lines)

	var rpm_norm := clampf((p.rpm - 1000.0) / (max_rpm - 1000.0), 0.0, 1.0)
	var seg_count := 24
	for s_i in range(seg_count):
		var f0 := float(s_i) / float(seg_count)
		var sc := Color(0.22, 0.94, 1.0) if s_i < 14 else (Color(1.0, 0.78, 0.18) if s_i < 19 else Color(1.0, 0.18, 0.44))
		var lit := f0 <= rpm_norm
		canvas.draw_polyline(_tach_seg_polys[s_i], sc if lit else Color(0.14, 0.18, 0.32, 0.65), 9.5, _aa_lines)

	var needle_ang := a_start + a_span * rpm_norm
	var needle_dir := Vector2(cos(needle_ang), sin(needle_ang))
	canvas.draw_line(dial_c + needle_dir * 18.0, dial_c + needle_dir * (dial_r + 5.0), Color(1.0, 0.96, 0.86), 3.2, _aa_lines)
	canvas.draw_circle(dial_c, 22.0, Color(0.05, 0.08, 0.18, 0.96))
	canvas.draw_polyline(_tach_ring_poly, Color(1.0, 0.78, 0.24, 0.85), 2.0, _aa_lines)

	var gear_str := "R" if p.speed < -0.5 else str(p.gear)
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(dial_c.x, dial_c.y - 17.0), gear_str, 26, Color(1.0, 0.86, 0.26), HORIZONTAL_ALIGNMENT_CENTER, 3)

	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(br.end.x - 22.0, br.position.y + 12.0), str(p.get_speed_kmh()), 56, Color(1.0, 0.99, 0.96), HORIZONTAL_ALIGNMENT_RIGHT, 5)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(br.end.x - 24.0, br.position.y + 82.0), "KM/H", 18, Color(0.46, 0.90, 1.0), HORIZONTAL_ALIGNMENT_RIGHT, 3)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(br.position.x + 144.0, br.position.y + 84.0), "%d RPM" % roundi(p.rpm), 14, Color(0.76, 0.84, 0.96), HORIZONTAL_ALIGNMENT_LEFT, 2)


func _draw_career_event_hud_pod(canvas: CanvasItem, game: SolsticeGame, sim: RaceSim) -> void:
	var ev := CareerData.get_event(sim.career_event_id)
	var lg := CareerData.get_league(int(ev["league"]))
	var lg_acc: Color = lg.get("accent", Color(0.26, 0.94, 1.0))
	var pod := Rect2(_ox + 22.0, 134.0, 286.0, 56.0)
	var fmt := sim.event_format

	if fmt == CareerData.EventFormat.ELIMINATION:
		var active_cnt := sim.get_active_car_count()
		var pos_num := sim.get_player_place()
		var danger := (pos_num >= active_cnt and active_cnt > 1) or (sim.elim_timer <= 4.5)
		var pulse := danger and (int(_ui_time * 12.0) % 2 == 0)
		var ko_acc := Color(1.0, 0.24, 0.42) if danger else Color(1.0, 0.80, 0.22)
		_draw_sleek_pod(canvas, pod, ko_acc, lg_acc, 0.86, 0.14, pulse, _aa_lines)
		var safety_txt := "DANGER • LAST!" if (pos_num >= active_cnt and active_cnt > 1) else ("SAFE (%s/%d)" % [place_label(pos_num), active_cnt])
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(pod.position.x + 16.0, pod.position.y + 7.0), "KNOCKOUT  •  " + safety_txt, 13, ko_acc.lightened(0.2), HORIZONTAL_ALIGNMENT_LEFT, 2)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(pod.position.x + 16.0, pod.position.y + 26.0), "KO IN  %.1fS" % sim.elim_timer, 20, Color(1.0, 0.96, 0.86), HORIZONTAL_ALIGNMENT_LEFT, 3)
	elif fmt == CareerData.EventFormat.TOUGE_DUEL:
		var gap := sim.get_duel_gap_seconds()
		var ahead := gap <= 0.0
		var d_acc := Color(0.28, 1.0, 0.66) if ahead else Color(1.0, 0.30, 0.56)
		_draw_sleek_pod(canvas, pod, d_acc, lg_acc, 0.84, 0.14, false, _aa_lines)
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(pod.position.x + 16.0, pod.position.y + 7.0), "1V1 // VS " + sim.boss_name, 13, Color(1.0, 0.86, 0.32), HORIZONTAL_ALIGNMENT_LEFT, 2)
		var gap_str := ("AHEAD  -%.2fS" % absf(gap)) if ahead else ("BEHIND  +%.2fS" % absf(gap))
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(pod.position.x + 16.0, pod.position.y + 26.0), gap_str, 19, d_acc, HORIZONTAL_ALIGNMENT_LEFT, 3)
	elif fmt == CareerData.EventFormat.OVERTAKE_CHALLENGE:
		var passed := sim.get_overtakes_completed()
		var total_riv := maxi(1, sim.cars.size() - 1)
		var all_done := passed >= total_riv
		var ov_acc := Color(0.28, 1.0, 0.66) if all_done else Color(0.26, 0.94, 1.0)
		_draw_sleek_pod(canvas, pod, ov_acc, lg_acc, 0.84, 0.14, all_done, _aa_lines)
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(pod.position.x + 16.0, pod.position.y + 7.0), "OVERTAKE MISSION", 13, Color(1.0, 0.84, 0.34), HORIZONTAL_ALIGNMENT_LEFT, 2)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(pod.position.x + 16.0, pod.position.y + 26.0), "PASSED  %d / %d  CARS" % [passed, total_riv], 19, ov_acc, HORIZONTAL_ALIGNMENT_LEFT, 3)
	elif fmt == CareerData.EventFormat.TIME_ATTACK and sim.target_medals.size() >= 3:
		var mr := sim.get_live_medal_rank()
		_draw_sleek_pod(canvas, pod, medal_color(mr if mr > 0 else 1), lg_acc, 0.84, 0.14, mr == 1, _aa_lines)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(pod.position.x + 16.0, pod.position.y + 6.0), "GOLD  " + format_time(sim.target_medals[0]), 16, Color(1.0, 0.88, 0.26), HORIZONTAL_ALIGNMENT_LEFT, 3)
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(pod.position.x + 16.0, pod.position.y + 30.0), "SLV %s  •  BRZ %s" % [format_time(sim.target_medals[1]), format_time(sim.target_medals[2])], 12, Color(0.78, 0.90, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 2)
	elif fmt == CareerData.EventFormat.DRIFT_SHOWDOWN and sim.target_medals.size() >= 3:
		var mr_d := sim.get_live_medal_rank()
		_draw_sleek_pod(canvas, pod, medal_color(mr_d if mr_d > 0 else 1), lg_acc, 0.84, 0.14, mr_d == 1, _aa_lines)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(pod.position.x + 16.0, pod.position.y + 6.0), "GOLD  %d PTS" % roundi(sim.target_medals[0]), 16, Color(1.0, 0.88, 0.26), HORIZONTAL_ALIGNMENT_LEFT, 3)
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(pod.position.x + 16.0, pod.position.y + 30.0), "SLV %d  •  BRZ %d PTS" % [roundi(sim.target_medals[1]), roundi(sim.target_medals[2])], 12, Color(0.78, 0.90, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 2)
	elif fmt == CareerData.EventFormat.CHAMPIONSHIP:
		_draw_sleek_pod(canvas, pod, Color(1.0, 0.84, 0.24), lg_acc, 0.84, 0.14, false, _aa_lines)
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(pod.position.x + 16.0, pod.position.y + 7.0), "GT SERIES  •  RACE %d / %d" % [game.get_series_current_round() + 1, game.get_series_total_rounds()], 13, Color(1.0, 0.86, 0.34), HORIZONTAL_ALIGNMENT_LEFT, 2)
		var p_pts := game.get_player_cup_points()
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(pod.position.x + 16.0, pod.position.y + 26.0), "STANDINGS: %s (%d PTS)" % [place_label(game.get_player_cup_rank()), p_pts], 17, Color(0.46, 0.98, 0.78), HORIZONTAL_ALIGNMENT_LEFT, 3)
	else:
		_draw_sleek_pod(canvas, pod, lg_acc, Color(1.0, 0.78, 0.24), 0.82, 0.14, false, _aa_lines)
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(pod.position.x + 16.0, pod.position.y + 7.0), CareerData.format_badge(fmt) + "  •  " + str(lg["tab"]), 12, lg_acc.lightened(0.22), HORIZONTAL_ALIGNMENT_LEFT, 2)
		var ev_title := str(ev["name"])
		if ev_title.length() > 28:
			ev_title = ev_title.substr(0, 27) + "."
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(pod.position.x + 16.0, pod.position.y + 27.0), ev_title, 15, Color(1.0, 0.97, 0.90), HORIZONTAL_ALIGNMENT_LEFT, 3)


# Menu coordinates are in the central 4:3 safe area. Only the scenery expands.
const INK := Color("#0b1424")
const PANEL := Color("#111e32")
const ROW := Color("#1c3049")
const DIVIDER := Color("#415874")
const PAPER := Color("#f7faff")
const MUTED := Color("#c0d2e8")
const AMBER := Color("#ffcb50")
const MODES := ["Arcade GP", "Time trial + ghost", "Drift trial", "Grand Prix Cup", "GT Career"]


func _box(x: float, y: float, w: float, h: float) -> Rect2:
	return Rect2(_ox + x, y, w, h)


func _label(canvas: CanvasItem, rect: Rect2, text: String, size: int, color: Color = PAPER,
		align: int = HORIZONTAL_ALIGNMENT_LEFT, font: Font = FONT_BOLD) -> void:
	# Measure actual glyphs, leaving room for italic overhang on either side.
	var width := rect.size.x - 4.0
	var measured := font.get_string_size(text, HORIZONTAL_ALIGNMENT_LEFT, -1, size).x
	if measured > width:
		size = maxi(22, floori(size * width / measured))
	var baseline := rect.get_center().y + (font.get_ascent(size) - font.get_descent(size)) * 0.5
	canvas.draw_string(font, Vector2(rect.position.x + 2, baseline).round(), text, align, width, size, color)


func _button(canvas: CanvasItem, rect: Rect2, kind: String, index: int, focused: bool) -> Color:
	touch_boxes.append({"rect": rect, "kind": kind, "index": index})
	canvas.draw_rect(rect, AMBER if focused else ROW)
	if focused:
		var tip := Vector2(rect.position.x + 21, rect.get_center().y)
		canvas.draw_colored_polygon(PackedVector2Array([tip, tip + Vector2(-11, -10), tip + Vector2(-11, 10)]), INK)
	return INK if focused else PAPER


func _header(canvas: CanvasItem, game: SolsticeGame, title: String, detail: String) -> void:
	canvas.draw_rect(Rect2(0, 0, _view_w, 94), INK)
	for i in range(3):
		var p := Vector2(_ox + 24 + i * 16, 23)
		canvas.draw_colored_polygon(PackedVector2Array([p, p + Vector2(11, 0), p + Vector2(-3, 48), p + Vector2(-14, 48)]), AMBER)
	_label(canvas, _box(80, 0, 300, 94), "SOLSTICE GP", 40, PAPER, HORIZONTAL_ALIGNMENT_LEFT, FONT_ITALIC)
	_label(canvas, _box(383, 0, 355, 94), title, 34)
	_label(canvas, _box(738, 0, 230, 94), detail, 25, MUTED, HORIZONTAL_ALIGNMENT_RIGHT)
	_label(canvas, _box(980, 0, 275, 94), CareerData.format_credits(int(game.career["credits"])), 31, AMBER, HORIZONTAL_ALIGNMENT_RIGHT)


func _footer(canvas: CanvasItem, text: String) -> void:
	canvas.draw_rect(Rect2(0, 894, _view_w, _view_h - 894), INK)
	_label(canvas, _box(20, 894, 1240, 66), text, 25, PAPER, HORIZONTAL_ALIGNMENT_CENTER)


func _notice(canvas: CanvasItem, rect: Rect2, text: String) -> void:
	# Long regulation and purchase confirmations keep their button prompts.
	var lines := PackedStringArray()
	var line := ""
	for word in text.split(" ", false):
		var candidate := word if line.is_empty() else line + " " + word
		if FONT_BOLD.get_string_size(candidate, HORIZONTAL_ALIGNMENT_LEFT, -1, 24).x > rect.size.x - 36:
			lines.append(line)
			line = word
		else:
			line = candidate
	lines.append(line)
	rect.size.y = 20 + 34 * lines.size()
	canvas.draw_rect(rect, INK)
	canvas.draw_rect(Rect2(rect.position, Vector2(6, rect.size.y)), AMBER)
	for i in range(lines.size()):
		_label(canvas, Rect2(rect.position + Vector2(16, 10 + 34*i), Vector2(rect.size.x - 32, 34)), lines[i], 24, AMBER, HORIZONTAL_ALIGNMENT_CENTER)


func _draw_track_select(canvas: CanvasItem, game: SolsticeGame, sim: RaceSim, records: Dictionary) -> void:
	var career := selected_mode == RaceSim.Mode.CAREER
	var nin := bool(game.prefs["nintendo_glyphs"])
	var page := selected_league if career else selected_cup
	var tabs := CareerData.LEAGUE_COUNT if career else TrackCatalog.CUP_COUNT
	var tab_w := 1240.0 / tabs
	var eid := get_highlighted_career_event_id()
	var tid := get_highlighted_track_id()
	var ev := CareerData.get_event(eid)
	var spec := CarCatalog.get_car(selected_livery)
	var build := game.get_build_for_car(selected_livery)
	var stats := CareerData.compute_stats(build["equipped_levels"], selected_livery)
	var medals := CareerData.total_career_medals(game.career)
	var unlocked := not career or CareerData.is_league_unlocked(game.career, page)
	var rules := CareerData.check_event_regulation(eid, game.career, selected_livery, nin) if career else {"ok": true}
	_header(canvas, game, "Career Hall" if career else "World Tour", "%d / 20 medals" % medals)
	canvas.draw_rect(_box(0, 94, 1280, 98), PANEL)
	for i in range(tabs):
		var r := _box(20 + i * tab_w, 98, tab_w - 4, 84)
		var name_text := ""
		var progress := ""
		if career:
			var league := CareerData.get_league(i)
			name_text = str(league["tab"])
			progress = "%d / 4 medals" % CareerData.count_league_medals(game.career, i)
			if not CareerData.is_league_unlocked(game.career, i):
				progress = "Needs %d medals" % int(league["req_medals"])
			elif CareerData.count_league_golds(game.career, i) == 4:
				progress = "4 / 4 gold"
		else:
			name_text = TrackCatalog.CUP_NAMES[i]
			var rank := int(records.get("cup_trophies", {}).get(str(i), 0))
			progress = trophy_label(rank) if rank > 0 else "Circuits %02d – %02d" % [i*4+1, i*4+4]
		touch_boxes.append({"rect": r, "kind": "select_league" if career else "select_cup", "index": i})
		if page == i:
			canvas.draw_rect(r, ROW)
			canvas.draw_rect(Rect2(r.position + Vector2(0, 80), Vector2(r.size.x, 4)), AMBER)
		_label(canvas, Rect2(r.position, Vector2(r.size.x, 42)), name_text, 27, AMBER if page == i else PAPER, HORIZONTAL_ALIGNMENT_CENTER)
		_label(canvas, Rect2(r.position + Vector2(0, 40), Vector2(r.size.x, 36)), progress, 23, MUTED, HORIZONTAL_ALIGNMENT_CENTER)

	canvas.draw_rect(_box(12, 194, 578, 690), INK)
	for i in range(4):
		var idx := page * 4 + i
		var event := CareerData.get_event(idx) if career else {}
		var track_id := int(event["track_id"]) if career else idx
		var route := TrackCatalog.get_track_def(track_id)
		var best := CareerData.get_event_best_place(game.career, idx) if career else int(game.get_track_record(idx).get("best_place", 0))
		var y := 204 + i * 124
		var r := _box(22, y, 558, 116)
		var fg := _button(canvas, r, "select_track", i, select_row == i)
		var sub := INK if i == select_row else MUTED
		if i == _event_row and select_row > 3:
			canvas.draw_rect(r, AMBER, false, 3.0)
		_label(canvas, _box(50, y+7, 516, 52), str(event["name"] if career else route["name"]), 31, fg)
		var details := "%s   •   %d laps" % [route["short_name"], event["laps"]] if career else "Best lap   " + format_time(float(game.get_track_record(idx).get("best_lap", 0.0)))
		if career and int(event["format"]) == CareerData.EventFormat.CHAMPIONSHIP:
			details = "Series   •   3 races"
		_label(canvas, _box(50, y+58, 341, 46), details, 25, sub)
		var badge := ("Locked" if not unlocked else ("No. %02d" % (idx+1)))
		if best in [1, 2, 3]:
			badge = CareerData.medal_label(best)
		_label(canvas, _box(398, y+58, 162, 46), badge, 24, fg, HORIZONTAL_ALIGNMENT_RIGHT)

	# Keep the live flyover clear above the course notes.
	if not select_notice.is_empty():
		_notice(canvas, _box(604, 204, 652, 0), select_notice)
	canvas.draw_rect(_box(604, 425, 652, 267), PANEL)
	_label(canvas, _box(620, 430, 616, 50), sim.track.track_name, 32, PAPER, HORIZONTAL_ALIGNMENT_LEFT, FONT_ITALIC)
	var map_c := Vector2(_ox + 709, 579)
	if _map_cache_track_id != tid or map_c != _map_cache_c or _map_poly_bg.is_empty():
		_rebuild_minimap_cache(sim.track, map_c, 84.0)
	canvas.draw_polyline(_map_poly_bg, PAPER, 5, true)
	canvas.draw_circle(_map_sf_2d, 9, INK)
	canvas.draw_circle(_map_sf_2d, 6, AMBER)
	var notes: Array[String] = []
	if career:
		var fmt := int(ev["format"])
		var goal := "%d cars   •   %.2f km per lap" % [sim.cars.size(), sim.track.total_length / 1000.0]
		match fmt:
			CareerData.EventFormat.TIME_ATTACK:
				goal = "Gold %s   •   Silver %s" % [format_time(ev["targets"][0]), format_time(ev["targets"][1])]
			CareerData.EventFormat.DRIFT_SHOWDOWN:
				goal = "Gold %d   •   Silver %d pts" % [ev["targets"][0], ev["targets"][1]]
			CareerData.EventFormat.TOUGE_DUEL:
				goal = "Beat " + str(ev["boss_name"])
			CareerData.EventFormat.ELIMINATION:
				goal = "Last car out every %.1f s" % ev["elim_interval"]
			CareerData.EventFormat.OVERTAKE_CHALLENGE:
				goal = "Pass all 5 cars   •   %d km/h start" % ev["rolling_kmh"]
			CareerData.EventFormat.CHAMPIONSHIP:
				goal = "Most points over 3 races"
		var prize := "Gold prize   " + CareerData.format_credits(int(ev["purses"][0]))
		if ev.has("series_bonus"):
			prize = "Cup bonus   " + CareerData.format_credits(int(ev["series_bonus"][0]))
		notes = [CareerData.format_badge(fmt), goal, CareerData.describe_event_regulation(eid), prize]
	else:
		var rec := game.get_track_record(tid)
		notes = [MODES[selected_mode], "%.2f km   •   %.1f m elevation" % [sim.track.total_length / 1000, sim.track.elevation_span],
			"Best lap   " + format_time(float(rec.get("best_lap", 0.0))), "Best drift   %d pts" % rec.get("best_drift", 0)]
	for i in range(notes.size()):
		_label(canvas, _box(816, 483 + i*48, 424, 46), notes[i], 25, AMBER if i == 0 else PAPER)

	for i in range(2):
		var y := 706 + i*88
		var fg := _button(canvas, _box(22, y, 558, 80), "select_mode" if i == 0 else "select_car", 0, select_row == i+4)
		_label(canvas, _box(50, y, 134, 80), "Mode" if i == 0 else "PI %d" % stats["pi"], 26, fg)
		var value := str(MODES[selected_mode]) if i == 0 else "#%s %s" % [spec["num"], spec["short_name"]]
		_label(canvas, _box(184, y, 378, 80), "‹  " + value + "  ›", 28, fg, HORIZONTAL_ALIGNMENT_RIGHT)
	var launch := "Start cup" if selected_mode == RaceSim.Mode.GRAND_PRIX_CUP else "Race"
	if not unlocked:
		launch = "Locked"
	elif not rules["ok"]:
		launch = "Auto-fit" if rules["can_autofit"] else "See rules"
	var actions := ["Dealership", "Tuning", launch]
	var roles := ["dealer", "garage", "confirm"]
	for i in range(3):
		var x := 604 + i*220
		var fg := _button(canvas, _box(x, 706, 212, 168), "select_" + ["dealership", "garage", "go"][i], 0, select_row == i+6)
		_label(canvas, _box(x+9, 729, 194, 52), InputSetup.glyph(roles[i], nin), 26, INK if select_row == i+6 else AMBER, HORIZONTAL_ALIGNMENT_CENTER)
		_label(canvas, _box(x+18, 781, 180, 56), actions[i], 30, fg, HORIZONTAL_ALIGNMENT_CENTER)
	var hint := "%s  Select       %s  Change %s       %s  Confirm" % [InputSetup.glyph("nav", nin), InputSetup.glyph("page", nin), "league" if career else "cup", InputSetup.glyph("confirm", nin)]
	if game._track_select_return_to_pause:
		hint += "       %s  Resume" % InputSetup.glyph("cancel", nin)
	_footer(canvas, hint)


func _comparison(canvas: CanvasItem, current: Dictionary, preview: Dictionary, title: String) -> void:
	canvas.draw_rect(_box(20, 631, 626, 243), PANEL)
	_label(canvas, _box(36, 636, 280, 51), title, 28, AMBER, HORIZONTAL_ALIGNMENT_LEFT, FONT_ITALIC)
	_label(canvas, _box(315, 636, 315, 51), "%d km/h    %d rpm" % [preview["top_kmh"], preview["redline_rpm"]], 24, PAPER, HORIZONTAL_ALIGNMENT_RIGHT)
	var names := ["Top speed", "Acceleration", "Cornering", "Braking", "Nitro"]
	var keys := ["speed", "accel", "handling", "braking", "nitro"]
	for i in range(5):
		var y := 688 + i * 35
		_label(canvas, _box(36, y, 175, 35), names[i], 23, MUTED)
		var value := float(preview[keys[i]])
		var base := float(current[keys[i]])
		canvas.draw_rect(_box(214, y+11, 412, 14), DIVIDER)
		canvas.draw_rect(_box(214, y+11, value * 412, 14), PAPER)
		if value > base:
			canvas.draw_rect(_box(214 + base*412, y+11, (value-base)*412, 14), AMBER)
		elif value < base:
			canvas.draw_rect(_box(212 + base*412, y+6, 4, 24), AMBER)


func _back_label(target: String) -> String:
	match target:
		"pause": return "Back to pause menu"
		"results": return "Back to results"
		_: return "Back to race selection"


func _draw_dealership_showroom(canvas: CanvasItem, game: SolsticeGame) -> void:
	var nin := bool(game.prefs["nintendo_glyphs"])
	var active := game.get_active_car_id()
	var car := CarCatalog.get_car(dealership_index)
	var owned := CareerData.is_car_owned(game.career, dealership_index)
	var cost := int(car["price"])
	var wallet := int(game.career["credits"])
	var selected := CareerData.compute_stats(game.get_build_for_car(dealership_index)["equipped_levels"], dealership_index)
	var current := CareerData.compute_stats(game.get_build_for_car(active)["equipped_levels"], active)
	_header(canvas, game, "Dealership", "%d / 8 owned" % CareerData.get_owned_car_ids(game.career).size())
	canvas.draw_rect(_box(20, 112, 626, 106), PANEL)
	_label(canvas, _box(36, 114, 595, 54), "#%s  %s" % [car["num"], car["name"]], 34, PAPER, HORIZONTAL_ALIGNMENT_LEFT, FONT_ITALIC)
	_label(canvas, _box(36, 168, 595, 42), "%s    •    %s    •    Max PI %d" % [car["drivetrain"], car["engine_spec"], selected["max_pi"]], 25, MUTED)
	if not dealership_notice.is_empty():
		_notice(canvas, _box(20, 228, 626, 0), dealership_notice)
	var title := "PI %d" % selected["pi"]
	if active != dealership_index:
		title += "  (%+d)" % (int(selected["pi"]) - int(current["pi"]))
	_comparison(canvas, current, selected, title)
	canvas.draw_rect(_box(656, 100, 614, 785), INK)
	for i in range(CarCatalog.CAR_COUNT):
		var entry := CarCatalog.get_car(i)
		var y := 110 + 76*i
		var fg := _button(canvas, _box(666, y, 594, 70), "dealership_row", i, dealership_index == i)
		var tag := CareerData.format_credits(int(entry["price"]))
		if CareerData.is_car_owned(game.career, i):
			tag = "Driving" if i == active else "Owned"
		_label(canvas, _box(694, y, 382, 70), "#%s  %s" % [entry["num"], entry["short_name"]], 29, fg)
		_label(canvas, _box(1076, y, 166, 70), tag, 25, fg, HORIZONTAL_ALIGNMENT_RIGHT)
	var action := "Open tuning" if dealership_index == active else "Drive this car"
	if not owned:
		action = "Confirm purchase" if game._pending_buy_car_id == dealership_index else "Buy car"
		if wallet < cost:
			action = "Need %s more" % CareerData.format_credits(cost - wallet)
	var buy := _box(666, 726, 594, 72)
	touch_boxes.append({"rect": buy, "kind": "dealership_buy", "index": dealership_index})
	canvas.draw_rect(buy, PANEL)
	if owned or wallet >= cost:
		action = InputSetup.glyph("confirm", nin) + "   " + action
	_label(canvas, buy, action, 29, AMBER, HORIZONTAL_ALIGNMENT_CENTER)
	var back := _box(666, 806, 594, 68)
	_button(canvas, back, "dealership_back", 0, false)
	_label(canvas, back, InputSetup.glyph("cancel", nin) + "   " + _back_label(game._dealership_return_target), 25, PAPER, HORIZONTAL_ALIGNMENT_CENTER)
	_footer(canvas, "%s  Browse       %s  Rotate       %s  Tune       %s  Back" % [InputSetup.glyph("nav", nin), InputSetup.glyph("page", nin), InputSetup.glyph("garage", nin), InputSetup.glyph("cancel", nin)])


func _draw_garage_tuning_shop(canvas: CanvasItem, game: SolsticeGame) -> void:
	var nin := bool(game.prefs["nintendo_glyphs"])
	var cid := game.get_active_car_id()
	var car := CarCatalog.get_car(cid)
	var levels := game.get_equipped_upgrades()
	var stats := CareerData.compute_stats(levels, cid)
	var preview := game.get_garage_preview_spec()
	var next := CareerData.compute_stats(preview["levels"], cid)
	_header(canvas, game, "Tuning shop", "#%s  •  PI %d" % [car["num"], stats["pi"]])
	var title := "PI %d" % stats["pi"]
	if next["pi"] != stats["pi"]:
		title += "  ›  %d" % next["pi"]
	_comparison(canvas, stats, next, title)
	canvas.draw_rect(_box(656, 100, 614, 785), INK)
	var action := "Select"
	for i in range(4):
		var k := CareerData.UPGRADE_KEYS[i]
		var tree: Dictionary = CareerData.UPGRADE_TREES[k]
		var own := int(game.career["owned_levels"].get(k, 0))
		var equipped := int(levels.get(k, 0))
		var y := 110 + 101*i
		var fg := _button(canvas, _box(666, y, 594, 95), "garage_row", i, garage_row == i)
		var sub := INK if garage_row == i else MUTED
		_label(canvas, _box(694, y+2, 378, 47), tree["title"], 27, fg)
		_label(canvas, _box(1080, y+2, 162, 47), "Stage %d / 4" % equipped, 24, fg, HORIZONTAL_ALIGNMENT_RIGHT)
		var price := "Owned" if own == 4 else CareerData.format_credits(int(tree["costs"][own+1]))
		var stage := mini(4, own + 1)
		_label(canvas, _box(694, y+46, 340, 42), "Stage 4 owned" if own == 4 else "Upgrade to stage %d" % stage, 24, sub)
		_label(canvas, _box(1034, y+46, 208, 42), price, 25, sub, HORIZONTAL_ALIGNMENT_RIGHT)
		if garage_row == i:
			action = "Install stage %d" % stage
			var copy := CareerData.get_dynamic_upgrade_copy(cid, k, stage)
			canvas.draw_rect(_box(20, 112, 626, 144), PANEL)
			_label(canvas, _box(34, 118, 598, 44), str(copy["tier"]).replace(" // ", "   "), 26, AMBER)
			_label(canvas, _box(34, 163, 598, 42), copy["perf"], 24)
			_label(canvas, _box(34, 206, 598, 42), str(copy["vis"]).trim_prefix("VIS: "), 23, MUTED)
	for i in range(2):
		var id := int(preview["paint_id"] if i == 0 else preview["underglow_id"])
		var item: Dictionary = CareerData.PAINT_FINISHES[id] if i == 0 else CareerData.UNDERGLOW_PRESETS[id]
		var owned: bool = game.career["owned_paints" if i == 0 else "owned_underglows"].has(id)
		var y := 514 + 96*i
		var fg := _button(canvas, _box(666, y, 594, 90), "garage_row", i+4, garage_row == i+4)
		var swatch := _box(696, y+16, 33, 58)
		canvas.draw_rect(swatch, item["body" if i == 0 else "col"])
		canvas.draw_rect(swatch, fg, false, 2)
		_label(canvas, _box(745, y, 228, 43), "Paint" if i == 0 else "Underglow", 26, fg)
		_label(canvas, _box(975, y, 267, 43), "Owned" if owned else CareerData.format_credits(int(item["cost"])), 24, fg, HORIZONTAL_ALIGNMENT_RIGHT)
		_label(canvas, _box(745, y+41, 492, 44), "‹  %s  ›" % item["name"], 24, fg)
		if garage_row == i+4:
			action = "Equip" if owned else "Buy"
	var car_fg := _button(canvas, _box(666, 706, 594, 80), "garage_row", 6, garage_row == 6)
	_label(canvas, _box(694, 706, 548, 80), "Garage    ‹  #%s  %s  ›" % [car["num"], car["short_name"]], 27, car_fg)
	var back := _box(666, 792, 594, 82)
	var back_fg := _button(canvas, back, "garage_back", 7, garage_row == 7)
	_label(canvas, back, _back_label(game._garage_return_target), 27, back_fg, HORIZONTAL_ALIGNMENT_CENTER)
	if not garage_notice.is_empty():
		_notice(canvas, _box(20, 266 if garage_row < 4 else 112, 626, 0), garage_notice)
	if garage_row == 6:
		action = "Next car" if CareerData.get_owned_car_ids(game.career).size() > 1 else "Dealership"
	if garage_row == 7:
		action = "Save and exit"
	var confirm := _box(18, 894, 339, 66)
	if garage_row < 7:
		touch_boxes.append({"rect": confirm, "kind": "garage_buy", "index": garage_row})
	_footer(canvas, "")
	_label(canvas, confirm, InputSetup.glyph("confirm", nin) + "  " + action, 25, AMBER)
	_label(canvas, _box(367, 894, 887, 66), "%s  Adjust      %s  Rotate      %s  Dealer      %s  Back" % [InputSetup.glyph("nav", nin), InputSetup.glyph("page", nin), InputSetup.glyph("dealer", nin), InputSetup.glyph("cancel", nin)], 24, PAPER, HORIZONTAL_ALIGNMENT_RIGHT)


func _draw_pause_menu(canvas: CanvasItem, game: SolsticeGame, sim: RaceSim,
		world_view: WorldView3D, budget: FrameBudget, prefs: Dictionary) -> void:
	var nin := bool(prefs["nintendo_glyphs"])
	var quality := FrameBudget.TIER_NAMES[world_view.quality_tier]
	if budget.auto_enabled:
		quality = "Auto  •  " + quality
	var labels := ["Resume race", "Restart race", "Dealership", "Tuning shop", "Race selection",
		"Switch mode", "Camera", "Quality", "Gyro steering", "Audio", "Haptics", "Button layout", "AI difficulty"]
	var values := ["", "", "%d / 8 owned" % CareerData.get_owned_car_ids(game.career).size(),
		CareerData.format_credits(int(game.career["credits"])), "Career Hall & World Tour", MODES[pause_next_mode],
		"Chase" if world_view.camera_mode == 0 else "Hood", quality, "On" if prefs["gyro"] else "Off",
		"On" if prefs["sound"] else "Muted", "On" if prefs["haptics"] else "Off",
		"RG477V   B / A / Y / X" if nin else "Xbox   A / B / X / Y", RaceSim.DIFFICULTY_NAMES[sim.ai_difficulty]]
	canvas.draw_rect(Rect2(0, 0, _view_w, _view_h), Color(0.02, 0.04, 0.09, 0.62))
	canvas.draw_rect(_box(128, 14, 1024, 866), INK)
	_label(canvas, _box(156, 19, 244, 82), "PAUSED", 46, AMBER, HORIZONTAL_ALIGNMENT_LEFT, FONT_ITALIC)
	_label(canvas, _box(401, 19, 720, 82), sim.track.track_name if pause_notice.is_empty() else pause_notice, 26, PAPER, HORIZONTAL_ALIGNMENT_RIGHT)
	for i in range(labels.size()):
		var y := 104 + i*53 + (12 if i >= 5 else 0)
		var fg := _button(canvas, _box(150, y, 980, 49), "pause", i, i == pause_index)
		_label(canvas, _box(182, y, 311, 49), labels[i], 28, fg)
		var value := str(values[i])
		if i >= 5:
			value = "‹   " + value + "   ›"
		_label(canvas, _box(494, y, 616, 49), value, 26, fg if i == pause_index else MUTED, HORIZONTAL_ALIGNMENT_RIGHT)
	_label(canvas, _box(154, 808, 970, 32), budget.summary_line_a, 22, MUTED, HORIZONTAL_ALIGNMENT_CENTER)
	_label(canvas, _box(154, 840, 970, 32), budget.summary_line_b, 22, MUTED, HORIZONTAL_ALIGNMENT_CENTER)
	_footer(canvas, "%s  Confirm       %s  Adjust       %s  Resume" % [InputSetup.glyph("confirm", nin), InputSetup.glyph("nav", nin), InputSetup.glyph("cancel", nin)])


func _result_options(game: SolsticeGame, sim: RaceSim) -> Array[String]:
	var options: Array[String] = ["Race again", "Dealership", "Tuning shop", "Race selection",
		"Switch mode      ‹  " + MODES[results_next_mode] + "  ›"]
	if game.is_any_series_active():
		var next_round := game.get_series_current_round() + 1
		var total := game.get_series_total_rounds()
		options[0] = "Next race   •   %d of %d" % [next_round+1, total] if next_round < total else "Complete series"
		options[3] = "Restart series"
		options[4] = "Career Hall" if game.career_series_active else "World Tour"
	elif sim.mode == RaceSim.Mode.CAREER:
		var eid := game.current_career_event_id + 1
		options[0] = "View next event" if eid < CareerData.TOTAL_EVENTS else "Career Hall"
		if eid < CareerData.TOTAL_EVENTS and CareerData.is_event_unlocked(game.career, eid):
			var chk := CareerData.check_event_regulation(eid, game.career, game.get_active_car_id(), game.prefs["nintendo_glyphs"])
			if chk["ok"]:
				options[0] = "Next   •   " + str(CareerData.get_event(eid)["name"])
		options[3] = "Race again"
		options[4] = "Career Hall"
	return options


func _draw_results_overlay(canvas: CanvasItem, game: SolsticeGame, sim: RaceSim, records: Dictionary) -> void:
	var p := sim.player
	var series := game.is_any_series_active()
	var place := sim.get_player_place()
	var headline := place_label(place) + " PLACE"
	var event := str(MODES[sim.mode])
	if sim.mode == RaceSim.Mode.CAREER:
		event = str(CareerData.get_event(sim.career_event_id)["name"])
		if sim.is_solo_format():
			headline = CareerData.medal_label(place) + " MEDAL" if place <= 3 else "MEDAL MISSED"
		elif p.eliminated:
			headline = "KNOCKED OUT   •   " + place_label(place)
		elif sim.event_format == CareerData.EventFormat.TOUGE_DUEL:
			headline = ("Beat " if place == 1 else "Lost to ") + sim.boss_name
	elif sim.is_solo_format():
		headline = "TRIAL COMPLETE"
	if series:
		event = "%s   •   Race %d of %d" % [game.get_series_title(), game.get_series_current_round()+1, game.get_series_total_rounds()]
		if game.get_series_current_round()+1 == game.get_series_total_rounds():
			headline = "CHAMPION" if game.get_player_cup_rank() == 1 else "SERIES   •   " + place_label(game.get_player_cup_rank())
	canvas.draw_rect(Rect2(0, 0, _view_w, _view_h), Color(0.02, 0.04, 0.09, 0.68))
	canvas.draw_rect(_box(48, 32, 1184, 840), INK)
	_label(canvas, _box(76, 45, 617, 79), headline, 48, AMBER, HORIZONTAL_ALIGNMENT_LEFT, FONT_ITALIC)
	_label(canvas, _box(702, 45, 504, 79), event, 27, PAPER, HORIZONTAL_ALIGNMENT_RIGHT)
	var numbers := [format_time(p.total_race_time), format_time(p.best_lap_time), format_time(records.get("best_lap", 0.0)), "%d pts" % p.drift_score]
	for i in range(4):
		var x := 72 + i*286
		canvas.draw_rect(_box(x, 132, 278, 104), ROW)
		_label(canvas, _box(x, 137, 278, 40), ["Time", "Best lap", "Track record", "Drift"][i], 24, MUTED, HORIZONTAL_ALIGNMENT_CENTER)
		_label(canvas, _box(x, 174, 278, 57), numbers[i], 33, PAPER, HORIZONTAL_ALIGNMENT_CENTER, FONT_ITALIC)
	var pay := game.last_payout
	_label(canvas, _box(76, 241, 588, 60), "Earned   +" + CareerData.format_credits(int(pay.get("total_cr", 0))), 31, AMBER)
	_label(canvas, _box(684, 241, 517, 60), "Wallet   " + CareerData.format_credits(int(game.career["credits"])), 29, PAPER, HORIZONTAL_ALIGNMENT_RIGHT)
	var parts := PackedStringArray()
	var bonuses := {"base_cr":"Purse", "drift_cr":"Drift", "series_cr":"Series", "milestone_cr":"Medal", "record_cr":"Record"}
	for key in bonuses:
		if int(pay.get(key, 0)) > 0:
			parts.append("%s +%d" % [bonuses[key], pay[key]])
	_label(canvas, _box(76, 299, 1126, 43), "     ".join(parts), 24, MUTED)
	canvas.draw_rect(_box(72, 357, 1136, 3), DIVIDER)
	_label(canvas, _box(76, 370, 572, 64), "Series standings" if series else ("Lap times" if sim.is_solo_format() else "Race classification"), 30)
	if sim.is_solo_format():
		_label(canvas, _box(76, 455, 546, 62), sim.track.track_name, 30, AMBER)
		_label(canvas, _box(76, 527, 546, 62), "Last lap     " + format_time(p.last_lap_time), 28)
		_label(canvas, _box(76, 599, 546, 62), "Best lap     " + format_time(p.best_lap_time), 28)
	else:
		var standings := game.get_sorted_cup_standings() if series else sim.get_results_classification()
		for i in range(standings.size()):
			var entry: Dictionary = standings[i]
			var car := CarCatalog.get_car(int(entry["livery_id"]))
			var fg := AMBER if entry["is_player"] else PAPER
			var y := 435 + 66*i
			var tag := "YOU" if entry["is_player"] else str(car["short_name"])
			var value := "%d pts" % entry["points"] if series else str(entry["time_or_gap"])
			_label(canvas, _box(76, y, 375, 62), "%d    #%s  %s" % [i+1, car["num"], tag], 26, fg)
			_label(canvas, _box(451, y, 154, 62), value, 24, fg, HORIZONTAL_ALIGNMENT_RIGHT)
	var options := _result_options(game, sim)
	for i in range(options.size()):
		var y := 394 + 91*i
		var fg := _button(canvas, _box(642, y, 562, 82), "results", i, results_index == i)
		_label(canvas, _box(672, y, 516, 82), options[i], 29, fg)
	var nin := bool(game.prefs["nintendo_glyphs"])
	_footer(canvas, "%s  Select       %s  Confirm" % [InputSetup.glyph("nav", nin), InputSetup.glyph("confirm", nin)])


func _rebuild_minimap_cache(track: TrackData, map_c: Vector2, map_r: float) -> void:
	_map_cache_track_id = track.track_id
	_map_cache_c = map_c
	_map_cache_r = map_r
	var mpts := track.minimap_pts
	var n_mp := mpts.size() - 1
	if n_mp < 3:
		return
	var i1 := n_mp / 3
	var i2 := (n_mp * 2) / 3

	_map_poly_bg.clear()
	_map_poly_s1.clear()
	_map_poly_s2.clear()
	_map_poly_s3.clear()

	for i in range(mpts.size()):
		var pt := map_c + mpts[i] * map_r
		_map_poly_bg.append(pt)
		if i <= i1:
			_map_poly_s1.append(pt)
		if i >= i1 and i <= i2:
			_map_poly_s2.append(pt)
		if i >= i2:
			_map_poly_s3.append(pt)

	var sf_3d: Vector3 = track.sample_at_s(track.start_s)["pos"]
	_map_sf_2d = map_c + track.world_to_minimap(sf_3d) * map_r


func _rebuild_tach_cache(dial_c: Vector2, dial_r: float, a_start: float, a_span: float) -> void:
	_tach_cache_c = dial_c
	_tach_bg_poly.clear()
	for i in range(29):
		var a := a_start + a_span * (float(i) / 28.0)
		_tach_bg_poly.append(dial_c + Vector2(cos(a), sin(a)) * dial_r)

	_tach_ring_poly.clear()
	for i in range(21):
		var a := TAU * (float(i) / 20.0)
		_tach_ring_poly.append(dial_c + Vector2(cos(a), sin(a)) * 22.0)

	_tach_seg_polys.clear()
	for s_i in range(24):
		var f0 := float(s_i) / 24.0
		var f1 := float(s_i + 0.72) / 24.0
		var sa0 := a_start + a_span * f0
		var sa1 := a_start + a_span * f1
		var seg := PackedVector2Array()
		for k in range(4):
			var ak := lerpf(sa0, sa1, float(k) / 3.0)
			seg.append(dial_c + Vector2(cos(ak), sin(ak)) * dial_r)
		_tach_seg_polys.append(seg)
