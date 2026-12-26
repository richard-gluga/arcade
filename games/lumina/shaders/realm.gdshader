shader_type canvas_item;
render_mode unshaded, blend_disabled;

uniform sampler2D landscape : source_color, filter_linear, repeat_disable;
uniform sampler2D incoming : source_color, filter_linear, repeat_disable;
uniform vec2 crop;
uniform vec4 occluded;
uniform vec2 drift;
uniform float aspect;
uniform float transition;
uniform float zoom;
uniform float pulse;
uniform float power;
uniform float clock;
uniform vec3 tint;
uniform bool rich;
uniform bool menu;
uniform vec2 impact;
uniform float wave;

void fragment() {
	// Bypass both landscape samples behind the opaque well.
	if (!menu && all(greaterThan(UV, occluded.xy)) && all(lessThan(UV, occluded.zw))) {
		COLOR = vec4(0., 0., 0., 1.);
	} else {
		vec2 uv = (UV - 0.5) * crop * (1. - zoom) + 0.5 + drift;
		vec3 art = texture(landscape, uv).rgb;
		if (transition > 0.) {
			art = mix(art, texture(incoming, uv).rgb, transition);
		}
		vec2 p = (UV - 0.5) * vec2(aspect, 1.);
		float vignette = 1.0 - 0.48 * dot(p, p);
		float rim = 1.0 - smoothstep(0.0, 0.22, min(UV.y, 1. - UV.y));
		float shade = menu ? 1.0 - (1.0 - smoothstep(0.04, 0.50, abs(p.x))) * 0.76 : 0.66;
		art *= shade * (vignette - rim * 0.19) * (1.0 + pulse * .048);
		if (rich) {
			// Separate shafts of light travel over the scene in time with the pad.
			float x = p.x + p.y * .29;
			float shafts = sin(x * 25.0 + clock * .6) * .5 + .5;
			shafts *= sin(x * 36. + clock * .27) * .5 + .5;
			art += tint * shafts * (1. - UV.y) * (.11 + pulse * .06);
			// Moving pools of uplight from the two banks of projectors.
			vec2 spot = vec2(abs(p.x) - .40 - .12 * sin(clock*.43), p.y - .22 * cos(clock*.62));
			vec3 wash = mix(tint, tint.brg, .5 + .48 * sin(clock * .52 + p.x * 3.));
			art += wash * (.17 + .10 * power) / (1. + dot(spot,spot) * 23.);
		}
		if (wave > 0.) {
			float dist = length((UV - impact) * vec2(aspect, 1.));
			float band = 1. - smoothstep(.0, .08, abs(dist - (1.-wave) * 1.15));
			art += tint * band * wave * .37;
		}
		art += vec3(1.,.53,.12) * power * (.09 * abs(p.x) + .06 * rim);
		COLOR = vec4(art,1.);
	}
}
