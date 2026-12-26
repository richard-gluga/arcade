shader_type spatial;
render_mode unshaded, cull_disabled, depth_draw_never, fog_disabled;
#include "res://shaders/sector_common.gdshaderinc"

// Sector 6 (07): VERDANT XENO-HIVE — Wet 3D Specular Organic Chitin Domes, Sap Veins & Bio-Ribs
float bio_dome_height(vec2 bio_uv, float pulse_n, float t) {
	vec2 cell1 = voronoi_edge(bio_uv * 2.5 + pulse_n * 0.32, t * 0.50);
	// Smooth convex 3D cellular membrane dome!
	float dome = sqrt(clamp(1.0 - cell1.x * cell1.x * 1.4, 0.0, 1.0));
	return dome * 0.72 + pulse_n * 0.28;
}

vec3 render_sector(vec2 uv, vec2 p, float t, float scroll) {
	float depth = mix(1.88, 0.94, uv.y);
	vec2 bio_uv = vec2(p.x * depth * 2.2, uv.y * depth * 1.9 - scroll * 1.18);

	float pulse_n = fbm5(bio_uv * 1.9 + vec2(sin(t * 0.4) * 0.15, -t * 0.08));
	float hc = bio_dome_height(bio_uv, pulse_n, t);
	float hdx = bio_dome_height(bio_uv + vec2(0.025, 0.0), pulse_n, t);
	float hdy = bio_dome_height(bio_uv + vec2(0.0, 0.025), pulse_n, t);
	vec2 cell1 = voronoi_edge(bio_uv * 2.5 + pulse_n * 0.32, t * 0.50);

	vec3 hive_deep = vec3(0.012, 0.028, 0.022);
	vec3 canopy_green = vec3(0.038, 0.148, 0.072);
	vec3 acid_lime = vec3(0.45, 0.88, 0.16);
	vec3 xeno_magenta = vec3(0.86, 0.18, 0.56);

	float wall_mask = smoothstep(0.14, 0.62, abs(p.x));
	vec3 base_tissue = mix(hive_deep, canopy_green, smoothstep(0.20, 0.85, hc) * (0.45 + 0.55 * wall_mask));
	// Glossy wet organic 3D specular highlights on living chitin membranes!
	vec3 col = shade_3d_relief(base_tissue, hc, hdx, hdy, 4.2, vec3(0.42, -0.48, 0.77), vec3(0.55, 0.95, 0.45), 32.0, 0.46);

	float vein_a = smoothstep(0.075, 0.008, cell1.y);
	float nucleus = exp(-cell1.x * 6.5) * (0.55 + 0.45 * sin(t * 3.4 + cell1.x * 10.0));
	col += acid_lime * vein_a * (0.18 + 0.12 * u_bass) * (0.42 + 0.72 * wall_mask);
	col += xeno_magenta * nucleus * (0.24 + 0.22 * wall_mask);

	// High-altitude overarching 3D alien bio-tendril ribs curving across outer flanks
	float flank = smoothstep(0.24, 0.66, abs(p.x));
	float tendril_coord = uv.y * 3.2 - scroll * 2.0 + sin(abs(p.x) * 4.5) * 0.35;
	float tendril_d = abs(fract(tendril_coord) - 0.5);
	float tendril = smoothstep(0.14, 0.02, tendril_d) * flank;
	float tendril_spec = smoothstep(0.05, 0.0, tendril_d) * flank;
	vec3 rib_col = mix(vec3(0.08, 0.18, 0.10), vec3(0.42, 0.14, 0.32), abs(p.x)) + vec3(0.35, 0.65, 0.30) * tendril_spec * 0.35;
	col = mix(col, rib_col, tendril * 0.76);

	// Drifting golden-emerald spore pollen haze
	float pollen = star_field(p, 11.0, scroll * 1.45, t * 1.4, 0.84);
	col += vec3(0.56, 0.96, 0.34) * pollen * 0.44;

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
		col += vec3(0.56, 1.0, 0.25) * exp(-abs(dist - wf) * 26.0) * u_shock * 0.55;
	} else {
		col = render_sector(uv, (uv - 0.5) * vec2(aspect, 1.0), u_time, u_scroll);
	}
	ALBEDO = finalize_sector_color(col, UV, aspect);
	ALPHA = u_alpha;
}
