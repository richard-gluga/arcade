shader_type spatial;
render_mode unshaded, cull_disabled;

// Multi-Biome 80s-Retro Specular Water, Desert Salt-Flat, Molten Caldera, Glacier Ice & Cloud-Sea Shader
// u_surface_kind:
//   0 = Specular 4-Wave Fresnel Ocean / Bay / Alpine Fjord / Koi Lake
//   1 = Mojave Desert Wind-Rippled Dunes & Shimmering Alkali Salt-Flats
//   2 = Volcanic Caldera Cooled Basalt Crust & Glowing HDR Molten Magma Rivers
//   3 = Arctic Frozen Pack-Ice Mirror Sheet & Glowing Cyan Fracture Leads
//   4 = Helios Golden-Violet Billowing Sea of Clouds Below Sky-Citadel Viaducts

uniform vec3 u_sun_dir = vec3(-0.58, 0.22, -0.78);
uniform vec3 u_horizon_col : source_color = vec3(1.00, 0.56, 0.24);
uniform vec3 u_sky_reflect_col : source_color = vec3(0.72, 0.22, 0.52);
uniform vec3 u_deep_col : source_color = vec3(0.02, 0.14, 0.36);
uniform vec3 u_shallow_col : source_color = vec3(0.04, 0.52, 0.68);
uniform int u_surface_kind = 0;
uniform bool u_fast_mode = false;

varying vec3 v_world_pos;

float hash21(vec2 p) {
	vec3 p3 = fract(vec3(p.xyx) * 0.1031);
	p3 += dot(p3, p3.yzx + 33.33);
	return fract((p3.x + p3.y) * p3.z);
}

float vnoise(vec2 p) {
	vec2 i = floor(p);
	vec2 f = fract(p);
	vec2 u = f * f * (3.0 - 2.0 * f);
	return mix(
		mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
		mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
		u.y
	);
}

void vertex() {
	v_world_pos = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
}

