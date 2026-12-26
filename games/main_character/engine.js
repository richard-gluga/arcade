// Main Character — Pure Modern Life Simulation Engine (Kawaii Edition: Aura Streaks, Era Quests, Gacha Capsules, DMs & Footprint)

import {
  MODES,
  STAT_KEYS,
  NPC_KEYS,
  OUTFIT_KEYS,
  STARTER_CLOTHES_MASK,
  TURNS_PER_YEAR,
  MAX_AGE,
  MAX_SCORE,
  MAX_FOLLOWERS,
  MAX_MONEY,
  MAX_ACADEMIC,
  MAX_CAREER_LEVEL,
  MAX_HOUSING_TIER,
  TREND_COUNT,
  AVATAR_STYLE_COUNT,
  HAIR_STYLE_COUNT,
  MAX_TICKETS,
  MAX_STREAK,
  MAX_FOOTPRINT,
  MAX_SEED,
  garmentBit,
  recordsFromState,
} from './progress.js';
import {
  LIFE_STAGES,
  stageForAge,
  NPCS,
  NPC_BY_KEY,
  WARDROBE,
  TRENDS,
  CAREERS,
  HOUSING_TIERS,
  LIFE_ACTIONS,
  DILEMMAS,
  ARCHETYPES,
  ERA_QUESTS,
  CHAOS_EVENTS,
  GROUP_CHAT_DMS,
  FOOTPRINT_DILEMMA,
} from './data.js';

export const CAPSULE_CASH_PRICE = 85;

export function clamp(v, min, max) {
  return Math.max(min, Math.min(max, Math.round(v)));
}

export function seededRand(seed, salt = 0) {
  let x = ((seed ^ (salt * 0x9e3779b9)) >>> 0) || 1;
  x ^= x << 13;
  x ^= x >>> 17;
  x ^= x << 5;
  return (x >>> 0) / 4294967296;
}

export function createLifeRun({
  mode = 'standard',
  avatarStyle = 1,
  hairStyle = 0,
  seed = Math.floor(Math.random() * 2_000_000_000) + 1,
} = {}) {
  const safeMode = MODES.includes(mode) ? mode : 'standard';
  const safeStyle = clamp(Number(avatarStyle) || 0, 0, AVATAR_STYLE_COUNT - 1);
  const safeHair = clamp(Number(hairStyle) || 0, 0, HAIR_STYLE_COUNT - 1);
  const safeSeed = clamp(Number(seed) || 424242, 1, MAX_SEED);
  const initialTrend = Math.floor(seededRand(safeSeed, 1) * TREND_COUNT) % TREND_COUNT;

  return {
    mode: safeMode,
    age: 0,
    turn: 0,
    seed: safeSeed,
    trend: initialTrend,
    avatarStyle: safeStyle,
    hairStyle: safeHair,
    stats: {
      happiness: 80,
      health: 86,
      intelligence: 24,
      looks: 54,
      socials: 56,
      conformity: 42,
    },
    money: safeMode === 'sandbox' ? 500 : 0,
    lifetimeEarned: 0,
    followers: 0,
    peakFollowers: 0,
    academic: 0,
    careerTrack: 0,
    careerLevel: 0,
    housingTier: 0,
    burnout: 0,
    streak: 1,
    tickets: 1, // Start with 1 free Blind-Box Capsule Ticket!
    questsClaimed: 0,
    footprint: 0,
    outfit: { head: 0, top: 0, bottom: 0, shoes: 0 },
    ownedClothes: STARTER_CLOTHES_MASK,
    npcs: {
      family: 88,
      maya: 52,
      chloe: 46,
      dev: 50,
      sloane: 45,
      partner: 50,
    },
    npcMet: 1,
    dilemma: 0,
    postsCount: 0,
    dressCount: 0,
    focusCount: 0,
    turnFlags: 0,
    score: 0,
  };
}

export function streakMultiplier(run) {
  if (!run) return 1.0;
  return Number((1 + Math.min(1.5, (run.streak || 0) * 0.1)).toFixed(2));
}

