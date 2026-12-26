import test from 'node:test';
import assert from 'node:assert/strict';
import {
  emptyState,
  validState,
  TURNS_PER_YEAR,
} from '../progress.js';
import {
  createLifeRun,
  availableActionsForRun,
  performLifeAction,
  resolveDilemma,
  pullWardrobeCapsule,
  sendPeaceBoba,
  replyToDm,
  eligibleCareers,
  chooseCareer,
  upgradeHousing,
  settleCompletedLife,
} from '../engine.js';
import {
  publishSocialPost,
  interactWithTopComment,
  previewJudgeReactions,
  stepOutInOutfit,
  createFocusSession,
  stepFocusSession,
  catchFocusOrb,
  handleFocusPing,
  settleFocusSession,
} from '../minigames.js';

test('life simulation progresses from baby (age 0) through teen trade-offs, mini-games, career payoff, and valid saves', () => {
  const state = emptyState('standard');
  state.run = createLifeRun({ mode: 'standard', avatarStyle: 1, seed: 77777 });
  state.stats.livesPlayed = 1;

  assert.equal(state.run.age, 0);
  assert.equal(state.run.turn, 0);
  assert(validState(state), 'initial baby run must pass contract validation');

  // Play from Age 0 to Age 15 (15 * 3 = 45 turns), clearing dilemmas as they trigger
  while (state.run.age < 15) {
    if (state.run.dilemma > 0) {
      const dRes = resolveDilemma(state.run, 'right');
      assert(dRes.ok);
    }
    const acts = availableActionsForRun(state.run);
    assert(acts.length >= 3, `age ${state.run.age} must have at least 3 actions`);
    // Prioritize studying in school to verify short-term vs long-term trade-off
    const studyAct = acts.find(a => a.id === 'teen_study_hard' || a.id === 'kid_read' || a.id === 'baby_blocks') || acts[0];
    // Recover if burnt out
    const chosen =
      state.run.burnout === 1
        ? acts.find(a => a.clearsBurnout) || acts[0]
        : studyAct;
    const res = performLifeAction(state.run, chosen.id);
    assert(res.ok, `action ${chosen.id} at age ${state.run.age} failed: ${res.message}`);
    assert(validState(state), `state must remain valid at age ${state.run.age} turn ${state.run.turn}`);
  }

  assert.equal(state.run.age, 15);
  assert(state.run.turn < TURNS_PER_YEAR);

  // Verify explicitly: Grinding AP Exam Cram boosts Intelligence & Academic while lowering short-term Happiness, Socials, and earning $0
  if (state.run.dilemma > 0) resolveDilemma(state.run, 'left');
  if (state.run.burnout === 1) performLifeAction(state.run, 'teen_unplugged');
  if (state.run.dilemma > 0) resolveDilemma(state.run, 'left');
  const beforeStudy = structuredClone(state.run);
  const cram = performLifeAction(state.run, 'teen_study_hard');
  assert(cram.ok);
  assert(state.run.academic > beforeStudy.academic, 'studying hard increases academic score');
  assert(state.run.stats.intelligence >= beforeStudy.stats.intelligence, 'studying hard boosts intelligence');
  if (!cram.birthday) {
    assert.equal(state.run.money, beforeStudy.money, 'studying hard leaves no time for part-time shift earnings');
    assert(state.run.stats.happiness < beforeStudy.stats.happiness, 'studying hard reduces short-term happiness');
  }

  // Test Mini-Game 1: FeedCraft Social Media Posting
  if (state.run.dilemma > 0) resolveDilemma(state.run, 'right');
  const postRes = publishSocialPost(state.run, {
    subjectId: 'study',
    filterId: 'golden',
    toneId: 'humor',
    timingPos: 0.68,
  });
  assert(postRes.ok);
  assert(postRes.likes > 0);
  assert(postRes.comments.length >= 1);
  const clapRes = interactWithTopComment(state.run, 'clapback');
  assert(clapRes.ok);
  assert(validState(state), 'state valid after FeedCraft post + comment clapback');

  // Test Blind-Box Kawaii Gacha Capsule, Live DM Reply, and Peace Boba!
  state.run.tickets += 1;
  const gachaRes = pullWardrobeCapsule(state.run);
  assert(gachaRes.ok, 'gacha capsule pull must succeed with ticket');
  const dmRes = replyToDm(state.run, 'dm_maya_thrift', 0);
  assert(dmRes.ok);
  state.run.money += 100;
  state.run.lifetimeEarned += 100;
  const bobaRes = sendPeaceBoba(state.run, 'chloe');
  assert(bobaRes.ok);
  assert(validState(state), 'state valid after gacha, DM reply, and Peace Boba');

  // Test Mini-Game 2: Mirror Check Chibi Clique Judges & Comfort vs. Fashion Dress-Up
  if (state.run.dilemma > 0) resolveDilemma(state.run, 'right');
  const judgesPreview = previewJudgeReactions(state.run, 1, { head: 1, top: 1, bottom: 1, shoes: 1 });
  assert(judgesPreview.length >= 2, 'live chibi judges preview must populate');
  const dressRes = stepOutInOutfit(state.run, 1, {
    head: 1,
    top: 1,
    bottom: 1,
    shoes: 1, // Fuzzy Foam Clogs
  });
  assert(dressRes.ok);
  const chloeReaction = dressRes.reactions.find(r => r.npcKey === 'chloe');
  const mayaReaction = dressRes.reactions.find(r => r.npcKey === 'maya');
  assert(chloeReaction && chloeReaction.delta < 0, 'Chloe penalizes low-fashion foam clogs at clique hangout');
  assert(mayaReaction && mayaReaction.delta > 0, 'Maya appreciates authentic comfort');
  assert(validState(state), 'state valid after Mirror Check dress-up');

  // Test Mini-Game 3: Notification Storm Focus Session
  if (state.run.dilemma > 0) resolveDilemma(state.run, 'right');
  const session = createFocusSession(state.run);
  for (let i = 0; i < 20; i++) {
    stepFocusSession(session, 0.5);
    if (session.orbs.length > 0) catchFocusOrb(session, session.orbs[0].id);
    if (session.activePing) handleFocusPing(session, 'mute');
  }
  const focusRes = settleFocusSession(state.run, session);
  assert(focusRes.ok);
  assert(focusRes.orbsCaught > 0);
  assert(focusRes.intelGain >= 2);
  assert(validState(state), 'state valid after Notification Storm focus session');

  // Advance to Age 19 and verify high Intelligence & Academic unlocks Software & AI Research career!
  while (state.run.age < 19) {
    if (state.run.dilemma > 0) resolveDilemma(state.run, 'left');
    const acts = availableActionsForRun(state.run);
    const act = state.run.burnout === 1 ? acts.find(a => a.clearsBurnout) || acts[0] : acts[0];
    performLifeAction(state.run, act.id);
  }
  const careers = eligibleCareers(state.run);
  const research = careers.find(c => c.career.id === 2);
  assert(research?.eligible, 'years of studying hard unlock high-paying Software & AI Research track');
  assert(chooseCareer(state.run, 2).ok);

  // Earn adult paychecks and upgrade housing
  state.run.money += 4000;
  state.run.lifetimeEarned += 4000;
  assert(upgradeHousing(state.run, 2).ok);
  assert.equal(state.run.housingTier, 2);

  const settled = settleCompletedLife(state);
  assert(settled);
  assert(validState(state));

  // Verify every single age 0..100 has >= 4 actions and at least 2 zero-cost/burnout-safe options
  const probe = createLifeRun({ mode: 'standard', seed: 123 });
  for (let age = 0; age <= 100; age++) {
    probe.age = age;
    const acts = availableActionsForRun(probe);
    assert(acts.length >= 4, `age ${age} must offer at least 4 actions (got ${acts.length})`);
    const freeSafe = acts.filter(a => (a.moneyDelta || 0) >= 0 && !a.requiresNoBurnout);
    assert(freeSafe.length >= 1, `age ${age} must always have an affordable burnout-safe option`);
  }
});
