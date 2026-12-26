shader_type spatial;
render_mode unshaded, cull_disabled, depth_draw_never, fog_disabled;
#include "res://shaders/sector_common.gdshaderinc"

// Sector 4 (05): DREADNOUGHT GRAVEYARD — Burning Planetary Limb, 3D Shaded Warship Hulls & EMP Arcs
float hull_relief(vec2 huv) {
	vec2 sg = fract(huv * vec2(1.4, 0.9));
	float rib = 1.0 - smoothstep(0.0, 0.09, abs(fract(huv.y * 9.0) - 0.5));
	float plate = smoothstep(0.06, 0.14, min(sg.x, sg.y)) * smoothstep(0.94, 0.84, max(sg.x, sg.y));
	float scar = fbm4(huv * 5.0);
	return plate * 0.55 + rib * 0.25 + scar * 0.20;
}

vec3 render_sector(vec2 uv, vec2 p, float t, float scroll) {
	vec3 col = vec3(0.010, 0.015, 0.035);
	col += vec3(0.68, 0.80, 1.0) * star_field(p, 16.0, scroll * 0.30, t, 0.88) * 0.48;

	// Curved burning exoplanet atmospheric limb glowing across the lower-left horizon
	vec2 planet_c = vec2(-0.85, 0.95);
	float pr = length(p - planet_c);
	float limb = exp(-abs(pr - 1.18) * 14.0);
	float atmo = smoothstep(1.38, 1.04, pr) * smoothstep(0.90, 1.16, pr);
	// Lit planetary magma continents inside planet disc
	if (pr < 1.18) {
		float p_cracks = fbm4((p - planet_c) * 4.5 + vec2(t * 0.03, 0.0));
		col = mix(vec3(0.012, 0.014, 0.028), vec3(0.45, 0.14, 0.04), smoothstep(0.58, 0.82, p_cracks) * smoothstep(0.65, 1.16, pr));
	}
	col += vec3(0.84, 0.38, 0.12) * limb * 0.54;
	col += vec3(0.20, 0.48, 0.82) * atmo * 0.35;

	// Parallax 3D Normal-Lit Sunken Dreadnought Superstructure Plates scrolling below!
	float depth = mix(1.78, 0.95, uv.y);
	vec2 hull_uv = vec2(p.x * depth * 2.0, uv.y * depth * 1.7 - scroll * 1.25);
	vec2 ship_grid = fract(hull_uv * vec2(1.4, 0.9));
	vec2 ship_id = floor(hull_uv * vec2(1.4, 0.9));
	float sh = hash21(ship_id);

	float fracture_n = fbm4(hull_uv * 5.0);
	float hull_mask = step(0.32, sh) * smoothstep(0.07, 0.14, ship_grid.x) * smoothstep(0.93, 0.84, ship_grid.x)
		* smoothstep(0.07, 0.15, ship_grid.y) * smoothstep(0.93, 0.82, ship_grid.y);
	hull_mask *= smoothstep(0.28, 0.48, fracture_n);

	float hc = hull_relief(hull_uv);
	float hdx = hull_relief(hull_uv + vec2(0.02, 0.0));
	float hdy = hull_relief(hull_uv + vec2(0.0, 0.02));

	vec3 base_armor = mix(vec3(0.048, 0.060, 0.090), vec3(0.13, 0.16, 0.22), hc);
	// Specular orange rim from burning planet on lower-left + cool blue sky fill!
	vec3 steel = shade_3d_relief(base_armor, hc, hdx, hdy, 4.5, vec3(-0.62, 0.52, 0.58), vec3(0.95, 0.52, 0.22), 28.0, 0.52);

	float burn_edge = smoothstep(0.50, 0.32, fracture_n) * hull_mask;
	steel += vec3(0.88, 0.40, 0.10) * burn_edge * 0.62;
	float conduit = smoothstep(0.045, 0.008, abs(ship_grid.x - 0.5)) * (0.5 + 0.5 * sin(t * 9.0 + sh * 25.0));
	steel += vec3(0.26, 0.72, 1.0) * conduit * 0.44;

	col = mix(col, steel, hull_mask * 0.86);

	// Drifting ionized smoke & EMP lightning arcs
	float debris_smoke = fbm5(vec2(p.x * 2.1, uv.y * 2.0 - scroll * 1.65));
	col += vec3(0.10, 0.24, 0.42) * debris_smoke * 0.24;

	float arc_line = p.y * 1.4 + sin(p.x * 7.5 + t * 5.0 + debris_smoke * 4.0) * 0.14 - fract(t * 0.35) * 1.4 + 0.7;
	float emp_flash = exp(-abs(arc_line) * 36.0) * pow(sin(t * 11.0) * 0.5 + 0.5, 4.0);
	col += vec3(0.38, 0.82, 1.0) * emp_flash * (0.32 + 0.25 * u_bass);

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
		vec2 disp = normalize(dvec + vec2(0.0001)) * exp(-abs(dist - wf) * 18.0) * u_shock * 0.026;
		col.r = render_sector(uv + disp * 1.2, (uv + disp * 1.2 - 0.5) * vec2(aspect, 1.0), u_time, u_scroll).r;
		col.gb = render_sector(uv + disp * 0.8, (uv + disp * 0.8 - 0.5) * vec2(aspect, 1.0), u_time, u_scroll).gb;
		col += vec3(0.42, 0.78, 1.0) * exp(-abs(dist - wf) * 26.0) * u_shock * 0.55;
	} else {
		col = render_sector(uv, (uv - 0.5) * vec2(aspect, 1.0), u_time, u_scroll);
	}
	ALBEDO = finalize_sector_color(col, UV, aspect);
	ALPHA = u_alpha;
}