export function influencerBadge(followers) {
  if (followers >= 100_000) return { tier: 4, icon: '👑', label: 'Global It-Icon' };
  if (followers >= 25_000) return { tier: 3, icon: '💎', label: 'Main-Character Star' };
  if (followers >= 5_000) return { tier: 2, icon: '✓', label: 'Verified Creator' };
  if (followers >= 500) return { tier: 1, icon: '★', label: 'Micro-Mutual' };
  return { tier: 0, icon: '🌱', label: 'Newbie @' };
}

export function relationshipTier(bond) {
  if (bond < 25) return { label: 'Blocked 🚫', color: '#f43f5e' };
  if (bond < 50) return { label: 'Mutuals 👀', color: '#94a3b8' };
  if (bond < 75) return { label: 'Close Friend ✨', color: '#38bdf8' };
  if (bond < 90) return { label: 'Bestie / Crush 🫶', color: '#f472b6' };
  return { label: 'Ride-or-Die 💖', color: '#fbbf24' };
}

export function evaluateOutfit(outfit) {
  const head = WARDROBE.head[outfit?.head || 0] || WARDROBE.head[0];
  const top = WARDROBE.top[outfit?.top || 0] || WARDROBE.top[0];
  const bottom = WARDROBE.bottom[outfit?.bottom || 0] || WARDROBE.bottom[0];
  const shoes = WARDROBE.shoes[outfit?.shoes || 0] || WARDROBE.shoes[0];
  const pieces = [head, top, bottom, shoes];

  const weights = [0.16, 0.34, 0.26, 0.24];
  let comfort = 0;
  let fashion = 0;
  let smart = 0;
  let conformityShift = 0;
  const tagCounts = {};

  for (let i = 0; i < pieces.length; i++) {
    const p = pieces[i];
    const w = weights[i];
    comfort += p.comfort * w;
    fashion += p.fashion * w;
    smart += p.smart * w;
    conformityShift += p.conformity;
    tagCounts[p.tag] = (tagCounts[p.tag] || 0) + 1;
  }

  let dominantTag = top.tag;
  let maxTagCount = 0;
  for (const [tag, count] of Object.entries(tagCounts)) {
    if (count > maxTagCount) {
      maxTagCount = count;
      dominantTag = tag;
    }
  }

  const synergy = maxTagCount >= 3;
  if (synergy) {
    fashion += 8;
    smart += 5;
  }

  return {
    comfort: clamp(comfort, 0, 100),
    fashion: clamp(fashion, 0, 100),
    smart: clamp(smart, 0, 100),
    conformityShift: clamp(conformityShift, -25, 35),
    dominantTag,
    synergy,
    pieces,
  };
}

export function isNpcMet(run, key) {
  const npc = NPCS.find(n => n.key === key);
  if (!npc) return false;
  return (run.npcMet & npc.bit) !== 0;
}

export function metNpcs(run) {
  return NPCS.filter(n => (run.npcMet & n.bit) !== 0);
}

export function unlockedMinigames(run) {
  if (!run) return { dress: false, focus: false, feed: false };
  return {
    dress: run.age >= 5,
    focus: run.age >= 8,
    feed: run.age >= 11,
  };
}

export function availableActionsForRun(run) {
  if (!run) return [];
  return LIFE_ACTIONS.filter(a => run.age >= a.minAge && run.age <= a.maxAge);
}

export function activeQuestsForRun(run) {
  if (!run) return [];
  return ERA_QUESTS.filter(
    q => (run.questsClaimed & q.bit) === 0 && run.age >= q.minAge && run.age <= q.maxAge
  ).slice(0, 2);
}

export function checkEraQuests(run) {
  if (!run) return [];
  const completed = [];
  for (const q of ERA_QUESTS) {
    if ((run.questsClaimed & q.bit) !== 0) continue;
    if (run.age < q.minAge || run.age > q.maxAge + 3) continue;
    if (q.check(run)) {
      run.questsClaimed |= q.bit;
      run.tickets = clamp(run.tickets + q.rewardTickets, 0, MAX_TICKETS);
      run.score = clamp(run.score + q.bonusScore, 0, MAX_SCORE);
      completed.push(q);
    }
  }
  return completed;
}

