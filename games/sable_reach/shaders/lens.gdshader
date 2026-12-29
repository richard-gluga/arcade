shader_type spatial;
render_mode unshaded, cull_disabled, depth_draw_never;
uniform sampler2D clouds : repeat_enable, filter_linear_mipmap;
void fragment() {
	vec2 p=UV-.5;
	float r=length(p)*2.;
	if(r<.29 || r>1.) discard;
	float a=atan(p.x,p.y)/TAU;
	float phase=a+r*1.7-TIME*.22;
	float flow=texture(clouds,vec2(phase*2.,r*4.)).r;
	float heat=1.-smoothstep(.29,.89,r);
	float filament=.5+.5*sin(r*197.+6.*flow);
	vec3 c=mix(vec3(.54,.19,.86),vec3(1.,.62,.21),heat);
	c+=vec3(.35,.48,.59)*pow(heat,3.)+.28*filament;
	c*=.72+flow*.62;
	ALBEDO=OUTPUT_IS_SRGB ? c : pow(max(c,vec3(0.)),vec3(2.2));
	ALPHA=(1.-smoothstep(.67,.98,r))*clamp(heat+.5*flow+.25*filament,.0,1.);
}
