shader_type spatial;
render_mode unshaded, cull_disabled, depth_draw_never, fog_disabled;
#include "res://shaders/sector_common.gdshaderinc"

// Sector 3 (04): SHATTERED KUIPER RING — Volumetric Emerald-Sapphire Nebula, Ring Ice & Parallax Stars
vec3 render_sector(vec2 uv, vec2 p, float t, float scroll) {
	vec3 col = vec3(0.008, 0.018, 0.044);

	// 3 Parallax Starfield planes
	col += vec3(0.48, 0.78, 1.0) * star_field(p, 18.0, scroll * 0.25, t, 0.88) * 0.48;
	col += vec3(0.35, 1.0, 0.80) * star_field(p + vec2(0.37, 0.11), 11.0, scroll * 0.55, t, 0.90) * 0.56;
	col += vec3(0.88, 0.96, 1.0) * star_field(p + vec2(0.71, 0.43), 6.5, scroll * 0.95, t, 0.93) * 0.62;

	// Volumetric 3D self-shadowed emerald & deep sapphire cosmic nebula clouds
	vec2 n_uv = vec2(p.x * 1.6, uv.y * 1.6 - scroll * 0.65);
	float q1 = fbm5(n_uv + vec2(t * 0.03, -t * 0.02));
	vec2 neb_p = n_uv * 1.85 + vec2(q1 * 1.4, -q1 * 1.1);
	float q2 = fbm5(neb_p);
	float q2_dx = fbm4(neb_p + vec2(0.06, 0.0));
	float q2_dy = fbm4(neb_p + vec2(0.0, -0.06));

	vec3 neb_a = vec3(0.02, 0.26, 0.36);
	vec3 neb_b = vec3(0.05, 0.48, 0.32);
	vec3 neb_c = vec3(0.12, 0.16, 0.48);
	vec3 neb_raw = mix(neb_c, mix(neb_a, neb_b, q1), smoothstep(0.24, 0.82, q2));
	vec3 neb_lit = shade_3d_relief(neb_raw, q2, q2_dx, q2_dy, 2.8, vec3(0.55, -0.45, 0.70), vec3(0.28, 0.96, 0.75), 16.0, 0.32);
	col += neb_lit * 0.70;

	// Diagonal planetary ice-crystal ring dust bands
	float ring_coord = p.x * 1.15 + (uv.y - scroll * 0.9) * 1.65;
	float ring_bands = fbm4(vec2(ring_coord * 4.2, p.x * 1.4));
	float ring_mask = smoothstep(0.45, 0.80, ring_bands) * smoothstep(0.55, 0.0, abs(sin(ring_coord * 1.4)));
	col += vec3(0.16, 0.62, 0.50) * ring_mask * 0.28;

	// Distant orbital mining laser beam cutting across the belt
	float laser_line = p.y + p.x * 0.42 - 0.12 + sin(t * 0.25) * 0.18;
	float beam = exp(-abs(laser_line) * 42.0) * (0.65 + 0.35 * sin(p.x * 30.0 - t * 14.0));
	col += vec3(0.24, 0.90, 0.70) * beam * 0.30;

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
		col += vec3(0.25, 0.95, 0.65) * exp(-abs(dist - wf) * 26.0) * u_shock * 0.55;
	} else {
		col = render_sector(uv, (uv - 0.5) * vec2(aspect, 1.0), u_time, u_scroll);
	}
	ALBEDO = finalize_sector_color(col, UV, aspect);
	ALPHA = u_alpha;
}
