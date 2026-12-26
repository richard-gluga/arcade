class_name BiomeLandmarks3D
extends RefCounted

## Bespoke 3D Monumental Landmarks, Biome Gantries & Instanced 3D Flora/Props
## for all 12 Unique Environments in SOLSTICE GP.
## Uses outward-verified manifold boxes, smooth cylinders/frustums, and backface-culled
## materials so every circuit maintains the same visual quality & 60 FPS frame budget.

const UV_CROWD := Rect2(0.01, 0.01, 0.48, 0.48)
const UV_HOTEL := Rect2(0.51, 0.01, 0.48, 0.48)
const UV_PIT := Rect2(0.01, 0.51, 0.48, 0.48)
const UV_BANNER := Rect2(0.51, 0.51, 0.48, 0.23)
const UV_MASONRY := Rect2(0.51, 0.76, 0.48, 0.23)
const UV_BARK := Rect2(0.54, 0.54, 0.42, 0.42)
const UV_NEEDLES := Rect2(0.03, 0.03, 0.44, 0.94)


static func build_for_track(
	art: PixelArt3D,
	track: TrackData,
	st_lamps: SurfaceTool,
	_has_lamps_in: bool
) -> Dictionary:
	var st_arch := SurfaceTool.new()
	st_arch.begin(Mesh.PRIMITIVE_TRIANGLES)

	var st_steel := SurfaceTool.new()
	st_steel.begin(Mesh.PRIMITIVE_TRIANGLES)

	var def := track.definition
	var acc: Color = def.get("accent", Color(0.24, 0.92, 1.0))
	var sec: Color = def.get("secondary", Color(1.0, 0.24, 0.68))
	var hdr_a := Color(acc.r * 2.2 + 0.15, acc.g * 2.2 + 0.15, acc.b * 2.2 + 0.15)
	var hdr_b := Color(sec.r * 2.1 + 0.15, sec.g * 2.1 + 0.15, sec.b * 2.1 + 0.15)

	# 1. Three Biome-Styled Overhead Circuit Gantries (Start/Finish, Sector 2, Sector 3)
	var gantry_s_offsets: Array[float] = [0.0, track.total_length * 0.31, -track.total_length * 0.22]
	for g_idx in range(gantry_s_offsets.size()):
		var gs_val := track.start_s + gantry_s_offsets[g_idx]
		var ga := hdr_a if (g_idx % 2 == 0) else hdr_b
		var gb := hdr_b if (g_idx % 2 == 0) else hdr_a
		if track.biome == "kyoto":
			_add_shinto_torii_gantry(st_arch, st_steel, st_lamps, track, gs_val)
		elif track.biome == "amalfi" or track.biome == "eclipse":
			_add_classical_marble_portal(st_arch, st_steel, st_lamps, track, gs_val, ga, gb, track.biome == "eclipse")
		else:
			art._add_neon_highway_gantry(st_arch, st_steel, st_lamps, track, gs_val, ga, gb)

	# 2. Biome-Specific Trackside Start Complex & Monumental Horizon Set-Pieces!
	var beacon_mesh: ArrayMesh = null
	var beacon_pos := Vector3.ZERO

	match track.biome:
		"cyber":
			beacon_pos = _build_cyber_tokyo(art, st_arch, st_steel, st_lamps, track, hdr_a, hdr_b)
			beacon_mesh = art.searchlight_mesh
		"desert":
			beacon_pos = _build_redrock_desert(st_arch, st_steel, st_lamps, track, hdr_a)
			beacon_mesh = _build_wind_turbine_rotor_mesh(art)
		"tropical":
			_build_emerald_atoll(st_arch, st_steel, st_lamps, track, hdr_a, hdr_b)
		"alpine":
			beacon_pos = _build_valkyrie_alpine(st_arch, st_steel, st_lamps, track, hdr_a, hdr_b)
			beacon_mesh = art.searchlight_mesh
		"kyoto":
			_build_kyoto_touge(st_arch, st_steel, st_lamps, track)
		"volcanic":
			_build_caldera_magma(st_arch, st_steel, st_lamps, track, hdr_a)
		"redwood":
			_build_redwood_valley(st_arch, st_steel, st_lamps, track, hdr_a)
		"arctic":
			beacon_pos = _build_borealis_arctic(st_arch, st_steel, st_lamps, track, hdr_a, hdr_b)
			beacon_mesh = art.searchlight_mesh
		"amalfi":
			_build_amalfi_coast(st_arch, st_steel, st_lamps, track, hdr_a)
		"spaceport":
			beacon_pos = _build_orbital_spaceport(st_arch, st_steel, st_lamps, track, hdr_a, hdr_b)
			beacon_mesh = art.searchlight_mesh
		"eclipse":
			beacon_pos = _build_helios_eclipse(st_arch, st_steel, st_lamps, track, hdr_a, hdr_b)
			beacon_mesh = _build_armillary_spinner_mesh(art)
		_:
			_build_amalfi_coast(st_arch, st_steel, st_lamps, track, hdr_a)

	var steel_mesh := st_steel.commit()
	if steel_mesh.get_surface_count() > 0:
		steel_mesh.surface_set_material(0, art.mat_bridge)

	var arch_mesh := st_arch.commit()
	if arch_mesh.get_surface_count() > 0:
		arch_mesh.surface_set_material(0, art.mat_arch)

	var lamp_mesh_combined := st_lamps.commit()
	if lamp_mesh_combined.get_surface_count() > 0:
		lamp_mesh_combined.surface_set_material(0, art.mat_tunnel_lamp)

	var props := _build_biome_prop_meshes(art, track.biome, def)

	return {
		"landmarks": steel_mesh,
		"arch": arch_mesh,
		"lamps": lamp_mesh_combined,
		"prop_a_mesh": props["prop_a"],
		"prop_b_mesh": props["prop_b"],
		"lamp_mesh": props["lamp"],
		"beacon_mesh": beacon_mesh,
		"beacon_pos": beacon_pos,
	}


# ==============================================================================
# Biome Overhead Gantry Variants (Shinto Torii & Classical Marble Triumphal Arch)
# ==============================================================================

static func _add_shinto_torii_gantry(
	st_arch: SurfaceTool,
	st_steel: SurfaceTool,
	st_lamps: SurfaceTool,
	track: TrackData,
	at_s: float
) -> void:
	var gs := track.sample_at_s(at_s)
	var gp: Vector3 = gs["pos"]
	var gr: Vector3 = gs["right"]
	var gf: Vector3 = gs["forward"]
	var gb := Basis(gr, Vector3.UP, -gf).orthonormalized()
	var span_w := float(gs["half_width"]) + TrackData.APRON_EXTRA + 0.9

	var vermilion := Color(0.92, 0.16, 0.12)
	var obsidian := Color(0.10, 0.10, 0.14)
	var gold := Color(2.3, 1.75, 0.45)

	for side: float in [-1.0, 1.0]:
		var p_base := gp + gr * (side * span_w)
		PixelArt3D._add_smooth_frustum(st_steel, p_base - Vector3(0, 0.3, 0), p_base + Vector3(0, 1.5, 0), 0.62, 0.56, 12, obsidian)
		PixelArt3D._add_smooth_frustum(st_steel, p_base + Vector3(0, 1.5, 0), p_base + Vector3(0, 9.8, 0), 0.52, 0.44, 14, vermilion)

	# Nuki lower tie-beam + Kasagi curved upper lintel with upturned golden tips!
	PixelArt3D._add_box(st_steel, Transform3D(gb, gp + Vector3(0, 7.6, 0)), Vector3(span_w + 1.4, 0.34, 0.36), vermilion, vermilion.darkened(0.12))
	PixelArt3D._add_box(st_steel, Transform3D(gb, gp + Vector3(0, 9.6, 0)), Vector3(span_w + 2.4, 0.46, 0.58), obsidian, vermilion)
	for side_t: float in [-1.0, 1.0]:
		PixelArt3D._add_box(st_steel, Transform3D(gb * Basis(Vector3.FORWARD, side_t * 0.18), gp + gr * (side_t * (span_w + 2.7)) + Vector3(0, 9.95, 0)), Vector3(1.1, 0.38, 0.56), obsidian, vermilion)
	# Central Route-77 Gaku Tablet + Glowing Paper Lanterns
	PixelArt3D._add_box(st_arch, Transform3D(gb, gp + Vector3(0, 8.6, 0)), Vector3(2.2, 0.95, 0.42), Color(0.14, 0.12, 0.18), Color.WHITE, UV_BANNER)
	for lx: float in [-span_w * 0.55, span_w * 0.55]:
		PixelArt3D._add_smooth_frustum(st_lamps, gp + gr * lx + Vector3(0, 6.5, 0), gp + gr * lx + Vector3(0, 7.25, 0), 0.32, 0.34, 10, gold, Rect2(0, 0, 1, 1), true)


static func _add_classical_marble_portal(
	st_arch: SurfaceTool,
	st_steel: SurfaceTool,
	st_lamps: SurfaceTool,
	track: TrackData,
	at_s: float,
	hdr_a: Color,
	hdr_b: Color,
	is_gold_eclipse: bool
) -> void:
	var gs := track.sample_at_s(at_s)
	var gp: Vector3 = gs["pos"]
	var gr: Vector3 = gs["right"]
	var gf: Vector3 = gs["forward"]
	var gb := Basis(gr, Vector3.UP, -gf).orthonormalized()
	var span_w := float(gs["half_width"]) + TrackData.APRON_EXTRA + 1.0

	var marble := Color(0.96, 0.94, 0.90) if is_gold_eclipse else Color(0.92, 0.86, 0.76)
	var trim := Color(0.98, 0.80, 0.30) if is_gold_eclipse else Color(0.84, 0.54, 0.34)

	for side: float in [-1.0, 1.0]:
		var base_p := gp + gr * (side * span_w)
		PixelArt3D._add_box(st_arch, Transform3D(gb, base_p + Vector3(0, 0.7, 0)), Vector3(1.1, 0.8, 1.1), marble, marble.darkened(0.1), UV_MASONRY)
		for cz: float in [-0.55, 0.55]:
			PixelArt3D._add_smooth_frustum(st_arch, base_p + gf * cz + Vector3(0, 1.5, 0), base_p + gf * cz + Vector3(0, 9.2, 0), 0.44, 0.38, 14, marble, UV_MASONRY)
		PixelArt3D._add_box(st_steel, Transform3D(gb, base_p + Vector3(0, 9.4, 0)), Vector3(1.15, 0.30, 1.15), trim, trim.darkened(0.12))

	PixelArt3D._add_box(st_arch, Transform3D(gb, gp + Vector3(0, 9.9, 0)), Vector3(span_w + 1.3, 0.85, 0.95), marble, marble, UV_MASONRY)
	# Classical triangular pediment crown + route marquee
	PixelArt3D._add_box(st_steel, Transform3D(gb, gp + Vector3(0, 10.95, 0)), Vector3(6.4, 0.32, 1.02), trim, trim)
	var ban_l := gp - gr * 4.8 - gf * 0.98
	var ban_r := gp + gr * 4.8 - gf * 0.98
	PixelArt3D._add_quad(st_arch, ban_l + Vector3(0, 10.65, 0), ban_r + Vector3(0, 10.65, 0), ban_r + Vector3(0, 9.15, 0), ban_l + Vector3(0, 9.15, 0), UV_BANNER.position, Vector2(UV_BANNER.end.x, UV_BANNER.position.y), UV_BANNER.end, Vector2(UV_BANNER.position.x, UV_BANNER.end.y), -gf)
	PixelArt3D._add_box(st_lamps, Transform3D(gb, gp - gf * 0.98 + Vector3(0, 10.80, 0)), Vector3(span_w, 0.08, 0.08), hdr_a, hdr_a)
	PixelArt3D._add_box(st_lamps, Transform3D(gb, gp - gf * 0.98 + Vector3(0, 9.02, 0)), Vector3(span_w, 0.07, 0.07), hdr_b, hdr_b)


