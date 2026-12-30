shader_type canvas_item;
render_mode unshaded;
uniform int planet;

float hash(vec2 p){
	vec3 k=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
	k+=dot(k,k.yzx+33.33);
	return fract((k.x+k.y)*k.z);
}
float noise(vec2 p){
	vec2 a=floor(p), b=fract(p);
	b=b*b*(3.0-2.0*b);
	return mix(mix(hash(a),hash(a+vec2(1,0)),b.x),mix(hash(a+vec2(0,1)),hash(a+1.0),b.x),b.y);
}
float terrain(vec2 p){
	return .54*noise(p)+.26*noise(p*2.21)+.13*noise(p*5.34)+.07*noise(p*15.73);
}
void fragment(){
	vec2 p=(UV-.5)*2.9;
	float r=length(p);
	vec3 n=vec3(p,sqrt(max(0.,1.-r*r)));
	vec2 uv=vec2(atan(n.x,max(.001,n.z)),asin(clamp(n.y,-1.,1.)));
	float f=terrain(uv*3.9+float(planet)*10.);
	float clouds=terrain(uv*vec2(1.8,8.)+f);
	vec3 base, rim;
	if(planet==0){
		base=mix(vec3(.53,.125,.09),vec3(1.,.65,.22),smoothstep(.24,.69,f));
		base+=vec3(.32,.22,.13)*smoothstep(.55,.72,clouds);
		rim=vec3(1.,.57,.21);
	}else if(planet==1){
		base=mix(vec3(.02,.32,.73),vec3(.73,.98,1.),smoothstep(.4,.54,f+abs(n.y)*.23));
		rim=vec3(.16,.8,1.);
	}else if(planet==2){
		base=mix(vec3(.02,.44,.53),mix(vec3(.03,.6,.14),vec3(.75,.98,.1),f),smoothstep(.43,.5,f));
		base=mix(base,vec3(.88,1.,.95),smoothstep(.53,.76,clouds));
		rim=vec3(.52,1.,.34);
	}else if(planet==3){
		base=mix(vec3(.19,.05,.16),vec3(.48,.17,.13),f);
		base+=vec3(1.,.21,.01)*(1.-smoothstep(.01,.06,abs(f-.48)));
		base+=vec3(1.,.61,.05)*(1.-smoothstep(.001,.022,abs(f-.48)));
		rim=vec3(1.,.22,.04);
	}else{
		float bands=sin(n.y*23.+n.x*5.+clouds*5.);
		base=mix(vec3(.24,.09,.57),vec3(1.,.34,.72),.39+.29*bands+f*.33);
		base+=vec3(.28,.31,.39)*step(.84,bands);
		rim=vec3(.84,.51,1.);
	}
	float sun=dot(n,normalize(vec3(-.65,-.57,.64)));
	vec3 col=base*(.21+1.1*smoothstep(-.48,.98,sun));
	col+=rim*pow(1.-n.z,2.1)*.94;
	float alpha=1.-smoothstep(.98,1.01,r);
	vec4 globe=vec4(mix(rim,col,alpha),alpha+(1.-alpha)*.58*exp(-10.*abs(r-1.)));
	if(planet==4 || planet==1){
		vec2 q=mat2(vec2(.94,.342),vec2(-.342,.94))*p;
		float ring=length(q*vec2(1.,3.8));
		if((q.y>0. || r>1.) && ((ring>1.17 && ring<1.38)||(ring>1.46 && ring<1.52))){
			globe=vec4(rim*.72+.28,.94);
		}
	}
	COLOR=globe;
}