// Blind-Box Kawaii Wardrobe Gacha Capsule!
export function pullWardrobeCapsule(run) {
  if (!run) return { ok: false, message: 'Start a life first!' };
  const useTicket = run.tickets > 0;
  if (!useTicket && run.money < CAPSULE_CASH_PRICE && run.mode !== 'sandbox') {
    return { ok: false, message: `Need 1 🎟️ Capsule Ticket or $${CAPSULE_CASH_PRICE}!` };
  }

  if (useTicket) {
    run.tickets = clamp(run.tickets - 1, 0, MAX_TICKETS);
  } else if (run.mode !== 'sandbox') {
    addMoney(run, -CAPSULE_CASH_PRICE);
  }

  const unowned = [];
  const allPool = [];
  for (const slot of OUTFIT_KEYS) {
    for (const item of WARDROBE[slot]) {
      if (item.index === 0) continue;
      allPool.push(item);
      const bit = garmentBit(slot, item.index);
      if ((run.ownedClothes & bit) === 0) {
        unowned.push(item);
      }
    }
  }

  const salt = run.age * 41 + run.turn * 13 + run.tickets * 7 + run.dressCount * 19 + 5;
  const roll = seededRand(run.seed, salt);

  if (unowned.length > 0) {
    // Prefer items close to current era while allowing lucky legendary pulls!
    const nearAge = unowned.filter(it => it.minAge <= run.age + 6);
    const pool = nearAge.length > 0 ? nearAge : unowned;
    const picked = pool[Math.floor(roll * pool.length) % pool.length];
    const bit = garmentBit(picked.slot, picked.index);
    run.ownedClothes |= bit;
    // Auto-equip if age-eligible!
    const autoEquipped = run.age >= picked.minAge;
    if (autoEquipped) {
      run.outfit[picked.slot] = picked.index;
    }
    applyStatDeltas(run, { happiness: 5, looks: picked.rarity * 2 });
    run.score = computeLifeScore(run, 300 * picked.rarity);
    return {
      ok: true,
      isNew: true,
      item: picked,
      autoEquipped,
      usedTicket: useTicket,
      message: `${'★'.repeat(picked.rarity || 1)} Pulled ${picked.name}!`,
    };
  }

  // Owned all 25 pieces! Award Style Jackpot!
  addMoney(run, 220);
  applyStatDeltas(run, { happiness: 6, looks: 3 });
  run.score = computeLifeScore(run, 800);
  const fallback = allPool[Math.floor(roll * allPool.length) % allPool.length];
  return {
    ok: true,
    isNew: false,
    item: fallback,
    autoEquipped: false,
    usedTicket: useTicket,
    message: `✨ Full Closet Jackpot! Converted dupe into +$220 & +800 Aura!`,
  };
}

export function sendPeaceBoba(run, npcKey) {
  if (!run || !isNpcMet(run, npcKey)) return { ok: false, message: 'Have not met them yet.' };
  const cost = 35;
  if (run.money < cost && run.mode !== 'sandbox') {
    return { ok: false, message: 'Need $35 for Brown-Sugar Peace Boba!' };
  }
  if (run.mode !== 'sandbox') addMoney(run, -cost);
  applyNpcDeltas(run, { [npcKey]: 16 });
  applyStatDeltas(run, { happiness: 3 });
  const npc = NPC_BY_KEY[npcKey];
  return {
    ok: true,
    npc,
    bond: run.npcs[npcKey],
    message: `🧋 Sent Brown-Sugar Peace Boba to ${npc.name} (+16♥)!`,
  };
}

export function rollIncomingDm(run) {
  if (!run || run.age < 7 || run.dilemma > 0) return null;
  const roll = seededRand(run.seed, run.age * 29 + run.turn * 11 + run.postsCount + 9);
  if (roll > 0.36) return null;
  const candidates = GROUP_CHAT_DMS.filter(d => run.age >= d.minAge && isNpcMet(run, d.npcKey));
  if (!candidates.length) return null;
  return candidates[Math.floor(roll * 97) % candidates.length];
}

