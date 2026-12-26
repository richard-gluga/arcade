import test from 'node:test';
import assert from 'node:assert/strict';
import {
  emptyState,
  validState,
  normalizeState,
  unlockedForClearedCount,
} from '../progress.js';
import { MATERIAL_LIST, MATERIAL_MAP } from '../materials.js';
import { CAMPAIGN_LEVELS, SANDBOX_PRESETS, SANDBOX_TEMPLATES, DEMOLITION_LEVELS, generateContractLevel } from '../levels.js';
import {
  FIXED_DT,
  createBlueprint,
  loadHintBlueprint,
  serializeBlueprint,
  loadBlueprintFromSerialized,
  placeMember,
  placeCurveSpan,
  placeAutoTruss,
  findJointsInBox,
  duplicateSelection,
  computeStaticPreview,
  encodeBlueprintStamp,
  decodeBlueprintStamp,
  cycleMemberGadget,
  deleteMember,
  toggleCustomAnchorAt,
  detectAutoBuildingRooms,
  createSimulation,
  spawnSandboxVehicle,
  spawnSandboxBoulder,
  triggerManualDetonation,
  applyLiveTug,
  buildReplayRenderState,
  stepSimulation,
  evaluateOutcome,
} from '../physics.js';

function runToCompletion(bp, level, maxSeconds = 24) {
  const sim = createSimulation(bp, level);
  const maxSteps = Math.ceil(maxSeconds / FIXED_DT);
  for (let i = 0; i < maxSteps && sim.status === 'running'; i++) {
    stepSimulation(sim, FIXED_DT);
  }
  return { sim, outcome: evaluateOutcome(sim) };
}

test('materials catalogue aligns with progress unlock curve', () => {
  assert.equal(MATERIAL_LIST.length, 9);
  assert.deepEqual(unlockedForClearedCount(0), ['wood', 'deck']);
  assert.equal(unlockedForClearedCount(18).length, 9);
  for (const m of MATERIAL_LIST) {
    assert(MATERIAL_MAP[m.id]);
    assert(m.costPerMeter > 0 && m.maxLength >= 2.0);
  }
});

test('all 18 campaign levels fail when empty and achieve 3-Star mastery with unlocked-only reference architecture', () => {
  assert.equal(CAMPAIGN_LEVELS.length, 18);
  for (const level of CAMPAIGN_LEVELS) {
    // 1. Empty blueprint must fail
    const emptyBp = createBlueprint(level);
    const emptyRes = runToCompletion(emptyBp, level, 18);
    assert.equal(emptyRes.sim.status, 'failed', `Level ${level.id} (${level.title}) should fail when empty`);

    // 2. Reference hint must only use unlocked materials for this stage
    const allowed = new Set(unlockedForClearedCount(level.id - 1));
    const hintBp = loadHintBlueprint(level);
    assert(hintBp.members.length >= 6, `Level ${level.id} hint has members (got ${hintBp.members.length})`);
    for (const m of hintBp.members) {
      assert(allowed.has(m.mat), `Level ${level.id} uses locked material ${m.mat}`);
    }

    // 3. Serialized hint validates cleanly in progress schema
    const st = emptyState('campaign');
    st.unlocked = [...allowed];
    st.blueprints = [serializeBlueprint(`L${level.id}`, '', hintBp)];
    assert.equal(validState(normalizeState(st)), true, `Level ${level.id} serialized state validates`);

    // 4. Round-trip reload preserves member count
    const reloadedBp = loadBlueprintFromSerialized(level, st.blueprints[0]);
    assert.equal(reloadedBp.members.length, hintBp.members.length, `Level ${level.id} round-trip member count`);

    // 5. Simulate reference design to completion and verify 3 Stars!
    const { sim, outcome } = runToCompletion(reloadedBp, level, 24);
    assert.equal(
      sim.status,
      'won',
      `Level ${level.id} (${level.title}) failed: ${sim.failReason} (broken=${sim.brokenCount}, firstBreak=${JSON.stringify(sim.firstBreak)}, phase=${sim.phaseIndex}, peakStress=${Math.round(sim.peakStress * 100)}%, cost=${sim.cost}/${level.budget})`
    );
    assert.equal(
      outcome.stars,
      3,
      `Level ${level.id} (${level.title}) expected 3 stars, got ${outcome.stars} (cost=${outcome.cost}/${outcome.budget}, peakStress=${outcome.peakStressPct}%, broken=${outcome.brokenCount})`
    );
  }
});

