import * as THREE from './vendor/three/0.180.0/three.module.min.js';
import { GRID_COLS, GRID_ROWS, WORLD_RADIUS, cargoCapacity, packCapacity } from './contract.js';
import {
  ALL_BODIES,
  ALL_STATIONS,
  ALL_WORMHOLES,
  STATION_DATA,
  BODY_DATA,
  MINERAL_DATA,
  ARTIFACT_DATA,
  nearestStation,
  lampRadius,
} from './data.js';
import { ROCK, SURFACE_ROW, PAD_CENTER_X, tileIndex, mulberry32 } from './asteroid.js';
import { getTextures3D, createCosmicEnvironment } from './textures3d.js';
import {
  createRocketModel,
  createStationModel,
  createBodyModel,
  createProspectorModel,
  createGoldenCometModel,
  createRelicModel,
  createWormholeGateModel,
  createSalvagePodModel,
  createShrineModel,
  createBlackBoxModel,
} from './models3d.js';

const GFX_KEY = 'starbore:gfx:v1';
export const gfx = { quality: 'auto' }; // 'auto' | 'high' | 'ultra'
try {
  const saved = JSON.parse(localStorage.getItem(GFX_KEY));
  if (saved && ['auto', 'high', 'ultra'].includes(saved.quality)) gfx.quality = saved.quality;
} catch {}

export function setGraphicsQuality(quality) {
  if (!['auto', 'high', 'ultra'].includes(quality)) return;
  gfx.quality = quality;
  try {
    localStorage.setItem(GFX_KEY, JSON.stringify(gfx));
  } catch {}
}

const dummy = new THREE.Object3D();
const tmpColor = new THREE.Color();
const heatColor = new THREE.Color();
const tmpVec = new THREE.Vector3();
const tmpPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();

/**
 * Merges multiple non-indexed BufferGeometries (positions + normals) into a single crisp geometry.
 */
