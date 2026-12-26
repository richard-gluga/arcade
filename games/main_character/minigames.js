// Main Character — 3 Kawaii Embedded Mini-Games:
// 1. FeedCraft: Visual Social Media Post Composer, Verification Tiers & Interactive Comment Clapback
// 2. Mirror Check: Chibi Clique Runway Judge Stage (Live Emoji Reactions + Hairstyles + 25 Garments)
// 3. Notification Storm: Kawaii Fever Mode, Boba Power-Ups & Doomscroll Skull Hazards

import {
  garmentBit,
  OUTFIT_KEYS,
  HAIR_STYLE_COUNT,
  MAX_ACADEMIC,
  MAX_ACTIONS,
  MAX_TICKETS,
} from './progress.js';
import {
  WARDROBE,
  DRESS_OCCASIONS,
  TRENDS,
  FEED_SUBJECTS,
  FEED_FILTERS,
  FEED_TONES,
  NPC_BY_KEY,
} from './data.js';
import {
  clamp,
  seededRand,
  streakMultiplier,
  evaluateOutfit,
  isNpcMet,
  addMoney,
  addFollowers,
  applyStatDeltas,
  applyNpcDeltas,
  checkEraQuests,
  computeLifeScore,
  advanceTurnAndCheckYear,
} from './engine.js';

// ============================================================================
// 1. FEEDCRAFT — SOCIAL MEDIA POSTING & COMMENT CLAPBACK MINI-GAME
// ============================================================================

export function calculateTimingMultiplier(markerPos) {
  const dist = Math.abs(markerPos - 0.68);
  if (dist <= 0.09) return { mult: 1.5, grade: '★ PERFECT FYP WAVE (1.50×)' };
  if (dist <= 0.19) return { mult: 1.22, grade: '🔥 PRIME TRAFFIC (1.22×)' };
  if (dist <= 0.33) return { mult: 1.0, grade: '✨ STEADY REACH (1.00×)' };
  return { mult: 0.82, grade: '😴 3AM DEAD FEED (0.82×)' };
}

