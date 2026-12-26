import { walker, reach, label, inDoor, openThreshold } from './walk.js';
import { walkmap, local } from './walkmap.js';
import { createClimate, weatherWindow, seekCover } from './climate.js';
import { skyArc } from './sky.js';
import { createHousehold } from './house.js';
import { landscape } from './land.js';
import {
  baseY,
  worldPiece,
  locateY,
  elevation,
  interaction,
  isLight,
  tile,
  footprint,
  insideLoop,
} from './design.js';
import { partsFor, slabGeometry } from './finishes.js';
import { surfaceMaterial } from './surfaces.js';
import { createLens, weatherFX } from './lens.js';
import * as T from './engine.js';
import { kit, deg, pi, tau, pick, tint, transform, batch, materials, discard } from './kit.js';
import { model } from './models.js';
import { room } from './plots.js';
import { animateFittings } from './fittings.js';
import { cover, sheltered, turfDetail, insidePlate } from './planting.js';
import { items as catalogue, roof, wall, floor, ground, green, planting, roofPlant } from './catalogue.js';

export const moodsNames = ['Morning', 'Afternoon', 'Sunset', 'Moonlight'];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function meadow(mats) {
  const m = new T.MeshLambertMaterial({ color: 0xffffff });
  m.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, mats.uniforms);
    shader.vertexShader =
      'varying vec3 field;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n field=(modelMatrix*vec4(position,1.)).xyz;',
      );
    shader.fragmentShader =
      `
  uniform float wet,snowCover; varying vec3 field;
  float hash(vec2 uv){return fract(52.982*fract(dot(uv,vec2(0.06711,0.00583))));}
  float noise(vec2 uv){
   vec2 p=floor(uv),s=fract(uv);s=s*s*(3.-2.*s);
   return mix(mix(hash(p),hash(p+vec2(1.,0.)),s.x),mix(hash(p+vec2(0.,1.)),hash(p+1.),s.x),s.y);
  }
  ` +
      shader.fragmentShader.replace(
        '#include <color_fragment>',
        `
  vec2 p=field.xz;
  float n=noise(p*.45)*.52+noise(p*2.)*.22+noise(p*9.)*.16+noise(p*23.)*.1;
  diffuseColor.rgb=mix(vec3(.044,.164,.035),vec3(.467,.65,.111),n); diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.35*wet),vec3(.85,.93,1.),snowCover);
  `,
      );
  };
  const g = new T.Mesh(new T.PlaneGeometry(240, 240), m);
  g.rotation.x = -pi / 2;
  g.position.y = -0.008;
  g.receiveShadow = true;
  return g;
}
function countryside(mats) {
  const k = kit(975),
    { r, box, cyl, ball, rock, cone, leafball, shadow } = k;
  // Encircling ridges stay clear of the editable 40 m lot.
  for (let a = 0; a < 94; a++) {
    const u = r() * tau,
      d = 48 + r() * 26;
    ball(
      pick([0x82aa61, 0x759c78, 0x4f876d, 0x9bb56b], r),
      Math.sin(u) * d,
      -2,
      Math.cos(u) * d,
      14 + r() * 21,
      8 + r() * 14,
      14 + r() * 19,
    );
  }
  for (let a = 0; a < 337; a++) {
    const u = a * 2.4,
      d = 21.5 / Math.max(Math.abs(Math.cos(u)), Math.abs(Math.sin(u))) + r() * 10;
    const x = Math.sin(u) * d,
      z = Math.cos(u) * d,
      h = 2.1 + r() * 5.6;
    const c = pick([0x3d7155, 0x4b8748, 0x94a53e, 0x37624c, 0x69903c, 0x83a751], r);
    cyl(0x75573c, x, h * 0.22, z, 0.33, h * 0.57, 0.34);
    if (r() > 0.55) {
      for (let j = 0; j < 4; j++)
        cone(
          tint(c, 0.62 + j * 0.18),
          x,
          h * (0.354 + j * 0.137),
          z,
          h * (0.472 - j * 0.071),
          h * 0.507,
          h * (0.472 - j * 0.071),
        );
    } else {
      for (let j = 0; j < 4; j++)
        leafball(
          tint(c, 0.69 + r() * 0.6),
          x + r() * 2 - 1,
          h * (0.51 + r() * 0.23),
          z + r() * 2 - 1,
          h * 0.49,
          h * 0.51,
          h * 0.48,
        );
    }
  }
  for (let j = 0; j < 90; j++) {
    const a = j * 2.4,
      d = 20.85 / Math.max(Math.abs(Math.sin(a)), Math.abs(Math.cos(a)));
    leafball(
      pick([0x95b944, 0x6f9838, 0x5d8c2f], r),
      Math.sin(a) * d,
      0.6,
      Math.cos(a) * d,
      3.6,
      2 + r() * 2.1,
      3.7,
    );
  }
  const backdrop = batch([{ parts: k.parts }], mats, { cast: false });
  k.parts.length = 0;
  const tufts = [];
  for (let j = 0; j < 1230; j++) {
    const x = r() * 44 - 22,
      z = r() * 44 - 22;
    const c = pick([0x85b237, 0x93b736, 0x799d2e, 0xaac247, 0xcee34a], r);
    for (let a = -1; a <= 1; a++)
      rock(c, x + a * 0.048, 0.039, z, 0.047, 0.084 + r() * 0.17, 0.038, 0, r() * pi, -a * 0.57);
    if (j % 7 === 0)
      for (let a = 0; a < 3; a++)
        rock(
          pick([0xffdb41, 0xfffae0, 0xfffcce, 0xffb6c3], r),
          x + r() * 0.3,
          0.104,
          z + r() * 0.27,
          0.095,
          0.084,
          0.083,
        );
    tufts.push({ x, z, parts: k.parts.splice(0) });
  }
  // Only update the grass when coverage changes. Test in tile-local space so
  // rotated paths, scaled floors and ponds suppress the right blades.
  let cache, grass;
  function cover(items, land, site) {
    const tiles = items.filter(
      (p) =>
        p.f === 0 &&
        p.y < 18 &&
        (floor(p.i) ||
          catalogue[p.i].suite ||
          ground(p.i) ||
          [228, 229, 232, 233, 235, 272, 273, 274, 275, 280, 281, 282, 283].includes(p.i)),
    );
    const key = JSON.stringify(tiles) + (land || '') + site;
    if (key === cache) return;
    cache = key;
    const footprints = tiles.map((p) => {
      if (p.plan) {
        const poly = footprint(p);
        return (q) => insideLoop(q, poly);
      }
      const w =
        ((catalogue[p.i].suite?.[0] / 2 ||
          { 228: 2.36, 229: 2, 232: 1.1, 235: 1.32, 273: 2.5, 275: 2.31 }[p.i] ||
          1) *
          p.w) /
          100 +
        0.18;
      const d =
        ((catalogue[p.i].suite?.[1] / 2 || { 228: 1.8, 229: 3, 232: 0.84 }[p.i] || 1) * p.d) / 100 + 0.18;
      const c = Math.cos(p.r * deg),
        s = Math.sin(p.r * deg);
      return ({ x, z }) => {
        const u = x - p.x / 100,
          v = z - p.z / 100;
        return Math.abs(u * c - v * s) < w && Math.abs(u * s + v * c) < d;
      };
    });
    discard(grass);
    grass = batch(
      tufts.filter(
        (t) =>
          !(
            [2, 4, 7, 8].includes(site) ||
            elevation(land, t.x, t.z) !== 0 ||
            tile(land, Math.round(t.x + 20), Math.round(t.z + 20)) & 15 ||
            footprints.some((inside) => inside(t))
          ),
      ),
      mats,
      { cast: false },
    );
    backdrop.add(grass);
  }
  return { backdrop, cover };
}
const vector = (x, y, z) => new T.Vector3(x, y, z);
export function createWorld(canvas) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(34, 1, 0.16, 115),
    mats = materials();
  const sun = new T.DirectionalLight(),
    sky = new T.HemisphereLight();
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 0.5, far: 67 });
  sun.shadow.normalBias = 0.028;
  sun.shadow.bias = -0.00019;
  const field = countryside(mats);
  const meadowFloor = meadow(mats),
    land = landscape(scene, mats),
    lens = createLens(renderer, scene, camera);
  scene.add(meadowFloor, field.backdrop, sun, sky, sun.target);
  const context = renderer.getContext();
  const info = context.getExtension('WEBGL_debug_renderer_info');
  const fallback =
    info && /SwiftShader|llvmpipe|software/i.test(context.getParameter(info.UNMASKED_RENDERER_WEBGL));
  lens.quality(!fallback);
  const reflection = new T.WebGLCubeRenderTarget(128);
  const probe = new T.CubeCamera(0.11, 91, reflection);
  let reflectionDirty = true,
    pose = null,
    tour = null,
    animationTime = 0,
    marks = [],
    selection,
    lastShadow = 0,
    resetSky = true;
  const climate = createClimate(),
    arc = skyArc();
  scene.add(arc.mesh);
  function reflect() {
    reflectionDirty = false;
    const mirror = plot.items.find(
      (p) => [132, 133, 2320, 2322, 2324, 2325, 2327, 2335, 2361, 2363].includes(p.i) && visible(p),
    );
    const source = mirror || plot.items.find((p) => [228, 229, 273].includes(p.i) && visible(p));
    if (!source && !plot.site && !plot.land) {
      mats.uniforms.hasEnv.value = 0;
      return;
    }
    const u = mats.uniforms;
    u.havenEnv.value = null;
    u.hasEnv.value = 0;
    const a = (source?.r || 0) * deg;
    probe.position.set(
      (source?.x || 0) / 100 + Math.sin(a) * 0.31,
      source ? locateY(plot, source) + (catalogue[source.i].suite ? 1.65 : mirror ? 0 : 0.61) : 2,
      (source?.z || 0) / 100 + Math.cos(a) * 0.31,
    );
    const hidden = [ghost, aim, grid, selection, arc.mesh].filter((o) => o?.visible);
    hidden.forEach((o) => (o.visible = false));
    const background = field.backdrop.visible;
    field.backdrop.visible = false;
    probe.update(renderer, scene);
    field.backdrop.visible = background;
    hidden.forEach((o) => (o.visible = true));
    u.havenEnv.value = reflection.texture;
    u.hasEnv.value = 1;
  }
  const skyDome = new T.Mesh(
    new T.SphereGeometry(92, 32, 24),
    new T.ShaderMaterial({
      side: T.DoubleSide,
      depthWrite: false,
      uniforms: {
        night: { value: 0 },
        time: { value: 0 },
        sunPos: { value: new T.Vector3() },
        cloud: { value: 0 },
        top: { value: new T.Color() },
        horizon: { value: new T.Color() },
      },
      vertexShader:
        'varying vec3 v; void main(){ v=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec3 v;uniform vec3 top,horizon;
   uniform float time,night,cloud;uniform vec3 sunPos;
   float hash(vec2 q){return fract(52.982*fract(dot(q,vec2(.06711,.00583))));}
   float fogNoise(vec2 uv){vec2 p=floor(uv),a=smoothstep(vec2(0.),vec2(1.),fract(uv));return mix(mix(hash(p),hash(p+vec2(1.,0.)),a.x),mix(hash(p+vec2(0.,1.)),hash(p+1.),a.x),a.y);}
   void main(){vec3 d=normalize(v);vec3 sky=mix(horizon,top,smoothstep(-.06,.45,d.y));
   vec2 uv=d.xz/max(.05,d.y+.11)*1.53+vec2(time*.013,0.);
   float f=.58*fogNoise(uv)+.26*fogNoise(uv*2.4)+.16*fogNoise(uv*6.);
   float stars=step(.9986,hash(floor(d.xy*448.)))*night;
   sky+=vec3(stars*.83)*(1.-cloud);
   sky=mix(sky,mix(vec3(1.,.985,.94),vec3(.22,.268,.34),cloud)*(1.-night*.86),smoothstep(.52-cloud*.32,.74,f)*.77*smoothstep(.006,.22,d.y));
   float a=length(d-normalize(sunPos));
   float m=length(d+normalize(sunPos));
   sky+=vec3(.75,.86,1.)*night*(1.-cloud)*(.27*pow(max(0.,1.-m),14.)+.94*(1.-smoothstep(.034,.036,m)));
   sky+=vec3(1.,.873,.569)*(1.-cloud)*(pow(max(0.,1.-a),12.)*.9+1.-smoothstep(.036,.04,a));
   gl_FragColor=vec4(sky,1.);
   #include <colorspace_fragment>
  }`,
    }),
  );
  // The far end of the property can be farther away than the skydome
  // in a tall viewport. Always paint the background before opaque geometry.
  skyDome.renderOrder = -1000;
  skyDome.material.depthTest = false;
  scene.add(skyDome);
  const grid = new T.GridHelper(40, 40, 0x46695c, 0xfff5d8);
  grid.material.transparent = true;
  grid.material.opacity = 0.52;
  grid.visible = false;
  scene.add(grid);
  const aim = new T.Mesh(
    new T.RingGeometry(0.92, 1, 64),
    new T.MeshBasicMaterial({
      color: 0xfff8aa,
      transparent: true,
      opacity: 0.97,
      side: T.DoubleSide,
      depthTest: false,
    }),
  );
  aim.rotation.x = -pi / 2;
  aim.renderOrder = 5;
  scene.add(aim);
  aim.visible = false;
  let objects,
    ghost,
    plot,
    queue = false,
    interior = false,
    level = 0,
    cut = 0,
    omitted = -1;
  const eye = vector(0, 0, 0);
  let walking = false,
    heading = 0,
    pitch = 0;
  const target = vector(0, 0, 0),
    ray = new T.Raycaster(),
    groundPlane = new T.Plane(vector(0, 1, 0), 0);
  let phi,
    theta,
    zoom,
    width,
    height,
    bottom,
    top,
    distance = 25,
    wallMask = '';
  const started = new Map();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const residents = createHousehold(scene, mats, reduced, player);
  const club = (p) => catalogue[p.i].action === 'Disco' && p.v & 1;
  const lamps = Array.from({ length: 5 }, () => {
    const l = new T.PointLight(0xffaa4d, 0, 5, 1.6);
    scene.add(l);
    return l;
  });
  const tintLight = new T.Color();
  let bulbs = [],
    bulbGlow = [];
  function collectGlows() {
    bulbGlow = [];
    for (const mesh of objects.children) {
      if (!mesh.isInstancedMesh || ![mats.halo, mats.glow].includes(mesh.material)) continue;
      for (let i = 0; i < mesh.count; i++) {
        const p = plot.items[mesh.userData.ids[i]];
        if (!p || !isLight(p.i) || p.l != null || [111, 250, 277].includes(p.i)) continue;
        const color = new T.Color();
        mesh.getColorAt(i, color);
        bulbGlow.push({
          mesh,
          i,
          color,
          halo: mesh.material === mats.halo,
          outside: [117, 253, 254].includes(p.i),
        });
      }
    }
  }

  const litFrom = vector(0, 0, 0);
  function chooseLamps() {
    if (walking) litFrom.copy(eye);
    const priority = (p) =>
      (walking
        ? Math.hypot(eye.x - p.x / 100, eye.z - p.z / 100)
        : interior === [117, 250, 253, 254].includes(p.i)
          ? 2
          : 0) - (club(p) ? 6 : p.l != null ? 4 : 0);
    bulbs = plot.items
      .filter((p) => ((isLight(p.i) && p.l !== 0) || club(p)) && visible(p))
      .sort((a, b) => priority(a) - priority(b))
      .slice(0, lamps.length);
    lamps.forEach((l, j) => {
      const p = bulbs[j];
      l.userData.club = p && club(p);
      if (!p) {
        l.intensity = 0;
        return;
      }
      l.position.set(
        p.x / 100,
        locateY(plot, p) + ([115, 116, 117].includes(p.i) ? 0.1 : p.i === 111 ? 0.62 : 1.14),
        p.z / 100 + 0.32,
      );
      l.color.set(club(p) ? 0xc553ff : p.c >= 0 ? p.c : 0xffaa4d);
    });
  }
  function fogRange() {
    const density = climate.state?.fog || 0;
    scene.fog.near = walking ? 12 - 9 * density : distance + 3 - 5 * density;
    scene.fog.far = walking
      ? 67 - 46 * density
      : distance + (plot.site ? 85 : 50) * (1 - density) + density * 16;
  }
  function lighting(select = true) {
    if (select) chooseLamps();
    const w = climate.state;
    const { day, night, gold, cloud, angle, altitude } = w;
    const flash = reduced ? 0 : w.flash;
    const uniforms = skyDome.material.uniforms;
    const blend = (target, dark, bright, warm) =>
      target.set(dark).lerp(tintLight.set(bright), day).lerp(tintLight.set(warm), gold);
    const overcast = (target, color) =>
      target
        .lerp(tintLight.set(color).multiplyScalar(0.16 + 0.84 * day), cloud * 0.93)
        .multiplyScalar(1 + flash * 0.73);
    overcast(blend(uniforms.top.value, 0x162445, 0x77bfea, w.minute < 720 ? 0xf0acb2 : 0xbc719c), 0x536883);
    overcast(
      blend(uniforms.horizon.value, 0x374b73, 0xffefd3, w.minute < 720 ? 0xffc78f : 0xff9755),
      0xa7b9ca,
    );
    uniforms.cloud.value = cloud;
    uniforms.night.value = night;
    scene.fog ??= new T.Fog(0xffffff);
    scene.fog.color.copy(uniforms.horizon.value);
    fogRange();
    // Cross-fade the sky and the moon while keeping the shadow camera above the lot.
    sun.position
      .set(-Math.cos(angle) * (2 * day - 1), Math.max(0.135, Math.abs(altitude)), 0.39)
      .setLength(32);
    uniforms.sunPos.value.set(-Math.cos(angle), altitude, 0.39);
    blend(sun.color, 0x95bbff, 0xffeac9, 0xffa54d).lerp(tintLight.set(0xdbeaff), cloud * 0.77);
    sun.intensity = (0.72 + day * 1.94 + gold * 0.61) * (1 - 0.77 * cloud) + flash * 1.55;
    blend(sky.color, 0x94b6fb, 0xe7f2ff, 0xffc9c2).lerp(tintLight.set(0xb2c8e3), cloud * 0.65);
    blend(sky.groundColor, 0x6466af, 0xffcfbc, 0xf68e79);
    sky.intensity =
      (0.71 + day * 0.91 + gold * 0.23) * (1 - 0.23 * cloud) + (interior ? 0.44 : 0) + flash * 0.52;
    mats.uniforms.wet.value = w.wet;
    mats.uniforms.rain.value = w.rain;
    mats.uniforms.snowCover.value = w.snow;
    mats.uniforms.gust.value = reduced ? 0 : w.wind;
    const hush =
      w.minute < 720
        ? 1 - Math.min(1, Math.max(0, (w.minute - 314) / 58))
        : Math.min(1, Math.max(0, (w.minute - 1310) / 74));
    const glow = w.lamps * (1 - 0.72 * hush);
    mats.glass.emissive.set(0xffac57).multiplyScalar(0.04 + 0.81 * glow);
    for (const key in mats)
      if (key.endsWith('-14')) mats[key].emissive.set(0xffb45c).multiplyScalar(0.026 + glow * 1.23);
    for (const { mesh, i, color, halo, outside } of bulbGlow) {
      const t = outside ? w.lamps : glow;
      mesh.setColorAt(i, tintLight.copy(color).multiplyScalar(halo ? t : 0.46 + 0.54 * t));
      mesh.instanceColor.needsUpdate = true;
    }
    bulbs.forEach((p, i) => {
      const outdoor = [117, 250, 253, 254, 277].includes(p.i);
      const fire = [111, 250, 277].includes(p.i);
      const intensity = fire ? 6 : outdoor ? 8 * w.lamps : 9.5 * glow;
      lamps[i].intensity = club(p) ? 9 : p.l != null ? (12 * p.l) / 100 : intensity;
    });
  }
  function draw() {
    queue = false;
    if (reflectionDirty && camera.position.length() > 0) reflect();
    land.frame(camera, walking || (tour && marks.length >= 2));
    arc.update(camera, walking ? 32 : distance + 8, climate.state, interior && !walking, reduced);
    lens.draw();
  }
  function projectLight(x, y, z) {
    const v = vector(x, y, z).project(camera);
    if (v.z < 0 || v.z > 1 || Math.abs(v.x) > 1.1 || Math.abs(v.y) > 1.1) return null;
    return [((v.x + 1) * width) / 2, ((1 - v.y) * height) / 2];
  }
  const atmosphere = { sources: [] };
  function motes(ctx, t) {
    const dark = climate.state.night > 0.5;
    const draw = (at, r, c, opacity, flat = 1) => {
      if (!at) return;
      ctx.fillStyle = c;
      ctx.globalAlpha = opacity;
      ctx.beginPath();
      ctx.ellipse(...at, r, r * flat, 0, 0, 2 * pi);
      ctx.fill();
    };
    if (!interior && !walking)
      for (const p of atmosphere.sources) {
        const x = p.x / 100,
          z = p.z / 100,
          y = locateY(plot, p);
        const unit = height / distance;
        if (p.i === 40) {
          for (let j = 0; j < 8; j++) {
            const a = (t * 0.18 + j * 0.125) % 1;
            draw(
              projectLight(
                x + 0.2 + a * a * (1.33 + climate.state.wind * 6),
                y + (3.31 * p.h) / 100 + a * 2.74,
                z,
              ),
              (0.18 + a * 0.53) * unit,
              '#fffcf6',
              0.16 * (1 - a),
            );
          }
        } else if (p.i === 160 || p.i === 170) {
          for (let j = 0; j < 21; j++) {
            const a = (t * 0.09 + j * 0.147) % 1,
              u = j * 35.67;
            draw(
              projectLight(
                x + ((Math.cos(u) * 2 + a + Math.sin(t + u) * 0.31) * p.w) / 100,
                y + ((0.012 + (1 - a) * 3.71) * p.h) / 100,
                z + Math.sin(u) * 2.3,
              ),
              unit * 0.085,
              p.i === 160 ? '#ffd5da' : '#ffffed',
              Math.sin(a * pi) * 0.85,
              0.62,
            );
          }
        } else {
          for (let j = 0; j < 16; j++) {
            const a = (Math.sin(t * 2.06 + j * 17.37) + 1) / 2;
            const b = projectLight(
              x + (Math.cos(j * 7.91) * 1.42 * p.w) / 100,
              y + (p.i === 235 ? 0.84 : 0.09),
              z + (Math.sin(j * 0.61) * 0.84 * p.d) / 100,
            );
            draw(b, 0.16 * unit, '#fff9ce', a * 0.66, 0.17);
            if (a > 0.89) draw(b, 0.026 * unit, '#fff9ce', (a - 0.89) * 7, 4);
          }
        }
      }
    if (dark && climate.state.cloud < 0.42 && !walking && !interior)
      for (let j = 0; j < 41; j++) {
        const u = j * 6.59,
          a = (Math.sin(t * 1.39 + u) + 1) / 2;
        const at = projectLight(
          8 * Math.cos(u) + Math.sin(t * 0.31 + u),
          1.01 + Math.sin(t * 0.46 - u),
          4 + Math.sin(u * 43) * 4.8,
        );
        draw(at, 6, '#fff77b', a * 0.124);
        draw(at, 1.48, '#fff4a9', a);
      }
  }
  function render(shadows = false) {
    if (shadows) renderer.shadowMap.needsUpdate = true;
    if (!queue) {
      queue = true;
      requestAnimationFrame(draw);
    }
  }
  let platforms = [];
  function visible(p) {
    if (!interior || walking) return true;
    if (p.f > level || roof(p.i) || roofPlant(p)) return false;
    if (p.f === level) {
      if (wall(p.i)) {
        const a = p.r * deg;
        if (cut === 2 || (cut === 0 && Math.cos(theta - a) > 0.18)) return false;
      }
      if ([41, 117, 39].includes(p.i) && cut !== 1) return false;
    }
    if (p.f === 0 && p.i >= 160 && p.i < 172 && !platforms.some((q) => q.f === p.f && insidePlate(q, p)))
      return false;
    if (level > p.f && p.i >= 160 && p.i < 256) return false;
    return true;
  }
  function rebuild() {
    discard(objects);
    const cellar = walking ? feet.f === -1 : interior && level === -1;
    land.base(plot, cellar);
    field.backdrop.visible = !plot.site && !cellar;
    meadowFloor.visible = !plot.site && !cellar;
    meadowFloor.position.y = -0.19;
    if (plot.land || plot.items.some((p) => p.f < 0)) meadowFloor.position.y = -6.33;
    if (!plot.site) field.cover(plot.items, plot.land, plot.site);
    platforms = plot.items.filter((q) => floor(q.i) || [46, 259, 260].includes(q.i));
    const covers = plot.items.filter(cover);
    const slabs = [];
    const rows = [];
    plot.items.forEach((p, index) => {
      if (index === omitted) return;
      if (visible(p)) {
        const protectedBed = (planting(p.i) || green(p)) && sheltered(plot, p, covers);
        let parts = partsFor(weatherWindow(p, climate.state.kind), plot.season, protectedBed);
        if (green(p))
          rows.push({
            parts: turfDetail(p, kit(p.i), !protectedBed),
            transform: transform(worldPiece(plot, p)),
            index,
          });
        if (p.plan) {
          const geom = slabGeometry(p),
            part = parts[0],
            material = surfaceMaterial(mats, part.key, part.surface, part.exposed).clone();
          const original = surfaceMaterial(mats, part.key, part.surface, part.exposed);
          material.onBeforeCompile = original.onBeforeCompile;
          material.customProgramCacheKey = original.customProgramCacheKey;
          material.color.set(part.c);
          const slab = new T.Mesh(geom, material);
          slab.matrixAutoUpdate = false;
          slab.matrix.copy(transform(worldPiece(plot, p)));
          slab.matrixWorldNeedsUpdate = true;
          slab.userData = { id: index, temporary: true, owned: true };
          slab.receiveShadow = slab.castShadow = true;
          slabs.push(slab);
          return;
        }
        if (plot.items.length > 400 && parts.length > 90) {
          // A forest of up to 1,200 individual trees should still fit a phone.
          const limit = plot.items.length > 800 ? 3 : 2;
          parts = parts.filter(
            ({ key }, j) => key !== 'bud' && (key !== 'rock' || (j % limit === 0 && p.i >= 172)),
          );
        }
        rows.push({ parts, transform: transform(worldPiece(plot, p)), index });
      } else if (interior && wall(p.i) && p.f === level && p.i < 16 && p.i !== 7) {
        rows.push({ parts: model(0, p.c), transform: transform(worldPiece(plot, { ...p, h: 9 })), index });
      }
    });
    objects = batch(rows, mats);
    collectGlows();
    started.clear();
    animateFittings(objects, animationTime);
    for (const slab of slabs) objects.add(slab);
    scene.add(objects);
    residents.rebuild(plot, objects, visible, (a) =>
      walking
        ? a.pet || a.f !== player().f || Math.hypot(a.x - eye.x, a.z - eye.z) > 0.32
        : !interior
          ? a.f >= 0
          : a.f === level,
    );
    reflectionDirty = true;
    atmosphere.sources = plot.items
      .filter(
        (p) =>
          [40, 160, 170, 228, 229, 232, 235].includes(p.i) && (!planting(p.i) || !sheltered(plot, p, covers)),
      )
      .slice(0, 32);
    wallMask = mask();
    lighting();
    render(true);
  }
  function mask() {
    return interior && cut === 0
      ? plot.items
          .filter((p) => wall(p.i))
          .map((p) => +visible(p))
          .join('')
      : '';
  }
  function center() {
    phi = interior ? 1.145 : plot?.site ? 0.276 : 0.397;
    theta = interior ? 0.27 : 0.417;
    zoom = 1;
    target.set(0, baseY(plot, level) + (interior ? 0.96 : 1.86), interior ? 0 : 1.65);
    updateCamera();
  }
  function walkCamera() {
    camera.position.copy(eye);
    camera.fov = clamp(66 + lens.view.focal - 34, 25, 100);
    camera.near = 0.06;
    camera.aspect = width / height;
    camera.clearViewOffset();
    camera.rotation.set(pitch, heading, 0, 'YXZ');
    camera.updateMatrixWorld();
    skyDome.position.copy(camera.position);
    skyDome.scale.setScalar(Math.max(1, (camera.near + 10) / 92));
    fogRange();
    render();
  }
  let navigation, feet, standing, climb, cabin;
  function mapWalk() {
    navigation = walker(residents.life.map || walkmap(plot), residents.held);
  }
  function relocate(q) {
    const cellarChanged = (feet.f === -1) !== (q.f === -1);
    feet = q;
    if (cellarChanged) rebuild();
    eye.set(q.x, q.y + 1.61, q.z);
    lighting();
    walkCamera();
  }
  function walk(on) {
    pose = standing = climb = cabin = tour = null;
    if (on) {
      mapWalk();
      feet = navigation.start(target, level, interior);
      if (!feet) return false;
      heading = feet.heading ?? 0;
      pitch = interior ? -0.26 : -0.14;
      eye.set(feet.x, feet.y + 1.61, feet.z);
    } else navigation = feet = null;
    walking = on;
    if (fallback) resize(bottom, top);
    rebuild();
    updateCamera();
    return true;
  }
  function stand() {
    if (!pose) return;
    pose = null;
    pitch = -0.18;
    relocate(standing);
    standing = null;
  }
  function stride(side, forward) {
    if (!walking || climb || cabin != null) return 0;
    const dx = side * Math.cos(heading) - forward * Math.sin(heading);
    const dz = -side * Math.sin(heading) - forward * Math.cos(heading);
    if (pose?.kind === 'Swim') {
      const x = eye.x + dx,
        z = eye.z + dz;
      const c = Math.cos(pose.r),
        s = Math.sin(pose.r);
      if (
        Math.abs((x - pose.x) * c - (z - pose.z) * s) < pose.w &&
        Math.abs((z - pose.z) * c + (x - pose.x) * s) < pose.d
      ) {
        eye.x = x;
        eye.z = z;
        walkCamera();
      }
      return 0;
    }
    stand();
    const next = navigation.move(feet, dx, dz);
    const moved = Math.hypot(feet.x - next.x, feet.z - next.z);
    if (moved) {
      feet = next;
      eye.x = feet.x;
      eye.z = feet.z;
      walkCamera();
    }
    return moved;
  }
  function takeStairs({ stair, up }) {
    const path = up
      ? [stair.from, ...stair.path, stair.to]
      : [stair.to, ...stair.path.slice().reverse(), stair.from];
    climb = { points: [feet, ...path], elapsed: 0 };
    pitch = -0.12;
    if (reduced) advance(2);
  }
  function advance(dt) {
    if (climb) {
      const { points } = climb;
      climb.elapsed += dt;
      const t = Math.min(1, climb.elapsed / 1.85) * (points.length - 1),
        i = Math.floor(t);
      if (i >= points.length - 1) {
        climb = null;
        relocate(points.at(-1));
      } else {
        const a = points[i],
          b = points[i + 1];
        eye.set(a.x + (b.x - a.x) * (t - i), 1.61 + a.y + (b.y - a.y) * (t - i), a.z + (b.z - a.z) * (t - i));
        walkCamera();
      }
    } else if (!pose && cabin == null && Math.abs(eye.y - 1.61 - feet.y) > 0.0001) {
      eye.y += (feet.y + 1.61 - eye.y) * (reduced ? 1 : 1 - Math.exp(-dt * 19));
      walkCamera();
    }
  }
  function player() {
    if (!walking) return null;
    return {
      x: eye.x,
      y: eye.y,
      z: eye.z,
      f: pose?.f ?? feet.f,
      heading,
      pitch,
      pose: pose?.kind,
      stairs: !!climb,
      cabin,
    };
  }
  function focusAt(x = width / 2, y = height / 2) {
    if (!walking || climb) return;
    if (cabin != null) return { id: cabin, label: 'Ride elevator', name: 'Build a landing to exit here' };
    const q = player();
    ray.far = reach;
    const h = hit(x, y);
    let nearest = h?.distance ?? reach;
    ray.far = nearest;
    const actor = residents.hit(ray);
    ray.far = Infinity;
    if (actor) {
      const a = residents.life.actors[actor.person];
      return { person: a.id, label: a.pet ? 'Pet' : 'Say hello', name: a.person.name, pet: a.pet };
    }
    let id = h?.id;
    // An open door's panel swings clear of the crosshair. The empty part
    // of the frame also acts as a handle, but never through a solid object.
    for (const door of navigation.map.doors) {
      const { p } = door;
      if (p.f !== q.f || !(p.v & 1)) continue;
      const d = openThreshold(p, ray.ray, nearest);
      if (d && !inDoor(p, q)) {
        const y = eye.y + d * ray.ray.direction.y - locateY(plot, p);
        if (y > 0 && y < 0.023 * p.h) {
          id = door.id;
          nearest = d;
        }
      }
    }
    if (id != null) {
      const p = plot.items[id];
      const action = label(p);
      if (action && !(['Sit', 'Lie down', 'Swim', 'Watch fish', 'Enjoy view'].includes(action) && pose)) {
        return {
          id,
          label: action,
          name: catalogue[p.i].name,
          blocked: p.v & 1 && interaction(p.i) === 'Door' && inDoor(p, q),
        };
      }
    }
    if (!pose) return navigation.landing(feet, id);
  }
  function updateCamera() {
    if (walking) return walkCamera();
    const tall = Math.max(140, height - top - bottom),
      fit = Math.max(1, (((interior ? 14.9 : 21.35) / width) * tall) / (interior ? 10.8 : 13.45));
    distance =
      (((interior ? 10.8 : 13.45) * fit * height) / tall / (2 * Math.tan(17 * deg)) / zoom) *
      (height <= 550 ? 0.84 : 1);
    camera.fov = lens.view.focal;
    camera.near = Math.max(0.1, distance * 0.08);
    camera.far = distance + 96;
    camera.aspect = width / height;
    camera.setViewOffset(width, height, 0, (bottom - top) / 2, width, height);
    camera.position
      .set(Math.sin(theta) * Math.cos(phi), Math.sin(phi), Math.cos(theta) * Math.cos(phi))
      .multiplyScalar(distance)
      .add(target);
    camera.lookAt(target);
    camera.updateMatrixWorld();
    skyDome.position.copy(camera.position);
    skyDome.scale.setScalar(Math.max(1, (camera.near + 10) / 92));
    if (scene.fog) fogRange();
    if (plot && wallMask !== mask()) rebuild();
    render();
  }
  function resize(b = 0, t = 0) {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    bottom = b;
    top = t;
    renderer.setPixelRatio(
      Math.min(
        devicePixelRatio,
        1.65,
        Math.sqrt((walking && fallback ? 310000 : 2900000) / (width * height)),
      ),
    );
    renderer.setSize(width, height, false);
    if (plot) updateCamera();
  }
  function pointRay(x, y) {
    ray.setFromCamera({ x: (x / width) * 2 - 1, y: 1 - (y / height) * 2 }, camera);
  }
  function hit(x, y, exclude = -1, accept) {
    pointRay(x, y);
    const hits = ray.intersectObjects(
      objects.children.filter((m) => !m.userData.soft),
      false,
    );
    for (const h of hits) {
      const id = h.object.userData.id ?? h.object.userData.ids[h.instanceId];
      if (
        id !== exclude &&
        (!accept || accept(plot.items[id])) &&
        (!interior || walking || plot.items[id].f === level)
      )
        return {
          id,
          distance: h.distance,
          y: h.point.y,
          point: h.point,
          part: h.object.userData.parts?.[h.instanceId] ?? 0,
        };
    }
  }
  function project(x, y, height = baseY(plot, level)) {
    pointRay(x, y);
    groundPlane.constant = -height;
    return ray.ray.intersectPlane(groundPlane, vector(0, 0, 0));
  }
  function select(id) {
    const p = plot.items[id];
    aim.visible = !!p;
    if (p) {
      aim.scale.setScalar(
        ((wall(p.i) || floor(p.i) || ground(p.i) ? 1.29 : 0.76) * Math.max(p.w, p.d)) / 100,
      );
      aim.position.set(p.x / 100, locateY(plot, p) + 0.124, p.z / 100);
    }
    render();
  }
  function preview(p, style = -1) {
    if (!p) {
      if (ghost) {
        discard(ghost);
        ghost = null;
        render();
      }
      return;
    }
    const key = JSON.stringify([p.i, p.c, p.m, p.detail, p.v, style]);
    if (ghost?.name !== key) {
      discard(ghost);
      const pieces =
        style < 0
          ? [{ parts: partsFor(p) }]
          : room(0, 0, style).map((q) => ({
              parts: model(q.i),
              transform: transform({ ...q, y: q.y - 300 }),
            }));
      ghost = batch(pieces, mats, { cast: false, preview: true });
      ghost.name = key;
      scene.add(ghost);
    }
    ghost.matrixAutoUpdate = false;
    ghost.matrix.copy(transform(worldPiece(plot, p)));
    ghost.matrixWorldNeedsUpdate = true;
    render();
  }
  function pan(dx, dy) {
    if (walking) return;
    const unit = (distance * 0.612) / height;
    target.x = clamp(target.x + (-dx * Math.cos(theta) - dy * Math.sin(theta)) * unit, -20, 20);
    target.z = clamp(target.z + (dx * Math.sin(theta) - dy * Math.cos(theta)) * unit, -20, 20);
    updateCamera();
  }
  function setView(inside, f = 0, style = 0, reset = true) {
    interior = inside;
    level = f;
    cut = style;
    if (reset) center();
    grid.position.y = baseY(plot, level) + 0.098;
    rebuild();
  }
  function experience(index) {
    const p = plot.items[index],
      kind = interaction(p.i);
    const r = p.r * deg;
    if (!walking && !walk(true)) return false;
    climb = cabin = null;
    if (kind === 'Ride elevator') {
      pose = standing = null;
      heading = r + pi;
      pitch = -0.15;
      const landing = navigation.safe(local(p, 0, 1.39), 0.8);
      if (!landing) cabin = index;
      relocate(landing || { ...local(p), y: locateY(plot, p) + 0.1 });
      return true;
    }
    const nearby = feet.f === p.f && Math.hypot(feet.x - p.x / 100, feet.z - p.z / 100) < 4.5;
    standing = nearby ? feet : navigation.safe(local(p, 0, 1), 5) || feet;
    const height = locateY(plot, p),
      seat = kind === 'Sit',
      lie = kind === 'Lie down',
      swim = kind === 'Swim',
      fish = kind === 'Watch fish';
    const offset = p.i === 2363 ? 2 : fish ? 1 : lie ? -0.53 : seat ? 0.13 : 0;
    const y =
      height +
      ((swim ? 0.47 : lie ? 0.86 : seat ? 1.17 : p.i === 2363 ? 1.4 : fish ? 0.38 : 1.54) * p.h) / 100;
    eye.set(p.x / 100 + Math.sin(r) * offset, y, p.z / 100 + Math.cos(r) * offset);
    heading = r + (fish ? 0 : pi);
    pitch = lie ? 0.46 : fish ? 0 : -0.1;
    const pool = p.i === 229 ? [1.78, 2.8] : p.i === 273 ? [2.14, 1.13] : [0.78, 0.65];
    pose = { kind, x: eye.x, y, z: eye.z, f: p.f, r, w: (pool[0] * p.w) / 100, d: (pool[1] * p.d) / 100 };
    lighting();
    walkCamera();
  }
  function cameraMark() {
    return {
      eye: camera.position.clone(),
      aim: camera
        .getWorldDirection(vector(0, 0, 0))
        .multiplyScalar(walking ? 3 : distance)
        .add(camera.position),
      fov: camera.fov,
    };
  }
  function animate(t, dt) {
    const before = climate.state.kind;
    const w = climate.tick(dt);
    if (seekCover(before) !== seekCover(w.kind) && plot.items.some((p) => p.i >= 8 && p.i < 16 && p.v & 1))
      rebuild();
    animationTime = reduced ? 0 : w.elapsed;
    if (!reduced) {
      animateFittings(objects, t, started);
      for (const l of lamps)
        if (l.userData.club) l.color.setHSL(0.65 + 0.21 * Math.sin(t * 1.65), 0.91, 0.62);
    }
    mats.uniforms.seconds.value = animationTime;
    skyDome.material.uniforms.time.value = reduced ? 0 : w.drift * 3;
    lighting(walking && litFrom.distanceToSquared(eye) > 0.64);
    if (w.elapsed < lastShadow) lastShadow = 0;
    if (w.pace && w.elapsed - lastShadow > (fallback ? 2 : 0.7)) {
      renderer.shadowMap.needsUpdate = true;
      lastShadow = w.elapsed;
    }
    residents.tick(dt, w.minute, w.kind);
    if (tour) {
      tour.elapsed += dt;
      const phase = tour.elapsed / tour.duration;
      if (phase >= 1) {
        setTour(0);
        return false;
      }
      if (marks.length >= 2) {
        const q = phase * (marks.length - 1),
          i = Math.floor(q),
          u = q - i,
          f = u * u * (3 - 2 * u),
          a = marks[i],
          b = marks[i + 1];
        camera.position.lerpVectors(a.eye, b.eye, f);
        camera.lookAt(a.aim.clone().lerp(b.aim, f));
        camera.fov = a.fov + (b.fov - a.fov) * f;
        camera.near = 0.06;
        camera.updateProjectionMatrix();
        camera.updateMatrixWorld();
        skyDome.position.copy(camera.position);
        skyDome.scale.setScalar(Math.max(1, (camera.near + 10) / 92));
      } else {
        theta = tour.start + phase * tau;
        phi = Math.min(1.566, tour.phi + 0.21 * Math.sin(phase * tau) ** 2);
        zoom = tour.zoom * (1 + 0.21 * Math.sin(phase * pi));
        updateCamera();
      }
    } else if (!reduced && walking && pose?.kind === 'Swim') {
      eye.y = pose.y + 0.049 * Math.sin(t * 1.7);
      walkCamera();
    }
    render();
    return !!tour;
  }
  function indoors() {
    if (!walking) return interior;
    const f = pose?.f ?? feet.f;
    if (f < 0) return true;
    const map = navigation.map;
    return !!map.indoor[map.toCell({ x: eye.x, z: eye.z, f })];
  }
  function weather(ctx) {
    if (reduced) return;
    const f = walking ? player().f : level;
    const windows =
      walking || interior
        ? plot.items
            .filter((p) => p.i >= 8 && p.i < 16 && p.f === f)
            .map((p) => projectLight(p.x / 100, locateY(plot, p) + 2, p.z / 100))
            .filter(Boolean)
            .slice(0, 6)
        : [];
    const dir = skyDome.material.uniforms.sunPos.value.clone().setLength(64).add(camera.position);
    weatherFX(
      ctx,
      animationTime,
      climate.state,
      walking,
      windows,
      indoors(),
      projectLight(dir.x, dir.y, dir.z),
    );
  }
  function capture(size = 0, format = 'image/png', effects = true) {
    const ratio = renderer.getPixelRatio();
    try {
      if (size) renderer.setPixelRatio(Math.min(size / width, 4096 / Math.max(width, height)));
      else if (walking && fallback && format === 'image/png')
        renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65, Math.sqrt(2900000 / (width * height))));
      if (format === 'image/png') lens.quality(true);
      draw();
      const picture = document.createElement('canvas');
      picture.width = canvas.width;
      picture.height = canvas.height;
      const ctx = picture.getContext('2d');
      ctx.drawImage(canvas, 0, 0);
      if (effects) {
        weather(ctx, animationTime);
        ctx.scale(picture.width / width, picture.height / height);
        motes(ctx, animationTime);
      }
      return picture.toDataURL(format, 0.88);
    } finally {
      lens.quality(!fallback);
      if (renderer.getPixelRatio() !== ratio) {
        renderer.setPixelRatio(ratio);
        render();
      }
    }
  }
  function markSet(ids) {
    discard(selection);
    selection = null;
    if (ids.length) {
      const k = kit(887);
      for (const id of ids) {
        const p = plot.items[id];
        if (!p) continue;
        k.add('ring', 0xffc454, p.x / 100, locateY(plot, p) + 0.183, p.z / 100, 0.99, 0.99, 0.71, pi / 2);
      }
      selection = batch([{ parts: k.parts }], mats, { cast: false });
      scene.add(selection);
    }
    render();
  }
  function setTour(duration) {
    if (duration) {
      tour = { elapsed: 0, duration, start: theta, phi, zoom };
    } else {
      if (tour) {
        theta = tour.start;
        phi = tour.phi;
        zoom = tour.zoom;
      }
      tour = null;
      updateCamera();
    }
  }
  return {
    animate,
    get household() {
      return residents.life.status();
    },
    get population() {
      return residents.life.actors.length;
    },
    get indoors() {
      return indoors();
    },
    get climate() {
      return climate.state;
    },
    get illumination() {
      return lamps.map((l) => l.intensity);
    },
    watch(id, reset) {
      const a = residents.life.actors[id];
      if (!a || a.hidden) return;
      if (reset) {
        theta = a.yaw + 0.42;
        phi = 0.48;
        zoom = a.pet ? 5.5 : 2.75;
      }
      const low = a.job?.lying || a.job?.far || a.job?.kind === 'spa';
      const standing = a.person.kind === 2 ? 0.71 : 1;
      const height = a.pet
        ? 0.32
        : standing + ((low ? 0.32 : a.job?.sit ? 0.53 : standing) - standing) * a.blend;
      target.set(a.x, a.y + height, a.z);
      updateCamera();
    },
    weather,
    experience,
    markSet,
    setTour,
    fallback,
    mark() {
      marks.push(cameraMark());
      return marks.length;
    },
    clearMarks() {
      marks = [];
    },
    get marks() {
      return marks.length;
    },
    get touring() {
      return !!tour;
    },
    lens: lens.view,
    refresh: updateCamera,
    resetAnimation() {
      resetSky = true;
    },
    screen(x, y, z) {
      return projectLight(x, y, z);
    },
    terrain(x, y) {
      pointRay(x, y);
      return ray.intersectObject(land.ground)[0]?.point || project(x, y, 0);
    },
    capture,
    motes,
    walk,
    stand,
    advance,
    focusAt,
    takeStairs,
    player,
    greet: (id, kind) => residents.greet(id, player(), kind),
    playFixture(id) {
      if (reduced) return;
      started.set(id, performance.now() * 0.001);
      animateFittings(objects, performance.now() * 0.001, started);
      render(true);
    },
    stride,
    resize,
    center,
    horizon() {
      if (walking || interior) return;
      phi = plot.site === 1 ? 0.351 : 0.269;
      zoom = 0.84;
      updateCamera();
    },
    select,
    preview,
    hit,
    project,
    pan,
    setView,
    setPlot(p) {
      climate.install(p, resetSky);
      if (resetSky) lastShadow = 0;
      resetSky = false;
      residents.update(p);
      plot = p;
      if (walking) mapWalk();
      omitted = -1;
      rebuild();
      select(-1);
    },
    omit(id) {
      if (id !== omitted) {
        omitted = id;
        rebuild();
      }
    },
    orbit(dx, dy) {
      if (walking) {
        heading -= dx * 0.006;
        pitch = clamp(pitch - dy * 0.006, -1.44, 1.44);
        walkCamera();
        return;
      }
      theta -= dx * 0.007;
      phi = clamp(phi + dy * 0.006, 0.056, 1.566);
      updateCamera();
    },
    zoom(f) {
      if (walking) return;
      zoom = clamp(zoom * f, 0.4, 7.5);
      updateCamera();
    },
    overhead() {
      phi = 1.566;
      theta = 0;
      updateCamera();
    },
    frameSuite(p) {
      const [w, d] = catalogue[p.i].suite;
      zoom = Math.min(zoom, Math.max(0.42, (interior ? 9 : 11) / Math.max(w, d)));
      updateCamera();
    },
    focus(p) {
      target.set(p.x / 100, locateY(plot, p) + 0.81, p.z / 100);
      const suite = catalogue[p.i].suite;
      if (suite) {
        theta = p.r * deg + 0.29;
        phi = suite[1] > 10 ? 0.92 : 0.64;
        const span = Math.max(suite[0] * p.w, suite[1] * p.d) / 100;
        zoom = clamp((interior ? 8 : 9.25) / span, 0.4, 2.25);
      } else zoom = 2.25;
      updateCamera();
    },
    grid(on) {
      grid.visible = on;
      render();
    },

    get angle() {
      return theta;
    },
    get stats() {
      return renderer.info.render;
    },
    get width() {
      return width;
    },
    get height() {
      return height;
    },
  };
}