test('symmetry mirror, unbraced collapse, and procedural contract generator behave deterministically', () => {
  const l1 = CAMPAIGN_LEVELS[0];
  const bp = createBlueprint(l1);
  const res = placeMember(bp, l1, -3, 0, -1, 0, 'deck', { mirror: true });
  assert.equal(res.ok, true);
  assert.equal(bp.members.length, 2, 'Symmetry mirror places matching segment across x=0');

  const firstId = bp.members[0].id;
  deleteMember(bp, firstId, l1, true);
  assert.equal(bp.members.length, 0, 'Symmetry mirror deletes matching segment');

  // Unbraced single-plank road collapses under truck weight on Level 7
  const l7 = CAMPAIGN_LEVELS[6];
  const weakBp = createBlueprint(l7);
  for (let x = -6; x < 6; x += 2) {
    placeMember(weakBp, l7, x, 0, x + 2, 0, 'deck');
  }
  const weakRun = runToCompletion(weakBp, l7, 16);
  assert.equal(weakRun.sim.status, 'failed', 'Unbraced deck across 12m canyon collapses under logging truck');
  assert(weakRun.sim.brokenCount > 0, 'Unbraced deck snaps members');

  // Procedural contracts generate valid bridge and building commissions
  for (let s = 1; s <= 12; s++) {
    const c = generateContractLevel(10000 + s * 97, 16);
    assert(c.budget > 1000);
    assert(c.anchors.length >= 2);
    assert(['bridge', 'house', 'tower'].includes(c.kind));
  }
});

test('free-play sandbox supports custom foundation pins, auto-room detection, unbreakable mode, and live spawners', () => {
  const meadow = SANDBOX_PRESETS.meadow;
  const bp = loadHintBlueprint({ ...meadow, hint: SANDBOX_TEMPLATES.meadow.spec });
  assert(bp.members.length >= 15);

  // Automatic 3D building room detection finds ground and upper chalet stories
  const autoRooms = detectAutoBuildingRooms(bp.joints, bp.members);
  assert(autoRooms.length >= 2, `Expected >=2 auto-detected rooms in Sandbox 2-story chalet, got ${autoRooms.length}`);

  // Place custom foundation anchor pin in mid-air
  const pinRes = toggleCustomAnchorAt(bp, meadow, -4.5, 3.0);
  assert.equal(pinRes.ok, true);
  assert.equal(pinRes.joint.fixed, true);

  // Live Sandbox simulation runs continuously and supports live vehicle & boulder spawning
  const sim = createSimulation(bp, meadow, { isSandbox: true, unbreakable: true });
  const v = spawnSandboxVehicle(sim, 'dumptruck');
  const rk = spawnSandboxBoulder(sim, 0, 8.5);
  assert(v && rk);
  for (let i = 0; i < 600; i++) stepSimulation(sim, FIXED_DT);
  assert.equal(sim.status, 'running', 'Free-Play Sandbox runs continuously until user stops');
  assert.equal(sim.brokenCount, 0, 'Unbreakable God Mode prevents beam fractures under boulder drop');
});

test('all 3 Controlled Demolition commissions fail untouched and achieve 3-Star mastery with timed bolts & winches', () => {
  assert.equal(DEMOLITION_LEVELS.length, 3);
  for (const dl of DEMOLITION_LEVELS) {
    const untouched = createBlueprint(dl);
    const untouchedRun = runToCompletion(untouched, dl, 10);
    assert.equal(untouchedRun.sim.status, 'failed', `${dl.title} must fail when untouched`);

    const hintBp = loadHintBlueprint(dl);
    const { sim, outcome } = runToCompletion(hintBp, dl, 10);
    assert.equal(sim.status, 'won', `${dl.title} failed: ${sim.failReason}`);
    assert.equal(outcome.stars, 3, `${dl.title} expected 3 stars, got ${outcome.stars} (cost=${outcome.cost}/${dl.budget})`);
    assert(sim.history.length >= 10, 'Black-box recorder captures timeline frames');
    const replayMid = buildReplayRenderState(sim, Math.floor(sim.history.length / 2));
    assert.equal(replayMid.isReplay, true);
  }
});

