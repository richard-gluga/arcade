shader_type spatial;
render_mode unshaded, cull_disabled, depth_draw_never, fog_disabled;
#include "res://shaders/sector_common.gdshaderinc"

// Sector 7 (08): CRYO-AURORA CITADEL — 3D Specular Glacial Ice Shelves & Reflected Borealis Curtains
float glacier_height(vec2 ice_uv) {
	vec2 vor1 = voronoi_edge(ice_uv * 2.2, 0.0);
	float frost = fbm5(ice_uv * 2.6);
	return smoothstep(0.02, 0.24, vor1.y) * 0.58 + frost * 0.42;
}

vec3 render_sector(vec2 uv, vec2 p, float t, float scroll) {
	float depth = mix(1.92, 0.90, uv.y);
	vec2 ice_uv = vec2(p.x * depth * 2.1, uv.y * depth * 1.8 - scroll * 1.25);

	float hc = glacier_height(ice_uv);
	float hdx = glacier_height(ice_uv + vec2(0.025, 0.0));
	float hdy = glacier_height(ice_uv + vec2(0.0, 0.025));
	vec2 vor1 = voronoi_edge(ice_uv * 2.2, 0.0);

	vec3 abyss_ice = vec3(0.015, 0.058, 0.135);
	vec3 glacier_mid = vec3(0.065, 0.205, 0.340);
	vec3 base_ice = mix(abyss_ice, glacier_mid, smoothstep(0.2, 0.85, hc));
	vec3 col = shade_3d_relief(base_ice, hc, hdx, hdy, 4.6, vec3(-0.45, -0.52, 0.72), vec3(0.55, 0.95, 1.0), 36.0, 0.62);

	// Sub-glacial glowing turquoise crevasses
	float fracture = smoothstep(0.095, 0.008, vor1.y);
	col += vec3(0.18, 0.72, 0.84) * fracture * 0.38;

	// Undulating Aurora Borealis curtains reflected across 3D glacial facets
	float aur_wave1 = sin(p.x * 4.2 + t * 0.65 + sin(uv.y * 3.0 - t * 0.4) * 1.2);
	float aur_wave2 = cos(p.x * 3.1 - t * 0.48 + fbm4(vec2(p.x * 2.0, t * 0.18)) * 2.5);
	float curtain_a = exp(-abs(p.y * 1.3 + 0.15 - aur_wave1 * 0.24) * 3.8);
	float curtain_b = exp(-abs(p.y * 1.2 - 0.12 - aur_wave2 * 0.26) * 4.2);

	float shimmer = 0.65 + 0.35 * sin(p.x * 26.0 + t * 2.4 + hc * 6.0);
	col += vec3(0.10, 0.70, 0.58) * curtain_a * shimmer * (0.35 + 0.18 * u_bass);
	col += vec3(0.45, 0.22, 0.72) * curtain_b * shimmer * 0.34;

	// High-altitude blowing blizzard mist
	float snow_mist = fbm4(vec2(p.x * 2.2 + t * 0.24, uv.y * 2.2 - scroll * 2.1));
	col += vec3(0.24, 0.45, 0.58) * smoothstep(0.52, 0.88, snow_mist) * 0.22;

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
		col += vec3(0.38, 0.96, 0.95) * exp(-abs(dist - wf) * 26.0) * u_shock * 0.55;
	} else {
		col = render_sector(uv, (uv - 0.5) * vec2(aspect, 1.0), u_time, u_scroll);
	}
	ALBEDO = finalize_sector_color(col, UV, aspect);
	ALPHA = u_alpha;
}
