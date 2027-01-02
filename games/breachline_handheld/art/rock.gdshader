shader_type spatial;
render_mode cull_back;
uniform sampler2D pattern : filter_linear_mipmap;
uniform vec3 stone : source_color;
uniform vec2 pilot;
varying vec3 world;
varying vec3 n;
varying float elevation;
void vertex(){
	world=(MODEL_MATRIX*vec4(VERTEX,1.)).xyz;
	n=MODEL_NORMAL_MATRIX*NORMAL;
	vec2 d=MODEL_MATRIX[3].xz-pilot;
	float r=length(MODEL_MATRIX[0].xyz)*.52;
	float dist=abs(dot(d,vec2(.8,-.6)))-r;
	float f=dot(d,vec2(.6,.8));
	float fade=smoothstep(.1,2.6,max(dist,max(-f-r,f-1.45*r-3.)));
	VERTEX.y*=.08+.92*fade;
	elevation=world.y;
}
vec3 face(vec2 p){
	vec2 t=1.-abs(fract(.5*p)*2.-1.);
	return textureGrad(pattern,vec2(.009,.509)+t*.482,dFdx(p)*.482,dFdy(p)*.482).rgb;
}
void fragment(){
	vec3 w=n*n;
	w*=w;
	w/=max(.00001,dot(w,vec3(1.)));
	vec3 p=world*.18;
	vec3 rock=face(p.xy)*w.z+face(p.xz)*w.y+face(p.zy)*w.x;
	ALBEDO=stone*(OUTPUT_IS_SRGB?.68:1.)*(.19+2.27*rock*rock)*mix(.46,1.,smoothstep(-.25,2.,elevation));
	NORMAL=normalize(NORMAL+vec3(dFdx(rock.r),dFdy(rock.r),0.)*.98);
	ROUGHNESS=.92;
}
