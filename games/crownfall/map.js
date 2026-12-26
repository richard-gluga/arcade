import { backdrop } from './backdrop.js';
import { textureState, nearSlope, waterTime, lamplight } from './surfaces.js';
import { T, group, vector, release, clamp } from './geometry.js';
import { landscape } from './landscape.js';
import { view } from './camera.js';
import { figure, sizeOf } from './figures.js';
import { formation, pose, swing } from './formation.js';
import { castle, heights, wind } from './architecture.js';
import { effects } from './effects.js';
import { livery } from './art.js';
import { buildable, col, row, maximum } from './contract.js';
import { stats, foes, canPlace, rallyPoint, trails } from './siege.js';
import { weather, village } from './realm.js';

function sky(scene) {
  const sphere = new T.Mesh(
    new T.SphereGeometry(93, 32, 20),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms: {
        haze: { value: new T.Color() },
        zenith: { value: new T.Color() },
        sunlight: { value: new T.Color() },
      },
      vertexShader:
        'varying vec3 point; void main(){point=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 point; uniform vec3 haze; uniform vec3 zenith;
    uniform vec3 sunlight;
    void main(){
     vec3 ray=normalize(point);
     float k=clamp(ray.y*2.4,0.,1.);
     float sun=max(.0,dot(ray,normalize(vec3(-.67,.164,-.74))));
     vec3 skyColor=mix(haze,zenith,k);
     gl_FragColor=vec4(skyColor+sunlight*(pow(sun,31.)*.65+pow(sun,281.)*.55+smoothstep(.9993,.9996,sun)),1.);
    #include <colorspace_fragment>
    }`,
    }),
  );
  sphere.layers.set(1);
  scene.add(sphere);
  return sphere;
}
function lights(scene, low) {
  const sun = new T.DirectionalLight(0xffe1ae, 2.49);
  sun.position.set(-5, 9, 4);
  sun.target.position.set(7, 0, 5);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 10, bottom: -10, near: 0.3, far: 34 });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias = -0.00027;
  sun.shadow.normalBias = 0.014;
  sun.shadow.radius = 2;
  sun.shadow.mapSize.setScalar(low ? 1024 : 2048);
  const torch = new T.PointLight(0xff932d, 0, 1.82, 1.68);
  scene.add(torch);
  const rim = new T.DirectionalLight(0x8aafff, 1.08);
  rim.position.set(6, 2, 9);
  const hemi = new T.HemisphereLight(0xe2eeff, 0xb68e6f, 1.87);
  scene.add(sun, sun.target, rim, hemi);
  const mist = (scene.fog = new T.Fog(0xb0cddd, 21, 42)),
    dome = sky(scene);
  return (r, w, camera, target) => {
    const { type, night } = w,
      ice = r.land === 'tundra',
      ash = r.land === 'volcano';
    const gate = r.built[0].pos;
    torch.position.set(col(gate), 0.49, row(gate) + 1.04);
    lamplight.value = night ? 1 : 0.12;
    torch.intensity = night ? 1.05 : 0.21;
    sun.position.set(-4, night ? 9 : 9.5, night ? -4 : -2);
    rim.color.set(night ? 0x76c8ff : 0xffe4cd);
    const overcast = type === 'Storm' || type === 'Rain';
    sun.color.set(night ? 0xa4c5ff : ash ? 0xffaa81 : ice ? 0xffefdb : 0xffe1b1);
    sun.intensity = night ? 2.18 : overcast ? 2.85 : 3.82;
    hemi.intensity = night ? 0.87 : 1.05;
    hemi.color.set(night ? 0x7899ea : ice ? 0xd9f8ff : 0xbad9ff);
    hemi.groundColor.set(night ? 0x513b67 : ash ? 0xff5d2e : 0xb39c83);
    rim.intensity = night ? 0.94 : 0.92;
    mist.color.set(
      night ? 0x2e3a65 : ash ? 0xe68b6a : ice ? 0xcbecff : r.land === 'forest' ? 0x8cc8bc : 0x8bbada,
    );
    const dist = camera.position.distanceTo(target);
    const eyeLevel = 1 - clamp((camera.matrixWorld.elements[9] - 0.16) * 2.7, 0, 1);
    if (!night && eyeLevel > 0) mist.color.lerp(new T.Color(0xffd79c), eyeLevel * 0.33);
    mist.near = Math.max(1.77, dist + (type === 'Fog' ? -5 : 1.85));
    mist.far = dist + (type === 'Fog' ? 10 : 17 - eyeLevel * 3);
    dome.material.uniforms.sunlight.value.set(night ? 0x8baddc : 0xffbf79);
    dome.position.copy(camera.position);
    dome.material.uniforms.haze.value.copy(mist.color);
    dome.material.uniforms.zenith.value.set(night ? 0x131c36 : 0x3a80ab);
  };
}
const drawBar = (ctx, x, y, size, amount, fill) => {
  if (y < 0) return;
  ctx.fillStyle = '#151b27';
  ctx.fillRect(x - size / 2 - 1, y - 1, size + 2, 5);
  ctx.fillStyle = fill;
  ctx.fillRect(x - size / 2, y, size * clamp(amount, 0, 1), 3);
};
function guides(scene) {
  const grid = new T.LineSegments(
    new T.BufferGeometry(),
    new T.LineBasicMaterial({ color: 0xfff0bf, transparent: true, opacity: 0.22, depthWrite: false }),
  );
  const overlay = new T.Mesh(
    new T.PlaneGeometry(0.97, 0.97).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({ color: 0xffde84, transparent: true, opacity: 0.53, depthWrite: false }),
  );
  const radius = new T.Mesh(
    new T.RingGeometry(0.986, 1, 128).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({ color: 0xffe693, transparent: true, opacity: 0.953, depthWrite: false }),
  );
  const zone = new T.Mesh(
    new T.CircleGeometry(1, 128).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({ color: 0xffdc69, transparent: true, opacity: 0.137, depthWrite: false }),
  );
  scene.add(grid, overlay, radius, zone);
  let lastLand;
  return (r, f, tool, hover, selected, preview) => {
    if (lastLand !== r.land) {
      const vertices = [];
      for (let i = 0; i < 165; i++)
        if (buildable(r.land, i)) {
          const x = col(i),
            z = row(i);
          for (const d of [-0.476, 0.476])
            vertices.push(
              x + d,
              0.019,
              z - 0.476,
              x + d,
              0.019,
              z + 0.476,
              x - 0.476,
              0.019,
              z + d,
              x + 0.476,
              0.019,
              z + d,
            );
        }
      grid.geometry.dispose();
      grid.geometry = new T.BufferGeometry();
      grid.geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
      lastLand = r.land;
    }
    grid.visible = !f;
    grid.material.opacity = tool ? 0.57 : 0.185;
    const pos = hover >= 0 ? hover : selected?.pos;
    overlay.visible = !f && pos >= 0;
    if (overlay.visible) {
      overlay.position.set(col(pos), 0.032, row(pos));
      overlay.material.color.set(tool && !preview ? 0xff5741 : 0xffda67);
    }
    const b = preview ? { kind: tool, level: 1, pos: hover } : selected;
    const reach = f
      ? hover >= 0 && (f.aim || !f.cool)
        ? f.aim
          ? r.hero === 'mage'
            ? 2.3
            : 1.85
          : 1.65
        : 0
      : b && stats(r, b).range;
    for (const m of [zone, radius]) {
      m.visible = !!reach;
      if (!reach) continue;
      const index = f ? hover : b.pos;
      m.scale.set(reach, 1, reach);
      m.position.set(col(index), 0.061, row(index));
      m.material.color.set(f ? (f.aim ? 0x7eeeff : 0xff8942) : 0xffe67a);
    }
  };
}
// Route markers use world-space ribbons. The depth buffer keeps them behind
// towers and enemies from any camera angle. Entrance arrows stay screen-sized.
function directions(scene) {
  const time = { value: 0 };
  const ribbon = new T.Mesh(
    new T.BufferGeometry(),
    new T.ShaderMaterial({
      uniforms: { time },
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      vertexShader: `varying vec2 path;
   void main(){path=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `uniform float time;
   varying vec2 path;
   void main(){
    float stripe=abs(fract(path.x*4.-time)-.5);
    float dash=1.-smoothstep(.12,.23,stripe);
    dash*=1.-smoothstep(.29,.55,abs(path.y));
    gl_FragColor=mix(vec4(.075,.028,.009,.43),vec4(1.,.865,.414,1.),dash);
    #include <colorspace_fragment>
   }`,
    }),
  );
  scene.add(ribbon);
  return {
    set(paths) {
      const points = [],
        uv = [],
        index = [];
      for (const path of paths)
        for (let i = 1; i < path.length; i++) {
          const a = path[i - 1],
            b = path[i];
          const dx = col(b) - col(a),
            dz = row(b) - row(a);
          const off = points.length / 3;
          // Stop just outside the keep gates.
          const end = i === path.length - 1 ? 0.32 : 1;
          for (const u of [0, end])
            for (const side of [-1, 1]) {
              points.push(col(a) + dx * u + dz * 0.053 * side, 0.133, row(a) + dz * u - dx * 0.053 * side);
              uv.push(i + u, side);
            }
          index.push(off, off + 1, off + 2, off + 2, off + 1, off + 3);
        }
      ribbon.geometry.dispose();
      ribbon.geometry = new T.BufferGeometry();
      ribbon.geometry.setAttribute('position', new T.Float32BufferAttribute(points, 3));
      ribbon.geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      ribbon.geometry.setIndex(index);
    },
    draw(visible, t) {
      ribbon.visible = visible;
      time.value = t * 1.03;
    },
  };
}
function entrances(ctx, project, paths) {
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  for (const path of paths) {
    if (path.length < 2) continue;
    const v = path.slice(0, 2).map((i) => project(col(i), row(i), 0.084));
    if (!v[0].visible) continue;
    ctx.save();
    ctx.translate(v[0].x, v[0].y);
    ctx.rotate(Math.atan2(v[1].y - v[0].y, v[1].x - v[0].x));
    ctx.fillStyle = '#952823';
    ctx.strokeStyle = '#ffc88b';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(0, 0, 10.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-3, -4);
    ctx.lineTo(3, 0);
    ctx.lineTo(-3, 4);
    ctx.lineWidth = 2.7;
    ctx.strokeStyle = '#fff1c6';
    ctx.stroke();
    ctx.restore();
  }
}
// Adapt only after sustained frame pressure. Long clean windows are required
// to step back up so a single expensive spell cannot cause resolution churn.
export function autoResolution() {
  const levels = [1, 0.86, 0.72];
  let index = 0,
    slow = 0,
    fast = 0;
  return {
    get scale() {
      return levels[index];
    },
    reset() {
      index = slow = fast = 0;
    },
    sample(dt, moving) {
      if (moving || dt <= 0) return false;
      slow = dt > 1 / 32 ? slow + 1 : Math.max(0, slow - 2);
      fast = dt < 1 / 51 ? fast + 1 : Math.max(0, fast - 5);
      if (slow >= 36 && index < levels.length - 1) index++;
      else if (fast >= 240 && index > 0) index--;
      else return false;
      slow = fast = 0;
      return true;
    },
  };
}
export function battlefield(canvas) {
  const options = { antialias: true, alpha: false, powerPreference: 'high-performance' };
  const gl = canvas.getContext('webgl2', options);
  if (!gl) {
    const warning = document.getElementById('unsupported');
    warning.hidden = false;
    document.getElementById('home').append(warning);
    return {
      unsupported: true,
      draw() {},
      reset() {},
      resize() {},
      locate: () => -1,
      emit() {},
      command() {},
    };
  }
  const debug = gl.getExtension('WEBGL_debug_renderer_info');
  const software =
    debug && /swiftshader|llvmpipe|software/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL));
  const low = software || (navigator.deviceMemory || 8) < 4;
  const renderer = new T.WebGLRenderer({ canvas, context: gl, ...options });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = low ? T.PCFShadowMap : T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const scene = new T.Scene(),
    lens = view(canvas),
    camera = lens.camera,
    project = lens.project;
  const layer = document.getElementById('markers'),
    ctx = layer.getContext('2d');
  const fort = group(scene),
    army = group(scene),
    troops = formation(scene),
    fx = effects(scene, camera, low);
  const routes = directions(scene),
    guide = guides(scene),
    illuminate = lights(scene, low);
  const cache = backdrop(renderer, scene, camera);
  const people = new Map(),
    buildings = new Map();
  const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let land,
    world,
    paths = [],
    preview,
    run,
    width = 0,
    height = 0;
  const resolution = autoResolution();
  let quality = 'auto';
  try {
    quality = localStorage.getItem('crownfall:graphics:v1') || 'auto';
  } catch {}
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    width = w;
    height = h;
    const ratio =
      quality === 'ultra'
        ? Math.max(1.5, devicePixelRatio)
        : quality === 'balanced'
          ? 1
          : Math.min(2, devicePixelRatio);
    const budget =
      quality === 'ultra' ? 8294400 : quality === 'balanced' ? 1600000 : software ? 1000000 : 4200000;
    const base = Math.min(ratio, Math.sqrt(budget / (w * h)));
    renderer.setPixelRatio(base * (quality === 'auto' ? resolution.scale : 1));
    renderer.setSize(w, h, false);
    const dpi = Math.min(2, devicePixelRatio);
    layer.width = Math.round(w * dpi);
    layer.height = Math.round(h * dpi);
    ctx.setTransform(dpi, 0, 0, dpi, 0, 0);
    lens.resize();
    cache.invalidate();
  }
  function reset(r) {
    if (land !== r.land) {
      if (world) release(world.root);
      world = landscape(scene, r.land, low);
      cache.set(world);
      land = r.land;
      lens.home();
    }
    run = r;
    paths = trails(r);
    routes.set(paths);
    fx.events.length = 0;
    lens.setFocus(r.built[0].pos);
    if (width !== canvas.clientWidth || height !== canvas.clientHeight) resize();
  }
  function syncCastle(r, f, t, w, tool, hover, selected, dt) {
    const set = new Set(r.built.map((b) => b.pos));
    const shots = new Map();
    const construction = new Map();
    for (const e of fx.events) {
      if (e.kind === 'build') construction.set(e.x + e.y * 15, e);
      if (e.source) shots.set(e.source.x + e.source.y * 15, e);
    }

    for (const [pos, m] of buildings)
      if (!set.has(pos)) {
        release(m);
        buildings.delete(pos);
        cache.invalidate();
      }
    for (const b of r.built) {
      const x = col(b.pos),
        z = row(b.pos);
      let mask = 0;
      if (b.kind === 'wall')
        for (const [j, d] of [-1, 1, -15, 15].entries()) if (set.has(b.pos + d)) mask |= 1 << j;
      const ice = b.kind === 'moat' && r.land === 'tundra';
      const key = b.kind + b.level + '/' + mask + '/' + livery + r.style + ice;
      let model = buildings.get(b.pos);
      if (model?.name !== key) {
        if (model) {
          release(model);
          cache.invalidate();
        }
        model = castle(fort, b, mask, r.style, false, ice);
        model.name = key;
        model.userData.tile = b.pos;
        model.position.set(x, 0, z);
        model.userData.assembling = true;
        buildings.set(b.pos, model);
      }
      const weapon = (b.kind === 'spike' || b.kind === 'bridge') && f?.weapons.find((v) => v.b === b);
      const construct = construction.get(b.pos);
      const event = shots.get(b.pos);
      const shot = event?.kind === b.kind || (b.kind === 'archer' && event?.kind === 'flame') ? event : null;
      model.userData.update(t, weapon?.timer > weapon?.delay - 1.3, shot, w.night, dt, motion);

      model.scale.y = motion && construct ? Math.min(1, 0.09 + construct.age * 3.64) : 1;
      const building = model.scale.y < 1;
      if (building !== model.userData.assembling) {
        model.userData.assembling = building;
        for (const part of model.userData.fixed) part.layers.set(building ? 0 : 1);
        cache.invalidate();
      }
      if (b.hp < maximum(b) || b.level > 1) {
        const v = project(x, z, heights[b.kind] + 0.12);
        if (!v.visible) continue;
        if (b.hp < maximum(b)) drawBar(ctx, v.x, v.y, 31, b.hp / maximum(b), '#73e9af');
        if (b.level > 1) {
          ctx.fillStyle = '#161e24df';
          ctx.fillRect(v.x - 9, v.y - 18, 18, 14);
          ctx.fillStyle = '#ffde83';
          ctx.font = 'bold 11px Georgia';
          ctx.textAlign = 'center';
          ctx.fillText(b.level === 2 ? 'II' : 'III', v.x, v.y - 7);
        }
      }
    }

    const ok = !f && tool && hover >= 0 && canPlace(r, tool, hover);
    if (preview && (!ok || preview.name !== tool)) {
      release(preview);
      preview = null;
    }
    if (ok && tool !== 'rally') {
      if (!preview) {
        preview = castle(
          scene,
          { kind: tool, pos: hover, level: 1 },
          0,
          r.style,
          true,
          r.land === 'tundra' && tool === 'moat',
        );
        preview.name = tool;
      }
      preview.position.set(col(hover), 0.013, row(hover));
    }
    guide(r, f, tool, hover, selected, ok);
  }
  function participants(r, f, t, dt) {
    troops.begin();
    const seen = new Set(),
      keep = r.built[0].pos;
    function actor(key, id, x, z, phase, walk = 0, target, attack = 0, landed = false) {
      seen.add(key);
      let obj = people.get(key);
      if (!obj || obj.name !== id) {
        if (obj) release(obj);
        obj = figure(army, id);
        obj.name = id;
        people.set(key, obj);
      }
      const angle = target ? Math.atan2(target.x - x, target.y - z) : -0.52 + 0.23 * Math.sin(phase);
      pose(obj, x, z, angle, phase, dt, walk, attack, landed, motion);
      if (key.hidden) obj.position.y = -0.39;
      troops.add(obj, key.chill > 0);
    }
    if (f) {
      for (const a of f.allies) {
        const focus = f.units.find((u) => u.hp > 0 && !u.hidden && Math.hypot(a.x - u.x, a.y - u.y) < 4);
        actor(a, a.type, a.x, a.y, t + a.x, 0, focus, swing(a.timer, a.hero ? 1.25 : 0.95));
      }
      for (const u of f.units) {
        const target =
          u.landed || foes[u.type].air || u.type === 'sapper'
            ? keep
            : ((u.type === 'ladder' ? f.climb : f.next)[u.pos] ?? keep);
        const facing =
          u.turn && !u.landed
            ? { x: u.x - Math.sin(u.orbit + u.turn * 1.55), y: u.y + Math.cos(u.orbit + u.turn * 1.55) }
            : { x: col(target), y: row(target) };
        const attack = u.type === 'trebuchet' ? swing(u.special, 3.8) : swing(u.hit, 1.1);
        actor(u, u.type, u.x, u.y, t + u.id * 0.7, u.stun <= 0, facing, attack, u.landed);

        const flying = foes[u.type].air && !u.landed;
        const h = (flying ? 0.73 : 0) + (u.hidden ? 0.27 : 0.789 * sizeOf(u.type));
        const v = project(u.x, u.y, h);
        if (v.visible)
          drawBar(ctx, v.x, v.y, foes[u.type].boss ? 42 : 19, u.hp / u.max, u.chill ? '#63deff' : '#ff5e43');
      }
    } else {
      const rally = rallyPoint(r);
      actor('hero', r.hero, rally.x, rally.y, t);
      for (let i = 0; i < Math.min(village(r).soldiers, 8); i++) {
        const a = i * 2.4 + t * 0.9;
        actor(
          'guard' + i,
          r.tech.includes('knights') ? 'knight' : 'guard',
          rally.x + Math.cos(a) * 0.803,
          rally.y + Math.sin(a) * 0.803,
          t + i,
          1,
          { x: rally.x + Math.cos(a + 0.28) * 0.803, y: rally.y + Math.sin(a + 0.28) * 0.803 },
        );
      }
      const villageSites = r.built.filter((b) => ['farm', 'market', 'barracks', 'forge'].includes(b.kind));
      for (let i = 0; i < Math.min(6, Math.ceil(r.workers / 4)); i++) {
        const a = t * 0.72 + i * 2.76,
          progress = 0.5 + 0.5 * Math.sin(a);
        const destination = villageSites[i % villageSites.length]?.pos;
        const x = col(keep),
          z = row(keep) + 0.88;
        const dx = destination ? col(destination) - x : 1.33 * Math.cos(i * 2.8);
        const dz = destination ? row(destination) + 0.35 - z : Math.abs(Math.sin(i * 4.2)) * 0.58;
        const dir = Math.sign(Math.cos(a));
        actor('worker' + i, 'worker', x + dx * progress, z + dz * progress, t + i, 1, {
          x: x + dx * (progress + dir),
          y: z + dz * (progress + dir),
        });
      }
      for (const e of fx.events)
        if (e.kind === 'build')
          actor(e, 'worker', e.x + 0.48, e.y + 0.44, t, 0, e, 0.52 + 0.46 * Math.sin(t * 16));
    }
    troops.submit();
    for (const [key, m] of people)
      if (!seen.has(key)) {
        people.delete(key);
        release(m);
      }
  }
  function draw(r, f, tool, hover, selected, time, dt) {
    if (!world || !width || !height) return;
    run = r;
    if (quality === 'auto' && resolution.sample(dt, lens.dragging)) resize();
    const t = motion ? time : 0,
      w = f?.weather || weather(r);
    ctx.clearRect(0, 0, width, height);
    routes.draw(!f, t);
    if (!f) entrances(ctx, project, paths);
    const view = camera.matrixWorld.elements;
    nearSlope.set(view[8], view[10]).normalize();
    world.animate(t, f);
    illuminate(r, w, camera, vector(7, 0, 5));
    waterTime.value = wind.value = t;
    syncCastle(r, f, t, w, tool, hover, selected, dt);
    participants(r, f, t, dt);
    fx.draw(r, f, t, dt, w);
    cache.draw(w.type + w.night + textureState() + '/' + r.built[0].pos, lens.dragging);
    renderer.render(scene, camera);
  }
  canvas.addEventListener('webglcontextrestored', () => {
    cache.invalidate();
    resize();
  });
  return {
    resize,
    reset,
    draw,
    project,
    locate: (e, models = false) => (lens.dragging ? -1 : lens.locate(e, models ? fort : null)),
    command: lens.command,
    home: lens.home,
    emit: (e) => fx.emit(e, run),
    get quality() {
      return quality;
    },
    graphics(value) {
      quality = value;
      resolution.reset();
      try {
        localStorage.setItem('crownfall:graphics:v1', value);
      } catch {}
      resize();
    },
  };
}
