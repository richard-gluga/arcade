// Keystone — Blueprint Modeler & Sub-Stepped Structural Physics Engine

import { MATERIAL_LIST, MATERIAL_MAP, VEHICLE_TYPES, materialCost } from './materials.js';
import { COORD_MIN, COORD_MAX, MAX_JOINTS, MAX_MEMBERS } from './progress.js';

export const FIXED_DT = 1 / 60;
const SUBSTEPS = 14;
const GRAVITY = -9.81;

export function roundGrid(val, step = 0.25) {
  return Math.round(val / step) * step;
}

export function dist2D(ax, ay, bx, by) {
  return Math.hypot(bx - ax, by - ay);
}

// Exact Liang-Barsky parametric segment vs. AABB intersection (no missed corners on long cables!)
function segIntersectBox(ax, ay, bx, by, x1, y1, x2, y2) {
  const minX = Math.min(x1, x2) + 0.02;
  const maxX = Math.max(x1, x2) - 0.02;
  const minY = Math.min(y1, y2) + 0.02;
  const maxY = Math.max(y1, y2) - 0.02;
  if (minX >= maxX || minY >= maxY) return false;

  const dx = bx - ax;
  const dy = by - ay;
  let t0 = 0;
  let t1 = 1;

  const checks = [
    [-dx, ax - minX],
    [dx, maxX - ax],
    [-dy, ay - minY],
    [dy, maxY - ay],
  ];
  for (const [p, q] of checks) {
    if (Math.abs(p) < 1e-9) {
      if (q < 0) return false;
    } else {
      const r = q / p;
      if (p < 0) {
        if (r > t1) return false;
        if (r > t0) t0 = r;
      } else {
        if (r < t0) return false;
        if (r < t1) t1 = r;
      }
    }
  }
  return t0 <= t1;
}

function pointInsideGround(x, y, groundBlocks) {
  for (const g of groundBlocks) {
    if (x > g.x1 + 0.06 && x < g.x2 - 0.06) {
      const u = (x - g.x1) / Math.max(0.001, g.x2 - g.x1);
      const yTop = g.yTop1 + (g.yTop2 - g.yTop1) * u;
      if (y < yTop - 0.08 && y > g.yBot) return true;
    }
  }
  return false;
}

function segmentInsideGround(ax, ay, bx, by, groundBlocks) {
  for (const t of [0.16, 0.33, 0.5, 0.67, 0.84]) {
    if (pointInsideGround(ax + (bx - ax) * t, ay + (by - ay) * t, groundBlocks)) {
      return true;
    }
  }
  return false;
}

// =========================================================================
// BLUEPRINT MODELER
// =========================================================================

export function createBlueprint(level) {
  const joints = [];
  let nextJointId = 1;
  let nextMemberId = 1;

  for (const a of level.anchors || []) {
    joints.push({
      id: nextJointId++,
      x: a.x,
      y: a.y,
      fixed: true,
      anchorKind: a.kind || 'pin',
      lugId: null,
      lugMass: 0,
      split: false,
    });
  }
  for (const l of level.lugs || []) {
    joints.push({
      id: nextJointId++,
      x: l.x,
      y: l.y,
      fixed: false,
      anchorKind: 'lug',
      lugId: l.id,
      lugLabel: l.label,
      lugMass: l.mass,
      targetMinY: l.targetMinY,
      split: false,
    });
  }

  const members = _initPreexistingMembers(
    level,
    joints,
    () => nextJointId++,
    () => nextMemberId++
  );
  return {
    joints,
    members,
    nextJointId,
    nextMemberId,
  };
}

function _initPreexistingMembers(level, joints, allocJointId, allocMemberId) {
  const members = [];
  const ex = level?.existingStructure;
  if (!ex || !Array.isArray(ex.joints) || !Array.isArray(ex.members)) return members;
  const remap = new Map();
  for (const sj of ex.joints) {
    const found = joints.find(j => Math.hypot(j.x - sj.x, j.y - sj.y) < 0.08);
    if (found) {
      remap.set(sj.id, found.id);
    } else if (joints.length < MAX_JOINTS) {
      const nid = allocJointId();
      joints.push({
        id: nid,
        x: sj.x,
        y: sj.y,
        fixed: false,
        anchorKind: null,
        lugId: null,
        lugMass: 0,
        split: !!sj.split,
        preexisting: true,
      });
      remap.set(sj.id, nid);
    }
  }
  for (const sm of ex.members) {
    const a = remap.get(sm.a);
    const b = remap.get(sm.b);
    if (!a || !b || a === b || !MATERIAL_MAP[sm.mat]) continue;
    const ja = joints.find(j => j.id === a);
    const jb = joints.find(j => j.id === b);
    if (!ja || !jb) continue;
    const len = dist2D(ja.x, ja.y, jb.x, jb.y);
    const hydro = Math.max(-60, Math.min(60, Math.round(sm.hydro || 0)));
    members.push({
      id: allocMemberId(),
      a,
      b,
      mat: sm.mat,
      hydro,
      length: len,
      preexisting: true,
      cost: hydro > 0 ? 110 : 0,
    });
  }
  return members;
}

export function describeMemberGadget(m) {
  if (!m) return { kind: 'none', badge: '' };
  const h = Math.round(m.hydro || 0);
  if (m.mat === 'hydraulic') {
    const pct = h || MATERIAL_MAP.hydraulic.defaultHydro;
    return { kind: 'hydraulic', pct, badge: `${pct > 0 ? '+' : ''}${pct}%` };
  }
  if (m.mat === 'cable') {
    if (h === 0) return { kind: 'none', badge: '' };
    return { kind: 'winch', pct: h, badge: `⚙ ${h > 0 ? '+' : ''}${h}%` };
  }
  if (h > 0) {
    const delaySec = Number((h / 10).toFixed(1));
    return { kind: 'detonator', delaySec, badge: `🧨 ${delaySec.toFixed(1)}s` };
  }
  if (h < 0) {
    const massKg = Math.abs(h) * 3;
    return { kind: 'counterweight', massKg, badge: `⚖ ${massKg}kg` };
  }
  return { kind: 'none', badge: '' };
}

export function memberEffectiveCost(m) {
  const h = Math.round(m.hydro || 0);
  const gadgetSurcharge =
    m.mat === 'hydraulic'
      ? 0
      : m.mat === 'cable' && h !== 0
        ? 95
        : h > 0
          ? 110
          : h < 0
            ? 85
            : 0;
  if (m.preexisting) return gadgetSurcharge;
  return materialCost(m.mat, m.length) + gadgetSurcharge;
}

export function cloneBlueprint(bp) {
  return {
    joints: bp.joints.map(j => ({ ...j })),
    members: bp.members.map(m => ({ ...m })),
    nextJointId: bp.nextJointId,
    nextMemberId: bp.nextMemberId,
  };
}

export function serializeBlueprint(slot, terrain, bp) {
  return {
    slot,
    terrain: terrain || '',
    joints: bp.joints.slice(0, MAX_JOINTS).map(j => ({
      id: j.id,
      x: Math.max(COORD_MIN, Math.min(COORD_MAX, Math.round(j.x * 100))),
      y: Math.max(COORD_MIN, Math.min(COORD_MAX, Math.round(j.y * 100))),
      split: !!j.split,
    })),
    members: bp.members.slice(0, MAX_MEMBERS).map(m => ({
      a: m.a,
      b: m.b,
      mat: m.mat,
      hydro: Math.max(-60, Math.min(60, Math.round(m.hydro || 0))),
    })),
  };
}

export function loadBlueprintFromSerialized(level, saved) {
  const base = createBlueprint(level);
  if (!saved || !Array.isArray(saved.joints) || !Array.isArray(saved.members)) {
    return base;
  }

  const idRemap = new Map();
  let maxId = base.nextJointId;

  for (const sj of saved.joints) {
    const x = sj.x / 100;
    const y = sj.y / 100;
    const existing = base.joints.find(bj => Math.hypot(bj.x - x, bj.y - y) < 0.08);
    if (existing) {
      if (!existing.fixed && !existing.lugId) existing.split = !!sj.split;
      idRemap.set(sj.id, existing.id);
    } else if (base.joints.length < MAX_JOINTS) {
      const nid = maxId++;
      base.joints.push({
        id: nid,
        x,
        y,
        fixed: false,
        anchorKind: null,
        lugId: null,
        lugMass: 0,
        split: !!sj.split,
      });
      idRemap.set(sj.id, nid);
    }
  }
  base.nextJointId = maxId;

  for (const sm of saved.members) {
    const a = idRemap.get(sm.a);
    const b = idRemap.get(sm.b);
    if (!a || !b || a === b || !MATERIAL_MAP[sm.mat]) continue;
    const ja = base.joints.find(j => j.id === a);
    const jb = base.joints.find(j => j.id === b);
    if (!ja || !jb) continue;
    const rawHydro = Number.isFinite(sm.hydro) ? Math.max(-60, Math.min(60, Math.round(sm.hydro))) : 0;
    const hydro = sm.mat === 'hydraulic' && rawHydro === 0 ? MATERIAL_MAP.hydraulic.defaultHydro : rawHydro;
    const existingMember = base.members.find(
      m => (m.a === a && m.b === b) || (m.a === b && m.b === a)
    );
    if (existingMember) {
      if (existingMember.preexisting) {
        existingMember.hydro = hydro;
        existingMember.cost = memberEffectiveCost(existingMember);
      }
      continue;
    }
    const len = dist2D(ja.x, ja.y, jb.x, jb.y);
    if (len < 0.2 || len > MATERIAL_MAP[sm.mat].maxLength + 0.15) continue;
    const memberObj = {
      id: base.nextMemberId++,
      a,
      b,
      mat: sm.mat,
      hydro,
      length: len,
      cost: 0,
    };
    memberObj.cost = memberEffectiveCost(memberObj);
    base.members.push(memberObj);
  }
  pruneOrphanJoints(base);
  return base;
}

export function loadHintBlueprint(level) {
  const bp = createBlueprint(level);
  if (!level.hint) return bp;
  const serialized = {
    slot: `L${level.id || 1}`,
    terrain: '',
    joints: level.hint.joints.map(j => ({
      id: j.id,
      x: Math.round(j.x * 100),
      y: Math.round(j.y * 100),
      split: !!j.split,
    })),
    members: level.hint.members.map(m => ({
      a: m.a,
      b: m.b,
      mat: m.mat,
      hydro: m.hydro || (m.mat === 'hydraulic' ? MATERIAL_MAP.hydraulic.defaultHydro : 0),
    })),
  };
  return loadBlueprintFromSerialized(level, serialized);
}

export function findJointNear(bp, x, y, radius = 0.34) {
  let best = null;
  let bestD = radius;
  for (const j of bp.joints) {
    const d = dist2D(j.x, j.y, x, y);
    if (d <= bestD) {
      bestD = d;
      best = j;
    }
  }
  return best;
}

export function findMemberNear(bp, x, y, radius = 0.28) {
  let best = null;
  let bestD = radius;
  const jMap = new Map(bp.joints.map(j => [j.id, j]));
  for (const m of bp.members) {
    const a = jMap.get(m.a);
    const b = jMap.get(m.b);
    if (!a || !b) continue;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const l2 = dx * dx + dy * dy;
    if (l2 < 1e-6) continue;
    const t = Math.max(0, Math.min(1, ((x - a.x) * dx + (y - a.y) * dy) / l2));
    const px = a.x + dx * t;
    const py = a.y + dy * t;
    const d = dist2D(x, y, px, py);
    if (d <= bestD) {
      bestD = d;
      best = m;
    }
  }
  return best;
}

export function canPlaceSegment(level, ax, ay, bx, by, matId) {
  const mat = MATERIAL_MAP[matId];
  if (!mat) return { ok: false, reason: 'Unknown material' };
  const len = dist2D(ax, ay, bx, by);
  if (len < 0.35) return { ok: false, reason: 'Too short' };
  if (len > mat.maxLength + 0.05) return { ok: false, reason: `Max ${mat.maxLength}m` };

  const b = level.bounds;
  if (
    ax < b.minX - 0.1 || ax > b.maxX + 0.1 || bx < b.minX - 0.1 || bx > b.maxX + 0.1 ||
    ay < b.minY - 0.1 || ay > b.maxY + 0.1 || by < b.minY - 0.1 || by > b.maxY + 0.1
  ) {
    return { ok: false, reason: 'Outside site bounds' };
  }

  for (const nb of level.noBuildZones || []) {
    if (segIntersectBox(ax, ay, bx, by, nb.x1, nb.y1, nb.x2, nb.y2)) {
      return { ok: false, reason: nb.label || 'No-build zone' };
    }
  }

  if (segmentInsideGround(ax, ay, bx, by, level.groundBlocks || [])) {
    return { ok: false, reason: 'Blocked by terrain' };
  }
  return { ok: true, length: len, cost: materialCost(matId, len) };
}

function ensureJointAt(bp, level, x, y) {
  const near = findJointNear(bp, x, y, 0.22);
  if (near) return near;
  if (bp.joints.length >= MAX_JOINTS) return null;
  if (pointInsideGround(x, y, level.groundBlocks || [])) return null;
  const j = {
    id: bp.nextJointId++,
    x: roundGrid(x, 0.05),
    y: roundGrid(y, 0.05),
    fixed: false,
    anchorKind: null,
    lugId: null,
    lugMass: 0,
    split: false,
  };
  bp.joints.push(j);
  return j;
}

