import { T, paint, random } from './geometry.js';
const loader = new T.TextureLoader();
function texture(name) {
  if (typeof document === 'undefined') return new T.Texture();
  const tex = loader.load(new URL('./assets/' + name + '.webp', import.meta.url).href);
  tex.colorSpace = T.SRGBColorSpace;
  tex.wrapT = tex.wrapS = T.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}
const granite = texture('granite'),
  slate = texture('slate'),
  ashlar = texture('ashlar'),
  grass = texture('meadow');
export function textureState() {
  return [granite, slate, ashlar, grass].filter((t) => !!t.image).length;
}
// Use the same view-dependent cutaway for the main pass and the sun's depth pass.
export const nearSlope = new T.Vector2(0, 1);
export const terrainDepth = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking });
terrainDepth.onBeforeCompile = (shader) => mapPosition(shader, true);
const varying = 'varying vec3 landPosition; varying vec3 landNormal;\n';
function mapPosition(shader, adjust) {
  if (adjust) shader.uniforms.nearSlope = { value: nearSlope };
  shader.vertexShader =
    'uniform vec2 nearSlope;\n' +
    varying +
    shader.vertexShader.replace(
      '#include <project_vertex>',
      `
  vec4 pWorld=vec4(transformed,1.);
  #ifdef USE_INSTANCING
   pWorld=instanceMatrix*pWorld;
  #endif
  landPosition=pWorld.xyz;
  landNormal=normal;
  ${
    adjust
      ? `
   // Cut away the near ridge in the direction of the player, leaving the
   // silhouette beyond the combat zone intact. Objects and ground share it.
   float facing=dot(landPosition.xz-vec2(7.,5.),nearSlope);
   float flatten=mix(1.,.216,smoothstep(-1.15,3.56,facing));
   if(pWorld.y>0.)pWorld.y*=flatten;
  `
      : ''
  }
  vec4 mvPosition=modelViewMatrix*pWorld;
  gl_Position=projectionMatrix*mvPosition;
 `,
    );
  shader.vertexShader = shader.vertexShader.replace(
    '#include <worldpos_vertex>',
    'vec4 worldPosition=modelMatrix*pWorld;',
  );
  shader.fragmentShader = varying + shader.fragmentShader;
}
export const lamplight = { value: 0 };
export const buildings = paint.clone();
buildings.onBeforeCompile = (shader) => {
  mapPosition(shader, false);
  shader.uniforms.lamplight = lamplight;
  shader.uniforms.masonry = { value: ashlar };
  shader.uniforms.shingles = { value: slate };
  shader.fragmentShader =
    'uniform sampler2D masonry,shingles; uniform float lamplight;\n' +
    shader.fragmentShader
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
 vec3 axis=abs(landNormal);
 vec2 uvStone=vec2(axis.z>axis.x?landPosition.x:landPosition.z,landPosition.y);
 if(axis.y>.86)uvStone=landPosition.xz;
 float grey=dot(diffuseColor.rgb,vec3(.3,.58,.12));
 float chroma=max(max(diffuseColor.b,diffuseColor.g),diffuseColor.r)-min(min(diffuseColor.b,diffuseColor.g),diffuseColor.r);
 float roof=smoothstep(.041,.12,chroma)*(1.-smoothstep(.17,.34,grey))*smoothstep(.11,.38,axis.y);
 float alloy=smoothstep(.72,.92,diffuseColor.r)*smoothstep(.22,.55,diffuseColor.r-diffuseColor.b);
 float slit=step(.97,diffuseColor.r)*step(.51,diffuseColor.g)*step(diffuseColor.b,.18);
 float brick=smoothstep(.15,.39,grey)*(1.-smoothstep(.13,.36,diffuseColor.r-diffuseColor.b));
 vec3 block=texture2D(masonry,uvStone*1.06).rgb;
 vec3 tile=texture2D(shingles,uvStone*1.8).rgb;
 diffuseColor.rgb*=mix(vec3(1.),.18+block*1.93,brick);
 diffuseColor.rgb*=mix(vec3(1.),vec3(.52+tile.g*6.),roof);
 diffuseColor.rgb*=.62+.38*smoothstep(.01,.46,landPosition.y);
 float relief=brick*block.g+roof*tile.g;
 totalEmissiveRadiance+=vec3(1.,.384,.054)*lamplight*slit;
 vec3 local=landPosition-vec3(0.,.46,.37);
 float pool=1./(1.+31.*dot(local,local));
 totalEmissiveRadiance+=lamplight*vec3(.53,.155,.025)*pool*brick;
 `,
      )
      .replace(
        '#include <normal_fragment_maps>',
        `
      #include <normal_fragment_maps>
      vec2 gradient=clamp(vec2(dFdx(relief),dFdy(relief)),-.125,.125);
      normal=normalize(normal-vec3(gradient,0.)*.86);
    `,
      )
      .replace(
        '#include <lights_phong_fragment>',
        `
      #include <lights_phong_fragment>
      material.specularColor=mix(vec3(.021,.024,.028),vec3(.86,.56,.19),alloy);
      material.specularShininess=mix(17.,54.,alloy);
    `,
      );
};
const crag = `
 vec3 axis=abs(normalize(landNormal));
 vec3 weights=pow(axis,vec3(4.));
 weights/=max(.001,dot(weights,vec3(1.)));
 vec3 rockTex=texture2D(granite,landPosition.xy*.38).rgb*weights.z+
  texture2D(granite,landPosition.zy*.38).rgb*weights.x+
  texture2D(granite,landPosition.xz*.38).rgb*weights.y;
 vec3 rockMicro=texture2D(granite,(landPosition.xz+landPosition.y*vec2(-.4,.6))*.914).rgb;
 vec3 grit=.116+rockTex*2.26+rockMicro*1.33;
`;
export const boulders = paint.clone();
boulders.onBeforeCompile = (shader) => {
  mapPosition(shader, true);
  shader.uniforms.granite = { value: granite };
  shader.fragmentShader =
    'uniform sampler2D granite;\n' +
    shader.fragmentShader.replace(
      '#include <color_fragment>',
      `#include <color_fragment>
 ${crag}
 diffuseColor.rgb*=grit;
 `,
    );
};
export const trees = paint.clone();
trees.onBeforeCompile = (shader) => mapPosition(shader, true);
export function valley(shader) {
  mapPosition(shader, true);
  shader.uniforms.granite = { value: granite };
  shader.uniforms.meadow = { value: grass };
  shader.vertexShader =
    'attribute vec4 strata; varying vec4 vRock;\n' +
    shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vRock=strata;');
  shader.fragmentShader =
    'varying vec4 vRock;uniform sampler2D granite,meadow;\n' +
    shader.fragmentShader.replace(
      '#include <map_fragment>',
      `#include <map_fragment>
  ${crag}
  float grass=texture2D(meadow,landPosition.xz*.45).g;
  vec3 sod=diffuseColor.rgb*(.56+grass*1.17);
  diffuseColor.rgb=mix(sod,grit,vRock.a)*vRock.rgb;
  float sunbreak=sin(landPosition.x*.78+landPosition.z*.76)+sin(landPosition.x*.91-landPosition.z*.39);
  diffuseColor.rgb*=mix(vec3(.69,.79,.87),vec3(1.13,1.095,1.),smoothstep(-1.24,1.44,sunbreak));
 `,
    );
}

// Two scroll directions share a continuous ripple field across adjacent tiles.
export const waterTime = { value: 0 };
// A small seamless linear texture keeps sampling cheap even at grazing angles.
const rng = random(526);
const noise = new T.DataTexture(
  Uint8Array.from({ length: 4096 }, () => rng() * 255),
  64,
  64,
  T.RedFormat,
);
noise.magFilter = T.LinearFilter;
noise.minFilter = T.LinearMipmapLinearFilter;
noise.generateMipmaps = true;
noise.wrapS = noise.wrapT = T.RepeatWrapping;
noise.needsUpdate = true;
export function liquid(kind) {
  const lava = kind === 'volcano';
  const mat = new T.MeshPhongMaterial({
    color: 0xffffff,
    specular: lava ? 0x341420 : 0x89bed6,
    shininess: 67,
  });
  mat.customProgramCacheKey = () => kind;
  mat.onBeforeCompile = (s) => {
    s.uniforms.clock = waterTime;
    s.uniforms.detail = { value: noise };
    s.vertexShader =
      'varying vec2 river;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n river=(modelMatrix*vec4(position,1.)).xz-vec2(7.,5.);',
      );
    s.fragmentShader =
      'uniform float clock; uniform sampler2D detail; varying vec2 river;\n' +
      s.fragmentShader
        .replace(
          '#include <color_fragment>',
          `
        vec2 p=river;
        float t=clock*.46;
        vec2 shift=vec2(t*.073,-t*.167);
        float a=texture2D(detail,p*vec2(.039,.063)+shift*.23).r;
        float b=texture2D(detail,p.yx*vec2(.137,.076)-shift.yx*.18).r;
        float swell=sin(p.x*6.+p.y*2.+t*2.8+2.*b);
        float curl=cos(p.y*10.-3.*t+swell+3.*a);
        float noise=(a-b)*.73;
        float ripple=sin(32.*p.y+curl*1.71+4.*t+noise*3.+sin(p.x*13.-t*1.9));
        float sparkle=smoothstep(.87,1.,ripple)*smoothstep(.1,.88,curl+noise);
        ${
          lava
            ? `
            float heat=sin(7.*p.x+curl+3.*a+t)+.74*cos(p.y*5.-t*1.8+swell*2.)+noise;
            float fissure=1.-smoothstep(.02,.26,abs(heat));
            vec3 crust=mix(vec3(.033,.011,.027),vec3(.31,.019,.002),smoothstep(-.59,.15,heat));
            vec3 flow=mix(vec3(.79,.038,.002),vec3(1.5,.361,.019),smoothstep(-.09,1.21,heat+noise));
            totalEmissiveRadiance=mix(crust,flow,smoothstep(-.41,.16,heat)) + fissure*vec3(1.,.61,.12);
            diffuseColor.rgb=vec3(.072,.011,.015);
          `
            : `
            float shore=${kind === 'coast' ? 'abs(p.x)-5.53' : kind === 'river' ? '0.55-abs(abs(p.x)-4.)' : '.46-abs(fract(p.x+.5)-.5)'};
            float edge=1.-smoothstep(.03,.28,shore+.053*curl+.066*noise);
            float foam=edge*smoothstep(.24,.71,noise+.35*curl+.18*ripple);
            vec3 deep=vec3(.005,.065,.128);
            vec3 shallows=vec3(.016,.274,.342);
            float shimmer=clamp(.32+.12*swell+.081*curl+.26*noise+.52*edge,0.,1.);
            diffuseColor.rgb=mix(deep,shallows,shimmer)+vec3(.63,.87,.96)*(sparkle*.65+foam*.81);
            float fresnel=pow(1.-abs(dot(normalize(vViewPosition),normalize(vNormal))),3.);
            diffuseColor.rgb+=vec3(.35,.55,.73)*fresnel;
          `
        }
      `,
        )
        .replace(
          '#include <normal_fragment_maps>',
          `
        #include <normal_fragment_maps>
        normal=normalize(normal+vec3(.084*swell+.051*noise,.067*curl,.059*ripple));
      `,
        );
  };
  return mat;
}
export const moatWater = liquid('moat');