export function replyToDm(run, dmId, replyIdx) {
  if (!run) return { ok: false };
  const dm = GROUP_CHAT_DMS.find(d => d.id === dmId);
  if (!dm) return { ok: false };
  const reply = dm.replies[replyIdx] || dm.replies[0];
  applyStatDeltas(run, reply.deltas || {});
  applyNpcDeltas(run, reply.npcs || {});
  if (reply.academic) run.academic = clamp(run.academic + reply.academic, 0, MAX_ACADEMIC);
  if (reply.money) addMoney(run, reply.money);
  const quests = checkEraQuests(run);
  run.score = computeLifeScore(run, 120);
  return {
    ok: true,
    emote: reply.emote || '✨',
    quests,
    message: `💬 Replied to ${NPC_BY_KEY[dm.npcKey]?.name}: ${reply.label}`,
  };
}

export function computeLifeScore(run, bonus = 0) {
  if (!run) return 0;
  const s = run.stats;
  const met = metNpcs(run);
  const avgBond = met.length
    ? met.reduce((sum, n) => sum + (run.npcs[n.key] || 0), 0) / met.length
    : 50;

  const statHarmony =
    s.happiness * 18 +
    s.health * 15 +
    s.intelligence * 16 +
    s.looks * 11 +
    s.socials * 15 +
    avgBond * 16;

  const authenticityBonus = s.conformity <= 40 && s.happiness >= 65 ? 950 : 0;
  const streakPts = (run.streak || 0) * 180;
  const agePts = run.age * 280;
  const academicPts = run.academic * 14;
  const careerPts = run.careerLevel * 1_400;
  const wealthPts = Math.floor(Math.sqrt(run.lifetimeEarned) * 28);
  const feedPts = Math.floor(Math.sqrt(run.peakFollowers) * 32);
  const activityPts = (run.postsCount + run.dressCount + run.focusCount) * 150;

  const raw =
    statHarmony +
    authenticityBonus +
    streakPts +
    agePts +
    academicPts +
    careerPts +
    wealthPts +
    feedPts +
    activityPts +
    bonus;

  const mult = run.mode === 'pressure' ? 1.25 : 1.0;
  return clamp(Math.max(run.score, Math.floor(raw * mult)), 0, MAX_SCORE);
}

export function addMoney(run, amount) {
  if (amount > 0) {
    run.money = clamp(run.money + amount, 0, MAX_MONEY);
    run.lifetimeEarned = clamp(run.lifetimeEarned + amount, 0, MAX_MONEY);
  } else if (amount < 0) {
    run.money = clamp(run.money + amount, 0, MAX_MONEY);
  }
}

export function addFollowers(run, delta) {
  run.followers = clamp(run.followers + delta, 0, MAX_FOLLOWERS);
  if (run.followers > run.peakFollowers) {
    run.peakFollowers = run.followers;
  }
}

export function applyStatDeltas(run, deltas = {}) {
  const mult = run.mode === 'pressure' ? 1.2 : 1.0;
  for (const k of STAT_KEYS) {
    if (!deltas[k]) continue;
    let d = deltas[k];
    if (d < 0 && k !== 'conformity') d = Math.round(d * mult);
    run.stats[k] = clamp(run.stats[k] + d, 0, 100);
  }
}

export function applyNpcDeltas(run, npcDeltas = {}) {
  for (const k of NPC_KEYS) {
    if (!npcDeltas[k] || !isNpcMet(run, k)) continue;
    run.npcs[k] = clamp(run.npcs[k] + npcDeltas[k], 0, 100);
  }
  const met = metNpcs(run);
  if (met.length > 0) {
    const avg = met.reduce((acc, n) => acc + run.npcs[n.key], 0) / met.length;
    run.stats.socials = clamp(run.stats.socials * 0.85 + avg * 0.15, 0, 100);
  }
}

export function annualCareerIncome(run) {
  if (run.age < 18) {
    return run.age >= 7 ? 24 + run.age * 2 : 0;
  }
  const career = CAREERS[run.careerTrack] || CAREERS[1];
  if (run.careerTrack === 0) return 120;

  const intelMult = 0.75 + (run.stats.intelligence / 100) * 0.95;
  const academicMult = 1 + Math.min(1.1, run.academic / 320);
  const levelMult = 1 + run.careerLevel * 0.34;
  const charmMult = 0.9 + (run.stats.looks + run.stats.socials) / 600;
  const auraBoost = 1 + Math.min(0.25, (run.streak || 0) * 0.02);

  let pay = career.basePay * intelMult * levelMult * charmMult * auraBoost;
  if (run.careerTrack === 2 || run.careerTrack === 5) {
    pay *= academicMult;
  }
  if (run.careerTrack === 3) {
    pay = 450 + Math.sqrt(run.followers) * 25 * charmMult * auraBoost;
  }

  const creatorSide = run.followers >= 1_500 && run.careerTrack !== 3
    ? Math.floor(Math.sqrt(run.followers) * 6)
    : 0;

  return Math.max(150, Math.round(pay + creatorSide));
}

