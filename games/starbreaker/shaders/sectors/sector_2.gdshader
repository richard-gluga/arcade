shader_type spatial;
render_mode unshaded, cull_disabled, depth_draw_never, fog_disabled;
#include "res://shaders/sector_common.gdshaderinc"

// Sector 2 (03): ABYSSAL BIOLUME TRENCH — 3D Normal-Shaded Reef Terraces, Hydro-Caustics & Sonar Rings
float reef_height(vec2 uv, float t) {
	float f = fbm5(uv * 2.2 + vec2(sin(t * 0.2) * 0.1, 0.0));
	vec2 vor = voronoi_edge(uv * 3.0 + f * 0.35, t * 0.30);
	return f * 0.68 + smoothstep(0.0, 0.22, vor.y) * 0.32;
}

vec3 render_sector(vec2 uv, vec2 p, float t, float scroll) {
	float depth = mix(2.05, 0.92, uv.y);
	vec2 sea_uv = vec2(p.x * depth * 2.1, uv.y * depth * 1.85 - scroll * 1.20);

	float trench_wall = smoothstep(0.14, 0.60, abs(p.x));
	float hc = reef_height(sea_uv, t);
	float hdx = reef_height(sea_uv + vec2(0.03, 0.0), t);
	float hdy = reef_height(sea_uv + vec2(0.0, 0.03), t);
	vec2 vor_coral = voronoi_edge(sea_uv * 3.0 + hc * 0.35, t * 0.30);

	vec3 abyss_deep = vec3(0.005, 0.022, 0.072);
	vec3 reef_teal = vec3(0.024, 0.165, 0.295);
	vec3 base_reef = mix(abyss_deep, reef_teal, smoothstep(0.24, 0.84, hc) * (0.30 + 0.70 * trench_wall));
	vec3 col = shade_3d_relief(base_reef, hc, hdx, hdy, 3.8, vec3(-0.35, -0.55, 0.76), vec3(0.18, 0.85, 0.92), 22.0, 0.38);

	// Bioluminescent coral polyps & glowing abyssal fissures
	float polyp_glow = exp(-vor_coral.x * 7.5) * trench_wall;
	float ridge_vein = smoothstep(0.065, 0.006, vor_coral.y) * (0.18 + 0.82 * trench_wall);
	col += vec3(0.10, 0.82, 0.75) * ridge_vein * 0.32;
	col += vec3(0.18, 0.52, 0.95) * polyp_glow * 0.36;

	// Dual-layer animated underwater sun-caustic interference network across 3D reef slopes!
	vec2 c_uv1 = sea_uv * 2.4 + vec2(t * 0.12, -t * 0.09);
	vec2 c_uv2 = sea_uv * 3.5 - vec2(t * 0.15, t * 0.07);
	float w1 = fbm4(c_uv1);
	float w2 = vnoise(c_uv2 + w1 * 1.3);
	float caustic = pow(clamp(1.0 - abs(w1 - 0.5) * 3.8, 0.0, 1.0), 3.2) * 0.55
		+ pow(clamp(1.0 - abs(w2 - 0.5) * 4.1, 0.0, 1.0), 3.5) * 0.38;
	col += vec3(0.12, 0.64, 0.76) * caustic * (0.25 + 0.14 * u_bass) * (0.45 + 0.55 * hc);

	// Diagonal underwater sun-shafts piercing down into the ocean trench
	float shaft_x = p.x * 3.8 + p.y * 0.9 + sin(p.y * 2.4 + t * 0.5) * 0.28;
	float shafts = pow(sin(shaft_x * 2.2 + t * 0.4) * 0.5 + 0.5, 4.2) * smoothstep(0.62, -0.62, p.y);
	col += vec3(0.08, 0.46, 0.65) * shafts * 0.28;

	// Expanding hydro-sonar pulse rings sweeping from ahead
	float sr = length(p - vec2(0.0, -0.18));
	float sonar = pow(sin(sr * 16.0 - t * 2.8) * 0.5 + 0.5, 9.0) * exp(-sr * 1.5);
	col += vec3(0.16, 0.88, 0.78) * sonar * (0.22 + 0.20 * u_bass);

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
		col += vec3(0.15, 0.95, 0.85) * exp(-abs(dist - wf) * 26.0) * u_shock * 0.55;
	} else {
		col = render_sector(uv, (uv - 0.5) * vec2(aspect, 1.0), u_time, u_scroll);
	}
	ALBEDO = finalize_sector_color(col, UV, aspect);
	ALPHA = u_alpha;
}
