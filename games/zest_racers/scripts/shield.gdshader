shader_type spatial;
render_mode unshaded, blend_mix, depth_draw_never;

uniform vec4 tint : source_color;

varying float visible_glass;

void vertex() {
	visible_glass = smoothstep(4.8, 8.2, distance(CAMERA_POSITION_WORLD, NODE_POSITION_WORLD));
}

void fragment() {
	float rim = 1.0 - clamp(dot(NORMAL, VIEW), 0.0, 1.0);
	float sheen = smoothstep(0.975, 0.998, dot(NORMAL, vec3(-0.51, 0.69, 0.51)));
	float edge = smoothstep(0.65, 0.91, rim);
	ALBEDO = mix(tint.rgb, vec3(1.0), 0.76 * max(sheen, edge));
	ALPHA = visible_glass * min(1.0, tint.a + rim * rim + sheen * 0.8);
}
