shader_type spatial;
render_mode unshaded, cull_disabled, depth_draw_never, fog_disabled;
#include "res://shaders/sector_common.gdshaderinc"

// Sector 9 (10): HYPERION SINGULARITY — Relativistic Black Hole Lensing & 3D Dyson Megastructure
vec3 render_sector(vec2 uv, vec2 p, float t, float scroll) {
	vec2 bh_center = vec2(0.0, -0.16);
	vec2 rel = p - bh_center;
	float r = length(rel);
	float ang = atan(rel.y, rel.x);

	// Einstein gravitational lensing warp around the event horizon (r = 0.145)
	float eh_r = 0.145;
	float lens = eh_r * eh_r / max(r * r, 0.012);
	vec2 lensed_p = p - normalize(rel + vec2(0.0001)) * lens * 0.22;

	vec3 col = vec3(0.010, 0.008, 0.030);
	col += vec3(0.78, 0.68, 1.0) * star_field(lensed_p, 16.0, scroll * 0.35, t, 0.87) * 0.58;

	// Swirling relativistic accretion disk, secondary lensed halo & photon sphere
	float swirl_ang = ang + 1.85 / max(r, 0.08) - t * 0.85;
	float disk_fbm = fbm5(vec2(r * 7.5 - t * 0.45, swirl_ang * 1.4));
	float disk_band = exp(-abs(r - 0.26) * 7.5) * (0.55 + 0.68 * disk_fbm);
	float photon_ring = exp(-abs(r - eh_r * 1.08) * 52.0);

	vec3 gold_plasma = vec3(0.90, 0.66, 0.20);
	vec3 violet_void = vec3(0.60, 0.20, 0.82);
	float doppler = 0.65 + 0.35 * cos(ang - 0.6);

	col += mix(violet_void, gold_plasma, disk_fbm) * disk_band * doppler * (0.76 + 0.24 * u_bass);
	col += vec3(0.96, 0.82, 0.46) * photon_ring * 0.78;

	// 3D Perspective Dyson-Sphere Megastructure arches rushing beneath the fighter
	float canyon_x = abs(p.x);
	if (canyon_x > 0.18) {
		float z_inv = 1.0 / max(canyon_x, 0.18);
		vec2 dyson_uv = vec2(z_inv * 1.1, (uv.y - 0.34) * z_inv * 0.9 - scroll * 2.4);
		vec2 d_gv = fract(dyson_uv * vec2(2.5, 3.0));
		float rib = smoothstep(0.08, 0.015, min(d_gv.x, d_gv.y));
		float bevel = smoothstep(0.0, 0.12, min(d_gv.x, d_gv.y));
		float conduit = smoothstep(0.04, 0.0, abs(d_gv.y - 0.5)) * (0.5 + 0.5 * sin(dyson_uv.x * 8.0 + t * 6.0));
		float mask = smoothstep(0.18, 0.48, canyon_x) * exp(-z_inv * 0.31);
		col += (vec3(0.10, 0.08, 0.14) * bevel + vec3(0.52, 0.38, 0.14) * rib + vec3(0.66, 0.26, 0.86) * conduit) * mask * 0.58;
	}

	// Pure pitch-black event horizon occluding background light inside r < eh_r
	float horizon_mask = smoothstep(eh_r * 0.92, eh_r * 1.04, r);
	col *= horizon_mask;

	return col;
}

void fragment() {
	float aspect = u_resolution.x / max(u_resolution.y, 1.0);
	vec2 uv = apply_flight_camera(UV, aspect);
	vec3 col;
	if (u_shock > 0.001) {
		vec2 dvec = (uv - u_shock_uv) * vec2(aspect, 1.0);
		float dist = length(dvec);
		float wf = (1.0 - u_shock) * 1.15;
		vec2 disp = normalize(dvec + vec2(0.0001)) * exp(-abs(dist - wf) * 18.0) * u_shock * 0.028;
		col.r = render_sector(uv + disp * 1.2, (uv + disp * 1.2 - 0.5) * vec2(aspect, 1.0), u_time, u_scroll).r;
		col.gb = render_sector(uv + disp * 0.8, (uv + disp * 0.8 - 0.5) * vec2(aspect, 1.0), u_time, u_scroll).gb;
		col += vec3(1.0, 0.80, 0.30) * exp(-abs(dist - wf) * 26.0) * u_shock * 0.55;
	} else {
		col = render_sector(uv, (uv - 0.5) * vec2(aspect, 1.0), u_time, u_scroll);
	}
	ALBEDO = finalize_sector_color(col, UV, aspect);
	ALPHA = u_alpha;
}