# ==============================================================================
# 11 Bespoke World-Tour Biome Architectural Builders
# ==============================================================================

static func _flat_basis(fwd: Vector3) -> Basis:
	var ff := Vector3(fwd.x, 0.0, fwd.z)
	if ff.length_squared() < 1e-6:
		ff = Vector3.FORWARD
	else:
		ff = ff.normalized()
	var rr := ff.cross(Vector3.UP).normalized()
	return Basis(rr, Vector3.UP, -ff)


static func _build_cyber_tokyo(
	_art: PixelArt3D,
	st_arch: SurfaceTool,
	st_steel: SurfaceTool,
	st_lamps: SurfaceTool,
	track: TrackData,
	hdr_cyan: Color,
	hdr_pink: Color
) -> Vector3:
	# 1. Towering 3D Neo-Tokyo Skyscraper Canyon along Wangan Straight & C1 Loop!
	var rng := RandomNumberGenerator.new(); rng.seed = 208601
	var tallest_top := Vector3(56.0, 74.0, -340.0)
	for i in range(14):
		var s_pos := track.start_s - 130.0 + float(i) * 46.0
		var smp := track.sample_at_s(s_pos)
		var side := -1.0 if (i % 2 == 0) else 1.0
		var sf: Vector3 = smp["forward"]
		var sb := _flat_basis(sf)
		var sr := sb.x
		var base_p: Vector3 = (smp["pos"] as Vector3) + sr * (side * (float(smp["half_width"]) + TrackData.APRON_EXTRA + 14.5 + rng.randf_range(0.0, 8.0)))
		var h_tower := rng.randf_range(24.0, 56.0)
		var w_tower := rng.randf_range(6.2, 9.4)
		var d_tower := rng.randf_range(9.0, 14.0)
		var full_hh := (base_p.y + 2.0) * 0.5 + h_tower * 0.5
		var center_y := -2.0 + full_hh
		var tint := Color(0.75, 0.88, 1.0) if (i % 2 == 0) else Color(1.0, 0.78, 0.96)
		PixelArt3D._add_box(st_arch, Transform3D(sb, Vector3(base_p.x, center_y, base_p.z)), Vector3(w_tower, full_hh, d_tower), Color(0.16, 0.20, 0.34), tint, UV_HOTEL)
		# Vertical HDR Neon Cyber-Strips & Rooftop Aviation Spire!
		var n_col := hdr_cyan if (i % 2 == 0) else hdr_pink
		var face_dir := -sr * side
		PixelArt3D._add_box(st_lamps, Transform3D(sb, Vector3(base_p.x, center_y + 2.0, base_p.z) + face_dir * (w_tower + 0.08)), Vector3(0.10, h_tower * 0.44, 0.22), n_col, n_col)
		var top_y := -2.0 + full_hh * 2.0
		PixelArt3D._add_smooth_frustum(st_steel, Vector3(base_p.x, top_y, base_p.z), Vector3(base_p.x, top_y + 8.5, base_p.z), 0.28, 0.06, 8, Color(0.82, 0.88, 0.96))
		PixelArt3D._add_box(st_lamps, Transform3D(Basis.IDENTITY, Vector3(base_p.x, top_y + 8.8, base_p.z)), Vector3(0.35, 0.35, 0.35), hdr_pink, hdr_pink)
		if i == 5:
			tallest_top = Vector3(base_p.x, top_y + 9.0, base_p.z)

	# 2. Cable-Stayed White & Neon-Cyan Rainbow Harbor Bridge beyond Turn 1!
	var br_c := Vector3(115.0, -1.5, -395.0)
	var br_b := Basis(Vector3.UP, -0.14)
	var white_steel := Color(0.92, 0.95, 1.0)
	PixelArt3D._add_box(st_arch, Transform3D(br_b, br_c + Vector3(0, 22.0, 0)), Vector3(185.0, 1.1, 7.2), Color(0.24, 0.30, 0.46), Color(0.18, 0.22, 0.36), UV_MASONRY)
	PixelArt3D._add_box(st_lamps, Transform3D(br_b, br_c + br_b * Vector3(0, 22.2, 7.3)), Vector3(182.0, 0.14, 0.12), hdr_cyan, hdr_cyan)
	for px: float in [-64.0, 64.0]:
		var apex := br_c + br_b * Vector3(px, 68.0, 0.0)
		for leg_z: float in [-7.5, 7.5]:
			PixelArt3D._add_smooth_frustum(st_steel, br_c + br_b * Vector3(px, 0.0, leg_z), apex, 1.85, 1.15, 10, white_steel)
		PixelArt3D._add_box(st_lamps, Transform3D(br_b, apex + Vector3(0, 1.2, 0)), Vector3(1.1, 1.1, 1.1), hdr_pink, hdr_pink)
		for c_i in range(-5, 6):
			if c_i == 0:
				continue
			var deck_pt := br_c + br_b * Vector3(px + float(c_i) * 11.5, 22.8, 0.0)
			var anchor := br_c + br_b * Vector3(px, 42.0 + float(5 - absi(c_i)) * 4.5, 0.0)
			PixelArt3D._add_smooth_frustum(st_steel, deck_pt, anchor, 0.16, 0.16, 6, Color(0.65, 0.94, 1.0))
	return tallest_top


static func _build_redrock_desert(
	st_arch: SurfaceTool,
	st_steel: SurfaceTool,
	st_lamps: SurfaceTool,
	track: TrackData,
	hdr_amber: Color
) -> Vector3:
	var terracotta := Color(0.76, 0.30, 0.16)
	var sandstone := Color(0.90, 0.52, 0.28)
	var ochre := Color(0.96, 0.72, 0.38)

	# 1. Vintage Route-66 Roadside Diner, Neon Sign & Conical Water Tower along Start Straight!
	var s0 := track.sample_at_s(track.start_s + 18.0)
	var sr: Vector3 = s0["right"]; var sf: Vector3 = s0["forward"]
	var sb := Basis(sr, Vector3.UP, -sf).orthonormalized()
	var diner_p: Vector3 = (s0["pos"] as Vector3) - sr * 19.5
	PixelArt3D._add_box(st_arch, Transform3D(sb, diner_p + Vector3(0, 2.8, 0)), Vector3(4.6, 2.8, 14.5), ochre, Color.WHITE, UV_PIT)
	PixelArt3D._add_box(st_lamps, Transform3D(sb, diner_p + sr * 4.7 + Vector3(0, 5.7, 0)), Vector3(0.10, 0.12, 14.4), hdr_amber, hdr_amber)
	# Steel Water Tower behind Diner
	var wt_p := diner_p - sr * 11.0 - sf * 18.0
	for lx: float in [-2.2, 2.2]:
		for lz: float in [-2.2, 2.2]:
			PixelArt3D._add_smooth_frustum(st_steel, wt_p + Vector3(lx, -0.5, lz), wt_p + Vector3(lx * 0.55, 13.5, lz * 0.55), 0.22, 0.18, 6, Color(0.55, 0.58, 0.64))
	PixelArt3D._add_smooth_frustum(st_steel, wt_p + Vector3(0, 13.2, 0), wt_p + Vector3(0, 18.5, 0), 3.4, 3.4, 16, Color(0.84, 0.80, 0.74))
	PixelArt3D._add_smooth_frustum(st_steel, wt_p + Vector3(0, 18.5, 0), wt_p + Vector3(0, 21.2, 0), 3.6, 0.15, 16, terracotta, Rect2(0, 0, 1, 1), true)

	# 2. Three Colossal Layered Flat-Topped Red-Rock Butcher-Knife Mesas!
	var mesa_coords: Array[Array] = [
		[Vector3(95.0, -1.0, -355.0), 34.0, 44.0],
		[Vector3(245.0, -1.0, -365.0), 28.0, 52.0],
		[Vector3(205.0, -1.0, 35.0), 26.0, 38.0],
	]
	for m_info in mesa_coords:
		var mp: Vector3 = m_info[0]
		var mr := float(m_info[1])
		var mh := float(m_info[2])
		PixelArt3D._add_smooth_frustum(st_arch, mp, mp + Vector3(0, mh * 0.38, 0), mr * 1.35, mr, 12, terracotta, UV_MASONRY)
		PixelArt3D._add_smooth_frustum(st_arch, mp + Vector3(0, mh * 0.38, 0), mp + Vector3(0, mh * 0.78, 0), mr * 0.98, mr * 0.82, 12, sandstone, UV_MASONRY)
		PixelArt3D._add_smooth_frustum(st_arch, mp + Vector3(0, mh * 0.78, 0), mp + Vector3(0, mh, 0), mr * 0.82, mr * 0.76, 12, ochre, UV_MASONRY, true)

	# 3. Monumental Natural Red-Sandstone Arch Spanning RIGHT OVER the Road in Sector 1-2!
	var arch_s := track.sample_at_s(track.start_s + track.total_length * 0.24)
	var ap: Vector3 = arch_s["pos"]; var ar: Vector3 = arch_s["right"]
	var arch_span := float(arch_s["half_width"]) + TrackData.APRON_EXTRA + 6.5
	var arch_segs := 12
	for i in range(arch_segs):
		var a0 := (float(i) / float(arch_segs)) * PI
		var a1 := (float(i + 1) / float(arch_segs)) * PI
		var p0 := ap + ar * (cos(a0) * arch_span) + Vector3(0, sin(a0) * 18.5 - 1.5, 0)
		var p1 := ap + ar * (cos(a1) * arch_span) + Vector3(0, sin(a1) * 18.5 - 1.5, 0)
		PixelArt3D._add_smooth_frustum(st_arch, p0, p1, 3.4 - sin(a0) * 1.1, 3.4 - sin(a1) * 1.1, 8, sandstone, UV_MASONRY)

	# 4. Desert Wind-Turbine Farm (Tower 0 gets the live rotating 3-blade rotor beacon!)
	var hub_pos := Vector3(155.0, 39.0, -322.0)
	for w_i in range(3):
		var tb := Vector3(155.0 + float(w_i) * 44.0, -0.8, -322.0 + float(w_i % 2) * 28.0)
		PixelArt3D._add_smooth_frustum(st_steel, tb, tb + Vector3(0, 39.5, 0), 1.35, 0.72, 12, Color(0.95, 0.96, 0.98))
		PixelArt3D._add_box(st_steel, Transform3D(Basis.IDENTITY, tb + Vector3(0, 39.8, 0)), Vector3(0.95, 0.95, 2.2), Color(0.95, 0.96, 0.98), Color(0.86, 0.88, 0.92))
		if w_i == 0:
			hub_pos = tb + Vector3(0, 39.8, 2.3)
		else:
			# Static offset blades on distant turbines 2 & 3
			for b_k in range(3):
				var ang := float(b_k) * TAU / 3.0 + float(w_i) * 0.7
				var tip := tb + Vector3(0, 39.8, 2.3) + Vector3(cos(ang) * 15.5, sin(ang) * 15.5, 0.0)
				PixelArt3D._add_smooth_frustum(st_steel, tb + Vector3(0, 39.8, 2.3), tip, 0.52, 0.10, 6, Color(0.96, 0.97, 0.99))
	return hub_pos