export function publishSocialPost(
  run,
  { subjectId = 'fitcheck', filterId = 'golden', toneId = 'minimal', timingPos = 0.68 } = {}
) {
  if (!run || run.age < 11) {
    return { ok: false, message: 'Social feed unlocks at age 11.' };
  }
  if (run.dilemma > 0) {
    return { ok: false, message: 'Resolve your life dilemma first.' };
  }

  const subject = FEED_SUBJECTS.find(s => s.id === subjectId) || FEED_SUBJECTS[0];
  const filter = FEED_FILTERS.find(f => f.id === filterId) || FEED_FILTERS[0];
  const tone = FEED_TONES.find(t => t.id === toneId) || FEED_TONES[0];
  const trend = TRENDS[run.trend] || TRENDS[0];
  const timing = calculateTimingMultiplier(timingPos);
  const outfitEval = evaluateOutfit(run.outfit);
  const auraMult = streakMultiplier(run);

  let quality = 34;
  if (subject.id === 'fitcheck') {
    quality += outfitEval.fashion * 0.5 + run.stats.looks * 0.32;
  } else if (subject.id === 'aesthetic') {
    quality += run.stats.looks * 0.36 + run.stats.conformity * 0.25 + run.housingTier * 7;
  } else if (subject.id === 'study') {
    quality += run.stats.intelligence * 0.46 + Math.min(30, run.academic * 0.12);
  } else if (subject.id === 'friends') {
    quality += run.stats.socials * 0.46 + run.stats.happiness * 0.25;
  } else if (subject.id === 'realtalk') {
    quality += (100 - run.stats.conformity) * 0.48 + run.stats.intelligence * 0.22;
  } else if (subject.id === 'drama') {
    const roll = seededRand(run.seed, run.age * 53 + run.postsCount * 11 + 7);
    quality += roll > 0.35 ? 64 : 14;
    // Spicy hot-takes add +1 Digital Footprint!
    const fp = Math.min(15, (run.footprint & 15) + 1);
    run.footprint = (run.footprint & 16) | fp;
  }

  let trendMult = 1.0;
  const reasons = [];
  if (trend.bestSubject === subject.id) {
    trendMult += 0.5;
    reasons.push(`Nailed ${trend.badge}`);
  } else if (trend.saturatedSubject === subject.id) {
    trendMult -= 0.32;
    reasons.push('Topic oversaturated on FYP');
  }
  if (trend.bestFilter === filter.id) {
    trendMult += 0.22;
    reasons.push(`${filter.label} aesthetic boosted`);
  }
  if (trend.bestTone === tone.id) {
    trendMult += 0.24;
    reasons.push('Caption popped off');
  }
  if (trend.id === 1 && (filter.id === 'neon' || tone.id === 'flex')) {
    trendMult -= 0.26;
    reasons.push('Commenters called out try-hard flex');
  }

  const audienceBase = 95 + Math.pow(Math.max(12, run.followers), 0.8) * 1.4 + run.age * 6;
  const engagementScore = clamp(quality * trendMult * timing.mult, 12, 230);

  const likes = Math.max(4, Math.round(((audienceBase * engagementScore) / 52) * auraMult));
  const commentsCount = Math.max(1, Math.round(likes * (subject.id === 'drama' ? 0.2 : 0.09)));
  const shares = Math.max(0, Math.round(likes * (engagementScore >= 115 ? 0.15 : 0.04)));

  let verdict = 'solid';
  if (engagementScore >= 122) verdict = 'viral';
  else if (engagementScore >= 80) verdict = 'solid';
  else if (engagementScore >= 46) verdict = 'mid';
  else verdict = 'flop';

  let followerDelta = 0;
  let happyDelta = 0;
  let socialsDelta = 0;
  let bonusTicket = 0;

  if (verdict === 'viral') {
    followerDelta = Math.max(280, Math.round(likes * 0.44));
    happyDelta = 10;
    socialsDelta = 8;
    // Going viral awards a Free Gacha Capsule Ticket!
    run.tickets = clamp(run.tickets + 1, 0, MAX_TICKETS);
    bonusTicket = 1;
  } else if (verdict === 'solid') {
    followerDelta = Math.max(85, Math.round(likes * 0.24));
    happyDelta = 5;
    socialsDelta = 4;
  } else if (verdict === 'mid') {
    followerDelta = Math.max(15, Math.round(likes * 0.08));
    happyDelta = -2;
    socialsDelta = 1;
  } else {
    followerDelta = -Math.min(Math.floor(run.followers * 0.08), 180);
    happyDelta = -8;
    socialsDelta = -5;
  }

  const conformityDelta = clamp(
    Math.round((subject.conformity + filter.conformity + tone.conformity) / 2),
    -12,
    14
  );

  let sponsorCash = 0;
  if (run.followers >= 2_500 && (verdict === 'viral' || verdict === 'solid')) {
    sponsorCash = Math.min(9_500, Math.round(Math.sqrt(run.followers) * (verdict === 'viral' ? 15 : 6.5)));
    addMoney(run, sponsorCash);
  }

  const npcDeltas = {};
  if (conformityDelta >= 6) {
    npcDeltas.chloe = verdict === 'flop' ? -4 : 7;
    npcDeltas.maya = -3;
  } else if (conformityDelta <= -4) {
    npcDeltas.maya = 8;
    npcDeltas.chloe = verdict === 'viral' ? 4 : -3;
  }
  if (subject.id === 'study') npcDeltas.dev = 6;
  if (subject.id === 'friends') {
    npcDeltas.maya = (npcDeltas.maya || 0) + 5;
    npcDeltas.partner = 6;
  }

  applyStatDeltas(run, {
    happiness: happyDelta,
    socials: socialsDelta,
    conformity: conformityDelta,
    looks: subject.id === 'fitcheck' && verdict !== 'flop' ? 3 : 0,
    health: -1,
  });
  applyNpcDeltas(run, npcDeltas);
  addFollowers(run, followerDelta);

  run.postsCount = clamp(run.postsCount + 1, 0, MAX_ACTIONS);
  const comments = buildFeedComments(run, { subject, verdict, outfitEval, conformityDelta });
  const turnOutcome = advanceTurnAndCheckYear(run, verdict === 'viral' ? 750 : 200);

  return {
    ok: true,
    verdict,
    subject,
    filter,
    tone,
    timing,
    likes,
    commentsCount,
    shares,
    followerDelta,
    sponsorCash,
    bonusTicket,
    happyDelta,
    socialsDelta,
    conformityDelta,
    reasons,
    comments,
    ...turnOutcome,
  };
}

