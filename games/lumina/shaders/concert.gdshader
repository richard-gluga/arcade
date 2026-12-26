shader_type canvas_item;
render_mode unshaded, blend_add;

uniform vec2 extent;
uniform vec3 color;
uniform float beat;
uniform float power;
uniform float impact;
uniform float rush;
uniform float finale_age = 2.;
uniform float quality;
uniform bool menu;
// Low end, musical intensity and high end.
uniform vec3 levels;
// Petal count, orbital tilt, wave frequency and hue offset.
uniform vec4 style;
uniform vec4 incoming;
uniform float fade;
varying vec4 radiance;
varying vec2 profile;

vec3 spectrum(float h) {
	return .52 + .48 * cos(TAU * (vec3(h) + vec3(0.,.667,.333)));
}

// Project a rotating, folded loop with a sinusoidal depth component.
vec3 orbit(float a, float u, float phase, vec4 score) {
	float petals = score.x;
	float theta = a + phase * .21 + u * .26;
	float f = a * petals - phase * .8 + u * 2.5;
	float r = 354. + 43. * u + (33. + 36. * levels.y) * sin(f) + impact * 84.;
	vec3 q = vec3(cos(theta) * r, sin(theta) * r, 108. * cos(f) + 42. * sin(a * 3. + phase));
	float angle = score.y * sin(phase * .44 + .6) + .22 * u;
	if (petals == 2. || petals == 3.) {
		// Light curtains / tilted accretion discs.
		q.xy *= vec2(1.42, .86);
		angle = 1.03 + .35 * cos(phase * .63 + u);
	} else if (petals == 4. || petals == 6.) {
		// Hard-edged orbital cages.
		q.xy = normalize(q.xy) * (370. + 44. * u) / cos(mod(theta + phase * .22, TAU / petals) - PI / petals);
	} else if (petals >= 12.) {
		// Interlaced rosettes.
		q.xy *= 1. + .12 * cos(f + u * 3.);
	}
	q.yz = mat2(vec2(cos(angle),sin(angle)),vec2(-sin(angle),cos(angle))) * q.yz;
	q.xy *= 980. / (980. + q.z);
	return q;
}

float wave(float x, float u, float phase, vec4 score) {
	float f = x * score.z;
	float y = 116. + 53. * sin(f * 2.3 - phase * 1.3 + u * 2.6) +
		(36. + levels.y * 43.) * sin(f * 4. + phase + u * 1.9) + 73. * sin(phase * .53 + x * 2.) +
		(54. + levels.z * 33.) * (u - .5);
	if (score.x == 4.) {
		float road = fract(u * .81 + phase * .35);
		y = 50. + 360. * road * road + 22. * sin(3. * x + phase);
	} else if (score.x == 3.) {
		y = y - 215. - u * 152.;
	} else if (score.x == 9.) {
		y += 132. + 35. * sin(f * 3.);
	}
	return y;
}

