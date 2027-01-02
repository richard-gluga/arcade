shader_type spatial;
render_mode unshaded, cull_back;
varying float height;
void vertex(){
	height=(MODEL_MATRIX*vec4(VERTEX,1.)).y;
}
void fragment(){
	float rim=pow(1.-max(dot(VIEW,NORMAL),0.),1.75);
	float scan=smoothstep(.72,.93,fract(height*6.-TIME*.37));
	float edge=max(UV.x,rim);
	ALBEDO=vec3(.009,.092,.13)+vec3(.16,.76,.85)*(.77*edge+.16*scan+.24*max(0.,NORMAL.y));
}
