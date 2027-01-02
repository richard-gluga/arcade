shader_type spatial;
render_mode cull_back, specular_schlick_ggx;
uniform sampler2D maps : filter_linear_mipmap;
uniform sampler2D grain : filter_linear_mipmap;
uniform float zone;
uniform vec2 anchor;
uniform float strength;
uniform vec2 hit_at;
uniform float flash;
varying vec2 pos;
void vertex(){
	pos=(MODEL_MATRIX*vec4(VERTEX,1.0)).xz;
}
vec3 tile(vec2 p,vec2 corner){
	vec2 t=1.-abs(fract(.5*p)*2.-1.);
	return textureGrad(grain,corner+.009+t*.482,dFdx(p)*.482,dFdy(p)*.482).rgb;
}
void fragment(){
	vec4 map=texture(maps,(pos+32.)/176.);
	vec3 grass=tile(pos*.138,vec2(0.));
	vec3 gravel=tile(pos*.185+.43,vec2(.5,0.));
	vec3 tar=tile(pos*vec2(.104,.117),vec2(.5,0.));
	float blade=dot(grass,vec3(.27,.58,.15));
	vec3 soil=map.rgb*mix(mix(grass,vec3(blade),.48+.2*zone)*2.26+.14,gravel*2.+.1,.32+.24*zone);
	vec3 road=map.rgb*(.20+tar*1.61+gravel*.4);
	float path=smoothstep(.26,.83,map.a+(.34-blade)*.59);
	vec3 color=mix(soil,road,path);
	vec2 d=pos-anchor;
	float ao=1.-strength*exp(-.26*dot(d,d));
	float detail=mix(blade,tar.r,path);
	NORMAL=normalize(NORMAL+vec3(dFdx(detail),dFdy(detail),0.)*.68);
	ALBEDO=pow(max(color,vec3(0.)),vec3(2.12))*ao;
	ROUGHNESS=.93-.19*path;
	EMISSION=vec3(1.,.39,.08)*flash*max(0.,1.-length(pos-hit_at)*.145);
}