void fragment() {
	vec2 p = v_world_pos.xz;
	float t = TIME;

	vec3 to_cam = CAMERA_POSITION_WORLD - v_world_pos;
	float dist = length(to_cam);
	vec3 v = to_cam / max(dist, 0.001);
	float haze = smoothstep(150.0, 780.0, dist);

	if (u_surface_kind == 1) {
		// 1. Mojave Desert Wind-Rippled Dunes & Shimmering Alkali Salt-Flat Mirage
		float dune = sin(p.x * 0.035 + sin(p.y * 0.022) * 2.2) * 0.5 + 0.5;
		float ripple = sin(p.x * 0.45 + p.y * 0.28) * 0.5 + 0.5;
		float salt_pan = smoothstep(0.35, 0.75, vnoise(p * 0.008));
		vec3 sand = mix(u_deep_col, u_shallow_col, dune * 0.72 + ripple * 0.16);
		sand = mix(sand, vec3(0.92, 0.84, 0.72), salt_pan * 0.55);
		float mirage = clamp(1.0 - v.y * 3.8, 0.0, 0.65) * salt_pan;
		vec3 col = mix(sand, u_horizon_col * 1.05, mirage);
		ALBEDO = mix(col, u_horizon_col * 0.95, haze * 0.88);
	} else if (u_surface_kind == 2) {
		// 2. Volcanic Caldera Basalt Crust & Glowing HDR Molten Magma Veins!
		float n1 = vnoise(p * 0.032 + vec2(t * 0.05, -t * 0.03));
		float n2 = vnoise(p * 0.085 - vec2(t * 0.08, t * 0.04));
		float crack = 1.0 - smoothstep(0.02, 0.20, abs(n1 - 0.50) * 1.4 + (n2 - 0.5) * 0.22);
		float pool = smoothstep(0.66, 0.86, n1 * 0.7 + n2 * 0.3);
		float magma = clamp(crack + pool, 0.0, 1.0);
		vec3 crust = u_deep_col * (0.7 + 0.5 * n2);
		vec3 lava = mix(vec3(1.35, 0.24, 0.04), vec3(2.35, 1.35, 0.22), pow(magma, 1.5));
		vec3 col = mix(crust, lava, magma);
		ALBEDO = mix(col, u_horizon_col * 0.85, haze * 0.84);
	} else if (u_surface_kind == 3) {
		// 3. Arctic Mirror Pack-Ice & Glowing Cyan Aurora Leads
		float n1 = vnoise(p * 0.028);
		float n2 = vnoise(p * 0.095);
		float lead = 1.0 - smoothstep(0.015, 0.09, abs(n1 - 0.48));
		float fres = clamp(1.0 - v.y * 2.4, 0.14, 0.82);
		vec3 ice = mix(u_deep_col, u_shallow_col, n2 * 0.65 + 0.2);
		ice = mix(ice, mix(u_horizon_col, u_sky_reflect_col, 0.5), fres * 0.55);
		vec3 lead_col = vec3(0.18, 1.25, 1.45) * (0.75 + 0.25 * sin(t * 1.6 + p.x * 0.05));
		vec3 col = mix(ice, lead_col, lead * 0.82);
		ALBEDO = mix(col, u_horizon_col * 0.92, haze * 0.86);
	} else if (u_surface_kind == 4) {
		// 4. Helios Golden-Violet Billowing Cloud-Sea Below Elevated Viaducts!
		vec2 cp = p * 0.016 + vec2(t * 0.03, t * 0.015);
		float c1 = vnoise(cp);
		float c2 = vnoise(cp * 2.4 + vec2(4.2, 1.7));
		float billow = clamp(c1 * 0.68 + c2 * 0.36, 0.0, 1.0);
		vec3 shadow_c = u_deep_col;
		vec3 lit_c = mix(u_shallow_col, u_horizon_col * 1.32, smoothstep(0.38, 0.82, billow));
		vec3 col = mix(shadow_c, lit_c, smoothstep(0.22, 0.78, billow));
		ALBEDO = mix(col, u_horizon_col, haze * 0.90);
	} else {
		// 0. Specular Fresnel Ocean / Bay / Fjord / Lagoon / Lake
		float shallow = clamp(1.0 - (p.x - 12.0) / 185.0, 0.0, 1.0);
		vec3 base_water = mix(u_deep_col, u_shallow_col, shallow * 0.85);

		if (u_fast_mode) {
			float w_fast = sin(p.x * 0.16 + p.y * 0.20 + t * 1.8) * 0.5 + 0.5;
			float fres = clamp(1.0 - v.y * 2.4, 0.12, 0.85);
			vec3 col_f = mix(base_water, mix(u_horizon_col, u_sky_reflect_col, 0.4), fres) + u_shallow_col * (0.28 * w_fast * shallow);
			float sun_align = max(0.0, dot(normalize(vec2(-v.x, -v.z)), normalize(u_sun_dir.xz)));
			float s2 = sun_align * sun_align;
			float s8 = s2 * s2; s8 = s8 * s8;
			col_f += u_horizon_col * (s8 * s8) * (0.55 + 0.45 * w_fast);
			ALBEDO = mix(col_f, u_horizon_col * 0.96, haze * 0.88);
		} else {
			float a1 = p.x * 0.14 + p.y * 0.19 + t * 1.6;
			float a2 = p.x * 0.29 - p.y * 0.17 - t * 2.1;
			float a3 = p.x * 0.62 + p.y * 0.51 + t * 2.8;
			float a4 = -p.x * 1.15 + p.y * 0.94 - t * 3.5;

			float dx = 0.14 * cos(a1) * 0.50 + 0.29 * cos(a2) * 0.30 + 0.62 * cos(a3) * 0.14 - 1.15 * cos(a4) * 0.06;
			float dz = 0.19 * cos(a1) * 0.50 - 0.17 * cos(a2) * 0.30 + 0.51 * cos(a3) * 0.14 + 0.94 * cos(a4) * 0.06;
			vec3 n = normalize(vec3(-dx * 0.55, 1.0, -dz * 0.55));

			float ndotv = clamp(dot(n, v), 0.0, 1.0);
			float fresnel = pow(1.0 - ndotv, 3.6);
			vec3 refl_dir = reflect(-v, n);
			vec3 sky_grad = mix(u_horizon_col, u_sky_reflect_col, clamp(refl_dir.y * 2.4, 0.0, 1.0));
			vec3 col = mix(base_water, sky_grad, clamp(fresnel * 0.82 + 0.08, 0.0, 0.90));

			float swell_h = sin(a1) * 0.5 + sin(a2) * 0.35 + sin(a3) * 0.15;
			col += u_shallow_col * smoothstep(0.25, 0.85, swell_h) * shallow * 0.42;

			vec3 sun_n = normalize(vec3(u_sun_dir.x, max(u_sun_dir.y, 0.16), u_sun_dir.z));
			vec3 h_vec = normalize(sun_n + v);
			float spec_broad = pow(max(0.0, dot(n, h_vec)), 42.0);
			float spec_sharp = pow(max(0.0, dot(n, h_vec)), 260.0);
			col += u_horizon_col * spec_broad * 0.75;
			col += (u_horizon_col * 1.4 + vec3(1.0, 0.95, 0.8)) * spec_sharp * 1.25;

			col = mix(col, u_horizon_col * 0.96, haze * 0.88);
			ALBEDO = col;
		}
	}
}