export function placeMember(bp, level, ax, ay, bx, by, matId, options = {}) {
  const check = canPlaceSegment(level, ax, ay, bx, by, matId);
  if (!check.ok) return check;
  if (bp.members.length >= MAX_MEMBERS) return { ok: false, reason: 'Member limit reached' };

  const ja = ensureJointAt(bp, level, ax, ay);
  const jb = ensureJointAt(bp, level, bx, by);
  if (!ja || !jb || ja.id === jb.id) return { ok: false, reason: 'Invalid joint' };
  if (ja.fixed && jb.fixed && matId !== 'deck' && matId !== 'concrete') {
    return { ok: false, reason: 'Both ends fixed' };
  }

  const actualLen = dist2D(ja.x, ja.y, jb.x, jb.y);
  if (actualLen > MATERIAL_MAP[matId].maxLength + 0.08 || actualLen < 0.3) {
    pruneOrphanJoints(bp);
    return { ok: false, reason: 'Length out of range' };
  }

  const existing = bp.members.find(
    m => (m.a === ja.id && m.b === jb.id) || (m.a === jb.id && m.b === ja.id)
  );
  const hydroVal =
    options.hydro !== undefined
      ? Math.max(-60, Math.min(60, Math.round(options.hydro)))
      : matId === 'hydraulic'
        ? MATERIAL_MAP.hydraulic.defaultHydro
        : 0;

  if (existing) {
    if (existing.preexisting) {
      return { ok: false, reason: 'Condemned strut — use Mechanism [J] to arm an Explosive Bolt!' };
    }
    existing.mat = matId;
    existing.hydro = hydroVal;
    existing.length = actualLen;
    existing.cost = memberEffectiveCost(existing);
  } else {
    const newMem = {
      id: bp.nextMemberId++,
      a: ja.id,
      b: jb.id,
      mat: matId,
      hydro: hydroVal,
      length: actualLen,
      cost: 0,
    };
    newMem.cost = memberEffectiveCost(newMem);
    bp.members.push(newMem);
  }

  // Optional Symmetry Mirroring across level.symmetryX
  if (options.mirror && typeof level.symmetryX === 'number') {
    const sx = level.symmetryX;
    const max1 = 2 * sx - ja.x;
    const max2 = 2 * sx - jb.x;
    const isSelfMirror =
      Math.hypot(max1 - jb.x, ja.y - jb.y) < 0.12 &&
      Math.hypot(max2 - ja.x, jb.y - ja.y) < 0.12;
    if (!isSelfMirror && (Math.abs(ja.x - sx) > 0.08 || Math.abs(jb.x - sx) > 0.08)) {
      placeMember(bp, level, max1, ja.y, max2, jb.y, matId, { ...options, mirror: false });
    }
  }

  return { ok: true, jointA: ja, jointB: jb };
}

// Smart multi-segment line builder when dragging across longer spans
export function placeSpanLine(bp, level, ax, ay, bx, by, matId, options = {}) {
  const mat = MATERIAL_MAP[matId];
  if (!mat) return { ok: false, count: 0 };
  const total = dist2D(ax, ay, bx, by);
  if (total < 0.35) return { ok: false, count: 0 };
  const segTarget = Math.min(mat.maxLength - 0.15, 2.0);
  const steps = total <= mat.maxLength ? 1 : Math.min(14, Math.ceil(total / segTarget));
  let placed = 0;
  let lastX = ax;
  let lastY = ay;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const nx = i === steps ? bx : roundGrid(ax + (bx - ax) * t, 0.25);
    const ny = i === steps ? by : roundGrid(ay + (by - ay) * t, 0.25);
    const res = placeMember(bp, level, lastX, lastY, nx, ny, matId, options);
    if (res.ok) {
      placed++;
      lastX = res.jointB.x;
      lastY = res.jointB.y;
    } else {
      break;
    }
  }
  return { ok: placed > 0, count: placed };
}

// =========================================================================
// SMART PARAMETRIC CAD TOOLS (ARCH/CABLE CURVE, AUTO-TRUSS & STAMP SELECT)
// =========================================================================

export function previewCurveSpan(bp, level, ax, ay, bx, by, rise, matId, options = {}) {
  const mat = MATERIAL_MAP[matId] || MATERIAL_MAP.wood;
  const chord = dist2D(ax, ay, bx, by);
  if (chord < 0.5) return { valid: false, segments: [], hangers: [], estCost: 0 };

  const arcApprox = Math.hypot(chord, Math.abs(rise) * 2.1);
  const maxSeg = Math.min(mat.maxLength - 0.2, matId === 'cable' ? 2.4 : 2.0);
  const steps = Math.max(2, Math.min(16, Math.ceil(arcApprox / Math.max(0.8, maxSeg))));
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = i === 0 ? ax : i === steps ? bx : roundGrid(ax + (bx - ax) * t, 0.25);
    const baseLineY = ay + (by - ay) * t;
    const parabola = 4 * rise * t * (1 - t);
    const y = i === 0 ? ay : i === steps ? by : roundGrid(baseLineY + parabola, 0.25);
    pts.push({ x, y });
  }

  const segments = [];
  const hangers = [];
  let estCost = 0;
  let allValid = true;
  for (let i = 0; i < pts.length - 1; i++) {
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const chk = canPlaceSegment(level, p1.x, p1.y, p2.x, p2.y, matId);
    segments.push({ ax: p1.x, ay: p1.y, bx: p2.x, by: p2.y, mat: matId, ok: chk.ok });
    if (chk.ok) estCost += chk.cost;
    else allValid = false;
  }

  // Auto-connect vertical suspension hangers (cables) or arch spandrels to existing deck joints!
  if (options.autoConnectDeck !== false && bp) {
    const jMap = new Map(bp.joints.map(j => [j.id, j]));
    const deckJoints = [];
    for (const m of bp.members) {
      if (m.mat === 'deck' || m.mat === 'concrete') {
        const ja = jMap.get(m.a);
        const jb = jMap.get(m.b);
        if (ja && !deckJoints.includes(ja)) deckJoints.push(ja);
        if (jb && !deckJoints.includes(jb)) deckJoints.push(jb);
      }
    }
    const hangerMat = matId === 'cable' ? 'cable' : options.spandrelMat || 'wood';
    const hMax = MATERIAL_MAP[hangerMat]?.maxLength || 3.0;

    for (let i = 1; i < pts.length - 1; i++) {
      const cp = pts[i];
      let bestDj = null;
      let bestDx = 0.55;
      for (const dj of deckJoints) {
        const dx = Math.abs(dj.x - cp.x);
        const dy = Math.abs(dj.y - cp.y);
        if (dx <= bestDx && dy >= 0.45 && dy <= hMax - 0.08) {
          if (matId === 'cable' && cp.y < dj.y) continue; // suspension cable hangs deck below
          bestDx = dx;
          bestDj = dj;
        }
      }
      if (bestDj) {
        const chk = canPlaceSegment(level, cp.x, cp.y, bestDj.x, bestDj.y, hangerMat);
        if (chk.ok) {
          hangers.push({ ax: cp.x, ay: cp.y, bx: bestDj.x, by: bestDj.y, mat: hangerMat, ok: true });
          estCost += chk.cost;
        }
      }
    }
  }

  return { valid: allValid && segments.length > 0, points: pts, segments, hangers, estCost };
}

export function placeCurveSpan(bp, level, ax, ay, bx, by, rise, matId, options = {}) {
  const prev = previewCurveSpan(bp, level, ax, ay, bx, by, rise, matId, options);
  if (!prev.segments.length) return { ok: false, count: 0, reason: 'Span too short' };
  let placed = 0;
  for (const s of prev.segments) {
    const r = placeMember(bp, level, s.ax, s.ay, s.bx, s.by, s.mat, options);
    if (r.ok) placed++;
  }
  for (const h of prev.hangers) {
    // Subdivide long spandrels if needed, or single cable hanger
    const r = placeSpanLine(bp, level, h.ax, h.ay, h.bx, h.by, h.mat, options);
    if (r.ok) placed += r.count;
  }
  return { ok: placed > 0, count: placed };
}

export function previewAutoTruss(bp, level, ax, ay, bx, by, depth, matId, deckMatId = null) {
  const mat = MATERIAL_MAP[matId] || MATERIAL_MAP.wood;
  const chordLen = dist2D(ax, ay, bx, by);
  if (chordLen < 0.9) return { valid: false, segments: [], estCost: 0 };

  const dx = bx - ax;
  const dy = by - ay;
  const isHoriz = Math.abs(dy) <= Math.abs(dx) * 0.36;
  const botMat = isHoriz && deckMatId && MATERIAL_MAP[deckMatId] ? deckMatId : matId;
  const webMat = matId === 'deck' || matId === 'concrete' || matId === 'cable' ? 'wood' : matId;

  const maxBay = Math.min(
    MATERIAL_MAP[botMat].maxLength - 0.25,
    MATERIAL_MAP[webMat].maxLength / 1.45,
    2.2
  );
  const bays = Math.max(1, Math.min(12, Math.ceil(chordLen / Math.max(0.9, maxBay))));
  const effDepth = Math.max(-2.2, Math.min(2.2, depth || 1.5));

  // Ensure upward normal when horizontal regardless of left->right or right->left drag!
  let nx = -dy / chordLen;
  let ny = dx / chordLen;
  if (isHoriz && ny < 0) {
    nx = -nx;
    ny = -ny;
  }

  const botPts = [];
  const topPts = [];
  for (let i = 0; i <= bays; i++) {
    const t = i / bays;
    const px = i === 0 ? ax : i === bays ? bx : roundGrid(ax + dx * t, 0.25);
    const py = i === 0 ? ay : i === bays ? by : roundGrid(ay + dy * t, 0.25);
    botPts.push({ x: px, y: py });
  }
  // Inset top chord by half-bay on horizontal kingpost/Warren trusses if endpoints are abutments, or full rectangular Warren/Pratt!
  for (let i = 0; i <= bays; i++) {
    const bpPt = botPts[i];
    topPts.push({
      x: roundGrid(bpPt.x + nx * effDepth, 0.25),
      y: roundGrid(bpPt.y + ny * effDepth, 0.25),
    });
  }

  const rawEdges = [];
  for (let i = 0; i < bays; i++) {
    rawEdges.push({ a: botPts[i], b: botPts[i + 1], mat: botMat });
    rawEdges.push({ a: topPts[i], b: topPts[i + 1], mat: webMat });
    // Alternating Warren/Pratt diagonal triangulation
    if (i % 2 === 0) {
      rawEdges.push({ a: botPts[i], b: topPts[i + 1], mat: webMat });
    } else {
      rawEdges.push({ a: topPts[i], b: botPts[i + 1], mat: webMat });
    }
  }
  for (let i = 0; i <= bays; i++) {
    rawEdges.push({ a: botPts[i], b: topPts[i], mat: webMat });
  }

  const segments = [];
  let estCost = 0;
  let validCount = 0;
  for (const e of rawEdges) {
    const chk = canPlaceSegment(level, e.a.x, e.a.y, e.b.x, e.b.y, e.mat);
    segments.push({ ax: e.a.x, ay: e.a.y, bx: e.b.x, by: e.b.y, mat: e.mat, ok: chk.ok });
    if (chk.ok) {
      estCost += chk.cost;
      validCount++;
    }
  }
  return { valid: validCount >= 3, segments, estCost, bays };
}

export function placeAutoTruss(bp, level, ax, ay, bx, by, depth, matId, deckMatId = null, options = {}) {
  const prev = previewAutoTruss(bp, level, ax, ay, bx, by, depth, matId, deckMatId);
  if (!prev.valid) return { ok: false, count: 0, reason: 'Span blocked or out of range' };
  let placed = 0;
  for (const s of prev.segments) {
    if (!s.ok) continue;
    const r = placeMember(bp, level, s.ax, s.ay, s.bx, s.by, s.mat, options);
    if (r.ok) placed++;
  }
  return { ok: placed > 0, count: placed };
}

export function findJointsInBox(bp, x1, y1, x2, y2) {
  const minX = Math.min(x1, x2);
  const maxX = Math.max(x1, x2);
  const minY = Math.min(y1, y2);
  const maxY = Math.max(y1, y2);
  return bp.joints
    .filter(j => j.x >= minX && j.x <= maxX && j.y >= minY && j.y <= maxY)
    .map(j => j.id);
}

export function duplicateSelection(bp, level, selectedJointIds, offsetX, offsetY, options = {}) {
  const selSet = new Set(selectedJointIds);
  if (selSet.size === 0) return { ok: false, count: 0, newJointIds: [] };

  const jMap = new Map(bp.joints.map(j => [j.id, j]));
  const selMembers = bp.members.filter(m => !m.preexisting && selSet.has(m.a) && selSet.has(m.b));
  if (selMembers.length === 0) return { ok: false, count: 0, newJointIds: [] };

  let placed = 0;
  const newJointSet = new Set();

  for (const m of selMembers) {
    const ja = jMap.get(m.a);
    const jb = jMap.get(m.b);
    if (!ja || !jb) continue;
    const r = placeMember(
      bp,
      level,
      ja.x + offsetX,
      ja.y + offsetY,
      jb.x + offsetX,
      jb.y + offsetY,
      m.mat,
      { hydro: m.hydro, mirror: false }
    );
    if (r.ok) {
      placed++;
      newJointSet.add(r.jointA.id);
      newJointSet.add(r.jointB.id);
    }
  }

  // Optional auto-pillar connection when stacking a building floor upward!
  if (options.connectPillars && Math.abs(offsetX) < 0.05 && offsetY > 0.5) {
    const pillarMat = options.pillarMat || 'wood';
    for (const jid of selSet) {
      const orig = jMap.get(jid);
      if (!orig) continue;
      const r = placeSpanLine(bp, level, orig.x, orig.y, orig.x + offsetX, orig.y + offsetY, pillarMat, {
        mirror: false,
      });
      if (r.ok) placed += r.count;
    }
  }

  return { ok: placed > 0, count: placed, newJointIds: [...newJointSet] };
}

export function nudgeSelection(bp, level, selectedJointIds, dx, dy) {
  const selSet = new Set(selectedJointIds);
  const movable = bp.joints.filter(j => selSet.has(j.id) && !j.fixed && !j.lugId && !j.preexisting);
  if (!movable.length) return { ok: false };

  const b = level.bounds;
  for (const j of movable) {
    const nx = roundGrid(j.x + dx, 0.25);
    const ny = roundGrid(j.y + dy, 0.25);
    if (nx < b.minX || nx > b.maxX || ny < b.minY || ny > b.maxY) {
      return { ok: false, reason: 'Outside bounds' };
    }
    if (pointInsideGround(nx, ny, level.groundBlocks || [])) {
      return { ok: false, reason: 'Inside terrain' };
    }
  }
  const snapshot = movable.map(j => ({ j, ox: j.x, oy: j.y }));
  for (const item of snapshot) {
    item.j.x = roundGrid(item.ox + dx, 0.25);
    item.j.y = roundGrid(item.oy + dy, 0.25);
  }
  const jMap = new Map(bp.joints.map(j => [j.id, j]));
  for (const m of bp.members) {
    const ja = jMap.get(m.a);
    const jb = jMap.get(m.b);
    if (!ja || !jb) continue;
    const len = dist2D(ja.x, ja.y, jb.x, jb.y);
    if (len < 0.3 || len > MATERIAL_MAP[m.mat].maxLength + 0.08) {
      for (const item of snapshot) {
        item.j.x = item.ox;
        item.j.y = item.oy;
      }
      return { ok: false, reason: `Exceeds ${MATERIAL_MAP[m.mat].short} length limit` };
    }
  }
  for (const m of bp.members) {
    const ja = jMap.get(m.a);
    const jb = jMap.get(m.b);
    m.length = dist2D(ja.x, ja.y, jb.x, jb.y);
    m.cost = memberEffectiveCost(m);
  }
  return { ok: true };
}

