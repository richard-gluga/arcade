shader_type spatial;
render_mode unshaded, cull_disabled, depth_draw_never;
varying vec2 local;
void vertex(){ local=VERTEX.xz; }
void fragment(){
	float r=length(local)/7980.;
	if(r<1.17 || r>2.08 || (r>1.73 && r<1.795)) discard;
	float grain=sin(r*277.)*.13+sin(r*119.)*.1+sin(r*31.)*.09;
	float strength = r>1.795?.34:.71;
	if (r>1.46 && r<1.52) strength=.13;
	float shadow = smoothstep(.6,1.,abs(local.y)/7980.+step(local.x,0.));
	vec3 c=mix(vec3(.52,.45,.72),vec3(1.,.83,.63),sin(r*11.)*.44+.5);
	c*=.32+.68*shadow;
	ALBEDO=OUTPUT_IS_SRGB ? c : pow(c,vec3(2.2));
	ALPHA=clamp(strength+grain,0.,.96);
}
