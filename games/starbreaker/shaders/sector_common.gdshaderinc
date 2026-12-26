// Shared Mali-G615 Optimized 3D Spatial Horizon Uniforms, Noise, Relief Shading & Perspective Helpers
// Included by res://shaders/sectors/sector_<0..9>.gdshader (shader_type spatial; render_mode unshaded)
// Zero cross-sector branches -> minimum VGPR register allocation on ARM Mali Valhall.

uniform float u_time = 0.0;
uniform float u_scroll = 0.0;
uniform float u_alpha : hint_range(0.0, 1.0) = 1.0;
uniform float u_intensity : hint_range(0.0, 1.5) = 0.35;
uniform float u_beat : hint_range(0.0, 1.0) = 0.0;
uniform float u_bass : hint_range(0.0, 1.5) = 0.0;
uniform float u_high : hint_range(0.0, 1.5) = 0.0;
uniform float u_overdrive : hint_range(0.0, 1.0) = 0.0;
uniform float u_warp : hint_range(0.0, 1.0) = 0.0;
uniform float u_shock : hint_range(0.0, 1.0) = 0.0;
uniform vec2 u_shock_uv = vec2(0.5, 0.5);
uniform vec2 u_ship_uv = vec2(0.5, 0.80);
uniform vec3 u_ship_col = vec3(0.22, 0.92, 1.0);
uniform float u_ship_energy : hint_range(0.0, 1.5) = 0.5;
uniform vec2 u_boss_uv = vec2(0.5, 0.22);
uniform vec3 u_boss_col = vec3(1.0, 0.32, 0.45);
uniform float u_boss_energy : hint_range(0.0, 1.5) = 0.0;
uniform vec2 u_gyro = vec2(0.0, 0.0);
uniform float u_cam_roll : hint_range(-0.35, 0.35) = 0.0;
uniform float u_altitude : hint_range(0.70, 1.45) = 1.0;
uniform vec3 u_event_tint = vec3(0.0, 0.0, 0.0);
uniform vec2 u_resolution = vec2(1280.0, 960.0);

mat2 rot2d(float a) {
	float c = cos(a);
	float s = sin(a);
	return mat2(vec2(c, s), vec2(-s, c));
}

float hash21(vec2 p) {
	p = fract(p * vec2(123.34, 456.21));
	p += dot(p, p + 45.32);
	return fract(p.x * p.y);
}

vec2 hash22(vec2 p) {
	vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
	p3 += dot(p3, p3.yzx + 33.33);
	return fract((p3.xx + p3.yz) * p3.zy);
}

