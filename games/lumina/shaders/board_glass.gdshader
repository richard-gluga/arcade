shader_type canvas_item;
render_mode unshaded;
uniform vec3 u_accent;
uniform vec3 u_piece_col;
uniform vec2 u_col_range;
uniform float u_beat;
uniform float u_danger;
uniform float power;
uniform float energy;
uniform float clock;
uniform vec3 strike;
uniform bool rich;

float glow(float d, float width) {
	d /= width;
	return 1. / (1. + d * d);
}

// Complex squaring makes the rosette an eightfold reflection without
// evaluating a polar angle at every pixel.
vec2 twice(vec2 q) {
	return vec2(q.x * q.x - q.y * q.y, 2. * q.x * q.y);
}

void fragment() {
	vec2 p = UV * vec2(464.,840.) - vec2(32.,20.);
	vec2 uv = p / vec2(400.,800.);
	vec2 v = abs(uv * 2. - 1.);
	vec2 wall = min(p,vec2(400.,800.) - p);
	float d = min(wall.x,wall.y);
	float y = uv.y;
	float ray = sin(clock * .7854 + y * 6.28) * .5 + .5;
	vec3 alt = mix(vec3(.59,.25,1.),vec3(.10,.90,1.),power);
	vec3 neon = mix(u_accent,alt,.12 + .48 * ray);
	float beat = .42 * u_beat + .58 * energy;
	if (d < 0.) {
		// A stepped, reflective shell. Rails run up the outside of the well.
		float t = -d;
		float along = wall.x < wall.y ? y : uv.x * .5;
		float runner = glow(fract(along + clock * .25) - .5,.063);
		float bevel = smoothstep(1.,4.,t) * (1. - smoothstep(4.,7.,t));
		float trim = glow(t-1.,.85) + glow(t-10.,.7) * .8;
		float glass = smoothstep(7.,8.,t) * (1. - smoothstep(12.,14.,t));
		vec3 edge = vec3(.045,.064,.14) + neon * (.18 + .25 * ray);
		edge *= .30 + bevel * 1.4 + glass * .72;
		edge += neon * (trim * .74 + glow(t - 3., 6.) * (.42 + .34 * beat));
		edge += vec3(.70,.92,1.) * (trim * .40 + bevel * .17 + runner * trim * 1.05);
		float slit = smoothstep(.12,.20,fract(p.y / 14.));
		float eq = 1. - smoothstep(1.,2.,abs(t - 17.));
		float vu = .15 + .74 * ray + .6 * u_beat;
		float led = slit * eq * vu * step(wall.x,wall.y);
		float a = (1. - smoothstep(12.,27.,t)) + led;
		edge += neon * (runner * .52 * step(wall.x,wall.y) + led * .88);
		COLOR = vec4(edge,clamp(a,0.,1.));
	} else {
		float depth = max(v.x,v.y);
		// Nested rectangular reflections recede to a fixed vanishing point.
		float plane = depth * (2. + depth * 2.5) - .26 * clock;
		float echo = glow(fract(plane) - .5,.024) * depth * depth;
		vec3 base = mix(vec3(.012,.018,.067),vec3(.042,.050,.146),depth);
		base += neon * ((.041 + .024 * beat) * depth + echo * (.090 + power * .06));
		base += neon * (.17 + .10 * ray) * glow(d,8.);
		base += u_accent * .075 * glow(wall.x - 2.,2.);
		vec2 q = (p - vec2(200.,342.)) / 202.;
		float radius = length(q);
		float veil = smoothstep(.02,.30,radius) * (1. - smoothstep(.68,1.52,radius));
		vec2 petals = twice(twice(twice(q / max(.002,radius))));
		float lobe = dot(petals, vec2(cos(clock*.52),sin(clock*.52)));
		float folded = radius + .105 * lobe * sin(clock*.36 + 4. * radius);
		float tunnel = glow(fract(3. * folded - .19 * clock) - .5, .04);
		vec3 inner = mix(vec3(.34,.18,.96), neon, .50 + .43 * lobe);
		base += inner * veil * (.057 + .070 * tunnel + .027 * u_beat + .043 * power);
		if (rich) {
			float petals2 = dot(petals,vec2(sin(clock*.31),cos(clock*.31)));
			float silk = glow(radius - .68 - .14 * petals2, .030);
			base += vec3(.50,.18,.98) * (.066 + .035 * energy) * silk;
		}
		if (strike.z > 0.) {
			float wave = distance(p,strike.xy) - (1. - strike.z) * 460.;
			base += u_accent * strike.z * (.28 * glow(wave,8.) + .18 * glow(wave,63.));
		}
		vec2 cell = abs(fract(p / 40. + .5) - .5) * 40.;
		float grid = 1. - smoothstep(.12,1.,min(cell.x,cell.y));
		float stud = 1. - smoothstep(.38,1.6,length(cell));
		base += vec3(.27,.51,.70) * (grid * .13 + stud * .35);
		float guide = step(u_col_range.x,uv.x) * step(uv.x,u_col_range.y);
		float glide = glow(fract(y - clock * .5) - .5,.045);
		base += u_piece_col * guide * (.039 + .016 * u_beat + .036 * glide);
		base += vec3(.31,.02,.06) * u_danger * (1. - smoothstep(.0,.20,y));
		COLOR = vec4(base,1.);
	}
}