static func _build_emerald_atoll(
	st_arch: SurfaceTool,
	st_steel: SurfaceTool,
	st_lamps: SurfaceTool,
	track: TrackData,
	hdr_aqua: Color,
	hdr_coral: Color
) -> void:
	var thatch := Color(0.86, 0.68, 0.36)
	var timber := Color(0.46, 0.30, 0.18)

	# 1. Overwater Thatch-Roof Lagoon Bungalows on Timber Pilings along Coral Causeway!
	for b_i in range(-2, 3):
		var smp := track.sample_at_s(track.start_s - 70.0 + float(b_i) * 40.0)
		var sr: Vector3 = smp["right"]; var sf: Vector3 = smp["forward"]
		var bp: Vector3 = (smp["pos"] as Vector3) - sr * 21.0
		var deck_y := 1.4
		PixelArt3D._add_box(st_steel, Transform3D(Basis(sr, Vector3.UP, -sf), Vector3(bp.x, deck_y, bp.z)), Vector3(6.2, 0.25, 6.2), timber.lightened(0.15), timber)
		for px: float in [-4.5, 4.5]:
			for pz: float in [-4.5, 4.5]:
				PixelArt3D._add_smooth_frustum(st_steel, Vector3(bp.x + px, -1.5, bp.z + pz), Vector3(bp.x + px, deck_y, bp.z + pz), 0.24, 0.22, 6, timber)
		PixelArt3D._add_smooth_frustum(st_arch, Vector3(bp.x, deck_y + 0.2, bp.z), Vector3(bp.x, deck_y + 3.6, bp.z), 4.4, 4.2, 8, Color(0.95, 0.88, 0.74), UV_HOTEL)
		PixelArt3D._add_smooth_frustum(st_steel, Vector3(bp.x, deck_y + 3.4, bp.z), Vector3(bp.x, deck_y + 7.6, bp.z), 5.8, 0.20, 8, thatch, Rect2(0, 0, 1, 1), true)
		PixelArt3D._add_box(st_lamps, Transform3D(Basis.IDENTITY, Vector3(bp.x, deck_y + 3.4, bp.z)), Vector3(4.4, 0.08, 4.4), hdr_aqua if (b_i % 2 == 0) else hdr_coral, hdr_aqua)

	# 2. Twin Volcanic Jungle Sea-Stacks + Cascading White-Water Lagoon Waterfall beyond Turn 1!
	var st_p := Vector3(135.0, -1.5, -312.0)
	PixelArt3D._add_smooth_frustum(st_arch, st_p, st_p + Vector3(-4, 48.0, 0), 26.0, 9.5, 12, Color(0.32, 0.48, 0.30), UV_MASONRY, true)
	PixelArt3D._add_smooth_frustum(st_arch, st_p + Vector3(34.0, 0, 12.0), st_p + Vector3(30.0, 38.0, 12.0), 21.0, 8.0, 12, Color(0.36, 0.52, 0.32), UV_MASONRY, true)
	# Glowing Aqua/White Waterfall Plume & Mist Pool!
	PixelArt3D._add_box(st_lamps, Transform3D(Basis(Vector3.RIGHT, 0.14), st_p + Vector3(6.0, 22.0, 12.0)), Vector3(3.4, 21.0, 0.4), Color(0.75, 1.45, 1.55), Color(0.65, 1.35, 1.50))

	# 3. Six Twin-Hull Tropical Racing Catamarans across the Crystal Lagoon!
	var cats: Array[Vector3] = [
		Vector3(58.0, -1.0, 35.0), Vector3(82.0, -1.0, -65.0), Vector3(115.0, -1.0, -155.0),
		Vector3(165.0, -1.0, 48.0), Vector3(198.0, -1.0, -85.0), Vector3(132.0, -1.0, 148.0),
	]
	for i in range(cats.size()):
		var cp := cats[i]
		var cy := Basis(Vector3.UP, float(i) * 1.05 + 0.4)
		for hx: float in [-1.8, 1.8]:
			PixelArt3D._add_box(st_steel, Transform3D(cy, cp + cy * Vector3(hx, 0.35, 0)), Vector3(0.55, 0.35, 5.8), Color.WHITE, Color(0.08, 0.78, 0.76))
		PixelArt3D._add_box(st_steel, Transform3D(cy, cp + Vector3(0, 0.65, 0.4)), Vector3(2.1, 0.14, 3.6), Color(0.96, 0.96, 0.94), timber)
		var m_top := cp + cy * Vector3(0, 11.2, -0.3)
		var m_bot := cp + cy * Vector3(0, 1.2, -0.3)
		var boom := cp + cy * Vector3(0.3, 1.5, 4.8)
		PixelArt3D._add_smooth_frustum(st_steel, cp + Vector3(0, 0.7, 0), m_top, 0.12, 0.07, 6, Color.WHITE)
		var sc := Color(1.0, 0.48, 0.22) if (i % 2 == 0) else Color(0.12, 0.94, 0.80)
		for s_s: float in [-1.0, 1.0]:
			var sn := cy.x * s_s
			PixelArt3D._add_tri_checked(st_steel, m_top, boom, m_bot, sn, sn, sn, Vector2.ZERO, Vector2.ONE, Vector2.DOWN, sn, sc)


static func _build_valkyrie_alpine(
	st_arch: SurfaceTool,
	st_steel: SurfaceTool,
	st_lamps: SurfaceTool,
	track: TrackData,
	hdr_ice: Color,
	hdr_orange: Color
) -> Vector3:
	var timber := Color(0.46, 0.28, 0.16)
	var snow := Color(0.95, 0.97, 1.0)
	var crimson := Color(0.92, 0.18, 0.22)

	# 1. Steep-Gabled Swiss Mountain Chalets with Snow-Laden Roofs along Valley Straight!
	for i in range(-2, 3):
		var smp := track.sample_at_s(track.start_s - 72.0 + float(i) * 44.0)
		var sf: Vector3 = smp["forward"]
		var sb := _flat_basis(sf)
		var sr := sb.x
		var cp: Vector3 = (smp["pos"] as Vector3) - sr * 20.0
		PixelArt3D._add_box(st_arch, Transform3D(sb, cp + Vector3(0, 3.6, 0)), Vector3(5.2, 3.6, 8.5), timber, Color(0.92, 0.82, 0.68), UV_HOTEL)
		# Steep pitched snow-covered A-frame chalet roof panels!
		for r_s: float in [-1.0, 1.0]:
			var r_xf := Transform3D(sb * Basis(Vector3.BACK, r_s * 0.58), cp + sr * (r_s * 2.9) + Vector3(0, 8.4, 0))
			PixelArt3D._add_box(st_steel, r_xf, Vector3(3.8, 0.28, 9.2), snow, timber)

	# 2. Alpine Aerial Ski-Gondola Cableway Spanning Across the Glacial Valley!
	var p_start := Vector3(35.0, 4.0, -180.0)
	var p_end := Vector3(335.0, 38.0, -245.0)
	for t_i in range(4):
		var tf := float(t_i) / 3.0
		var tp := p_start.lerp(p_end, tf)
		PixelArt3D._add_smooth_frustum(st_steel, Vector3(tp.x, -1.5, tp.z), tp + Vector3(0, 18.0, 0), 1.2, 0.55, 8, Color(0.75, 0.80, 0.88))
		PixelArt3D._add_box(st_steel, Transform3D(Basis.IDENTITY, tp + Vector3(0, 18.0, 0)), Vector3(0.6, 0.4, 3.8), crimson, crimson)
		if t_i < 3:
			var tp_nxt := p_start.lerp(p_end, float(t_i + 1) / 3.0)
			for cz: float in [-3.0, 3.0]:
				var c0 := tp + Vector3(0, 17.8, cz)
				var c1 := tp_nxt + Vector3(0, 17.8, cz)
				PixelArt3D._add_smooth_frustum(st_steel, c0, c1, 0.11, 0.11, 6, Color(0.30, 0.34, 0.42))
				var mid_cab := c0.lerp(c1, 0.5) - Vector3(0, 2.4, 0)
				PixelArt3D._add_box(st_steel, Transform3D(Basis.IDENTITY, mid_cab), Vector3(1.1, 1.0, 0.85), crimson, crimson)
				PixelArt3D._add_box(st_lamps, Transform3D(Basis.IDENTITY, mid_cab + Vector3(0, 0.1, 0)), Vector3(1.14, 0.36, 0.88), hdr_orange, hdr_orange)

	# 3. Silver Domed Glacier Summit Observatory & Rotating Searchlight!
	var obs_p := Vector3(338.0, 35.5, -268.0)
	PixelArt3D._add_smooth_frustum(st_arch, obs_p - Vector3(0, 16.0, 0), obs_p + Vector3(0, 8.0, 0), 14.0, 10.5, 16, Color(0.82, 0.86, 0.94), UV_MASONRY, true)
	PixelArt3D._add_smooth_frustum(st_steel, obs_p + Vector3(0, 8.0, 0), obs_p + Vector3(0, 16.5, 0), 9.8, 3.2, 18, snow, Rect2(0, 0, 1, 1), true)
	PixelArt3D._add_smooth_frustum(st_lamps, obs_p + Vector3(0, 16.5, 0), obs_p + Vector3(0, 19.2, 0), 2.2, 2.0, 14, hdr_ice, Rect2(0, 0, 1, 1), true)
	return obs_p + Vector3(0, 18.0, 0)