export function eligibleCareers(run) {
  if (!run || run.age < 18) return [CAREERS[0]];
  return CAREERS.slice(1).map(c => {
    const ok =
      run.stats.intelligence >= c.minIntel &&
      run.academic >= c.minAcademic &&
      run.stats.looks >= c.minLooks &&
      run.followers >= c.minFollowers;
    const reasons = [];
    if (run.stats.intelligence < c.minIntel) reasons.push(`Intel ${c.minIntel}+`);
    if (run.academic < c.minAcademic) reasons.push(`Academic ${c.minAcademic}+`);
    if (run.stats.looks < c.minLooks) reasons.push(`Looks ${c.minLooks}+`);
    if (run.followers < c.minFollowers) reasons.push(`${c.minFollowers.toLocaleString('en')}+ Followers`);
    return { career: c, eligible: ok, missing: reasons.join(' · ') };
  });
}

export function chooseCareer(run, careerId) {
  if (!run || run.age < 18) return { ok: false, message: 'Careers unlock at age 18.' };
  const list = eligibleCareers(run);
  const entry = list.find(e => e.career.id === careerId);
  if (!entry) return { ok: false, message: 'Unknown career path.' };
  if (!entry.eligible && run.mode !== 'sandbox') {
    return { ok: false, message: `Requires ${entry.missing}.` };
  }
  const changed = run.careerTrack !== careerId;
  run.careerTrack = careerId;
  run.careerLevel = changed ? Math.max(1, Math.floor(run.careerLevel * 0.6)) : Math.max(1, run.careerLevel);
  run.score = computeLifeScore(run);
  return {
    ok: true,
    career: entry.career,
    message: `Joined ${entry.career.name} (Lv ${run.careerLevel})!`,
  };
}

export function upgradeHousing(run, tier) {
  if (!run || run.age < 18) return { ok: false, message: 'Independent housing starts at age 18.' };
  if (tier < 1 || tier > MAX_HOUSING_TIER) return { ok: false, message: 'Invalid residence tier.' };
  const info = HOUSING_TIERS[tier];
  if (tier === run.housingTier) return { ok: false, message: 'Already living here.' };
  if (tier > run.housingTier) {
    if (run.money < info.upgradeCost) {
      return { ok: false, message: `Need $${info.upgradeCost.toLocaleString('en')} move-in savings.` };
    }
    addMoney(run, -info.upgradeCost);
  }
  run.housingTier = tier;
  applyStatDeltas(run, { happiness: info.happyBonus, looks: tier >= 2 ? 2 : 0, conformity: tier >= 3 ? 4 : 0 });
  checkEraQuests(run);
  run.score = computeLifeScore(run);
  return { ok: true, housing: info, message: `Moved into ${info.name}!` };
}

