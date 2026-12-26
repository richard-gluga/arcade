import * as THREE from './vendor/three/0.180.0/three.module.min.js';
import { MINERAL_DATA } from './data.js';
import { mulberry32 } from './asteroid.js';

function hashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Builds an open-ended tapered cone/beam BufferGeometry with smooth vertex-color alpha fade
 * (1.0 -> 0.0 under AdditiveBlending) so volumetric light cones and comet tails have zero hard edges!
 */
function makeFadedConeGeometry(rTop, rBottom, height, segs = 20, topFade = 1.0, bottomFade = 0.0) {
  const geo = new THREE.CylinderGeometry(rTop, rBottom, height, segs, 4, true);
  const pos = geo.attributes.position;
  const cols = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const u = Math.max(0, Math.min(1, (pos.getY(i) + height * 0.5) / height));
    const f = Math.pow(bottomFade + (topFade - bottomFade) * u, 1.55);
    cols[i * 3] = f;
    cols[i * 3 + 1] = f;
    cols[i * 3 + 2] = f;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return geo;
}

/**
 * High-resolution 48-segment retro-futuristic curved LatheGeometry for the Starbore Rocket fuselage.
 */
let cachedHullGeo = null;
function getRocketHullGeometry() {
  if (cachedHullGeo) return cachedHullGeo;
  const pts = [
    new THREE.Vector2(0.0, -1.04),
    new THREE.Vector2(0.52, -1.02),
    new THREE.Vector2(0.66, -0.86),
    new THREE.Vector2(0.78, -0.56),
    new THREE.Vector2(0.85, -0.14),
    new THREE.Vector2(0.83, 0.24),
    new THREE.Vector2(0.73, 0.62),
    new THREE.Vector2(0.56, 0.96),
    new THREE.Vector2(0.32, 1.32),
    new THREE.Vector2(0.11, 1.56),
    new THREE.Vector2(0.0, 1.66),
  ];
  cachedHullGeo = new THREE.LatheGeometry(pts, 48);
  cachedHullGeo.computeVertexNormals();
  return cachedHullGeo;
}

/**
 * Builds the hero 3D Mining Rocket Ship with riveted PBR hull plates, visible cockpit pilot & console,
 * articulated hydraulic landing struts, Mach shock-diamond engine plume, RCS attitude puffs,
 * and visible 3D modules for Cargo, Fuel, Thrusters, Scanner, Shield, Scoop, Refinery & Warp Drive!
 */