static func _build_kyoto_touge(
	st_arch: SurfaceTool,
	st_steel: SurfaceTool,
	st_lamps: SurfaceTool,
	track: TrackData
) -> void:
	var vermilion := Color(0.90, 0.16, 0.12)
	var slate_roof := Color(0.16, 0.18, 0.24)
	var cream := Color(0.95, 0.90, 0.80)
	var lantern_gold := Color(2.4, 1.75, 0.52)

	# 1. Traditional Kyoto Tea Houses & Timber Spectator Verandas along Boulevard!
	for i in range(-2, 3):
		var smp := track.sample_at_s(track.start_s - 68.0 + float(i) * 42.0)
		var sf: Vector3 = smp["forward"]
		var sb := _flat_basis(sf)
		var sr := sb.x
		var tp: Vector3 = (smp["pos"] as Vector3) - sr * 19.5
		PixelArt3D._add_box(st_arch, Transform3D(sb, tp + Vector3(0, 2.6, 0)), Vector3(4.5, 2.6, 11.5), cream, cream, UV_HOTEL)
		PixelArt3D._add_box(st_steel, Transform3D(sb, tp + Vector3(0, 5.5, 0)), Vector3(5.8, 0.45, 13.0), slate_roof, vermilion)
		PixelArt3D._add_box(st_steel, Transform3D(sb, tp + Vector3(0, 6.4, 0)), Vector3(3.6, 0.55, 10.5), slate_roof.lightened(0.08), slate_roof)
		PixelArt3D._add_box(st_lamps, Transform3D(sb, tp + sr * 4.6 + Vector3(0, 4.8, 0)), Vector3(0.10, 0.12, 11.2), lantern_gold, lantern_gold)

	# 2. Monumental 5-Tier Vermilion & Gold Japanese Pagoda on the Summit Overlook!
	var pag_p := Vector3(235.0, 24.5, -315.0)
	PixelArt3D._add_box(st_arch, Transform3D(Basis.IDENTITY, pag_p - Vector3(0, 8.0, 0)), Vector3(13.5, 9.0, 13.5), Color(0.55, 0.52, 0.50), Color(0.48, 0.45, 0.44), UV_MASONRY)
	for tier in range(5):
		var y_base := 1.0 + float(tier) * 6.8
		var w_core := lerpf(7.2, 3.6, float(tier) / 4.0)
		var w_eave := w_core + 3.2
		PixelArt3D._add_box(st_arch, Transform3D(Basis.IDENTITY, pag_p + Vector3(0, y_base + 2.4, 0)), Vector3(w_core, 2.4, w_core), cream, vermilion, UV_HOTEL)
		PixelArt3D._add_smooth_frustum(st_steel, pag_p + Vector3(0, y_base + 4.6, 0), pag_p + Vector3(0, y_base + 6.6, 0), w_eave * 1.25, w_core * 0.85, 4, slate_roof)
		PixelArt3D._add_box(st_lamps, Transform3D(Basis.IDENTITY, pag_p + Vector3(0, y_base + 4.5, 0)), Vector3(w_eave * 0.92, 0.10, w_eave * 0.92), lantern_gold, lantern_gold)
	# Golden Sorin Pagoda Finial Spire!
	PixelArt3D._add_smooth_frustum(st_lamps, pag_p + Vector3(0, 35.0, 0), pag_p + Vector3(0, 46.5, 0), 0.55, 0.10, 10, lantern_gold, Rect2(0, 0, 1, 1), true)

	# 3. Arched Vermilion Moon-Bridge & Floating Lake Torii in Koi Lake!
	var br_p := Vector3(155.0, -1.0, 95.0)
	for seg in range(10):
		var t0 := float(seg) / 10.0; var t1 := float(seg + 1) / 10.0
		var z0 := lerpf(-38.0, 38.0, t0); var z1 := lerpf(-38.0, 38.0, t1)
		var y0 := sin(t0 * PI) * 9.5; var y1 := sin(t1 * PI) * 9.5
		PixelArt3D._add_smooth_frustum(st_steel, br_p + Vector3(0, y0, z0), br_p + Vector3(0, y1, z1), 3.2, 3.2, 6, vermilion)


static func _build_caldera_magma(
	st_arch: SurfaceTool,
	st_steel: SurfaceTool,
	st_lamps: SurfaceTool,
	track: TrackData,
	hdr_lava: Color
) -> void:
	var basalt := Color(0.16, 0.14, 0.16)
	var rust_orange := Color(0.90, 0.38, 0.12)
	var molten := Color(2.6, 1.15, 0.16)

	# 1. Twin Hyperbolic Geothermal Cooling Towers & Overhead Orange Steam Pipelines!
	for i in range(2):
		var cp := Vector3(-36.0, -1.0, -45.0 + float(i) * 92.0)
		PixelArt3D._add_smooth_frustum(st_arch, cp, cp + Vector3(0, 22.0, 0), 14.5, 9.2, 18, Color(0.38, 0.36, 0.40), UV_MASONRY)
		PixelArt3D._add_smooth_frustum(st_arch, cp + Vector3(0, 22.0, 0), cp + Vector3(0, 36.0, 0), 9.2, 11.4, 18, Color(0.44, 0.40, 0.42), UV_MASONRY)
		PixelArt3D._add_smooth_frustum(st_lamps, cp + Vector3(0, 34.5, 0), cp + Vector3(0, 36.2, 0), 10.6, 10.8, 18, hdr_lava, Rect2(0, 0, 1, 1), true)

	for p_i in range(-2, 3):
		var smp := track.sample_at_s(track.start_s - 80.0 + float(p_i) * 48.0)
		var sp: Vector3 = smp["pos"]; var sr: Vector3 = smp["right"]
		var span := float(smp["half_width"]) + TrackData.APRON_EXTRA + 3.5
		var l_p := sp - sr * span; var r_p := sp + sr * span
		PixelArt3D._add_smooth_frustum(st_steel, l_p - Vector3(0, 1.0, 0), l_p + Vector3(0, 11.5, 0), 0.65, 0.60, 8, rust_orange)
		PixelArt3D._add_smooth_frustum(st_steel, r_p - Vector3(0, 1.0, 0), r_p + Vector3(0, 11.5, 0), 0.65, 0.60, 8, rust_orange)
		PixelArt3D._add_smooth_frustum(st_steel, l_p + Vector3(0, 11.2, 0), r_p + Vector3(0, 11.2, 0), 0.72, 0.72, 8, rust_orange)

	# 2. Colossal Smoking Conical Volcano Peak with Blazing HDR Magma Crater!
	var vol_p := Vector3(215.0, -1.6, -15.0)
	PixelArt3D._add_smooth_frustum(st_arch, vol_p, vol_p + Vector3(0, 42.0, 0), 74.0, 34.0, 18, basalt, UV_MASONRY)
	PixelArt3D._add_smooth_frustum(st_arch, vol_p + Vector3(0, 42.0, 0), vol_p + Vector3(0, 68.0, 0), 34.0, 15.5, 18, Color(0.26, 0.16, 0.14), UV_MASONRY)
	PixelArt3D._add_smooth_frustum(st_lamps, vol_p + Vector3(0, 67.5, 0), vol_p + Vector3(0, 70.0, 0), 14.8, 12.0, 18, molten, Rect2(0, 0, 1, 1), true)
	# Glowing Lava Rivers running down the volcano flanks!
	for r_k in range(4):
		var ang := float(r_k) * TAU * 0.25 + 0.4
		var dir_v := Vector3(cos(ang), 0.0, sin(ang))
		PixelArt3D._add_smooth_frustum(st_lamps, vol_p + dir_v * 14.0 + Vector3(0, 67.0, 0), vol_p + dir_v * 68.0 + Vector3(0, 2.0, 0), 1.4, 3.2, 6, molten)


