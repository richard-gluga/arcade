shader_type spatial;
render_mode unshaded, blend_mix, depth_draw_never;
void fragment(){
	vec2 edge = abs(UV * 2.0 - 1.0);
	float d = length(max(edge-vec2(.44,.48),vec2(0.)));
	ALBEDO = vec3(.004,.002,.01);
	ALPHA = (1.-smoothstep(.03,.56,d))*.83;
}
