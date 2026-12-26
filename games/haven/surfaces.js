import * as T from './engine.js';
// Coordinates are in metres. Adjacent panels share continuous veins and grout.
const patterns = [
  '',
  'base *= .87+.21*grain(uv*vec2(.68,24.)+n*1.9)+.11*sin(uv.y*99.+n*21.);',
  'base *= .79+.28*grain(uv*vec2(2.,49.))+.13*sin(54.*uv.y+sin(uv.x*5.)+11.*n);',
  'base*=.98-.39*pow(1.-abs(sin(4.1*(uv.x+uv.y*.59)+5.*n+grain(uv*9.))),5.);',
  'base*=.74+.31*grain(uv*18.)+.15*grain(uv*143.);',
  'base*=.91+.09*sin(uv.x*612.)*sin(uv.y*612.)+.09*grain(uv*127.);',
  'base*=.77+.35*pow(1.-abs(dot(normalize(cameraPosition-wp),N)),2.)+.1*grain(uv*62.);',
  'base*=.84+.2*grain(uv*vec2(4.,266.))+.5*pow(abs(dot(N,V)),6.);',
  'vec2 grout=abs(fract(uv*2.5)-.5);base=mix(base,vec3(.77),smoothstep(.474,.499,max(grout.x,grout.y)));',
  'base*=.7+.34*smoothstep(.38,.41,fract(uv.x*11.));',
  'vec2 b=fract(uv*4.)-.5; base*=.71+.29*smoothstep(.12,.16,length(b*vec2(1.35,.5))+abs(b.x*b.y)*4.);',
  'float seed=grain(floor(uv*32.));base=mix(base,vec3(seed*.57),step(.78,seed)*step(length(fract(uv*32.)-.5),.38));',
  'base*=.74+.29*step(.49,fract(floor(uv.x*32.)*.5+floor(uv.y*32.)*.5))+.11*sin((uv.y+uv.x)*201.);',
  'base=mix(base,reflection,.87);',
  'base=mix(base,reflection,.19+fresnel*.35);vec2 rainUV=uv*vec2(23.,4.);rainUV.y+=seconds*(.51+grain(vec2(floor(rainUV.x),1.)));rainUV.x+=gust*.45*rainUV.y;base+=max(wet*.18,rain)*.54*(1.-smoothstep(.03,.21,length(fract(rainUV)-.5)));',
  'base=mix(base,reflection,.26+fresnel*.52);base+=.09*smoothstep(.62,.9,grain(uv*7.+vec2(n,seconds*.55)));',
  'base*=.88+.15*grain(uv*119.);',
  '',
  'base*=1.6+.38*sin(wp.x*20.+seconds*23.);',
  `if(N.y>.65){
    float grass=.53*grain(uv*2.1)+.24*grain(uv*7.4)+.23*grain(uv*62.);
    base=mix(vec3(.034,.125,.028),vec3(.38,.63,.08),grass);
    base*=.83+.28*grain(uv*vec2(173.,62.));
   }`,
];
export function surfaceMaterial(mats, key, id, exposed = false) {
  if (!id && !exposed && key !== 'leaf') return mats[key] || mats.default;
  const cacheKey = (exposed ? 'outside-' : '') + key + '-' + id;
  if (mats[cacheKey]) return mats[cacheKey];
  const reflective = [7, 8, 13, 14, 15].includes(id);
  const mat = reflective
    ? new T.MeshPhongMaterial({ shininess: 72, specular: 0x767471 })
    : new T.MeshLambertMaterial();
  if (id === 14) {
    mat.transparent = true;
    mat.opacity = 0.52;
    mat.depthWrite = false;
  }
  mat.customProgramCacheKey = () => id + '-' + (key === 'leaf') + '-' + Number(exposed);
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, mats.uniforms);
    const vars =
      'varying vec3 wp;varying vec3 wn;uniform float seconds;uniform float wet,rain,gust,snowCover;\n';
    sh.vertexShader =
      vars +
      sh.vertexShader.replace(
        '#include <begin_vertex>',
        `
    #include <begin_vertex>
    mat4 localWorld=modelMatrix;
    #ifdef USE_INSTANCING
    localWorld*=instanceMatrix;
    #endif
    vec4 start=localWorld*vec4(position,1.);
    ${key === 'leaf' ? 'transformed.x+=(.018+.08*gust)*sin(seconds*2.36+start.x+start.z)*(.51+position.y)+gust*.13;' : ''}
    ${exposed && key === 'rock' ? 'transformed.x+=.22*gust*sin(seconds*3.1+start.z)*(.52+position.y);' : ''}
    ${id === 16 ? 'transformed.z+=.38*sin(seconds*1.55+start.x*3.)*(.55-position.y);' : ''}
    ${id === 17 ? 'transformed.x+=.19*sin(seconds+start.y*21.)/max(.045,length(localWorld[0].xyz));transformed.y+=.23*sin(seconds*1.82+start.x*20.);' : ''}
    ${id === 18 ? 'transformed.y*=1.+.24*sin(seconds*17.+start.x*34.);' : ''}
    wp=(localWorld*vec4(transformed,1.)).xyz;
    wn=normalize(mat3(localWorld)*normal);
  `,
      );
    sh.fragmentShader =
      vars +
      `
    uniform samplerCube havenEnv;
    uniform float hasEnv;
    float grainHash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.00583))));}
    float grain(vec2 p){vec2 q=floor(p),a=fract(p);a=a*a*(3.-2.*a);return mix(mix(grainHash(q),grainHash(q+vec2(1.,0.)),a.x),mix(grainHash(q+vec2(0.,1.)),grainHash(q+1.),a.x),a.y);}
  ` +
      sh.fragmentShader.replace(
        '#include <color_fragment>',
        `
   #include <color_fragment>
   vec3 N=normalize(wn),V=normalize(cameraPosition-wp);
   vec2 uv=abs(N.y)>.6?wp.xz:(abs(N.x)>.6?wp.zy:wp.xy);
   float n=grain(uv*2.4)+.38*grain(uv*5.7);
   vec3 base=diffuseColor.rgb;
   ${
     reflective
       ? `vec3 R=reflect(-V,N);
    ${id === 15 ? 'R.xz+=.046*vec2(sin(wp.z*6.+n*1.4+seconds),sin(wp.x*7.+n*2.4-seconds*1.8));' : ''}
    float fresnel=pow(1.-abs(dot(N,V)),2.);
    vec3 reflection=mix(mix(vec3(.16,.23,.17),vec3(.76,.88,1.),smoothstep(-.2,.51,R.y)),textureCube(havenEnv,R).rgb,hasEnv);`
       : ''
   }
   ${patterns[id] || ''}
   ${id === 7 || id === 8 ? 'base=mix(base,reflection,.15+fresnel*.23);' : ''}
   ${
     id === 15
       ? `
     vec2 cells=wp.xz*3.3;
     float pulse=fract(seconds*1.68+grainHash(floor(cells)));
     float rings=length(fract(cells)-.5);
     base+=.28*rain*(1.-pulse)*(1.-smoothstep(.004,.031,abs(rings-pulse*.49)));
     base+=gust*.06*sin(wp.x*12.+wp.z*2.-seconds*4.);`
       : ''
   }
   ${
     exposed || key === 'leaf'
       ? `
     float up=smoothstep(.12,.77,N.y+.18*n);
     base=mix(base,base*.58+vec3(.032,.045,.06)*pow(1.-abs(dot(N,V)),2.),wet*(.4+.6*up));
     float frost=smoothstep(.19,.85,snowCover*1.16+.36*n-.27)*up;
     base=mix(base,vec3(.87,.926,1.)*(.91+.086*n),frost);`
       : ''
   }
   diffuseColor.rgb=base;
  `,
      );
  };
  return (mats[cacheKey] = mat);
}