static func _build_redwood_valley(
	st_arch: SurfaceTool,
	st_steel: SurfaceTool,
	st_lamps: SurfaceTool,
	track: TrackData,
	hdr_green: Color
) -> void:
	var timber := Color(0.44, 0.26, 0.15)
	var concrete := Color(0.76, 0.78, 0.76)
	var forest_roof := Color(0.14, 0.42, 0.24)

	# 1. Timberline Ranger Lodge & Tall Wooden Fire-Lookout Watchtowers along Start Straight!
	for i in range(-1, 2):
		var smp := track.sample_at_s(track.start_s - 50.0 + float(i) * 52.0)
		var sr: Vector3 = smp["right"]; var sf: Vector3 = smp["forward"]
		var sb := Basis(sr, Vector3.UP, -sf).orthonormalized()
		var lp: Vector3 = (smp["pos"] as Vector3) - sr * 20.5
		if i == 0:
			# Tall Fire-Lookout Watchtower
			for lx: float in [-2.8, 2.8]:
				for lz: float in [-2.8, 2.8]:
					PixelArt3D._add_smooth_frustum(st_steel, lp + Vector3(lx, -0.5, lz), lp + Vector3(lx * 0.55, 21.0, lz * 0.55), 0.32, 0.24, 6, timber)
			PixelArt3D._add_box(st_arch, Transform3D(sb, lp + Vector3(0, 22.8, 0)), Vector3(3.4, 1.8, 3.4), timber, Color.WHITE, UV_PIT)
			PixelArt3D._add_smooth_frustum(st_steel, lp + Vector3(0, 24.6, 0), lp + Vector3(0, 27.5, 0), 4.8, 0.15, 4, forest_roof, Rect2(0, 0, 1, 1), true)
		else:
			PixelArt3D._add_box(st_arch, Transform3D(sb, lp + Vector3(0, 3.5, 0)), Vector3(5.2, 3.5, 13.5), timber, Color(0.82, 0.68, 0.50), UV_HOTEL)
			PixelArt3D._add_box(st_steel, Transform3D(sb, lp + Vector3(0, 7.6, 0)), Vector3(6.2, 0.8, 14.5), forest_roof, timber)

	# 2. Colossal Concrete Hydroelectric Arch Dam alongside the High Back Straight (X ~ 424)!
	var dam_c := Vector3(422.0, -1.5, -10.0)
	var dam_b := Basis(Vector3.UP, PI * 0.5)
	PixelArt3D._add_box(st_arch, Transform3D(dam_b, dam_c + Vector3(0, 15.0, 0)), Vector3(95.0, 16.5, 6.5), concrete, concrete.darkened(0.12), UV_MASONRY)
	for sp_i in range(-3, 4, 2):
		var z_off := float(sp_i) * 20.0
		# Intake towers & glowing white-water spillway chutes!
		PixelArt3D._add_box(st_arch, Transform3D(Basis.IDENTITY, dam_c + Vector3(-4.0, 34.5, z_off)), Vector3(3.6, 4.5, 3.6), concrete, Color.WHITE, UV_PIT)
		PixelArt3D._add_box(st_lamps, Transform3D(Basis(Vector3.FORWARD, 0.22), dam_c + Vector3(-8.5, 14.0, z_off)), Vector3(0.4, 14.5, 3.2), Color(0.75, 1.35, 1.40), hdr_green)

	# 3. Steel Arch Gorge Bridge beyond Turn 1!
	var gb_c := Vector3(135.0, -1.5, -310.0)
	PixelArt3D._add_box(st_arch, Transform3D(Basis.IDENTITY, gb_c + Vector3(0, 20.0, 0)), Vector3(130.0, 1.0, 6.0), concrete, concrete, UV_MASONRY)
	for a_i in range(10):
		var t0 := float(a_i) / 10.0; var t1 := float(a_i + 1) / 10.0
		var x0 := lerpf(-95.0, 95.0, t0); var x1 := lerpf(-95.0, 95.0, t1)
		var y0 := sin(t0 * PI) * 19.5; var y1 := sin(t1 * PI) * 19.5
		PixelArt3D._add_smooth_frustum(st_steel, gb_c + Vector3(x0, y0, 0), gb_c + Vector3(x1, y1, 0), 1.3, 1.3, 8, forest_roof.lightened(0.18))


static func _build_borealis_arctic(
	st_arch: SurfaceTool,
	st_steel: SurfaceTool,
	st_lamps: SurfaceTool,
	track: TrackData,
	hdr_mint: Color,
	hdr_violet: Color
) -> Vector3:
	var white_hull := Color(0.92, 0.96, 1.0)
	var ice_blue := Color(0.42, 0.80, 0.98)
	var red_ship := Color(0.92, 0.18, 0.20)

	# 1. Geodesic Polar Research Domes & Sky-Tubes along Start Straight!
	for i in range(-1, 2):
		var smp := track.sample_at_s(track.start_s - 60.0 + float(i) * 62.0)
		var sr: Vector3 = smp["right"]
		var dp: Vector3 = (smp["pos"] as Vector3) - sr * 23.0
		PixelArt3D._add_smooth_frustum(st_arch, dp - Vector3(0, 1.0, 0), dp + Vector3(0, 4.5, 0), 11.5, 11.0, 14, white_hull, UV_PIT)
		PixelArt3D._add_smooth_frustum(st_steel, dp + Vector3(0, 4.5, 0), dp + Vector3(0, 11.2, 0), 11.0, 5.2, 14, ice_blue)
		PixelArt3D._add_smooth_frustum(st_steel, dp + Vector3(0, 11.2, 0), dp + Vector3(0, 13.8, 0), 5.2, 0.4, 14, white_hull, Rect2(0, 0, 1, 1), true)
		PixelArt3D._add_smooth_frustum(st_lamps, dp + Vector3(0, 4.3, 0), dp + Vector3(0, 4.8, 0), 11.3, 11.3, 14, hdr_mint if (i % 2 == 0) else hdr_violet)

	# 2. Three Giant Parabolic Deep-Space Polar Radar Dishes beyond Turn 1!
	var beacon_top := Vector3(165.0, 38.0, -365.0)
	for r_i in range(3):
		var rp := Vector3(95.0 + float(r_i) * 70.0, -1.0, -365.0 + float(r_i % 2) * 24.0)
		PixelArt3D._add_smooth_frustum(st_arch, rp, rp + Vector3(0, 16.0, 0), 5.2, 3.2, 12, white_hull, UV_MASONRY)
		var dish_c := rp + Vector3(0, 21.0, 0)
		var dish_dir := Vector3(0.15, 0.82, 0.55).normalized()
		PixelArt3D._add_smooth_frustum(st_steel, dish_c, dish_c + dish_dir * 6.5, 2.2, 15.5, 18, white_hull)
		PixelArt3D._add_smooth_frustum(st_lamps, dish_c + dish_dir * 6.5, dish_c + dish_dir * 14.5, 0.35, 0.15, 8, hdr_mint, Rect2(0, 0, 1, 1), true)
		if r_i == 1:
			beacon_top = dish_c + dish_dir * 15.0

	# 3. 74m Red-Hull Polar Icebreaker Ship Moored in the Frozen Bay!
	var sh_p := Vector3(185.0, -1.2, 42.0)
	var sh_b := Basis(Vector3.UP, 0.48)
	PixelArt3D._add_box(st_steel, Transform3D(sh_b, sh_p + Vector3(0, 3.2, 0)), Vector3(7.5, 3.2, 34.0), white_hull, red_ship)
	PixelArt3D._add_box(st_arch, Transform3D(sh_b, sh_p + sh_b * Vector3(0, 9.5, 6.0)), Vector3(6.2, 3.5, 11.5), white_hull, white_hull, UV_PIT)
	PixelArt3D._add_smooth_frustum(st_lamps, sh_p + sh_b * Vector3(0, 13.0, 4.0), sh_p + sh_b * Vector3(0, 22.0, 4.0), 0.65, 0.25, 8, hdr_violet, Rect2(0, 0, 1, 1), true)
	return beacon_top


static func _build_amalfi_coast(
	st_arch: SurfaceTool,
	st_steel: SurfaceTool,
	st_lamps: SurfaceTool,
	track: TrackData,
	hdr_azure: Color
) -> void:
	var terracotta := Color(0.86, 0.36, 0.20)
	var villas: Array[Color] = [Color(0.98, 0.84, 0.62), Color(0.96, 0.66, 0.56), Color(0.96, 0.94, 0.88)]

	# 1. Cascading 3-Tier Pastel Cliffside Villas + Piazza Campanile Bell-Tower!
	for i in range(-2, 3):
		var smp := track.sample_at_s(track.start_s - 72.0 + float(i) * 42.0)
		var sf: Vector3 = smp["forward"]
		var sb := _flat_basis(sf)
		var sr := sb.x
		var base_p: Vector3 = (smp["pos"] as Vector3) - sr * 19.5
		if i == 1:
			# Tall Square Italian Campanile Bell-Tower!
			PixelArt3D._add_box(st_arch, Transform3D(sb, base_p + Vector3(0, 16.0, 0)), Vector3(4.2, 18.0, 4.2), villas[2], villas[0], UV_MASONRY)
			PixelArt3D._add_smooth_frustum(st_steel, base_p + Vector3(0, 34.0, 0), base_p + Vector3(0, 44.5, 0), 5.2, 0.2, 4, terracotta, Rect2(0, 0, 1, 1), true)
			PixelArt3D._add_box(st_lamps, Transform3D(sb, base_p + Vector3(0, 31.5, 0)), Vector3(4.4, 1.2, 4.4), Color(2.3, 1.75, 0.65), Color(2.3, 1.75, 0.65))
		else:
			for tier in range(3):
				var vp := base_p - sr * (float(tier) * 9.5) + Vector3(0, float(tier) * 5.8 + 3.2, 0)
				var vc := villas[(absi(i) + tier) % villas.size()]
				PixelArt3D._add_box(st_arch, Transform3D(sb, vp), Vector3(4.6, 4.2, 11.5), vc, vc, UV_HOTEL)
				PixelArt3D._add_smooth_frustum(st_steel, vp + Vector3(0, 4.2, 0), vp + Vector3(0, 6.4, 0), 11.8, 7.5, 4, terracotta)

	# 2. Monumental Double-Tiered Roman Stone Aqueduct Viaduct Spanning the Valley beyond Turn 1!
	var aq_c := Vector3(135.0, -1.5, -305.0)
	var aq_b := Basis(Vector3.UP, -0.08)
	var travertine := Color(0.90, 0.84, 0.72)
	PixelArt3D._add_box(st_arch, Transform3D(aq_b, aq_c + Vector3(0, 21.0, 0)), Vector3(165.0, 1.6, 4.6), travertine, travertine.darkened(0.08), UV_MASONRY)
	PixelArt3D._add_box(st_arch, Transform3D(aq_b, aq_c + Vector3(0, 36.0, 0)), Vector3(165.0, 1.8, 4.2), travertine, travertine, UV_MASONRY)
	PixelArt3D._add_box(st_lamps, Transform3D(aq_b, aq_c + Vector3(0, 37.9, 4.3)), Vector3(162.0, 0.12, 0.12), hdr_azure, hdr_azure)
	for p_k in range(-6, 7):
		var px := float(p_k) * 24.0
		PixelArt3D._add_box(st_arch, Transform3D(aq_b, aq_c + aq_b * Vector3(px, 10.0, 0)), Vector3(2.8, 10.5, 4.4), travertine, travertine.darkened(0.1), UV_MASONRY)
		PixelArt3D._add_box(st_arch, Transform3D(aq_b, aq_c + aq_b * Vector3(px, 28.5, 0)), Vector3(2.2, 6.5, 4.0), travertine, travertine.darkened(0.08), UV_MASONRY)