test('smart CAD Curve, Auto-Truss, Stack Selection, Static X-Ray, Gadgets, Live Tug & Blueprint Stamp codes round-trip cleanly', () => {
  const gorge = SANDBOX_PRESETS.gorge;
  const bp = createBlueprint(gorge);

  // 1. Auto-Truss spans across gorge
  const tr = placeAutoTruss(bp, gorge, -6, 0, 6, 0, 1.5, 'steel', 'concrete');
  assert.equal(tr.ok, true);
  assert(bp.members.length >= 15, 'Auto-Truss builds complete triangulated bridge');

  // 2. Parabolic suspension cable curve auto-attaches hangers to deck below!
  const cv = placeCurveSpan(bp, gorge, -6, 3.8, 6, 3.8, -1.6, 'cable');
  assert.equal(cv.ok, true);
  assert(cv.count >= 8, 'Parabolic cable places main span + vertical hangers');

  // 3. Static Force-Flow X-Ray computes compression/tension flow without mutating blueprint
  const xray = computeStaticPreview(bp, gorge);
  assert(xray.memberFlows.size >= 15);

  // 4. Box-Select & Stack Story duplication on Meadow
  const meadow = SANDBOX_PRESETS.meadow;
  const houseBp = createBlueprint(meadow);
  placeAutoTruss(houseBp, meadow, -2.5, 0, 2.5, 0, 2.0, 'wood', 'deck');
  const selIds = findJointsInBox(houseBp, -3, -0.2, 3, 2.2);
  const dup = duplicateSelection(houseBp, meadow, selIds, 0, 2.0, { connectPillars: true, pillarMat: 'wood' });
  assert.equal(dup.ok, true);

  // 5. Cycle Gadgets (Winch, Counterweight, Explosive Bolt) & Stamp Share round-trip
  const memId = houseBp.members[0].id;
  const g1 = cycleMemberGadget(houseBp, memId, meadow, false);
  assert(g1 && g1.kind !== 'none');

  const stamp = encodeBlueprintStamp(houseBp, 'meadow');
  assert(stamp.startsWith('KS1.'));
  const decoded = decodeBlueprintStamp(stamp, meadow, null);
  assert.equal(decoded.ok, true);
  assert.equal(decoded.blueprint.members.length, houseBp.members.length);

  // 6. Manual detonation & Live Tug during Sandbox physics
  // Arm an explosive bolt (`hydro > 0`) on a rigid strut and detonate manually
  houseBp.members[0].hydro = 30;
  const sim = createSimulation(houseBp, meadow, { isSandbox: true });
  const tugged = applyLiveTug(sim, 0, 2.0);
  assert(tugged !== null, 'Live physical tug grabs nearest free joint');
  const fired = triggerManualDetonation(sim);
  assert.equal(fired >= 1, true, 'Manual detonation severs armed separation bolts');
});

