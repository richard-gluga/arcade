shader_type sky;

// Multi-Biome 80s-Retro "Ridge Racer" HDR Panorama Sky Shader (12 Distinct Environments)
// 100% 360-degree seamless periodic azimuth math (cdir unit-circle noise + integer harmonics)
// and time-invariant panorama so Godot bakes both background & 128px GGX clearcoat cubemap
// ONCE per track load (0.0 ms/frame runtime cost!).
//
// u_sky_mode:
//   0 = Sliced 80s Sun / Sunset / Tropical / Desert / Mediterranean Panorama
//   1 = Cyber-Tokyo Midnight Twin-Ring Neon Moon & Dense Megacity Skyline
//   2 = Alpine / Arctic Shimmering Aurora Borealis Ribbons & Jagged Glacial Peaks
//   3 = Total Solar Eclipse Diamond-Ring Corona & Celestial Sanctuary Clouds
//   4 = Volcanic Caldera Ash Plume & Ember Horizon / Redwood Misty Mountain Ridges

uniform vec3 u_zenith_col : source_color = vec3(0.04, 0.09, 0.30);
uniform vec3 u_upper_col : source_color = vec3(0.24, 0.10, 0.44);
uniform vec3 u_magenta_col : source_color = vec3(0.84, 0.18, 0.44);
uniform vec3 u_horizon_col : source_color = vec3(1.00, 0.60, 0.20);
uniform vec3 u_sun_disc_top : source_color = vec3(2.15, 1.35, 0.24);
uniform vec3 u_sun_disc_bot : source_color = vec3(1.75, 0.12, 0.48);
uniform int u_sky_mode = 0;
uniform float u_city_density = 1.0;
uniform float u_mountain_scale = 1.0;
uniform float u_star_amount = 1.0;

float hash21(vec2 p) {
	vec3 p3 = fract(vec3(p.xyx) * 0.1031);
	p3 += dot(p3, p3.yzx + 33.33);
	return fract((p3.x + p3.y) * p3.z);
}

float value_noise(vec2 p) {
	vec2 i = floor(p);
	vec2 f = fract(p);
	vec2 u = f * f * (3.0 - 2.0 * f);
	return mix(
		mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
		mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
		u.y
	);
}

float fbm(vec2 p) {
	float v = 0.0;
	float a = 0.52;
	mat2 rot = mat2(vec2(0.80, 0.60), vec2(-0.60, 0.80));
	for (int i = 0; i < 4; i++) {
		v += a * value_noise(p);
		p = rot * p * 2.06 + vec2(11.3, 7.1);
		a *= 0.50;
	}
	return v;
}

