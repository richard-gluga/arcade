import * as THREE from "./vendor/three/three.js";
import { BLOCKS, SEA, hash } from "./core.js";
import { Scenery } from "./scenery.js";
import { VillageScenery } from "./village-scenery.js";
import { blockBoxes } from "./building-parts.js";
const faces = [
  { n: [1, 0, 0], v: [[1, 0, 1], [1, 0, 0], [1, 1, 1], [1, 1, 0]], shade: 0.8 },
  { n: [-1, 0, 0], v: [[0, 0, 0], [0, 0, 1], [0, 1, 0], [0, 1, 1]], shade: 0.7 },
  { n: [0, 1, 0], v: [[0, 1, 1], [1, 1, 1], [0, 1, 0], [1, 1, 0]], shade: 1 },
  { n: [0, -1, 0], v: [[0, 0, 0], [1, 0, 0], [0, 0, 1], [1, 0, 1]], shade: 0.5 },
  { n: [0, 0, 1], v: [[0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], shade: 0.85 },
  { n: [0, 0, -1], v: [[1, 0, 0], [0, 0, 0], [1, 1, 0], [0, 1, 0]], shade: 0.75 }
];
function texture() {
  const c = document.createElement("canvas");
  c.width = 2048;
  c.height = 16;
  const ctx = c.getContext("2d");
  for (let id = 0; id < 128; id++) {
    ctx.fillStyle = BLOCKS[id]?.color || "#947250";
    ctx.fillRect(id * 16, 0, 16, 16);
    for (let x = 0; x < 16; x++) for (let y = 0; y < 16; y++) {
      const n = hash(x, y, id * 13);
      ctx.fillStyle = n > 0.5 ? `rgba(255,255,255,${n * 0.1})` : `rgba(20,30,30,${n * 0.2})`;
      ctx.fillRect(id * 16 + x, y, 1, 1);
    }
    ctx.fillStyle = "rgba(20,24,28,.18)";
    if ([8, 23].includes(id)) {
      for (let y = 3; y < 16; y += 4) ctx.fillRect(id * 16, y, 16, 1);
      ctx.fillRect(id * 16 + 7, 0, 1, 4);
      ctx.fillRect(id * 16 + 3, 8, 1, 4);
    }
    if ([10, 12, 20, 22].includes(id)) {
      ctx.fillRect(id * 16, 7, 16, 1);
      ctx.fillRect(id * 16, 15, 16, 1);
      ctx.fillRect(id * 16 + 7, 0, 1, 7);
      ctx.fillRect(id * 16 + 3, 8, 1, 7);
    }
    if (id === 127) {
      ctx.fillStyle = "#81a651";
      ctx.fillRect(id * 16, 0, 16, 4);
      for (let x = 0; x < 16; x++) ctx.fillRect(id * 16 + x, 4, 1, hash(x, 0, 3) * 4);
    }
    if (id === 41) {
      ctx.fillStyle = "#bceadd";
      ctx.fillRect(id * 16 + 7, 3, 2, 10);
      ctx.fillRect(id * 16 + 3, 6, 10, 2);
      ctx.fillStyle = "#4e7178";
      ctx.fillRect(id * 16, 14, 16, 2);
    }
    if (id === 40) {
      ctx.fillStyle = "#e9d093";
      ctx.fillRect(id * 16, 0, 16, 2);
      ctx.fillRect(id * 16, 0, 2, 16);
    }
    if (id === 42) {
      ctx.fillStyle = "#674c3b";
      ctx.fillRect(id * 16, 0, 16, 16);
      ctx.fillStyle = "#eba962";
      ctx.fillRect(id * 16 + 4, 4, 8, 8);
    }
    if (id === 6) {
      for (let x = 2; x < 16; x += 4) ctx.fillRect(id * 16 + x, 0, 1, 16);
    }
    if (id === 18) {
      ctx.fillRect(id * 16, 6, 16, 2);
      ctx.fillStyle = "#f1cd79";
      ctx.fillRect(id * 16 + 7, 6, 3, 5);
    }
    if (id === 11) {
      ctx.fillStyle = "#634b3c";
      ctx.fillRect(id * 16, 0, 16, 2);
      ctx.fillRect(id * 16, 14, 16, 2);
      ctx.fillRect(id * 16, 0, 2, 16);
      ctx.fillRect(id * 16 + 14, 0, 2, 16);
    }
    if (id === 9) {
      ctx.fillStyle = "#f0ffef";
      ctx.fillRect(id * 16, 0, 16, 1);
      ctx.fillRect(id * 16, 0, 1, 16);
      ctx.fillStyle = "rgba(255,255,255,.4)";
      for (let x = 4; x < 12; x++) ctx.fillRect(id * 16 + x, 14 - x, 1, 1);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestFilter;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
export class Renderer {
  constructor(canvas) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.02;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color("#c6e0dc");
    this.scene.fog = new THREE.Fog("#c6e0dc", 25, 59);
    this.camera = new THREE.PerspectiveCamera(72, 1, 0.05, 180);
    this.camera.rotation.order = "YXZ";
    this.light = new THREE.HemisphereLight("#e9f1e1", "#667f76", 2);
    this.scene.add(this.light);
    this.sun = new THREE.DirectionalLight("#fff3cf", 1.5);
    this.sun.position.set(60, 90, 30);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1024, 1024);
    Object.assign(this.sun.shadow.camera, { left: -25, right: 25, top: 25, bottom: -25, near: 1, far: 140 });
    this.sun.shadow.bias = -5e-4;
    this.sun.shadow.normalBias = 0.035;
    this.sun.shadow.camera.updateProjectionMatrix();
    this.scene.add(this.sun, this.sun.target);
    const tex = texture();
    this.solid = new THREE.MeshStandardMaterial({ map: tex, vertexColors: true, roughness: 0.9 });
    this.water = new THREE.MeshPhongMaterial({ map: tex, vertexColors: true, transparent: true, opacity: 0.68, shininess: 110, specular: "#d0f1e8", depthWrite: false, side: THREE.DoubleSide });
    this.clock = { value: 0 };
    this.water.onBeforeCompile = (shader) => {
      shader.uniforms.worldTime = this.clock;
      shader.vertexShader = "uniform float worldTime;\n" + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n if(normal.y > 0.5 && uv.x > 5.0/128.0 && uv.x < 6.0/128.0) transformed.y += sin(position.x*0.8+worldTime*1.3)*cos(position.z*0.65+worldTime)*0.045;");
    };
    this.foliage = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
    this.foliage.onBeforeCompile = (shader) => {
      shader.uniforms.worldTime = this.clock;
      shader.vertexShader = "uniform float worldTime; attribute float sway;\n" + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n transformed.x += sin(worldTime*1.8+position.x*.7+position.z*.5)*sway;");
    };
    this.chunks = /* @__PURE__ */ new Map();
    this.queue = [];
    this.radius = 4;
    this.slowFrames = 0;
    this.balanced = false;
    this.world = null;
    const edges = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.006, 1.006, 1.006));
    this.outline = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: "#fff6cc", transparent: true, opacity: 0.85 }));
    this.outline.visible = false;
    this.scene.add(this.outline);
    this.preview = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: "#b7f19a", transparent: true, opacity: 0.3, depthWrite: false }), 2048);
    this.preview.count = 0;
    this.preview.frustumCulled = false;
    this.scene.add(this.preview);
    this.previewMatrix = new THREE.Matrix4();
    this.previewPosition = new THREE.Vector3();
    this.previewSize = new THREE.Vector3();
    this.previewRotation = new THREE.Quaternion();
    this.clouds = new THREE.Group();
    const material = new THREE.MeshLambertMaterial({ color: "#fff8e6", transparent: true, opacity: 0.86 });
    for (let i = 0; i < 24; i++) {
      const cloud = new THREE.Mesh(new THREE.BoxGeometry(5 + hash(i, 1) * 12, 1 + hash(i, 2) * 2, 4 + hash(i, 3) * 7), material);
      cloud.position.set((hash(i, 4) - 0.5) * 240, 62 + hash(i, 5) * 8, (hash(i, 6) - 0.5) * 240);
      this.clouds.add(cloud);
    }
    this.scene.add(this.clouds);
    this.scenery = new Scenery(this.scene);
    this.villageScenery = new VillageScenery(this.scene);
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(150, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { top: { value: new THREE.Color("#78b9c4") }, horizon: { value: new THREE.Color("#d2e3d4") } }, vertexShader: "varying vec3 vDirection; void main(){vDirection=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}", fragmentShader: "uniform vec3 top;uniform vec3 horizon;varying vec3 vDirection;void main(){float h=max(0.0,normalize(vDirection).y);gl_FragColor=vec4(mix(horizon,top,pow(h,0.55)),1.0); #include <tonemapping_fragment> #include <colorspace_fragment> }".replaceAll(" #include", "\n#include").replace(" }", "\n}") }));
    this.sky.renderOrder = -10;
    this.scene.add(this.sky);
    this.resize();
  }
  resize() {
    this.needsFrame = true;
    const w = innerWidth, h = innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }
  setWorld(world) {
    for (const mesh of this.chunks.values()) this.remove(mesh);
    this.chunks.clear();
    this.queue = [];
    this.world = world;
    this.lastChunk = "";
    this.needsFrame = true;
  }
  remove(group) {
    this.scene.remove(group);
    group.children.forEach((m) => m.geometry.dispose());
  }
  mesh(cx, cz) {
    const world = this.world, positions = [[], []], normals = [[], []], colors = [[], []], uvs = [[], []], indices = [[], []];
    for (let x = cx * 16; x < cx * 16 + 16; x++) for (let z = cz * 16; z < cz * 16 + 16; z++) for (let y = 0; y < 96; y++) {
      const id = world.get(x, y, z);
      if (!id) continue;
      if (id === 43) continue;
      const transparent = id === 5 || id === 9, layer = transparent ? 1 : 0;
      if (id >= 44 && BLOCKS[id].placeable && !BLOCKS[id].full) {
        for (const box of blockBoxes(id)) for (const face of faces) {
          const offset = positions[layer].length / 3, shade = face.shade;
          for (let i = 0; i < 4; i++) {
            const v = face.v[i];
            positions[layer].push(x + box[0] + v[0] * (box[3] - box[0]), y + box[1] + v[1] * (box[4] - box[1]), z + box[2] + v[2] * (box[5] - box[2]));
            normals[layer].push(...face.n);
            colors[layer].push(shade, shade, shade);
            uvs[layer].push((id + (i % 2 ? 0.99 : 0.01)) / 128, i < 2 ? 0.99 : 0.01);
          }
          indices[layer].push(offset, offset + 1, offset + 2, offset + 2, offset + 1, offset + 3);
        }
        continue;
      }
      for (const face of faces) {
        const other = world.get(x + face.n[0], y + face.n[1], z + face.n[2]);
        if (other && (BLOCKS[other].full || other === id && !BLOCKS[id].transparent || id === 5 && other !== 0)) continue;
        const offset = positions[layer].length / 3, shade = face.shade * (0.94 + hash(x + y, z, world.state.seed) * 0.06), tile = id === 1 ? face.n[1] === -1 ? 2 : face.n[1] === 0 ? 127 : 1 : id;
        const color = id === 11 ? 1.65 : shade;
        for (let i = 0; i < 4; i++) {
          const v = face.v[i], axes = [0, 1, 2].filter((a) => face.n[a] === 0), at = [x + face.n[0], y + face.n[1], z + face.n[2]], side = axes.map((a) => v[a] === 0 ? -1 : 1);
          let occlusion = 0;
          if (!transparent) {
            const a = [...at], b = [...at], c = [...at];
            a[axes[0]] += side[0];
            b[axes[1]] += side[1];
            c[axes[0]] += side[0];
            c[axes[1]] += side[1];
            occlusion = [a, b, c].filter((pos) => world.solid(...pos)).length;
          }
          const ao = id === 11 ? 1 : 1 - occlusion * 0.12;
          positions[layer].push(x + v[0], y + (id === 5 && face.n[1] === 1 ? 0.87 : id === 42 ? v[1] * 0.3 : v[1]), z + v[2]);
          normals[layer].push(...face.n);
          colors[layer].push(color * ao, color * ao, color * ao);
          uvs[layer].push((tile + (i % 2 ? 0.99 : 0.01)) / 128, i < 2 ? 0.99 : 0.01);
        }
        indices[layer].push(offset, offset + 1, offset + 2, offset + 2, offset + 1, offset + 3);
      }
    }
    const group = new THREE.Group();
    for (let i = 0; i < 2; i++) {
      if (!positions[i].length) continue;
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(positions[i], 3));
      g.setAttribute("normal", new THREE.Float32BufferAttribute(normals[i], 3));
      g.setAttribute("color", new THREE.Float32BufferAttribute(colors[i], 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs[i], 2));
      g.setIndex(indices[i]);
      g.computeBoundingSphere();
      const mesh = new THREE.Mesh(g, i ? this.water : this.solid);
      mesh.castShadow = !i;
      mesh.receiveShadow = true;
      group.add(mesh);
    }
    this.decorate(group, cx, cz);
    this.scene.add(group);
    return group;
  }
  decorate(group, cx, cz) {
    const p = [], c = [], sway = [], seed = this.world.state.seed, quad = (x, y, z, height, color, angle = 0, width = 0.3) => {
      const dx = Math.cos(angle) * width, dz = Math.sin(angle) * width, points = [[x - dx, y, z - dz], [x + dx, y, z + dz], [x - dx * 0.15, y + height, z - dz * 0.15], [x + dx * 0.15, y + height, z + dz * 0.15]], col = new THREE.Color(color);
      for (const i of [0, 1, 2, 2, 1, 3]) {
        p.push(...points[i]);
        const shade = i < 2 ? 0.65 : 1;
        c.push(col.r * shade, col.g * shade, col.b * shade);
        sway.push(i < 2 ? 0 : 0.06);
      }
    };
    for (let x = cx * 16; x < cx * 16 + 16; x++) for (let z = cz * 16; z < cz * 16 + 16; z++) {
      const n = hash(x, z, seed + 881);
      let y = 0;
      const column = this.world.column(x, z);
      for (let h = 95; h > 0; h--) if (column[h] === 1) {
        y = h + 1;
        break;
      }
      if (y && this.world.get(x, y - 1, z) === 1 && this.world.get(x, y, z) === 0 && n > 0.68) {
        const xx = x + 0.2 + hash(x, z, seed) * 0.6, zz = z + 0.2 + hash(x, z, seed + 1) * 0.6, flower = n > 0.94;
        for (const a of [0, Math.PI / 2]) {
          quad(xx, y, zz, flower ? 0.4 : 0.25 + n * 0.2, "#638b45", a, flower ? 0.025 : 0.15);
          if (flower) quad(xx, y + 0.3, zz, 0.17, ["#d889a4", "#e9c75d", "#92b6d9"][Math.floor(n * 100) % 3], a, 0.16);
        }
      }
      for (let h = 1; h < 96; h++) if (this.world.get(x, h, z) === 43) for (let a = 0; a < 3; a++) quad(x + 0.25 + a * 0.2, h, z + 0.4, 0.55 + a * 0.09, ["#dda7b6", "#efe1a6", "#adc5e0"][a], a * 1.2, 0.15);
    }
    if (p.length) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
      geo.setAttribute("color", new THREE.Float32BufferAttribute(c, 3));
      geo.setAttribute("sway", new THREE.Float32BufferAttribute(sway, 1));
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, this.foliage);
      mesh.receiveShadow = true;
      group.add(mesh);
    }
  }
  stream(x, z) {
    const cx = Math.floor(x / 16), cz = Math.floor(z / 16), center = `${cx},${cz}`;
    if (center !== this.lastChunk) {
      this.lastChunk = center;
      this.queue = [];
      for (let dx = -this.radius; dx <= this.radius; dx++) for (let dz = -this.radius; dz <= this.radius; dz++) {
        const key = `${cx + dx},${cz + dz}`;
        if (!this.chunks.has(key)) this.queue.push([cx + dx, cz + dz]);
      }
      this.queue.sort((a, b) => (a[0] - cx) ** 2 + (a[1] - cz) ** 2 - (b[0] - cx) ** 2 - (b[1] - cz) ** 2);
      for (const [key, mesh] of this.chunks) {
        const [a, b] = key.split(",").map(Number);
        if (Math.abs(a - cx) > this.radius + 1 || Math.abs(b - cz) > this.radius + 1) {
          this.remove(mesh);
          this.chunks.delete(key);
        }
      }
    }
    for (const key of this.world.changed) {
      if (this.chunks.has(key)) {
        this.remove(this.chunks.get(key));
        this.chunks.delete(key);
        this.queue.unshift(key.split(",").map(Number));
      }
    }
    this.world.changed.clear();
    const deadline = performance.now() + 9;
    let count = 0;
    while (this.queue.length && count < 2 && (count === 0 || performance.now() < deadline)) {
      const [x2, z2] = this.queue.shift(), key = `${x2},${z2}`;
      if (!this.chunks.has(key)) this.chunks.set(key, this.mesh(x2, z2));
      count++;
    }
  }
  direction() {
    return new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion).toArray();
  }
  drawPreview(plan) {
    let n = 0;
    for (const [x, y, z, id] of plan?.cells || []) for (const b of blockBoxes(id)) {
      if (n >= 2048) break;
      this.previewPosition.set(x + (b[0] + b[3]) / 2, y + (b[1] + b[4]) / 2, z + (b[2] + b[5]) / 2);
      this.previewSize.set(b[3] - b[0] + 6e-3, b[4] - b[1] + 6e-3, b[5] - b[2] + 6e-3);
      this.previewMatrix.compose(this.previewPosition, this.previewRotation, this.previewSize);
      this.preview.setMatrixAt(n++, this.previewMatrix);
    }
    this.preview.count = n;
    this.preview.visible = n > 0;
    this.preview.material.color.set(plan?.error ? "#f69686" : "#b7f19a");
    if (n) this.preview.instanceMatrix.needsUpdate = true;
  }
  draw(world, dt, { title = false, target = null, preview = null } = {}) {
    if (world !== this.world) this.setWorld(world);
    const p = world.state.player;
    const now = performance.now();
    if (this.lastDraw && now - this.lastDraw > 65 && this.queue.length === 0) this.slowFrames++;
    else this.slowFrames = Math.max(0, this.slowFrames - 1);
    this.lastDraw = now;
    if (this.slowFrames > 40 && !this.balanced) {
      this.balanced = true;
      this.renderer.setPixelRatio(Math.min(devicePixelRatio, 0.85));
      this.renderer.shadowMap.enabled = false;
      this.radius = 3;
      this.lastChunk = "";
      this.resize();
    }
    if (title) {
      this.camera.position.set(p.position[0] + 20, p.position[1] + 17, p.position[2] + 27);
      this.camera.lookAt(p.position[0], p.position[1] + 1, p.position[2]);
    } else {
      this.camera.position.set(p.position[0], p.position[1] + 1.62, p.position[2]);
      this.camera.rotation.set(p.pitch, p.yaw, 0, "YXZ");
    }
    this.stream(this.camera.position.x, this.camera.position.z);
    const day = Math.sin(world.state.time / 1200 * Math.PI * 2), bright = Math.max(0.04, Math.min(1, day * 0.75 + 0.35)), weather = world.state.adventure.weather, mix = (kind) => (weather.previous === kind ? 1 - weather.blend : 0) + (weather.kind === kind ? weather.blend : 0), rain = mix("rain"), mist = mix("mist");
    this.clock.value = world.state.time;
    const sky = new THREE.Color("#b6d2ca").lerp(new THREE.Color("#192b43"), 1 - bright).lerp(new THREE.Color("#8ea7a8"), rain * 0.65);
    this.scene.background = sky;
    this.scene.fog.color.copy(sky);
    this.scene.fog.near = (this.balanced ? 20 : 25) - mist * 10 - rain * 4;
    this.scene.fog.far = (this.balanced ? 44 : 59) - mist * 14 - rain * 7;
    this.sky.position.copy(this.camera.position);
    this.sky.material.uniforms.horizon.value.copy(sky);
    this.sky.material.uniforms.top.value.set("#74b1c1").lerp(new THREE.Color("#0b172d"), 1 - bright).lerp(sky, rain * 0.75);
    this.light.intensity = 0.4 + bright * 1.25;
    this.sun.intensity = (0.1 + bright * 1.9) * (1 - rain * 0.7);
    this.sun.color.set(day < 0.35 ? "#ffc58f" : "#fff3d7");
    this.sun.position.set(this.camera.position.x + 35, this.camera.position.y + 50, this.camera.position.z + 22);
    this.sun.target.position.copy(this.camera.position);
    this.clouds.children[0].material.color.set(rain > 0.4 ? "#b3c1be" : "#fff6e5");
    this.clouds.position.x = Math.floor(p.position[0] / 100) * 100 + Math.sin(world.state.time * 1e-3) * 10;
    this.clouds.position.z = Math.floor(p.position[2] / 100) * 100;
    this.scenery.update(world, dt, this.camera, bright, rain);
    this.villageScenery.update(world, this.camera);
    this.drawPreview(title ? null : preview);
    this.outline.visible = !!target && !title;
    if (target) this.outline.position.set(...target.at.map((v) => v + 0.5));
    this.renderer.render(this.scene, this.camera);
    this.needsFrame = false;
  }
}