export function createRocketModel(textures, { landed = false, scale = 1 } = {}) {
  const root = new THREE.Group();
  const rig = new THREE.Group();
  root.add(rig);

  if (!landed) {
    rig.rotation.z = -Math.PI / 2;
  }
  rig.scale.setScalar(scale);

  const creamMat = new THREE.MeshStandardMaterial({
    map: textures.hullMap,
    normalMap: textures.hullNormal,
    normalScale: new THREE.Vector2(0.55, 0.55),
    color: 0xfff6e8,
    roughness: 0.28,
    metalness: 0.24,
  });
  const coralMat = new THREE.MeshStandardMaterial({
    color: 0xe85a35,
    normalMap: textures.hullNormal,
    normalScale: new THREE.Vector2(0.3, 0.3),
    roughness: 0.32,
    metalness: 0.28,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xebb252,
    roughness: 0.22,
    metalness: 0.86,
  });
  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xe4eef8,
    roughness: 0.14,
    metalness: 0.94,
  });
  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: 0x2d3548,
    roughness: 0.38,
    metalness: 0.78,
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x8cf4ff,
    emissive: 0x165e7d,
    emissiveIntensity: 0.55,
    roughness: 0.05,
    metalness: 0.18,
    transparent: true,
    opacity: 0.46,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
  });

  // 1. Main riveted ceramic-metal fuselage
  const hull = new THREE.Mesh(getRocketHullGeometry(), creamMat);
  hull.castShadow = true;
  hull.receiveShadow = true;
  rig.add(hull);

  // 2. Sculpted coral nose cone + sensor pitot spire
  const nosePts = [
    new THREE.Vector2(0.565, 0.95),
    new THREE.Vector2(0.33, 1.32),
    new THREE.Vector2(0.115, 1.56),
    new THREE.Vector2(0.0, 1.67),
  ];
  const nose = new THREE.Mesh(new THREE.LatheGeometry(nosePts, 36), coralMat);
  nose.castShadow = true;
  rig.add(nose);

  const spireBase = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 0.14, 16), brassMat);
  spireBase.position.y = 1.69;
  rig.add(spireBase);
  const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.055, 0.44, 12), chromeMat);
  spire.position.y = 1.92;
  rig.add(spire);
  const tipOrbMat = new THREE.MeshStandardMaterial({ color: 0xffdf7a, emissive: 0xffa630, emissiveIntensity: 2.2 });
  const tipOrb = new THREE.Mesh(new THREE.SphereGeometry(0.068, 14, 14), tipOrbMat);
  tipOrb.position.y = 2.15;
  rig.add(tipOrb);

  // 3. Brass structural waist rings & longitudinal riveted spine ribs
  for (const [y, r, tube] of [[0.95, 0.565, 0.045], [0.42, 0.785, 0.038], [-0.18, 0.848, 0.048], [-0.72, 0.725, 0.042]]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 14, 40), brassMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    rig.add(ring);
  }
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.35, 0.06), brassMat);
    rib.position.set(Math.cos(a) * 0.79, 0.08, Math.sin(a) * 0.79);
    rib.rotation.y = -a;
    rig.add(rib);
  }

  // 4. Multi-bell vector engine cowling + glowing inner combustion chamber
  const shroud = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.46, 0.24, 28), brassMat);
  shroud.position.y = -1.04;
  rig.add(shroud);
  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.58, 0.48, 28, 1, true), darkMetalMat);
  nozzle.position.y = -1.26;
  rig.add(nozzle);
  const coolingRings = new THREE.Mesh(new THREE.TorusGeometry(0.49, 0.028, 10, 28), chromeMat);
  coolingRings.rotation.x = Math.PI / 2;
  coolingRings.position.y = -1.28;
  rig.add(coolingRings);
  const nozzleCoreMat = new THREE.MeshBasicMaterial({ color: 0xffd27d });
  const nozzleCore = new THREE.Mesh(new THREE.CircleGeometry(0.42, 24), nozzleCoreMat);
  nozzleCore.rotation.x = Math.PI / 2;
  nozzleCore.position.y = -1.38;
  rig.add(nozzleCore);

  // 5. Swept Aerodynamic Stabilizer Wings + Wingtip Navigation Strobe Pods!
  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0.12);
  finShape.lineTo(0.76, -0.42);
  finShape.lineTo(0.72, -0.86);
  finShape.lineTo(0.18, -0.72);
  finShape.lineTo(0, -0.56);
  finShape.closePath();
  const finGeo = new THREE.ExtrudeGeometry(finShape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelThickness: 0.024,
    bevelSize: 0.022,
    bevelSegments: 3,
  });
  finGeo.translate(0, 0, -0.04);

  const navStrobes = [];
  const finCount = landed ? 4 : 3;
  for (let i = 0; i < finCount; i++) {
    const finWrap = new THREE.Group();
    finWrap.rotation.y = (i / finCount) * Math.PI * 2 + (landed ? Math.PI / 4 : 0);
    const fin = new THREE.Mesh(finGeo, coralMat);
    fin.position.set(0.64, -0.32, 0);
    fin.castShadow = true;
    finWrap.add(fin);

    // Chrome wingtip pod + navigation strobe
    const tipPod = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.34, 8, 12), chromeMat);
    tipPod.position.set(1.38, -0.96, 0);
    finWrap.add(tipPod);
    const strobeCol = i === 0 ? 0x52ff9a : i === 1 ? 0xff4c66 : 0x66e8ff;
    const strobeMat = new THREE.MeshBasicMaterial({ color: strobeCol });
    const strobe = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 10), strobeMat);
    strobe.position.set(1.38, -1.16, 0);
    finWrap.add(strobe);
    navStrobes.push({ mat: strobeMat, base: strobeCol, phase: i * 1.7 });

    rig.add(finWrap);
  }

  // 6. Detailed Recessed Cockpit Canopy with Visible Pilot & Glowing Instrument Console!
  const cockpitGroup = new THREE.Group();
  cockpitGroup.position.set(0, 0.58, 0.69);
  cockpitGroup.rotation.x = -0.2;

  const portFrame = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.052, 14, 32), brassMat);
  cockpitGroup.add(portFrame);

  // Dark cockpit tub
  const cockpitTub = new THREE.Mesh(
    new THREE.CircleGeometry(0.3, 24),
    new THREE.MeshStandardMaterial({ color: 0x11182b, roughness: 0.8 }),
  );
  cockpitTub.position.z = -0.03;
  cockpitGroup.add(cockpitTub);

  // Pilot silhouette inside cockpit (cream helmet + reflective gold visor!)
  const pilotHelm = new THREE.Mesh(
    new THREE.SphereGeometry(0.115, 14, 12),
    new THREE.MeshStandardMaterial({ color: 0xf5ebd6, roughness: 0.3 }),
  );
  pilotHelm.position.set(0, 0.02, 0.02);
  cockpitGroup.add(pilotHelm);
  const pilotVisor = new THREE.Mesh(
    new THREE.SphereGeometry(0.098, 14, 12),
    new THREE.MeshStandardMaterial({ color: 0xffc44d, emissive: 0x7a4208, roughness: 0.08, metalness: 0.94 }),
  );
  pilotVisor.position.set(0, 0.02, 0.055);
  pilotVisor.scale.set(1.05, 0.78, 0.85);
  cockpitGroup.add(pilotVisor);

  // Glowing cyan HUD dashboard arc
  const dashGlow = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 0.06, 0.08),
    new THREE.MeshBasicMaterial({ color: 0x58f7ff }),
  );
  dashGlow.position.set(0, -0.14, 0.05);
  cockpitGroup.add(dashGlow);

  // Clearcoat glass dome over pilot
  const portGlass = new THREE.Mesh(new THREE.SphereGeometry(0.305, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.52), glassMat);
  portGlass.rotation.x = Math.PI / 2;
  portGlass.scale.set(1, 0.62, 1);
  cockpitGroup.add(portGlass);
  rig.add(cockpitGroup);

  // 7. Segmented Illuminated Hull Cargo Gauge Strip
  const gaugeBack = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.70, 0.09), darkMetalMat);
  gaugeBack.position.set(0.57, -0.12, 0.61);
  gaugeBack.rotation.y = 0.68;
  rig.add(gaugeBack);
  const gaugeFillMat = new THREE.MeshStandardMaterial({
    color: 0x44ffbd,
    emissive: 0x39e5a8,
    emissiveIntensity: 1.8,
  });
  const gaugeFill = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.62, 0.10), gaugeFillMat);
  gaugeFill.position.set(0.57, -0.12, 0.62);
  gaugeFill.rotation.y = 0.68;
  rig.add(gaugeFill);

  // ---- Landed-Only Features: 3-Piece Articulated Hydraulic Gear, Recessed Airlock & Tractor Ring ----
  let hatchLight = null;
  let tractorRing = null;
  if (landed) {
    // Open Cargo Airlock Frame + Hinged Doors + Warm Lit Interior Bay
    const hatchFrame = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.82, 0.18), brassMat);
    hatchFrame.position.set(0, -0.34, 0.74);
    rig.add(hatchFrame);

    const hatchGlowMat = new THREE.MeshStandardMaterial({
      color: 0xffebb3,
      emissive: 0xffb845,
      emissiveIntensity: 2.3,
      roughness: 0.2,
    });
    const hatchInterior = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.68, 0.16), hatchGlowMat);
    hatchInterior.position.set(0, -0.34, 0.78);
    rig.add(hatchInterior);

    // Open outward-hinged airlock doors
    for (const side of [-1, 1]) {
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.72, 0.05), coralMat);
      door.position.set(side * 0.39, -0.34, 0.92);
      door.rotation.y = side * -0.78;
      rig.add(door);
    }

    // Ribbed steel boarding ramp with brass safety rails
    const rampGroup = new THREE.Group();
    rampGroup.position.set(0, -0.84, 1.08);
    rampGroup.rotation.x = 0.42;
    const ramp = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.06, 0.84), darkMetalMat);
    rampGroup.add(ramp);
    for (const side of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.14, 0.82), brassMat);
      rail.position.set(side * 0.26, 0.07, 0);
      rampGroup.add(rail);
    }
    rig.add(rampGroup);

    // Shimmering floating golden magnetic cargo-transfer halo ring
    tractorRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.52, 0.025, 10, 32),
      new THREE.MeshBasicMaterial({
        color: 0xffdc73,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    tractorRing.rotation.x = Math.PI / 2;
    tractorRing.position.set(0, -1.15, 1.15);
    rig.add(tractorRing);

    // 3 heavy articulated hydraulic landing struts (upper sleeve + chrome piston + brace + claw footpad)
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + Math.PI / 2;
      const legGroup = new THREE.Group();
      legGroup.rotation.y = a;

      const upperSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.68, 14), brassMat);
      upperSleeve.position.set(0.84, -0.86, 0);
      upperSleeve.rotation.z = 0.44;
      legGroup.add(upperSleeve);

      const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.65, 12), chromeMat);
      piston.position.set(1.06, -1.28, 0);
      piston.rotation.z = 0.44;
      legGroup.add(piston);

      const brace = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.62, 10), darkMetalMat);
      brace.position.set(0.82, -1.22, 0);
      brace.rotation.z = -0.52;
      legGroup.add(brace);

      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.30, 0.11, 16), darkMetalMat);
      foot.position.set(1.24, -1.56, 0);
      legGroup.add(foot);

      const footRim = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.025, 8, 18), brassMat);
      footRim.rotation.x = Math.PI / 2;
      footRim.position.set(1.24, -1.59, 0);
      legGroup.add(footRim);

      rig.add(legGroup);
    }

    hatchLight = new THREE.PointLight(0xffcf82, 2.2, 11, 1.45);
    hatchLight.position.set(0, -0.22, 1.55);
    rig.add(hatchLight);
  }

  // ---- Dynamic Visual Upgrade Modules ----
  // 1. Armored Cargo Saddle Pods with glowing crystal windows (Lv 2+)
  const cargoPods = new THREE.Group();
  const podMat = new THREE.MeshStandardMaterial({ color: 0x9e7136, roughness: 0.3, metalness: 0.72 });
  const podGlowMat = new THREE.MeshBasicMaterial({ color: 0xffd65c });
  for (const side of [-1, 1]) {
    const pod = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.66, 10, 18), podMat);
    pod.position.set(side * 0.96, -0.14, 0);
    pod.castShadow = true;
    cargoPods.add(pod);
    for (const dy of [-0.22, 0.22]) {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.245, 0.03, 8, 20), brassMat);
      band.rotation.x = Math.PI / 2;
      band.position.set(side * 0.96, -0.14 + dy, 0);
      cargoPods.add(band);
    }
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.38, 0.14), podGlowMat);
    win.position.set(side * 1.16, -0.14, 0.08);
    cargoPods.add(win);
  }
  cargoPods.visible = false;
  rig.add(cargoPods);

  // 2. Cryo Deuterium Fuel Cylinders (Lv 2+)
  const fuelTanks = new THREE.Group();
  const tankMat = new THREE.MeshStandardMaterial({ color: 0x4579a6, roughness: 0.22, metalness: 0.78 });
  for (const side of [-1, 1]) {
    const tank = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.64, 10, 16), tankMat);
    tank.position.set(side * 0.74, -0.54, -0.46);
    fuelTanks.add(tank);
    const cap = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.025, 8, 16), chromeMat);
    cap.rotation.x = Math.PI / 2;
    cap.position.set(side * 0.74, -0.34, -0.46);
    fuelTanks.add(cap);
  }
  fuelTanks.visible = false;
  rig.add(fuelTanks);

  // 3. Auxiliary Vector Booster Nacelles (Lv 3+)
  const auxThrusters = new THREE.Group();
  for (const side of [-1, 1]) {
    const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.56, 16), chromeMat);
    pod.position.set(side * 0.66, -0.92, 0);
    auxThrusters.add(pod);
    const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.24, 0.34, 16), darkMetalMat);
    bell.position.set(side * 0.66, -1.24, 0);
    auxThrusters.add(bell);
    const glow = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 12), new THREE.MeshBasicMaterial({ color: 0x6af3ff }));
    glow.position.set(side * 0.66, -1.36, 0);
    auxThrusters.add(glow);
  }
  auxThrusters.visible = false;
  rig.add(auxThrusters);

  // 4. Rotating Parabolic Deep Sonar Array (Lv 1+)
  const scannerDish = new THREE.Group();
  scannerDish.position.set(0, 1.18, 0.55);
  const dishCup = new THREE.Mesh(new THREE.SphereGeometry(0.23, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.45), chromeMat);
  dishCup.rotation.x = Math.PI * 0.72;
  scannerDish.add(dishCup);
  const dishRim = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.02, 8, 24), brassMat);
  dishRim.rotation.x = Math.PI * 0.22;
  scannerDish.add(dishRim);
  const dishGlow = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), new THREE.MeshBasicMaterial({ color: 0x5ef7e4 }));
  dishGlow.position.set(0, 0.09, 0.15);
  scannerDish.add(dishGlow);
  scannerDish.visible = false;
  rig.add(scannerDish);

  // 5. Solar Fuel Scoop Collector Winglets (scoop >= 1)
  const scoopWings = new THREE.Group();
  const scoopMat = new THREE.MeshStandardMaterial({
    map: textures.solarMap,
    normalMap: textures.solarNormal,
    roughness: 0.18,
    metalness: 0.85,
    emissive: 0x0d2f59,
    emissiveIntensity: 0.5,
  });
  for (const side of [-1, 1]) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.34, 0.03), scoopMat);
    panel.position.set(side * 1.12, 0.36, -0.18);
    panel.rotation.z = side * 0.24;
    scoopWings.add(panel);
  }
  scoopWings.visible = false;
  rig.add(scoopWings);

  // 6. Subspace Warp Field Ring (warp >= 1)
  const warpRingMat = new THREE.MeshStandardMaterial({
    color: 0xa882ff,
    emissive: 0x7b52ff,
    emissiveIntensity: 1.6,
    roughness: 0.2,
    metalness: 0.7,
  });
  const warpRing = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.036, 12, 36), warpRingMat);
  warpRing.rotation.x = Math.PI / 2;
  warpRing.position.y = -0.45;
  warpRing.visible = false;
  rig.add(warpRing);

  // 7. Shimmering Energy Shield Halo (Lv 2+)
  const shieldMat = new THREE.MeshPhysicalMaterial({
    color: 0x6cf5ff,
    emissive: 0x35b6d8,
    emissiveIntensity: 0.55,
    transparent: true,
    opacity: 0.16,
    roughness: 0.08,
    metalness: 0.0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const shieldMesh = new THREE.Mesh(new THREE.SphereGeometry(1.62, 28, 22), shieldMat);
  shieldMesh.scale.set(0.92, 1.30, 0.92);
  shieldMesh.position.y = 0.1;
  shieldMesh.visible = false;
  rig.add(shieldMesh);

  // ---- Multi-Stage Volumetric Thruster Plume, Mach Shock Diamonds & RCS Side Puffs ----
  let flameGroup = null;
  let outerFlameMat = null;
  let innerFlame = null;
  let shockDiamonds = [];
  let auxFlameCones = [];
  let rcsLeft = null;
  let rcsRight = null;
  let engineLight = null;

  if (!landed) {
    flameGroup = new THREE.Group();
    flameGroup.position.y = -1.42;

    outerFlameMat = new THREE.MeshBasicMaterial({
      color: 0xff9a38,
      transparent: true,
      opacity: 0.76,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const outerCone = new THREE.Mesh(new THREE.ConeGeometry(0.58, 2.9, 24, 1, true), outerFlameMat);
    outerCone.rotation.x = Math.PI;
    outerCone.position.y = -1.42;
    flameGroup.add(outerCone);

    innerFlame = new THREE.Mesh(
      new THREE.ConeGeometry(0.30, 1.85, 20),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.96,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    innerFlame.rotation.x = Math.PI;
    innerFlame.position.y = -0.9;
    flameGroup.add(innerFlame);

    // 3 Glowing Mach Shock-Diamond Rings inside the supersonic exhaust!
    const shockMat = new THREE.MeshBasicMaterial({
      color: 0xfff6d6,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    for (let s = 0; s < 3; s++) {
      const disc = new THREE.Mesh(new THREE.CircleGeometry(0.28 - s * 0.055, 18), shockMat);
      disc.rotation.x = Math.PI / 2;
      disc.position.y = -0.45 - s * 0.52;
      flameGroup.add(disc);
      shockDiamonds.push(disc);
    }

    // Auxiliary booster plumes
    for (const side of [-1, 1]) {
      const ac = new THREE.Mesh(new THREE.ConeGeometry(0.20, 1.35, 14), outerFlameMat);
      ac.rotation.x = Math.PI;
      ac.position.set(side * 0.66, -0.55, 0);
      ac.visible = false;
      flameGroup.add(ac);
      auxFlameCones.push(ac);
    }

    // Soft additive engine bloom halo sprite
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: textures.glow,
        color: 0xffb852,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    halo.scale.set(2.8, 2.8, 1);
    halo.position.y = -0.25;
    flameGroup.add(halo);

    engineLight = new THREE.PointLight(0xffaa44, 0, 220, 1.5);
    engineLight.position.y = -0.9;
    flameGroup.add(engineLight);

    flameGroup.visible = false;
    rig.add(flameGroup);

    // RCS Attitude Control Jets (fire crisp white puffs when banking/turning!)
    const rcsMat = new THREE.MeshBasicMaterial({
      color: 0xc8f7ff,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    rcsLeft = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.58, 10), rcsMat);
    rcsLeft.rotation.z = Math.PI / 2;
    rcsLeft.position.set(-0.88, 0.78, 0);
    rcsLeft.visible = false;
    rig.add(rcsLeft);

    rcsRight = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.58, 10), rcsMat);
    rcsRight.rotation.z = -Math.PI / 2;
    rcsRight.position.set(0.88, 0.78, 0);
    rcsRight.visible = false;
    rig.add(rcsRight);
  }

  return {
    root,
    rig,
    scannerDish,
    shieldMesh,
    shieldMat,
    flameGroup,
    outerFlameMat,
    innerFlame,
    engineLight,
    hatchLight,
    applyUpgrades(upgrades, cargoFrac = 0) {
      cargoPods.visible = upgrades.cargo >= 2;
      const podScale = 0.85 + Math.min(0.65, (upgrades.cargo - 1) * 0.12);
      cargoPods.scale.set(podScale, podScale, podScale);
      podGlowMat.color.setHex(cargoFrac >= 0.99 ? 0x5effb8 : cargoFrac > 0.02 ? 0xffd65c : 0x26324d);

      fuelTanks.visible = upgrades.fuel >= 2;
      const fuelScale = 0.85 + Math.min(0.6, (upgrades.fuel - 1) * 0.11);
      fuelTanks.scale.set(1, fuelScale, 1);

      auxThrusters.visible = upgrades.thrusters >= 3;
      for (const ac of auxFlameCones) ac.visible = upgrades.thrusters >= 3;
      scannerDish.visible = upgrades.scanner >= 1;
      scoopWings.visible = (upgrades.scoop || 0) >= 1;
      warpRing.visible = (upgrades.warp || 0) >= 1;

      shieldMesh.visible = upgrades.shield >= 2;
      if (upgrades.shield >= 4) {
        shieldMat.color.setHex(0x63ffdc);
        shieldMat.opacity = 0.22;
      } else if (upgrades.shield === 3) {
        shieldMat.color.setHex(0x8a9eff);
        shieldMat.opacity = 0.18;
      } else {
        shieldMat.color.setHex(0x6cf5ff);
        shieldMat.opacity = 0.13;
      }

      gaugeFill.scale.y = Math.max(0.08, Math.min(1, cargoFrac));
      gaugeFill.position.y = -0.43 + 0.31 * gaugeFill.scale.y;
      if (cargoFrac >= 0.99) {
        gaugeFillMat.color.setHex(0x62ffb8);
        gaugeFillMat.emissive.setHex(0x38ff9c);
      } else if (cargoFrac > 0) {
        gaugeFillMat.color.setHex(0xffd857);
        gaugeFillMat.emissive.setHex(0xffa732);
      } else {
        gaugeFillMat.color.setHex(0x394563);
        gaugeFillMat.emissive.setHex(0x162038);
      }
    },
    animateLanded(time, nearRocket = false) {
      if (scannerDish.visible) scannerDish.rotation.z = Math.sin(time * 1.8) * 0.55;
      if (warpRing.visible) warpRing.rotation.z = time * 1.2;
      if (tractorRing) {
        const pulse = (time * 1.4) % 1;
        tractorRing.position.y = -0.78 - pulse * 0.68;
        tractorRing.scale.setScalar(0.85 + pulse * 0.35);
        tractorRing.material.opacity = (nearRocket ? 0.72 : 0.36) * (1 - pulse * 0.75);
      }
      for (const s of navStrobes) {
        s.mat.color.setHex(Math.sin(time * 5 + s.phase) > 0.3 ? s.base : 0x1b2236);
      }
    },
    animateFlight(time, { thrusting, boosting, thrustersLv = 1, bank = 0, crownAura = false }) {
      if (scannerDish.visible) scannerDish.rotation.z = Math.sin(time * 2.4) * 0.65;
      if (warpRing.visible) warpRing.rotation.z = time * 1.8;
      if (shieldMesh.visible) shieldMat.opacity = 0.11 + 0.06 * Math.sin(time * 3.5);
      for (const s of navStrobes) {
        s.mat.color.setHex(Math.sin(time * 5.5 + s.phase) > 0.25 ? s.base : 0x1b2236);
      }

      if (rcsLeft && rcsRight) {
        rcsLeft.visible = bank > 0.11;
        rcsRight.visible = bank < -0.11;
        const rcsFlick = 0.75 + 0.35 * Math.sin(time * 60);
        rcsLeft.scale.set(1, rcsFlick, 1);
        rcsRight.scale.set(1, rcsFlick, 1);
      }

      if (!flameGroup) return;
      flameGroup.visible = thrusting;
      if (thrusting) {
        const flick = 0.86 + 0.26 * Math.sin(time * 56) + 0.12 * Math.cos(time * 83);
        const len = (boosting ? 1.62 : 1.0) * flick + (thrustersLv - 1) * 0.10;
        flameGroup.scale.set(boosting ? 1.24 : 0.96, len, boosting ? 1.24 : 0.96);
        const plumeHex = crownAura
          ? (boosting ? 0xffe875 : 0xffb84d)
          : (boosting ? 0x4cf2ff : thrustersLv >= 6 ? 0xb47cff : 0xff9436);
        outerFlameMat.color.setHex(plumeHex);
        engineLight.color.setHex(plumeHex);
        engineLight.intensity = (boosting ? 56 : 30) * flick;
        for (let i = 0; i < shockDiamonds.length; i++) {
          const sd = shockDiamonds[i];
          sd.scale.setScalar(0.88 + 0.22 * Math.sin(time * 48 - i * 1.4));
        }
      } else {
        engineLight.intensity = 0;
      }
    },
  };
}

/**
 * Builds a living multi-ring 3D Orbital Market Metropolis with illuminated habitat cabin windows,
 * counter-rotating industrial ring, photovoltaic solar arrays, radar spire & orbiting shuttle drones!
 */
export function createStationModel(station, textures) {
  const root = new THREE.Group();
  root.position.set(station.x, -station.y, 0);

  const ringColor = new THREE.Color(station.color);
  const accentColor = new THREE.Color(station.accent);

  const habitatMat = new THREE.MeshStandardMaterial({
    map: textures.stationWindowMap,
    emissiveMap: textures.stationWindowEmissive,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 1.45,
    normalMap: textures.stationWindowNormal,
    color: ringColor.clone().lerp(new THREE.Color(0xffffff), 0.35),
    roughness: 0.32,
    metalness: 0.68,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: ringColor,
    normalMap: textures.hullNormal,
    roughness: 0.26,
    metalness: 0.84,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: 1.85,
    roughness: 0.16,
  });
  const hubMat = new THREE.MeshStandardMaterial({
    color: 0x303d5e,
    normalMap: textures.hullNormal,
    roughness: 0.36,
    metalness: 0.78,
  });
  const solarMat = new THREE.MeshStandardMaterial({
    map: textures.solarMap,
    normalMap: textures.solarNormal,
    emissive: 0x103566,
    emissiveIntensity: 0.55,
    roughness: 0.18,
    metalness: 0.86,
  });

  // 1. Primary Rotating Habitat Torus with illuminated cabin windows
  const wheel = new THREE.Group();
  const r = station.radius * 0.72;
  const torus = new THREE.Mesh(new THREE.TorusGeometry(r, 10.2, 22, 64), habitatMat);
  torus.material.map.repeat.set(6, 1);
  torus.material.emissiveMap.repeat.set(6, 1);
  torus.material.normalMap.repeat.set(6, 1);
  wheel.add(torus);

  // Outer brass structural bumper rails
  for (const dz of [-6.5, 6.5]) {
    const rail = new THREE.Mesh(new THREE.TorusGeometry(r + 4.5, 1.8, 10, 56), brassMat);
    rail.position.z = dz;
    wheel.add(rail);
  }

  // 8 radial trusses + 4 docking clamps with glowing approach beacons
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, r * 1.94, 10), i % 2 === 0 ? hubMat : brassMat);
    spoke.rotation.z = a;
    wheel.add(spoke);

    if (i % 2 === 0) {
      const pod = new THREE.Mesh(new THREE.BoxGeometry(13, 18, 14), brassMat);
      pod.position.set(Math.cos(a) * r, Math.sin(a) * r, 3);
      pod.rotation.z = a;
      wheel.add(pod);

      const beacon = new THREE.Mesh(new THREE.SphereGeometry(3.8, 12, 12), accentMat);
      beacon.position.set(Math.cos(a) * (r + 8), Math.sin(a) * (r + 8), 9);
      wheel.add(beacon);
    }
  }
  root.add(wheel);

  // 2. Counter-Rotating Inner Foundry/Exchange Ring!
  const innerWheel = new THREE.Group();
  const ir = station.radius * 0.43;
  const innerTorus = new THREE.Mesh(new THREE.TorusGeometry(ir, 4.6, 14, 44), brassMat);
  innerTorus.position.z = 10;
  innerWheel.add(innerTorus);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const node = new THREE.Mesh(new THREE.OctahedronGeometry(4.8, 0), accentMat);
    node.position.set(Math.cos(a) * ir, Math.sin(a) * ir, 12);
    innerWheel.add(node);
  }
  root.add(innerWheel);

  // 3. Multi-Deck Central Command Citadel & Glowing Core Biodome
  const spire = new THREE.Mesh(new THREE.CylinderGeometry(station.radius * 0.22, station.radius * 0.29, 64, 24), hubMat);
  spire.rotation.x = Math.PI / 2;
  root.add(spire);
  const collar = new THREE.Mesh(new THREE.TorusGeometry(station.radius * 0.26, 3.4, 12, 32), brassMat);
  collar.position.z = 18;
  root.add(collar);
  const coreDome = new THREE.Mesh(new THREE.SphereGeometry(station.radius * 0.18, 22, 18), accentMat);
  coreDome.position.z = 26;
  root.add(coreDome);

  // 4. Dual Segmented Photovoltaic Solar Array Wings
  const wings = new THREE.Group();
  for (const side of [-1, 1]) {
    const boom = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 76, 8), hubMat);
    boom.rotation.z = Math.PI / 2;
    boom.position.set(side * (station.radius * 1.05), 0, -10);
    wings.add(boom);

    for (const dy of [-16, 16]) {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(62, 22, 2.4), solarMat);
      panel.position.set(side * (station.radius * 1.12), dy, -10);
      wings.add(panel);
      const frame = new THREE.Mesh(new THREE.BoxGeometry(64, 24, 1.2), brassMat);
      frame.position.set(side * (station.radius * 1.12), dy, -11.5);
      wings.add(frame);
    }
  }
  root.add(wings);

  // 5. Orbiting Autonomous Traffic Drones around the Station!
  const drones = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const dGroup = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.ConeGeometry(3.2, 9.5, 8), brassMat);
    hull.rotation.z = -Math.PI / 2;
    dGroup.add(hull);
    const eng = new THREE.Mesh(new THREE.SphereGeometry(2.4, 8, 8), accentMat);
    eng.position.x = -4.8;
    dGroup.add(eng);
    const dr = station.dockRadius * 0.84;
    dGroup.position.set(Math.cos(a) * dr, Math.sin(a) * dr, 14 + (i - 1) * 6);
    dGroup.rotation.z = a + Math.PI / 2;
    drones.add(dGroup);
  }
  root.add(drones);

  // 6. Sleek Holographic Docking Approach Perimeter Ring
  const dockRingMat = new THREE.MeshBasicMaterial({
    color: 0xeeb966,
    transparent: true,
    opacity: 0.14,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const dockRing = new THREE.Mesh(new THREE.RingGeometry(station.dockRadius - 1.6, station.dockRadius, 96), dockRingMat);
  dockRing.position.z = -12;
  root.add(dockRing);

  const light = new THREE.PointLight(ringColor, 95, 420, 1.4);
  light.position.z = 54;
  root.add(light);

  return {
    root,
    wheel,
    wings,
    dockRing,
    dockRingMat,
    update(time, isNear) {
      wheel.rotation.z = time * 0.26;
      innerWheel.rotation.z = -time * 0.44;
      drones.rotation.z = time * 0.52;
      wings.rotation.x = Math.sin(time * 0.35) * 0.16;
      dockRing.rotation.z = -time * 0.18;
      dockRingMat.color.setHex(isNear ? 0x5effd8 : 0xeeb966);
      dockRingMat.opacity = isNear ? 0.36 + 0.10 * Math.sin(time * 5.5) : 0.12;
    },
  };
}

/**
 * Builds a high-poly (2,560-triangle) 3D sculpted cratered Asteroid, Ice Comet, Molten Meteorite, or Derelict Hulk
 * with tangent-space normal maps, multi-shard crystal outcrops, and orbiting 3D rubble moonlets!
 */
export function createBodyModel(body, textures) {
  const root = new THREE.Group();
  root.position.set(body.x, -body.y, 0);

  const rand = mulberry32(hashStr(body.id));
  const geo = new THREE.IcosahedronGeometry(body.radius, 4);

  // Triaxial asteroid proportions so each world has its own natural silhouette!
  const squashX = 0.92 + rand() * 0.20;
  const squashY = 0.88 + rand() * 0.22;
  const squashZ = 0.86 + rand() * 0.20;

  const craters = [];
  for (let i = 0; i < 11; i++) {
    const dir = new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize();
    craters.push({ dir, radius: 0.20 + rand() * 0.26, depth: 0.10 + rand() * 0.14 });
  }

  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const baseCol = new THREE.Color(body.color);
  const rimCol = new THREE.Color(body.rimColor);
  const accentCol = new THREE.Color(body.accent);
  const tmpCol = new THREE.Color();
  const v = new THREE.Vector3();

  const p1 = rand() * 6.28;
  const p2 = rand() * 6.28;
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n = v.clone().normalize();
    // Multi-octave ridged 3D rock noise
    const ridge = 1 - Math.abs(Math.sin(n.x * 4.2 + n.y * 3.6 + p1));
    const noise =
      Math.sin(n.x * 3.1 + body.zone + p1) * Math.cos(n.y * 3.7 + p2) * 0.10 +
      (ridge - 0.5) * 0.09 +
      Math.sin(n.z * 7.8 + n.x * 6.4) * 0.035 +
      Math.cos(n.y * 12.2 - n.z * 11.1) * 0.018;

    let disp = 1 + noise;
    let craterShade = 0;
    let rimHighlight = 0;
    for (const c of craters) {
      const ang = Math.acos(Math.max(-1, Math.min(1, n.dot(c.dir))));
      if (ang < c.radius) {
        const u = ang / c.radius;
        if (u < 0.76) {
          const bowl = Math.cos((u / 0.76) * Math.PI * 0.5);
          disp -= bowl * c.depth;
          craterShade = Math.max(craterShade, bowl * 0.52);
        } else {
          const lip = Math.sin(((u - 0.76) / 0.24) * Math.PI);
          disp += lip * 0.048;
          rimHighlight = Math.max(rimHighlight, lip * 0.35);
        }
      }
    }

    v.set(n.x * squashX, n.y * squashY, n.z * squashZ).multiplyScalar(body.radius * disp);
    pos.setXYZ(i, v.x, v.y, v.z);

    tmpCol.copy(baseCol).lerp(rimCol, Math.max(0, Math.min(1, noise * 2.5 + 0.35 + rimHighlight)));
    if (craterShade > 0.2 && body.kind === 'meteorite') {
      tmpCol.lerp(accentCol, craterShade * 0.45);
    } else {
      tmpCol.multiplyScalar(1 - craterShade * 0.55);
    }
    colors[i * 3] = tmpCol.r;
    colors[i * 3 + 1] = tmpCol.g;
    colors[i * 3 + 2] = tmpCol.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const rockTex = textures.rock[body.zone >= 6 ? 10 : body.zone === 5 ? 8 : Math.min(5, Math.max(1, body.zone))] || textures.rock[1];
  const isMeteor = body.kind === 'meteorite';
  const isComet = body.kind === 'comet';
  const isDerelict = body.kind === 'derelict';

  const rockMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    normalMap: rockTex.normalMap,
    normalScale: new THREE.Vector2(1.35, 1.35),
    roughness: isComet ? 0.22 : isMeteor ? 0.52 : 0.82,
    metalness: isDerelict ? 0.62 : isComet ? 0.18 : body.zone >= 3 ? 0.28 : 0.10,
    emissive: isMeteor ? new THREE.Color(0xff4a18) : isComet ? new THREE.Color(0x164c6e) : new THREE.Color(0x000000),
    emissiveMap: isMeteor ? textures.lavaCracks : null,
    emissiveIntensity: isMeteor ? 1.45 : isComet ? 0.35 : 0,
  });

  const spinner = new THREE.Group();
  const rockMesh = new THREE.Mesh(geo, rockMat);
  rockMesh.castShadow = true;
  rockMesh.receiveShadow = true;
  spinner.add(rockMesh);

  // Multi-Shard Glowing Crystal Outcrops (clusters of 3 diverging gem prisms, nicely proportioned!)
  const outcropCount = 8;
  const prismGeo = new THREE.ConeGeometry(body.radius * 0.048, body.radius * 0.20, 6);
  prismGeo.translate(0, body.radius * 0.08, 0);
  for (let i = 0; i < outcropCount; i++) {
    const mId = body.minerals[i % body.minerals.length][0];
    const m = MINERAL_DATA[mId];
    const mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(m.color),
      emissive: new THREE.Color(m.glow),
      emissiveIntensity: 1.35,
      roughness: 0.12,
      metalness: 0.25,
    });
    const dir = new THREE.Vector3(rand() - 0.5, rand() - 0.5, (rand() - 0.2) * 0.9).normalize();
    const cluster = new THREE.Group();
    cluster.position.copy(dir).multiplyScalar(body.radius * 0.91);
    cluster.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

    for (let s = 0; s < 3; s++) {
      const shard = new THREE.Mesh(prismGeo, mat);
      const sScale = s === 0 ? 1.0 : 0.62 + rand() * 0.22;
      shard.scale.setScalar(sScale);
      if (s > 0) {
        shard.rotation.z = (s === 1 ? 0.38 : -0.36);
        shard.rotation.x = (rand() - 0.5) * 0.4;
      }
      cluster.add(shard);
    }
    spinner.add(cluster);
  }

  // Derelict Starship Superstructure Girders, Broken Ring & Glowing Reactor Breach!
  if (isDerelict) {
    const hullPlateMat = new THREE.MeshStandardMaterial({
      color: 0x6f7d94,
      normalMap: textures.hullNormal,
      metalness: 0.84,
      roughness: 0.32,
    });
    const girder = new THREE.Mesh(new THREE.BoxGeometry(body.radius * 2.15, 11, 24), hullPlateMat);
    girder.rotation.z = 0.42;
    spinner.add(girder);
    const brokenRing = new THREE.Mesh(
      new THREE.TorusGeometry(body.radius * 1.16, 4.5, 10, 28, Math.PI * 1.25),
      hullPlateMat,
    );
    brokenRing.rotation.x = 0.65;
    spinner.add(brokenRing);
    const coreBreach = new THREE.Mesh(
      new THREE.SphereGeometry(8.5, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0x72ff88 }),
    );
    coreBreach.position.set(body.radius * 0.65, body.radius * 0.42, 18);
    spinner.add(coreBreach);
  }

  root.add(spinner);

  // Orbiting 3D Rubble Moonlets circling the asteroid!
  const moonlets = new THREE.Group();
  const moonCount = 3 + (body.zone % 3);
  const moonMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(body.rimColor).multiplyScalar(0.85),
    normalMap: rockTex.normalMap,
    roughness: 0.82,
    metalness: 0.18,
  });
  for (let m = 0; m < moonCount; m++) {
    const mr = 3.2 + rand() * 4.6;
    const mGeo = new THREE.DodecahedronGeometry(mr, 1);
    const pebble = new THREE.Mesh(mGeo, moonMat);
    const a = (m / moonCount) * Math.PI * 2 + rand();
    const orbitR = body.radius * (1.26 + rand() * 0.24);
    pebble.position.set(Math.cos(a) * orbitR, Math.sin(a) * orbitR, (rand() - 0.5) * 24);
    pebble.rotation.set(rand() * 3, rand() * 3, 0);
    moonlets.add(pebble);
  }
  root.add(moonlets);

  // Dual-Layer Volumetric Comet Ion/Dust Tail or Meteorite Plasma Wake + Atmospheric Halo!
  let tailGroup = null;
  if (isComet || isMeteor) {
    tailGroup = new THREE.Group();
    const tailLen = body.radius * 4.4;
    const outerCol = isComet ? 0x4ce6ff : 0xff6224;
    const innerCol = isComet ? 0xd6fcff : 0xffe27a;
    const tailDir = new THREE.Group();
    tailDir.rotation.z = Math.atan2(0.58, 1.0) + Math.PI;
    tailDir.position.z = -14;

    const outerTail = new THREE.Mesh(
      makeFadedConeGeometry(body.radius * 0.82, body.radius * 0.06, tailLen, 22, 1.0, 0.0),
      new THREE.MeshBasicMaterial({
        color: outerCol,
        vertexColors: true,
        transparent: true,
        opacity: isComet ? 0.34 : 0.42,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    outerTail.rotation.z = -Math.PI / 2;
    outerTail.position.x = -tailLen * 0.5;
    tailDir.add(outerTail);

    const innerTail = new THREE.Mesh(
      makeFadedConeGeometry(body.radius * 0.38, body.radius * 0.03, tailLen * 0.72, 18, 1.0, 0.0),
      new THREE.MeshBasicMaterial({
        color: innerCol,
        vertexColors: true,
        transparent: true,
        opacity: 0.58,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    innerTail.rotation.z = -Math.PI / 2;
    innerTail.position.x = -tailLen * 0.36;
    tailDir.add(innerTail);
    tailGroup.add(tailDir);

    const comaSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: textures.glow,
        color: outerCol,
        transparent: true,
        opacity: 0.52,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    comaSprite.scale.set(body.radius * 3.1, body.radius * 3.1, 1);
    comaSprite.position.z = -10;
    tailGroup.add(comaSprite);

    root.add(tailGroup);
  }

  // Holographic Approach Landing Ring
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x6dffda,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const approachRing = new THREE.Mesh(new THREE.RingGeometry(body.radius + 22, body.radius + 28, 64), ringMat);
  approachRing.position.z = -8;
  root.add(approachRing);

  const spinX = (rand() - 0.5) * 0.15;
  const spinY = (rand() - 0.5) * 0.22;
  const spinZ = (rand() - 0.5) * 0.14;
  const moonOrbitSpd = (rand() < 0.5 ? 1 : -1) * (0.24 + rand() * 0.18);

  return {
    root,
    spinner,
    update(time, { nearby, visible }) {
      root.visible = visible;
      if (!visible) return;
      spinner.rotation.set(time * spinX, time * spinY, time * spinZ);
      moonlets.rotation.z = time * moonOrbitSpd;
      ringMat.opacity = nearby ? 0.72 + 0.22 * Math.sin(time * 6) : 0;
      approachRing.rotation.z = -time * 0.55;
      if (tailGroup) {
        const s = 0.95 + 0.08 * Math.sin(time * 5.5 + body.zone);
        tailGroup.scale.set(1, s, 1);
      }
    },
  };
}

/**
 * Builds the detailed, multi-jointed 3D Exo-Suit Prospector Astronaut with mirror-gold visor,
 * volumetric headlamp beam, glowing chest life-support core, crystal-hopper jetpack,
 * and spinning fluted Rotary Plasma Bore with helical dual-beam laser!
 */
export function createProspectorModel() {
  const root = new THREE.Group();
  const rig = new THREE.Group();
  root.add(rig);

  const suitMat = new THREE.MeshStandardMaterial({ color: 0xf7ebd9, roughness: 0.36, metalness: 0.12 });
  const coralMat = new THREE.MeshStandardMaterial({ color: 0xe65e36, roughness: 0.32, metalness: 0.22 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x293247, roughness: 0.42, metalness: 0.68 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xe5ad4e, roughness: 0.24, metalness: 0.86 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2edf7, roughness: 0.16, metalness: 0.92 });
  const visorMat = new THREE.MeshStandardMaterial({
    color: 0xffc847,
    emissive: 0x8c4f0a,
    emissiveIntensity: 0.42,
    roughness: 0.06,
    metalness: 0.96,
  });

  // 1. Armored Exo-Torso + Glowing Life-Support Chest Core + Shoulder Pauldrons
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.175, 0.21, 10, 18), suitMat);
  torso.position.y = 0.02;
  torso.castShadow = true;
  rig.add(torso);

  const chestPlate = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.18, 0.36), coralMat);
  chestPlate.position.y = 0.05;
  rig.add(chestPlate);

  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.065, 16), darkMat);
  belt.position.y = -0.10;
  rig.add(belt);

  const arcCore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.052, 0.052, 0.04, 14),
    new THREE.MeshBasicMaterial({ color: 0x66f7ff }),
  );
  arcCore.rotation.z = Math.PI / 2;
  arcCore.position.set(0.17, 0.06, 0);
  rig.add(arcCore);

  for (const dz of [-0.20, 0.20]) {
    const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.088, 12, 10), coralMat);
    pauldron.position.set(0.01, 0.12, dz);
    rig.add(pauldron);
  }

  // 2. Detailed Helmet + Brass Neck Ring + Mirror-Gold Visor + Twin Floodlamps & Volumetric Cone!
  const neckRing = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.026, 8, 20), brassMat);
  neckRing.rotation.x = Math.PI / 2;
  neckRing.position.y = 0.18;
  rig.add(neckRing);

  const head = new THREE.Group();
  head.position.y = 0.35;
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.225, 24, 20), suitMat);
  helmet.castShadow = true;
  head.add(helmet);

  const crest = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.05, 0.07), coralMat);
  crest.position.set(-0.02, 0.21, 0);
  head.add(crest);

  const visorFrame = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.02, 10, 24), brassMat);
  visorFrame.rotation.y = Math.PI / 2;
  visorFrame.position.set(0.11, 0.0, 0.02);
  head.add(visorFrame);

  const visor = new THREE.Mesh(new THREE.SphereGeometry(0.188, 22, 18), visorMat);
  visor.position.set(0.09, 0.0, 0.03);
  visor.scale.set(0.95, 0.80, 0.90);
  head.add(visor);

  for (const dz of [-0.15, 0.15]) {
    const lampPod = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.038, 0.09, 10), chromeMat);
    lampPod.rotation.z = Math.PI / 2;
    lampPod.position.set(0.11, 0.11, dz);
    head.add(lampPod);
    const lens = new THREE.Mesh(new THREE.SphereGeometry(0.034, 10, 10), new THREE.MeshBasicMaterial({ color: 0xfffbe0 }));
    lens.position.set(0.16, 0.11, dz);
    head.add(lens);
  }

  // Seamless vertex-faded volumetric headlamp light beam cone (zero hard cap edge!)
  const lampConeMat = new THREE.MeshBasicMaterial({
    color: 0xfff2c6,
    vertexColors: true,
    transparent: true,
    opacity: 0.14,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const lampCone = new THREE.Mesh(makeFadedConeGeometry(0.08, 0.56, 2.3, 18, 1.0, 0.0), lampConeMat);
  lampCone.rotation.z = Math.PI / 2;
  lampCone.position.set(1.31, 0.08, 0.02);
  head.add(lampCone);

  rig.add(head);

  // 3. Two-Jointed Articulated Legs (Thigh + Knee + Shin + Heavy Magnetic Mining Boot)
  function buildLeg(zOffset) {
    const hip = new THREE.Group();
    hip.position.set(0, -0.14, zOffset);
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.066, 0.10, 8, 12), suitMat);
    thigh.position.y = -0.07;
    hip.add(thigh);
    const kneePad = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 10), brassMat);
    kneePad.position.set(0.02, -0.13, 0);
    hip.add(kneePad);

    const knee = new THREE.Group();
    knee.position.y = -0.13;
    const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.09, 8, 12), suitMat);
    shin.position.y = -0.06;
    knee.add(shin);
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.085, 0.125), darkMat);
    boot.position.set(0.03, -0.12, 0);
    knee.add(boot);
    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.025, 0.135), brassMat);
    sole.position.set(0.03, -0.155, 0);
    knee.add(sole);
    hip.add(knee);
    return { hip, knee };
  }
  const leftLeg = buildLeg(-0.09);
  const rightLeg = buildLeg(0.09);
  rig.add(leftLeg.hip, rightLeg.hip);

  // 4. Back Support Arm
  const backArm = new THREE.Group();
  backArm.position.set(0.02, 0.09, -0.22);
  const backArmMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.17, 8, 12), suitMat);
  backArmMesh.position.set(0.06, -0.08, 0);
  backArmMesh.rotation.z = 0.55;
  backArm.add(backArmMesh);
  const backGlove = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 10), darkMat);
  backGlove.position.set(0.13, -0.16, 0);
  backArm.add(backGlove);
  rig.add(backArm);

  // 5. Front Drill Arm + Detailed Heavy Rotary Plasma Bore!
  const drillArm = new THREE.Group();
  drillArm.position.set(0.04, 0.06, 0.21);
  const armSeg = new THREE.Mesh(new THREE.CapsuleGeometry(0.058, 0.15, 8, 12), suitMat);
  armSeg.rotation.z = Math.PI / 2;
  armSeg.position.x = 0.08;
  drillArm.add(armSeg);
  const frontGlove = new THREE.Mesh(new THREE.SphereGeometry(0.064, 10, 10), darkMat);
  frontGlove.position.x = 0.17;
  drillArm.add(frontGlove);

  const drillGun = new THREE.Group();
  drillGun.position.set(0.26, 0, -0.04);
  const housing = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.098, 0.28, 16), darkMat);
  housing.rotation.z = -Math.PI / 2;
  drillGun.add(housing);

  const drillTipMat = new THREE.MeshStandardMaterial({
    color: 0x62f5ff,
    emissive: 0x45e8ff,
    emissiveIntensity: 2.2,
    roughness: 0.14,
    metalness: 0.4,
  });
  for (const dx of [-0.05, 0.04]) {
    const coil = new THREE.Mesh(new THREE.TorusGeometry(0.094, 0.018, 8, 18), drillTipMat);
    coil.rotation.y = Math.PI / 2;
    coil.position.x = dx;
    drillGun.add(coil);
  }

  // Spinning fluted auger bit + helical blades
  const augerGroup = new THREE.Group();
  augerGroup.position.x = 0.24;
  const augerCone = new THREE.Mesh(new THREE.ConeGeometry(0.082, 0.25, 8), chromeMat);
  augerCone.rotation.z = -Math.PI / 2;
  augerGroup.add(augerCone);
  const augerCore = new THREE.Mesh(new THREE.ConeGeometry(0.062, 0.27, 6), drillTipMat);
  augerCore.rotation.z = -Math.PI / 2;
  augerCore.position.x = 0.02;
  augerGroup.add(augerCore);
  drillGun.add(augerGroup);
  drillArm.add(drillGun);
  rig.add(drillArm);

  // 6. Armored Exo-Jetpack + Visible Faceted Crystal Hopper!
  const pack = new THREE.Group();
  pack.position.set(-0.23, 0.05, 0);
  const packFrame = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.38, 0.30), brassMat);
  pack.add(packFrame);
  const packDark = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.32, 0.24), darkMat);
  packDark.position.x = -0.03;
  pack.add(packDark);

  const packFillMat = new THREE.MeshStandardMaterial({
    color: 0xffd857,
    emissive: 0xffa832,
    emissiveIntensity: 1.8,
    roughness: 0.15,
  });
  const packFill = new THREE.Group();
  const fillBlock = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.26, 0.20), packFillMat);
  fillBlock.position.x = -0.045;
  packFill.add(fillBlock);
  // Protruding crystals peeking out the top of the hopper when loaded!
  for (const [dz, rot] of [[-0.06, 0.25], [0.0, -0.1], [0.06, -0.3]]) {
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.058, 0), packFillMat);
    gem.position.set(-0.05, 0.15, dz);
    gem.rotation.z = rot;
    packFill.add(gem);
  }
  pack.add(packFill);

  // Twin chrome jetpack bells + dual-core thruster cones
  for (const dz of [-0.095, 0.095]) {
    const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.068, 0.11, 12), chromeMat);
    bell.position.set(-0.02, -0.22, dz);
    pack.add(bell);
  }
  const jetFlameGroup = new THREE.Group();
  jetFlameGroup.position.set(-0.02, -0.27, 0);
  const jetOuterMat = new THREE.MeshBasicMaterial({
    color: 0x45f0ff,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const jetInnerMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  for (const dz of [-0.095, 0.095]) {
    const outer = new THREE.Mesh(new THREE.ConeGeometry(0.072, 0.50, 12), jetOuterMat);
    outer.rotation.x = Math.PI;
    outer.position.set(0, -0.22, dz);
    jetFlameGroup.add(outer);
    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.30, 10), jetInnerMat);
    inner.rotation.x = Math.PI;
    inner.position.set(0, -0.13, dz);
    jetFlameGroup.add(inner);
  }
  jetFlameGroup.visible = false;
  pack.add(jetFlameGroup);
  rig.add(pack);

  // 7. Dynamic 3D Headlamp PointLight
  const headlamp = new THREE.PointLight(0xffecd0, 18.5, 16.0, 1.2);
  headlamp.position.set(0.28, 0.36, 1.85);
  root.add(headlamp);

  // 8. Dual-Core Helical Plasma Laser Beam + Glowing Impact Spark Ring!
  const beamGroup = new THREE.Group();
  const beamOuterMat = new THREE.MeshBasicMaterial({
    color: 0x62f5ff,
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const beamInnerMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.96,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const beamOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.11, 1, 14), beamOuterMat);
  const beamInner = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.04, 1, 10), beamInnerMat);
  beamGroup.add(beamOuter, beamInner);

  const impactRing = new THREE.Mesh(
    new THREE.RingGeometry(0.10, 0.24, 20),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  beamGroup.visible = false;
  impactRing.visible = false;
  const beamContainer = new THREE.Group();
  beamContainer.add(beamGroup, impactRing);

  const drillLight = new THREE.PointLight(0x62f5ff, 0, 7.0, 1.45);

  let prevGrounded = true;
  let landingSquash = 0;

  return {
    root,
    beamMesh: beamContainer,
    drillLight,
    update(time, { px, py, vx, vy, facing, grounded, jetting, drillTarget, drillLv, packFrac, lampLv = 0, dt = 0.016 }) {
      const kTurn = 1 - Math.exp(-15 * Math.min(0.05, dt));
      const kPose = 1 - Math.exp(-14 * Math.min(0.05, dt));

      // Detect touchdown for expressive knee-bend landing squash!
      if (grounded && !prevGrounded && vy > 1.8) {
        landingSquash = Math.min(0.14, vy * 0.018);
      }
      prevGrounded = grounded;
      landingSquash *= Math.exp(-12 * Math.min(0.05, dt));

      root.position.set(px, -py - landingSquash * 0.55, 0.24);
      rig.scale.set(1 + landingSquash * 0.45, 1 - landingSquash * 0.65, 1 + landingSquash * 0.45);

      // Smooth 3/4 camera-angled turn so visor, chest core & rotary drill always read in rich 3D!
      const targetRotY = facing > 0 ? 0.24 : Math.PI - 0.24;
      rig.rotation.y += (targetRotY - rig.rotation.y) * kTurn;

      // Lean smoothly into horizontal velocity + subtle idle breathing
      const targetTilt = -vx * 0.036;
      rig.rotation.z += (targetTilt - rig.rotation.z) * kPose;
      head.position.y = 0.35 + Math.sin(time * 4.2) * 0.012;

      // 2-jointed stride cycle vs zero-G jetpack hover pose!
      if (grounded && Math.abs(vx) > 0.22) {
        const phase = time * (11 + Math.min(6, Math.abs(vx) * 0.9));
        const s1 = Math.sin(phase);
        const s2 = Math.sin(phase + Math.PI);
        leftLeg.hip.rotation.z = s1 * 0.58;
        leftLeg.knee.rotation.z = -Math.max(0, -s1) * 0.65;
        rightLeg.hip.rotation.z = s2 * 0.58;
        rightLeg.knee.rotation.z = -Math.max(0, -s2) * 0.65;
        backArm.rotation.z = -s1 * 0.45;
      } else if (!grounded) {
        const hover = Math.sin(time * 7.5) * 0.08;
        leftLeg.hip.rotation.z += (-0.22 + hover - leftLeg.hip.rotation.z) * kPose;
        leftLeg.knee.rotation.z += (-0.34 - leftLeg.knee.rotation.z) * kPose;
        rightLeg.hip.rotation.z += (0.18 - hover - rightLeg.hip.rotation.z) * kPose;
        rightLeg.knee.rotation.z += (-0.26 - rightLeg.knee.rotation.z) * kPose;
        backArm.rotation.z += (0.38 - backArm.rotation.z) * kPose;
      } else {
        const crouch = landingSquash * 2.8;
        leftLeg.hip.rotation.z = leftLeg.hip.rotation.z * (1 - kPose) + crouch * 0.5;
        leftLeg.knee.rotation.z = leftLeg.knee.rotation.z * (1 - kPose) - crouch;
        rightLeg.hip.rotation.z = rightLeg.hip.rotation.z * (1 - kPose) + crouch * 0.5;
        rightLeg.knee.rotation.z = rightLeg.knee.rotation.z * (1 - kPose) - crouch;
        backArm.rotation.z *= 1 - kPose;
      }

      // Jetpack twin flames
      jetFlameGroup.visible = jetting;
      if (jetting) {
        const flick = 0.85 + 0.38 * Math.sin(time * 58);
        jetFlameGroup.scale.set(1 + 0.12 * Math.cos(time * 45), flick, 1);
      }

      // Crystal Hopper Fill
      packFill.visible = packFrac > 0.01;
      const fScale = Math.max(0.12, Math.min(1, packFrac));
      packFill.scale.set(1, fScale, 1);
      packFill.position.y = -0.13 + 0.13 * fScale;
      if (packFrac >= 0.99) {
        packFillMat.color.setHex(0x62ffb8);
        packFillMat.emissive.setHex(0x38ff9c);
      } else {
        packFillMat.color.setHex(0xffd857);
        packFillMat.emissive.setHex(0xffa832);
      }

      // Evolving Plasma Bore Color & High-Speed Recoil/Spin
      const drillHex =
        drillLv >= 9 ? 0xa8ffff :
        drillLv >= 7 ? 0xd98cff :
        drillLv >= 6 ? 0xffa642 :
        drillLv >= 5 ? 0xf08cff :
        drillLv >= 4 ? 0xff5a7a :
        0x62f5ff;
      drillTipMat.color.setHex(drillHex);
      drillTipMat.emissive.setHex(drillHex);
      beamOuterMat.color.setHex(drillHex);
      impactRing.material.color.setHex(drillHex);
      drillLight.color.setHex(drillHex);

      if (drillTarget) {
        augerGroup.rotation.x += dt * 36;
        // Crisp pneumatic drill recoil vibration!
        drillGun.position.x = 0.25 - Math.abs(Math.sin(time * 55)) * 0.045;

        const tx = drillTarget.c + 0.5;
        const ty = -(drillTarget.r + 0.5);
        const sx = px + facing * 0.38;
        const sy = -py + 0.05;
        const dx = tx - sx;
        const dy = ty - sy;
        const dist = Math.hypot(dx, dy);
        const localDx = facing > 0 ? dx : -dx;
        const targetAim = Math.max(-1.35, Math.min(1.35, Math.atan2(dy, Math.max(0.08, localDx))));
        drillArm.rotation.z += (targetAim - drillArm.rotation.z) * Math.min(1, dt * 22);

        beamGroup.visible = true;
        beamGroup.position.set((sx + tx) / 2, (sy + ty) / 2, 0.35);
        const pulseW = 1 + Math.sin(time * 52) * 0.28;
        beamGroup.scale.set(pulseW, Math.max(0.1, dist), pulseW);
        beamGroup.rotation.z = Math.atan2(dy, dx) - Math.PI / 2;

        impactRing.visible = true;
        impactRing.position.set(tx, ty, 0.58);
        impactRing.scale.setScalar(0.85 + 0.35 * Math.sin(time * 48));
        impactRing.rotation.z = time * 8;

        drillLight.position.set(tx, ty, 0.85);
        drillLight.intensity = 9.5 + 3.8 * Math.sin(time * 46);
      } else {
        augerGroup.rotation.x += dt * 4;
        drillGun.position.x += (0.26 - drillGun.position.x) * kPose;
        drillArm.rotation.z *= 1 - kPose;
        beamGroup.visible = false;
        impactRing.visible = false;
        drillLight.intensity = 0;
      }

      headlamp.intensity = 5.0 + lampLv * 1.8;
      headlamp.distance = 14.0 + lampLv * 3.8;
      headlamp.position.set(facing * 0.52, 0.30, 1.55);
      lampCone.scale.set(1, 1 + lampLv * 0.18, 1);
    },
  };
}