void sky() {
	vec3 dir = normalize(EYEDIR);
	float az = atan(dir.x, dir.z);
	float az01 = fract(az * 0.15915494 + 0.5); // Seamless [0..1) azimuth wrap
	vec2 cdir = normalize(vec2(dir.x, dir.z) + vec2(1e-5, 0.0)); // Seamless 2D unit circle
	float h = clamp(dir.y, -0.25, 1.0);

	// 1. Atmospheric Gradient
	vec3 sky_c;
	if (h < 0.0) {
		sky_c = mix(u_zenith_col * 0.55, u_horizon_col * 0.90, clamp(1.0 + h * 5.0, 0.0, 1.0));
	} else if (h < 0.11) {
		sky_c = mix(u_horizon_col * 1.12, u_magenta_col, smoothstep(0.0, 0.11, h));
	} else if (h < 0.34) {
		sky_c = mix(u_magenta_col, u_upper_col, smoothstep(0.11, 0.34, h));
	} else {
		sky_c = mix(u_upper_col, u_zenith_col, smoothstep(0.34, 0.84, h));
	}

	// Crisp Seamless Starfield (integer 912-column azimuth period)
	if (u_star_amount > 0.05 && h > 0.16) {
		vec2 st_uv = vec2(az01 * 912.0, h * 265.0);
		vec2 st_id = floor(st_uv);
		vec2 st_f = fract(st_uv) - 0.5;
		float rnd = hash21(st_id);
		float thresh = mix(0.996, 0.982, clamp(u_star_amount, 0.0, 1.5) / 1.5);
		if (rnd > thresh) {
			float d = length(st_f);
			float star = smoothstep(0.28, 0.02, d) * (0.68 + 0.32 * sin(rnd * 90.0));
			sky_c += vec3(0.88, 0.94, 1.0) * star * smoothstep(0.16, 0.48, h) * u_star_amount;
		}
	}

	// 2. Celestial Feature (Sun / Cyber Moon / Aurora Borealis / Total Solar Eclipse)
	vec3 sun_dir = LIGHT0_ENABLED ? normalize(vec3(LIGHT0_DIRECTION.x, max(0.14, LIGHT0_DIRECTION.y * 0.42), LIGHT0_DIRECTION.z)) : normalize(vec3(-0.58, 0.16, -0.80));
	if (u_sky_mode == 3) {
		sun_dir = normalize(vec3(sun_dir.x, 0.24, sun_dir.z));
	}
	float sun_cos = max(0.0, dot(dir, sun_dir));
	float sun_ang = acos(clamp(dot(dir, sun_dir), -1.0, 1.0));

	if (u_sky_mode == 0 || u_sky_mode == 4) {
		sky_c += u_magenta_col * pow(sun_cos, 7.0) * 0.48;
		sky_c += u_horizon_col * pow(sun_cos, 34.0) * 0.62;
		float sun_rad = (u_sky_mode == 4) ? 0.068 : 0.096;
		if (sun_ang < sun_rad * 1.15 && h > 0.002) {
			float disc = 1.0 - smoothstep(sun_rad - 0.003, sun_rad + 0.002, sun_ang);
			float sun_v = clamp((dir.y - (sun_dir.y - sun_rad)) / (2.0 * sun_rad), 0.0, 1.0);
			float stripe_mask = 1.0;
			if (sun_v < 0.62 && u_sky_mode == 0) {
				float wave = sin(sun_v * 56.0);
				float cut = mix(0.62, -0.55, sun_v / 0.62);
				stripe_mask = smoothstep(cut - 0.08, cut + 0.08, wave);
			}
			vec3 sun_col = mix(u_sun_disc_bot, u_sun_disc_top, pow(sun_v, 0.72));
			sky_c = mix(sky_c, sun_col, disc * stripe_mask);
		}
	} else if (u_sky_mode == 1) {
		// Cyber-Tokyo Giant Synth Moon + Twin Holographic Orbital Rings!
		sky_c += vec3(0.18, 0.82, 1.25) * pow(sun_cos, 10.0) * 0.45;
		sky_c += vec3(1.25, 0.18, 0.78) * pow(sun_cos, 32.0) * 0.42;
		float moon_rad = 0.105;
		if (sun_ang < moon_rad * 1.65 && h > 0.01) {
			float ring1 = smoothstep(0.005, 0.001, abs(sun_ang - moon_rad * 1.28));
			float ring2 = smoothstep(0.004, 0.001, abs(sun_ang - moon_rad * 1.48));
			sky_c += vec3(0.25, 1.45, 1.85) * ring1 * 0.85 + vec3(1.65, 0.22, 0.95) * ring2 * 0.75;
			if (sun_ang < moon_rad * 1.05) {
				float disc = 1.0 - smoothstep(moon_rad - 0.003, moon_rad + 0.002, sun_ang);
				float mv = clamp((dir.y - (sun_dir.y - moon_rad)) / (2.0 * moon_rad), 0.0, 1.0);
				float grid_line = smoothstep(0.82, 0.95, sin(mv * 68.0));
				vec3 mcol = mix(vec3(1.35, 0.20, 0.88), vec3(0.32, 1.55, 1.95), mv) + vec3(0.5) * grid_line;
				sky_c = mix(sky_c, mcol, disc * 0.92);
			}
		}
	} else if (u_sky_mode == 2) {
		// Seamless 360-Degree Shimmering Multi-Curtain Aurora Borealis Ribbons!
		if (h > 0.04 && h < 0.78) {
			float curtain_phase = az * 5.0 + sin(az * 2.0) * 1.35;
			float noise_warp = fbm(cdir * 3.6 + vec2(0.0, h * 2.8));
			float wave_a = sin(curtain_phase * 2.0 + noise_warp * 4.4) * 0.5 + 0.5;
			float fold = value_noise(cdir * 9.5 + vec2(h * 1.8, 3.1));
			float band_h = smoothstep(0.05, 0.19, h) * (1.0 - smoothstep(0.28, 0.72, h));
			float aur = pow(clamp(wave_a * fold * 1.58, 0.0, 1.0), 1.55) * band_h;
			vec3 aur_col = mix(vec3(0.12, 1.55, 0.92), vec3(0.88, 0.24, 1.55), smoothstep(0.16, 0.52, h));
			sky_c += aur_col * aur * 1.15;
		}
		sky_c += u_horizon_col * pow(sun_cos, 16.0) * 0.38;
	} else if (u_sky_mode == 3) {
		// Total Solar Eclipse: Black Lunar Disc + Blazing Golden-White Corona & Diamond-Ring Flare!
		float ec_rad = 0.076;
		float corona = exp(-max(0.0, sun_ang - ec_rad * 0.92) * 15.0);
		vec3 s_right = normalize(cross(vec3(0.0, 1.0, 0.0), sun_dir));
		vec3 s_up = cross(sun_dir, s_right);
		float ray_ang = atan(dot(dir, s_up), dot(dir, s_right));
		float rays = 0.74 + 0.26 * sin(ray_ang * 12.0);
		sky_c += vec3(1.85, 1.28, 0.45) * pow(corona, 1.4) * rays * 0.95;
		sky_c += vec3(1.15, 0.42, 0.85) * pow(sun_cos, 8.0) * 0.45;
		vec3 rim_pt = normalize(sun_dir + s_right * 0.052 + s_up * 0.052);
		float d_flare = acos(clamp(dot(dir, rim_pt), -1.0, 1.0));
		sky_c += vec3(2.8, 2.4, 1.6) * exp(-d_flare * 75.0) * 1.4;
		if (sun_ang < ec_rad * 1.05) {
			float rim_ring = smoothstep(0.005, 0.0008, abs(sun_ang - ec_rad));
			float black_disc = 1.0 - smoothstep(ec_rad - 0.002, ec_rad + 0.001, sun_ang);
			sky_c = mix(sky_c, vec3(0.015, 0.01, 0.04), black_disc);
			sky_c += vec3(2.6, 2.0, 0.95) * rim_ring;
		}
	}

	// 3. Smooth Volumetric-Look Biome Clouds
	if (h > 0.015 && h < 0.60 && u_sky_mode != 1) {
		vec2 p_dir = dir.xz / max(dir.y + 0.14, 0.10);
		vec2 cuv = p_dir * 0.85 + vec2(0.42, -0.18);
		float n = fbm(cuv);
		float horizon_fade = smoothstep(0.015, 0.09, h) * (1.0 - smoothstep(0.32, 0.58, h));
		float cloud_a = smoothstep(0.44, 0.72, n) * horizon_fade;
		if (cloud_a > 0.005) {
			float n_lit = fbm(cuv + normalize(sun_dir.xz + vec2(1e-4)) * 0.14);
			float rim = clamp((n - n_lit) * 3.2 + 0.45 + pow(sun_cos, 3.0) * 0.55, 0.0, 1.0);
			vec3 c_shadow = mix(u_zenith_col, u_upper_col, 0.55);
			vec3 c_mid = mix(u_magenta_col, u_horizon_col, 0.35);
			vec3 c_gold = u_horizon_col * 1.38 + vec3(0.22, 0.18, 0.12);
			vec3 cloud_col = mix(c_shadow, c_mid, smoothstep(0.15, 0.55, rim));
			cloud_col = mix(cloud_col, c_gold, smoothstep(0.55, 0.92, rim));
			sky_c = mix(sky_c, cloud_col, cloud_a * (u_sky_mode == 2 ? 0.52 : 0.86));
		}
	}

	// 4. Seamless 360-Degree Distant Mountain Ridges / Alpine Peaks / City Skyline
	if (h >= -0.01 && h < 0.18) {
		if (u_mountain_scale > 0.05) {
			float n_ridge = value_noise(cdir * 5.2 + vec2(1.7, 4.1));
			float sharp = (u_sky_mode == 2) ? abs(value_noise(cdir * 6.8 + vec2(3.1, 7.4)) * 2.0 - 1.0) : n_ridge;
			float detail = value_noise(cdir * 12.6 + vec2(5.2, 2.3));
			float m1 = (0.036 + 0.052 * sharp + 0.018 * detail) * u_mountain_scale;
			float m2 = (0.018 + 0.028 * value_noise(cdir * 7.4 + vec2(8.3, 3.4))) * u_mountain_scale;
			float mask1 = 1.0 - smoothstep(m1 - 0.002, m1 + 0.002, h);
			float mask2 = 1.0 - smoothstep(m2 - 0.0018, m2 + 0.0018, h);

			vec3 m1_col = mix(u_upper_col * 0.72, u_horizon_col * 0.68, 0.38);
			if (u_sky_mode == 2 && h > m1 * 0.62) {
				m1_col = mix(m1_col, vec3(0.86, 0.93, 1.0), smoothstep(m1 * 0.58, m1 * 0.84, h));
			}
			vec3 m2_col = u_zenith_col * 0.68 + vec3(0.03, 0.02, 0.06);
			sky_c = mix(sky_c, m1_col, mask1 * step(0.0, h + 0.01));
			sky_c = mix(sky_c, m2_col, mask2 * step(0.0, h + 0.01));
		}

		if (u_city_density > 0.05 && h > 0.0) {
			float city_sector = (u_city_density > 1.4) ? 1.0 : smoothstep(0.22, 0.55, sin(az * 2.0 + 1.1));
			if (city_sector > 0.05) {
				float tower_coord = az01 * (u_city_density > 1.4 ? 144.0 : 120.0);
				float t_id = floor(tower_coord);
				float t_f = fract(tower_coord);
				float t_rnd = hash21(vec2(t_id, 41.0));
				float height_scale = (u_city_density > 1.4) ? 0.072 : 0.036;
				float t_h = (0.012 + pow(t_rnd, 1.35) * height_scale) * city_sector;
				if (t_rnd > 0.24 && h < t_h && t_f > 0.10 && t_f < 0.90) {
					vec3 b_col = vec3(0.04, 0.05, 0.14);
					if (h > t_h - 0.0020) {
						b_col = (t_rnd > 0.62) ? vec3(0.22, 1.45, 1.75) : vec3(1.65, 0.22, 0.92);
					} else {
						float win_x = step(0.24, fract(t_f * 5.0));
						float win_y = step(0.36, fract(h * 920.0));
						float w_lit = step(0.40, hash21(vec2(t_id * 7.0 + floor(t_f * 5.0), floor(h * 920.0))));
						if (win_x * win_y * w_lit > 0.5) {
							b_col = (t_rnd > 0.72) ? vec3(0.32, 1.05, 1.40) : ((t_rnd > 0.44) ? vec3(1.25, 0.90, 0.44) : vec3(1.45, 0.28, 0.88));
						}
					}
					sky_c = b_col;
				}
			}
		}
	}

	COLOR = max(sky_c, vec3(0.0));
}