export function advanceTurnAndCheckYear(run, bonusScore = 0) {
  const events = [];
  const prevStage = stageForAge(run.age);

  // Burnout & Aura Streak update!
  if (run.stats.happiness <= 16 && run.mode !== 'sandbox') {
    run.streak = 0;
    if (run.burnout === 0) {
      run.burnout = 1;
      events.push({ kind: 'burnout', text: '😵‍💫 Burnout hit! Streak reset—pick a cozy/unplugged choice to heal.' });
    }
  } else {
    if (run.stats.happiness >= 35) run.burnout = 0;
    if (run.burnout === 0 && run.stats.happiness >= 42) {
      run.streak = clamp((run.streak || 0) + 1, 0, MAX_STREAK);
    } else if (run.stats.happiness < 28) {
      run.streak = 0;
    }
  }

  // Occasional Random Teen/Modern Chaos Micro-Event!
  const chaosRoll = seededRand(run.seed, run.age * 37 + run.turn * 19 + 11);
  if (chaosRoll < 0.22 && run.age >= 11) {
    const pool = CHAOS_EVENTS.filter(c => run.age >= c.minAge && run.age <= c.maxAge);
    if (pool.length) {
      const ev = pool[Math.floor(chaosRoll * 101) % pool.length];
      applyStatDeltas(run, ev.deltas || {});
      if (ev.npcs) applyNpcDeltas(run, ev.npcs);
      if (ev.followers) addFollowers(run, ev.followers);
      if (ev.money) addMoney(run, ev.money);
      events.push({ kind: 'chaos', text: ev.text });
    }
  }

  run.turn += 1;
  let birthday = false;
  let stageChanged = null;
  let lifeEnded = false;
  let endReason = '';

  if (run.turn >= TURNS_PER_YEAR) {
    run.turn = 0;
    run.turnFlags = 0;
    run.age = clamp(run.age + 1, 0, MAX_AGE);
    birthday = true;

    const newStage = stageForAge(run.age);
    if (newStage.id !== prevStage.id) {
      stageChanged = newStage;
      // Free Capsule Ticket gift whenever you enter a brand-new Life Era!
      run.tickets = clamp(run.tickets + 1, 0, MAX_TICKETS);
    }

    for (const npc of NPCS) {
      if (run.age >= npc.unlockAge && (run.npcMet & npc.bit) === 0) {
        run.npcMet |= npc.bit;
        events.push({
          kind: 'npc_met',
          npc,
          text: `👋 New Inner Circle mutual: ${npc.name} (${npc.role})!`,
        });
      }
    }

    if (run.age === 18 && run.housingTier === 0) {
      run.housingTier = 1;
    }
    if (run.age >= 18 && run.careerTrack === 0) {
      if (run.stats.intelligence >= 68 && run.academic >= 170) run.careerTrack = 2;
      else if (run.followers >= 2_500 && run.stats.looks >= 52) run.careerTrack = 3;
      else run.careerTrack = 1;
      run.careerLevel = 1;
    }

    const income = annualCareerIncome(run);
    if (income > 0) {
      addMoney(run, income);
    }

    if (run.age >= 18 && run.housingTier > 0) {
      const house = HOUSING_TIERS[run.housingTier];
      const rent = run.mode === 'pressure' ? Math.round(house.upkeep * 1.25) : house.upkeep;
      if (run.money >= rent) {
        addMoney(run, -rent);
        applyStatDeltas(run, { happiness: house.happyBonus, health: house.healthBonus });
      } else {
        run.money = 0;
        if (run.housingTier > 1) {
          run.housingTier -= 1;
          events.push({
            kind: 'housing_downsize',
            text: `💸 Rent reality check! Downsized to ${HOUSING_TIERS[run.housingTier].name}.`,
          });
        }
        applyStatDeltas(run, { happiness: -5 });
      }
    }

    const fit = evaluateOutfit(run.outfit);
    if (fit.comfort < 34) {
      applyStatDeltas(run, { health: -3, happiness: -2, looks: 2 });
    } else if (fit.comfort >= 82) {
      applyStatDeltas(run, { health: 2, happiness: 2 });
    }
    if (run.stats.conformity >= 88) {
      applyStatDeltas(run, { happiness: -4 });
      events.push({
        kind: 'conformity_strain',
        text: '🎭 Mask fatigue: performing 24/7 for clout drained −4 Happiness.',
      });
    }

    if (run.age >= 55) {
      applyStatDeltas(run, { health: run.age >= 72 ? -4 : -2 });
    }

    run.trend = Math.floor(seededRand(run.seed, run.age * 17 + 3) * TREND_COUNT) % TREND_COUNT;

    // Authored Milestone Dilemma OR Digital Footprint Resurfaced Drama!
    const matchingDilemma = DILEMMAS.find(d => d.age === run.age);
    if (matchingDilemma) {
      run.dilemma = matchingDilemma.id;
    } else if ((run.footprint & 15) >= 3 && (run.footprint & 16) === 0 && run.age >= 17) {
      run.footprint |= 16; // Trigger once per life!
      run.dilemma = FOOTPRINT_DILEMMA.id;
    }

    events.unshift({
      kind: 'birthday',
      age: run.age,
      income,
      trend: TRENDS[run.trend],
      text:
        run.age >= 18
          ? `🎂 Level-Up Age ${run.age}! +$${income.toLocaleString('en')} · ${TRENDS[run.trend].badge}`
          : `🎂 Happy ${run.age}${ordinalSuffix(run.age)} Birthday! ${TRENDS[run.trend].badge}`,
    });

    const targetLifespan = 78 + Math.floor(run.stats.health * 0.14);
    if (run.age >= targetLifespan) {
      lifeEnded = true;
      endReason = `Completed an iconic ${run.age}-year modern life surrounded by the story you chose.`;
    } else if (run.stats.health <= 0) {
      if (run.mode === 'pressure') {
        lifeEnded = true;
        endReason = `Burned out under relentless algorithm pressure at age ${run.age}.`;
      } else {
        run.stats.health = 28;
        run.stats.happiness = clamp(run.stats.happiness - 6, 0, 100);
        addMoney(run, -Math.min(run.money, 400));
        events.push({
          kind: 'hospital_recovery',
          text: '🏥 Exhaustion recovery! Rested back to 28 Health.',
        });
      }
    }
  }

  const questsCompleted = checkEraQuests(run);
  for (const q of questsCompleted) {
    events.push({
      kind: 'quest',
      quest: q,
      text: `🎁 Quest Cleared: ${q.title} (+${q.rewardTickets} 🎟️ Capsule Ticket!)`,
    });
  }

  const auraMult = streakMultiplier(run);
  run.score = computeLifeScore(run, Math.round(bonusScore * auraMult));

  return {
    birthday,
    stageChanged,
    questsCompleted,
    lifeEnded,
    endReason,
    events,
  };
}

