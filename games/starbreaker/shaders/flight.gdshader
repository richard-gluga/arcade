shader_type spatial;
render_mode unshaded, fog_disabled, cull_disabled;

// All sectors use the same opaque pipeline. Only transitions sample two landscapes.
uniform sampler2D chart_a : source_color, filter_linear_mipmap, repeat_disable;
uniform sampler2D chart_b : source_color, filter_linear_mipmap, repeat_disable;
uniform vec2 speed;
uniform ivec2 region_id;
uniform sampler2D turbulence : filter_linear_mipmap, repeat_enable;
uniform float transition;
uniform vec2 resolution;
uniform float scroll;
uniform float time;
uniform float bank;
uniform float altitude;
uniform vec2 tilt;
uniform vec2 ship;
uniform vec3 afterglow;
uniform vec2 boss;
uniform vec3 core;
uniform vec2 shock_origin;
uniform float shock;
uniform float warp;
uniform vec3 weather;
uniform vec3 light_color;
uniform float charge;
uniform float chrono;
uniform float beat;
uniform int mode;

// Preserve the proportions of the arena. Fit extra scenery in the outer
// margins of an expanded viewport without reflecting the art at the edges.
float margin(float x) {
	float d = max(abs(x) - 0.39, 0.0);
	return sign(x) * (min(abs(x), 0.39) + 0.11 * d * inversesqrt(0.0121 + d*d));
}

vec3 terrain(sampler2D atlas, vec2 p, float rate, int sector) {
	float width = mix(0.661, 0.50, smoothstep(1.34, 1.78, resolution.x / resolution.y));
	vec2 uv = vec2(margin(p.x * width - (sector == 0 ? 0.039 : 0.0)), p.y * 0.96) + 0.5;
	if (rate == 0.0) {
		uv.y = 0.5 + p.y * 0.81 + 0.045 * sin(scroll * 0.48);
		if (sector == 9) {
			float turn = sin(time * 0.38) * 0.065;
			uv = vec2(margin(p.x * 0.56 + p.y * turn), p.y * 0.84 - p.x * turn) + 0.5;
		}
		return textureLod(atlas, clamp(uv, 0.0, 1.0), 0.0).rgb;
	}
	uv.y = mod(uv.y - scroll * rate, 0.89);
	vec3 c = textureLod(atlas, uv, 0.0).rgb;
	if (uv.y < 0.11) {
		vec3 end = textureLod(atlas, (uv + vec2(0.0, 0.89)), 0.0).rgb;
		c = mix(end, c, smoothstep(0.0, 0.11, uv.y));
	}
	if (sector == 0) {
		// Reflection flecks only on turquoise water. Two ferries sail in
		// opposite directions under the bridge, each trailing a widening wake.
		float water = smoothstep(0.016, 0.066, c.g - c.r) * smoothstep(0.04, 0.12, c.b - c.r);
		float ripples = texture(turbulence, uv * vec2(15.0, 36.0) + vec2(time * 0.05, 0.0)).r;
		c += water * smoothstep(0.71, 0.89, ripples) * vec3(0.35, 0.34, 0.29);
		for (int i = 0; i < 2; ++i) {
			float side = float(i) * 2.0 - 1.0;
			vec2 f = vec2((uv.x - 0.54 - 0.044 * side) * 1.5, fract(uv.y + side * time * 0.021 + 0.28 * side) - 0.5);
			f.y *= side;
			float hull = 1.0 - smoothstep(0.75, 1.0, length(f * vec2(226.0, 76.0)));
			float wake = (1.0 - smoothstep(0.0, 0.004, abs(abs(f.x) - f.y * 0.23))) * smoothstep(0.0, 0.009, f.y) * (1.0 - smoothstep(0.012, 0.09, f.y));
			c += water * (hull + wake * ripples) * vec3(0.68, 0.78, 0.87);
		}
		c *= vec3(1.2, 1.54, 1.32);
	}
	return c;
}

