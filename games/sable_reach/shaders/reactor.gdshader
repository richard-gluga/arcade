shader_type spatial;
render_mode unshaded, cull_disabled;
uniform bool unstable = false;
varying vec3 model;
void vertex(){
	model = VERTEX;
}
void fragment(){
	float radius = unstable ? 36. : 21.;
	vec2 q = model.xy/radius;
	float r = length(q);
	float a = atan(q.y,q.x);
	float beat = .5+.5*sin(TIME*5.);
	vec3 tint = unstable ? vec3(1.,.36,.09) : vec3(.06,.88,1.);
	vec3 c = COLOR.rgb*.74;
	if(r < .84){
		float twist = a*5.-TIME*3.4+r*12.;
		float field = .5+.5*cos(twist+sin(r*22.-TIME*6.)*1.1);
		float spokes = pow(max(0.,sin(a*16.+TIME)),8.);
		float corona = .5+.5*cos(45.*r-6.*TIME+3.*field);
		c = vec3(.025,.05,.14)+tint*(.08+.44*corona*field+.21*spokes);
		c += tint*1.4*exp(-abs(r-.52)*37.)+tint*.68*exp(-abs(r-.73)*40.);
		c += mix(vec3(1.),tint,.4)*pow(max(0.,1.-r*1.92),2.)*(3.7+beat);
	} else if(r<1.005){
		c = tint*(.69+.31*beat);
	} else {
		c *= .76+.24*cos(r*38.);
	}
	ALBEDO=OUTPUT_IS_SRGB ? c : pow(max(c,vec3(0.)),vec3(2.2));
}
