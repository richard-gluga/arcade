import * as T from './engine.js';

// A distant curtain of light. Depth testing lets the roof and garden hide the
// lower ends of the rainbow, even in the elevated building camera.
export function skyArc() {
  const uniforms = {
    aspect: { value: 1 },
    depth: { value: 32 },
    bow: { value: 0 },
    bolt: { value: 0 },
    side: { value: 1 },
  };
  const mesh = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      vertexShader: `varying vec2 coord;uniform float depth;
    void main(){
      coord=position.xy;
      vec4 clip=projectionMatrix*vec4(0.,0.,-depth,1.);
      gl_Position=vec4(position.xy*clip.w,clip.zw);
    }`,
      fragmentShader: `varying vec2 coord;uniform float aspect,bow,bolt,side;
    float wave(float y){return sin(y*23.)*.018+sin(y*68.)*.01+sin(y*112.)*.006+sin(314.*y)*.002;}
    void main(){
     vec2 p=vec2(coord.x*aspect,coord.y);
     vec2 q=p-vec2(-.035,-.36);
     q.x*=1.19/max(.65,min(aspect,1.9));
     float r=length(q);
     float band=(r-1.07)/.13;
     vec3 spectrum=.56+.43*cos(6.2832*(vec3(0.,.33,.66)-(1.-band)*.78));
     float edge=smoothstep(-.075,.2,band)*(1.-smoothstep(.83,1.08,band));
     float light=bow*smoothstep(.14,.47,p.y)*(.49*edge+.11*exp(-abs(r-1.13)*10.)+.095*exp(-abs(r-1.33)*48.));
     float x=coord.x*side-.68+.21*(1.-p.y);
     float line=abs(x+wave(p.y));
     if(p.y<.71)line=min(line,abs(x+.58*(.71-p.y)+wave(p.y*.73))+.003);
     float spark=bolt*smoothstep(.14,.55,p.y)*(.8*exp(-line*190.)+.38*exp(-line*21.));
     gl_FragColor=vec4(mix(spectrum,vec3(.86,.94,1.),step(.001,spark)),light+spark);
    }`,
    }),
  );
  mesh.frustumCulled = false;
  mesh.visible = false;
  mesh.renderOrder = 2;
  return {
    mesh,
    update(camera, depth, weather, interior, reduced) {
      const flash = reduced ? 0 : weather.flash;
      mesh.visible = !interior && (flash > 0.01 || weather.rainbow > 0.01);
      if (!mesh.visible) return;
      uniforms.aspect.value = camera.aspect;
      uniforms.depth.value = Math.min(camera.far * 0.95, depth);
      uniforms.bow.value = weather.rainbow;
      if (flash > uniforms.bolt.value) uniforms.side.value *= -1;
      uniforms.bolt.value = flash;
    },
  };
}
