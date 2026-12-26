shader_type spatial;
render_mode unshaded, cull_disabled, depth_draw_never, fog_disabled;
#include "res://shaders/sector_common.gdshaderinc"

// Sector 0: STRATOSPHERE DAWN — Volumetric 3D Sunlit Cumulonimbus Cloud Canyons & Coastal Megacity Bokeh
vec3 render_sector(vec2 uv, vec2 p, float t, float scroll) {
	float depth = mix(2.35, 0.94, uv.y);
	vec2 ground_uv = vec2(p.x * depth * 2.1, depth * 1.9 - scroll * 0.68);

	// Deep atmospheric ocean bay & specular sun-glint + softly glowing coastal megacity bokeh far below
	float coast = fbm4(ground_uv * 0.95);
	float waves = vnoise(ground_uv * 16.0 + vec2(t * 0.4, -t * 0.3));
	vec3 sea_col = mix(vec3(0.010, 0.036, 0.092), vec3(0.026, 0.098, 0.195), smoothstep(0.3, 0.75, coast));
	sea_col += vec3(0.35, 0.55, 0.75) * pow(waves, 5.0) * (1.0 - smoothstep(0.44, 0.52, coast)) * 0.22;

	// Curved arterial sky-bridges & soft bokeh city-light clusters on 3D relief landmasses
	float land_mask = smoothstep(0.46, 0.56, coast);
	float arc_road = exp(-abs(sin(ground_uv.x * 2.8 + cos(ground_uv.y * 1.9)) * 0.45) * 18.0);
	float city_bokeh = star_field(ground_uv, 8.5, 0.0, t * 0.6, 0.70);

	vec3 city_col = sea_col;
	city_col += vec3(0.14, 0.64, 0.88) * arc_road * land_mask * 0.38;
	city_col += mix(vec3(0.22, 0.78, 0.98), vec3(0.98, 0.70, 0.30), fract(coast * 7.0)) * city_bokeh * land_mask * 0.54;

	// Distant orbital elevator spire & atmospheric scattering halo
	float tether = exp(-abs(p.x - 0.24) * 32.0) * smoothstep(0.88, 0.0, uv.y);
	city_col += vec3(0.28, 0.86, 1.0) * tether * 0.38;

	// Lush domain-warped 3D volumetric cumulonimbus cloud banks with multi-sample self-shadowing
	vec2 c1_p = vec2(p.x * 1.55, uv.y * 1.45 - scroll * 1.25);
	float warp1 = fbm4(c1_p * 1.8 + vec2(t * 0.03, -t * 0.02));
	vec2 cloud_coord = c1_p * 2.4 + vec2(warp1 * 1.1, -warp1 * 0.85);
	float c1 = fbm5(cloud_coord);
	float c1_dx = fbm4(cloud_coord + vec2(0.05, 0.0));
	float c1_dy = fbm4(cloud_coord + vec2(0.0, -0.05));
	float c1_mask = smoothstep(0.24, 0.62, c1);

	vec3 cloud_base = mix(vec3(0.032, 0.078, 0.180), vec3(0.16, 0.35, 0.56), smoothstep(0.22, 0.82, c1));
	vec3 c1_col = shade_3d_relief(cloud_base, c1, c1_dx, c1_dy, 3.4, vec3(0.65, -0.45, 0.62), vec3(0.95, 0.68, 0.42), 14.0, 0.42);

	// Higher fast-moving translucent golden-rimmed cirrus wisps
	vec2 c2_p = vec2(p.x * 1.08 - 0.25, uv.y * 1.08 - scroll * 2.15);
	float c2 = fbm4(c2_p * 3.0 + vec2(-t * 0.05, warp1 * 0.55));
	float c2_mask = smoothstep(0.46, 0.82, c2);

	vec3 col = mix(city_col, c1_col, c1_mask * 0.94);
	col = mix(col, vec3(0.55, 0.62, 0.72), c2_mask * 0.34);

	// Volumetric crepuscular dawn sun-shafts from upper right
	float ray_coord = (p.x - p.y * 0.62) * 4.5;
	float rays = pow(sin(ray_coord + sin(ray_coord * 0.5 + t * 0.25)) * 0.5 + 0.5, 5.0) * smoothstep(0.68, -0.58, p.y);
	col += vec3(0.38, 0.28, 0.18) * rays * (0.25 + 0.12 * u_bass);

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
		col += vec3(0.35, 0.85, 1.0) * exp(-abs(dist - wf) * 26.0) * u_shock * 0.55;
	} else {
		col = render_sector(uv, (uv - 0.5) * vec2(aspect, 1.0), u_time, u_scroll);
	}
	ALBEDO = finalize_sector_color(col, UV, aspect);
	ALPHA = u_alpha;
}