function ordinalSuffix(n) {
  const v = n % 100;
  if (v >= 11 && v <= 13) return 'th';
  if (n % 10 === 1) return 'st';
  if (n % 10 === 2) return 'nd';
  if (n % 10 === 3) return 'rd';
  return 'th';
}

export function performLifeAction(run, actionId) {
  if (!run) return { ok: false, message: 'No active life.' };
  if (run.dilemma > 0) return { ok: false, message: 'Resolve your current life dilemma first.' };

  const action = LIFE_ACTIONS.find(a => a.id === actionId);
  if (!action || run.age < action.minAge || run.age > action.maxAge) {
    return { ok: false, message: 'That action is unavailable at your current age.' };
  }
  if (action.requiresNoBurnout && run.burnout === 1 && run.mode !== 'sandbox') {
    return { ok: false, message: 'You are burnt out! Pick a cozy or unplugged choice first.' };
  }

  let moneyDelta = action.moneyDelta || 0;
  let scholarshipNote = '';
  if (action.id === 'ya_uni_grind' && run.academic >= 160) {
    moneyDelta = 0;
    scholarshipNote = ' (🎓 Full Scholarship!)';
  }
  if (moneyDelta < 0 && run.money + moneyDelta < 0 && run.mode !== 'sandbox') {
    return { ok: false, message: `Needs $${Math.abs(moneyDelta)} cash.` };
  }

  if (action.clearsBurnout) {
    run.burnout = 0;
  }

  applyStatDeltas(run, action.deltas);
  applyNpcDeltas(run, action.npcDeltas);
  if (moneyDelta !== 0) addMoney(run, moneyDelta);
  if (action.academicDelta) {
    run.academic = clamp(run.academic + action.academicDelta, 0, MAX_ACADEMIC);
  }
  if (action.followerGain) {
    addFollowers(run, Math.round(action.followerGain * streakMultiplier(run)));
  }
  if (action.careerXp && run.careerTrack > 0) {
    const promoThreshold = 0.45 + run.stats.intelligence / 250 + run.npcs.sloane / 400;
    const roll = seededRand(run.seed, run.age * 31 + run.turn * 7 + run.careerLevel);
    if (roll < promoThreshold && run.careerLevel < MAX_CAREER_LEVEL) {
      run.careerLevel += 1;
      scholarshipNote += ` · Promoted Lv ${run.careerLevel}!`;
    }
  }

  const outcome = advanceTurnAndCheckYear(run, action.bonusScore || 110);
  return {
    ok: true,
    action,
    deltas: action.deltas,
    moneyDelta,
    note: `${action.title}${scholarshipNote}`,
    ...outcome,
  };
}