// Optional interactive Comment Section bonus choice right after publishing!
export function interactWithTopComment(run, tactic = 'pin') {
  if (!run) return { ok: false };
  if (tactic === 'pin') {
    applyStatDeltas(run, { happiness: 3, socials: 3 });
    addFollowers(run, 45);
    run.score = computeLifeScore(run, 90);
    return { ok: true, note: '📌 Pinned wholesome mutual comment! +45 Followers & +3 Happy' };
  }
  if (tactic === 'clapback') {
    const roll = seededRand(run.seed, run.postsCount * 23 + run.age * 7);
    const fp = Math.min(15, (run.footprint & 15) + 1);
    run.footprint = (run.footprint & 16) | fp;
    if (roll >= 0.42) {
      const surge = Math.max(160, Math.round(80 + Math.sqrt(run.followers) * 6));
      addFollowers(run, surge);
      applyStatDeltas(run, { happiness: 4, conformity: -3 });
      run.score = computeLifeScore(run, 240);
      return { ok: true, note: `🔥 Witty Clapback ratio'd the hater! +${surge.toLocaleString('en')} Followers!` };
    }
    applyStatDeltas(run, { happiness: -4, socials: -2 });
    return { ok: true, note: '💀 Reply war got messy (+1 Digital Footprint, −4 Happy)!' };
  }
  // 'mute'
  applyStatDeltas(run, { happiness: 4, health: 2, conformity: -4 });
  checkEraQuests(run);
  return { ok: true, note: '🧘 Blocked troll & protected your peace (+4 Happy, +2 Health)!' };
}

function buildFeedComments(run, { subject, verdict, outfitEval, conformityDelta }) {
  const list = [];
  if (isNpcMet(run, 'chloe')) {
    if (verdict === 'viral' || (subject.id === 'fitcheck' && outfitEval.fashion >= 72)) {
      list.push({ handle: '@chloe.xo', npcKey: 'chloe', color: '#ec4899', text: 'WAIT THIS ATE SO HARD 🔥✨ reposting to my story rn!!' });
    } else if (verdict === 'flop') {
      list.push({ handle: '@chloe.xo', npcKey: 'chloe', color: '#ec4899', text: 'bestie archive this before the gc screenshots 💀' });
    }
  }
  if (isNpcMet(run, 'maya')) {
    if (conformityDelta <= -3) {
      list.push({ handle: '@maya.doodles', npcKey: 'maya', color: '#10b981', text: 'actual real human energy on my feed 🥹💚 Ily!!' });
    } else if (conformityDelta >= 8) {
      list.push({ handle: '@maya.doodles', npcKey: 'maya', color: '#10b981', text: 'blink twice if the influencer algorithm hijacked ur brain lol' });
    }
  }
  if (isNpcMet(run, 'partner') && verdict !== 'flop') {
    list.push({ handle: '@alex.offline', npcKey: 'partner', color: '#a855f7', text: 'how do u look this good literally every day 😳💖' });
  }
  if (list.length < 3) {
    if (verdict === 'viral') {
      list.push({ handle: '@fyp.radar', npcKey: null, color: '#f59e0b', text: 'claiming my early ticket before 500k likes!! 🚀✨' });
    } else {
      list.push({ handle: '@hater9941', npcKey: null, color: '#94a3b8', text: 'mid + nobody asked + touch grass 😬' });
    }
  }
  return list.slice(0, 3);
}

// ============================================================================
// 2. MIRROR CHECK — CHIBI CLIQUE RUNWAY JUDGES & DRESS-UP STUDIO
// ============================================================================

export function occasionsForAge(age) {
  const valid = DRESS_OCCASIONS.filter(o => age >= o.minAge && age <= o.maxAge);
  return valid.length ? valid : [DRESS_OCCASIONS[0]];
}

