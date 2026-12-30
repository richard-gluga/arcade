shader_type spatial;
render_mode diffuse_lambert;
uniform vec2 fade_range = vec2(5.6,8.65);
uniform float min_opacity = 0.0;
varying float eye_dist;
varying float daylight;

void vertex() {
	eye_dist = distance(CAMERA_POSITION_WORLD,NODE_POSITION_WORLD);
	daylight = 0.5 + 0.5 * (MODEL_NORMAL_MATRIX * NORMAL).y;
	if (!OUTPUT_IS_SRGB) {
		COLOR.rgb = mix(pow((COLOR.rgb+vec3(0.055))/1.055,vec3(2.4)),COLOR.rgb/12.92,lessThan(COLOR.rgb,vec3(0.04045)));
	}
}

void fragment() {
	// Screen door fade without alpha sorting or a second render pass.
	ALPHA = 1.0;
	ALPHA_SCISSOR_THRESHOLD = 0.5;
	if (eye_dist < fade_range.y) {
		float noise = fract(52.982*fract(dot(floor(FRAGCOORD.xy),vec2(.06711,.00584))));
		ALPHA = step(noise,mix(min_opacity,1.0,smoothstep(fade_range.x,fade_range.y,eye_dist)));
	}
	// Broad sky reflection and a small, moving highlight on the rounded shells.
	float edge = 1.0 - clamp(dot(NORMAL,VIEW),0.0,1.0);
	float gloss = max(0.0,dot(NORMAL,normalize(vec3(-0.46,0.67,0.61))));
	float shine = 0.17 * smoothstep(0.955,0.995,gloss) + 0.16 * smoothstep(0.99,1.0,gloss);
	float rim = edge*edge*daylight;
	vec3 light = mix(vec3(0.60,0.63,0.86),vec3(1.14,1.09,1.0),daylight);
	ALBEDO = COLOR.rgb * light;
	EMISSION = COLOR.rgb * (0.07+0.10*daylight) + vec3(0.48,0.80,1.0)*rim*0.52 + vec3(1.0,0.97,0.8)*shine;
	ROUGHNESS = 0.49;
}