export function deleteSelection(bp, level, selectedJointIds) {
  const selSet = new Set(selectedJointIds);
  const before = bp.members.length;
  bp.members = bp.members.filter(m => m.preexisting || !(selSet.has(m.a) && selSet.has(m.b)));
  pruneOrphanJoints(bp);
  return before - bp.members.length;
}

// =========================================================================
// LIVE STATIC DEAD-LOAD X-RAY & MECHANISM WARNING PREVIEW
// =========================================================================

export function computeStaticPreview(bp, level) {
  if (!bp || bp.members.length === 0) {
    return { memberFlows: new Map(), unstableJoints: [] };
  }
  // Mini damped static relaxation (36 micro-steps, zero mutation on blueprint, includes room loads & split hinges!)
  const nodes = bp.joints.map(j => ({
    id: j.id,
    x: j.x,
    y: j.y,
    ox: j.x,
    oy: j.y,
    vx: 0,
    vy: 0,
    fixed: !!j.fixed,
    split: !!j.split,
    mass: j.fixed ? 0 : 0.8 + (j.lugMass || 0),
  }));
  const nMap = new Map(nodes.map(n => [n.id, n]));
  const splitTwins = new Map();
  let nextPreviewId = 100_000;
  for (const n of [...nodes]) {
    if (n.split && !n.fixed) {
      const twin = { ...n, id: nextPreviewId++, mass: 0.8 };
      nodes.push(twin);
      splitTwins.set(n.id, twin);
    }
  }

  const edges = [];
  for (const m of bp.members) {
    let na = nMap.get(m.a);
    let nb = nMap.get(m.b);
    if (!na || !nb) continue;
    if (splitTwins.has(na.id) && nb.x > na.x + 0.01) na = splitTwins.get(na.id);
    if (splitTwins.has(nb.id) && na.x > nb.x + 0.01) nb = splitTwins.get(nb.id);
    const mat = MATERIAL_MAP[m.mat] || MATERIAL_MAP.wood;
    const len = dist2D(na.x, na.y, nb.x, nb.y) || 1;
    const extraKg = !mat.cableOnly && !mat.isHydraulic && (m.hydro || 0) < 0 ? Math.abs(m.hydro) * 3 : 0;
    const segM = mat.massPerMeter * len + extraKg;
    if (!na.fixed) na.mass += segM * 0.5;
    if (!nb.fixed) nb.mass += segM * 0.5;
    edges.push({ id: m.id, a: na.id, b: nb.id, na, nb, mat: m.mat, matDef: mat, baseLen: len, mode: 'neutral', ratio: 0 });
  }

  // Include live room floor occupant loads so Force-Flow X-Ray matches simulation!
  const previewZones = evaluateZoneFraming(nodes, edges, level?.zones || []);
  for (const zf of previewZones) {
    if (zf.floorMembers.length > 0) {
      const share = zf.zone.loadMass / (zf.floorMembers.length * 2);
      for (const fm of zf.floorMembers) {
        if (!fm.na.fixed) fm.na.mass += share;
        if (!fm.nb.fixed) fm.nb.mass += share;
      }
    }
  }

  // BFS anchor hop distance so force-flow particles stream cleanly toward bedrock anchors!
  const anchorHop = new Map();
  const queue = [];
  for (const n of nodes) {
    if (n.fixed) {
      anchorHop.set(n.id, 0);
      queue.push(n.id);
    }
  }
  const adj = new Map();
  for (const e of edges) {
    if (!adj.has(e.na.id)) adj.set(e.na.id, []);
    if (!adj.has(e.nb.id)) adj.set(e.nb.id, []);
    adj.get(e.na.id).push(e.nb.id);
    adj.get(e.nb.id).push(e.na.id);
  }
  let qHead = 0;
  while (qHead < queue.length) {
    const cur = queue[qHead++];
    const d = anchorHop.get(cur);
    for (const nxt of adj.get(cur) || []) {
      if (!anchorHop.has(nxt)) {
        anchorHop.set(nxt, d + 1);
        queue.push(nxt);
      }
    }
  }

  const dt = 0.0045;
  for (let iter = 0; iter < 34; iter++) {
    for (const n of nodes) {
      n.fx = 0;
      n.fy = n.fixed ? 0 : n.mass * GRAVITY;
    }
    for (const e of edges) {
      const dx = e.nb.x - e.na.x;
      const dy = e.nb.y - e.na.y;
      const d = Math.hypot(dx, dy) || 1e-6;
      const stretch = d - e.baseLen;
      if (e.matDef.cableOnly && stretch <= 0) {
        e.mode = 'slack';
        e.ratio = 0;
        continue;
      }
      e.mode = stretch >= 0 ? 'tension' : 'compression';
      const k = (e.matDef.stiffness * 72_000) / Math.max(0.6, e.baseLen);
      const nx = dx / d;
      const ny = dy / d;
      const f = k * stretch;
      if (!e.na.fixed) {
        e.na.fx += f * nx;
        e.na.fy += f * ny;
      }
      if (!e.nb.fixed) {
        e.nb.fx -= f * nx;
        e.nb.fy -= f * ny;
      }
      const slend = Math.max(0, e.baseLen - 1.65);
      const effComp =
        e.matDef.maxCompression / (1 + e.matDef.slendernessBuckle * slend * (1 + 0.12 * slend));
      const lim = stretch >= 0 ? e.matDef.maxTension : effComp;
      e.ratio = lim > 0 ? Math.abs(f) / 100 / lim : 0;
    }
    for (const n of nodes) {
      if (n.fixed) continue;
      const invM = 1 / Math.max(2, n.mass);
      n.vx = (n.vx + n.fx * invM * dt) * 0.78;
      n.vy = (n.vy + n.fy * invM * dt) * 0.78;
      n.x += n.vx * dt;
      n.y += n.vy * dt;
    }
  }

  const memberFlows = new Map();
  for (const e of edges) {
    const ha = anchorHop.get(e.na.id) ?? 99;
    const hb = anchorHop.get(e.nb.id) ?? 99;
    // Particles flow from higher load node toward lower-hop bedrock anchor!
    const towardB = hb < ha || (hb === ha && e.nb.oy < e.na.oy);
    memberFlows.set(e.id, {
      mode: e.mode,
      stressRatio: Math.min(1.5, e.ratio),
      dir: towardB ? 1 : -1,
    });
  }

  // Detect unbraced 4-bar mechanisms / disconnected or heavily sagging joints
  const unstableJoints = [];
  for (const n of nodes) {
    if (n.fixed) continue;
    const sag = Math.hypot(n.x - n.ox, n.y - n.oy);
    const deg = (adj.get(n.id) || []).length;
    const disconnected = !anchorHop.has(n.id);
    if (disconnected || sag > 0.14 || deg < 2) {
      unstableJoints.push({
        id: n.id,
        x: n.ox,
        y: n.oy,
        reason: disconnected ? 'Unanchored' : deg < 2 ? 'Loose End' : 'Unbraced Sway',
      });
    }
  }

  return { memberFlows, unstableJoints };
}

// =========================================================================
// COMPACT BLUEPRINT STAMP SHARE CODES (URL-SAFE DETERMINISTIC BASE64)
// =========================================================================

