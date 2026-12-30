shader_type spatial;
render_mode unshaded, blend_mix, depth_draw_never;
uniform bool tire;
uniform bool beam;
void fragment(){
	float radius = length(UV - vec2(.5))*2.0;
	ALBEDO = OUTPUT_IS_SRGB ? COLOR.rgb : pow(COLOR.rgb,vec3(2.2));
	ALPHA = COLOR.a * (beam ? 1. : tire ? .63 : 1.0-smoothstep(.12,1.,radius));
}