/**
 * Builds the 3D Blazing Golden Comet with faceted diamond nucleus, gyroscopic golden corona rings,
 * and sweeping dual-cone volumetric plasma/gold dust tail!
 */
export function createGoldenCometModel(textures) {
  const group = new THREE.Group();

  const coreGroup = new THREE.Group();
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0xfff5c0,
    emissive: 0xffb830,
    emissiveIntensity: 2.4,
    roughness: 0.12,
    metalness: 0.5,
  });
  const nucleus = new THREE.Mesh(new THREE.IcosahedronGeometry(18, 1), coreMat);
  coreGroup.add(nucleus);

  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xffe875,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const ringA = new THREE.Mesh(new THREE.TorusGeometry(28, 1.8, 10, 32), ringMat);
  const ringB = new THREE.Mesh(new THREE.TorusGeometry(35, 1.3, 10, 32), ringMat);
  coreGroup.add(ringA, ringB);
  group.add(coreGroup);

  // Sweeping tapered & vertex-faded plasma tail oriented along -X in local space (rotated opposite velocity!)
  const tailPivot = new THREE.Group();
  const outerTail = new THREE.Mesh(
    makeFadedConeGeometry(19, 1.5, 240, 20, 1.0, 0.0),
    new THREE.MeshBasicMaterial({
      color: 0xffb838,
      vertexColors: true,
      transparent: true,
      opacity: 0.68,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  outerTail.rotation.z = -Math.PI / 2;
  outerTail.position.x = -120;
  tailPivot.add(outerTail);

  const innerTail = new THREE.Mesh(
    makeFadedConeGeometry(10.5, 0.8, 175, 16, 1.0, 0.0),
    new THREE.MeshBasicMaterial({
      color: 0xfffce6,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  innerTail.rotation.z = -Math.PI / 2;
  innerTail.position.x = -87;
  tailPivot.add(innerTail);
  group.add(tailPivot);

  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: textures.glow,
      color: 0xffdc5e,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  glow.scale.set(145, 145, 1);
  group.add(glow);

  const light = new THREE.PointLight(0xffe066, 9.5, 460, 1.35);
  light.position.z = 26;
  group.add(light);

  return {
    group,
    update(time, vx = -100, vy = 0) {
      nucleus.rotation.x = time * 2.4;
      nucleus.rotation.y = time * 3.1;
      ringA.rotation.x = time * 3.2;
      ringA.rotation.y = time * 1.9;
      ringB.rotation.y = -time * 2.7;
      ringB.rotation.z = time * 2.1;
      // Aim tail opposite flight vector (note world Y is inverted in 3D space scene: -vy)
      const flightAngle = Math.atan2(-vy, vx);
      tailPivot.rotation.z = flightAngle;
      const pulse = 0.92 + 0.14 * Math.sin(time * 18);
      tailPivot.scale.set(pulse, 1, 1);
    },
  };
}

/**
 * Builds the 3D Legendary Artifact & Ornate Pedestal inside Secret Precursor Vaults!
 */
export function createRelicModel(artifactDef) {
  const group = new THREE.Group();
  const baseMat = new THREE.MeshStandardMaterial({ color: 0x8f7348, roughness: 0.32, metalness: 0.78 });
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.40, 0.34, 12), baseMat);
  ped.position.y = -0.32;
  group.add(ped);
  const pedRing = new THREE.Mesh(new THREE.TorusGeometry(0.30, 0.03, 10, 24), baseMat);
  pedRing.rotation.x = Math.PI / 2;
  pedRing.position.y = -0.16;
  group.add(pedRing);

  const col = new THREE.Color(artifactDef.color);
  const coreMat = new THREE.MeshStandardMaterial({
    color: col,
    emissive: col,
    emissiveIntensity: 2.2,
    roughness: 0.08,
    metalness: 0.4,
  });
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), coreMat);
  gem.position.y = 0.10;
  group.add(gem);

  const haloA = new THREE.Mesh(
    new THREE.TorusGeometry(0.36, 0.026, 10, 28),
    new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.88 }),
  );
  const haloB = new THREE.Mesh(
    new THREE.TorusGeometry(0.43, 0.018, 10, 28),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 }),
  );
  haloA.position.y = 0.10;
  haloB.position.y = 0.10;
  group.add(haloA, haloB);

  const aura = new THREE.Mesh(
    new THREE.SphereGeometry(0.58, 16, 14),
    new THREE.MeshBasicMaterial({
      color: col,
      transparent: true,
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  aura.position.y = 0.10;
  group.add(aura);

  return {
    group,
    update(time) {
      gem.rotation.y = time * 1.9;
      gem.rotation.x = Math.sin(time * 1.4) * 0.35;
      gem.position.y = 0.10 + Math.sin(time * 3.2) * 0.08;
      haloA.rotation.x = time * 1.4;
      haloA.rotation.y = time * 0.9;
      haloB.rotation.y = -time * 1.6;
      haloB.rotation.z = time * 1.1;
      haloA.position.y = gem.position.y;
      haloB.position.y = gem.position.y;
      aura.scale.setScalar(0.95 + Math.sin(time * 4.0) * 0.1);
    },
  };
}

/**
 * Builds an Ancient 3D Slipstream Wormhole Gate with dual gyroscopic Precursor rings & swirling vortex!
 */
export function createWormholeGateModel(gateDef) {
  const group = new THREE.Group();
  const r = gateDef.radius * 0.74;
  const col = new THREE.Color(gateDef.color);
  const acc = new THREE.Color(gateDef.accent);

  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(r, 7.5, 20, 56),
    new THREE.MeshStandardMaterial({
      color: 0xe6ae55,
      roughness: 0.24,
      metalness: 0.88,
      emissive: 0x3a2610,
      emissiveIntensity: 0.4,
    }),
  );
  group.add(outerRing);

  const innerRingMat = new THREE.MeshStandardMaterial({
    color: col,
    emissive: col,
    emissiveIntensity: 0.75,
    roughness: 0.18,
    metalness: 0.5,
  });
  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(r * 0.81, 3.8, 16, 48), innerRingMat);
  group.add(innerRing);

  const irisMat = new THREE.MeshBasicMaterial({
    color: col,
    transparent: true,
    opacity: 0.16,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const iris = new THREE.Mesh(new THREE.CircleGeometry(r * 0.76, 40), irisMat);
  group.add(iris);

  const swirlMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    wireframe: true,
    transparent: true,
    opacity: 0.22,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const swirl = new THREE.Mesh(new THREE.RingGeometry(r * 0.18, r * 0.72, 24, 3), swirlMat);
  swirl.position.z = 1;
  group.add(swirl);

  const pylonGeo = new THREE.OctahedronGeometry(7.2, 0);
  const pylonMat = new THREE.MeshStandardMaterial({ color: acc, emissive: acc, emissiveIntensity: 1.2 });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const p = new THREE.Mesh(pylonGeo, pylonMat);
    p.position.set(Math.cos(a) * r, Math.sin(a) * r, 4.5);
    outerRing.add(p);
  }

  const light = new THREE.PointLight(col, 2.2, r * 5.0, 1.35);
  light.position.z = 28;
  group.add(light);

  return {
    group,
    update(time, awakened, nearby) {
      outerRing.rotation.z = time * (awakened ? 0.58 : 0.16);
      innerRing.rotation.z = -time * (awakened ? 1.25 : 0.24);
      innerRing.rotation.x = Math.sin(time * (awakened ? 1.6 : 0.5)) * 0.26;
      swirl.rotation.z = -time * (awakened ? 2.4 : 0.4);
      swirlMat.opacity = awakened ? 0.34 : 0.08;
      innerRingMat.emissiveIntensity = awakened ? 2.2 + Math.sin(time * 4.5) * 0.5 : nearby ? 1.2 : 0.5;
      irisMat.opacity = awakened ? 0.46 + Math.sin(time * 5.2) * 0.12 : nearby ? 0.2 : 0.08;
      iris.scale.setScalar(awakened ? 0.96 + Math.sin(time * 4) * 0.05 : 0.82);
      light.intensity = awakened ? 6.2 : nearby ? 3.2 : 1.3;
    },
  };
}

/**
 * Builds a rotating 3D Drifting Salvage Pod with solar fins & blinking distress beacon!
 */
export function createSalvagePodModel() {
  const group = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(11, 13, 25, 12),
    new THREE.MeshStandardMaterial({ color: 0xf0dcc0, roughness: 0.32, metalness: 0.55 }),
  );
  body.rotation.z = Math.PI / 4;
  group.add(body);

  const band = new THREE.Mesh(
    new THREE.TorusGeometry(12.4, 2.4, 10, 24),
    new THREE.MeshStandardMaterial({ color: 0xe6643a, roughness: 0.3, metalness: 0.65 }),
  );
  band.rotation.y = Math.PI / 2;
  body.add(band);

  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xffd26b });
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(5.6, 14, 14), beaconMat);
  beacon.position.y = 16.5;
  body.add(beacon);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(24, 28, 32),
    new THREE.MeshBasicMaterial({ color: 0xffd26b, transparent: true, opacity: 0.55, side: THREE.DoubleSide }),
  );
  group.add(ring);

  return {
    group,
    update(time, phase = 0) {
      body.rotation.y = time * 0.95 + phase;
      body.rotation.x = Math.sin(time * 0.75 + phase) * 0.35;
      const blink = Math.sin(time * 6.8 + phase) > 0;
      beaconMat.color.setHex(blink ? 0x63ffea : 0xffc84a);
      ring.scale.setScalar(0.95 + Math.sin(time * 3.6 + phase) * 0.14);
    },
  };
}