test('physics realism & fairness: wind subdivision invariance, boulder shock, seismic dampers, cliff walls & determinism', () => {
  // 1. Wind drag is length-proportional (subdividing a beam never penalizes players with extra wind force!)
  const windPlot = {
    ...SANDBOX_PRESETS.meadow,
    hazards: { wind: { vx: 24, gust: 0, label: 'Steady Gale' }, snow: null, quake: null, boulders: [] },
  };
  const bpSingle = createBlueprint(windPlot);
  placeMember(bpSingle, windPlot, -2.5, 0, -2.5, 2.4, 'steel');
  placeMember(bpSingle, windPlot, 0, 0, -2.5, 2.4, 'steel');

  const bpSubdiv = createBlueprint(windPlot);
  placeMember(bpSubdiv, windPlot, -2.5, 0, -2.5, 1.2, 'steel');
  placeMember(bpSubdiv, windPlot, -2.5, 1.2, -2.5, 2.4, 'steel');
  placeMember(bpSubdiv, windPlot, 0, 0, -2.5, 2.4, 'steel');
  placeMember(bpSubdiv, windPlot, 0, 0, -2.5, 1.2, 'cable');

  const simSingle = createSimulation(bpSingle, windPlot, { isSandbox: true });
  const simSubdiv = createSimulation(bpSubdiv, windPlot, { isSandbox: true });
  stepSimulation(simSingle, FIXED_DT);
  stepSimulation(simSubdiv, FIXED_DT);
  assert(
    simSubdiv.peakStress <= simSingle.peakStress * 1.12 + 0.02,
    `Subdivided braced column should not suffer inflated wind drag (${simSubdiv.peakStress} vs ${simSingle.peakStress})`
  );

  // 2. Rockslide boulders shatter flimsy wood rafters on L10 while Reinforced Concrete earns 3 Stars
  const l10 = CAMPAIGN_LEVELS[9];
  const l10Wood = loadHintBlueprint(l10);
  for (const m of l10Wood.members) {
    if (m.mat === 'concrete') m.mat = 'wood';
  }
  const woodBoulderRun = runToCompletion(l10Wood, l10, 10);
  assert.equal(woodBoulderRun.sim.status, 'failed', 'Flimsy wood deflector fails under 115 kg cliff boulders');
  assert(woodBoulderRun.sim.brokenCount >= 1, 'Boulder impact fractures thin wood beams');

  // 3. Seismic Shock Dampers outperform rigid steel in Richter 7.8 earthquake (L13)
  const l13 = CAMPAIGN_LEVELS[12];
  const dampedRun = runToCompletion(loadHintBlueprint(l13), l13, 12);
  const l13Rigid = loadHintBlueprint(l13);
  for (const m of l13Rigid.members) {
    if (m.mat === 'damper') m.mat = 'steel';
  }
  const rigidRun = runToCompletion(l13Rigid, l13, 12);
  assert(
    dampedRun.sim.peakStress < rigidRun.sim.peakStress,
    `Shock Dampers reduce seismic peak stress (${dampedRun.sim.peakStress.toFixed(3)} < ${rigidRun.sim.peakStress.toFixed(3)})`
  );

  // 4. Vehicle falling into a canyon cliff wall cannot ghost underground to reach targetX
  const l1 = CAMPAIGN_LEVELS[0];
  const l1Gap = loadHintBlueprint(l1);
  l1Gap.members = l1Gap.members.filter(m => !(m.mat === 'deck' && m.b === 4));
  const gapRun = runToCompletion(l1Gap, l1, 12);
  assert.equal(gapRun.sim.status, 'failed', 'Missing final deck bay crashes vehicle instead of ghosting through cliff');
  assert.equal(gapRun.sim.vehicles[0].finished, false);

  // 5. Sandbox Manual Hydraulic Override unlatches Split-Hinge drawbridges cleanly
  const canal = SANDBOX_PRESETS.canal;
  const canalBp = loadHintBlueprint({ ...canal, hint: SANDBOX_TEMPLATES.canal.spec });
  const canalSim = createSimulation(canalBp, canal, { isSandbox: true });
  canalSim.manualActuator = 1.0;
  for (let i = 0; i < 90; i++) stepSimulation(canalSim, FIXED_DT);
  assert.equal(canalSim.splitPairs[0].latched, false, 'Manual actuator override unlatches split drawbridge hinge');
  const leftTipY = canalSim.splitPairs[0].left.y;
  assert(leftTipY > 0.6, `Drawbridge leaf lifts upward under manual override (got y=${leftTipY.toFixed(2)})`);

  // 6. Exact Liang-Barsky No-Build corner clipping & deterministic simulation parity
  const l14 = CAMPAIGN_LEVELS[13];
  const blocked = placeMember(createBlueprint(l14), l14, -1.5, 1.0, 1.5, 1.0, 'cable');
  assert.equal(blocked.ok, false, 'Cable crossing No-Build Chasm is rejected');

  const detA = runToCompletion(loadHintBlueprint(l14), l14, 10);
  const detB = runToCompletion(loadHintBlueprint(l14), l14, 10);
  assert.equal(detA.sim.peakStress, detB.sim.peakStress, 'Simulation peakStress is 100% deterministic');
  assert.equal(detA.sim.vehicles[0].x, detB.sim.vehicles[0].x, 'Vehicle trajectory is 100% deterministic');

  // 7. Procedural contracts are genuinely 3-Star solvable within calibrated budgets
  const bridgeContract = generateContractLevel(20000 + 4 * 131, 18);
  const bcBp = createBlueprint(bridgeContract);
  const aL = bridgeContract.anchors[0].x;
  const aR = bridgeContract.anchors[1].x;
  placeAutoTruss(bcBp, bridgeContract, aL, 0, aR, 0, 2.0, 'steel', 'concrete');
  if (bridgeContract.anchors.some(a => a.y > 2)) {
    placeMember(bcBp, bridgeContract, aL, 3.5, aL + 4, 0, 'cable', { mirror: true });
    placeMember(bcBp, bridgeContract, aL, 3.5, aL + 2, 0, 'cable', { mirror: true });
  }
  const bcRun = runToCompletion(bcBp, bridgeContract, 20);
  assert.equal(bcRun.sim.status, 'won');
  assert.equal(bcRun.outcome.stars, 3, 'Calibrated procedural bridge contract achieves 3 Stars');
});
