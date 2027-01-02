shader_type spatial;
render_mode cull_back, diffuse_burley, specular_schlick_ggx;
uniform sampler2D pattern : repeat_enable, filter_linear_mipmap;
uniform vec3 stripe : source_color = vec3(1.0,0.68,0.06);
uniform vec3 faction : source_color = vec3(0.84,0.24,0.12);
uniform vec3 plate : source_color = vec3(0.50,0.47,0.44);
uniform vec3 stone : source_color = vec3(0.5,0.5,0.46);
uniform float stride = 0.;
uniform float beat = 0.;
uniform vec2 pilot = vec2(-100.0);
varying vec3 local;
varying vec3 world;
varying vec3 normal;
void vertex(){
	if(abs(UV2.y)>.5){
		float gait=beat+(UV2.y<0.?3.14159:0.);
		float travel=1.-smoothstep(.5,2.32,VERTEX.y);
		VERTEX.x+=stride*travel*sin(gait+.48*VERTEX.y);
		VERTEX.y+=max(0.,cos(gait))*travel*stride*.60;
	}
	local=VERTEX;
	normal=NORMAL;
	world=(MODEL_MATRIX * vec4(VERTEX,1.0)).xyz;
	if(UV2.x>4.5){
		vec2 delta=world.xz-pilot;
		vec2 eye=vec2(dot(delta,vec2(.8,-.6)),dot(delta,vec2(.6,.8)));
		float cut=smoothstep(1.9,4.3,abs(eye.x))+smoothstep(5.8,10.,eye.y)+smoothstep(.4,2.,-eye.y);
		VERTEX.y*=mix(.075,1.,min(cut,1.));
	}
}
void fragment(){
	vec3 col=COLOR.rgb;
	if(UV2.x>.5){
		col=UV2.x<1.5?stripe:(UV2.x<2.5?faction:(UV2.x<3.5?plate:(UV2.x<4.5?stone:col)));
	}
	vec2 p=abs(normal.y)>.55?local.xz:(abs(normal.x)>.62?local.zy:local.xy);
	float grit=texture(pattern,vec2(.508,.508)+.48*fract(p*.29)).r;
	float worn=smoothstep(.58,.9,grit)*UV.x;
	float ao=.67+.33*smoothstep(0.,1.1,local.y);
	vec3 paint=mix(col,vec3(.58,.59,.55),worn*.57);
	ALBEDO=paint*ao*(OUTPUT_IS_SRGB?0.89:0.94)*(.58+grit*.77)+vec3(.038)*UV.x;
	ROUGHNESS=clamp(.49+.46*grit-UV.x*.23,.27,.97);
	METALLIC=.15+UV.x*.24;
	EMISSION=col*max(0.,UV.y)*1.85;
}
