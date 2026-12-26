shader_type spatial;
render_mode unshaded, cull_disabled, depth_draw_never, fog_disabled;
#include "res://shaders/sector_common.gdshaderinc"

// Sector 5 (06): MAGMA FOUNDRY CORE — 3D Sculpted Obsidian Basalt Cliffs, Deep Lava Caldera & Foundry Gantries
float volcanic_crag_height(vec2 m_uv, float flow_n, float t) {
	vec2 vor1 = voronoi_edge(m_uv * 2.1 + flow_n * 0.45, t * 0.16);
	float rock_fbm = fbm5(m_uv * 4.8);
	// Steep 3D beveled cliff plateau rising away from magma fissures!
	float plateau = smoothstep(0.05, 0.34, vor1.y);
	float ridge = 1.0 - abs(rock_fbm - 0.5) * 2.0;
	return plateau * (0.55 + 0.45 * ridge);
}

vec3 render_sector(vec2 uv, vec2 p, float t, float scroll) {
	float depth = mix(1.95, 0.92, uv.y);
	vec2 m_uv = vec2(p.x * depth * 2.3, uv.y * depth * 1.95 - scroll * 1.15);

	float flow_n = fbm5(m_uv * 2.2 + vec2(t * 0.08, -t * 0.16));
	float hc = volcanic_crag_height(m_uv, flow_n, t);
	float hdx = volcanic_crag_height(m_uv + vec2(0.025, 0.0), flow_n, t);
	float hdy = volcanic_crag_height(m_uv + vec2(0.0, 0.025), flow_n, t);

	// 3D Normal-Shaded Volcanic Obsidian Crags with warm under-lit magma specular reflections!
	float flank_boost = smoothstep(0.08, 0.58, abs(p.x));
	float rock_mask = smoothstep(0.14, 0.36, hc * (0.72 + 0.45 * flank_boost));

	vec3 basalt_base = mix(vec3(0.032, 0.024, 0.030), vec3(0.14, 0.095, 0.088), hc);
	vec3 basalt_3d = shade_3d_relief(
		basalt_base, hc, hdx, hdy, 5.2,
		vec3(0.35, 0.58, 0.72),
		vec3(0.96, 0.42, 0.10),
		24.0, 0.58
	);
	// Intense glowing orange-red thermal rim along the cliff ledges overhanging the lava!
	float cliff_rim = smoothstep(0.46, 0.14, hc) * rock_mask;
	basalt_3d += vec3(0.68, 0.18, 0.03) * cliff_rim * 0.65;

	// Deep churning convective molten magma lake far below the crags
	float lava_convect = fbm4(m_uv * 4.5 + vec2(-t * 0.12, -t * 0.28) + flow_n * 1.2);
	vec3 lava_crust = vec3(0.18, 0.03, 0.01);
	vec3 lava_mid = vec3(0.66, 0.14, 0.02);
	vec3 lava_core = vec3(0.96, 0.56, 0.10);
	vec3 magma = mix(lava_crust, mix(lava_mid, lava_core, smoothstep(0.38, 0.84, lava_convect)), smoothstep(0.18, 0.76, flow_n));

	vec3 col = mix(magma * (0.76 + 0.18 * u_bass), basalt_3d, rock_mask);

	// High-altitude 3D-shaded industrial foundry bridge trusses & side gantries
	vec2 f_uv = vec2(p.x, uv.y - scroll * 1.95);
	float rib_y = abs(fract(f_uv.y * 2.0) - 0.5);
	float catwalk = smoothstep(0.046, 0.030, rib_y) * smoothstep(0.24, 0.44, abs(p.x));
	float side_rail = smoothstep(0.48, 0.54, abs(p.x));
	float truss = 0.55 + 0.45 * step(0.42, fract((p.x + f_uv.y) * 22.0));

	vec3 girder = vec3(0.055, 0.048, 0.062) * truss;
	girder += vec3(0.62, 0.22, 0.04) * smoothstep(0.055, 0.028, rib_y) * 0.62;
	col = mix(col, girder, clamp(catwalk + side_rail * 0.75, 0.0, 0.88));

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
		col += vec3(1.0, 0.45, 0.14) * exp(-abs(dist - wf) * 26.0) * u_shock * 0.55;
	} else {
		col = render_sector(uv, (uv - 0.5) * vec2(aspect, 1.0), u_time, u_scroll);
	}
	ALBEDO = finalize_sector_color(col, UV, aspect);
	ALPHA = u_alpha;
}