function toBase64Url(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(b64url) {
  const padded = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  const bin = atob(padded + '='.repeat(padLen));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export function encodeBlueprintStamp(bp, terrain = '') {
  const matIds = MATERIAL_LIST.map(m => m.id);
  const joints = bp.joints.slice(0, MAX_JOINTS).map(j => [
    j.id,
    Math.round(j.x * 20),
    Math.round(j.y * 20),
    j.split ? 1 : 0,
    j.customPin ? 1 : 0,
  ]);
  const members = bp.members
    .filter(m => !m.preexisting)
    .slice(0, MAX_MEMBERS)
    .map(m => [
      m.a,
      m.b,
      Math.max(0, matIds.indexOf(m.mat)),
      Math.max(-60, Math.min(60, Math.round(m.hydro || 0))),
    ]);
  const payload = JSON.stringify([1, String(terrain || '').slice(0, 16), joints, members]);
  return `KS1.${toBase64Url(payload)}`;
}

export function decodeBlueprintStamp(stampString, level, allowedMaterials = null) {
  if (typeof stampString !== 'string') return { ok: false, reason: 'Invalid stamp text' };
  const trimmed = stampString.trim();
  if (!trimmed.startsWith('KS1.') || trimmed.length > 16_000) {
    return { ok: false, reason: 'Stamp must start with KS1.' };
  }
  let parsed;
  try {
    parsed = JSON.parse(fromBase64Url(trimmed.slice(4)));
  } catch {
    return { ok: false, reason: 'Corrupted Blueprint Stamp code' };
  }
  if (!Array.isArray(parsed) || parsed[0] !== 1 || !Array.isArray(parsed[2]) || !Array.isArray(parsed[3])) {
    return { ok: false, reason: 'Unsupported stamp version' };
  }
  const [, terrain, rawJoints, rawMembers] = parsed;
  if (rawJoints.length > MAX_JOINTS || rawMembers.length > MAX_MEMBERS) {
    return { ok: false, reason: 'Blueprint exceeds size limits' };
  }
  const matIds = MATERIAL_LIST.map(m => m.id);
  const allowedSet = allowedMaterials ? new Set(allowedMaterials) : null;

  const joints = [];
  const customPins = [];
  for (const rj of rawJoints) {
    if (!Array.isArray(rj) || rj.length < 4) continue;
    const id = Math.round(Number(rj[0]));
    const x = Math.round(Number(rj[1])) * 5; // *20 -> *100 centi-meters
    const y = Math.round(Number(rj[2])) * 5;
    if (!Number.isSafeInteger(id) || id < 1 || id > 10_000) continue;
    if (!Number.isSafeInteger(x) || x < COORD_MIN || x > COORD_MAX) continue;
    if (!Number.isSafeInteger(y) || y < COORD_MIN || y > COORD_MAX) continue;
    joints.push({ id, x, y, split: rj[3] === 1 });
    if (rj[4] === 1) customPins.push([x, y]);
  }

  const members = [];
  let skippedLocked = 0;
  for (const rm of rawMembers) {
    if (!Array.isArray(rm) || rm.length < 3) continue;
    const a = Math.round(Number(rm[0]));
    const b = Math.round(Number(rm[1]));
    const mat = matIds[Math.round(Number(rm[2]))];
    const hydro = Math.max(-60, Math.min(60, Math.round(Number(rm[3] || 0))));
    if (!mat) continue;
    if (allowedSet && !allowedSet.has(mat)) {
      skippedLocked++;
      continue;
    }
    members.push({ a, b, mat, hydro });
  }

  const bp = loadBlueprintFromSerialized(level, { slot: 'sandbox', terrain: '', joints, members });
  if (level?.id === 0 && String(level?.title || '').startsWith('Sandbox')) {
    for (const [px, py] of customPins) {
      toggleCustomAnchorAt(bp, level, px / 100, py / 100);
    }
  }
  return {
    ok: true,
    blueprint: bp,
    terrain: typeof terrain === 'string' ? terrain : '',
    skippedLocked,
  };
}

export function deleteMember(bp, memberId, level = null, mirror = false) {
  const idx = bp.members.findIndex(m => m.id === memberId);
  if (idx < 0) return false;
  const target = bp.members[idx];
  if (target.preexisting) return false;
  const jMap = new Map(bp.joints.map(j => [j.id, j]));
  const ja = jMap.get(target.a);
  const jb = jMap.get(target.b);
  bp.members.splice(idx, 1);

  if (mirror && level && typeof level.symmetryX === 'number' && ja && jb) {
    const sx = level.symmetryX;
    const mx1 = 2 * sx - ja.x;
    const mx2 = 2 * sx - jb.x;
    const mirrorM = bp.members.find(m => {
      if (m.preexisting) return false;
      const ma = jMap.get(m.a);
      const mb = jMap.get(m.b);
      if (!ma || !mb) return false;
      return (
        (Math.hypot(ma.x - mx1, ma.y - ja.y) < 0.15 && Math.hypot(mb.x - mx2, mb.y - jb.y) < 0.15) ||
        (Math.hypot(ma.x - mx2, ma.y - jb.y) < 0.15 && Math.hypot(mb.x - mx1, mb.y - ja.y) < 0.15)
      );
    });
    if (mirrorM) {
      const mIdx = bp.members.findIndex(m => m.id === mirrorM.id);
      if (mIdx >= 0) bp.members.splice(mIdx, 1);
    }
  }
  pruneOrphanJoints(bp);
  return true;
}

export function toggleSplitJoint(bp, jointId) {
  const j = bp.joints.find(item => item.id === jointId);
  if (!j || j.fixed || j.lugId) return false;
  j.split = !j.split;
  return true;
}

export function cycleMemberGadget(bp, memberId, level = null, mirror = false) {
  const m = bp.members.find(item => item.id === memberId);
  if (!m) return null;

  let presets;
  if (m.mat === 'hydraulic') {
    presets = [-45, -25, 25, 45];
  } else if (m.mat === 'cable') {
    presets = [0, -35, -55, 35];
  } else if (m.preexisting || level?.isDemolition) {
    presets = [0, 10, 22, 35];
  } else {
    presets = [0, -25, -50, 15, 30];
  }

  const cur = Math.round(m.hydro || 0);
  const curIdx = presets.findIndex(v => Math.abs(v - cur) <= 5);
  const nextVal = presets[(curIdx + 1) % presets.length];
  m.hydro = nextVal;
  m.cost = memberEffectiveCost(m);

  if (mirror && level && typeof level.symmetryX === 'number') {
    const jMap = new Map(bp.joints.map(j => [j.id, j]));
    const ja = jMap.get(m.a);
    const jb = jMap.get(m.b);
    if (ja && jb) {
      const sx = level.symmetryX;
      const mx1 = 2 * sx - ja.x;
      const mx2 = 2 * sx - jb.x;
      const mirrorM = bp.members.find(other => {
        if (other.id === m.id) return false;
        const ma = jMap.get(other.a);
        const mb = jMap.get(other.b);
        if (!ma || !mb) return false;
        return (
          (Math.hypot(ma.x - mx1, ma.y - ja.y) < 0.15 && Math.hypot(mb.x - mx2, mb.y - jb.y) < 0.15) ||
          (Math.hypot(ma.x - mx2, ma.y - jb.y) < 0.15 && Math.hypot(mb.x - mx1, mb.y - ja.y) < 0.15)
        );
      });
      if (mirrorM && mirrorM.mat === m.mat) {
        mirrorM.hydro = nextVal;
        mirrorM.cost = memberEffectiveCost(mirrorM);
      }
    }
  }

  return describeMemberGadget(m);
}

export function cycleHydraulicStroke(bp, memberId) {
  const m = bp.members.find(item => item.id === memberId);
  if (!m) return null;
  cycleMemberGadget(bp, memberId);
  return m.hydro;
}

export function toggleCustomAnchorAt(bp, level, x, y) {
  const near = findJointNear(bp, x, y, 0.36);
  if (near) {
    if (near.lugId) return { ok: false, reason: 'Cannot pin cargo lug' };
    // Don't remove built-in level anchors unless they were user-created custom pins
    if (near.fixed && !near.customPin) {
      return { ok: false, reason: 'Built-in bedrock anchor' };
    }
    if (near.fixed && near.customPin) {
      near.fixed = false;
      near.customPin = false;
      near.anchorKind = null;
      pruneOrphanJoints(bp);
      return { ok: true, state: 'unpinned', joint: near };
    }
    near.fixed = true;
    near.customPin = true;
    near.split = false;
    near.anchorKind = 'pin';
    return { ok: true, state: 'pinned', joint: near };
  }
  if (bp.joints.length >= MAX_JOINTS) return { ok: false, reason: 'Joint limit reached' };
  if (pointInsideGround(x, y, level.groundBlocks || [])) {
    return { ok: false, reason: 'Inside solid ground' };
  }
  const j = {
    id: bp.nextJointId++,
    x: roundGrid(x, 0.25),
    y: roundGrid(y, 0.25),
    fixed: true,
    customPin: true,
    anchorKind: 'pin',
    lugId: null,
    lugMass: 0,
    split: false,
  };
  bp.joints.push(j);
  return { ok: true, state: 'created', joint: j };
}

export function detectAutoBuildingRooms(joints, members) {
  const jMap = new Map(joints.map(j => [j.id, j]));
  const floors = [];
  for (const m of members) {
    if (m.broken) continue;
    const mat = MATERIAL_MAP[m.mat];
    if (!mat?.shelters) continue;
    const a = m.ja || jMap.get(m.a);
    const b = m.jb || jMap.get(m.b);
    if (!a || !b) continue;
    const dx = Math.abs(b.x - a.x);
    const dy = Math.abs(b.y - a.y);
    if (dx >= 1.1 && dy <= dx * 0.28) {
      floors.push({ m, a, b, mx: (a.x + b.x) * 0.5, my: (a.y + b.y) * 0.5, w: dx });
    }
  }

  const rooms = [];
  for (const fl of floors) {
    // Check if there is an overhead roof or upper floor above this floor plank within 1.2m..3.4m!
    let roofY = null;
    for (const other of members) {
      if (other === fl.m || other.broken) continue;
      const oMat = MATERIAL_MAP[other.mat];
      if (oMat?.cableOnly) continue;
      const oa = other.ja || jMap.get(other.a);
      const ob = other.jb || jMap.get(other.b);
      if (!oa || !ob) continue;
      const ox1 = Math.min(oa.x, ob.x);
      const ox2 = Math.max(oa.x, ob.x);
      const omy = (oa.y + ob.y) * 0.5;
      if (
        Math.abs(ob.x - oa.x) >= 0.7 &&
        fl.mx >= ox1 - 0.35 &&
        fl.mx <= ox2 + 0.35 &&
        omy >= fl.my + 1.05 &&
        omy <= fl.my + 3.6
      ) {
        roofY = roofY === null ? omy : Math.min(roofY, omy);
      }
    }
    if (roofY !== null) {
      const h = Math.max(1.1, Math.min(2.3, roofY - fl.my - 0.12));
      const style = fl.my < 0.6 ? 'hearth' : fl.my < 3.2 ? 'loft' : 'conservatory';
      rooms.push({
        zone: {
          id: `auto_${fl.m.id}`,
          label: 'Framed Room',
          style,
          x: fl.mx,
          y: fl.my + h * 0.5,
          w: Math.min(2.6, fl.w * 0.94),
          h,
          loadMass: 18,
          requireDeck: true,
          requireRoof: true,
        },
        floorOk: true,
        roofOk: true,
        ready: true,
        floorMembers: [fl.m],
        roofMembers: [],
      });
    }
  }
  return rooms;
}

export function pruneOrphanJoints(bp) {
  const used = new Set();
  for (const m of bp.members) {
    used.add(m.a);
    used.add(m.b);
  }
  bp.joints = bp.joints.filter(j => j.fixed || j.lugId || used.has(j.id));
}

export function computeBlueprintCost(bp) {
  let sum = 0;
  for (const m of bp.members) sum += m.cost || 0;
  return sum;
}

// =========================================================================
// ARCHITECTURAL ROOM & HABITABLE ZONE DETECTION
// =========================================================================

export function evaluateZoneFraming(joints, members, zones = [], offsetX = 0, offsetY = 0) {
  const jMap = new Map(joints.map(j => [j.id, j]));
  return zones.map(z => {
    const zx = z.x + offsetX;
    const zy = z.y + offsetY;
    const floorBandMinY = zy - z.h * 0.5 - 0.85;
    const floorBandMaxY = zy - z.h * 0.5 + 0.95;
    const minX = zx - z.w * 0.5 - 0.85;
    const maxX = zx + z.w * 0.5 + 0.85;

    const floorMembers = [];
    const roofMembers = [];

    for (const m of members) {
      if (m.broken) continue;
      const a = m.ja || m.na || jMap.get(m.a);
      const b = m.jb || m.nb || jMap.get(m.b);
      if (!a || !b) continue;
      const mat = MATERIAL_MAP[m.mat];
      const mx = (a.x + b.x) * 0.5;
      const my = (a.y + b.y) * 0.5;
      const horizSpan = Math.abs(b.x - a.x);

      // Floor check: drivable/floor member spanning across base of zone
      if (
        mat?.shelters &&
        horizSpan >= 0.8 &&
        mx >= minX &&
        mx <= maxX &&
        my >= floorBandMinY &&
        my <= floorBandMaxY
      ) {
        floorMembers.push(m);
      }

      // Roof check: structural overhead canopy above zone center (tolerant to storm sway)
      if (
        !mat?.cableOnly &&
        horizSpan >= 0.55 &&
        mx >= zx - z.w * 0.72 - 0.5 &&
        mx <= zx + z.w * 0.72 + 0.5 &&
        my >= zy + z.h * 0.20 &&
        my <= zy + z.h * 2.4
      ) {
        roofMembers.push(m);
      }
    }

    let floorYAvg = zy - z.h * 0.5;
    const floorSpanTotal = floorMembers.reduce((acc, m) => {
      const a = m.ja || m.na || jMap.get(m.a);
      const b = m.jb || m.nb || jMap.get(m.b);
      return acc + Math.abs(b.x - a.x);
    }, 0);
    if (floorMembers.length > 0) {
      floorYAvg =
        floorMembers.reduce((acc, m) => {
          const a = m.ja || m.na || jMap.get(m.a);
          const b = m.jb || m.nb || jMap.get(m.b);
          return acc + (a.y + b.y) * 0.5;
        }, 0) / floorMembers.length;
    }

    let roofYMax = -Infinity;
    const roofSpanTotal = roofMembers.reduce((acc, m) => {
      const a = m.ja || m.na || jMap.get(m.a);
      const b = m.jb || m.nb || jMap.get(m.b);
      const my = (a.y + b.y) * 0.5;
      if (my > roofYMax) roofYMax = my;
      return acc + Math.abs(b.x - a.x);
    }, 0);

    const floorOk = !z.requireDeck || floorSpanTotal >= Math.min(1.6, z.w * 0.45);
    const headroomOk = !z.requireRoof || roofYMax - floorYAvg >= z.h * 0.62;
    const roofOk = (!z.requireRoof || roofSpanTotal >= Math.min(1.5, z.w * 0.42)) && headroomOk;

    return {
      zone: z,
      floorOk,
      roofOk,
      ready: floorOk && roofOk,
      floorMembers,
      roofMembers,
    };
  });
}

// =========================================================================
// REAL-TIME STRUCTURAL PHYSICS SIMULATION
// =========================================================================

export function createSimulation(bp, level, options = {}) {
  const simJoints = [];
  const simMembers = [];
  const baseJointMap = new Map();

  for (const j of bp.joints) {
    const sj = {
      id: j.id,
      x: j.x,
      y: j.y,
      baseX: j.x,
      baseY: j.y,
      vx: 0,
      vy: 0,
      fx: 0,
      fy: 0,
      mass: j.fixed ? 0 : 0.8 + (j.lugMass || 0),
      invMass: 0,
      fixed: !!j.fixed,
      split: !!j.split,
      lugId: j.lugId || null,
      lugLabel: j.lugLabel || null,
      targetMinY: j.targetMinY ?? null,
      snowMass: 0,
    };
    simJoints.push(sj);
    baseJointMap.set(j.id, sj);
  }

  let nextRuntimeId = bp.nextJointId + 1000;
  const splitPairs = [];
  const rightTwinMap = new Map();

  // Create right-side twin joints for Split Hinges
  for (const sj of [...simJoints]) {
    if (sj.split && !sj.fixed) {
      const twin = {
        ...sj,
        id: nextRuntimeId++,
        mass: 0.8,
      };
      simJoints.push(twin);
      rightTwinMap.set(sj.id, twin);
      splitPairs.push({ left: sj, right: twin, latched: true });
    }
  }

  // Instantiate physical members and accumulate half-member masses onto incident joints
  for (const m of bp.members) {
    let ja = baseJointMap.get(m.a);
    let jb = baseJointMap.get(m.b);
    if (!ja || !jb) continue;

    if (rightTwinMap.has(ja.id) && jb.x > ja.x + 0.01) {
      ja = rightTwinMap.get(ja.id);
    }
    if (rightTwinMap.has(jb.id) && ja.x > jb.x + 0.01) {
      jb = rightTwinMap.get(jb.id);
    }

    const mat = MATERIAL_MAP[m.mat];
    const baseLen = dist2D(ja.x, ja.y, jb.x, jb.y);
    const hydro = Math.round(m.hydro || 0);
    const counterweightKg =
      !mat.cableOnly && !mat.isHydraulic && hydro < 0 ? Math.abs(hydro) * 3 : 0;
    const isWinch = mat.cableOnly && hydro !== 0;
    const detonateAt =
      !mat.cableOnly && !mat.isHydraulic && hydro > 0 ? hydro / 10 : null;
    const segMass = mat.massPerMeter * baseLen + counterweightKg;
    if (!ja.fixed) ja.mass += segMass * 0.5;
    if (!jb.fixed) jb.mass += segMass * 0.5;

    simMembers.push({
      id: m.id,
      a: ja.id,
      b: jb.id,
      ja,
      jb,
      mat: m.mat,
      matDef: mat,
      hydro,
      isWinch,
      counterweightKg,
      detonateAt,
      detonated: false,
      preexisting: !!m.preexisting,
      baseLength: baseLen,
      currentLength: baseLen,
      stress: 0,
      filteredLoad: 0,
      transverseLoad: 0,
      mode: 'neutral', // 'tension' | 'compression' | 'slack'
      broken: false,
      snowLoad: 0,
    });
  }

  // Detect unbraced flat roadway joints susceptible to Tacoma-Narrows aero-flutter in gales
  for (const sj of simJoints) {
    if (sj.fixed) {
      sj.aeroExposed = false;
      continue;
    }
    let deckCount = 0;
    let braceCount = 0;
    for (const sm of simMembers) {
      if (sm.ja === sj || sm.jb === sj) {
        if (sm.matDef.drivable) deckCount++;
        else braceCount++;
      }
    }
    sj.aeroExposed = deckCount >= 2 && braceCount === 0;
  }

  // Evaluate initial zone framing and distribute live room occupant loads onto floor nodes
  const initialZones = evaluateZoneFraming(simJoints, simMembers, level.zones || []);
  for (const zf of initialZones) {
    if (zf.floorMembers.length > 0) {
      const share = zf.zone.loadMass / (zf.floorMembers.length * 2);
      for (const fm of zf.floorMembers) {
        if (!fm.ja.fixed) fm.ja.mass += share;
        if (!fm.jb.fixed) fm.jb.mass += share;
      }
    }
  }

  for (const sj of simJoints) {
    sj.invMass = sj.fixed ? 0 : 1 / Math.max(2.0, sj.mass);
  }

  // Build angular gusset-plate pairs at non-split rigid joints (realistic frame/arch moment stiffness)
  const angleSprings = [];
  const rigidByJoint = new Map();
  for (const sm of simMembers) {
    if (sm.matDef.cableOnly || sm.matDef.isDamper || sm.matDef.isHydraulic) continue;
    for (const j of [sm.ja, sm.jb]) {
      if (j.split || rightTwinMap.has(j.id)) continue;
      if (!rigidByJoint.has(j.id)) rigidByJoint.set(j.id, []);
      rigidByJoint.get(j.id).push(sm);
    }
  }
  for (const [jid, list] of rigidByJoint.entries()) {
    const pivot = simJoints.find(j => j.id === jid);
    if (!pivot || pivot.fixed || list.length < 2) continue;
    // Connect adjacent angular neighbors around pivot
    const sorted = list
      .map(m => {
        const other = m.ja.id === jid ? m.jb : m.ja;
        return { m, other, ang: Math.atan2(other.y - pivot.y, other.x - pivot.x) };
      })
      .sort((p, q) => p.ang - q.ang);
    for (let i = 0; i < sorted.length; i++) {
      const p = sorted[i];
      const q = sorted[(i + 1) % sorted.length];
      if (p.other.id === q.other.id) continue;
      if (p.other.fixed && q.other.fixed) continue;
      let diff = q.ang - p.ang;
      while (diff <= -Math.PI) diff += Math.PI * 2;
      while (diff > Math.PI) diff -= Math.PI * 2;
      angleSprings.push({
        pivot,
        a: p.other,
        b: q.other,
        m1: p.m,
        m2: q.m,
        restAngle: diff,
      });
    }
  }

  // Instantiate Vehicles
  const vehicles = (level.vehicles || []).map(v => {
    const vt = VEHICLE_TYPES[v.type] || VEHICLE_TYPES.coupe;
    return {
      id: v.id,
      spec: vt,
      type: v.type,
      x: v.startX,
      y: v.startY + vt.wheelRadius + vt.chassisHeight * 0.36,
      vx: 0,
      vy: 0,
      angle: 0,
      omega: 0,
      dir: v.dir || 1,
      targetX: v.targetX,
      delay: v.delay || 0,
      phase: v.phase ?? 0,
      active: false,
      finished: false,
      crashed: false,
      wheelSpin: 0,
    };
  });

  // Instantiate Boats
  const boats = (level.boatChannels || []).map(b => ({
    ...b,
    z: -9.5,
    passed: false,
    struck: false,
  }));

  // Instantiate Boulders
  const boulders = (level.hazards?.boulders || []).map((b, idx) => ({
    id: `boulder_${idx}`,
    x: b.spawnX,
    y: b.spawnY,
    vx: b.vx,
    vy: b.vy,
    radius: b.radius || 0.6,
    mass: b.mass || 95,
    delay: b.delay || 0,
    rot: 0,
    spawned: false,
  }));

  const phases = level.phases?.length
    ? level.phases
    : [{ kind: 'endure', label: 'Stability Stress Test', duration: level.simDuration || 7.0 }];

  const simObj = {
    level,
    joints: simJoints,
    members: simMembers,
    splitPairs,
    angleSprings,
    vehicles,
    boats,
    boulders,
    debris: [],
    events: [],
    phases,
    phaseIndex: 0,
    phaseTime: 0,
    time: 0,
    hydroFactor: 0,
    winchFactor: 0,
    manualActuator: null,
    waterLevel: level.waterY ?? null,
    windNow: 0,
    quakeOffsetX: 0,
    quakeOffsetY: 0,
    peakStress: 0,
    brokenCount: 0,
    detonatedCount: 0,
    bulletTime: 0,
    firstBreak: null,
    history: [],
    lastRecordTime: -1,
    status: 'running', // 'running' | 'won' | 'failed'
    failReason: '',
    settleTimer: 0,
    unbreakable: !!options.unbreakable,
    isSandbox: !!options.isSandbox,
    cost: computeBlueprintCost(bp),
    zoneStates: initialZones,
  };

  // Pre-settle elastic dead-weight tension/compression (eliminates fake 2g t=0 step-gravity shock!)
  _preSettleDeadLoad(simObj);

  recordBlackBoxFrame(simObj, true);
  return simObj;
}

function _preSettleDeadLoad(sim) {
  const { joints, members, splitPairs } = sim;
  if (members.length === 0) return;
  const h = 0.0045;
  for (let iter = 0; iter < 65; iter++) {
    for (const j of joints) {
      j.fx = 0;
      j.fy = j.fixed ? 0 : j.mass * GRAVITY;
    }
    for (const sp of splitPairs) {
      const dx = sp.right.x - sp.left.x;
      const dy = sp.right.y - sp.left.y;
      const fx = dx * 28_000 + (sp.right.vx - sp.left.vx) * 380;
      const fy = dy * 28_000 + (sp.right.vy - sp.left.vy) * 380;
      sp.left.fx += fx;
      sp.left.fy += fy;
      sp.right.fx -= fx;
      sp.right.fy -= fy;
    }
    for (const m of members) {
      const { ja, jb, matDef } = m;
      const dx = jb.x - ja.x;
      const dy = jb.y - ja.y;
      const dist = Math.hypot(dx, dy) || 1e-6;
      const stretch = dist - m.baseLength;
      if (matDef.cableOnly && stretch <= 0) {
        m.filteredLoad = 0;
        continue;
      }
      const nx = dx / dist;
      const ny = dy / dist;
      const k = (matDef.stiffness * 72_000) / Math.max(0.6, m.baseLength);
      const vRel = (jb.vx - ja.vx) * nx + (jb.vy - ja.vy) * ny;
      const f = k * stretch + matDef.damping * 260 * vRel;
      if (!ja.fixed) {
        ja.fx += f * nx;
        ja.fy += f * ny;
      }
      if (!jb.fixed) {
        jb.fx -= f * nx;
        jb.fy -= f * ny;
      }
      m.filteredLoad = Math.abs(k * stretch) / 100;
    }
    for (const j of joints) {
      if (j.fixed) continue;
      j.vx = (j.vx + j.fx * j.invMass * h) * 0.88;
      j.vy = (j.vy + j.fy * j.invMass * h) * 0.88;
      const nx = j.x + j.vx * h;
      const ny = j.y + j.vy * h;
      // Allow realistic elastic cantilever/cable dead-load deflection (<= 45cm) while keeping unbraced collapses visible!
      if (Math.hypot(nx - j.baseX, ny - j.baseY) <= 0.45) {
        j.x = nx;
        j.y = ny;
      }
    }
  }
  for (const j of joints) {
    j.vx = 0;
    j.vy = 0;
  }
}

export function recordBlackBoxFrame(sim, force = false) {
  if (!sim) return;
  if (!force && sim.time - sim.lastRecordTime < 0.095) return;
  sim.lastRecordTime = sim.time;
  const frame = {
    time: Number(sim.time.toFixed(2)),
    phaseLabel: sim.phases[sim.phaseIndex]?.label || 'Stress Test',
    peakStress: sim.peakStress,
    brokenCount: sim.brokenCount,
    waterLevel: sim.waterLevel,
    windNow: sim.windNow,
    joints: sim.joints.map(j => [Number(j.x.toFixed(3)), Number(j.y.toFixed(3))]),
    members: sim.members.map(m => [
      Number((m.stress || 0).toFixed(3)),
      m.mode,
      m.broken ? 1 : 0,
    ]),
    vehicles: sim.vehicles.map(v => ({
      x: v.x,
      y: v.y,
      angle: v.angle,
      dir: v.dir,
      wheelSpin: v.wheelSpin,
      active: v.active,
      crashed: v.crashed,
    })),
    boats: sim.boats.map(b => b.z),
    boulders: sim.boulders.map(b => ({ x: b.x, y: b.y, rot: b.rot, spawned: b.spawned })),
  };
  sim.history.push(frame);
  if (sim.history.length > 120) {
    // Keep frame 0 + firstBreak frame if possible, drop oldest normal frame
    sim.history.splice(1, 1);
  }
}

export function buildReplayRenderState(sim, frameIndex) {
  if (!sim || !sim.history?.length) return sim;
  const idx = Math.max(0, Math.min(sim.history.length - 1, Math.round(frameIndex)));
  const f = sim.history[idx];
  const replayJoints = sim.joints.map((j, i) => ({
    ...j,
    x: f.joints[i]?.[0] ?? j.x,
    y: f.joints[i]?.[1] ?? j.y,
  }));
  const rjMap = new Map(replayJoints.map(j => [j.id, j]));
  const replayMembers = sim.members.map((m, i) => ({
    ...m,
    ja: rjMap.get(m.a),
    jb: rjMap.get(m.b),
    stress: f.members[i]?.[0] ?? m.stress,
    mode: f.members[i]?.[1] ?? m.mode,
    broken: Boolean(f.members[i]?.[2]),
  }));
  const replayVehicles = sim.vehicles.map((v, i) => ({
    ...v,
    ...(f.vehicles[i] || {}),
  }));
  const replayBoats = sim.boats.map((b, i) => ({
    ...b,
    z: f.boats[i] ?? b.z,
  }));
  const replayBoulders = sim.boulders.map((b, i) => ({
    ...b,
    ...(f.boulders[i] || {}),
  }));
  return {
    ...sim,
    isReplay: true,
    replayIndex: idx,
    time: f.time,
    waterLevel: f.waterLevel,
    windNow: f.windNow,
    peakStress: f.peakStress,
    brokenCount: f.brokenCount,
    joints: replayJoints,
    members: replayMembers,
    vehicles: replayVehicles,
    boats: replayBoats,
    boulders: replayBoulders,
    debris: [],
    zoneStates: evaluateZoneFraming(replayJoints, replayMembers, sim.level.zones || []),
  };
}

function severExplosiveMember(sim, m) {
  if (m.broken) return;
  m.broken = true;
  m.detonated = true;
  sim.detonatedCount += 1;
  const { ja, jb } = m;
  const midX = (ja.x + jb.x) * 0.5;
  const midY = (ja.y + jb.y) * 0.5;
  const dx = jb.x - ja.x;
  const dy = jb.y - ja.y;
  const d = Math.hypot(dx, dy) || 1;
  const nx = -dy / d;
  const ny = dx / d;
  if (!ja.fixed) {
    ja.vx -= (dx / d) * 1.1;
    ja.vy += 0.6;
  }
  if (!jb.fixed) {
    jb.vx += (dx / d) * 1.1;
    jb.vy += 0.6;
  }
  sim.events.push({ kind: 'detonate', mat: m.mat, x: midX, y: midY });
  sim.debris.push(
    {
      x: (ja.x * 2 + jb.x) / 3,
      y: (ja.y * 2 + jb.y) / 3,
      vx: (ja.vx || 0) - nx * 2.2,
      vy: (ja.vy || 0) + 1.8,
      len: m.baseLength * 0.45,
      ang: Math.atan2(dy, dx),
      vang: (Math.random() - 0.5) * 9,
      mat: m.mat,
      life: 3.2,
    },
    {
      x: (ja.x + jb.x * 2) / 3,
      y: (ja.y + jb.y * 2) / 3,
      vx: (jb.vx || 0) + nx * 2.2,
      vy: (jb.vy || 0) + 1.8,
      len: m.baseLength * 0.45,
      ang: Math.atan2(dy, dx),
      vang: (Math.random() - 0.5) * 9,
      mat: m.mat,
      life: 3.2,
    }
  );
}

export function triggerManualDetonation(sim) {
  if (!sim || sim.status !== 'running') return 0;
  let fired = 0;
  for (const m of sim.members) {
    if (!m.broken && m.detonateAt !== null) {
      severExplosiveMember(sim, m);
      fired++;
    }
  }
  if (fired > 0) recordBlackBoxFrame(sim, true);
  return fired;
}

export function applyLiveTug(sim, targetX, targetY, anchorJointId = null) {
  if (!sim || sim.status !== 'running') return null;
  let best = null;
  if (anchorJointId !== null) {
    best = sim.joints.find(j => j.id === anchorJointId && !j.fixed) || null;
  }
  if (!best) {
    let bestD = 2.6;
    for (const j of sim.joints) {
      if (j.fixed) continue;
      const d = dist2D(j.x, j.y, targetX, targetY);
      if (d < bestD) {
        bestD = d;
        best = j;
      }
    }
  }
  if (!best) return null;
  const dx = Math.max(-3.2, Math.min(3.2, targetX - best.x));
  const dy = Math.max(-3.2, Math.min(3.2, targetY - best.y));
  // Smooth spring-damper tug velocity impulse so Sandbox players can pluck cables & sway towers!
  best.vx += dx * 2.6 - best.vx * 0.12;
  best.vy += dy * 2.6 - best.vy * 0.12;
  return best;
}

export function spawnSandboxVehicle(sim, type = 'coupe') {
  if (!sim || sim.status !== 'running') return null;
  const vt = VEHICLE_TYPES[type] || VEHICLE_TYPES.coupe;
  const roadBlocks = (sim.level.groundBlocks || []).filter(g => g.roadTop);
  let startX = sim.level.bounds.minX + 1.2;
  let startY = 0;
  let targetX = sim.level.bounds.maxX - 1.0;
  if (roadBlocks.length >= 2) {
    const left = roadBlocks[0];
    const right = roadBlocks[roadBlocks.length - 1];
    startX = Math.max(left.x1 + 1.5, left.x2 - 2.4);
    startY = left.yTop2;
    targetX = Math.min(right.x2 - 1.2, right.x1 + 2.4);
  } else if (roadBlocks.length === 1) {
    startX = sim.level.bounds.minX + 1.0;
    startY = roadBlocks[0].yTop1;
    targetX = sim.level.bounds.maxX - 1.0;
  }
  const v = {
    id: `sb_veh_${sim.vehicles.length + 1}_${ Math.round(sim.time * 100) }`,
    spec: vt,
    type,
    x: startX,
    y: startY + vt.wheelRadius + vt.chassisHeight * 0.36,
    vx: vt.speed * 0.5,
    vy: 0,
    angle: 0,
    omega: 0,
    dir: 1,
    targetX,
    delay: 0,
    phase: sim.phaseIndex,
    active: true,
    finished: false,
    crashed: false,
    wheelSpin: 0,
  };
  sim.vehicles.push(v);
  return v;
}

export function spawnSandboxBoulder(sim, x = null, y = null) {
  if (!sim || sim.status !== 'running') return null;
  const bx = x ?? (Math.random() - 0.5) * 6.0;
  const by = y ?? sim.level.bounds.maxY - 0.6;
  const b = {
    id: `sb_boulder_${sim.boulders.length + 1}`,
    x: bx,
    y: by,
    vx: (Math.random() - 0.5) * 2.4,
    vy: -1.5,
    radius: 0.62,
    mass: 115,
    delay: 0,
    rot: 0,
    spawned: true,
  };
  sim.boulders.push(b);
  sim.events.push({ kind: 'rumble', x: bx, y: by });
  return b;
}

function getRoadSegments(sim) {
  const segs = [];
  for (const g of sim.level.groundBlocks || []) {
    if (g.roadTop) {
      segs.push({
        ax: g.x1,
        ay: g.yTop1,
        bx: g.x2,
        by: g.yTop2,
        member: null,
      });
    }
  }
  for (const m of sim.members) {
    if (!m.broken && m.matDef.drivable) {
      if (m.ja.x <= m.jb.x) {
        segs.push({ ax: m.ja.x, ay: m.ja.y, bx: m.jb.x, by: m.jb.y, member: m, rev: false });
      } else {
        segs.push({ ax: m.jb.x, ay: m.jb.y, bx: m.ja.x, by: m.ja.y, member: m, rev: true });
      }
    }
  }
  return segs;
}

// Relative bending section modulus Z_mat for mid-span transverse wheel & rockslide loads
const BENDING_MODULUS = Object.freeze({
  wood: 0.30,
  deck: 0.72,
  stone: 0.56,
  cable: 0.10,
  steel: 1.35,
  concrete: 1.80,
  hydraulic: 1.25,
  damper: 1.20,
  carbon: 1.55,
});

function resolveBodyVsGroundBlock(x, y, vx, vy, radius, g, bounds, bounce = 0.22, friction = 0.82) {
  if (x + radius <= g.x1 || x - radius >= g.x2 || y - radius >= Math.max(g.yTop1, g.yTop2) + 0.1 || y + radius <= g.yBot) {
    return null;
  }
  const spanX = Math.max(0.01, g.x2 - g.x1);
  const u = Math.max(0, Math.min(1, (x - g.x1) / spanX));
  const gy = g.yTop1 + (g.yTop2 - g.yTop1) * u;
  if (y - radius >= gy) return null;

  const slopeDx = g.x2 - g.x1;
  const slopeDy = g.yTop2 - g.yTop1;
  const sl = Math.hypot(slopeDx, slopeDy) || 1;
  const topNx = -slopeDy / sl;
  const topNy = slopeDx / sl;
  const penTop = (gy - y) * topNy + radius;

  const hasLeftWall = g.x1 > bounds.minX + 0.45;
  const hasRightWall = g.x2 < bounds.maxX - 0.45;
  const penLeft = hasLeftWall ? x + radius - g.x1 : Infinity;
  const penRight = hasRightWall ? g.x2 - (x - radius) : Infinity;

  if (penTop <= 0 || penLeft <= 0 || penRight <= 0) return null;

  // Choose minimum-penetration face so cliff side-hits never teleport objects onto cliff tops!
  if (penTop <= penLeft && penTop <= penRight && penTop < 0.85 + radius) {
    const nx = topNx;
    const ny = topNy;
    const tx = slopeDx / sl;
    const ty = slopeDy / sl;
    let nvx = vx;
    let nvy = vy;
    const vn = nvx * nx + nvy * ny;
    if (vn < 0) {
      nvx -= (1 + bounce) * vn * nx;
      nvy -= (1 + bounce) * vn * ny;
      const vt = nvx * tx + nvy * ty;
      nvx -= vt * (1 - friction) * tx;
      nvy -= vt * (1 - friction) * ty;
    }
    return { x: x + nx * penTop, y: y + ny * penTop, vx: nvx, vy: nvy, hitWall: false };
  }
  if (penLeft <= penRight && penLeft < 1.2 + radius) {
    return {
      x: g.x1 - radius,
      y,
      vx: vx > 0 ? -vx * bounce : vx,
      vy: vy * 0.94,
      hitWall: true,
    };
  }
  if (penRight < 1.2 + radius) {
    return {
      x: g.x2 + radius,
      y,
      vx: vx < 0 ? -vx * bounce : vx,
      vy: vy * 0.94,
      hitWall: true,
    };
  }
  return null;
}

function stepSubstep(sim, h, subTime) {
  const { level, joints, members } = sim;
  const quake = level.hazards?.quake;

  // 1. Continuous Substep Earthquake Ground Motion & Exact Analytical Anchor Velocity!
  if (quake) {
    const dur = level.simDuration || 7.5;
    const rampIn = Math.min(1, subTime / 0.8);
    const rampOut = Math.max(0.15, 1 - Math.max(0, subTime - (dur - 1.2)));
    const env = rampIn * rampOut;
    const w = Math.PI * 2 * quake.freq;
    const ox = quake.ampX * env * (Math.sin(w * subTime) * 0.72 + Math.sin(w * 1.73 * subTime) * 0.28);
    const oy = quake.ampY * env * Math.sin(w * 1.31 * subTime);
    const qvx =
      quake.ampX * env * w * (Math.cos(w * subTime) * 0.72 + 1.73 * Math.cos(w * 1.73 * subTime) * 0.28);
    const qvy = quake.ampY * env * w * 1.31 * Math.cos(w * 1.31 * subTime);
    sim.quakeOffsetX = ox;
    sim.quakeOffsetY = oy;
    for (const j of joints) {
      if (j.fixed) {
        j.x = j.baseX + ox;
        j.y = j.baseY + oy;
        j.vx = qvx;
        j.vy = qvy;
      }
    }
  } else {
    sim.quakeOffsetX = 0;
    sim.quakeOffsetY = 0;
  }

  // 2. Clear Forces & Apply Gravity + Per-Member Aerodynamic Wind + Flood + Blizzard Loads
  const windCfg = level.hazards?.wind;
  const windVel = windCfg
    ? windCfg.vx + windCfg.gust * Math.sin(subTime * 2.7) * Math.cos(subTime * 1.1)
    : 0;
  sim.windNow = windVel;

  for (const j of joints) {
    if (j.fixed) {
      j.fx = 0;
      j.fy = 0;
    } else {
      const totalMass = j.mass + j.snowMass;
      j.invMass = 1 / Math.max(1.6, totalMass);
      j.fx = 0;
      j.fy = totalMass * GRAVITY;
      // Tacoma-Narrows Aero-Flutter on unbraced flat roadways in strong crosswinds
      if (j.aeroExposed && Math.abs(windVel) >= 16) {
        j.fy += Math.sin(subTime * 6.8 + j.baseX * 0.88) * Math.abs(windVel) * 16.5;
      }
      // Flash-Flood Hydrodynamic Drag & Buoyancy on Submerged Nodes
      if (sim.waterLevel !== null && j.y < sim.waterLevel) {
        const depth = Math.min(2.5, sim.waterLevel - j.y);
        const floodVel = level.hazards?.flood?.velocity || 0;
        j.fy += depth * 24;
        if (floodVel !== 0) {
          j.fx += floodVel * Math.abs(floodVel) * 2.4 * depth;
        }
        j.vx *= 0.997;
        j.vy *= 0.997;
      }
    }
  }

  // Per-Member Aerodynamic Wind Pressure (subdividing a beam never increases total wind load!)
  if (windVel !== 0) {
    const wSign = Math.sign(windVel);
    for (const m of members) {
      if (m.broken) continue;
      const my = (m.ja.y + m.jb.y) * 0.5;
      if (my <= 0.15) continue;
      const dx = m.jb.x - m.ja.x;
      const dy = m.jb.y - m.ja.y;
      const len = Math.hypot(dx, dy) || 0.01;
      const absSin = Math.abs(dy) / len; // 1.0 for vertical walls, 0.0 for flat horizontal decks
      const crossExposure = 0.26 + 0.74 * absSin;
      const cd = m.matDef.cableOnly ? 0.16 : m.matDef.shelters ? 0.95 : 0.62;
      const heightScale = Math.min(2.25, 0.50 + Math.max(0, my) * 0.21);
      const dragX = windVel * Math.abs(windVel) * 0.024 * cd * crossExposure * len * heightScale;
      // Aerodynamic Bernoulli uplift on horizontal/shallow roofs, windward downforce on steep windward slopes
      const slopeLift = Math.abs(windVel) * 0.08 * len * heightScale * (1 - absSin * 0.6) * (wSign * dy > 0 ? -0.35 : 1.0);
      if (!m.ja.fixed) {
        m.ja.fx += dragX * 0.5;
        m.ja.fy += slopeLift * 0.5;
      }
      if (!m.jb.fixed) {
        m.jb.fx += dragX * 0.5;
        m.jb.fy += slopeLift * 0.5;
      }
    }
  }

  for (const m of members) {
    m.transverseLoad = 0;
  }

  // Hydrodynamic Flood Current Drag on Submerged Members (Cutwater Stone/Concrete resists 2.6x better!)
  if (sim.waterLevel !== null && level.hazards?.flood) {
    const fv = level.hazards.flood.velocity || 5.0;
    for (const m of members) {
      if (m.broken || m.matDef.cableOnly) continue;
      const my = (m.ja.y + m.jb.y) * 0.5;
      if (my < sim.waterLevel) {
        const cutwater = m.mat === 'stone' || m.mat === 'concrete' ? 0.38 : 1.0;
        const drag = fv * Math.abs(fv) * m.baseLength * 2.6 * cutwater;
        const buoy = m.mat === 'wood' || m.mat === 'deck' ? m.baseLength * 42 : -m.baseLength * 8;
        if (!m.ja.fixed) {
          m.ja.fx += drag * 0.5;
          m.ja.fy += buoy * 0.5;
        }
        if (!m.jb.fixed) {
          m.jb.fx += drag * 0.5;
          m.jb.fy += buoy * 0.5;
        }
      }
    }
  }

  // Accumulate Blizzard Snow on exposed upper beams (sloped roofs shed snow!)
  const snowCfg = level.hazards?.snow;
  if (snowCfg) {
    for (const m of members) {
      if (m.broken || m.matDef.cableOnly) continue;
      const dx = Math.abs(m.jb.x - m.ja.x);
      const dy = Math.abs(m.jb.y - m.ja.y);
      if (dx < 0.25) continue;
      const slope = dy / dx;
      const mx = (m.ja.x + m.jb.x) * 0.5;
      const my = (m.ja.y + m.jb.y) * 0.5;
      let sheltered = false;
      for (const other of members) {
        if (other === m || other.broken || other.matDef.cableOnly) continue;
        const ox1 = Math.min(other.ja.x, other.jb.x);
        const ox2 = Math.max(other.ja.x, other.jb.x);
        const oy = (other.ja.y + other.jb.y) * 0.5;
        if (mx >= ox1 - 0.1 && mx <= ox2 + 0.1 && oy > my + 0.35) {
          sheltered = true;
          break;
        }
      }
      if (!sheltered) {
        const shedFactor = slope > 0.45 ? Math.max(0.08, 1 - (slope - 0.45) * 1.4) : 1.0;
        const addSnow = snowCfg.rate * dx * 0.08 * shedFactor * h;
        m.snowLoad = Math.min(55, m.snowLoad + addSnow);
      }
      if (m.snowLoad > 0) {
        const downForce = -m.snowLoad * 9.81 * 0.5;
        if (!m.ja.fixed) m.ja.fy += downForce;
        if (!m.jb.fixed) m.jb.fy += downForce;
      }
    }
  }

  // 3. Progressive Split-Hinge Latch Constraint (respects Sandbox Manual Override & never snap-explodes!)
  const activeHydro = sim.manualActuator ?? sim.hydroFactor;
  for (const sp of sim.splitPairs) {
    const d = dist2D(sp.left.x, sp.left.y, sp.right.x, sp.right.y);
    if (activeHydro > 0.04) {
      sp.latched = false;
    } else if (d < 0.58) {
      sp.latched = true;
    }
    if (sp.latched) {
      const dx = sp.right.x - sp.left.x;
      const dy = sp.right.y - sp.left.y;
      // Progressive stiffness: gentle pull when closing gap (0.58m -> 0.06m), rock-solid pin once seated!
      const kLatch = d < 0.06 ? 44_000 : 12_000;
      const dvx = sp.right.vx - sp.left.vx;
      const dvy = sp.right.vy - sp.left.vy;
      let fx = dx * kLatch + dvx * 420;
      let fy = dy * kLatch + dvy * 420;
      const fMag = Math.hypot(fx, fy);
      const maxLatchF = d < 0.06 ? 18_000 : 5_200;
      if (fMag > maxLatchF) {
        const sc = maxLatchF / fMag;
        fx *= sc;
        fy *= sc;
      }
      sp.left.fx += fx;
      sp.left.fy += fy;
      sp.right.fx -= fx;
      sp.right.fy -= fy;
    }
  }

  // 4. Gusset-Plate Joint Rotational Stiffness + Angular Velocity Damping
  for (const s of sim.angleSprings) {
    if (s.m1.broken || s.m2.broken) continue;
    const ux = s.a.x - s.pivot.x;
    const uy = s.a.y - s.pivot.y;
    const vx = s.b.x - s.pivot.x;
    const vy = s.b.y - s.pivot.y;
    const lu = Math.hypot(ux, uy);
    const lv = Math.hypot(vx, vy);
    if (lu < 0.25 || lv < 0.25) continue;
    let curAng = Math.atan2(vy, vx) - Math.atan2(uy, ux);
    while (curAng <= -Math.PI) curAng += Math.PI * 2;
    while (curAng > Math.PI) curAng -= Math.PI * 2;
    let err = curAng - s.restAngle;
    while (err <= -Math.PI) err += Math.PI * 2;
    while (err > Math.PI) err -= Math.PI * 2;

    const nax = -uy / lu;
    const nay = ux / lu;
    const nbx = -vy / lv;
    const nby = vx / lv;
    const omegaU = ((s.a.vx - s.pivot.vx) * nax + (s.a.vy - s.pivot.vy) * nay) / lu;
    const omegaV = ((s.b.vx - s.pivot.vx) * nbx + (s.b.vy - s.pivot.vy) * nby) / lv;
    const clampedErr = Math.max(-0.35, Math.min(0.35, err));
    const torque = clampedErr * 95 + (omegaV - omegaU) * 14;

    const fa = torque / lu;
    const fb = -torque / lv;
    if (!s.a.fixed) {
      s.a.fx += nax * fa;
      s.a.fy += nay * fa;
    }
    if (!s.b.fixed) {
      s.b.fx += nbx * fb;
      s.b.fy += nby * fb;
    }
    if (!s.pivot.fixed) {
      s.pivot.fx -= nax * fa + nbx * fb;
      s.pivot.fy -= nay * fa + nby * fb;
    }
  }

  // 5. Vehicle Wheel Contact (Signed Normal Penetration + Deck Bending Moment + Cliff-Wall Blocking)
  const roadSegs = getRoadSegments(sim);
  for (const v of sim.vehicles) {
    if (!v.active || v.finished || v.crashed) continue;
    const { spec } = v;
    let fx = 0;
    let fy = spec.mass * GRAVITY;
    let torque = 0;

    const ca = Math.cos(v.angle);
    const sa = Math.sin(v.angle);
    const halfWb = spec.wheelbase * 0.5;
    const dropY = -spec.chassisHeight * 0.36;

    const wheelOffsets = [
      { ox: -halfWb, oy: dropY },
      { ox: halfWb, oy: dropY },
    ];

    let groundedWheels = 0;
    for (const wo of wheelOffsets) {
      const rx = wo.ox * ca - wo.oy * sa;
      const ry = wo.ox * sa + wo.oy * ca;
      const wx = v.x + rx;
      const wy = v.y + ry;
      const wvx = v.vx - v.omega * ry;
      const wvy = v.vy + v.omega * rx;

      let bestHit = null;
      let bestPen = 0;
      for (const seg of roadSegs) {
        const sdx = seg.bx - seg.ax;
        const sdy = seg.by - seg.ay;
        const sl2 = sdx * sdx + sdy * sdy;
        if (sl2 < 1e-5) continue;
        const sl = Math.sqrt(sl2);
        const rawT = ((wx - seg.ax) * sdx + (wy - seg.ay) * sdy) / sl2;
        if (rawT < -0.18 || rawT > 1.18) continue;
        const t = Math.max(0, Math.min(1, rawT));
        const cx = seg.ax + sdx * t;
        const cy = seg.ay + sdy * t;
        const dx = wx - cx;
        const dy = wy - cy;
        const unx = -sdy / sl;
        const uny = sdx / sl;
        const sideDot = dx * unx + dy * uny;
        const endDist = Math.abs(dx * (sdx / sl) + dy * (sdy / sl));
        if (endDist > spec.wheelRadius * 0.95) continue;

        // Signed top-surface penetration so fast jump landings never invert or tunnel through decks!
        const pen =
          t > 0.01 && t < 0.99
            ? spec.wheelRadius - sideDot
            : spec.wheelRadius - Math.hypot(dx, dy) * (sideDot < 0 ? -1 : 1);

        if (pen > bestPen && sideDot >= -spec.wheelRadius * 0.85 && sideDot <= spec.wheelRadius) {
          bestPen = Math.min(pen, spec.wheelRadius * 1.35);
          bestHit = { seg, t, sl, unx, uny, tx: sdx / sl, ty: sdy / sl };
        }
      }

      if (bestHit) {
        groundedWheels++;
        const { seg, t, sl, unx, uny, tx, ty } = bestHit;
        let svx = 0;
        let svy = 0;
        if (seg.member) {
          const n1 = seg.rev ? seg.member.jb : seg.member.ja;
          const n2 = seg.rev ? seg.member.ja : seg.member.jb;
          svx = n1.vx * (1 - t) + n2.vx * t;
          svy = n1.vy * (1 - t) + n2.vy * t;
        }
        const relVn = (wvx - svx) * unx + (wvy - svy) * uny;
        // Progressive bump-stop stiffness on deep landing compressions (e.g. L14 stunt jump!)
        const bumpBoost = bestPen > spec.wheelRadius * 0.45 ? 1.55 : 1.0;
        const kWheel = spec.mass * 96 * bumpBoost;
        const dWheel = spec.mass * 12.5;
        const normalF = Math.max(0, bestPen * kWheel - relVn * dWheel);

        const relVt = (wvx - svx) * tx + (wvy - svy) * ty;
        const desiredSpeed = spec.speed * v.dir;
        const driveF = Math.max(-spec.torque, Math.min(spec.torque, (desiredSpeed - relVt) * spec.mass * 6.5));

        const totalWx = unx * normalF + tx * driveF;
        const totalWy = uny * normalF + ty * driveF;

        fx += totalWx;
        fy += totalWy;
        torque += rx * totalWy - ry * totalWx;

        // Equal-and-opposite reaction + Euler-Bernoulli mid-span bending moment onto bridge deck!
        if (seg.member) {
          const m = seg.member;
          const n1 = seg.rev ? m.jb : m.ja;
          const n2 = seg.rev ? m.ja : m.jb;
          if (!n1.fixed) {
            n1.fx -= totalWx * (1 - t);
            n1.fy -= totalWy * (1 - t);
          }
          if (!n2.fixed) {
            n2.fx -= totalWx * t;
            n2.fy -= totalWy * t;
          }
          const zMod = BENDING_MODULUS[m.mat] || 0.5;
          const spanAmplifier = 0.72 + 0.28 * Math.pow(sl / 2.0, 1.6);
          const bendMomentUnits = (normalF * sl * spanAmplifier * t * (1 - t)) / (100 * zMod);
          if (bendMomentUnits > m.transverseLoad) {
            m.transverseLoad = bendMomentUnits;
          }
        }
      }
    }

    if (groundedWheels === 0) {
      torque += (-v.angle * 16 - v.omega * 5.5) * spec.mass * 0.2;
    }

    const invM = 1 / spec.mass;
    const invI = 1 / (spec.mass * 0.45);
    v.vx += fx * invM * h;
    v.vy += fy * invM * h;
    v.omega = (v.omega + torque * invI * h) * 0.997;
    v.x += v.vx * h;
    v.y += v.vy * h;
    v.angle = Math.max(-1.25, Math.min(1.25, v.angle + v.omega * h));
    v.wheelSpin += v.vx * h * 2.8;

    // Collide vehicle chassis against vertical cliff walls so cars never ghost underground into goals!
    const halfBody = spec.wheelbase * 0.68;
    for (const g of level.groundBlocks || []) {
      const topLeft = g.yTop1;
      const topRight = g.yTop2;
      if (
        g.x1 > level.bounds.minX + 0.45 &&
        v.x + halfBody > g.x1 &&
        v.x < g.x1 + 0.4 &&
        v.y - spec.chassisHeight * 0.35 < topLeft - 0.22 &&
        v.y > g.yBot
      ) {
        v.x = g.x1 - halfBody;
        if (v.vx > 0) v.vx *= -0.25;
      } else if (
        g.x2 < level.bounds.maxX - 0.45 &&
        v.x - halfBody < g.x2 &&
        v.x > g.x2 - 0.4 &&
        v.y - spec.chassisHeight * 0.35 < topRight - 0.22 &&
        v.y > g.yBot
      ) {
        v.x = g.x2 + halfBody;
        if (v.vx < 0) v.vx *= -0.25;
      }
    }

    const activeWater = sim.waterLevel ?? level.waterY;
    const waterCut = activeWater !== null && activeWater !== undefined ? activeWater - 0.1 : level.bounds.minY - 1.5;
    if (v.y < waterCut) {
      v.crashed = true;
      sim.events.push({ kind: 'splash', x: v.x, y: activeWater ?? v.y });
    }

    // Require vehicle to reach targetX on the road elevation (never while falling below the cliff!)
    if (!v.crashed && ((v.dir > 0 && v.x >= v.targetX) || (v.dir < 0 && v.x <= v.targetX))) {
      const goalBlock = (level.groundBlocks || []).find(
        g => g.roadTop && v.targetX >= g.x1 - 0.6 && v.targetX <= g.x2 + 0.6
      );
      const minGoalY = goalBlock ? Math.min(goalBlock.yTop1, goalBlock.yTop2) - 0.35 : level.bounds.minY;
      if (v.y >= minGoalY) {
        v.finished = true;
        sim.events.push({ kind: 'checkpoint', x: v.x, y: v.y });
      }
    }
  }

  // 6. Rolling Rockslide Boulders vs. Terrain & Structure Beams (Newtonian Reduced-Mass Impulse!)
  for (const b of sim.boulders) {
    if (!b.spawned) continue;
    b.vy += GRAVITY * h;
    b.x += b.vx * h;
    b.y += b.vy * h;
    b.rot -= (b.vx / b.radius) * h;

    for (const g of level.groundBlocks || []) {
      const hit = resolveBodyVsGroundBlock(b.x, b.y, b.vx, b.vy, b.radius, g, level.bounds, 0.30, 0.96);
      if (hit) {
        b.x = hit.x;
        b.y = hit.y;
        b.vx = hit.vx;
        b.vy = hit.vy;
      }
    }

    for (const m of members) {
      if (m.broken || m.matDef.cableOnly) continue;
      const sdx = m.jb.x - m.ja.x;
      const sdy = m.jb.y - m.ja.y;
      const sl2 = sdx * sdx + sdy * sdy;
      if (sl2 < 1e-5) continue;
      const sl = Math.sqrt(sl2);
      const t = Math.max(0, Math.min(1, ((b.x - m.ja.x) * sdx + (b.y - m.ja.y) * sdy) / sl2));
      const cx = m.ja.x + sdx * t;
      const cy = m.ja.y + sdy * t;
      const dx = b.x - cx;
      const dy = b.y - cy;
      const dist = Math.hypot(dx, dy) || 1e-5;
      const pen = b.radius + 0.13 - dist;
      if (pen > 0) {
        const nx = dx / dist;
        const ny = dy / dist;
        b.x += nx * pen * 0.88;
        b.y += ny * pen * 0.88;
        const svx = m.ja.vx * (1 - t) + m.jb.vx * t;
        const svy = m.ja.vy * (1 - t) + m.jb.vy * t;
        const rvn = (b.vx - svx) * nx + (b.vy - svy) * ny;
        if (rvn < 0) {
          // Exact reduced-mass collision between boulder (b.mass) and beam effective nodal mass at contact t!
          const beamInvMass =
            (m.ja.fixed ? 0 : m.ja.invMass * (1 - t) * (1 - t)) +
            (m.jb.fixed ? 0 : m.jb.invMass * t * t);
          const reducedMass = 1 / (1 / b.mass + Math.max(0.008, beamInvMass));
          const restitution = m.mat === 'damper' ? 0.12 : 0.34;
          const imp = -(1 + restitution) * rvn * reducedMass;

          b.vx += (imp / b.mass) * nx;
          b.vy += (imp / b.mass) * ny;

          const beamForce = imp / h;
          if (!m.ja.fixed) {
            m.ja.fx -= beamForce * nx * (1 - t);
            m.ja.fy -= beamForce * ny * (1 - t);
          }
          if (!m.jb.fixed) {
            m.jb.fx -= beamForce * nx * t;
            m.jb.fy -= beamForce * ny * t;
          }

          // Direct flexural shock from rockslide impact (snaps thin wood sticks, deflected cleanly by Concrete!)
          const zMod = BENDING_MODULUS[m.mat] || 0.5;
          const spanLever = Math.max(0.35, sl * (0.20 + 0.80 * 4 * t * (1 - t)));
          const shockUnits = (imp * spanLever) / (3.2 * zMod);
          m.filteredLoad = Math.max(m.filteredLoad, m.filteredLoad + shockUnits * 0.65);

          sim.events.push({ kind: 'impact', x: cx, y: cy });
        }
      }
    }
  }

  // 7. Axial + Bending Member Forces & Structural Fracture Evaluation
  for (const m of members) {
    if (m.broken) continue;
    const { ja, jb, matDef } = m;
    const actDrive =
      matDef.isHydraulic
        ? sim.manualActuator ?? sim.hydroFactor
        : m.isWinch
          ? sim.manualActuator ?? sim.winchFactor
          : 0;
    const targetLen = m.baseLength * (1 + (actDrive !== 0 ? (m.hydro / 100) * actDrive : 0));
    const dx = jb.x - ja.x;
    const dy = jb.y - ja.y;
    const dist = Math.hypot(dx, dy) || 1e-6;
    m.currentLength = dist;
    const nx = dx / dist;
    const ny = dy / dist;
    const stretch = dist - targetLen;

    if (matDef.cableOnly && stretch <= 0) {
      m.mode = 'slack';
      m.filteredLoad *= 0.9;
      m.stress = 0;
      continue;
    }

    m.mode = stretch >= 0 ? 'tension' : 'compression';
    const k = (matDef.stiffness * 72_000) / Math.max(0.6, m.baseLength);
    const vRel = (jb.vx - ja.vx) * nx + (jb.vy - ja.vy) * ny;
    const dampCoeff = matDef.damping * 145;
    const axialForce = k * stretch + dampCoeff * vRel;

    const fx = axialForce * nx;
    const fy = axialForce * ny;
    if (!ja.fixed) {
      ja.fx += fx;
      ja.fy += fy;
    }
    if (!jb.fixed) {
      jb.fx -= fx;
      jb.fy -= fy;
    }

    // Combined Axial + Mid-Span Bending Stress (bending stresses bottom tensile fiber even under slight axial compression!)
    const axialUnits =
      (Math.abs(k * stretch) + (matDef.isDamper ? Math.abs(dampCoeff * vRel) * 0.14 : 0)) / 100;
    const slend = Math.max(0, m.baseLength - 1.65);
    const effComp =
      matDef.maxCompression /
      (1 + matDef.slendernessBuckle * slend * (1 + 0.12 * slend));
    const axialLimit = stretch >= 0 ? matDef.maxTension : effComp;
    const bendLimit = Math.min(matDef.maxTension, effComp);
    const bendScale = bendLimit > 0 ? axialLimit / bendLimit : 1;
    const instLoad = axialUnits + (m.transverseLoad || 0) * bendScale;
    const alpha = Math.min(1, h / 0.032);
    m.filteredLoad += (instLoad - m.filteredLoad) * alpha;

    const limit = axialLimit;
    const ratio = limit > 0 ? m.filteredLoad / limit : 0;
    m.stress = ratio;

    if (ratio > sim.peakStress) {
      sim.peakStress = ratio;
    }

    if (ratio > 1.0 && subTime > 0.06 && !sim.unbreakable) {
      m.broken = true;
      m.stress = 1.05;
      sim.brokenCount += 1;
      const midX = (ja.x + jb.x) * 0.5;
      const midY = (ja.y + jb.y) * 0.5;
      if (!sim.firstBreak) {
        sim.firstBreak = {
          id: m.id,
          mat: m.mat,
          matName: matDef.name,
          mode: m.mode,
          x: midX,
          y: midY,
          ax: ja.x,
          ay: ja.y,
          bx: jb.x,
          by: jb.y,
          stressPct: Math.round(ratio * 100),
          time: Number(subTime.toFixed(2)),
        };
        sim.bulletTime = 0.55;
      }
      sim.events.push({ kind: 'break', mat: m.mat, mode: m.mode, x: midX, y: midY });
      sim.debris.push(
        {
          x: (ja.x * 2 + jb.x) / 3,
          y: (ja.y * 2 + jb.y) / 3,
          vx: (ja.vx || 0) - ny * 1.4,
          vy: (ja.vy || 0) + 1.2,
          len: m.baseLength * 0.48,
          ang: Math.atan2(dy, dx),
          vang: (Math.random() - 0.5) * 7,
          mat: m.mat,
          life: 3.5,
        },
        {
          x: (ja.x + jb.x * 2) / 3,
          y: (ja.y + jb.y * 2) / 3,
          vx: (jb.vx || 0) + ny * 1.4,
          vy: (jb.vy || 0) + 1.2,
          len: m.baseLength * 0.48,
          ang: Math.atan2(dy, dx),
          vang: (Math.random() - 0.5) * 7,
          mat: m.mat,
          life: 3.5,
        }
      );
    }
  }

  // 8. Integrate Free Structural Joints (Balanced Air Damping + Minimum-Penetration Ground/Cliff Collision!)
  for (const j of joints) {
    if (j.fixed) continue;
    j.vx = (j.vx + j.fx * j.invMass * h) * 0.99948;
    j.vy = (j.vy + j.fy * j.invMass * h) * 0.99948;
    j.x += j.vx * h;
    j.y += j.vy * h;

    for (const g of level.groundBlocks || []) {
      const hit = resolveBodyVsGroundBlock(j.x, j.y, j.vx, j.vy, 0.04, g, level.bounds, 0.15, 0.80);
      if (hit) {
        j.x = hit.x;
        j.y = hit.y;
        j.vx = hit.vx;
        j.vy = hit.vy;
      }
    }
  }
}

export function stepSimulation(sim, dt = FIXED_DT) {
  if (sim.status !== 'running') return sim;

  const clampedDt = Math.min(dt, 1 / 25);
  sim.time += clampedDt;
  sim.phaseTime += clampedDt;

  const currentPhase = sim.phases[sim.phaseIndex];

  // Industrial Trapezoidal S-Curve Valve Profile (zero start/stop jerk + steady low-acceleration mid-stroke!)
  const smoothValve = rawU => {
    const u = Math.max(0, Math.min(1, rawU));
    const r = 0.22; // 22% smooth parabolic ease-in & ease-out, 56% constant speed
    const vMax = 1 / (1 - r);
    if (u < r) return 0.5 * (vMax / r) * u * u;
    if (u <= 1 - r) return 0.5 * vMax * r + vMax * (u - r);
    const rem = 1 - u;
    return 1 - 0.5 * (vMax / r) * rem * rem;
  };
  const hasHydroPhases = sim.phases.some(
    p => p.kind === 'hydro_open' || p.kind === 'boat' || p.kind === 'hydro_close'
  );
  if (currentPhase?.kind === 'hydro_open') {
    const dur = currentPhase.duration || 1.8;
    sim.hydroFactor = smoothValve(sim.phaseTime / dur);
  } else if (currentPhase?.kind === 'boat') {
    sim.hydroFactor = 1;
  } else if (currentPhase?.kind === 'hydro_close') {
    const dur = currentPhase.duration || 1.8;
    sim.hydroFactor = 1 - smoothValve(sim.phaseTime / dur);
  }
  sim.winchFactor = hasHydroPhases ? sim.hydroFactor : smoothValve(sim.time / 1.8);

  // Update Rising Flash-Flood Water Level
  if (sim.level.hazards?.flood) {
    const baseW = sim.level.waterY ?? -2.2;
    const rise = sim.level.hazards.flood.rise || 1.5;
    sim.waterLevel = baseW + rise * Math.min(1, sim.time / 2.8) + Math.sin(sim.time * 3.4) * 0.06;
  } else {
    sim.waterLevel = sim.level.waterY ?? null;
  }

  // Trigger Scheduled Explosive Separation Bolts
  for (const m of sim.members) {
    if (!m.broken && m.detonateAt !== null && sim.time >= m.detonateAt) {
      severExplosiveMember(sim, m);
    }
  }

  // Activate Vehicles scheduled for this phase
  for (const v of sim.vehicles) {
    if (v.phase === sim.phaseIndex && !v.active && sim.phaseTime >= v.delay) {
      v.active = true;
    }
  }

  // Spawn Boulders scheduled by delay
  for (const b of sim.boulders) {
    if (!b.spawned && sim.time >= b.delay) {
      b.spawned = true;
      sim.events.push({ kind: 'rumble', x: b.x, y: b.y });
    }
  }

  // Advance Boats during Boat Phase & check mast clearance
  if (currentPhase?.kind === 'boat') {
    const dur = currentPhase.duration || 2.4;
    const p = Math.min(1, sim.phaseTime / dur);
    for (const boat of sim.boats) {
      if (boat.phase === sim.phaseIndex) {
        boat.z = -9.0 + p * 18.0;
        if (p >= 0.4 && p <= 0.6 && !boat.struck) {
          for (const m of sim.members) {
            if (m.broken) continue;
            if (
              segIntersectBox(
                m.ja.x,
                m.ja.y,
                m.jb.x,
                m.jb.y,
                boat.x - boat.width * 0.5,
                sim.level.waterY ?? -3,
                boat.x + boat.width * 0.5,
                boat.mastTopY
              )
            ) {
              boat.struck = true;
              m.broken = true;
              sim.brokenCount += 1;
              sim.status = 'failed';
              sim.failReason = `${boat.name} mast struck the bridge! Lift higher with Hydraulics & a Split Joint [J].`;
              sim.events.push({ kind: 'break', mat: m.mat, mode: 'impact', x: boat.x, y: boat.mastTopY * 0.6 });
              return sim;
            }
          }
        }
        if (p >= 1) boat.passed = true;
      }
    }
  }

  // Sub-step structural & vehicle physics with continuous subTime
  const prevFirstBreak = sim.firstBreak;
  const h = clampedDt / SUBSTEPS;
  const tStart = sim.time - clampedDt;
  for (let s = 0; s < SUBSTEPS; s++) {
    stepSubstep(sim, h, tStart + (s + 1) * h);
  }
  if (!prevFirstBreak && sim.firstBreak) {
    recordBlackBoxFrame(sim, true);
  } else {
    recordBlackBoxFrame(sim, false);
  }

  // Step visual fracture debris
  const waterSurf = sim.waterLevel ?? sim.level.waterY;
  for (let i = sim.debris.length - 1; i >= 0; i--) {
    const d = sim.debris[i];
    d.vy += GRAVITY * clampedDt;
    d.x += d.vx * clampedDt;
    d.y += d.vy * clampedDt;
    d.ang += d.vang * clampedDt;
    d.life -= clampedDt;
    if (waterSurf !== null && waterSurf !== undefined && d.y < waterSurf && !d.splashed) {
      d.splashed = true;
      sim.events.push({ kind: 'splash', x: d.x, y: waterSurf });
    }
    if (d.life <= 0) sim.debris.splice(i, 1);
  }

  // Check Protected Neighbor Buildings (Controlled Demolition safety perimeter!)
  for (const pb of sim.level.protectedBoxes || []) {
    const x1 = pb.x - pb.w * 0.48;
    const x2 = pb.x + pb.w * 0.48;
    const y1 = pb.y - pb.h * 0.48;
    const y2 = pb.y + pb.h * 0.48;
    for (const j of sim.joints) {
      if (j.fixed) continue;
      if (j.x > x1 && j.x < x2 && j.y > y1 && j.y < y2) {
        sim.status = 'failed';
        sim.failReason = `Falling structure struck ${pb.label}! Pull or wedge the drop away from neighbors.`;
        recordBlackBoxFrame(sim, true);
        return sim;
      }
    }
    for (const m of sim.members) {
      if (m.broken) continue;
      if (segIntersectBox(m.ja.x, m.ja.y, m.jb.x, m.jb.y, x1, y1, x2, y2)) {
        sim.status = 'failed';
        sim.failReason = `Collapsing beam struck ${pb.label}!`;
        recordBlackBoxFrame(sim, true);
        return sim;
      }
    }
  }

  // Check Habitable Zones (anchored to tectonic ground shift during earthquakes!) & Boulders
  sim.zoneStates = evaluateZoneFraming(
    sim.joints,
    sim.members,
    sim.level.zones || [],
    sim.quakeOffsetX || 0,
    sim.quakeOffsetY || 0
  );
  for (const zs of sim.zoneStates) {
    if (!zs.ready) {
      sim.status = 'failed';
      sim.failReason = !zs.floorOk
        ? `${zs.zone.label} lacks intact floor decking!`
        : `${zs.zone.label} lacks an intact overhead roof!`;
      return sim;
    }
    // Check if any boulder smashed into the habitable zone box!
    for (const b of sim.boulders) {
      if (!b.spawned) continue;
      if (
        b.x + b.radius * 0.6 > zs.zone.x + (sim.quakeOffsetX || 0) - zs.zone.w * 0.48 &&
        b.x - b.radius * 0.6 < zs.zone.x + (sim.quakeOffsetX || 0) + zs.zone.w * 0.48 &&
        b.y + b.radius * 0.6 > zs.zone.y + (sim.quakeOffsetY || 0) - zs.zone.h * 0.48 &&
        b.y - b.radius * 0.6 < zs.zone.y + (sim.quakeOffsetY || 0) + zs.zone.h * 0.48
      ) {
        sim.status = 'failed';
        sim.failReason = `A boulder smashed into ${zs.zone.label}! Angle a deflector shield above it.`;
        return sim;
      }
    }
  }

  // Check Vehicle Failure (in Free-Play Sandbox, remove splashed vehicle & keep playing!)
  for (const v of sim.vehicles) {
    if (v.crashed) {
      if (sim.isSandbox) {
        v.active = false;
        v.crashed = false;
        v.finished = true;
      } else {
        sim.status = 'failed';
        sim.failReason = `${v.spec.name} plunged off the roadway!`;
        return sim;
      }
    }
  }

  // In Free-Play Sandbox, keep simulation running continuously until the player stops it!
  if (sim.isSandbox) {
    if (currentPhase.kind === 'hydro_open' || currentPhase.kind === 'boat' || currentPhase.kind === 'hydro_close') {
      if (sim.phaseTime >= (currentPhase.duration || 1.8) && sim.phaseIndex < sim.phases.length - 1) {
        sim.phaseIndex += 1;
        sim.phaseTime = 0;
        sim.events.push({ kind: 'phase', index: sim.phaseIndex });
      }
    }
    return sim;
  }

  // Phase Advancement & Win Evaluation
  if (currentPhase.kind === 'hydro_open' || currentPhase.kind === 'boat' || currentPhase.kind === 'hydro_close') {
    if (sim.phaseTime >= (currentPhase.duration || 1.8)) {
      if (sim.phaseIndex < sim.phases.length - 1) {
        sim.phaseIndex += 1;
        sim.phaseTime = 0;
        sim.events.push({ kind: 'phase', index: sim.phaseIndex });
      }
    }
  } else if (currentPhase.kind === 'vehicle') {
    const phaseVehicles = sim.vehicles.filter(v => v.phase === sim.phaseIndex);
    if (phaseVehicles.length > 0 && phaseVehicles.every(v => v.finished)) {
      sim.settleTimer += clampedDt;
      if (sim.settleTimer >= 0.55) {
        if (sim.phaseIndex < sim.phases.length - 1) {
          sim.phaseIndex += 1;
          sim.phaseTime = 0;
          sim.settleTimer = 0;
        } else {
          sim.status = 'won';
          sim.events.push({ kind: 'victory' });
        }
      }
    } else if (sim.phaseTime > (sim.level.simDuration || 14.0)) {
      sim.status = 'failed';
      sim.failReason = 'Vehicle stalled before reaching the goal flag!';
    }
  } else if (currentPhase.kind === 'endure') {
    const targetDur = currentPhase.duration || sim.level.simDuration || 6.5;
    // Check Crane / Payload Lug requirements during final second
    if (sim.phaseTime >= targetDur) {
      for (const j of sim.joints) {
        if (j.lugId && j.targetMinY !== null && j.y < j.targetMinY - 0.05) {
          sim.status = 'failed';
          sim.failReason = `${j.lugLabel || 'Cargo'} only reached ${j.y.toFixed(2)}m (needs ${j.targetMinY.toFixed(1)}m+)!`;
          return sim;
        }
      }
      // Ensure habitable zones are structurally settled (not mid-collapse free-fall at the buzzer!)
      for (const zs of sim.zoneStates) {
        const checkMems = [...zs.floorMembers, ...zs.roofMembers];
        if (checkMems.length > 0) {
          const avgVy =
            checkMems.reduce((acc, m) => acc + (m.ja.vy + m.jb.vy) * 0.5, 0) / checkMems.length;
          if (avgVy < -1.35) {
            sim.status = 'failed';
            sim.failReason = `${zs.zone.label} was actively collapsing as the test ended!`;
            return sim;
          }
        }
      }
      if (sim.members.filter(m => !m.broken).length === 0 && !sim.level.id?.toString().startsWith('sandbox')) {
        sim.status = 'failed';
        sim.failReason = 'Build a structure first!';
        return sim;
      }
      if (sim.phaseIndex < sim.phases.length - 1) {
        sim.phaseIndex += 1;
        sim.phaseTime = 0;
      } else {
        sim.status = 'won';
        sim.events.push({ kind: 'victory' });
        recordBlackBoxFrame(sim, true);
      }
    }
  } else if (currentPhase.kind === 'demolition') {
    const targetDur = currentPhase.duration || sim.level.simDuration || 5.4;
    if (sim.phaseTime >= targetDur) {
      const ceilY = sim.level.demolitionMaxY ?? 2.4;
      let maxStandingY = -Infinity;
      for (const j of sim.joints) {
        if (!j.fixed && j.y > maxStandingY) maxStandingY = j.y;
      }
      if (maxStandingY > ceilY) {
        sim.status = 'failed';
        sim.failReason = `Tower remnant still stands at ${maxStandingY.toFixed(1)}m (drop all joints <= ${ceilY.toFixed(1)}m with [J] Explosive Bolts)!`;
        recordBlackBoxFrame(sim, true);
        return sim;
      }
      sim.status = 'won';
      sim.events.push({ kind: 'victory' });
      recordBlackBoxFrame(sim, true);
    }
  }

  return sim;
}

export function evaluateOutcome(sim) {
  const budget = sim.level.budget || 5000;
  const won = sim.status === 'won';
  if (!won) {
    return {
      won: false,
      stars: 0,
      score: 0,
      cost: sim.cost,
      budget,
      peakStressPct: Math.round(sim.peakStress * 100),
      brokenCount: sim.brokenCount,
    };
  }

  const withinBudget = sim.cost <= budget;
  const isDemo = !!sim.level.isDemolition;
  const unbreakableAndSafe = isDemo
    ? withinBudget && sim.cost <= budget * 0.85
    : withinBudget && sim.brokenCount === 0 && sim.peakStress <= 0.85;
  const stars = unbreakableAndSafe ? 3 : withinBudget ? 2 : 1;

  const budgetSavedRatio = Math.max(0, (budget - sim.cost) / Math.max(1, budget));
  const stressMargin = isDemo ? 0.5 : Math.max(0, 1 - Math.min(1, sim.peakStress));
  const basePoints = stars * 1000;
  const efficiencyBonus = Math.round(budgetSavedRatio * 1800);
  const safetyBonus = isDemo || sim.brokenCount === 0 ? Math.round(stressMargin * 900) : 0;
  const score = basePoints + efficiencyBonus + safetyBonus;

  return {
    won: true,
    stars,
    score,
    cost: sim.cost,
    budget,
    peakStressPct: Math.round(sim.peakStress * 100),
    brokenCount: sim.brokenCount,
  };
}