void fragment() {
	vec2 aspect = vec2(resolution.x / resolution.y, 1.0);
	vec2 screen = SCREEN_UV;
	vec2 p = (screen - 0.5) * aspect;
	vec3 color;
	if (mode != 0) {
		// Anchor the sunrise at the left edge on both handheld and TV.
		vec2 uv = vec2(screen.x * 0.96 + 0.024, p.y * 0.91 + 0.5);
		if (mode == 1) {
			uv += vec2(0.021 * sin(time * 0.27), 0.012 * cos(time * 0.20)) + tilt * 0.018;
		} else {
			uv.x = uv.x * 0.92 + 0.014;
		}
		color = texture(chart_a, clamp(uv, 0.0, 1.0)).rgb;
		float shadow = smoothstep(-0.11, 0.19, p.x);
		float grad = smoothstep(0.10, 0.52, abs(p.y));
		color *= (1.0 - shadow * 0.96) * (1.0 - grad * 0.92);
		color += vec3(0.004, 0.010, 0.027);
	} else {
		float c = cos(bank), s = sin(bank);
		vec2 lane = mat2(vec2(c,s), vec2(-s,c)) * p;
		lane.x += (ship.x - 0.5) * 0.078 + tilt.x * 0.023;
		lane.y += tilt.y * 0.02;
		lane *= altitude * (1.0 - warp * 0.13);
		vec2 radial = (screen - shock_origin) * aspect;
		float wave = max(0.0, 1.0 - abs(length(radial) - (1.0 - shock) * 1.1) * 14.0);
		lane += radial * (wave * shock * 0.08);
		color = terrain(chart_a, lane, speed.x, region_id.x);
		if (transition > 0.0) {
			color = mix(color, terrain(chart_b, lane, speed.y, region_id.y), transition);
		}
		// Compress the highlights behind bullets. Let more light reach the periphery.
		float side = smoothstep(0.19, 0.5, abs(p.x));
		float vignette = 1.0 - 0.58 * smoothstep(0.45, 0.86, length(p));
		vec2 field = lane * 0.71 - vec2(time * 0.018, scroll * 0.166);
		float mist = texture(turbulence, field).r;
		color *= 1.0 - smoothstep(0.52, 0.71, mist) * 0.26;
		color = color / (1.0 + color * 0.86) * (0.76 + 0.4 * side) * vignette;
		// Weather moves in front of terrain. All of it is behind the
		// combat plane even when post-processing and shadows are off.
		int sector = transition < 0.5 ? region_id.x : region_id.y;
		float layer = abs(transition * 2.0 - 1.0);
		if (sector == 0 || sector == 7 || sector == 2) {
			vec2 clouds = field * vec2(0.93, 1.35) - vec2(0.0, scroll * 0.137);
			float billows = texture(turbulence, clouds).r;
			float detail = texture(turbulence, clouds * 3.7 - time * 0.012).r;
			float air = billows + (detail - 0.5) * 0.24;
			float edge = smoothstep(0.55, 0.77, air + side * 0.104);
			vec3 fog = mix(vec3(0.13,0.19,0.31), vec3(0.87,0.71,0.62), smoothstep(0.57,0.83,air));
			if (sector == 2) {
				float shafts = texture(turbulence, vec2((lane.x + lane.y * 0.46) * 1.78 + time * 0.025, 0.48)).r;
				color += vec3(0.025,0.21,0.28) * layer * shafts * shafts * (1.0 - screen.y);
				fog = vec3(0.04,0.31,0.44);
			}
			if (sector == 7) fog = mix(vec3(0.23,0.38,0.53), vec3(0.61,0.93,0.86), air);
			color = mix(color, fog, edge * (0.18 + side * 0.58) * layer);
		} else if (sector == 1 || sector == 8) {
			float scan = fract(lane.y * 1.25 - scroll * 0.37 + 0.25 * abs(lane.x));
			color += color * smoothstep(0.79, 1.0, scan) * 0.45 * layer;
		} else if (sector == 5 || sector == 6) {
			color += max(color - 0.06, vec3(0.0)) * layer * (0.55 + 0.46 * sin(3.8 * time + 8.0 * mist));
		} else if (sector == 9) {
			vec2 corona = vec2(dot(lane, lane) * 6.0, lane.y - lane.x);
			float bands = texture(turbulence, corona + time * vec2(-0.21, 0.13)).r;
			color += color * (bands * bands * 1.2 + 0.11) * layer;
		}
		color += vec3(0.008, 0.017, 0.039) + weather * 0.16;
		// Keep the pilot readable over brilliant clouds and the solar disk.
		vec2 craft = (screen - ship) * aspect;
		color *= 0.54 + 0.46 * smoothstep(0.001, 0.017, dot(craft, craft));
		vec2 tail = craft - vec2(0.0, 0.06);
		vec2 reactor = (screen - boss) * aspect;
		color += afterglow * max(0.0, 0.035 - dot(tail, tail) * 0.88);
		color *= 1.0 - clamp(core.r + core.g + core.b, 0.0, 1.0) * (1.0 - smoothstep(0.01, 0.098, dot(reactor,reactor))) * 0.49;
		color += core * max(0.0, 0.035 - dot(reactor, reactor) * 0.54);
		color += light_color * (0.006 + 0.008 * beat + 0.06 * charge) * side;
		color += vec3(0.12,0.45,0.72) * wave * wave * shock * 0.3;
		color += light_color * warp * side * 0.16;
		// Cool the landscape only. Keep ships, attack telegraphs and ammunition in full color.
		if (chrono > 0.0) {
			float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
			vec3 blue = vec3(0.18, 0.68, 1.12) * luma + vec3(0.005, 0.052, 0.12) * side;
			color = mix(color, blue, chrono * 0.81);
		}
	}
	ALBEDO = color;
}
