shader_type spatial;
render_mode unshaded;
uniform sampler2D geology : repeat_enable,filter_linear_mipmap;
uniform float seed = .2;
uniform int climate = 0;
uniform vec3 veil = vec3(0.);
varying vec3 sphere;
void vertex() { sphere = normalize(VERTEX); }
void fragment(){
	vec3 n=normalize(sphere);
	vec2 uv=UV*vec2(2.,1.)+vec2(seed,.27*seed);
	float large=texture(geology,uv).r;
	float mid=texture(geology,uv*3.+large*.11).r;
	float grit=texture(geology,uv*12.).r;
	float rock=large*.69+mid*.24+grit*.07;
	float fissure=1.-smoothstep(.001,.016,abs(rock-.485));
	float day=smoothstep(-.28,.81,dot(n,normalize(vec3(.76,.64,.22))));
	float edge=1.-clamp(dot(VIEW,NORMAL),0.,1.);
	vec3 air=vec3(1.,.32,.09);
	vec3 ember=mix(vec3(.91,.105,.013),vec3(1.,.85,.33),smoothstep(.1,.83,fissure));
	vec3 crust=mix(vec3(.038,.044,.083),vec3(.39,.225,.165),grit*day+.12);
	vec3 c=mix(crust,ember,max(fissure*.95,smoothstep(.61,.76,rock)*.91));
	if (climate!=0) {
		vec3 sea=vec3(.038,.18,.37);
		vec3 land=vec3(.78,.94,1.);
		air=vec3(.31,.72,1.);
		float field=rock+n.y*n.y*.19;
		if (climate==1) {
			field+=.092;
			sea=vec3(.095,.35,.62);
		} else if(climate==2) {
			sea=vec3(.018,.22,.35)+vec3(.02,.46,.37)*smoothstep(.37,.53,field);
			land=vec3(.31,.61,.26);
			air=vec3(.18,1.,.73);
			field-=.055;
		} else if(climate==3) {
			sea=vec3(.58,.19,.06);
			land=vec3(1.,.74,.4);
			air=vec3(1.,.59,.23);
			field+=.06*sin(59.*n.y+7.*large);
		} else if(climate==4) {
			sea=vec3(.16,.057,.31);
			land=vec3(.93,.49,.8);
			air=vec3(.85,.55,1.);
			field=.53+.083*sin(26.*n.y+large*3.)+.18*(mid-.5);
		} else {
			sea=vec3(.087,.067,.21);
			land=vec3(.64,.42,.44);
			air=vec3(.97,.77,.48);
		}
		vec3 surface=mix(sea,land,smoothstep(.507,.566,field))*(.56+.73*grit);
		float cloud=texture(geology,uv*vec2(3.,4.)+.04*large+vec2(.007*seed,0.)).r;
		surface=mix(surface,vec3(.96,.94,1.),.78*smoothstep(.58,.83,cloud));
		c=mix(vec3(.019,.026,.081)+.084*surface,surface,day);
		if(climate==5) c+=vec3(1.,.66,.25)*(1.-day)*fissure*smoothstep(.52,.76,grit);
	}
	if (veil.g>0.) {
		// A luminous sea floods the night side. Contour bands bend with
		// the planet's own topography instead of the camera.
		float shelf=rock+.12*sin(13.*n.y+4.*large+seed);
		float wave=abs(fract(shelf*7.+n.y*2.4)-.5);
		float ridges=(1.-smoothstep(.007,.065,wave))*smoothstep(.33,.62,mid);
		float ink=smoothstep(.4,.59,shelf);
		vec3 dark=vec3(.022,.016,.093)+veil*(.032+.14*grit);
		c=mix(dark,mix(c,veil*rock,.36),day*(.36+.64*ink));
		c+=veil*(.69*ridges+.36*ink*(1.-day)+.38*fissure);
		air=veil;
	}
	c+=air*(.2*day+.74*pow(edge,3.))*day+vec3(1.,.88,.74)*pow(edge,14.);
	ALBEDO=OUTPUT_IS_SRGB ? c : pow(max(c,vec3(0.)),vec3(2.2));
}