export function getDilemmaById(id) {
  if (id === FOOTPRINT_DILEMMA.id) return FOOTPRINT_DILEMMA;
  return DILEMMAS.find(d => d.id === id) || null;
}

export function resolveDilemma(run, choiceSide) {
  if (!run || !run.dilemma) return { ok: false, message: 'No active dilemma.' };
  const dilemma = getDilemmaById(run.dilemma);
  if (!dilemma) {
    run.dilemma = 0;
    return { ok: false, message: 'Dilemma cleared.' };
  }
  const branch = choiceSide === 'right' ? dilemma.right : dilemma.left;

  applyStatDeltas(run, branch.deltas || {});
  applyNpcDeltas(run, branch.npcs || {});

  // Track shady digital footprint choices (e.g. roasting Maya in group chat or fake detox tea sponsorship!)
  if ((dilemma.id === 3 || dilemma.id === 6) && choiceSide === 'left') {
    const count = Math.min(15, (run.footprint & 15) + 2);
    run.footprint = (run.footprint & 16) | count;
  }

  if (branch.money) {
    const delta = branch.money < 0 ? -Math.min(run.money, Math.abs(branch.money)) : branch.money;
    addMoney(run, delta);
  }
  if (branch.academic) {
    run.academic = clamp(run.academic + branch.academic, 0, MAX_ACADEMIC);
  }
  if (branch.followers) {
    addFollowers(run, branch.followers);
  }
  if (branch.followerMult) {
    run.followers = clamp(Math.floor(run.followers * branch.followerMult), 0, MAX_FOLLOWERS);
  }
  if (branch.preferredCareer && run.age >= 18) {
    const target = CAREERS[branch.preferredCareer];
    if (
      target &&
      (run.mode === 'sandbox' ||
        (run.stats.intelligence >= target.minIntel && run.academic >= target.minAcademic))
    ) {
      run.careerTrack = target.id;
      run.careerLevel = Math.max(1, run.careerLevel);
    } else if (branch.preferredCareer === 3) {
      run.careerTrack = 3;
      run.careerLevel = Math.max(1, run.careerLevel);
    }
  }
  if (branch.careerLevelDelta && run.careerTrack > 0) {
    run.careerLevel = clamp(run.careerLevel + branch.careerLevelDelta, 1, MAX_CAREER_LEVEL);
  }

  const resolvedId = dilemma.id;
  run.dilemma = 0;
  checkEraQuests(run);
  run.score = computeLifeScore(run, 380);

  return {
    ok: true,
    dilemmaId: resolvedId,
    dilemma,
    branch,
    message: `${dilemma.title}: ${branch.label}`,
  };
}

export function evaluateLifeArchetypes(run) {
  if (!run) return { mask: 0, earned: [], headline: 'Modern Soul' };
  let mask = 0;
  const earned = [];
  const check = (idx, cond) => {
    if (cond) {
      mask |= ARCHETYPES[idx].bit;
      earned.push(ARCHETYPES[idx]);
    }
  };

  const strongBonds = metNpcs(run).filter(n => run.npcs[n.key] >= 75).length;

  check(0, run.stats.conformity <= 35 && run.stats.happiness >= 65 && run.stats.socials >= 55);
  check(1, run.peakFollowers >= 50_000);
  check(2, run.stats.intelligence >= 90 || run.academic >= 320);
  check(3, run.lifetimeEarned >= 100_000);
  check(4, run.dressCount >= 8);
  check(5, strongBonds >= 4);
  check(6, run.stats.conformity >= 80 && run.careerLevel >= 5);
  check(7, run.age >= 80);

  const headline = earned[0]?.name || (run.stats.conformity > 65 ? 'Trend Navigator' : 'Everyday Original');
  return { mask, earned, headline };
}

export function settleCompletedLife(progress) {
  if (!progress?.run) return null;
  const run = progress.run;
  const arch = evaluateLifeArchetypes(run);
  progress.archetypes |= arch.mask;
  progress.wardrobeUnlocks |= run.ownedClothes;
  progress.stats.livesCompleted += 1;
  progress.records = recordsFromState(progress);
  return arch;
}

export { LIFE_STAGES, stageForAge };
