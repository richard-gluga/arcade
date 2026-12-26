shader_type spatial;
render_mode unshaded, cull_disabled, depth_draw_never, fog_disabled;
#include "res://shaders/sector_common.gdshaderinc"

// Sector 1: NEON KOWLOON ABYSS — 3D Cyberpunk Vertical Megastructure Canyon Trench
vec3 render_sector(vec2 uv, vec2 p, float t, float scroll) {
	float canyon_x = abs(p.x);
	float wall_depth = 1.0 / max(canyon_x + 0.16, 0.16);
	float scroll_w = scroll * 2.1;

	// Deep abyss floor traffic rivers & wet asphalt reflections in central trench
	vec3 abyss = vec3(0.012, 0.012, 0.040);
	float lane = abs(fract(p.x * 9.0) - 0.5);
	float stream_a = smoothstep(0.11, 0.01, lane) * (0.4 + 0.6 * sin(uv.y * 26.0 - scroll_w * 8.0 + floor(p.x * 9.0) * 3.1));
	float stream_b = smoothstep(0.09, 0.01, abs(fract(p.x * 5.0 + 0.25) - 0.5)) * (0.4 + 0.6 * cos(uv.y * 18.0 + scroll_w * 5.0));
	abyss += vec3(0.05, 0.46, 0.64) * max(stream_a, 0.0) * 0.38;
	abyss += vec3(0.64, 0.08, 0.46) * max(stream_b, 0.0) * 0.34;

	// 3D perspective skyscraper canyon walls on left & right sides
	vec2 b_uv = vec2(wall_depth * 0.85, (uv.y - 0.5) * wall_depth * 0.75 - scroll_w * 1.45);
	vec2 b_id = floor(b_uv * vec2(3.0, 4.0));
	vec2 b_gv = fract(b_uv * vec2(3.0, 4.0));
	float bh = hash21(b_id + vec2(sign(p.x) * 13.0, 0.0));

	vec2 win_uv = fract(b_gv * vec2(8.0, 14.0));
	vec2 win_id = floor(b_gv * vec2(8.0, 14.0));
	float wh = hash21(b_id * 17.0 + win_id);
	float win_on = step(0.52, wh) * step(0.22, win_uv.x) * step(0.28, win_uv.y);
	vec3 neon_pal = mix(vec3(0.10, 0.78, 0.96), vec3(0.96, 0.16, 0.68), step(0.5, fract(bh * 5.7)));
	neon_pal = mix(neon_pal, vec3(0.98, 0.74, 0.18), step(0.84, fract(bh * 11.3)));

	// 3D architectural bevel relief on skyscraper mullions
	float frame_bevel = smoothstep(0.0, 0.08, min(b_gv.x, b_gv.y)) * smoothstep(1.0, 0.92, max(b_gv.x, b_gv.y));
	float frame_edge = smoothstep(0.06, 0.0, min(b_gv.x, b_gv.y));
	float wall_mask = smoothstep(0.14, 0.44, canyon_x);
	float depth_fog = exp(-wall_depth * 0.27);

	vec3 wall_col = vec3(0.032, 0.038, 0.090) * (0.65 + 0.55 * frame_bevel) * depth_fog;
	wall_col += neon_pal * win_on * 0.36 * depth_fog;
	wall_col += neon_pal * frame_edge * 0.28 * depth_fog * (0.7 + 0.3 * u_bass);

	// Crossing sky-bridges scrolling vertically across the trench
	float bridge_y = fract(uv.y * 1.6 - scroll * 1.15);
	float bridge_band = smoothstep(0.045, 0.012, abs(bridge_y - 0.5));
	float bridge_truss = step(0.35, fract(p.x * 22.0));
	vec3 bridge_col = vec3(0.06, 0.09, 0.17) + vec3(0.16, 0.68, 0.84) * smoothstep(0.014, 0.0, abs(bridge_y - 0.5)) * bridge_truss * 0.46;

	vec3 col = mix(abyss, wall_col, wall_mask);
	col = mix(col, bridge_col, bridge_band * 0.65);

	// Sweeping cyber-searchlights & volumetric neon rain mist
	float beam1 = exp(-abs(p.x - sin(t * 0.55) * 0.38 - p.y * 0.28) * 9.0) * 0.17;
	float beam2 = exp(-abs(p.x + cos(t * 0.42) * 0.35 + p.y * 0.24) * 9.0) * 0.16;
	col += vec3(0.12, 0.74, 0.90) * beam1 + vec3(0.84, 0.14, 0.60) * beam2;

	float mist = fbm4(vec2(p.x * 2.4, uv.y * 2.0 - scroll * 1.7));
	col += mix(vec3(0.05, 0.24, 0.38), vec3(0.34, 0.06, 0.28), p.x + 0.5) * mist * 0.22;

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
		col += vec3(0.95, 0.25, 0.80) * exp(-abs(dist - wf) * 26.0) * u_shock * 0.55;
	} else {
		col = render_sector(uv, (uv - 0.5) * vec2(aspect, 1.0), u_time, u_scroll);
	}
	ALBEDO = finalize_sector_color(col, UV, aspect);
	ALPHA = u_alpha;
}