export function draftCheckoutCost(run, draftOutfit) {
  if (!run || !draftOutfit) return { cost: 0, unownedBits: 0, itemsToBuy: [] };
  let cost = 0;
  let unownedBits = 0;
  const itemsToBuy = [];
  for (const slot of OUTFIT_KEYS) {
    const idx = draftOutfit[slot] ?? 0;
    const item = WARDROBE[slot]?.[idx];
    if (!item) continue;
    const bit = garmentBit(slot, idx);
    if ((run.ownedClothes & bit) === 0) {
      cost += item.price;
      unownedBits |= bit;
      itemsToBuy.push(item);
    }
  }
  return { cost, unownedBits, itemsToBuy };
}

// Live Chibi Judge Preview Bubbles while trying on outfits!
export function previewJudgeReactions(run, occasionId, draftOutfit) {
  if (!run) return [];
  const occasion = DRESS_OCCASIONS.find(o => o.id === occasionId) || occasionsForAge(run.age)[0];
  const fit = evaluateOutfit(draftOutfit || run.outfit);
  const judges = [];

  for (const npcKey of occasion.attendees) {
    if (!isNpcMet(run, npcKey)) continue;
    const npc = NPC_BY_KEY[npcKey];
    let delta = 0;
    let emoji = '🙂';
    let mood = 'neutral';
    let line = '';

    if (npcKey === 'chloe') {
      if (fit.fashion >= 76) {
        delta = 14; emoji = '😍'; mood = 'love';
        line = '“STOP—this fit is ICONIC!! Sit with us 🔥✨”';
      } else if (fit.fashion >= 56) {
        delta = 4; emoji = '💅'; mood = 'happy';
        line = '“Cute! At least it’s not frog clogs.”';
      } else {
        delta = -16; emoji = '💀'; mood = 'ick';
        line = '“Wearing THAT in public?! Walk 5 steps behind me 💀”';
      }
    } else if (npcKey === 'maya') {
      if (fit.comfort >= 74 && fit.conformityShift <= 4) {
        delta = 12; emoji = '🥹'; mood = 'love';
        line = '“Cozy AND 100% authentically you!! Obsessed 💚”';
      } else if (fit.comfort < 34) {
        delta = -6; emoji = '😬'; mood = 'ick';
        line = '“Fierce, sure, but you look like you can’t breathe…”';
      } else {
        delta = 5; emoji = '😊'; mood = 'happy';
        line = '“Super cute vibe! Ready to grab boba?”';
      }
    } else if (npcKey === 'dev') {
      if (fit.comfort >= 65 && fit.smart >= 48) {
        delta = 10; emoji = '⚡'; mood = 'love';
        line = '“Clean, comfy, locked-in energy!”';
      } else if (fit.comfort < 38) {
        delta = -3; emoji = '🤨'; mood = 'ick';
        line = '“Four hours in stiff clothes? RIP focus.”';
      } else {
        delta = 4; emoji = '👍'; mood = 'happy';
        line = '“Solid fit! Saved you a desk.”';
      }
    } else if (npcKey === 'sloane') {
      if (fit.smart >= 80 && fit.fashion >= 74) {
        delta = 14; emoji = '🥂'; mood = 'love';
        line = '“Star executive presence. Meet the directors!”';
      } else if (fit.smart < 45) {
        delta = -13; emoji = '😒'; mood = 'ick';
        line = '“Laundry-day sweats at a mixer? Bold mistake.”';
      } else {
        delta = 4; emoji = '👌'; mood = 'happy';
        line = '“Polished enough. Keep leveling up.”';
      }
    } else if (npcKey === 'partner') {
      if (fit.fashion >= 68 && fit.comfort >= 45) {
        delta = 12; emoji = '💖'; mood = 'love';
        line = '“Whoa… heart literally skipped a beat ✨”';
      } else if (fit.fashion >= 82) {
        delta = 9; emoji = '😳'; mood = 'love';
        line = '“Stunning!! Tell me when your feet hurt tho.”';
      } else {
        delta = 5; emoji = '🥰'; mood = 'happy';
        line = '“Cutest person in the room either way!”';
      }
    }

    judges.push({
      npcKey,
      name: npc.name,
      role: npc.role,
      color: npc.avatarColor,
      delta,
      emoji,
      mood,
      line,
    });
  }
  return judges;
}