static func _build_orbital_spaceport(
	st_arch: SurfaceTool,
	st_steel: SurfaceTool,
	st_lamps: SurfaceTool,
	track: TrackData,
	hdr_cyan: Color,
	hdr_orange: Color
) -> Vector3:
	var white_aero := Color(0.94, 0.96, 1.0)
	var nasa_orange := Color(0.94, 0.42, 0.12)
	var gantry_red := Color(0.88, 0.18, 0.18)

	# 1. Curved Spacecraft Assembly Hangars & Twin Spherical LH2 Cryo Fuel Tanks along Runway!
	for i in range(-1, 2):
		var smp := track.sample_at_s(track.start_s - 65.0 + float(i) * 72.0)
		var sr: Vector3 = smp["right"]; var sf: Vector3 = smp["forward"]
		var sb := Basis(sr, Vector3.UP, -sf).orthonormalized()
		var hp: Vector3 = (smp["pos"] as Vector3) - sr * 26.0
		if i == 1:
			for tz: float in [-10.0, 10.0]:
				var sp_c := hp + sf * tz + Vector3(0, 9.5, 0)
				PixelArt3D._add_smooth_frustum(st_steel, sp_c - Vector3(0, 9.5, 0), sp_c - Vector3(0, 3.0, 0), 5.5, 6.8, 14, Color(0.55, 0.60, 0.70))
				PixelArt3D._add_smooth_frustum(st_steel, sp_c - Vector3(0, 5.2, 0), sp_c + Vector3(0, 5.2, 0), 7.8, 7.8, 16, white_aero, Rect2(0, 0, 1, 1), true)
				PixelArt3D._add_smooth_frustum(st_lamps, sp_c, sp_c + Vector3(0, 0.4, 0), 8.0, 8.0, 16, hdr_cyan)
		else:
			PixelArt3D._add_box(st_arch, Transform3D(sb, hp + Vector3(0, 6.5, 0)), Vector3(10.5, 6.5, 19.0), white_aero, white_aero, UV_PIT)
			PixelArt3D._add_box(st_lamps, Transform3D(sb, hp + sr * 10.6 + Vector3(0, 13.1, 0)), Vector3(0.12, 0.14, 18.8), hdr_cyan, hdr_cyan)

	# 2. Colossal 78m Heavy Orbital Rocket + Red Steel Umbilical Launch Tower!
	var pad := Vector3(235.0, -1.2, 48.0)
	PixelArt3D._add_smooth_frustum(st_arch, pad, pad + Vector3(0, 7.5, 0), 26.0, 21.0, 12, Color(0.36, 0.40, 0.48), UV_MASONRY, true)
	# Glowing Flame Trench Pool!
	PixelArt3D._add_smooth_frustum(st_lamps, pad + Vector3(0, 7.6, 0), pad + Vector3(0, 8.5, 0), 9.5, 8.5, 14, hdr_orange, Rect2(0, 0, 1, 1), true)
	# Central Orange Cryo Stage + Upper White Payload Fairing + Twin Solid Rocket Boosters!
	var rk := pad + Vector3(0, 8.5, 0)
	PixelArt3D._add_smooth_frustum(st_steel, rk, rk + Vector3(0, 42.0, 0), 4.1, 4.1, 18, nasa_orange)
	PixelArt3D._add_smooth_frustum(st_steel, rk + Vector3(0, 42.0, 0), rk + Vector3(0, 62.0, 0), 4.1, 3.9, 18, white_aero)
	PixelArt3D._add_smooth_frustum(st_steel, rk + Vector3(0, 62.0, 0), rk + Vector3(0, 76.0, 0), 3.9, 0.2, 18, white_aero, Rect2(0, 0, 1, 1), true)
	for bx: float in [-6.4, 6.4]:
		PixelArt3D._add_smooth_frustum(st_steel, rk + Vector3(bx, 0, 0), rk + Vector3(bx, 38.0, 0), 1.95, 1.85, 14, white_aero)
		PixelArt3D._add_smooth_frustum(st_steel, rk + Vector3(bx, 38.0, 0), rk + Vector3(bx, 45.0, 0), 1.85, 0.15, 14, nasa_orange, Rect2(0, 0, 1, 1), true)
	# Red Steel Umbilical Launch Tower & Swing Arms!
	var tw := rk + Vector3(-14.5, 0, 0)
	PixelArt3D._add_box(st_arch, Transform3D(Basis.IDENTITY, tw + Vector3(0, 36.0, 0)), Vector3(3.8, 36.0, 3.8), gantry_red, gantry_red.darkened(0.15), UV_MASONRY)
	for arm_y: float in [18.0, 34.0, 50.0, 62.0]:
		PixelArt3D._add_box(st_steel, Transform3D(Basis.IDENTITY, tw + Vector3(6.5, arm_y, 0)), Vector3(5.5, 0.55, 1.1), gantry_red, gantry_red)
	PixelArt3D._add_smooth_frustum(st_lamps, tw + Vector3(0, 72.0, 0), tw + Vector3(0, 80.0, 0), 0.5, 0.12, 8, hdr_cyan, Rect2(0, 0, 1, 1), true)
	return tw + Vector3(0, 78.0, 0)


static func _build_helios_eclipse(
	st_arch: SurfaceTool,
	st_steel: SurfaceTool,
	st_lamps: SurfaceTool,
	track: TrackData,
	hdr_gold: Color,
	hdr_magenta: Color
) -> Vector3:
	var marble := Color(0.96, 0.94, 0.90)
	var gold_metal := Color(0.98, 0.80, 0.30)

	# 1. Classical Pantheon Marble Colonnades & Roaring HDR Golden Braziers along Sky-Viaduct!
	for i in range(-2, 3):
		var smp := track.sample_at_s(track.start_s - 76.0 + float(i) * 44.0)
		var sf: Vector3 = smp["forward"]
		var sb := _flat_basis(sf)
		var sr := sb.x
		var cp: Vector3 = (smp["pos"] as Vector3) - sr * 18.5
		PixelArt3D._add_box(st_arch, Transform3D(sb, cp - Vector3(0, 4.0, 0)), Vector3(4.2, 4.5, 16.0), marble, marble.darkened(0.08), UV_MASONRY)
		for cz in range(-3, 4):
			var col_p := cp + sf * (float(cz) * 4.6)
			PixelArt3D._add_smooth_frustum(st_arch, col_p + Vector3(0, 0.5, 0), col_p + Vector3(0, 10.5, 0), 0.68, 0.56, 12, marble, UV_MASONRY)
		PixelArt3D._add_box(st_arch, Transform3D(sb, cp + Vector3(0, 11.4, 0)), Vector3(3.6, 0.95, 16.4), marble, gold_metal, UV_MASONRY)
		PixelArt3D._add_box(st_lamps, Transform3D(sb, cp + sr * 3.7 + Vector3(0, 11.5, 0)), Vector3(0.10, 0.14, 16.2), hdr_gold, hdr_gold)

	# 2. Colossal Stepped Marble Acropolis Sanctuary & 58m Golden Armillary Celestial Sundial!
	var ac_p := Vector3(225.0, 2.5, -25.0)
	for st_i in range(3):
		var r_step := 44.0 - float(st_i) * 9.0
		var y0 := float(st_i) * 5.0
		PixelArt3D._add_smooth_frustum(st_arch, ac_p + Vector3(0, y0, 0), ac_p + Vector3(0, y0 + 5.0, 0), r_step + 3.0, r_step, 20, marble, UV_MASONRY, true)
	# Outer Stationary Golden Celestial Meridian Ring (`26m` radius!) + Glowing Eclipse Core!
	var dial_c := ac_p + Vector3(0, 42.0, 0)
	var ring_segs := 24
	for i in range(ring_segs):
		var a0 := (float(i) / float(ring_segs)) * TAU
		var a1 := (float(i + 1) / float(ring_segs)) * TAU
		var p0 := dial_c + Vector3(cos(a0) * 25.0, sin(a0) * 25.0, 0.0)
		var p1 := dial_c + Vector3(cos(a1) * 25.0, sin(a1) * 25.0, 0.0)
		PixelArt3D._add_smooth_frustum(st_steel, p0, p1, 1.15, 1.15, 8, gold_metal)
	PixelArt3D._add_smooth_frustum(st_lamps, dial_c - Vector3(0, 4.2, 0), dial_c + Vector3(0, 4.2, 0), 4.2, 4.2, 16, hdr_gold, Rect2(0, 0, 1, 1), true)

	# 6 Floating Golden-Crowned Marble Obelisks around the Circuit!
	for ob_i in range(6):
		var ang := float(ob_i) * TAU / 6.0
		var op := ac_p + Vector3(cos(ang) * 92.0, 12.0 + float(ob_i % 2) * 6.0, sin(ang) * 92.0)
		PixelArt3D._add_smooth_frustum(st_arch, op, op + Vector3(0, 22.0, 0), 2.4, 1.1, 4, marble, UV_MASONRY)
		PixelArt3D._add_smooth_frustum(st_lamps, op + Vector3(0, 22.0, 0), op + Vector3(0, 26.5, 0), 1.2, 0.08, 4, hdr_gold if (ob_i % 2 == 0) else hdr_magenta, Rect2(0, 0, 1, 1), true)
	return dial_c


# ==============================================================================
# Animated 3D Beacon Meshes (Desert Wind-Turbine Rotor & Helios Armillary Ring)
# ==============================================================================

static func _build_wind_turbine_rotor_mesh(art: PixelArt3D) -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var white := Color(0.96, 0.97, 1.0)
	var tip_red := Color(0.95, 0.20, 0.20)
	PixelArt3D._add_smooth_frustum(st, Vector3(0, 0, -0.6), Vector3(0, 0, 1.1), 0.85, 0.25, 10, white, Rect2(0, 0, 1, 1), true)
	for k in range(3):
		var ang := float(k) * TAU / 3.0
		var dir := Vector3(cos(ang), sin(ang), 0.0)
		PixelArt3D._add_smooth_frustum(st, Vector3.ZERO, dir * 13.5, 0.55, 0.24, 6, white)
		PixelArt3D._add_smooth_frustum(st, dir * 13.5, dir * 17.5, 0.24, 0.08, 6, tip_red, Rect2(0, 0, 1, 1), true)
	var am := st.commit()
	am.surface_set_material(0, art.mat_bridge)
	return am


