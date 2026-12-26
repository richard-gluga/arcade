shader_type spatial;
render_mode unshaded, cull_disabled, depth_draw_never, fog_disabled;
#include "res://shaders/sector_common.gdshaderinc"

// Sector 8 (09): CHRONO-MATRIX CORE — 3D Beveled Hexagonal AI Circuit Cathedral & Cascading Data Streams
float hex_dist(vec2 p) {
	p = abs(p);
	return max(dot(p, normalize(vec2(1.0, 1.73205))), p.x);
}

float hex_edge(vec2 uv) {
	vec2 r = vec2(1.0, 1.73205);
	vec2 h = r * 0.5;
	vec2 a = mod(uv, r) - h;
	vec2 b = mod(uv - h, r) - h;
	vec2 gv = (dot(a, a) < dot(b, b)) ? a : b;
	return 0.5 - hex_dist(gv);
}

vec3 render_sector(vec2 uv, vec2 p, float t, float scroll) {
	float depth = mix(2.2, 0.88, uv.y);
	vec2 c_uv = vec2(p.x * depth * 2.4, uv.y * depth * 2.0 - scroll * 1.55);

	float he = hex_edge(c_uv * 2.2);
	float he_dx = hex_edge((c_uv + vec2(0.02, 0.0)) * 2.2);
	float he_dy = hex_edge((c_uv + vec2(0.0, 0.02)) * 2.2);
	float tile_h = smoothstep(0.02, 0.14, he);

	// 3D beveled metallic silicon armor tiles beneath glowing circuit traces!
	vec3 col = shade_3d_relief(vec3(0.016, 0.036, 0.038), tile_h, smoothstep(0.02, 0.14, he_dx), smoothstep(0.02, 0.14, he_dy), 3.6, vec3(0.45, -0.5, 0.74), vec3(0.86, 0.72, 0.24), 26.0, 0.42);

	float hex_line = smoothstep(0.058, 0.010, he);
	float lane_id = floor(c_uv.x * 6.0);
	float lh = hash21(vec2(lane_id, 7.3));
	float lane_x = abs(fract(c_uv.x * 6.0) - 0.5);
	float data_packet = smoothstep(0.09, 0.015, lane_x) * pow(sin(c_uv.y * 5.5 + t * (5.0 + lh * 6.0) + lh * 20.0) * 0.5 + 0.5, 5.0);

	vec3 matrix_green = vec3(0.14, 0.82, 0.42);
	vec3 logic_gold = vec3(0.90, 0.72, 0.20);
	vec3 cyber_cyan = vec3(0.14, 0.76, 0.88);

	float pulse_wave = sin(length(p) * 10.0 - t * 3.5) * 0.5 + 0.5;
	col += mix(matrix_green, cyber_cyan, pulse_wave) * hex_line * (0.28 + 0.16 * u_bass);
	col += mix(matrix_green, logic_gold, step(0.68, lh)) * data_packet * 0.52;

	// Side Cathedral Server Monolith Walls in 3D perspective
	float wall_x = abs(p.x);
	if (wall_x > 0.22) {
		float z_inv = 1.0 / max(wall_x, 0.22);
		vec2 srv_uv = vec2(z_inv * 1.2, (uv.y - 0.4) * z_inv * 0.85 - scroll * 2.2);
		vec2 sg = fract(srv_uv * vec2(3.0, 5.0));
		float rack_edge = smoothstep(0.08, 0.015, min(sg.x, sg.y));
		float blink = step(0.6, hash21(floor(srv_uv * vec2(3.0, 5.0)) + floor(t * 2.0)));
		float w_mask = smoothstep(0.22, 0.52, wall_x) * exp(-z_inv * 0.30);
		col += (matrix_green * rack_edge * 0.46 + logic_gold * blink * 0.30) * w_mask;
	}

	// Counter-rotating sacred AI logic clock ring at the core
	float rr = length(p - vec2(0.0, -0.05));
	float ang = atan(p.y + 0.05, p.x);
	float clock_ring = exp(-abs(rr - 0.36) * 45.0) * step(0.35, fract(ang * 3.82 + t * 0.4));
	col += logic_gold * clock_ring * 0.38;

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
		col += vec3(0.26, 1.0, 0.46) * exp(-abs(dist - wf) * 26.0) * u_shock * 0.55;
	} else {
		col = render_sector(uv, (uv - 0.5) * vec2(aspect, 1.0), u_time, u_scroll);
	}
	ALBEDO = finalize_sector_color(col, UV, aspect);
	ALPHA = u_alpha;
}