export function stepOutInOutfit(run, occasionId, draftOutfit, draftHairStyle = run?.hairStyle) {
  if (!run || run.age < 5) {
    return { ok: false, message: 'Independent dress-up unlocks at age 5.' };
  }
  if (run.dilemma > 0) {
    return { ok: false, message: 'Resolve your life dilemma first.' };
  }

  const occasion = DRESS_OCCASIONS.find(o => o.id === occasionId) || occasionsForAge(run.age)[0];
  for (const slot of OUTFIT_KEYS) {
    const idx = draftOutfit?.[slot] ?? 0;
    const item = WARDROBE[slot]?.[idx];
    if (!item || run.age < item.minAge) {
      return { ok: false, message: 'Selected garment is not unlocked for your age yet.' };
    }
  }

  const checkout = draftCheckoutCost(run, draftOutfit);
  if (checkout.cost > run.money && run.mode !== 'sandbox') {
    return { ok: false, message: `Need $${checkout.cost} to buy the new pieces in this look.` };
  }

  if (checkout.cost > 0) {
    addMoney(run, -Math.min(run.money, checkout.cost));
  }
  run.ownedClothes |= checkout.unownedBits;
  run.outfit = {
    head: draftOutfit.head,
    top: draftOutfit.top,
    bottom: draftOutfit.bottom,
    shoes: draftOutfit.shoes,
  };
  if (Number.isInteger(draftHairStyle) && draftHairStyle >= 0 && draftHairStyle < HAIR_STYLE_COUNT) {
    run.hairStyle = draftHairStyle;
  }

  const fit = evaluateOutfit(run.outfit);
  const judgeList = previewJudgeReactions(run, occasion.id, run.outfit);
  const reactions = [];
  const npcDeltas = {};

  for (const j of judgeList) {
    npcDeltas[j.npcKey] = j.delta;
    const nextBond = clamp((run.npcs[j.npcKey] || 50) + j.delta, 0, 100);
    reactions.push({
      ...j,
      broken: j.delta <= -10 && nextBond < 32,
      thrilled: j.delta >= 10,
    });
  }

  let healthDelta = 0;
  let happyDelta = 0;
  let looksDelta = 0;
  let socialsDelta = 0;

  if (fit.comfort >= 78) {
    healthDelta += 5;
    happyDelta += 6;
  } else if (fit.comfort < 36) {
    healthDelta -= 6;
    happyDelta -= 5;
  } else {
    happyDelta += 2;
  }

  if (fit.fashion >= occasion.targetFashion) {
    looksDelta += fit.synergy ? 8 : 6;
    socialsDelta += 6;
    happyDelta += 3;
  } else if (fit.fashion < occasion.targetFashion - 24) {
    socialsDelta -= 6;
    looksDelta -= 2;
  } else {
    looksDelta += 2;
    socialsDelta += 2;
  }

  const sweetSpot = fit.fashion >= occasion.targetFashion - 6 && fit.comfort >= occasion.targetComfort - 6;
  if (sweetSpot) {
    happyDelta += 4;
    socialsDelta += 3;
  }

  const conformityDelta = clamp(Math.round(fit.conformityShift * 0.45), -10, 12);

  applyStatDeltas(run, {
    happiness: happyDelta,
    health: healthDelta,
    looks: looksDelta,
    socials: socialsDelta,
    conformity: conformityDelta,
  });
  applyNpcDeltas(run, npcDeltas);

  if (fit.fashion >= 80 && run.age >= 11) {
    addFollowers(run, 100 + Math.round(fit.fashion * 2.2));
  }

  run.dressCount = clamp(run.dressCount + 1, 0, MAX_ACTIONS);
  const turnOutcome = advanceTurnAndCheckYear(run, sweetSpot ? 560 : 240);

  return {
    ok: true,
    occasion,
    fit,
    spent: checkout.cost,
    boughtCount: checkout.itemsToBuy.length,
    sweetSpot,
    healthDelta,
    happyDelta,
    looksDelta,
    socialsDelta,
    conformityDelta,
    reactions,
    ...turnOutcome,
  };
}