static func _build_armillary_spinner_mesh(art: PixelArt3D) -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var gold := Color(1.0, 0.82, 0.30)
	var segs := 22
	var b1 := Basis(Vector3.RIGHT, 0.45)
	var b2 := Basis(Vector3.FORWARD, -0.55)
	for i in range(segs):
		var a0 := (float(i) / float(segs)) * TAU
		var a1 := (float(i + 1) / float(segs)) * TAU
		var u0 := Vector3(cos(a0), sin(a0), 0.0)
		var u1 := Vector3(cos(a1), sin(a1), 0.0)
		PixelArt3D._add_smooth_frustum(st, b1 * (u0 * 19.5), b1 * (u1 * 19.5), 0.85, 0.85, 6, gold)
		PixelArt3D._add_smooth_frustum(st, b2 * (u0 * 14.0), b2 * (u1 * 14.0), 0.70, 0.70, 6, Color(0.96, 0.94, 0.90))
	var am := st.commit()
	am.surface_set_material(0, art.mat_bridge)
	return am


# ==============================================================================
# Biome-Specific Instanced 3D Flora, Rocks, Crystals, Cacti, Maples & Luminaires
# ==============================================================================

static func _build_biome_prop_meshes(art: PixelArt3D, biome: String, def: Dictionary) -> Dictionary:
	var acc: Color = def.get("accent", Color(0.24, 0.92, 1.0))
	var sec: Color = def.get("secondary", Color(1.0, 0.24, 0.68))
	var hdr_a := Color(acc.r * 2.2 + 0.2, acc.g * 2.2 + 0.2, acc.b * 2.2 + 0.2)

	match biome:
		"cyber":
			return {
				"prop_a": _build_neon_pylon_mesh(art, hdr_a),
				"prop_b": _build_neon_pylon_mesh(art, Color(sec.r * 2.2 + 0.2, sec.g * 2.2 + 0.2, sec.b * 2.2 + 0.2)),
				"lamp": _build_biome_lamp_mesh(art, Color(0.25, 0.30, 0.44), hdr_a, true),
			}
		"desert":
			return {
				"prop_a": _build_saguaro_cactus_mesh(art),
				"prop_b": _build_rock_spire_mesh(art, Color(0.78, 0.32, 0.16), Color(0.92, 0.56, 0.28), false, Color.BLACK),
				"lamp": _build_biome_lamp_mesh(art, Color(0.46, 0.30, 0.18), Color(2.3, 1.55, 0.55), false),
			}
		"tropical":
			return {
				"prop_a": art.tree_palm_mesh,
				"prop_b": art.tree_palm_mesh,
				"lamp": _build_tiki_torch_mesh(art, Color(2.5, 1.35, 0.28)),
			}
		"alpine":
			return {
				"prop_a": _build_conifer_tree_mesh(art, Color(0.14, 0.38, 0.28), Color(0.94, 0.97, 1.0), 9.5),
				"prop_b": _build_conifer_tree_mesh(art, Color(0.12, 0.34, 0.24), Color(0.90, 0.95, 1.0), 7.6),
				"lamp": _build_biome_lamp_mesh(art, Color(0.95, 0.44, 0.14), hdr_a, false),
			}
		"kyoto":
			return {
				"prop_a": _build_tinted_canopy_tree_mesh(art, Color(0.95, 0.20, 0.14), Color(0.32, 0.20, 0.15)),
				"prop_b": _build_tinted_canopy_tree_mesh(art, Color(1.00, 0.72, 0.14), Color(0.34, 0.22, 0.16)),
				"lamp": _build_stone_toro_lantern_mesh(art),
			}
		"volcanic":
			return {
				"prop_a": _build_rock_spire_mesh(art, Color(0.14, 0.12, 0.14), Color(0.24, 0.16, 0.16), true, Color(2.6, 0.95, 0.14)),
				"prop_b": _build_rock_spire_mesh(art, Color(0.18, 0.15, 0.16), Color(0.30, 0.20, 0.16), true, Color(2.3, 0.55, 0.08)),
				"lamp": _build_biome_lamp_mesh(art, Color(0.28, 0.24, 0.24), Color(2.5, 1.10, 0.16), false),
			}
		"redwood":
			return {
				"prop_a": _build_giant_redwood_mesh(art),
				"prop_b": _build_conifer_tree_mesh(art, Color(0.12, 0.44, 0.22), Color(0.22, 0.58, 0.28), 10.5),
				"lamp": _build_biome_lamp_mesh(art, Color(0.44, 0.28, 0.16), Color(2.3, 1.75, 0.68), false),
			}
		"arctic":
			return {
				"prop_a": _build_rock_spire_mesh(art, Color(0.36, 0.78, 0.96), Color(0.84, 0.96, 1.0), true, hdr_a),
				"prop_b": _build_rock_spire_mesh(art, Color(0.28, 0.66, 0.92), Color(0.76, 0.92, 1.0), false, Color.BLACK),
				"lamp": _build_biome_lamp_mesh(art, Color(0.84, 0.90, 0.98), hdr_a, true),
			}
		"amalfi":
			return {
				"prop_a": _build_italian_cypress_mesh(art, Color(0.12, 0.38, 0.22)),
				"prop_b": art.tree_pine_mesh,
				"lamp": _build_biome_lamp_mesh(art, Color(0.20, 0.22, 0.28), Color(2.3, 1.80, 0.75), false),
			}
		"spaceport":
			return {
				"prop_a": _build_solar_wing_tower_mesh(art, hdr_a),
				"prop_b": _build_neon_pylon_mesh(art, hdr_a),
				"lamp": _build_biome_lamp_mesh(art, Color(0.85, 0.89, 0.96), hdr_a, true),
			}
		"eclipse":
			return {
				"prop_a": _build_classical_obelisk_mesh(art, Color(0.95, 0.93, 0.89), Color(0.98, 0.80, 0.28), hdr_a),
				"prop_b": _build_classical_obelisk_mesh(art, Color(0.92, 0.88, 0.94), Color(0.98, 0.78, 0.26), Color(sec.r * 2.2 + 0.2, sec.g * 2.2 + 0.2, sec.b * 2.2 + 0.2)),
				"lamp": _build_tiki_torch_mesh(art, Color(2.6, 1.95, 0.55), true),
			}
		_:
			return {
				"prop_a": art.tree_pine_mesh,
				"prop_b": art.tree_palm_mesh,
				"lamp": art.streetlamp_mesh,
			}


static func _build_classical_obelisk_mesh(
	art: PixelArt3D,
	marble_col: Color,
	gold_col: Color,
	hdr_glow: Color
) -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	# Stepped Classical Marble Plinth + Tall Monolithic 4-Sided Obelisk Shaft!
	PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(0, 0.45, 0)), Vector3(1.55, 0.55, 1.55), marble_col, marble_col.darkened(0.10))
	PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(0, 1.25, 0)), Vector3(1.15, 0.30, 1.15), gold_col, gold_col.darkened(0.12))
	PixelArt3D._add_smooth_frustum(st, Vector3(0, 1.55, 0), Vector3(0, 10.6, 0), 1.12, 0.58, 4, marble_col)
	var am := st.commit()
	am.surface_set_material(0, art.mat_bridge)

	# Blazing HDR Golden Pyramidion Cap & Celestial Halo Band!
	var st_g := SurfaceTool.new()
	st_g.begin(Mesh.PRIMITIVE_TRIANGLES)
	PixelArt3D._add_box(st_g, Transform3D(Basis.IDENTITY, Vector3(0, 10.55, 0)), Vector3(0.52, 0.10, 0.52), hdr_glow, hdr_glow)
	PixelArt3D._add_smooth_frustum(st_g, Vector3(0, 10.65, 0), Vector3(0, 12.25, 0), 0.62, 0.04, 4, hdr_glow, Rect2(0, 0, 1, 1), true)
	st_g.commit(am)
	am.surface_set_material(1, art.mat_tunnel_lamp)
	return am


static func _build_saguaro_cactus_mesh(art: PixelArt3D) -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var green := Color(0.76, 1.05, 0.74)
	var green_hi := Color(0.92, 1.18, 0.84)
	PixelArt3D._add_smooth_frustum(st, Vector3(0, -0.2, 0), Vector3(0, 6.4, 0), 0.44, 0.36, 10, green, UV_NEEDLES, true)
	for arm_s: float in [-1.0, 1.0]:
		var y_joint := 2.6 if arm_s < 0.0 else 3.4
		var elbow := Vector3(arm_s * 1.25, y_joint + 0.2, 0)
		PixelArt3D._add_smooth_frustum(st, Vector3(0, y_joint, 0), elbow, 0.30, 0.28, 8, green, UV_NEEDLES)
		PixelArt3D._add_smooth_frustum(st, elbow, elbow + Vector3(0, 2.3, 0), 0.28, 0.24, 8, green_hi, UV_NEEDLES, true)
	var am := st.commit()
	am.surface_set_material(0, art.mat_pine)
	return am


static func _build_conifer_tree_mesh(art: PixelArt3D, needle_col: Color, snow_cap_col: Color, height: float) -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var n_tint := needle_col.lightened(0.45)
	PixelArt3D._add_smooth_frustum(st, Vector3(0, -0.2, 0), Vector3(0, height * 0.32, 0), 0.42, 0.28, 8, Color(0.94, 0.88, 0.84), UV_BARK)
	for tier in range(5):
		var tf := float(tier) / 5.0
		var y0 := height * (0.18 + tf * 0.15)
		var y1 := y0 + height * 0.26
		var r0 := lerpf(2.55, 0.95, tf)
		var ym := lerpf(y0, y1, 0.56)
		var rm := r0 * 0.44
		PixelArt3D._add_smooth_frustum(st, Vector3(0, y0, 0), Vector3(0, ym, 0), r0, rm, 10, n_tint, UV_NEEDLES)
		var cap_uv := Rect2(0.55, 0.55, 0.40, 0.40) if snow_cap_col.r > 0.7 else UV_NEEDLES
		var cap_c := snow_cap_col if snow_cap_col.r > 0.7 else snow_cap_col.lightened(0.45)
		PixelArt3D._add_smooth_frustum(st, Vector3(0, ym, 0), Vector3(0, y1, 0), rm, 0.06, 10, cap_c, cap_uv, true)
	var am := st.commit()
	am.surface_set_material(0, art.mat_pine)
	return am


static func _build_giant_redwood_mesh(art: PixelArt3D) -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var redwood_bark := Color(1.05, 0.68, 0.52)
	var canopy := Color(0.76, 1.08, 0.78)
	PixelArt3D._add_smooth_frustum(st, Vector3(0, -0.3, 0), Vector3(0, 11.5, 0), 1.15, 0.62, 10, redwood_bark, UV_BARK)
	for tier in range(5):
		var y0 := 7.0 + float(tier) * 2.3
		var r0 := 3.45 - float(tier) * 0.48
		PixelArt3D._add_smooth_frustum(st, Vector3(0, y0, 0), Vector3(0, y0 + 3.4, 0), r0, 0.35, 10, canopy.lightened(float(tier) * 0.04), UV_NEEDLES, true)
	var am := st.commit()
	am.surface_set_material(0, art.mat_pine)
	return am