function mergeNonIndexedGeometries(geometries) {
  const nonIndexed = geometries.map((g) => {
    const ni = g.index ? g.toNonIndexed() : g;
    ni.computeVertexNormals();
    return ni;
  });
  let totalVerts = 0;
  for (const g of nonIndexed) totalVerts += g.attributes.position.count;

  const pos = new Float32Array(totalVerts * 3);
  const norm = new Float32Array(totalVerts * 3);
  let offset = 0;
  for (const g of nonIndexed) {
    pos.set(g.attributes.position.array, offset);
    norm.set(g.attributes.normal.array, offset);
    offset += g.attributes.position.count * 3;
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
  return merged;
}

/**
 * Builds a 5-shard diverging 3D hexagonal crystal geode cluster!
 */
function buildCrystalClusterGeometry() {
  const specs = [
    { r: 0.11, h: 0.44, x: 0.0, y: 0.04, z: 0.04, rx: 0.10, ry: 0.06, rz: 0.0 },
    { r: 0.075, h: 0.30, x: -0.11, y: 0.06, z: -0.02, rx: 0.28, ry: -0.35, rz: 0.46 },
    { r: 0.072, h: 0.28, x: 0.11, y: -0.05, z: 0.01, rx: -0.22, ry: 0.34, rz: -0.44 },
    { r: 0.058, h: 0.22, x: 0.06, y: 0.11, z: -0.03, rx: 0.42, ry: 0.22, rz: -0.24 },
    { r: 0.054, h: 0.20, x: -0.07, y: -0.10, z: 0.02, rx: -0.38, ry: -0.25, rz: 0.32 },
  ];

  const shards = specs.map((s) => {
    // Hexagonal crystal prism with pointed apex
    const geo = new THREE.ConeGeometry(s.r, s.h, 6, 1);
    geo.translate(0, s.h * 0.28, 0);
    geo.rotateX(s.rx);
    geo.rotateY(s.ry);
    geo.rotateZ(s.rz);
    geo.translate(s.x, s.y, s.z);
    return geo;
  });
  return mergeNonIndexedGeometries(shards);
}

/**
 * Builds an organic interlocking 3D crag rock geometry (slightly overlapping 1.11x1.11 footprint
 * with asymmetric undulating edges and chiseled front relief) so rotated tiles fuse into seamless,
 * non-grid 3D cavern walls while excavated tunnel edges look naturally rocky!
 */
function buildSculptedRockGeometry() {
  const geo = new THREE.BoxGeometry(1.11, 1.11, 1.14, 3, 3, 1);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    const ax = Math.abs(x);
    const ay = Math.abs(y);

    // Asymmetric rocky edge undulation so adjacent rotated blocks interlock without straight grid seams!
    const waveX = Math.sin(y * 4.7 + 0.8) * 0.042 + Math.cos(z * 3.8 - 0.5) * 0.022;
    const waveY = Math.cos(x * 4.3 - 0.6) * 0.042 + Math.sin(z * 3.6 + 0.4) * 0.022;
    x += waveX;
    y += waveY;

    // Taper extreme 3D corners slightly so exposed tunnel protrusions look like sculpted boulders
    if (ax > 0.50 && ay > 0.50) {
      x *= 0.94;
      y *= 0.94;
    }

    // Chiseled multi-ridge 3D rock relief on the front face
    if (z > 0.48) {
      const ridge = Math.sin(x * 5.4 + 0.9) * Math.cos(y * 4.8 - 0.5) + 0.45 * Math.sin((x - y) * 7.2);
      z += 0.025 + ridge * 0.042;
    }
    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

// ---------- GPU HDR Bloom + ACES Filmic Post-Process Shaders ----------
const POST_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const BRIGHT_FRAG = `
  uniform sampler2D tDiffuse;
  uniform float uThreshold;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv).rgb;
    float br = max(c.r, max(c.g, c.b));
    float knee = uThreshold * 0.45;
    float soft = clamp(br - uThreshold + knee, 0.0, 2.0 * knee);
    soft = (soft * soft) / (4.0 * knee + 0.0001);
    float contrib = max(soft, br - uThreshold) / max(br, 0.0001);
    gl_FragColor = vec4(min(c * contrib, vec3(10.0)), 1.0);
  }
`;

const BLUR_FRAG = `
  uniform sampler2D tDiffuse;
  uniform vec2 uDir;
  varying vec2 vUv;
  void main() {
    vec3 sum = texture2D(tDiffuse, vUv).rgb * 0.227027;
    vec2 off1 = uDir * 1.384615;
    vec2 off2 = uDir * 3.230769;
    sum += texture2D(tDiffuse, vUv + off1).rgb * 0.316216;
    sum += texture2D(tDiffuse, vUv - off1).rgb * 0.316216;
    sum += texture2D(tDiffuse, vUv + off2).rgb * 0.070270;
    sum += texture2D(tDiffuse, vUv - off2).rgb * 0.070270;
    gl_FragColor = vec4(sum, 1.0);
  }
`;

const COMPOSITE_FRAG = `
  uniform sampler2D tScene;
  uniform sampler2D tBloom;
  uniform float uBloomStrength;
  uniform float uExposure;
  varying vec2 vUv;

  vec3 acesFilmic(vec3 x) {
    const float a = 2.51;
    const float b = 0.03;
    const float c = 2.43;
    const float d = 0.59;
    const float e = 0.14;
    return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
  }

  vec3 linearToSrgb(vec3 c) {
    return mix(
      c * 12.92,
      1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055,
      step(vec3(0.0031308), c)
    );
  }

  void main() {
    vec3 sceneCol = texture2D(tScene, vUv).rgb;
    vec3 bloomCol = texture2D(tBloom, vUv).rgb;
    vec3 hdr = (sceneCol + bloomCol * uBloomStrength) * uExposure;
    vec3 mapped = acesFilmic(hdr);
    vec2 centered = vUv - 0.5;
    mapped *= 1.0 - 0.14 * dot(centered, centered);
    gl_FragColor = vec4(linearToSrgb(mapped), 1.0);
  }
`;

export class StarboreRenderer3D {
  constructor(canvas, markersCanvas) {
    this.canvas = canvas;
    this.markersCanvas = markersCanvas;
    this.mctx = markersCanvas.getContext('2d');
    this.width = Math.max(240, window.innerWidth);
    this.height = Math.max(240, window.innerHeight);
    this.dpr = 1;
    this.disposed = false;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer = renderer;

    canvas.addEventListener('webglcontextlost', (e) => e.preventDefault());

    this.textures = getTextures3D();
    this.envMap = createCosmicEnvironment(renderer);
    this._initPostProcess();
    this._initSpaceScene();
    this._initDigScene();
    this.applyQuality();
  }

  _initPostProcess() {
    const gl = this.renderer.getContext();
    const isWebGL2 = this.renderer.capabilities.isWebGL2;
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const gpuStr = String(
      (dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : '') || gl.getParameter(gl.RENDERER) || '',
    );
    this.isSoftwareRenderer = /SwiftShader|llvmpipe|Software|Microsoft Basic Render/i.test(gpuStr);
    const extFloat = isWebGL2 ? gl.getExtension('EXT_color_buffer_float') : null;
    this.hasFloatRT = !!extFloat;
    this.rtType = extFloat ? THREE.HalfFloatType : THREE.UnsignedByteType;

    this.postScene = new THREE.Scene();
    this.postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const quadGeo = new THREE.PlaneGeometry(2, 2);

    this.brightMat = new THREE.ShaderMaterial({
      uniforms: {
        tDiffuse: { value: null },
        uThreshold: { value: extFloat ? 1.18 : 0.84 },
      },
      vertexShader: POST_VERT,
      fragmentShader: BRIGHT_FRAG,
      depthTest: false,
      depthWrite: false,
    });

    this.blurMat = new THREE.ShaderMaterial({
      uniforms: {
        tDiffuse: { value: null },
        uDir: { value: new THREE.Vector2(1 / 512, 0) },
      },
      vertexShader: POST_VERT,
      fragmentShader: BLUR_FRAG,
      depthTest: false,
      depthWrite: false,
    });

    this.compositeMat = new THREE.ShaderMaterial({
      uniforms: {
        tScene: { value: null },
        tBloom: { value: null },
        uBloomStrength: { value: 0.48 },
        uExposure: { value: 1.18 },
      },
      vertexShader: POST_VERT,
      fragmentShader: COMPOSITE_FRAG,
      depthTest: false,
      depthWrite: false,
    });

    this.postQuad = new THREE.Mesh(quadGeo, this.compositeMat);
    this.postQuad.frustumCulled = false;
    this.postScene.add(this.postQuad);

    this.sceneRT = null;
    this.bloomRTA = null;
    this.bloomRTB = null;
    this._rebuildRenderTargets();
  }

  _rebuildRenderTargets() {
    if (this.isSoftwareRenderer && gfx.quality === 'auto') return;
    const rw = Math.max(64, Math.round(this.width * this.dpr));
    const rh = Math.max(64, Math.round(this.height * this.dpr));
    const bw = Math.max(32, Math.round(rw * 0.38));
    const bh = Math.max(32, Math.round(rh * 0.38));
    const samples = this.renderer.capabilities.isWebGL2 ? (gfx.quality === 'ultra' ? 4 : 2) : 0;

    if (!this.sceneRT || this.sceneRT.samples !== samples) {
      if (this.sceneRT) this.sceneRT.dispose();
      this.sceneRT = new THREE.WebGLRenderTarget(rw, rh, {
        type: this.rtType,
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        depthBuffer: true,
        samples,
      });
    } else {
      this.sceneRT.setSize(rw, rh);
    }

    if (!this.bloomRTA) {
      const bloomOpts = {
        type: this.rtType,
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        depthBuffer: false,
      };
      this.bloomRTA = new THREE.WebGLRenderTarget(bw, bh, bloomOpts);
      this.bloomRTB = new THREE.WebGLRenderTarget(bw, bh, bloomOpts);
    } else {
      this.bloomRTA.setSize(bw, bh);
      this.bloomRTB.setSize(bw, bh);
    }
    this.bloomTexelX = 1 / bw;
    this.bloomTexelY = 1 / bh;
  }

  _renderWithBloom(scene, camera, { bloomStrength = 0.44, exposure = 1.16 } = {}) {
    const r = this.renderer;
    if (this.isSoftwareRenderer && gfx.quality === 'auto') {
      r.toneMappingExposure = exposure;
      r.setRenderTarget(null);
      r.render(scene, camera);
      return;
    }

    // 1. Render linear HDR scene into MSAA sceneRT
    r.setRenderTarget(this.sceneRT);
    r.render(scene, camera);

    // 2. Downsampled HDR bright-pass extraction -> bloomRTA
    this.postQuad.material = this.brightMat;
    this.brightMat.uniforms.tDiffuse.value = this.sceneRT.texture;
    r.setRenderTarget(this.bloomRTA);
    r.render(this.postScene, this.postCam);

    // 3. Fast separable 9-tap Gaussian blur at 0.38x resolution for wide silky optical bloom
    this.postQuad.material = this.blurMat;
    this.blurMat.uniforms.tDiffuse.value = this.bloomRTA.texture;
    this.blurMat.uniforms.uDir.value.set(this.bloomTexelX * 1.45, 0);
    r.setRenderTarget(this.bloomRTB);
    r.render(this.postScene, this.postCam);

    this.blurMat.uniforms.tDiffuse.value = this.bloomRTB.texture;
    this.blurMat.uniforms.uDir.value.set(0, this.bloomTexelY * 1.45);
    r.setRenderTarget(this.bloomRTA);
    r.render(this.postScene, this.postCam);

    // 4. Final ACES Filmic + HDR Bloom + Cinematic Vignette composite to screen
    this.postQuad.material = this.compositeMat;
    this.compositeMat.uniforms.tScene.value = this.sceneRT.texture;
    this.compositeMat.uniforms.tBloom.value = this.bloomRTA.texture;
    this.compositeMat.uniforms.uBloomStrength.value = bloomStrength;
    this.compositeMat.uniforms.uExposure.value = exposure;
    r.setRenderTarget(null);
    r.render(this.postScene, this.postCam);
  }

  applyQuality() {
    const dev = window.devicePixelRatio || 1;
    const softAuto = this.isSoftwareRenderer && gfx.quality === 'auto';
    const cap = softAuto ? 1.0 : gfx.quality === 'ultra' ? 2.0 : gfx.quality === 'high' ? 1.5 : 1.75;
    this.dpr = Math.min(cap, dev);
    this.renderer.shadowMap.enabled = !softAuto;
    if (this.spaceScene) this.spaceScene.environment = softAuto ? null : this.envMap;
    if (this.digScene) this.digScene.environment = softAuto ? null : this.envMap;
    this.renderer.setPixelRatio(this.dpr);
    this.resize(this.width, this.height);
  }

  resize(width, height) {
    this.width = Math.max(240, Math.round(width));
    this.height = Math.max(240, Math.round(height));
    this.renderer.setSize(this.width, this.height, false);
    this._rebuildRenderTargets();

    const aspect = this.width / this.height;
    this.spaceCamera.aspect = aspect;
    this.spaceCamera.updateProjectionMatrix();
    this.digCamera.aspect = aspect;
    this.digCamera.updateProjectionMatrix();

    const mdpr = Math.min(2, window.devicePixelRatio || 1);
    this.markersCanvas.width = Math.round(this.width * mdpr);
    this.markersCanvas.height = Math.round(this.height * mdpr);
    this.mdpr = mdpr;
  }

  // =========================================================================
  // 1. 3D SPACE FLIGHT SCENE
  // =========================================================================
  _initSpaceScene() {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050816);
    scene.environment = this.envMap;
    this.spaceScene = scene;

    const cam = new THREE.PerspectiveCamera(46, this.width / this.height, 8, 12000);
    this.spaceCamera = cam;
    this.spaceCamState = { x: 0, y: 0, z: 760, bank: 0, prevAngle: -Math.PI / 2, initialized: false };

    // Rich 3-point space illumination + HDR PBR environment
    scene.add(new THREE.HemisphereLight(0x98ccff, 0x261d40, 0.85));
    const sun = new THREE.DirectionalLight(0xffe8c4, 2.55);
    sun.position.set(1650, 1250, 1850);
    scene.add(sun);
    const rim = new THREE.DirectionalLight(0x4de2ff, 0.95);
    rim.position.set(-1450, -1050, 680);
    scene.add(rim);

    // Lush 2K deep cosmic nebula + spiral galaxy backdrop plane
    const nebMat = new THREE.MeshBasicMaterial({
      map: this.textures.nebula,
      depthWrite: false,
    });
    const nebPlane = new THREE.Mesh(new THREE.PlaneGeometry(11800, 6000), nebMat);
    nebPlane.position.z = -1850;
    scene.add(nebPlane);
    this.spaceNebula = nebPlane;

    // Giant 3D Ringed Saturnian Gas Giant + Orbiting Icy Moon in deep parallax!
    const planetGroup = new THREE.Group();
    const planetMesh = new THREE.Mesh(
      new THREE.SphereGeometry(430, 48, 36),
      new THREE.MeshStandardMaterial({
        map: this.textures.planet,
        roughness: 0.68,
        metalness: 0.06,
      }),
    );
    planetGroup.add(planetMesh);

    const ringGeo = new THREE.PlaneGeometry(1880, 1880);
    const ringMat = new THREE.MeshBasicMaterial({
      map: this.textures.planetRing,
      transparent: true,
      opacity: 0.90,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI * 0.39;
    ringMesh.rotation.y = 0.25;
    planetGroup.add(ringMesh);

    const planetMoon = new THREE.Mesh(
      new THREE.SphereGeometry(54, 28, 22),
      new THREE.MeshStandardMaterial({
        map: this.textures.rock[3].map,
        normalMap: this.textures.rock[3].normalMap,
        color: 0xdceeff,
        roughness: 0.58,
        metalness: 0.15,
      }),
    );
    planetGroup.add(planetMoon);

    planetGroup.position.set(-1150, 780, -1350);
    scene.add(planetGroup);
    this.spacePlanet = planetGroup;
    this.spacePlanetMesh = planetMesh;
    this.spacePlanetMoon = planetMoon;

    // 3 Multi-Depth Crisp Starfield Layers (zero square edges + optical diffraction spikes!)
    const rand = mulberry32(7331);
    const buildStarLayer = (count, spread, zMin, zMax, size, tex, brightBoost = 1.0) => {
      const pos = new Float32Array(count * 3);
      const col = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (rand() - 0.5) * spread;
        pos[i * 3 + 1] = (rand() - 0.5) * spread;
        pos[i * 3 + 2] = zMin - rand() * (zMax - zMin);
        const pick = rand();
        const hex = pick < 0.20 ? 0xffd8a2 : pick < 0.44 ? 0x96e8ff : pick < 0.56 ? 0xd8c2ff : 0xffffff;
        tmpColor.setHex(hex).multiplyScalar(brightBoost * (0.75 + rand() * 0.45));
        col[i * 3] = tmpColor.r;
        col[i * 3 + 1] = tmpColor.g;
        col[i * 3 + 2] = tmpColor.b;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const mat = new THREE.PointsMaterial({
        size,
        map: tex,
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const pts = new THREE.Points(geo, mat);
      scene.add(pts);
      return mat;
    };

    buildStarLayer(2200, 22000, 420, 1750, 14, this.textures.glow, 0.95);
    buildStarLayer(620, 21000, 180, 920, 24, this.textures.glow, 1.15);
    this.brightStarMat = buildStarLayer(140, 20500, 120, 680, 46, this.textures.starSprite, 1.65);

    // 180 Camera-Wrapped 3D Streaming Stardust Motes for visceral flight velocity & depth!
    this.dustCount = 180;
    this.dustBase = new Float32Array(this.dustCount * 3);
    const dustPos = new Float32Array(this.dustCount * 3);
    const dustCol = new Float32Array(this.dustCount * 3);
    for (let i = 0; i < this.dustCount; i++) {
      this.dustBase[i * 3] = (rand() - 0.5) * 1800;
      this.dustBase[i * 3 + 1] = (rand() - 0.5) * 1300;
      this.dustBase[i * 3 + 2] = -90 + rand() * 260;
      const c = i % 3 === 0 ? 0x8ef2ff : i % 3 === 1 ? 0xffe2a8 : 0xffffff;
      tmpColor.setHex(c);
      dustCol[i * 3] = tmpColor.r;
      dustCol[i * 3 + 1] = tmpColor.g;
      dustCol[i * 3 + 2] = tmpColor.b;
    }
    this.dustGeo = new THREE.BufferGeometry();
    this.dustPosAttr = new THREE.BufferAttribute(dustPos, 3);
    this.dustPosAttr.setUsage(THREE.DynamicDrawUsage);
    this.dustGeo.setAttribute('position', this.dustPosAttr);
    this.dustGeo.setAttribute('color', new THREE.BufferAttribute(dustCol, 3));
    this.dustMat = new THREE.PointsMaterial({
      size: 9.5,
      map: this.textures.glow,
      vertexColors: true,
      transparent: true,
      opacity: 0.48,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dustPoints = new THREE.Points(this.dustGeo, this.dustMat);
    dustPoints.frustumCulled = false;
    scene.add(dustPoints);

    // Orbital sector guide rings (6 rings out to the Abyssal Rim!)
    for (const r of [900, 2050, 3350, 4850, 6700, 9000]) {
      const arc = new THREE.Mesh(
        new THREE.RingGeometry(r - 2.2, r + 2.2, 128),
        new THREE.MeshBasicMaterial({
          color: 0x7cb4ee,
          transparent: true,
          opacity: 0.12,
          side: THREE.DoubleSide,
          depthWrite: false,
        }),
      );
      arc.position.z = -45;
      scene.add(arc);
    }

    // World outer rim
    const outerArc = new THREE.Mesh(
      new THREE.RingGeometry(WORLD_RADIUS - 6, WORLD_RADIUS + 6, 128),
      new THREE.MeshBasicMaterial({
        color: 0xff7852,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    outerArc.position.z = -45;
    scene.add(outerArc);

    // 3D Orbital Market Stations
    this.stationModels = new Map();
    for (const st of ALL_STATIONS) {
      const model = createStationModel(st, this.textures);
      scene.add(model.root);
      this.stationModels.set(st.id, model);
    }

    // 3D Asteroids, Comets, Meteorites & Derelicts
    this.bodyModels = new Map();
    for (const body of ALL_BODIES) {
      const model = createBodyModel(body, this.textures);
      scene.add(model.root);
      this.bodyModels.set(body.id, model);
    }

    // 3D Ancient Slipstream Wormhole Gates (Rings 2, 4, 6!)
    this.wormholeModels = new Map();
    for (const gate of ALL_WORMHOLES) {
      const wg = createWormholeGateModel(gate);
      wg.group.position.set(gate.x, -gate.y, 4);
      scene.add(wg.group);
      this.wormholeModels.set(gate.id, wg);
    }

    // 3D Drifting Salvage Pods Pool
    this.podModels = [];
    for (let i = 0; i < 6; i++) {
      const pm = createSalvagePodModel();
      pm.group.visible = false;
      scene.add(pm.group);
      this.podModels.push(pm);
    }

    // Sculpted 3D Blazing Golden Comet Rig with velocity-aligned dual plasma tails!
    this.cometRig = createGoldenCometModel(this.textures);
    this.cometRig.group.visible = false;
    scene.add(this.cometRig.group);

    // Hero 3D Rocket Ship wrapped in a banking pivot
    this.spaceShipAnchor = new THREE.Group();
    this.spaceShipBank = new THREE.Group();
    this.spaceShipAnchor.add(this.spaceShipBank);
    this.spaceRocket = createRocketModel(this.textures, { landed: false, scale: 18 });
    this.spaceShipBank.add(this.spaceRocket.root);
    scene.add(this.spaceShipAnchor);

    // Instanced 3D Exhaust & Space Particle Pool
    this.spaceParticleMax = 260;
    this.spaceParticlesMesh = new THREE.InstancedMesh(
      new THREE.SphereGeometry(1, 10, 10),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
      this.spaceParticleMax,
    );
    this.spaceParticlesMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.spaceParticlesMesh.frustumCulled = false;
    scene.add(this.spaceParticlesMesh);

    // 3D Deep-Space Sonar Wave Ring
    this.spaceSonarMat = new THREE.MeshBasicMaterial({
      color: 0x5ef7e4,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.spaceSonarMesh = new THREE.Mesh(new THREE.RingGeometry(0.93, 1.0, 72), this.spaceSonarMat);
    this.spaceSonarMesh.position.z = 8;
    this.spaceSonarMesh.visible = false;
    scene.add(this.spaceSonarMesh);

    // 3D Holographic Tutorial Objective Beacon (dual counter-rotating cyan/gold rings!)
    this.tutorialSpaceBeacon = new THREE.Group();
    const tbInner = new THREE.Mesh(
      new THREE.RingGeometry(0.92, 1.0, 64),
      new THREE.MeshBasicMaterial({
        color: 0x66ffe8,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    const tbOuter = new THREE.Mesh(
      new THREE.RingGeometry(1.12, 1.17, 48),
      new THREE.MeshBasicMaterial({
        color: 0xffd970,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    this.tutorialSpaceBeacon.add(tbInner, tbOuter);
    this.tutorialSpaceBeacon.position.z = 11;
    this.tutorialSpaceBeacon.visible = false;
    scene.add(this.tutorialSpaceBeacon);
  }

  // =========================================================================
  // 2. 3D CUTAWAY ASTEROID DIGGING SCENE
  // =========================================================================
  _initDigScene() {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060916);
    scene.environment = this.envMap;
    scene.fog = new THREE.FogExp2(0x060916, 0.011);
    this.digScene = scene;

    const cam = new THREE.PerspectiveCamera(44, this.width / this.height, 0.2, 160);
    this.digCamera = cam;
    this.digCamState = { x: PAD_CENTER_X, y: SURFACE_ROW, initialized: false };

    // Starlight ambient + crisp shadow-casting solar key light + cyan nebula fill
    scene.add(new THREE.HemisphereLight(0xa4ceff, 0x26294a, 0.88));
    const surfaceSun = new THREE.DirectionalLight(0xffe6c6, 1.75);
    surfaceSun.position.set(16, 22, 20);
    surfaceSun.castShadow = true;
    surfaceSun.shadow.mapSize.set(1024, 1024);
    surfaceSun.shadow.bias = -0.0008;
    scene.add(surfaceSun);
    const coolFill = new THREE.DirectionalLight(0x52dcff, 0.72);
    coolFill.position.set(-15, -8, 16);
    scene.add(coolFill);

    // 2K Starry nebula & spiral galaxy sky backdrop behind the asteroid horizon
    const skyPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(96, 48),
      new THREE.MeshBasicMaterial({ map: this.textures.nebula, depthWrite: false }),
    );
    skyPlane.position.set(GRID_COLS / 2, -1.5, -24);
    scene.add(skyPlane);

    // Distant ringed Saturnian gas giant glowing above the asteroid horizon!
    const horizonPlanet = new THREE.Group();
    const hpSphere = new THREE.Mesh(
      new THREE.SphereGeometry(4.2, 36, 28),
      new THREE.MeshStandardMaterial({ map: this.textures.planet, roughness: 0.68, metalness: 0.05 }),
    );
    horizonPlanet.add(hpSphere);
    const hpRing = new THREE.Mesh(
      new THREE.PlaneGeometry(18.2, 18.2),
      new THREE.MeshBasicMaterial({
        map: this.textures.planetRing,
        transparent: true,
        opacity: 0.88,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    hpRing.rotation.x = Math.PI * 0.4;
    hpRing.rotation.y = 0.28;
    horizonPlanet.add(hpRing);
    horizonPlanet.position.set(6.4, 4.3, -18);
    scene.add(horizonPlanet);
    this.digPlanet = hpSphere;

    // Craggy 3D Asteroid Surface Horizon Ridge & Boulders behind the surface row!
    const ridgeGroup = new THREE.Group();
    const boulderRand = mulberry32(44219);
    this.horizonBoulderMat = new THREE.MeshStandardMaterial({
      map: this.textures.rock[1].map,
      normalMap: this.textures.rock[1].normalMap,
      color: 0x8f7a6d,
      roughness: 0.86,
      metalness: 0.10,
    });
    for (let i = 0; i < 24; i++) {
      const bx = -2 + (i / 23) * (GRID_COLS + 4) + (boulderRand() - 0.5) * 1.1;
      if (Math.abs(bx - PAD_CENTER_X) < 3.4) continue; // Keep landing pad skyline clear!
      const rad = 0.55 + boulderRand() * 1.35;
      const bGeo = new THREE.DodecahedronGeometry(rad, 1);
      const bMesh = new THREE.Mesh(bGeo, this.horizonBoulderMat);
      bMesh.position.set(bx, -SURFACE_ROW + rad * 0.36 - 0.15, -1.6 - boulderRand() * 3.4);
      bMesh.scale.set(1.25, 0.72 + boulderRand() * 0.45, 0.9);
      bMesh.rotation.set(boulderRand() * 2, boulderRand() * 3, boulderRand() * 2);
      ridgeGroup.add(bMesh);
    }
    scene.add(ridgeGroup);

    // 3D Landed Rocket Ship parked cleanly on the Surface Expedition Pad (recessed slightly in -Z so Prospector stands in full foreground view)!
    this.landedRocket = createRocketModel(this.textures, { landed: true, scale: 1.32 });
    this.landedRocket.root.position.set(PAD_CENTER_X, -SURFACE_ROW + 2.15, -0.48);
    scene.add(this.landedRocket.root);

    // Detailed 3D Industrial Expedition Landing Pad + Flanking Floodlight Pylons + Cryo Steam!
    const padGroup = new THREE.Group();
    padGroup.position.set(PAD_CENTER_X, -SURFACE_ROW + 0.05, -0.28);

    const padBaseMat = new THREE.MeshStandardMaterial({
      color: 0x2a3347,
      normalMap: this.textures.hullNormal,
      roughness: 0.42,
      metalness: 0.78,
    });
    const padBrassMat = new THREE.MeshStandardMaterial({
      color: 0xe2a84b,
      normalMap: this.textures.hullNormal,
      roughness: 0.28,
      metalness: 0.84,
    });

    const foundation = new THREE.Mesh(new THREE.CylinderGeometry(2.55, 2.75, 0.16, 8), padBaseMat);
    foundation.rotation.y = Math.PI / 8;
    foundation.receiveShadow = true;
    padGroup.add(foundation);

    const apron = new THREE.Mesh(new THREE.BoxGeometry(4.35, 0.18, 2.15), padBrassMat);
    apron.position.y = 0.02;
    apron.receiveShadow = true;
    padGroup.add(apron);

    const grate = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.20, 1.65), padBaseMat);
    grate.position.y = 0.03;
    grate.receiveShadow = true;
    padGroup.add(grate);

    // Glowing perimeter landing-deck approach LEDs
    this.padLedMat = new THREE.MeshBasicMaterial({ color: 0x62ffe4 });
    for (const lx of [-1.95, -0.98, 0, 0.98, 1.95]) {
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.05, 0.08), this.padLedMat);
      led.position.set(lx, 0.12, 1.04);
      padGroup.add(led);
    }

    // Dual Flanking Floodlight Truss Pylons illuminating the rocket & ore transfer zone
    const lampBulbMat = new THREE.MeshBasicMaterial({ color: 0xfff3d1 });
    for (const side of [-1, 1]) {
      const pylon = new THREE.Group();
      pylon.position.set(side * 2.38, 0.08, -0.65);

      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 1.55, 8), padBaseMat);
      post.position.y = 0.78;
      pylon.add(post);

      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.55, 8), padBrassMat);
      arm.position.set(-side * 0.18, 1.58, 0.12);
      arm.rotation.z = side * 0.55;
      pylon.add(arm);

      const hood = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.24), padBrassMat);
      hood.position.set(-side * 0.34, 1.66, 0.18);
      hood.rotation.z = side * 0.35;
      pylon.add(hood);

      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.10, 10, 10), lampBulbMat);
      bulb.position.set(-side * 0.36, 1.60, 0.20);
      pylon.add(bulb);

      padGroup.add(pylon);
    }
    const padSpot = new THREE.PointLight(0xffdfb0, 1.85, 8.5, 1.5);
    padSpot.position.set(0, 2.2, 1.35);
    padGroup.add(padSpot);
    scene.add(padGroup);

    // Gentle Cryogenic Vent Steam Wisps beneath the parked rocket
    this.padSteam = [];
    const steamMat = new THREE.SpriteMaterial({
      map: this.textures.glow,
      color: 0xcceeff,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    for (let i = 0; i < 8; i++) {
      const sp = new THREE.Sprite(steamMat.clone());
      scene.add(sp);
      this.padSteam.push({ sprite: sp, phase: (i / 8) * Math.PI * 2, side: i % 2 === 0 ? -1 : 1 });
    }

    // Articulated 3D Exo-Suit Prospector + Rotary Plasma Bore Beam + Impact Light
    this.prospector = createProspectorModel();
    scene.add(this.prospector.root);
    scene.add(this.prospector.beamMesh);
    scene.add(this.prospector.drillLight);

    // ---- Instanced Sculpted 3D Terrain Meshes (Normal-Mapped & Chamfered!) ----
    const maxTiles = GRID_COLS * GRID_ROWS;
    const blockGeo = buildSculptedRockGeometry();
    this.rockInstanced = {};
    const rockTypes = [
      [ROCK.REGOLITH, this.textures.rock[1], 0.84, 0.08],
      [ROCK.BASALT, this.textures.rock[2], 0.72, 0.20],
      [ROCK.TITANIUM, this.textures.rock[3], 0.36, 0.68],
      [ROCK.OBSIDIAN, this.textures.rock[4], 0.22, 0.38],
      [ROCK.VOIDSTONE, this.textures.rock[5], 0.30, 0.50],
      [ROCK.BEDROCK, this.textures.rock[7], 0.90, 0.08],
      [ROCK.STARSTEEL, this.textures.rock[8], 0.30, 0.78],
      [ROCK.QUANTUM, this.textures.rock[9], 0.22, 0.48],
      [ROCK.DIAMONDITE, this.textures.rock[10], 0.14, 0.62],
    ];
    for (const [id, texPair, rough, metal] of rockTypes) {
      const mat = new THREE.MeshStandardMaterial({
        map: texPair.map,
        normalMap: texPair.normalMap,
        normalScale: new THREE.Vector2(1.25, 1.25),
        roughness: rough,
        metalness: metal,
      });
      const mesh = new THREE.InstancedMesh(blockGeo, mat, maxTiles);
      mesh.castShadow = false;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      mesh.count = 0;
      scene.add(mesh);
      this.rockInstanced[id] = mesh;
    }

    // Ornate Glowing Precursor Vault Seal Blocks!
    const vaultMat = new THREE.MeshStandardMaterial({
      map: this.textures.vaultSeal.map,
      normalMap: this.textures.vaultSeal.normalMap,
      normalScale: new THREE.Vector2(1.35, 1.35),
      emissive: new THREE.Color(0x52ffe8),
      emissiveMap: this.textures.vaultSeal.emissiveMap,
      emissiveIntensity: 1.85,
      roughness: 0.26,
      metalness: 0.76,
    });
    const vaultMesh = new THREE.InstancedMesh(blockGeo, vaultMat, 128);
    vaultMesh.frustumCulled = false;
    vaultMesh.count = 0;
    scene.add(vaultMesh);
    this.rockInstanced[ROCK.VAULT_SEAL] = vaultMesh;
    this.vaultSealMat = vaultMat;

    // Volatile Glowing Crimson Plasma Core Blocks!
    const plasmaMat = new THREE.MeshStandardMaterial({
      map: this.textures.plasmaCore.map,
      normalMap: this.textures.plasmaCore.normalMap,
      normalScale: new THREE.Vector2(1.3, 1.3),
      emissive: new THREE.Color(0xff425e),
      emissiveMap: this.textures.plasmaCore.emissiveMap,
      emissiveIntensity: 1.95,
      roughness: 0.30,
      metalness: 0.30,
    });
    const plasmaMesh = new THREE.InstancedMesh(blockGeo, plasmaMat, 64);
    plasmaMesh.frustumCulled = false;
    plasmaMesh.count = 0;
    scene.add(plasmaMesh);
    this.rockInstanced[ROCK.PLASMA_CORE] = plasmaMesh;
    this.plasmaMat = plasmaMat;

    // Recessed Subterranean Cavern, Precursor Vault & Geode Back-Wall InstancedMeshes
    const backGeo = new THREE.PlaneGeometry(1.03, 1.03);
    this.cavernBackMesh = new THREE.InstancedMesh(
      backGeo,
      new THREE.MeshStandardMaterial({
        map: this.textures.cavernBack.map,
        normalMap: this.textures.cavernBack.normalMap,
        normalScale: new THREE.Vector2(0.95, 0.95),
        roughness: 0.88,
        metalness: 0.08,
      }),
      maxTiles,
    );
    this.cavernBackMesh.frustumCulled = false;
    this.cavernBackMesh.count = 0;
    scene.add(this.cavernBackMesh);

    this.vaultBackMesh = new THREE.InstancedMesh(
      backGeo,
      new THREE.MeshStandardMaterial({
        map: this.textures.vaultBack.map,
        normalMap: this.textures.vaultBack.normalMap,
        normalScale: new THREE.Vector2(1.1, 1.1),
        roughness: 0.48,
        metalness: 0.42,
      }),
      128,
    );
    this.vaultBackMesh.frustumCulled = false;
    this.vaultBackMesh.count = 0;
    scene.add(this.vaultBackMesh);

    // Living Crystal Geode Cavern Shimmering Back-Walls!
    this.geodeBackMesh = new THREE.InstancedMesh(
      backGeo,
      new THREE.MeshStandardMaterial({
        map: this.textures.geodeBack.map,
        normalMap: this.textures.geodeBack.normalMap,
        normalScale: new THREE.Vector2(1.15, 1.15),
        emissive: new THREE.Color(0x5a2078),
        emissiveIntensity: 0.58,
        roughness: 0.34,
        metalness: 0.32,
      }),
      128,
    );
    this.geodeBackMesh.frustumCulled = false;
    this.geodeBackMesh.count = 0;
    scene.add(this.geodeBackMesh);

    // Protruding 5-Shard 3D Mineral Crystal Geode Clusters (HDR bloom + PBR reflections!)
    this.crystalMesh = new THREE.InstancedMesh(
      buildCrystalClusterGeometry(),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.08,
        metalness: 0.28,
        envMapIntensity: 1.6,
      }),
      maxTiles * 2,
    );
    this.crystalMesh.frustumCulled = false;
    this.crystalMesh.count = 0;
    scene.add(this.crystalMesh);

    // Sonar-Revealed Secret Highlight Frames
    this.sonarFrameMesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(1.04, 1.04, 1.12),
      new THREE.MeshBasicMaterial({
        color: 0x62ffe8,
        wireframe: true,
        transparent: true,
        opacity: 0.68,
      }),
      256,
    );
    this.sonarFrameMesh.frustumCulled = false;
    this.sonarFrameMesh.count = 0;
    scene.add(this.sonarFrameMesh);

    // Hazard Pocket Volumetric Glow Cubes
    this.hazardMesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.96, 0.96, 0.96),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.26,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
      256,
    );
    this.hazardMesh.frustumCulled = false;
    this.hazardMesh.count = 0;
    scene.add(this.hazardMesh);

    // Active Drilling Glow Outline & Molten Laser-Cut Overlay Box
    this.drillHighlight = new THREE.Mesh(
      new THREE.BoxGeometry(1.06, 1.06, 1.18),
      new THREE.MeshBasicMaterial({
        color: 0x72f8ff,
        wireframe: true,
        transparent: true,
        opacity: 0.9,
      }),
    );
    this.drillHighlight.visible = false;
    scene.add(this.drillHighlight);

    this.drillHeatMat = new THREE.MeshBasicMaterial({
      color: 0xff8438,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.drillHeatMesh = new THREE.Mesh(new THREE.BoxGeometry(1.04, 1.04, 1.16), this.drillHeatMat);
    this.drillHeatMesh.visible = false;
    scene.add(this.drillHeatMesh);

    // Instanced 3D Loose Gem Pickups, Cargo Orbs, and Tumbling 3D Rock-Shard Particles!
    this.digDropsMesh = new THREE.InstancedMesh(
      new THREE.OctahedronGeometry(0.22, 0),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.08,
        metalness: 0.24,
      }),
      128,
    );
    this.digDropsMesh.frustumCulled = false;
    this.digDropsMesh.count = 0;
    scene.add(this.digDropsMesh);

    this.digOrbsMesh = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.14, 12, 12),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity: 0.95,
      }),
      128,
    );
    this.digOrbsMesh.frustumCulled = false;
    this.digOrbsMesh.count = 0;
    scene.add(this.digOrbsMesh);

    this.digParticlesMesh = new THREE.InstancedMesh(
      new THREE.DodecahedronGeometry(0.52, 0),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.45,
        metalness: 0.22,
      }),
      260,
    );
    this.digParticlesMesh.frustumCulled = false;
    this.digParticlesMesh.count = 0;
    scene.add(this.digParticlesMesh);

    // Seismic Charge 3D Canister & Blast Ring Pool
    this.chargeGroup = new THREE.Group();
    scene.add(this.chargeGroup);
    this.chargeLight = new THREE.PointLight(0xff7438, 0, 10, 1.5);
    scene.add(this.chargeLight);

    // Expanding 3D Sonar / Blast Wave Ring
    this.digWaveMat = new THREE.MeshBasicMaterial({
      color: 0x5ef7e4,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.digWaveMesh = new THREE.Mesh(new THREE.RingGeometry(0.94, 1.0, 72), this.digWaveMat);
    this.digWaveMesh.position.z = 0.65;
    this.digWaveMesh.visible = false;
    scene.add(this.digWaveMesh);

    // 3D Holographic Tutorial Reticle Ring for Glowing Ore Blocks & Rocket Hatch!
    this.tutorialDigMat = new THREE.MeshBasicMaterial({
      color: 0x66ffe8,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.tutorialDigBeacon = new THREE.Mesh(new THREE.RingGeometry(0.56, 0.68, 36), this.tutorialDigMat);
    this.tutorialDigBeacon.position.z = 0.72;
    this.tutorialDigBeacon.visible = false;
    scene.add(this.tutorialDigBeacon);
    this.tutorialDigHint = null;

    // Dynamic Relic Pedestal, Overdrive Shrine & Black-Box Slots
    this.relicRig = null;
    this.relicKey = '';
    this.shrineRig = createShrineModel();
    this.shrineRig.group.visible = false;
    scene.add(this.shrineRig.group);
    this.cacheRig = createBlackBoxModel();
    this.cacheRig.group.visible = false;
    scene.add(this.cacheRig.group);
    this.overdriveAura = new THREE.PointLight(0x63ffea, 0, 10, 1.5);
    scene.add(this.overdriveAura);
    this.lastTerrainSig = '';
  }

  // =========================================================================
  // 3. ACCURATE 3D RAYCAST PICKING (Mouse & Touch)
  // =========================================================================
  screenToWorld(sx, sy) {
    ndc.set((sx / this.width) * 2 - 1, -(sy / this.height) * 2 + 1);
    raycaster.setFromCamera(ndc, this.spaceCamera);
    tmpPlane.set(tmpVec.set(0, 0, 1), 0);
    const hit = new THREE.Vector3();
    if (!raycaster.ray.intersectPlane(tmpPlane, hit)) return { x: 0, y: 0 };
    return { x: hit.x, y: -hit.y };
  }

  screenToTile(sx, sy) {
    ndc.set((sx / this.width) * 2 - 1, -(sy / this.height) * 2 + 1);
    raycaster.setFromCamera(ndc, this.digCamera);
    tmpPlane.set(tmpVec.set(0, 0, 1), -0.45);
    const hit = new THREE.Vector3();
    if (!raycaster.ray.intersectPlane(tmpPlane, hit)) return { c: -1, r: -1 };
    return { c: Math.floor(hit.x), r: Math.floor(-hit.y) };
  }

  // =========================================================================
  // 4. RENDER DISPATCH
  // =========================================================================
  render(engine, dt) {
    if (this.disposed) return;
    if (engine.mode === 'dig' && engine.dig.map && engine.state.landed) {
      this._renderDig(engine, dt);
    } else {
      this._renderSpace(engine, dt);
    }
  }

  _project(camera, x, y, z) {
    tmpVec.set(x, y, z).project(camera);
    return {
      x: ((tmpVec.x + 1) * this.width) / 2,
      y: ((1 - tmpVec.y) * this.height) / 2,
      visible: tmpVec.z >= -1 && tmpVec.z <= 1,
    };
  }

  // ---------- Space Frame ----------
  _renderSpace(engine, dt) {
    const t = engine.time;
    const st = engine.state;
    const sp = engine.space;
    const cs = this.spaceCamState;

    // Reset dig camera init flag so returning to asteroid snaps smoothly
    this.digCamState.initialized = false;

    // Smooth exponential spring-damped chase camera with velocity lead & boost zoom-out
    const speed = Math.hypot(sp.vx, sp.vy);
    const minDim = Math.min(this.width, this.height);
    const baseZ = Math.max(580, Math.min(980, (760 * 740) / Math.max(360, minDim)));
    const targetZ = baseZ + (sp.boosting ? 135 : speed * 0.28);
    if (!cs.initialized) {
      cs.x = st.ship.x;
      cs.y = st.ship.y;
      cs.z = targetZ;
      cs.prevAngle = sp.angle;
      cs.initialized = true;
    } else {
      const follow = 1 - Math.exp(-9.5 * Math.min(0.05, dt));
      cs.x += (st.ship.x + sp.vx * 0.18 - cs.x) * follow;
      cs.y += (st.ship.y + sp.vy * 0.18 - cs.y) * follow;
      cs.z += (targetZ - cs.z) * (1 - Math.exp(-3.8 * Math.min(0.05, dt)));
    }

    const shakeX = sp.shake > 0 ? Math.sin(t * 67) * 14 * sp.shake : 0;
    const shakeY = sp.shake > 0 ? Math.cos(t * 53) * 14 * sp.shake : 0;

    // Dramatic ~16° tilt off-vertical so 3D reliefs, orbits & depth shine!
    this.spaceCamera.position.set(cs.x + shakeX, -(cs.y + shakeY) - cs.z * 0.26, cs.z);
    this.spaceCamera.lookAt(cs.x + shakeX, -(cs.y + shakeY), 0);
    this.spaceCamera.updateMatrixWorld();

    // Deep parallax nebula, ringed Saturnian gas giant & orbiting icy moon
    this.spaceNebula.position.set(cs.x * 0.85, -cs.y * 0.85, -1850);
    this.spacePlanet.position.set(cs.x * 0.82 - 760, -cs.y * 0.82 + 440, -1350);
    this.spacePlanetMesh.rotation.y = t * 0.032;
    const moonA = t * 0.11;
    this.spacePlanetMoon.position.set(Math.cos(moonA) * 1060, Math.sin(moonA) * 290, Math.sin(moonA) * 420);
    this.spacePlanetMoon.rotation.y = t * 0.18;

    // Subtle diffraction-star shimmer + camera-wrapped 3D streaming stardust motes!
    this.brightStarMat.opacity = 0.86 + 0.14 * Math.sin(t * 2.4);
    const wrapW = 1800;
    const wrapH = 1300;
    const posArr = this.dustPosAttr.array;
    const camX = cs.x;
    const camY = -cs.y;
    for (let i = 0; i < this.dustCount; i++) {
      const bx = this.dustBase[i * 3] + Math.sin(t * 0.4 + i) * 12;
      const by = this.dustBase[i * 3 + 1] + Math.cos(t * 0.35 + i) * 12;
      const dx = ((((bx - camX) % wrapW) + wrapW * 1.5) % wrapW) - wrapW * 0.5;
      const dy = ((((by - camY) % wrapH) + wrapH * 1.5) % wrapH) - wrapH * 0.5;
      posArr[i * 3] = camX + dx;
      posArr[i * 3 + 1] = camY + dy;
      posArr[i * 3 + 2] = this.dustBase[i * 3 + 2];
    }
    this.dustPosAttr.needsUpdate = true;
    this.dustMat.opacity = 0.34 + Math.min(0.38, speed / 750);

    // Update Stations
    for (const station of ALL_STATIONS) {
      this.stationModels.get(station.id)?.update(t, sp.nearbyStation?.id === station.id);
    }

    // Update Asteroids, Comets, Meteorites & Derelicts
    for (const body of ALL_BODIES) {
      const discovered = st.discovered.includes(body.id);
      const dist = Math.hypot(body.x - st.ship.x, body.y - st.ship.y);
      const visible = discovered || body.hiddenScanner <= st.upgrades.scanner || dist < 680;
      this.bodyModels.get(body.id)?.update(t, { nearby: sp.nearbyBody?.id === body.id, visible });
    }

    // Update Ancient Slipstream Wormhole Gates
    for (const gate of ALL_WORMHOLES) {
      const awakened = st.wormholes.includes(gate.id);
      const nearby = sp.nearbyWormhole?.id === gate.id;
      this.wormholeModels.get(gate.id)?.update(t, awakened, nearby);
    }

    // Update Drifting Salvage Pods
    for (let i = 0; i < this.podModels.length; i++) {
      const pm = this.podModels[i];
      const pod = sp.pods[i];
      if (pod && pod.respawn <= 0) {
        pm.group.visible = true;
        pm.group.position.set(pod.x, -pod.y, 10);
        pm.update(t, pod.phase);
      } else {
        pm.group.visible = false;
      }
    }

    // Update Sculpted 3D Blazing Golden Comet
    if (sp.comet) {
      this.cometRig.group.visible = true;
      this.cometRig.group.position.set(sp.comet.x, -sp.comet.y, 16);
      this.cometRig.update(t, sp.comet.vx, sp.comet.vy);
    } else {
      this.cometRig.group.visible = false;
    }

    // Update Hero 3D Rocket Ship with smooth turn banking, Mach shock diamonds & RCS attitude puffs!
    this.spaceShipAnchor.visible = !st.docked;
    if (!st.docked) {
      let dAngle = sp.angle - cs.prevAngle;
      while (dAngle > Math.PI) dAngle -= Math.PI * 2;
      while (dAngle < -Math.PI) dAngle += Math.PI * 2;
      cs.prevAngle = sp.angle;
      const angularRate = dt > 0.0005 ? dAngle / dt : 0;
      const targetBank = Math.max(-0.58, Math.min(0.58, angularRate * 0.22));
      cs.bank += (targetBank - cs.bank) * (1 - Math.exp(-11 * Math.min(0.05, dt)));

      this.spaceShipAnchor.position.set(st.ship.x, -st.ship.y, 12);
      this.spaceShipAnchor.rotation.z = -sp.angle;
      this.spaceShipBank.rotation.x = cs.bank;
      this.spaceRocket.applyUpgrades(st.upgrades, engine.cargoUsed() / Math.max(1, cargoCapacity(st.upgrades.cargo)));
      this.spaceRocket.animateFlight(t, {
        thrusting: sp.thrusting,
        boosting: sp.boosting,
        thrustersLv: st.upgrades.thrusters,
        bank: cs.bank,
        crownAura: engine.mastery().crownAura,
      });
    }

    // Update Space Exhaust & Ion Sparks (HDR boosted for lush bloom!)
    const pCount = Math.min(this.spaceParticleMax, sp.particles.length);
    for (let i = 0; i < pCount; i++) {
      const p = sp.particles[i];
      const a = Math.max(0.05, p.life / p.maxLife);
      dummy.position.set(p.x, -p.y, 8);
      const pAngle = Math.atan2(-(p.vy || 0), p.vx || 1);
      dummy.rotation.set(0, 0, pAngle);
      const s = p.size * (0.45 + 0.85 * a);
      dummy.scale.set(s * 1.45, s * 0.85, s * 0.85);
      dummy.updateMatrix();
      this.spaceParticlesMesh.setMatrixAt(i, dummy.matrix);
      tmpColor.set(p.color).multiplyScalar(1.45);
      this.spaceParticlesMesh.setColorAt(i, tmpColor);
    }
    this.spaceParticlesMesh.count = pCount;
    this.spaceParticlesMesh.instanceMatrix.needsUpdate = true;
    if (this.spaceParticlesMesh.instanceColor) this.spaceParticlesMesh.instanceColor.needsUpdate = true;

    // Update Space Sonar Wave
    if (sp.pulses.length > 0) {
      const p = sp.pulses[sp.pulses.length - 1];
      this.spaceSonarMesh.visible = true;
      this.spaceSonarMesh.position.set(p.x, -p.y, 10);
      this.spaceSonarMesh.scale.setScalar(Math.max(10, p.r));
      this.spaceSonarMat.opacity = Math.max(0, p.life * 0.8);
    } else {
      this.spaceSonarMesh.visible = false;
    }

    // Update 3D Holographic Tutorial Space Objective Beacon
    let tutDest = null;
    if (!st.tutorialDone && !st.docked) {
      const g = engine.activeGuide();
      if (g?.targetId) {
        tutDest = g.targetKind === 'station' ? STATION_DATA[g.targetId] : BODY_DATA[g.targetId];
      }
    }
    if (tutDest) {
      this.tutorialSpaceBeacon.visible = true;
      this.tutorialSpaceBeacon.position.set(tutDest.x, -tutDest.y, 11);
      const baseR = (tutDest.dockRadius || (tutDest.radius || 70) * 1.38);
      this.tutorialSpaceBeacon.scale.setScalar(baseR * (1 + 0.06 * Math.sin(t * 4.5)));
      this.tutorialSpaceBeacon.children[0].rotation.z = t * 0.65;
      this.tutorialSpaceBeacon.children[1].rotation.z = -t * 0.45;
    } else {
      this.tutorialSpaceBeacon.visible = false;
    }

    this._renderWithBloom(this.spaceScene, this.spaceCamera, { bloomStrength: 0.44, exposure: 1.15 });
    this._drawSpaceOverlay(engine);
  }

  _drawSpaceOverlay(engine) {
    const ctx = this.mctx;
    ctx.save();
    ctx.setTransform(this.mdpr, 0, 0, this.mdpr, 0, 0);
    ctx.clearRect(0, 0, this.width, this.height);

    const st = engine.state;
    const sp = engine.space;

    // Tutorial Guided Flight Vector & Target Spotlight Pill
    if (!st.tutorialDone && !st.docked) {
      const g = engine.activeGuide();
      const dest = g?.targetId
        ? (g.targetKind === 'station' ? STATION_DATA[g.targetId] : BODY_DATA[g.targetId])
        : null;
      if (dest) {
        const a = this._project(this.spaceCamera, st.ship.x, -st.ship.y, 10);
        const b = this._project(this.spaceCamera, dest.x, -dest.y, 10);
        if (a.visible && b.visible && !sp.autopilot) {
          ctx.save();
          ctx.setLineDash([9, 8]);
          ctx.lineDashOffset = -(engine.time * 36);
          ctx.strokeStyle = 'rgba(104, 255, 232, 0.46)';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
          ctx.restore();
        }
        const badgePt = this._project(
          this.spaceCamera,
          dest.x,
          -(dest.y - (dest.radius || 70) - 34),
          16,
        );
        if (badgePt.visible && badgePt.x > 60 && badgePt.x < this.width - 60 && badgePt.y > 54 && badgePt.y < this.height - 40) {
          const txt = g.index === 1 ? '★ PRESS [E] TO LAND' : g.index === 4 ? '★ RETURN & DOCK [E]' : '★ TUTORIAL TARGET';
          ctx.save();
          ctx.font = '800 11px system-ui, sans-serif';
          const tw = ctx.measureText(txt).width + 18;
          ctx.fillStyle = 'rgba(9, 18, 34, 0.88)';
          ctx.strokeStyle = '#68ffe8';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.roundRect(badgePt.x - tw / 2, badgePt.y - 11, tw, 22, 11);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#9effef';
          ctx.textAlign = 'center';
          ctx.fillText(txt, badgePt.x, badgePt.y + 4);
          ctx.restore();
        }
      }
    }

    // Autopilot trajectory dotted arc
    if (sp.autopilot && !st.docked) {
      const a = this._project(this.spaceCamera, st.ship.x, -st.ship.y, 10);
      const b = this._project(this.spaceCamera, sp.autopilot.x, -sp.autopilot.y, 10);
      if (a.visible && b.visible) {
        ctx.save();
        ctx.setLineDash([7, 7]);
        ctx.strokeStyle = 'rgba(255, 214, 120, 0.65)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        ctx.fillStyle = '#ffd97a';
        ctx.beginPath();
        ctx.arc(b.x, b.y, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Station Labels
    ctx.textAlign = 'center';
    for (const station of ALL_STATIONS) {
      const pt = this._project(this.spaceCamera, station.x, -(station.y + station.radius + 26), 14);
      if (!pt.visible || pt.x < -80 || pt.x > this.width + 80 || pt.y < -40 || pt.y > this.height + 40) continue;
      ctx.font = '700 13px system-ui, sans-serif';
      ctx.fillStyle = 'rgba(6, 10, 22, 0.78)';
      ctx.fillText(station.name, pt.x + 1, pt.y + 1);
      ctx.fillStyle = '#fff5df';
      ctx.fillText(station.name, pt.x, pt.y);
      ctx.font = '600 10.5px system-ui, sans-serif';
      ctx.fillStyle = station.accent;
      const sub =
        station.bonusCat === 'exotic'
          ? `MARKET · +${Math.round(station.bonusRate * 100)}% EXOTICS`
          : station.bonusCat === 'metal'
            ? `MARKET · +${Math.round(station.bonusRate * 100)}% METALS`
            : station.bonusCat === 'gem'
              ? `MARKET · +${Math.round(station.bonusRate * 100)}% GEMS`
              : 'BASE & MARKET';
      ctx.fillText(sub, pt.x, pt.y + 14);
    }

    // Asteroid / Meteorite Labels
    for (const body of ALL_BODIES) {
      const discovered = st.discovered.includes(body.id);
      const dist = Math.hypot(body.x - st.ship.x, body.y - st.ship.y);
      if (!discovered && body.hiddenScanner > st.upgrades.scanner && dist > 680) continue;
      const pt = this._project(this.spaceCamera, body.x, -(body.y + body.radius + 22), 14);
      if (!pt.visible || pt.x < -80 || pt.x > this.width + 80 || pt.y < 36 || pt.y > this.height - 20) continue;
      const nearby = sp.nearbyBody?.id === body.id;
      ctx.font = '700 12.5px system-ui, sans-serif';
      ctx.fillStyle = 'rgba(6, 10, 22, 0.8)';
      const title = discovered ? body.name : `Uncharted ${body.kind}`;
      ctx.fillText(title, pt.x + 1, pt.y + 1);
      ctx.fillStyle = nearby ? '#9cffea' : discovered ? '#f4eadc' : 'rgba(220, 228, 248, 0.78)';
      ctx.fillText(title, pt.x, pt.y);

      if (discovered) {
        const tags = [`Ring ${body.zone}`];
        if (body.hasVault && !st.openedVaults.includes(body.id)) tags.push('Vault');
        if (body.artifactId && !st.artifacts.includes(body.artifactId)) tags.push('Relic');
        if (body.hazard !== 'none') tags.push(body.hazard.toUpperCase());
        ctx.font = '600 10.5px system-ui, sans-serif';
        ctx.fillStyle = body.accent;
        ctx.fillText(tags.join(' · '), pt.x, pt.y + 14);
      }
    }

    // Wormhole Gate Labels
    for (const gate of ALL_WORMHOLES) {
      const awakened = st.wormholes.includes(gate.id);
      const dist = Math.hypot(gate.x - st.ship.x, gate.y - st.ship.y);
      if (!awakened && dist > 1100) continue;
      const pt = this._project(this.spaceCamera, gate.x, -(gate.y + gate.radius + 20), 14);
      if (!pt.visible || pt.x < -80 || pt.x > this.width + 80 || pt.y < 36 || pt.y > this.height - 20) continue;
      ctx.font = '700 12.5px system-ui, sans-serif';
      ctx.fillStyle = 'rgba(6, 10, 22, 0.84)';
      ctx.fillText(gate.name, pt.x + 1, pt.y + 1);
      ctx.fillStyle = awakened ? '#6effea' : '#ffd86b';
      ctx.fillText(gate.name, pt.x, pt.y);
      ctx.font = '600 10.5px system-ui, sans-serif';
      ctx.fillStyle = awakened ? '#c8a6ff' : '#ffd26b';
      ctx.fillText(awakened ? 'SLIPSTREAM LINKED · [E] 0-FUEL JUMP' : 'ANCIENT GATE · [E] AWAKEN', pt.x, pt.y + 14);
    }

    // Nearby Salvage Pod Labels
    for (const pod of sp.pods) {
      if (pod.respawn > 0) continue;
      const dist = Math.hypot(pod.x - st.ship.x, pod.y - st.ship.y);
      if (dist > 680) continue;
      const pt = this._project(this.spaceCamera, pod.x, -(pod.y + 30), 14);
      if (!pt.visible || pt.x < -60 || pt.x > this.width + 60 || pt.y < 36 || pt.y > this.height - 20) continue;
      ctx.font = '700 11.5px system-ui, sans-serif';
      ctx.fillStyle = 'rgba(6, 10, 22, 0.8)';
      ctx.fillText('Salvage Pod', pt.x + 1, pt.y + 1);
      ctx.fillStyle = '#ffd26b';
      ctx.fillText('Salvage Pod', pt.x, pt.y);
    }

    // Blazing Golden Comet Label
    if (sp.comet) {
      const pt = this._project(this.spaceCamera, sp.comet.x, -(sp.comet.y + 38), 16);
      if (pt.visible && pt.x > 0 && pt.x < this.width && pt.y > 36 && pt.y < this.height - 20) {
        ctx.font = '700 13px system-ui, sans-serif';
        ctx.fillStyle = 'rgba(6, 10, 22, 0.85)';
        ctx.fillText('☄ GOLDEN COMET!', pt.x + 1, pt.y + 1);
        ctx.fillStyle = '#ffe878';
        ctx.fillText('☄ GOLDEN COMET!', pt.x, pt.y);
      }
    }

    // Screen-Edge Wayfinder Compass Chevrons
    if (!st.docked) {
      const sx = st.ship.x;
      const sy = st.ship.y;
      const rx = this.width * 0.42;
      const ry = this.height * 0.36;
      const points = [];
      if (sp.comet) {
        points.push({ x: sp.comet.x, y: sp.comet.y, label: '☄ GOLDEN COMET', color: '#ffe866', priority: true });
      }
      const guide = engine.activeGuide();
      if (guide?.targetId) {
        const gt = guide.targetKind === 'station' ? STATION_DATA[guide.targetId] : BODY_DATA[guide.targetId];
        if (gt) {
          points.push({ x: gt.x, y: gt.y, label: `★ ${gt.name}`, color: '#6effe8', priority: true });
        }
      }
      const near = nearestStation(sx, sy, st.discoveredStations).station;
      if (!points.some((p) => p.x === near.x && p.y === near.y)) {
        points.push({ x: near.x, y: near.y, label: near.name, color: '#ffd26b' });
      }
      if (st.contract && st.contract.station !== near.id) {
        const cs = STATION_DATA[st.contract.station];
        if (cs && !points.some((p) => p.x === cs.x && p.y === cs.y)) {
          points.push({ x: cs.x, y: cs.y, label: `${cs.name} ★`, color: '#ffd26b' });
        }
      }
      const visibleBodies = ALL_BODIES
        .filter((b) => b.hiddenScanner <= st.upgrades.scanner || st.discovered.includes(b.id))
        .map((b) => ({ b, d: Math.hypot(b.x - sx, b.y - sy) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, 3);
      for (const item of visibleBodies) {
        if (!points.some((p) => p.x === item.b.x && p.y === item.b.y)) {
          points.push({ x: item.b.x, y: item.b.y, label: item.b.name, color: item.b.accent });
        }
      }

      for (const p of points) {
        const proj = this._project(this.spaceCamera, p.x, -p.y, 0);
        if (proj.visible && proj.x > 60 && proj.x < this.width - 60 && proj.y > 60 && proj.y < this.height - 60) continue;
        const dx = p.x - sx;
        const dy = p.y - sy;
        const a = Math.atan2(dy, dx);
        const px = this.width / 2 + Math.cos(a) * rx;
        const py = this.height / 2 + Math.sin(a) * ry;
        const distM = Math.round(Math.hypot(dx, dy));

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(a);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(9, 0);
        ctx.lineTo(-6, -5.5);
        ctx.lineTo(-3, 0);
        ctx.lineTo(-6, 5.5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        ctx.font = '600 11px system-ui, sans-serif';
        ctx.fillStyle = 'rgba(6, 10, 22, 0.8)';
        ctx.fillText(`${p.label} · ${distM}m`, px + 1, py + 17);
        ctx.fillStyle = p.color;
        ctx.fillText(`${p.label} · ${distM}m`, px, py + 16);
      }
    }

    ctx.restore();
  }

  // ---------- 3D Cutaway Asteroid Digging Frame ----------
  _syncDigTerrain(engine) {
    const map = engine.dig.map;
    const landed = engine.state.landed;
    if (!map || !landed) return;

    const dtgt = engine.dig.drillTarget;
    const drillSig = dtgt ? `${dtgt.c},${dtgt.r}` : 'idle';
    const pxTile = Math.floor(landed.px);
    const pyTile = Math.floor(landed.py);
    const sig = `${map.bodyId}|${map.seed}|${map.totalOre}|${pxTile}|${pyTile}|${drillSig}|${engine.dig.pulses.length}|${engine.state.openedVaults.length}`;
    if (sig === this.lastTerrainSig && !this._terrainForceDirty) return;
    this.lastTerrainSig = sig;
    this._terrainForceDirty = false;

    const counts = {
      [ROCK.REGOLITH]: 0,
      [ROCK.BASALT]: 0,
      [ROCK.TITANIUM]: 0,
      [ROCK.OBSIDIAN]: 0,
      [ROCK.VOIDSTONE]: 0,
      [ROCK.VAULT_SEAL]: 0,
      [ROCK.BEDROCK]: 0,
      [ROCK.STARSTEEL]: 0,
      [ROCK.QUANTUM]: 0,
      [ROCK.DIAMONDITE]: 0,
      [ROCK.PLASMA_CORE]: 0,
    };
    let backCount = 0;
    let vaultBackCount = 0;
    let geodeBackCount = 0;
    let crystalCount = 0;
    let sonarCount = 0;
    let hazardCount = 0;

    const bodyTint = new THREE.Color(map.body.color);
    const shadowCol = new THREE.Color(0x131729);
    const brightWhite = new THREE.Color(0xffffff);
    const surfaceTint = new THREE.Color(map.body.rimColor);
    heatColor.setHex(0xff8442);

    // Sync background surface boulder tint to this world's rock palette!
    this.horizonBoulderMat.color.copy(bodyTint).multiplyScalar(1.05);

    const minRow = Math.max(SURFACE_ROW, pyTile - 11);
    const maxRow = Math.min(GRID_ROWS - 1, pyTile + 12);

    for (let r = minRow; r <= maxRow; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const idx = tileIndex(c, r);
        const rk = map.rock[idx];
        const scanned = !!map.scanned[idx];
        const distPlayer = Math.hypot(c + 0.5 - landed.px, r + 0.5 - landed.py);
        const lit = r <= SURFACE_ROW || scanned || distPlayer < lampRadius(engine.state.upgrades.lamp) + 0.95;
        const x = c + 0.5;
        const y = -(r + 0.5);
        const h = ((c * 73856093) ^ (r * 19349663)) >>> 0;

        // Recessed tunnel/vault/geode back wall behind excavated spaces
        if (rk === ROCK.EMPTY) {
          dummy.position.set(x, y, -0.58);
          dummy.rotation.set(0, 0, (h & 3) * (Math.PI * 0.5));
          dummy.scale.set(1, 1, 1);
          dummy.updateMatrix();
          if (map.vaultRoom[idx] && scanned) {
            this.vaultBackMesh.setMatrixAt(vaultBackCount++, dummy.matrix);
          } else if (map.geodeRoom?.[idx] && scanned && geodeBackCount < 128) {
            this.geodeBackMesh.setMatrixAt(geodeBackCount++, dummy.matrix);
          } else {
            this.cavernBackMesh.setMatrixAt(backCount, dummy.matrix);
            this.cavernBackMesh.setColorAt(backCount, scanned ? brightWhite : shadowCol);
            backCount++;
          }
        } else {
          // Sculpted 3D Rock Block with per-tile 90° Z-rotation, crag tilt & active laser fracture!
          const visualRock = (rk === ROCK.VAULT_SEAL || rk === ROCK.PLASMA_CORE) && !lit ? ROCK.BEDROCK : rk;
          const mesh = this.rockInstanced[visualRock];
          const isDrilling = dtgt && dtgt.c === c && dtgt.r === r;
          const drillFrac = isDrilling ? Math.min(1, dtgt.progress / Math.max(0.05, dtgt.hp)) : 0;

          if (mesh) {
            const i = counts[visualRock]++;
            const keepUpright = visualRock === ROCK.VAULT_SEAL;
            const rotZ = keepUpright ? 0 : (h & 3) * (Math.PI * 0.5);
            const tiltX = keepUpright ? 0 : (((h >> 2) & 7) - 3.5) * 0.014;
            const tiltY = keepUpright ? 0 : (((h >> 5) & 7) - 3.5) * 0.014;
            const dz = keepUpright ? 0.02 : (((h >> 8) & 7) - 3.5) * 0.015;
            const baseScale = keepUpright ? 1.0 : 1.0 + ((h >> 11) & 3) * 0.008;

            const jx = isDrilling ? Math.sin(engine.time * 68) * (0.022 + drillFrac * 0.025) : 0;
            const jy = isDrilling ? Math.cos(engine.time * 59) * (0.022 + drillFrac * 0.025) : 0;
            const shrink = isDrilling ? 1 - drillFrac * 0.11 : 1;

            dummy.position.set(x + jx, y + jy, dz);
            dummy.rotation.set(tiltX, tiltY, rotZ);
            dummy.scale.setScalar(baseScale * shrink);
            dummy.updateMatrix();
            mesh.setMatrixAt(i, dummy.matrix);

            if (!lit) {
              tmpColor.copy(shadowCol);
            } else if (rk === ROCK.REGOLITH) {
              tmpColor.copy(r === SURFACE_ROW ? surfaceTint : bodyTint).multiplyScalar(1.22);
            } else {
              tmpColor.copy(brightWhite);
            }
            if (isDrilling) {
              tmpColor.lerp(heatColor, drillFrac * 0.65).multiplyScalar(1 + drillFrac * 0.55);
            }
            mesh.setColorAt(i, tmpColor);
          }

          // Protruding 5-Shard 3D Crystal Geode Clusters!
          const mId = map.mineral[idx];
          if (mId && lit && crystalCount < this.crystalMesh.instanceMatrix.count - 2) {
            const m = MINERAL_DATA[mId];
            tmpColor.set(m.glow).multiplyScalar(1.95);
            const angA = ((h & 15) / 15) * Math.PI * 2;
            dummy.position.set(x - 0.10, y + 0.05, 0.56);
            dummy.rotation.set(0.38, 0.25, angA);
            dummy.scale.setScalar(1.08);
            dummy.updateMatrix();
            this.crystalMesh.setMatrixAt(crystalCount, dummy.matrix);
            this.crystalMesh.setColorAt(crystalCount, tmpColor);
            crystalCount++;

            tmpColor.set(m.color).multiplyScalar(1.65);
            dummy.position.set(x + 0.16, y - 0.12, 0.54);
            dummy.rotation.set(-0.28, -0.32, angA + 1.8);
            dummy.scale.setScalar(0.74);
            dummy.updateMatrix();
            this.crystalMesh.setMatrixAt(crystalCount, dummy.matrix);
            this.crystalMesh.setColorAt(crystalCount, tmpColor);
            crystalCount++;
          }

          // Sonar highlight frame around scanned hidden vaults & motherlodes
          if (scanned && (map.secret[idx] || rk === ROCK.VAULT_SEAL) && distPlayer > 2.2 && sonarCount < 256) {
            dummy.position.set(x, y, 0.04);
            dummy.rotation.set(0, 0, 0);
            dummy.scale.set(1, 1, 1);
            dummy.updateMatrix();
            this.sonarFrameMesh.setMatrixAt(sonarCount, dummy.matrix);
            tmpColor.setHex(rk === ROCK.VAULT_SEAL ? 0xffe278 : 0x5ef7e4);
            this.sonarFrameMesh.setColorAt(sonarCount, tmpColor);
            sonarCount++;
          }
        }

        // Hazard Aura Cubes (Heat / Cryo / Radiation)
        const haz = map.hazard[idx];
        if (haz && (rk === ROCK.EMPTY || scanned) && hazardCount < 256) {
          dummy.position.set(x, y, rk === ROCK.EMPTY ? 0.0 : 0.12);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(1, 1, 1);
          dummy.updateMatrix();
          this.hazardMesh.setMatrixAt(hazardCount, dummy.matrix);
          tmpColor.setHex(haz === 'heat' ? 0xff5a28 : haz === 'cryo' ? 0x4ae6ff : 0x6bff72);
          this.hazardMesh.setColorAt(hazardCount, tmpColor);
          hazardCount++;
        }
      }
    }

    for (const [id, mesh] of Object.entries(this.rockInstanced)) {
      mesh.count = counts[id] || 0;
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
    this.cavernBackMesh.count = backCount;
    this.cavernBackMesh.instanceMatrix.needsUpdate = true;
    if (this.cavernBackMesh.instanceColor) this.cavernBackMesh.instanceColor.needsUpdate = true;

    this.vaultBackMesh.count = vaultBackCount;
    this.vaultBackMesh.instanceMatrix.needsUpdate = true;

    this.geodeBackMesh.count = geodeBackCount;
    this.geodeBackMesh.instanceMatrix.needsUpdate = true;

    this.crystalMesh.count = crystalCount;
    this.crystalMesh.instanceMatrix.needsUpdate = true;
    if (this.crystalMesh.instanceColor) this.crystalMesh.instanceColor.needsUpdate = true;

    this.sonarFrameMesh.count = sonarCount;
    this.sonarFrameMesh.instanceMatrix.needsUpdate = true;
    if (this.sonarFrameMesh.instanceColor) this.sonarFrameMesh.instanceColor.needsUpdate = true;

    this.hazardMesh.count = hazardCount;
    this.hazardMesh.instanceMatrix.needsUpdate = true;
    if (this.hazardMesh.instanceColor) this.hazardMesh.instanceColor.needsUpdate = true;
  }

  _renderDig(engine, dt) {
    const t = engine.time;
    const st = engine.state;
    const dg = engine.dig;
    const map = dg.map;
    const landed = st.landed;
    const dc = this.digCamState;

    // Reset space camera init flag so launch eases cleanly
    this.spaceCamState.initialized = false;

    // Sync instanced sculpted 3D terrain
    this._syncDigTerrain(engine);

    // Pulse vault seal rune glow & volatile crimson plasma cores
    this.vaultSealMat.emissiveIntensity = 1.45 + 0.75 * Math.sin(t * 3.5);
    if (this.plasmaMat) {
      this.plasmaMat.emissiveIntensity = 1.5 + 1.05 * (0.5 + 0.5 * Math.sin(t * 7.5));
    }
    this.digPlanet.rotation.y = t * 0.04;

    // Update Landed 3D Rocket Ship, Tractor Halo, Pad Approach LEDs & Venting Cryo-Steam!
    this.landedRocket.applyUpgrades(st.upgrades, engine.cargoUsed() / Math.max(1, cargoCapacity(st.upgrades.cargo)));
    this.landedRocket.animateLanded(t, dg.nearRocket);
    if (this.landedRocket.hatchLight) {
      this.landedRocket.hatchLight.intensity = (dg.nearRocket ? 3.2 : 2.1) + Math.sin(t * 4) * 0.35;
    }
    this.padLedMat.color.setHex(dg.nearRocket ? 0x68ffe4 : 0xffb84d);

    for (const wisp of this.padSteam) {
      const cycle = ((t * 0.48 + wisp.phase) % (Math.PI * 2)) / (Math.PI * 2);
      wisp.sprite.position.set(
        PAD_CENTER_X + wisp.side * (0.72 + cycle * 1.35),
        -SURFACE_ROW + 0.22 + cycle * 0.85,
        0.55,
      );
      const sc = 0.45 + cycle * 1.15;
      wisp.sprite.scale.set(sc, sc * 0.72, 1);
      wisp.sprite.material.opacity = Math.sin(cycle * Math.PI) * 0.16;
    }

    // Update Articulated 3D Exo-Suit Prospector (frame-rate-independent dt!)
    this.prospector.update(t, {
      px: landed.px,
      py: landed.py,
      vx: dg.vx,
      vy: dg.vy,
      facing: dg.facing,
      grounded: dg.grounded,
      jetting: dg.jetting,
      drillTarget: dg.drillTarget,
      drillLv: st.upgrades.drill,
      packFrac: engine.packUsed() / Math.max(1, packCapacity(st.upgrades.cargo)),
      lampLv: st.upgrades.lamp,
      dt,
    });

    // Active Drill Target Fracture Wireframe & Progressive Molten Laser Glow
    if (dg.drillTarget) {
      const frac = Math.min(1, dg.drillTarget.progress / Math.max(0.05, dg.drillTarget.hp));
      const jx = Math.sin(t * 68) * (0.018 + frac * 0.024);
      const jy = Math.cos(t * 59) * (0.018 + frac * 0.024);
      this.drillHighlight.visible = true;
      this.drillHighlight.position.set(dg.drillTarget.c + 0.5 + jx, -(dg.drillTarget.r + 0.5) + jy, 0.06);
      const pulse = 1 + Math.sin(t * 38) * 0.03;
      this.drillHighlight.scale.setScalar(pulse);

      this.drillHeatMesh.visible = true;
      this.drillHeatMesh.position.copy(this.drillHighlight.position);
      this.drillHeatMat.opacity = 0.10 + frac * 0.36;
    } else {
      this.drillHighlight.visible = false;
      this.drillHeatMesh.visible = false;
    }

    // Update Legendary Artifact 3D Pedestal inside Secret Vault
    const artKey = map.artifactPos && map.scanned[tileIndex(map.artifactPos.c, map.artifactPos.r)]
      ? `${map.bodyId}:${map.artifactPos.id}`
      : '';
    if (artKey !== this.relicKey) {
      if (this.relicRig) {
        this.digScene.remove(this.relicRig.group);
        this.relicRig = null;
      }
      this.relicKey = artKey;
      if (artKey) {
        this.relicRig = createRelicModel(ARTIFACT_DATA[map.artifactPos.id]);
        this.relicRig.group.position.set(map.artifactPos.c + 0.5, -(map.artifactPos.r + 0.5), 0.1);
        this.digScene.add(this.relicRig.group);
      }
    }
    if (this.relicRig) this.relicRig.update(t);

    // Update Ancient Overdrive Shrine & Lost Prospector Black-Box 3D Props!
    if (map.shrinePos && map.scanned[tileIndex(map.shrinePos.c, map.shrinePos.r)]) {
      this.shrineRig.group.visible = true;
      this.shrineRig.group.position.set(map.shrinePos.c + 0.5, -(map.shrinePos.r + 0.5), 0.12);
      this.shrineRig.update(t);
    } else {
      this.shrineRig.group.visible = false;
    }

    if (map.cachePos && map.scanned[tileIndex(map.cachePos.c, map.cachePos.r)]) {
      this.cacheRig.group.visible = true;
      this.cacheRig.group.position.set(map.cachePos.c + 0.5, -(map.cachePos.r + 0.5), 0.12);
      this.cacheRig.update(t);
    } else {
      this.cacheRig.group.visible = false;
    }

    // Overdrive Aura Light around Prospector when active!
    if (dg.overdriveTimer > 0) {
      this.overdriveAura.position.set(landed.px, -landed.py, 1.3);
      this.overdriveAura.intensity = 9.5 + Math.sin(t * 14) * 3.0;
    } else {
      this.overdriveAura.intensity = 0;
    }

    // Update Loose 3D Bouncing Gem Pickups
    const dropCount = Math.min(128, dg.drops.length);
    for (let i = 0; i < dropCount; i++) {
      const d = dg.drops[i];
      const m = MINERAL_DATA[d.mineral];
      dummy.position.set(d.x, -d.y + Math.sin(t * 6 + d.age * 4) * 0.08, 0.25);
      dummy.rotation.set(t * 2.5 + i, t * 3.1, 0);
      dummy.scale.set(1, 1.25, 1);
      dummy.updateMatrix();
      this.digDropsMesh.setMatrixAt(i, dummy.matrix);
      tmpColor.set(m.glow).multiplyScalar(1.9);
      this.digDropsMesh.setColorAt(i, tmpColor);
    }
    this.digDropsMesh.count = dropCount;
    this.digDropsMesh.instanceMatrix.needsUpdate = true;
    if (this.digDropsMesh.instanceColor) this.digDropsMesh.instanceColor.needsUpdate = true;

    // Update Arcing 3D Cargo Deposit Orbs
    let orbCount = 0;
    for (let i = 0; i < dg.orbs.length && orbCount < 128; i++) {
      const orb = dg.orbs[i];
      if (orb.t < 0) continue;
      const u = Math.min(1, orb.t);
      const ox = orb.sx + (orb.tx - orb.sx) * u;
      const oy = orb.sy + (orb.ty - orb.sy) * u - Math.sin(u * Math.PI) * 1.45;
      dummy.position.set(ox, -oy, 0.65 + Math.sin(u * Math.PI) * 0.8);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1.15);
      dummy.updateMatrix();
      this.digOrbsMesh.setMatrixAt(orbCount, dummy.matrix);
      tmpColor.set(orb.color).multiplyScalar(1.6);
      this.digOrbsMesh.setColorAt(orbCount, tmpColor);
      orbCount++;
    }
    this.digOrbsMesh.count = orbCount;
    this.digOrbsMesh.instanceMatrix.needsUpdate = true;
    if (this.digOrbsMesh.instanceColor) this.digOrbsMesh.instanceColor.needsUpdate = true;

    // Update Tumbling 3D Rock-Shard Chips & Laser Sparks
    const ptCount = Math.min(260, dg.particles.length);
    for (let i = 0; i < ptCount; i++) {
      const p = dg.particles[i];
      const a = Math.max(0.05, p.life / p.maxLife);
      dummy.position.set(p.x, -p.y, 0.44 + (i % 5) * 0.05);
      dummy.rotation.set(t * 9 + i * 1.3, t * 7 + i * 0.9, t * 5 + i);
      const s = p.size * 1.55 * a;
      dummy.scale.set(s * 1.2, s * 0.85, s);
      dummy.updateMatrix();
      this.digParticlesMesh.setMatrixAt(i, dummy.matrix);
      tmpColor.set(p.color).multiplyScalar(1.35);
      this.digParticlesMesh.setColorAt(i, tmpColor);
    }
    this.digParticlesMesh.count = ptCount;
    this.digParticlesMesh.instanceMatrix.needsUpdate = true;
    if (this.digParticlesMesh.instanceColor) this.digParticlesMesh.instanceColor.needsUpdate = true;

    // Update 3D Seismic Breacher Charges
    while (this.chargeGroup.children.length > dg.charges.length) {
      this.chargeGroup.remove(this.chargeGroup.children[this.chargeGroup.children.length - 1]);
    }
    while (this.chargeGroup.children.length < dg.charges.length) {
      const wrap = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.18, 0.24, 14),
        new THREE.MeshStandardMaterial({ color: 0xff5a36, emissive: 0xff451a, emissiveIntensity: 2.1 }),
      );
      body.rotation.x = Math.PI / 2;
      wrap.add(body);
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.92, 1.0, 36),
        new THREE.MeshBasicMaterial({ color: 0xff8244, transparent: true, opacity: 0.58, side: THREE.DoubleSide }),
      );
      ring.position.z = 0.22;
      wrap.add(ring);
      this.chargeGroup.add(wrap);
    }
    if (dg.charges.length > 0) {
      const first = dg.charges[0];
      this.chargeLight.position.set(first.x, -first.y, 0.8);
      this.chargeLight.intensity = Math.sin(t * 26) > 0 ? 11 : 3;
      dg.charges.forEach((ch, idx) => {
        const g = this.chargeGroup.children[idx];
        g.position.set(ch.x, -ch.y, 0.35);
        g.children[1].scale.setScalar(ch.radius);
      });
    } else {
      this.chargeLight.intensity = 0;
    }

    // Update 3D Sonar / Blast Wave Ring
    if (dg.pulses.length > 0) {
      const p = dg.pulses[dg.pulses.length - 1];
      this.digWaveMesh.visible = true;
      this.digWaveMesh.position.set(p.x, -p.y, 0.65);
      this.digWaveMesh.scale.setScalar(Math.max(0.4, p.r));
      this.digWaveMat.color.setHex(p.blast ? 0xff9a44 : 0x5ef7e4);
      this.digWaveMat.opacity = Math.max(0, p.life * 0.9);
    } else {
      this.digWaveMesh.visible = false;
    }

    // Smooth exponential spring-damped 3D Digging Camera with subtle velocity lead
    const aspect = this.width / this.height;
    const camZ = aspect < 0.85 ? 17.5 : aspect > 1.8 ? 12.2 : 14.4;
    const leadX = Math.max(-0.55, Math.min(0.55, dg.vx * 0.08));
    const leadY = Math.max(-0.45, Math.min(0.65, dg.vy * 0.06));
    const targetX = Math.max(5.5, Math.min(GRID_COLS - 5.5, landed.px + leadX));
    const targetY = Math.max(0.9, Math.min(GRID_ROWS - 4.5, landed.py + 0.35 + leadY));
    if (!dc.initialized) {
      dc.x = targetX;
      dc.y = targetY;
      dc.initialized = true;
    } else {
      const follow = 1 - Math.exp(-10.5 * Math.min(0.05, dt));
      dc.x += (targetX - dc.x) * follow;
      dc.y += (targetY - dc.y) * follow;
    }

    const shakeX = dg.shake > 0 ? Math.sin(t * 71) * 0.32 * dg.shake : 0;
    const shakeY = dg.shake > 0 ? Math.cos(t * 59) * 0.32 * dg.shake : 0;

    this.digCamera.position.set(dc.x + shakeX, -(dc.y + shakeY) + 1.45, camZ);
    this.digCamera.lookAt(dc.x + shakeX, -(dc.y + shakeY), 0);
    this.digCamera.updateMatrixWorld();

    // Update 3D Holographic Tutorial Digging Reticle & World Coaching Hint!
    this.tutorialDigHint = null;
    if (!st.tutorialDone) {
      if (st.tutorialStep === 2) {
        // Highlight nearest unmined glowing mineral block!
        let bestD = Infinity;
        let bestC = -1;
        let bestR = -1;
        const c0 = Math.max(1, Math.floor(landed.px) - 8);
        const c1 = Math.min(GRID_COLS - 2, Math.floor(landed.px) + 8);
        const r0 = Math.max(SURFACE_ROW, Math.floor(landed.py) - 4);
        const r1 = Math.min(GRID_ROWS - 2, Math.floor(landed.py) + 9);
        for (let r = r0; r <= r1; r++) {
          for (let c = c0; c <= c1; c++) {
            const idx = tileIndex(c, r);
            if (map.rock[idx] !== ROCK.EMPTY && map.mineral[idx]) {
              const d = Math.hypot(c + 0.5 - landed.px, r + 0.5 - landed.py);
              if (d < bestD) {
                bestD = d;
                bestC = c;
                bestR = r;
              }
            }
          }
        }
        if (bestC >= 0) {
          this.tutorialDigBeacon.visible = true;
          this.tutorialDigBeacon.position.set(bestC + 0.5, -(bestR + 0.5), 0.74);
          this.tutorialDigBeacon.scale.setScalar(1.0 + 0.14 * Math.sin(t * 6.5));
          this.tutorialDigBeacon.rotation.z = t * 1.4;
          this.tutorialDigMat.color.setHex(0x66ffe8);
          const askSonar = engine.hasTrainingSonar() && !engine.tutorialSonarUsed && st.mineralsMined >= 1;
          this.tutorialDigHint = {
            x: bestC + 0.5,
            y: bestR - 0.35,
            label: askSonar ? '▼ DRILL ORE · TRY SONAR [Q]!' : '▼ DRILL GLOWING ORE [S / ▼]',
            color: '#72ffe8',
          };
        } else {
          this.tutorialDigBeacon.visible = false;
        }
      } else if (st.tutorialStep === 3 || st.tutorialStep === 4) {
        this.tutorialDigBeacon.visible = true;
        this.tutorialDigBeacon.position.set(PAD_CENTER_X, -(SURFACE_ROW - 0.65), 0.74);
        this.tutorialDigBeacon.scale.setScalar(1.55 + 0.16 * Math.sin(t * 5.2));
        this.tutorialDigBeacon.rotation.z = -t * 1.1;
        this.tutorialDigMat.color.setHex(st.tutorialStep === 3 ? 0xffd968 : 0x66ffe8);
        if (landed.py <= SURFACE_ROW + 3.2) {
          this.tutorialDigHint = {
            x: PAD_CENTER_X,
            y: SURFACE_ROW - 1.7,
            label:
              st.tutorialStep === 3
                ? '▲ JETPACK TO HATCH [Space / W]'
                : dg.nearRocket
                  ? '★ PRESS [E] TO BOARD & LAUNCH'
                  : '▲ STEP TO HATCH & PRESS [E]',
            color: st.tutorialStep === 3 ? '#ffe078' : '#72ffe8',
          };
        }
      } else {
        this.tutorialDigBeacon.visible = false;
      }
    } else {
      this.tutorialDigBeacon.visible = false;
    }

    this._renderWithBloom(this.digScene, this.digCamera, { bloomStrength: 0.30, exposure: 1.14 });
    this._drawDigOverlay(engine);
  }

  _drawDigOverlay(engine) {
    const ctx = this.mctx;
    ctx.save();
    ctx.setTransform(this.mdpr, 0, 0, this.mdpr, 0, 0);
    ctx.clearRect(0, 0, this.width, this.height);

    const dg = engine.dig;
    const landed = engine.state.landed;
    if (!landed) {
      ctx.restore();
      return;
    }

    // Label cleanly above the parked 3D Rocket Spire (stay clear of top bar & mobile guide pill!)
    const rTop = this._project(this.digCamera, PAD_CENTER_X, -(SURFACE_ROW - 5.2), 0.2);
    const minLabelY = this.width <= 640 ? 152 : 52;
    if (rTop.visible && rTop.y > minLabelY && rTop.y < this.height - 20) {
      ctx.font = '700 12px system-ui, sans-serif';
      ctx.textAlign = 'center';
      const txt = dg.nearRocket ? 'CARGO HATCH OPEN · [E] LAUNCH' : 'ROCKET CARGO HATCH';
      ctx.fillStyle = 'rgba(6, 10, 22, 0.78)';
      ctx.fillText(txt, rTop.x + 1, rTop.y + 1);
      ctx.fillStyle = dg.nearRocket ? '#88ffe8' : '#ffe3a8';
      ctx.fillText(txt, rTop.x, rTop.y);
    }

    // Floating 3D Tutorial Coaching Callout Pill (Drill Glowing Ore / Jetpack to Hatch / Press [E])
    if (this.tutorialDigHint) {
      const hp = this._project(this.digCamera, this.tutorialDigHint.x, -this.tutorialDigHint.y, 0.85);
      const minHintY = this.width <= 640 ? 158 : 58;
      if (hp.visible && hp.x > 70 && hp.x < this.width - 70 && hp.y > minHintY && hp.y < this.height - 64) {
        ctx.save();
        ctx.font = '800 11px system-ui, sans-serif';
        const tw = ctx.measureText(this.tutorialDigHint.label).width + 18;
        ctx.fillStyle = 'rgba(8, 16, 32, 0.9)';
        ctx.strokeStyle = this.tutorialDigHint.color;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(hp.x - tw / 2, hp.y - 11, tw, 22, 11);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = this.tutorialDigHint.color;
        ctx.textAlign = 'center';
        ctx.fillText(this.tutorialDigHint.label, hp.x, hp.y + 4);
        ctx.restore();
      }
    }

    // Active Drill Progress Bar projected right on target rock block
    if (dg.drillTarget) {
      const frac = Math.min(1, dg.drillTarget.progress / Math.max(0.05, dg.drillTarget.hp));
      const tp = this._project(this.digCamera, dg.drillTarget.c + 0.5, -(dg.drillTarget.r + 0.85), 0.65);
      if (tp.visible) {
        ctx.fillStyle = 'rgba(6, 10, 22, 0.82)';
        ctx.fillRect(tp.x - 22, tp.y - 3, 44, 6);
        ctx.fillStyle = '#6cf7ff';
        ctx.fillRect(tp.x - 21, tp.y - 2, 42 * frac, 4);
      }
    }

    // Crisp Floating World Popups (+1 Star Quartz, +N Loaded to Rocket, Secret Vault Breached!)
    ctx.font = '700 13px system-ui, sans-serif';
    ctx.textAlign = 'center';
    for (const pop of dg.popups) {
      const pp = this._project(this.digCamera, pop.x, -pop.y, 0.8);
      if (!pp.visible) continue;
      ctx.globalAlpha = Math.min(1, pop.life);
      ctx.fillStyle = 'rgba(6, 10, 22, 0.82)';
      ctx.fillText(pop.text, pp.x + 1, pp.y + 1);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, pp.x, pp.y);
    }
    ctx.globalAlpha = 1;

    // Off-screen Rocket Return Beacon Arrow when deep underground
    if (landed.py > SURFACE_ROW + 2.5) {
      const rp = this._project(this.digCamera, PAD_CENTER_X, -SURFACE_ROW, 0);
      const clampedX = Math.max(82, Math.min(this.width - 82, rp.x));
      const depthM = Math.max(0, Math.round((landed.py - SURFACE_ROW) * 4));
      const topY = this.width <= 1020 && this.height > 460 ? 88 : 66;
      ctx.save();
      ctx.translate(clampedX, topY);
      ctx.fillStyle = 'rgba(13, 18, 34, 0.86)';
      ctx.strokeStyle = '#ffd26b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-64, -14, 128, 28, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffd26b';
      ctx.font = '700 12px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`▲ ROCKET · ${depthM}m`, 0, 4);
      ctx.restore();
    }

    ctx.restore();
  }
}