// ============================================================================
// 3. NOTIFICATION STORM — KAWAII FEVER, BOBA BOOSTS & DOOMSCROLL SKULLS
// ============================================================================

const FOCUS_PINGS = Object.freeze([
  { sender: 'Chloe (Squad GC)', key: 'chloe', text: '“OMG 19 unread—vote on Friday fits RIGHT NOW!! 🔥”' },
  { sender: 'Maya', key: 'maya', text: '“Boba truck outside for 10 mins!! Come wave?? 🧋💚”' },
  { sender: 'Alex', key: 'partner', text: '“Miss ur face 🥺 send a quick study selfie?”' },
  { sender: 'Viral Reel Chain', key: 'chloe', text: '“4 mutuals sent 14 reels · ‘WAIT FOR THE ENDING 💀’”' },
]);

export function createFocusSession(run) {
  const isAdult = (run?.age || 14) >= 19;
  return {
    duration: 15.0,
    elapsed: 0,
    finished: false,
    isAdult,
    combo: 1,
    bestCombo: 1,
    fever: false,
    bobaBonus: 0,
    orbsCaught: 0,
    orbsMissed: 0,
    pingsReplied: 0,
    pingsMuted: 0,
    nextOrbIn: 0.45,
    nextPingIn: 1.8,
    nextId: 3,
    orbs: [
      { id: 1, lane: 0, y: 0.22, speed: 0.32, kind: 'star', icon: '⭐', label: 'Star Insight' },
      { id: 2, lane: 1, y: 0.45, speed: 0.34, kind: 'boba', icon: '🧋', label: 'Matcha Boost!' },
    ],
    activePing: null,
  };
}

const ORB_TYPES = Object.freeze([
  { kind: 'star', icon: '⭐', label: 'Star Note' },
  { kind: 'spark', icon: '💡', label: 'Big Brain' },
  { kind: 'boba', icon: '🧋', label: 'Boba Boost!' },
  { kind: 'skull', icon: '💀', label: 'Doomscroll!' },
]);

export function stepFocusSession(session, dt) {
  if (!session || session.finished) return session;
  session.elapsed = Math.min(session.duration, session.elapsed + dt);

  session.nextOrbIn -= dt;
  if (session.nextOrbIn <= 0 && session.elapsed < session.duration - 0.7) {
    const lane = (session.nextId * 7 + Math.floor(session.elapsed * 5)) % 3;
    // Every 5th spawn is a Doomscroll Skull trap to dodge!
    const typeIdx = session.nextId % 5 === 0 ? 3 : session.nextId % 3;
    const t = ORB_TYPES[typeIdx];
    session.orbs.push({
      id: session.nextId++,
      lane,
      y: 0.08,
      speed: (t.kind === 'skull' ? 0.42 : 0.34) + Math.min(0.2, session.elapsed * 0.012),
      kind: t.kind,
      icon: t.icon,
      label: t.label,
    });
    session.nextOrbIn = Math.max(0.48, 0.9 - session.elapsed * 0.022);
  }

  for (let i = session.orbs.length - 1; i >= 0; i--) {
    const o = session.orbs[i];
    o.y += o.speed * dt;
    if (o.y >= 1.0) {
      session.orbs.splice(i, 1);
      if (o.kind !== 'skull') {
        session.orbsMissed += 1;
        session.combo = 1;
        session.fever = false;
      }
    }
  }

  if (session.activePing) {
    session.activePing.ttl -= dt;
    if (session.activePing.ttl <= 0) {
      session.pingsMuted += 1;
      session.activePing = null;
    }
  } else {
    session.nextPingIn -= dt;
    if (session.nextPingIn <= 0 && session.elapsed < session.duration - 1.4) {
      const template = FOCUS_PINGS[(session.pingsReplied + session.pingsMuted) % FOCUS_PINGS.length];
      session.activePing = {
        id: session.nextId++,
        ...template,
        ttl: 3.8,
      };
      session.nextPingIn = 3.2;
    }
  }

  if (session.elapsed >= session.duration) {
    session.finished = true;
    session.activePing = null;
  }
  return session;
}