float vnoise(vec2 p) {
	vec2 i = floor(p);
	vec2 f = fract(p);
	f = f * f * (3.0 - 2.0 * f);
	float a = hash21(i);
	float b = hash21(i + vec2(1.0, 0.0));
	float c = hash21(i + vec2(0.0, 1.0));
	float d = hash21(i + vec2(1.0, 1.0));
	return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm4(vec2 p) {
	float v = 0.0;
	float amp = 0.5;
	mat2 m = rot2d(0.58);
	for (int i = 0; i < 4; i++) {
		v += amp * vnoise(p);
		p = m * p * 2.03;
		amp *= 0.5;
	}
	return v;
}

float fbm5(vec2 p) {
	float v = 0.0;
	float amp = 0.5;
	mat2 m = rot2d(0.58);
	for (int i = 0; i < 5; i++) {
		v += amp * vnoise(p);
		p = m * p * 2.04;
		amp *= 0.5;
	}
	return v;
}

vec2 voronoi_edge(vec2 x, float anim) {
	vec2 n = floor(x);
	vec2 f = fract(x);
	float md1 = 8.0;
	float md2 = 8.0;
	for (int j = -1; j <= 1; j++) {
		for (int i = -1; i <= 1; i++) {
			vec2 g = vec2(float(i), float(j));
			vec2 o = hash22(n + g);
			o = 0.5 + 0.38 * sin(anim + TAU * o);
			vec2 r = g + o - f;
			float d = dot(r, r);
			if (d < md1) {
				md2 = md1;
				md1 = d;
			} else if (d < md2) {
				md2 = d;
			}
		}
	}
	float d1 = sqrt(md1);
	float d2 = sqrt(md2);
	return vec2(d1, d2 - d1);
}

float star_field(vec2 p, float scale, float scroll_y, float t, float density) {
	vec2 gp = (p + vec2(0.0, -scroll_y)) * scale;
	vec2 id = floor(gp);
	vec2 gv = fract(gp) - 0.5;
	float h = hash21(id);
	if (h < density) return 0.0;
	vec2 offs = vec2(fract(h * 19.7) - 0.5, fract(h * 37.3) - 0.5) * 0.56;
	float d = length(gv - offs);
	float tw = 0.6 + 0.4 * sin(t * (3.0 + h * 5.0) + h * 47.0);
	return smoothstep(0.09, 0.0, d) * tw;
}

// Finite-difference 3D normal & Blinn-Phong specular relief shading for terrain/hull heightfields
vec3 shade_3d_relief(
	vec3 base_albedo,
	float h_c,
	float h_dx,
	float h_dy,
	float bump_strength,
	vec3 light_dir,
	vec3 light_col,
	float spec_power,
	float spec_intensity
) {
	vec3 n = normalize(vec3((h_c - h_dx) * bump_strength, (h_c - h_dy) * bump_strength, 1.0));
	vec3 l = normalize(light_dir);
	vec3 v = vec3(0.0, -0.15, 0.988);
	vec3 h_vec = normalize(l + v);
	float ndotl = max(dot(n, l), 0.0);
	float spec = pow(max(dot(n, h_vec), 0.0), spec_power) * spec_intensity;
	float rim = pow(1.0 - max(dot(n, v), 0.0), 2.4) * 0.32;
	vec3 lit = base_albedo * (0.42 + 0.88 * ndotl) + light_col * (spec + rim * 0.45);
	return lit;
}

vec2 apply_flight_camera(vec2 raw_uv, float aspect) {
	vec2 centered = (raw_uv - vec2(0.5)) * vec2(aspect, 1.0);
	if (abs(u_cam_roll) > 0.0005) {
		centered = rot2d(u_cam_roll) * centered;
	}
	centered *= u_altitude;
	vec2 uv = centered / vec2(aspect, 1.0) + vec2(0.5);

	float bank = (u_ship_uv.x - 0.5) * 0.055 + u_gyro.x * 0.025 + u_cam_roll * 0.14;
	uv.x += bank * (1.15 - uv.y * 0.5);
	uv.y += u_gyro.y * 0.018;
	if (u_warp > 0.001) {
		vec2 c = uv - vec2(0.5, 0.35);
		uv -= c * u_warp * 0.09 * length(c);
	}
	return uv;
}

vec3 finalize_sector_color(vec3 col, vec2 raw_uv, float aspect) {
	vec2 p = (raw_uv - 0.5) * vec2(aspect, 1.0);

	// Dynamic stage atmospheric event tint (storms, solar flares, EMP blackouts, blizzards)
	col += u_event_tint * (0.35 + 0.65 * smoothstep(0.05, 0.85, length(p)));

	// Dynamic illumination from player ship & boss reactor while preserving razor-sharp bullet readability
	if (u_ship_energy > 0.001) {
		vec2 sd = (raw_uv - u_ship_uv) * vec2(aspect, 1.0);
		float glow = exp(-dot(sd, sd) * 14.0) * u_ship_energy * 0.18;
		col += u_ship_col * glow;
	}
	if (u_boss_energy > 0.001) {
		vec2 bd = (raw_uv - u_boss_uv) * vec2(aspect, 1.0);
		float bglow = exp(-dot(bd, bd) * 6.5) * u_boss_energy * 0.22;
		col += u_boss_col * bglow;
	}
	if (u_overdrive > 0.001) {
		float wave = sin(length(p) * 14.0 - u_time * 7.0) * 0.5 + 0.5;
		col += mix(u_ship_col, vec3(1.0, 0.85, 0.35), 0.4) * wave * u_overdrive * 0.16;
	}
	if (u_warp > 0.001) {
		float streaks = pow(sin(p.x * 48.0) * 0.5 + 0.5, 12.0) * smoothstep(0.05, 0.65, abs(p.x));
		col += vec3(0.65, 0.92, 1.0) * streaks * u_warp * 0.45;
	}

	// Atmospheric vignette framing the vertical combat corridor cleanly
	float vig = smoothstep(1.38, 0.28, length(p));
	col *= mix(0.45, 1.0, vig);

	// Convert authored perceptual sRGB palette into 3D linear scene radiance for ACES/sRGB 3D pipeline!
	vec3 clamped = clamp(col, vec3(0.0), vec3(0.90));
	return pow(clamped, vec3(2.2));
}