void vertex() {
	float t = VERTEX.x;
	float side = VERTEX.y;
	float kind = UV.x;
	float u = UV.y;
	float phrase = beat * PI / 8.;
	float pulse = levels.x;
	float flow = levels.y;
	float energy = .78 + flow * .33 + power * .38;
	// Lights trade the lead over an eight-bar phrase.
	float opening = .5 - .5 * cos(phrase * .5);
	float bloom = smoothstep(.0, .18, finale_age) * (1. - smoothstep(.75, 1.8, finale_age));
	opening = mix(opening, 1., .8 * bloom);
	vec4 score = mix(style, incoming, fade);
	float width = 12.;
	float opacity = 1.;
	float core = .08;
	vec2 center;
	vec2 normal;
	vec3 hue;
	if (kind < .5) {
		// Two banks of moving heads open in fans on the downbeat.
		float k = abs(u);
		float sweep = .5 + .5 * sin(phrase * 1.5 + sign(u) * .26);
		float angle = .02 + sweep * .28 + k * (.43 + .26 * cos(phrase) + .16 * pulse);
		angle += power * .07 * sin(phrase * 4. + k * TAU);
		angle += rush * (.14 + .13 * sin(beat * PI + k * 3.)) + bloom * k * .39;
		vec2 direction = vec2(sign(u) * sin(angle), -cos(angle));
		vec2 source = vec2(sign(u) * 205., 335.);
		center = source + direction * (t * 1020.);
		normal = vec2(-direction.y,direction.x);
		width = 5. + t * (16. + 42. * k);
		opacity = (.48 + .30 * pulse + .38 * impact) * (1. - .78 * t);
		opacity *= .48 + .68 * opening;
		width *= .85 + .38 * opening;
		hue = mix(color, spectrum(.46 + .41 * k + score.w + phrase * .026), .65);
		hue = mix(hue, mix(vec3(1.,.42,.06), vec3(1.,.93,.45), k), bloom);
		core = 1.15 / width;
	} else if (kind < 1.5) {
		float a = TAU * t;
		vec3 point = orbit(a,u,phrase,style);
		vec3 next = orbit(a+.002,u,phrase,style);
		if (fade > .0) {
			point = mix(point,orbit(a,u,phrase,incoming),fade);
			next = mix(next,orbit(a+.002,u,phrase,incoming),fade);
		}
		vec2 tangent = next.xy - point.xy;
		center = point.xy * (1. + .14 * sin(phrase * .54));
		normal = normalize(vec2(-tangent.y,tangent.x));
		float front = smoothstep(-140.,140.,-point.z);
		width = mix(5.,13.,front) + 3. * pulse;
		core = .072;
		float chase = pow(.5 + .5 * cos(a * 3. - beat * 1.57 + u), 6.);
		chase += rush * pow(.5 + .5 * cos(a * 7. + beat * TAU + u * 4.), 4.);
		opacity = (.13 + .27 * front + .30 * chase) * (.56 + .6 * flow + .55 * impact);
		opacity *= 1.1 - .58 * opening;
		hue = mix(color, spectrum(.52 + .28 * u + .14 * sin(a + phrase) + score.w), .76);
	} else if (kind < 2.5) {
		// Braided ribbons cross the wings at different heights.
		float x = t * 2. - 1.;
		float half_span = extent.x * .5 + 24.;
		float y = wave(x,u,phrase,style);
		float y2 = wave(x+.002,u,phrase,style);
		if (fade > 0.) {
			y = mix(y,wave(x,u,phrase,incoming),fade);
			y2 = mix(y2,wave(x+.002,u,phrase,incoming),fade);
		}
		center = vec2(x * half_span, y);
		normal = normalize(vec2(y - y2, .002 * half_span));
		float strand = .5 + .5 * cos(u * 10. + x * 12. - phrase * 3.);
		strand += rush * (.5 + .5 * cos(x * 18. - beat * PI + u * 7.));
		width = 5. + 9. * strand + 4. * levels.z;
		opacity = (.30 + .25 * strand) * (.75 + levels.z * .28 + .35 * pulse);
		hue = mix(color, spectrum(.54 + .31 * u + score.w + .12 * cos(phrase + x * 4.)),.78);
		core = .095;
	} else if (kind < 3.5) {
		// A slower expanding pulse spans several beats. No full-screen flashes.
		float a = TAU * t;
		float age = fract(beat * .125 + .667 * u);
		float r = 180. + age * (550. + power * 140.);
		normal = vec2(cos(a),sin(a));
		center = normal * r;
		width = 12. + 22. * age;
		opacity = sin(age * PI) * (.13 + .18 * flow + .38 * impact);
		hue = mix(color, vec3(1.,.58,.22), power);
		core = .055;
	} else if (finale_age < 1.9) {
		// Reuse the star quads for two staggered shells on each side. Each
		// tail samples the same ballistic path a fraction of a second earlier.
		float p = abs(2. * u - 1.);
		float bank = sign(u - .5);
		float shell = step(.54, p);
		float seed = fract(sin(p * 197.31) * 331.79);
		float age = clamp((finale_age - .11 - shell * .43 - seed * .08) / 1.25, 0., 1.);
		float life = max(0., age - .14 * (1. - t));
		float a = p * 117. + seed * 1.7;
		vec2 ray = vec2(bank * cos(a), sin(a));
		vec2 origin = vec2(bank * extent.x * (.408 + .029 * shell), -295. + 271. * shell);
		vec2 v = ray * (108. + 190. * seed);
		center = origin + v * (1. - exp(-3.4 * life)) + vec2(0., 170. * life * life);
		vec2 tangent = v * (3.4 * exp(-3.4 * age)) + vec2(0., 340. * age);
		normal = normalize(vec2(-tangent.y, tangent.x));
		width = (2. + 5. * t) * (1. - .6 * age) * (1.35 - quality * .35);
		opacity = (.4 + 1.5 * t) * (1. - smoothstep(.23, 1., age)) * smoothstep(0., .11, age);
		hue = mix(vec3(1., .52 + .38 * seed, .09), spectrum(.45 + seed * .48), shell);
		core = .19;
	} else {
		// Pinpricks in a rotating field use perspective and independent depth.
		float seed = u * 1439.;
		float z = fract(seed + phrase * .33 + impact * .18);
		float a = seed * 17. + phrase * (.51 + power * .5) + sin(seed * 21.) * .48;
		float radius = 90. + z * z * 680.;
		vec2 radial = vec2(cos(a),sin(a));
		center = radial * radius;
		if (style.x == 6.) {
			center = mix(center,vec2(fract(seed * 23.)-.5,z-.5) * extent,1.-fade);
		}
		normal = vec2(-radial.y,radial.x);
		width = (2. + 7. * z) * (.78 + .5 * pulse);
		center += radial * (t * 2. - 1.) * width * (1. + 3. * impact + 1.8 * power + 3. * rush);
		opacity = sin(z * PI) * (.76 + .55 * pulse + levels.z * .29);
		hue = mix(color,spectrum(seed + score.w),.38 + .6 * rush);
		core = -.4 - t;
	}
	VERTEX = center + normal * (side * width);
	profile = vec2(side,core);
	radiance = vec4(hue, opacity * energy * (1.1 - .32 * quality) * (menu ? .62 : 1.));
}

void fragment() {
	float x = abs(profile.x);
	float radius = profile.y;
	if (radius < 0.) {
		x = length(vec2(profile.x,(radius + .9) * 2.));
		radius = .20;
	}
	float core = 1. - smoothstep(.0,radius * 1.5,x);
	float haze = 1. - smoothstep(.0,1.,x);
	vec3 col = radiance.rgb * (core + haze * haze * .36) + vec3(.38 * core);
	COLOR = vec4(col, radiance.a);
}