export function catchFocusOrb(session, orbIdOrLane) {
  if (!session || session.finished) return false;
  let idx = session.orbs.findIndex(o => o.id === orbIdOrLane);
  if (idx === -1 && typeof orbIdOrLane === 'number' && orbIdOrLane >= 0 && orbIdOrLane <= 2) {
    // Keyboard lane press prefers non-skull good orbs in that lane!
    let bestY = -1;
    for (let i = 0; i < session.orbs.length; i++) {
      const o = session.orbs[i];
      if (o.lane === orbIdOrLane && o.kind !== 'skull' && o.y > bestY) {
        bestY = o.y;
        idx = i;
      }
    }
  }
  if (idx === -1) return false;
  const caught = session.orbs[idx];
  session.orbs.splice(idx, 1);

  if (caught.kind === 'skull') {
    session.combo = 1;
    session.fever = false;
    return 'skull';
  }

  const gain = session.fever ? 2 : 1;
  session.orbsCaught += gain;
  if (caught.kind === 'boba') {
    session.bobaBonus += 2;
    session.combo = Math.min(5, session.combo + 2);
  } else {
    session.combo = Math.min(5, session.combo + 1);
  }
  session.fever = session.combo >= 4;
  session.bestCombo = Math.max(session.bestCombo, session.combo);
  return caught.kind;
}

export function handleFocusPing(session, action) {
  if (!session || !session.activePing || session.finished) return null;
  const ping = session.activePing;
  session.activePing = null;
  if (action === 'reply') {
    session.pingsReplied += 1;
    session.combo = 1;
    session.fever = false;
    return { action: 'reply', ping };
  }
  session.pingsMuted += 1;
  session.combo = Math.min(5, session.combo + 1);
  session.fever = session.combo >= 4;
  session.bestCombo = Math.max(session.bestCombo, session.combo);
  return { action: 'mute', ping };
}

export function settleFocusSession(run, session) {
  if (!run || !session) return { ok: false, message: 'No focus session to settle.' };

  const mastery = session.orbsCaught * (1 + session.bestCombo * 0.25);
  const intelGain = clamp(3 + Math.floor(mastery * 0.36), 2, 13);
  const academicGain = clamp(14 + Math.floor(mastery * 1.45), 10, 56);
  const cashEarned = run.age >= 19 ? Math.round((190 + mastery * 38) * streakMultiplier(run)) : 0;

  const happyDelta = clamp(session.pingsReplied * 3 - session.pingsMuted * 3 - 1 + session.bobaBonus, -9, 9);
  const socialsDelta = clamp(session.pingsReplied * 3 - session.pingsMuted * 3, -8, 8);
  const conformityDelta = session.pingsMuted > session.pingsReplied ? -4 : 3;

  applyStatDeltas(run, {
    intelligence: intelGain,
    happiness: happyDelta,
    socials: socialsDelta,
    health: -1,
    conformity: conformityDelta,
  });

  const npcDeltas = { dev: 7, family: 4, sloane: 6 };
  if (session.pingsMuted > session.pingsReplied) {
    npcDeltas.chloe = -6;
    npcDeltas.partner = -4;
  } else if (session.pingsReplied > 0) {
    npcDeltas.chloe = 4;
    npcDeltas.maya = 5;
    npcDeltas.partner = 5;
  }
  applyNpcDeltas(run, npcDeltas);

  run.academic = clamp(run.academic + academicGain, 0, MAX_ACADEMIC);
  if (cashEarned > 0) addMoney(run, cashEarned);
  run.focusCount = clamp(run.focusCount + 1, 0, MAX_ACTIONS);

  const turnOutcome = advanceTurnAndCheckYear(run, Math.round(mastery * 24));
  return {
    ok: true,
    intelGain,
    academicGain,
    cashEarned,
    happyDelta,
    socialsDelta,
    orbsCaught: session.orbsCaught,
    bestCombo: session.bestCombo,
    pingsReplied: session.pingsReplied,
    pingsMuted: session.pingsMuted,
    ...turnOutcome,
  };
}