static func _build_italian_cypress_mesh(art: PixelArt3D, _foliage_col: Color) -> ArrayMesh:
	# Multi-Tiered Sculpted Mediterranean Columnar Cypress with Botanical Foliage Atlas UVs (zero glossy plastic cones!)
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	PixelArt3D._add_smooth_frustum(st, Vector3(0, -0.2, 0), Vector3(0, 1.9, 0), 0.34, 0.26, 8, Color(0.95, 0.88, 0.82), UV_BARK)
	var tiers: Array[Array] = [
		[1.4, 4.4, 0.76, 1.14, Color(0.68, 0.94, 0.72)],
		[3.9, 7.2, 1.08, 1.02, Color(0.78, 1.02, 0.78)],
		[6.7, 9.9, 0.96, 0.72, Color(0.86, 1.08, 0.82)],
		[9.4, 12.6, 0.66, 0.08, Color(0.94, 1.14, 0.86)],
	]
	for tr in tiers:
		var y0 := float(tr[0]); var y1 := float(tr[1])
		var r0 := float(tr[2]); var r1 := float(tr[3])
		var tc: Color = tr[4]
		PixelArt3D._add_smooth_frustum(st, Vector3(0, y0, 0), Vector3(0, y1, 0), r0, r1, 10, tc, UV_NEEDLES, r1 < 0.2)
	var am := st.commit()
	am.surface_set_material(0, art.mat_pine)
	return am


static func _build_tinted_canopy_tree_mesh(art: PixelArt3D, leaf_col: Color, trunk_col: Color) -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	PixelArt3D._add_smooth_frustum(st, Vector3(0, -0.2, 0), Vector3(0, 3.8, 0), 0.38, 0.24, 8, trunk_col.lightened(0.45), UV_BARK)
	var lobes: Array[Array] = [
		[Vector3(0.0, 4.2, 0.0), 2.3, 1.3],
		[Vector3(-1.0, 4.9, 0.5), 1.7, 1.1],
		[Vector3(0.9, 5.0, -0.5), 1.7, 1.1],
		[Vector3(0.0, 5.7, 0.2), 1.5, 1.0],
	]
	for lb in lobes:
		var c: Vector3 = lb[0]
		var rx := float(lb[1]); var ry := float(lb[2])
		PixelArt3D._add_smooth_frustum(st, c - Vector3(0, ry, 0), c, rx * 0.65, rx, 10, leaf_col.darkened(0.10), UV_BARK)
		PixelArt3D._add_smooth_frustum(st, c, c + Vector3(0, ry, 0), rx, 0.22, 10, leaf_col.lightened(0.12), UV_BARK, true)
	var am := st.commit()
	am.surface_set_material(0, art.mat_pine)
	return am


static func _build_rock_spire_mesh(
	art: PixelArt3D,
	base_col: Color,
	top_col: Color,
	has_glow: bool,
	glow_col: Color
) -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	PixelArt3D._add_smooth_frustum(st, Vector3(0, -0.4, 0), Vector3(0.2, 4.2, 0), 1.85, 1.15, 6, base_col)
	PixelArt3D._add_smooth_frustum(st, Vector3(0.2, 4.2, 0), Vector3(0.35, 8.8, 0), 1.15, 0.14, 6, top_col, Rect2(0, 0, 1, 1), true)
	PixelArt3D._add_smooth_frustum(st, Vector3(-1.1, -0.3, 0.5), Vector3(-1.4, 4.4, 0.6), 0.95, 0.12, 5, top_col.darkened(0.1), Rect2(0, 0, 1, 1), true)
	var am := st.commit()
	am.surface_set_material(0, art.mat_bridge)
	if has_glow:
		var st_g := SurfaceTool.new()
		st_g.begin(Mesh.PRIMITIVE_TRIANGLES)
		PixelArt3D._add_smooth_frustum(st_g, Vector3(0.15, 1.8, 0), Vector3(0.30, 6.8, 0), 1.22, 0.45, 5, glow_col)
		st_g.commit(am)
		am.surface_set_material(1, art.mat_tunnel_lamp)
	return am


static func _build_neon_pylon_mesh(art: PixelArt3D, hdr_col: Color) -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var dark_steel := Color(0.16, 0.20, 0.32)
	PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(0, 5.2, 0)), Vector3(0.55, 5.4, 0.55), dark_steel.lightened(0.1), dark_steel)
	var am := st.commit()
	am.surface_set_material(0, art.mat_bridge)

	var st_g := SurfaceTool.new()
	st_g.begin(Mesh.PRIMITIVE_TRIANGLES)
	for ry: float in [2.4, 5.2, 8.0, 10.2]:
		PixelArt3D._add_box(st_g, Transform3D(Basis.IDENTITY, Vector3(0, ry, 0)), Vector3(0.62, 0.18, 0.62), hdr_col, hdr_col)
	st_g.commit(am)
	am.surface_set_material(1, art.mat_tunnel_lamp)
	return am


static func _build_solar_wing_tower_mesh(art: PixelArt3D, hdr_col: Color) -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	PixelArt3D._add_smooth_frustum(st, Vector3(0, -0.2, 0), Vector3(0, 7.2, 0), 0.32, 0.22, 8, Color(0.84, 0.88, 0.96))
	var tilt_b := Basis(Vector3.RIGHT, 0.48)
	for sx: float in [-2.4, 2.4]:
		PixelArt3D._add_box(st, Transform3D(tilt_b, Vector3(sx, 6.6, 0)), Vector3(1.85, 0.08, 2.8), Color(0.10, 0.32, 0.76), Color(0.75, 0.82, 0.94))
	var am := st.commit()
	am.surface_set_material(0, art.mat_bridge)

	var st_g := SurfaceTool.new()
	st_g.begin(Mesh.PRIMITIVE_TRIANGLES)
	PixelArt3D._add_box(st_g, Transform3D(Basis.IDENTITY, Vector3(0, 7.4, 0)), Vector3(0.28, 0.24, 0.28), hdr_col, hdr_col)
	st_g.commit(am)
	am.surface_set_material(1, art.mat_tunnel_lamp)
	return am


static func _build_biome_lamp_mesh(art: PixelArt3D, pole_col: Color, hdr_lamp: Color, dual_arm: bool) -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	PixelArt3D._add_smooth_frustum(st, Vector3(0, -0.2, 0), Vector3(0, 5.8, 0), 0.15, 0.10, 8, pole_col)
	PixelArt3D._add_smooth_frustum(st, Vector3(0, 5.7, 0), Vector3(1.5, 6.5, 0), 0.10, 0.08, 6, pole_col)
	PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(1.7, 6.52, 0)), Vector3(0.38, 0.08, 0.18), pole_col.lightened(0.15), pole_col)
	if dual_arm:
		PixelArt3D._add_smooth_frustum(st, Vector3(0, 5.7, 0), Vector3(-1.1, 6.3, 0), 0.09, 0.07, 6, pole_col)
	var am := st.commit()
	am.surface_set_material(0, art.mat_bridge)

	var st_g := SurfaceTool.new()
	st_g.begin(Mesh.PRIMITIVE_TRIANGLES)
	PixelArt3D._add_box(st_g, Transform3D(Basis.IDENTITY, Vector3(1.7, 6.42, 0)), Vector3(0.32, 0.06, 0.14), hdr_lamp, hdr_lamp)
	if dual_arm:
		PixelArt3D._add_box(st_g, Transform3D(Basis.IDENTITY, Vector3(-1.1, 6.24, 0)), Vector3(0.24, 0.05, 0.12), hdr_lamp, hdr_lamp)
	st_g.commit(am)
	am.surface_set_material(1, art.mat_tunnel_lamp)
	return am


static func _build_tiki_torch_mesh(art: PixelArt3D, hdr_flame: Color, marble_pillar: bool = false) -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var p_col := Color(0.95, 0.93, 0.88) if marble_pillar else Color(0.62, 0.44, 0.22)
	var bowl_col := Color(0.98, 0.80, 0.28) if marble_pillar else Color(0.26, 0.20, 0.16)
	PixelArt3D._add_smooth_frustum(st, Vector3(0, -0.2, 0), Vector3(0, 3.6, 0), 0.28 if marble_pillar else 0.14, 0.24 if marble_pillar else 0.12, 8, p_col)
	PixelArt3D._add_smooth_frustum(st, Vector3(0, 3.55, 0), Vector3(0, 4.05, 0), 0.20, 0.46, 8, bowl_col)
	var am := st.commit()
	am.surface_set_material(0, art.mat_bridge)

	var st_g := SurfaceTool.new()
	st_g.begin(Mesh.PRIMITIVE_TRIANGLES)
	PixelArt3D._add_smooth_frustum(st_g, Vector3(0, 4.0, 0), Vector3(0, 4.95, 0), 0.34, 0.05, 7, hdr_flame, Rect2(0, 0, 1, 1), true)
	st_g.commit(am)
	am.surface_set_material(1, art.mat_tunnel_lamp)
	return am


static func _build_stone_toro_lantern_mesh(art: PixelArt3D) -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var stone := Color(0.58, 0.56, 0.54)
	PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(0, 0.2, 0)), Vector3(0.55, 0.22, 0.55), stone, stone.darkened(0.1))
	PixelArt3D._add_smooth_frustum(st, Vector3(0, 0.4, 0), Vector3(0, 2.3, 0), 0.26, 0.22, 8, stone)
	PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(0, 2.45, 0)), Vector3(0.52, 0.14, 0.52), stone, stone)
	PixelArt3D._add_smooth_frustum(st, Vector3(0, 3.25, 0), Vector3(0, 3.85, 0), 0.82, 0.12, 4, stone.darkened(0.12), Rect2(0, 0, 1, 1), true)
	var am := st.commit()
	am.surface_set_material(0, art.mat_bridge)

	var st_g := SurfaceTool.new()
	st_g.begin(Mesh.PRIMITIVE_TRIANGLES)
	var warm := Color(2.4, 1.72, 0.52)
	PixelArt3D._add_box(st_g, Transform3D(Basis.IDENTITY, Vector3(0, 2.90, 0)), Vector3(0.36, 0.34, 0.36), warm, warm)
	st_g.commit(am)
	am.surface_set_material(1, art.mat_tunnel_lamp)
	return am