/**
 * Builds the 3D Underground Precursor Overdrive Shrine Obelisk!
 */
export function createShrineModel() {
  const group = new THREE.Group();
  const ped = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.46, 0.30, 8),
    new THREE.MeshStandardMaterial({ color: 0x6e5e49, roughness: 0.36, metalness: 0.74 }),
  );
  ped.position.y = -0.34;
  group.add(ped);

  const obelisk = new THREE.Mesh(
    new THREE.ConeGeometry(0.22, 0.82, 4),
    new THREE.MeshStandardMaterial({ color: 0x63ffea, emissive: 0x38e5d8, emissiveIntensity: 2.1, roughness: 0.1 }),
  );
  obelisk.position.y = 0.16;
  group.add(obelisk);

  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(0.39, 0.032, 10, 28),
    new THREE.MeshBasicMaterial({ color: 0xffe27a, transparent: true, opacity: 0.92 }),
  );
  halo.position.y = 0.14;
  group.add(halo);

  const aura = new THREE.Mesh(
    new THREE.SphereGeometry(0.62, 16, 14),
    new THREE.MeshBasicMaterial({
      color: 0x5ef7e4,
      transparent: true,
      opacity: 0.20,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  aura.position.y = 0.16;
  group.add(aura);

  return {
    group,
    update(time) {
      obelisk.rotation.y = time * 2.2;
      obelisk.position.y = 0.16 + Math.sin(time * 3.6) * 0.08;
      halo.rotation.x = Math.PI / 2 + Math.sin(time * 2.2) * 0.35;
      halo.rotation.z = time * 1.9;
      aura.scale.setScalar(0.94 + Math.sin(time * 5.2) * 0.12);
    },
  };
}

/**
 * Builds the 3D Buried Prospector Black-Box Time Capsule!
 */
export function createBlackBoxModel() {
  const group = new THREE.Group();
  const chest = new THREE.Mesh(
    new THREE.BoxGeometry(0.58, 0.42, 0.44),
    new THREE.MeshStandardMaterial({ color: 0xe3a446, roughness: 0.26, metalness: 0.82 }),
  );
  chest.position.y = -0.21;
  group.add(chest);

  const strap = new THREE.Mesh(
    new THREE.BoxGeometry(0.61, 0.45, 0.12),
    new THREE.MeshStandardMaterial({ color: 0x2b344a, roughness: 0.4, metalness: 0.7 }),
  );
  strap.position.y = -0.21;
  group.add(strap);

  const ledMat = new THREE.MeshBasicMaterial({ color: 0x63ffea });
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 12), ledMat);
  led.position.set(0, -0.14, 0.24);
  group.add(led);

  const aura = new THREE.Mesh(
    new THREE.SphereGeometry(0.48, 14, 12),
    new THREE.MeshBasicMaterial({
      color: 0xffcb66,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  aura.position.y = -0.18;
  group.add(aura);

  return {
    group,
    update(time) {
      ledMat.color.setHex(Math.sin(time * 7.5) > 0 ? 0x63ffea : 0xff5a38);
      chest.rotation.y = Math.sin(time * 1.4) * 0.18;
      strap.rotation.y = chest.rotation.y;
      aura.scale.setScalar(0.94 + Math.sin(time * 4.5) * 0.08);
    },
  };
}
