/**
 * Universal Gothic Holo-Tooltip Codex & Rich RPG Item / Skill / Stat Inspection Engine
 * Renders in the HTML Top Layer (popover="manual") so tooltips float cleanly above both
 * the live 3D HUD and native <dialog> modals without clipping or document overflow.
 */
import {
  RARITIES, BLESSINGS, CLASS_DEFS, LEGENDARY_POWERS, xpForNextLevel,
  itemName, effectiveItemStats, itemPower, itemSellValue, itemBuyPrice, reforgeCost,
  CLASS_PORTRAIT_CELL, CONSUMABLE_CELLS, itemSpriteCell,
} from './catalog.js';
import {
  SKILL_TREES, ensureHeroSkillTree, totalSkillPointsSpent,
  getNodeStatus, effectiveSkillSpec, effectiveUltimateSpec, skillEmblemSVG,
} from './skills.js';
import { biomeForFloor, monsterScaleForFloor } from './world.js';
import { PRIMARY_ICONS, CLASS_SKILL_ICONS, UTILITY_ICONS, SLOT_EMBLEMS, BLESSING_ICONS } from './ui-icons.js';
import { recordsFromState } from './progress.js';
import { formatActionCombo, formatPromptGlyph, getAbilityBoundCombo } from './controls.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => Math.floor(Number(n) || 0).toLocaleString('en');

const STAT_META = Object.freeze({
  atk: {
    label: 'Attack Power',
    accent: '#ff6b7c',
    kicker: 'OFFENSIVE STAT · PHYSICAL & BALLISTIC',
    body: 'Scales Weapon Primary Attacks, melee strikes, ballistic shots, and Attack-weighted class skills.',
    formula: 'Sources: Base Class Growth + Equipped Relics + Synapse (+3/pt) & Reflex (+2/pt).',
  },
  mag: {
    label: 'Spell Power',
    accent: '#38e8ff',
    kicker: 'OFFENSIVE STAT · TECHNO-ARCANE',
    body: 'Scales Plasma Novas, Singularities, Orbital Sun-Smites, Nanite Plagues, Drone bolts, and Awakening Ultimates.',
    formula: 'Sources: Base Class Growth + Equipped Relics + Synapse (+4/pt).',
  },
  def: {
    label: 'Armor & Ward Defense',
    accent: '#f0c35a',
    kicker: 'DEFENSIVE MITIGATION',
    body: 'Reduces all incoming monster physical, ballistic, and arcane hit damage before Ward and Life are depleted.',
    formula: 'Sources: Base Class Growth + Armor/Helm/Boots + Vitality (+2/pt) & Aegis (+5/pt).',
  },
  hp: {
    label: 'Maximum Life',
    accent: '#ff3868',
    kicker: 'VITALITY POOL',
    body: 'Total health before emergency Soul-Link extraction back to Sanctum Town. Restored by Nano-Stims, Leech, Shrines, and Vesper.',
    formula: 'Sources: Base Class HP + Level Growth + Gear + Vitality (+24 HP/pt).',
  },
  flux: {
    label: 'Maximum Astral Flux',
    accent: '#38b6ff',
    kicker: 'ARCANE ENERGY RESERVOIR',
    body: 'Fuels Class Skills (1–3 / Q·E·R) and Awakening Ultimates (4 / X). Regenerates passively and surges on Primary hits & Perfect Evades.',
    formula: 'Sources: Base Class Flux + Level Growth + Gear + Synapse (+6 Flux/pt).',
  },
  crit: {
    label: 'Critical Strike Chance',
    accent: '#ffd166',
    kicker: 'PRECISION OFFENSE',
    body: 'Chance for attacks, skills, and autonomous drones to deal Critical Strike damage (175%+), triggering class passives like Ronin Bleed & Hex Ricochets.',
    formula: 'Sources: Class Base + Gear + Reflex (+1% per 2 pts) · Perfect Evade guarantees next Crit!',
  },
  haste: {
    label: 'Combat Haste',
    accent: '#4ef2ff',
    kicker: 'ATTACK & CAST CADENCE',
    body: 'Accelerates Primary Attack swing/fire rate, shortens recovery windows, and speeds up drone/turret firing intervals.',
    formula: 'Sources: Class Base + Gear + Reflex + Overclock Shrines & Class Buffs.',
  },
  leech: {
    label: 'Vitality Leech',
    accent: '#ff4d88',
    kicker: 'COMBAT SUSTAIN',
    body: 'Restores a percentage of combat damage dealt directly back to your Life globe on every hit.',
    formula: 'Sources: Scythes, Mantles, Relics, Legendary Aspects & Dragon Overdrive.',
  },
  cdr: {
    label: 'Cooldown Haste (CDR)',
    accent: '#8af4ff',
    kicker: 'ABILITY RECOVERY · CAP 55%',
    body: 'Reduces recharge time of all 3 Class Skills, Awakening Ultimate (up to 55%), and Tactical Evade charges (up to 45%).',
    formula: 'Sources: Conduits, Circlets, Neural Implants & Aegis (+1% per 2 pts).',
  },
  speed: {
    label: 'Movement Velocity',
    accent: '#3dff9e',
    kicker: 'TACTICAL MOBILITY',
    body: 'Increases movement speed across Sanctum Town and dungeon vaults for kiting, dodging AoEs, and rapid clearing.',
    formula: 'Base 100% · Scaled by Boots, Reflex, Kill Streaks & Overclock Blessings.',
  },
  find: {
    label: 'Magic & Relic Find',
    accent: '#ffd147',
    kicker: 'LOOT QUALITY & CRED YIELD',
    body: 'Boosts the probability that slain monsters and Vault Chests drop Rare, Epic, Legendary, and Mythic cyber-relics, plus extra Creds.',
    formula: 'Sources: Optics, Relics, Aegis, Hex-Slinger Passive (+15%) & Fortune Blessing (+45%).',
  },
  creds: {
    label: 'Sanctum Creds (¤)',
    accent: '#f0c35a',
    kicker: 'SANCTUM CURRENCY',
    body: 'Earned by slaying monsters, smashing casks, opening chests, and salvaging unwanted gear. Spent at Kael’s Chrome Armory & Vesper’s Bio-Sanctum.',
    formula: 'Persists across runs and syncs with your operative save.',
  },
  power: {
    label: 'Total Combat Power',
    accent: '#ffd86b',
    kicker: 'COMPOSITE OPERATIVE RATING',
    body: 'Overall combat readiness combining your equipped 6-slot Cyber-Relics, Temper ranks, class-weighted stats, and Legendary Aspects.',
    formula: 'Compare item PWR badges to spot immediate loadout upgrades.',
  },
});

const ATTR_META = Object.freeze({
  vit: {
    name: 'Vitality (VIT)',
    accent: '#ff4d6d',
    role: 'SURVIVABILITY & ARMOR',
    perPt: '+24 Max Life · +2 Defense per point',
    calc: pts => `+${pts * 24} Max Life · +${pts * 2} Defense from ${pts} VIT`,
    desc: 'Bolsters frontline durability against Elite packs and Floor Boss slams.',
  },
  syn: {
    name: 'Synapse (SYN)',
    accent: '#38e8ff',
    role: 'SPELL POWER & FLUX POOL',
    perPt: '+4 Spell Power · +3 Attack · +6 Max Flux per point',
    calc: pts => `+${pts * 4} MAG · +${pts * 3} ATK · +${pts * 6} Flux from ${pts} SYN`,
    desc: 'Amplifies techno-arcane abilities, drone damage, and maximum spellcasting reserves.',
  },
  ref: {
    name: 'Reflex (REF)',
    accent: '#ffd166',
    role: 'WEAPON DPS, CRIT & AGILITY',
    perPt: '+2 Attack · +0.5% Crit · +0.5% Haste · +0.35% Speed per point',
    calc: pts => `+${pts * 2} ATK · +${Math.floor(pts * 0.5)}% Crit/Haste from ${pts} REF`,
    desc: 'Sharpens weapon lethality, critical strike frequency, attack cadence, and footwork.',
  },
  aeg: {
    name: 'Aegis (AEG)',
    accent: '#3dff9e',
    role: 'BULWARK, COOLDOWNS & LOOT FIND',
    perPt: '+5 Defense · +0.5% Cooldown Haste · +1% Magic Find per point',
    calc: pts => `+${pts * 5} DEF · +${Math.floor(pts * 0.5)}% CDR · +${pts}% Find from ${pts} AEG`,
    desc: 'Hardens damage mitigation while accelerating skill rotations and rare relic discovery.',
  },
});

const SLOT_LORE = Object.freeze({
  helm: {
    title: 'Neural Helm Socket',
    accent: '#d8ab5c',
    desc: 'Houses Circlets, Oni Visors, Halo Helms, and Skull-Link Crowns.',
    affixes: 'Typical Rolls: Defense, Max HP/Flux, Spell Power, Crit Chance, CDR & Loot Find.',
  },
  weapon: {
    title: 'Primary Armament Socket',
    accent: '#f0c35a',
    desc: 'Wields Conduit Staves, Cyber-Katanas, Solar Mauls, Twin Revolvers, and Soul Scythes.',
    affixes: 'Typical Rolls: High Attack & Spell Power, Crit Chance, Haste, CDR & Life Leech.',
  },
  armor: {
    title: 'Chassis & Mantle Socket',
    accent: '#d8ab5c',
    desc: 'Core body protection: Weave Trenchcoats, Exo-Suits, Crusader Plate, and Necro-Mantles.',
    affixes: 'Typical Rolls: Heavy Defense & Max Life, plus Flux, Speed, Leech, or Loot Find.',
  },
  boots: {
    title: 'Propulsion Greaves Socket',
    accent: '#3dff9e',
    desc: 'Mobility footwear: Phase Treads, Razor Greaves, Mag-Sabatons, and Wraith-Hover Boots.',
    affixes: 'Typical Rolls: High Movement Speed, Defense, Haste, Crit & Cooldown Rate.',
  },
  implant: {
    title: 'Cyber-Neural Implant Socket',
    accent: '#38e8ff',
    desc: 'Subdermal wetware: Quantum Chips, Adrenal Cores, Optical Arrays, and Phylactery Nodes.',
    affixes: 'Typical Rolls: Crit Chance, Combat Haste, Cooldown Rate, Life Leech & Spell Power.',
  },
  relic: {
    title: 'Astral Relic Socket',
    accent: '#c266ff',
    desc: 'Sanctified talismans: Astral Cores, Signets, Solar Censers, Dice Charms, and Soul Vessels.',
    affixes: 'Typical Rolls: All-around Offense/Arcana, Max Flux, Magic Find & Legendary Aspects.',
  },
});

const AFFIX_DESCRIPTIONS = Object.freeze({
  Overclocked: 'Moves and attacks significantly faster with heightened aggression.',
  'Arc-Shielded': 'Protected by a regenerating hardlight Ward that absorbs damage before HP.',
  Vampiric: 'Siphons life back whenever its attacks strike an operative.',
  'Cryo-Hexed': 'Inflicts movement-slowing cryo-chill on hit.',
  Molten: 'Radiates volatile thermal plasma and erupts on defeat.',
  'Blink-Wired': 'Phase-teleports across vault corridors to close distance.',
});

const BUFF_DESCRIPTIONS = Object.freeze({
  awakened: {
    title: 'Awakened Transformation',
    kicker: 'APEX ULTIMATE ACTIVE',
    accent: '#ffd86b',
    body: 'Your operative’s Awakening Ultimate is actively channeling supreme techno-arcane power across the vault.',
  },
  oni: {
    title: 'Crimson Oni Fury',
    kicker: 'RONIN ASCENSION BUFF',
    accent: '#ff2e7e',
    body: 'Grants hyper-accelerated blade Haste, amplified Critical Strike damage, and relentless Life-Leech on every slash.',
  },
  gatling: {
    title: 'Hyper-Gatling Overdrive',
    kicker: 'HEX-SLINGER ASCENSION BUFF',
    accent: '#ff8a2b',
    body: 'Revolvers fire at blinding gatling speed with bonus piercing rounds and heightened critical ricochets.',
  },
  tether: {
    title: 'Soul-Tether Convergence',
    kicker: 'NECRO-RIGGER ASCENSION BUFF',
    accent: '#c475ff',
    body: 'Links your Wraith-Drones and Colossus with necrotic soul-beams that continuously drain enemies and heal you.',
  },
  'counter-crit': {
    title: 'Perfect Evade Counter-Crit',
    kicker: 'TACTICAL COUNTERPLAY',
    accent: '#ffd147',
    body: 'Triggered by dodging through an enemy attack with Cyber-Step! Restored +16 Flux and guarantees your next hit is a 100% Critical Strike.',
  },
  finisher: {
    title: '3-Hit Combo Finisher Ready',
    kicker: 'WEAPON COMBO CHAIN',
    accent: '#38e8ff',
    body: 'Your next Primary Attack unleashes a heavy 3rd-hit Finisher with expanded AoE cleave and 1.65× bonus damage!',
  },
  streak: {
    title: 'Combat Kill Streak',
    kicker: 'MOMENTUM BONUS',
    accent: '#ffb03b',
    body: 'Rapid consecutive monster kills grant bonus Movement Speed and bonus XP/Renown momentum while active.',
  },
  overclock: {
    title: 'Overclock Shrine Surge',
    kicker: 'VAULT SHRINE BLESSING',
    accent: '#3bf0ff',
    body: 'Massively boosts Attack Haste, Movement Speed, and Cooldown recovery rate.',
  },
  conduit: {
    title: 'Astral Conduit Shrine',
    kicker: 'VAULT SHRINE BLESSING',
    accent: '#c266ff',
    body: 'Automatically zaps surrounding monsters with high-voltage astral lightning bolts every moment!',
  },
  overdrive: {
    title: 'Dragon Overdrive',
    kicker: 'CLASS SKILL BUFF',
    accent: '#ff2e7e',
    body: '+35% Combat Haste, +20% Critical Chance, bonus Life-Leech, and twin phantom katana strikes.',
  },
  aegis: {
    title: 'Sanctum Radiant Barrier',
    kicker: 'CLASS SKILL BUFF',
    accent: '#4ef2ff',
    body: 'Projects a high-capacity Hardlight Ward while scorching nearby enemies with consecrated solar aura.',
  },
  overload: {
    title: 'Protocol: Drone Frenzy',
    kicker: 'CLASS SKILL BUFF',
    accent: '#3dff9e',
    body: 'All summoned Chrome Skull-Drones fire and orbit at frenzied overclock speed.',
  },
  chilled: {
    title: 'Cryo-Chilled',
    kicker: 'MOVEMENT & HASTE DEBUFF',
    accent: '#38e8ff',
    body: 'Movement speed temporarily reduced by enemy Cryo-Hex frost. Use Tactical Evade or Phase skills to reposition!',
  },
  blessing: {
    title: 'Active Sanctum Blessing',
    kicker: 'VESPER RELIQUARY ATTUNEMENT',
    accent: '#3dff9e',
    body: 'Multi-floor cathedral blessing imbued at Vesper’s Bio-Sanctum. Persists for the remaining dungeon floors shown.',
  },
});

function artThumbHTML(cell, borderColor = '#d8ab5c') {
  const [col, row] = cell || [0, 0];
  const bx = (col / 5) * 100;
  const by = (row / 2) * 100;
  return `<span class="art-icon tip-art-icon" aria-hidden="true" style="background-position:${bx}% ${by}%;border-color:${borderColor}"></span>`;
}

const STAT_LABELS = [
  ['atk', 'Attack Power', ''],
  ['mag', 'Spell Power', ''],
  ['def', 'Defense', ''],
  ['hp', 'Max Life', ''],
  ['flux', 'Max Flux', ''],
  ['crit', 'Crit Chance', '%'],
  ['haste', 'Combat Haste', '%'],
  ['leech', 'Life Leech', '%'],
  ['cdr', 'Cooldown Rate', '%'],
  ['speed', 'Move Speed', '%'],
  ['find', 'Magic Find', '%'],
];

export function buildItemTooltipData(item, currentEquipped, classId, mode = 'inspect', heroCreds = 0) {
  if (!item) return null;
  const rInfo = RARITIES[item.rarity] || RARITIES[0];
  const stats = effectiveItemStats(item);
  const pwr = itemPower(item, classId);
  const isEquipped = currentEquipped === item;
  const eqPwr = currentEquipped ? itemPower(currentEquipped, classId) : 0;
  const diff = pwr - eqPwr;

  const badges = [{ text: `PWR ${pwr}`, tone: 'gold' }, { text: `iLVL ${item.ilvl}`, tone: 'neutral' }];
  if (item.upgrade > 0) badges.push({ text: `TEMPER +${item.upgrade}/10`, tone: 'cyan' });
  if (!isEquipped && mode !== 'forge') {
    badges.push({
      text: diff > 0 ? `▲ +${diff} UPGRADE` : diff < 0 ? `▼ ${diff} PWR` : '= EQUAL PWR',
      tone: diff > 0 ? 'pos' : diff < 0 ? 'neg' : 'neutral',
    });
  } else if (isEquipped && mode !== 'forge') {
    badges.push({ text: 'EQUIPPED', tone: 'cyan' });
  }

  // Next temper preview when inspecting in Forge mode (or equipped item with remaining upgrades)
  let nextStats = null;
  if (mode === 'forge' && item.upgrade < 10) {
    nextStats = effectiveItemStats({ ...item, upgrade: item.upgrade + 1 });
  }
  const eqStats = !isEquipped && currentEquipped ? effectiveItemStats(currentEquipped) : {};

  const rows = [];
  for (const [k, label, suf] of STAT_LABELS) {
    const val = stats[k] || 0;
    const eqVal = eqStats[k] || 0;
    if (val === 0 && (isEquipped || eqVal === 0)) continue;
    let rightHTML = `<b class="tip-stat-val">+${val}${suf}</b>`;
    if (nextStats) {
      const nv = nextStats[k] || 0;
      const gain = nv - val;
      rightHTML = `<b class="tip-stat-val">+${val}${suf} <span class="tip-pos">→ +${nv}${suf}${gain > 0 ? ` (+${gain})` : ''}</span></b>`;
    } else if (!isEquipped) {
      const d = val - eqVal;
      const dTag = d !== 0
        ? ` <span class="${d > 0 ? 'tip-pos' : 'tip-neg'}">(${d > 0 ? '+' : ''}${d}${suf})</span>`
        : '';
      rightHTML = `<b class="tip-stat-val">${val > 0 ? `+${val}${suf}` : '—'}${dTag}</b>`;
    }
    rows.push(`<div class="tip-stat-row"><span>${esc(label)}</span>${rightHTML}</div>`);
  }

  let aspectHTML = '';
  if (item.legendary > 0 && LEGENDARY_POWERS[item.legendary]) {
    const lp = LEGENDARY_POWERS[item.legendary];
    aspectHTML = `<div class="tip-aspect"><strong>★ ${esc(lp.name)}</strong><span>${esc(lp.desc)}</span></div>`;
  }

  let footer = '';
  if (mode === 'bag') {
    footer = `Click Equip or Right-Click Card · Salvage Value: +${itemSellValue(item)} ¤`;
  } else if (mode === 'shop') {
    const price = itemBuyPrice(item);
    footer = `${heroCreds >= price ? 'Right-Click Card to Buy & Equip' : `Need ${price - heroCreds} more ¤`} · Price: ${price} ¤`;
  } else if (mode === 'forge') {
    const rc = reforgeCost(item);
    footer = rc !== null ? `Temper +1 adds +8% to all base affixes · Cost: ${rc} ¤` : 'Maximum Temper +10 Mastered';
  } else {
    const rc = reforgeCost(item);
    footer = `Right-Click to Unequip${rc !== null ? ` · Temper +1 in Town: ${rc} ¤` : ' · Max Temper +10'}`;
  }

  return {
    kicker: `${rInfo.name.toUpperCase()} ${item.slot.toUpperCase()}`,
    title: itemName(item),
    accent: rInfo.color,
    iconHTML: artThumbHTML(itemSpriteCell(item), rInfo.color),
    badges,
    body: mode === 'forge' && item.upgrade < 10
      ? `Tempering at Kael’s Chrome Anvil permanently boosts all affixes on this ${item.slot} to Rank +${item.upgrade + 1}.`
      : !isEquipped && currentEquipped
        ? `Compared against equipped ${itemName(currentEquipped)}:`
        : !isEquipped
          ? `Your ${item.slot} socket is currently empty — equipping grants full stats:`
          : `Active cyber-arcane relic bound to your ${item.slot} socket.`,
    statsHTML: rows.length ? `<div class="tip-stat-list">${rows.join('')}</div>` : '',
    aspectHTML,
    footer,
  };
}

export function createTooltipController(getContext) {
  const tipEl = document.createElement('aside');
  tipEl.id = 'sanctum-tooltip';
  tipEl.className = 'sanctum-tooltip';
  tipEl.setAttribute('role', 'tooltip');
  tipEl.setAttribute('aria-hidden', 'true');
  const supportsPopover = typeof HTMLElement !== 'undefined' && 'popover' in HTMLElement.prototype;
  if (supportsPopover) {
    tipEl.setAttribute('popover', 'manual');
  }
  document.body.appendChild(tipEl);

  let currentAnchor = null;
  let visible = false;
  let lastClientX = NaN;
  let lastClientY = NaN;
  let activeTitle = '';

  function ensureTopLayer() {
    const modal = document.getElementById('modal');
    if (supportsPopover && typeof tipEl.showPopover === 'function') {
      try {
        if (tipEl.matches(':popover-open')) tipEl.hidePopover();
        tipEl.showPopover();
        return;
      } catch { /* Fallback to DOM parent promotion */ }
    }
    const desiredParent = modal?.open ? modal : document.body;
    if (tipEl.parentElement !== desiredParent) desiredParent.appendChild(tipEl);
  }

  function hide() {
    if (!visible && !currentAnchor) return;
    visible = false;
    currentAnchor = null;
    activeTitle = '';
    tipEl.classList.remove('is-visible');
    tipEl.setAttribute('aria-hidden', 'true');
    if (supportsPopover && typeof tipEl.hidePopover === 'function') {
      try {
        if (tipEl.matches(':popover-open')) tipEl.hidePopover();
      } catch { }
    }
  }

  function positionNearPoint(cx, cy, anchorRect = null) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = tipEl.getBoundingClientRect();
    const w = rect.width || 290;
    const h = rect.height || 140;
    const pad = 10;

    let x;
    let y;
    if (Number.isFinite(cx) && Number.isFinite(cy)) {
      x = cx + 16;
      y = cy + 16;
      if (x + w + pad > vw) x = cx - w - 14;
      if (y + h + pad > vh) y = cy - h - 14;
    } else if (anchorRect) {
      x = anchorRect.right + 10;
      y = anchorRect.top;
      if (x + w + pad > vw) x = anchorRect.left - w - 10;
      if (x < pad) x = anchorRect.left + (anchorRect.width - w) * 0.5;
      if (y + h + pad > vh) y = anchorRect.top - h - 8;
    } else {
      x = (vw - w) * 0.5;
      y = pad;
    }

    x = Math.max(pad, Math.min(vw - w - pad, x));
    y = Math.max(pad, Math.min(vh - h - pad, y));
    tipEl.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
  }

  function resolveData(el) {
    if (!el) return null;
    const ctx = getContext();
    const { progress, session, playing, sound, inputDevice, effectiveRmbAbility, prefs, glyphs } = ctx;
    const classId = session?.classId || progress.activeClass;
    const hero = progress.heroes[classId];
    const def = CLASS_DEFS[classId];
    const st = ensureHeroSkillTree(hero);
    const kind = el.dataset.tipKind;
    const arg = el.dataset.tipArg || '';

    if (kind === 'stat') {
      const m = STAT_META[arg];
      if (!m) return null;
      const s = session?.stats;
      const curVal = arg === 'creds'
        ? `${fmt(hero.creds)} ¤`
        : arg === 'power'
          ? `${fmt(Object.values(hero.equipped).reduce((sum, it) => sum + (it ? itemPower(it, classId) : 0), 0))}`
          : s
            ? `${s[arg === 'hp' ? 'maxHp' : arg === 'flux' ? 'maxFlux' : arg]}${['crit', 'haste', 'leech', 'cdr', 'speed', 'find'].includes(arg) ? '%' : ''}`
            : '';
      return {
        kicker: m.kicker,
        title: m.label,
        accent: m.accent,
        badges: curVal ? [{ text: `CURRENT: ${curVal}`, tone: 'gold' }] : [],
        body: m.body,
        footer: m.formula,
      };
    }

    if (kind === 'attr') {
      const [attrKey, bulk] = arg.split(':');
      const m = ATTR_META[attrKey];
      if (!m) return null;
      const curPts = hero.attrs[attrKey] || 0;
      const spend = bulk === '5' ? 5 : 1;
      return {
        kicker: `CORE ATTRIBUTE · ${m.role}`,
        title: `${m.name} (${curPts})`,
        accent: m.accent,
        badges: [
          { text: `UNSPENT: ${hero.points} PTS`, tone: hero.points >= spend ? 'gold' : 'neutral' },
          { text: `+${spend} ALLOCATION`, tone: 'cyan' },
        ],
        body: `${m.desc} Each point grants ${m.perPt}.`,
        statsHTML: `<div class="tip-stat-list"><div class="tip-stat-row"><span>Current Bonus</span><b class="tip-stat-val">${esc(m.calc(curPts))}</b></div></div>`,
        footer: hero.points >= spend ? `Click or press Enter to invest +${spend} ${attrKey.toUpperCase()}` : 'Level up in the vaults to earn +3 Attribute Points per level',
      };
    }

    if (kind === 'equip-slot') {
      const item = hero.equipped[arg];
      if (item) return buildItemTooltipData(item, item, classId, 'equip', hero.creds);
      const sl = SLOT_LORE[arg];
      if (!sl) return null;
      return {
        kicker: `EMPTY ${arg.toUpperCase()} SOCKET`,
        title: sl.title,
        accent: sl.accent,
        iconHTML: `<span class="tip-svg-icon">${SLOT_EMBLEMS[arg] || ''}</span>`,
        badges: [{ text: 'UNFILLED', tone: 'neutral' }],
        body: sl.desc,
        footer: sl.affixes,
      };
    }

    if (kind === 'bag-item') {
      const idx = Number(arg);
      const item = hero.bag[idx];
      if (!item) {
        return {
          kicker: `SATCHEL SLOT ${idx + 1} / 16`,
          title: 'Empty Satchel Socket',
          accent: '#8a7a5c',
          body: 'Collect dropped weapons, armor, implants, and astral relics in the dungeon or purchase stock from Kael’s Chrome Armory.',
          footer: 'Satchel holds up to 16 unequipped items per operative',
        };
      }
      return buildItemTooltipData(item, hero.equipped[item.slot], classId, 'bag', hero.creds);
    }

    if (kind === 'shop-item') {
      const item = hero.shop[Number(arg)];
      return buildItemTooltipData(item, hero.equipped[item?.slot], classId, 'shop', hero.creds);
    }

    if (kind === 'forge-item') {
      const item = hero.equipped[arg];
      return buildItemTooltipData(item, item, classId, 'forge', hero.creds);
    }

    if (kind === 'skill-node') {
      const ns = getNodeStatus(hero, classId, arg);
      if (!ns) return null;
      const node = ns.node;
      const isBranch = node.kind === 'morph' || node.kind === 'ultAsc';
      const kindNames = {
        core: 'CORE DOCTRINE NODE',
        morph: 'EXCLUSIVE SKILL MORPH',
        keystone: 'KEYSTONE PASSIVE',
        ultCore: 'AWAKENING ULTIMATE CORE',
        ultAsc: 'ULTIMATE ASCENSION',
      };
      const badges = [
        { text: isBranch ? (ns.rank > 0 ? 'ACTIVE' : 'FREE SWAP') : `RANK ${ns.rank}/${ns.maxRank}`, tone: ns.rank > 0 ? 'cyan' : 'gold' },
        { text: `✦ ${node.vfxBadge}`, tone: 'neutral' },
      ];
      let footer = 'Click to inspect node';
      if (ns.canUpgrade) footer = 'Click node (or Unlock button) to invest 1 Mastery Point';
      else if (ns.canSwitchMorph) footer = 'Click to freely attune this Morph at 0 Mastery Point cost!';
      else if (ns.reason) footer = ns.reason;
      else if (ns.rank >= ns.maxRank) footer = 'Maximum Mastery achieved on this node';

      return {
        kicker: kindNames[node.kind] || 'CONSTELLATION NODE',
        title: node.name,
        accent: node.color,
        iconHTML: `<span class="tip-svg-icon">${skillEmblemSVG(node.icon, node.color, def.secondary)}</span>`,
        badges,
        body: node.desc,
        footer,
      };
    }

    if (kind === 'skill-spire') {
      const tree = SKILL_TREES[classId] || SKILL_TREES.technomancer;
      if (arg === 'ult') {
        const u = effectiveUltimateSpec(hero, classId);
        const ultKeys = inputDevice === 'kbm' && prefs ? getAbilityBoundCombo(prefs, classId, 'ult') : glyphs.ult;
        return {
          kicker: `APEX AWAKENING SPIRE · [${ultKeys}]`,
          title: u.name,
          accent: '#ffd86b',
          iconHTML: `<span class="tip-svg-icon">${skillEmblemSVG(u.icon, u.color, '#ffd147')}</span>`,
          badges: [
            { text: `${u.cost} FLUX`, tone: 'cyan' },
            { text: `${u.cd.toFixed(1)}s BASE CD`, tone: 'gold' },
            { text: u.unlocked ? `RANK ${u.coreRank}/3` : 'LOCKED', tone: u.unlocked ? 'pos' : 'neutral' },
          ],
          body: u.desc,
          footer: 'Requires 1 Mastery Point invested in any Doctrine spire · Re-assign slot below or in [B] Controls',
        };
      }
      const lane = Number(arg);
      const doc = tree.doctrines[lane];
      const sp = effectiveSkillSpec(hero, classId, lane);
      const laneKeys = inputDevice === 'kbm' && prefs ? getAbilityBoundCombo(prefs, classId, `skill-${lane}`) : [glyphs.sk0, glyphs.sk1, glyphs.sk2][lane];
      return {
        kicker: `${doc.title.toUpperCase()} · [${laneKeys}]`,
        title: sp.name,
        accent: doc.color,
        iconHTML: `<span class="tip-svg-icon">${skillEmblemSVG(sp.icon, sp.color, def.secondary)}</span>`,
        badges: [
          { text: `${sp.cost} FLUX`, tone: 'cyan' },
          { text: `${sp.cd.toFixed(1)}s CD`, tone: 'gold' },
          { text: sp.morph > 0 ? 'MORPHED' : 'BASE SKILL', tone: sp.morph > 0 ? 'pos' : 'neutral' },
        ],
        body: sp.desc,
        footer: `Core Rank ${sp.coreRank}/3 · Morphs swap freely · Substitute onto any hotkey slot via [B] Controls`,
      };
    }

    if (kind === 'hud-action') {
      const cdrFactor = session ? 1 - Math.min(0.55, (session.stats.cdr || 0) / 100) : 1;
      const barSlotAttr = el.dataset.barSlot;
      const resolveActionKeyLabel = (abilityId, padGlyph) => {
        if (inputDevice !== 'kbm') return padGlyph;
        if (barSlotAttr !== undefined && barSlotAttr !== '' && prefs?.keybinds) {
          return formatActionCombo(prefs.keybinds, `slot${barSlotAttr}`);
        }
        return prefs ? getAbilityBoundCombo(prefs, classId, abilityId) : padGlyph;
      };
      const isRmb = inputDevice === 'kbm' && effectiveRmbAbility?.() === arg;
      if (arg === 'primary') {
        const pNames = { bolt: 'Arcane Bolt Volley', cleave: 'Monowire 3-Hit Slash', hammer: 'Solar Reactor Slam', revolver: 'Twin Hex-Shot', lance: 'Soul-Code Lance' };
        const effCd = (def.primaryCooldown / (1 + (session?.stats.haste || 0) / 100)).toFixed(2);
        const keyLbl = resolveActionKeyLabel('primary', glyphs.primary);
        return {
          kicker: `PRIMARY ATTACK · [${keyLbl}]${isRmb ? ' · BOUND TO RMB' : ''}`,
          title: pNames[def.primaryStyle] || 'Primary Attack',
          accent: def.color,
          iconHTML: `<span class="tip-svg-icon">${PRIMARY_ICONS[def.primaryStyle] || PRIMARY_ICONS.bolt}</span>`,
          badges: [
            { text: '0 FLUX', tone: 'pos' },
            { text: `${effCd}s CADENCE`, tone: 'gold' },
            { text: `RANGE ${def.range}m`, tone: 'neutral' },
            ...(isRmb ? [{ text: 'RMB ACTIVE', tone: 'pos' }] : []),
          ],
          body: `Zero-cost signature attack. Every 3rd rapid hit unleashes a heavy 1.65× AoE Combo Finisher! Passive: ${def.passiveName} — ${def.passiveDesc}`,
          footer: inputDevice === 'kbm'
            ? `Left-Click, Enter, or [${keyLbl}] · Drag HUD socket to swap slots · [B] Customize Controls`
            : `Press or hold ${glyphs.primary} to chain 3-hit combos`,
        };
      }
      if (arg.startsWith('skill-')) {
        const slot = Number(arg.slice(-1));
        const sp = effectiveSkillSpec(hero, classId, slot);
        const effCd = Math.max(0.8, sp.cd * cdrFactor).toFixed(1);
        const cIcons = CLASS_SKILL_ICONS[classId] || [];
        const ico = sp.morph > 0 ? skillEmblemSVG(sp.icon, sp.color, def.secondary) : (cIcons[slot] || skillEmblemSVG(sp.icon, sp.color));
        const keyMap = resolveActionKeyLabel(arg, [glyphs.sk0, glyphs.sk1, glyphs.sk2][slot]);
        return {
          kicker: `CLASS SKILL ${slot + 1} · [${keyMap}]${isRmb ? ' · BOUND TO RMB' : ''}`,
          title: `${sp.name}${sp.coreRank > 0 ? ` (Rank ${sp.coreRank})` : ''}`,
          accent: sp.color,
          iconHTML: `<span class="tip-svg-icon">${ico}</span>`,
          badges: [
            { text: `${sp.cost} FLUX`, tone: 'cyan' },
            { text: `${effCd}s CD`, tone: 'gold' },
            ...(isRmb ? [{ text: 'RMB ACTIVE', tone: 'pos' }] : []),
          ],
          body: sp.desc,
          aspectHTML: `<div class="tip-aspect"><strong>✦ ${esc(sp.vfxBadge)}</strong><span>Customize Morphs in [K] Constellation · Substitute slot or rebind keys in [B] Controls.</span></div>`,
          footer: inputDevice === 'kbm'
            ? `Press [${keyMap}] or click · Drag socket to swap slots · Right-Click socket to bind RMB`
            : `Press ${keyMap} to unleash`,
        };
      }
      if (arg === 'ult') {
        const u = effectiveUltimateSpec(hero, classId);
        const effCd = Math.max(4.5, u.cd * cdrFactor).toFixed(1);
        const keyLbl = resolveActionKeyLabel('ult', glyphs.ult);
        return {
          kicker: `AWAKENING ULTIMATE · [${keyLbl}]${isRmb && u.unlocked ? ' · BOUND TO RMB' : ''}`,
          title: u.name,
          accent: '#ffd86b',
          iconHTML: `<span class="tip-svg-icon">${skillEmblemSVG(u.icon, u.color, '#ffd147')}</span>`,
          badges: u.unlocked
            ? [{ text: `${u.cost} FLUX`, tone: 'cyan' }, { text: `${effCd}s CD`, tone: 'gold' }, ...(isRmb ? [{ text: 'RMB ACTIVE', tone: 'pos' }] : [])]
            : [{ text: 'LOCKED', tone: 'neg' }, { text: `${st.points} PTS READY`, tone: st.points > 0 ? 'gold' : 'neutral' }],
          body: u.desc,
          footer: u.unlocked
            ? `Press [${keyLbl}] or click · Drag socket to swap slots · Right-Click socket to bind RMB`
            : 'Click this socket or press K to unlock in your Skill Constellation!',
        };
      }
      if (arg === 'evade') {
        const evMaxCd = session ? Math.max(1.6, (session.player.evadeCdDuration || 3.2) * (1 - Math.min(0.45, (session.stats.cdr || 0) / 100))).toFixed(1) : '3.2';
        const keyLbl = resolveActionKeyLabel('evade', glyphs.evade);
        return {
          kicker: `TACTICAL CYBER-STEP · [${keyLbl}]${isRmb ? ' · BOUND TO RMB' : ''}`,
          title: 'Phase Evade & Perfect Counter',
          accent: '#38e8ff',
          iconHTML: `<span class="tip-svg-icon">${UTILITY_ICONS.evade}</span>`,
          badges: [
            { text: `CHARGES: ×${session?.player.evadeCharges ?? 2}/2`, tone: 'gold' },
            { text: `${evMaxCd}s RECHARGE`, tone: 'cyan' },
            ...(isRmb ? [{ text: 'RMB ACTIVE', tone: 'pos' }] : []),
          ],
          body: 'Dashes rapidly with brief invulnerability frames. Dodging through an enemy strike triggers PERFECT EVADE: restores +16 Flux and guarantees your next attack is a Critical Strike!',
          footer: inputDevice === 'kbm'
            ? `Press [${keyLbl}] or Middle-Click · Drag socket to swap slots · Right-Click socket to bind RMB`
            : `Press ${glyphs.evade} to dash`,
        };
      }
      if (arg === 'hp-pot') {
        const keyLbl = resolveActionKeyLabel('hp-pot', glyphs.hpPot);
        return {
          kicker: `CONSUMABLE · [${keyLbl}]${isRmb ? ' · BOUND TO RMB' : ''}`,
          title: `Nano-Stim Injector (×${hero.hpPots}/20)`,
          accent: '#ff3868',
          iconHTML: `<span class="tip-svg-icon">${UTILITY_ICONS.hpPot}</span>`,
          badges: [{ text: '+52% MAX LIFE', tone: 'pos' }, { text: `STOCK ${hero.hpPots}/20`, tone: 'gold' }],
          body: 'Instantly mends torn bio-tissue for 52% of Maximum Life. Starter charges refill free when resting at Vesper’s Bio-Sanctum.',
          footer: `Press [${keyLbl}] or click · Drag socket to swap slots · Optional Auto-Stim in Settings`,
        };
      }
      if (arg === 'flux-pot') {
        const keyLbl = resolveActionKeyLabel('flux-pot', glyphs.fluxPot);
        return {
          kicker: `CONSUMABLE · [${keyLbl}]${isRmb ? ' · BOUND TO RMB' : ''}`,
          title: `Aether Flux Cell (×${hero.fluxPots}/20)`,
          accent: '#38b6ff',
          iconHTML: `<span class="tip-svg-icon">${UTILITY_ICONS.fluxPot}</span>`,
          badges: [{ text: '+60% MAX FLUX', tone: 'cyan' }, { text: `STOCK ${hero.fluxPots}/20`, tone: 'gold' }],
          body: 'Floods your neural conduits with concentrated Astral Flux (+60% Max Flux) to sustain intense skill & Ultimate rotations.',
          footer: `Press [${keyLbl}] or click · Drag socket to swap slots · Refill at Vesper’s Bio-Sanctum (22 ¤)`,
        };
      }
      if (arg === 'portal') {
        const inDungeon = session?.world.zone === 'dungeon';
        const keyLbl = resolveActionKeyLabel('portal', glyphs.portal);
        return {
          kicker: `DIMENSIONAL WARP · [${keyLbl}]${isRmb ? ' · BOUND TO RMB' : ''}`,
          title: inDungeon ? 'Open Rift Town Portal' : hero.portalFloor > 0 ? `Return to Floor ${hero.portalFloor} Rift` : 'Rift Town Portal',
          accent: '#4ef2ff',
          iconHTML: `<span class="tip-svg-icon">${UTILITY_ICONS.portal}</span>`,
          badges: [{ text: inDungeon ? 'INSTANT EXTRACT' : hero.portalFloor > 0 ? `FLOOR ${hero.portalFloor}` : 'STANDBY', tone: 'cyan' }],
          body: inDungeon
            ? 'Tears open a two-way dimensional rift back to Sanctum Plaza so you can rest, temper gear, and buy potions without losing your floor!'
            : hero.portalFloor > 0
              ? `Steps back through your open Rift Portal directly into Dungeon Floor ${hero.portalFloor}.`
              : 'Available inside any dungeon vault to warp safely back to Sanctum Town.',
          footer: `Press [${keyLbl}] or click · Drag socket to swap slots`,
        };
      }
    }

    if (kind === 'vital') {
      if (!session) return null;
      const p = session.player;
      const s = session.stats;
      if (arg === 'hp') {
        return {
          kicker: 'OPERATIVE VITALITY',
          title: `Life Globe · ${Math.ceil(p.hp)} / ${s.maxHp}`,
          accent: '#ff3868',
          badges: [
            { text: `${Math.round((p.hp / Math.max(1, s.maxHp)) * 100)}% LIFE`, tone: p.hp / s.maxHp < 0.3 ? 'neg' : 'pos' },
            ...(p.ward > 0 ? [{ text: `+${Math.round(p.ward)} WARD`, tone: 'cyan' }] : []),
          ],
          body: 'Depleting Life triggers an emergency Soul-Link recall to Sanctum Town (all gear, XP, and satchel loot stay 100% safe!).',
          footer: `Defense: ${s.def} · Life Leech: ${s.leech}% · Nano-Stims: ×${hero.hpPots}`,
        };
      }
      if (arg === 'flux') {
        return {
          kicker: 'ARCANE RESOURCE',
          title: `Astral Flux · ${Math.floor(p.flux)} / ${s.maxFlux}`,
          accent: '#38b6ff',
          badges: [{ text: `${Math.round((p.flux / Math.max(1, s.maxFlux)) * 100)}% FLUX`, tone: 'cyan' }],
          body: 'Powers your 3 Class Skills and Awakening Ultimate. Passively regenerates every second and surges on Primary hits & Perfect Evades.',
          footer: `Cooldown Haste: ${s.cdr}% · Aether Cells: ×${hero.fluxPots}`,
        };
      }
      if (arg === 'xp') {
        const nextXp = xpForNextLevel(hero.level);
        const pct = Math.min(100, Math.round((hero.xp / nextXp) * 100));
        return {
          kicker: `OPERATIVE PROGRESSION · LEVEL ${hero.level}`,
          title: `${fmt(hero.xp)} / ${fmt(nextXp)} XP (${pct}%)`,
          accent: '#f0c35a',
          badges: [
            { text: `${hero.points} ATTR PTS`, tone: hero.points > 0 ? 'gold' : 'neutral' },
            { text: `${st.points} SKILL PTS`, tone: st.points > 0 ? 'cyan' : 'neutral' },
          ],
          body: 'Every level-up permanently increases base Life, Flux, Attack, Spell Power & Defense, plus awards +3 Attribute Points [I] and +1 Constellation Mastery Point [K].',
          footer: `Deepest Vault Reached: Floor ${hero.deepest}`,
        };
      }
      if (arg === 'ward') {
        return {
          kicker: 'HARDLIGHT BARRIER',
          title: `Active Ward · ${Math.round(p.ward)}`,
          accent: '#4ef2ff',
          body: 'Absorbs incoming monster hits before your Life pool takes damage. Granted by Sanctum Rest, Paladin Bulwark, and Shrine shields.',
        };
      }
    }

    if (kind === 'buff') {
      if (arg === 'blessing' && hero.blessing > 0) {
        const b = BLESSINGS[hero.blessing];
        return {
          kicker: `SANCTUM BLESSING · ${hero.blessingFloors} FLOOR${hero.blessingFloors === 1 ? '' : 'S'} LEFT`,
          title: b.name,
          accent: '#3dff9e',
          iconHTML: `<span class="tip-svg-icon">${BLESSING_ICONS[b.id] || ''}</span>`,
          body: b.desc,
          footer: 'Renew anytime at Vesper’s Bio-Sanctum in Town',
        };
      }
      const bd = BUFF_DESCRIPTIONS[arg];
      if (!bd) return null;
      return {
        kicker: bd.kicker,
        title: bd.title,
        accent: bd.accent,
        body: bd.body,
      };
    }

    if (kind === 'target') {
      if (!session) return null;
      const boss = arg === 'boss' ? session.world.monsters.find(m => m.rank >= 3 && m.hp > 0) : null;
      const foe = boss || ctx.resolveActiveTargetMonster?.(session);
      if (!foe) return null;
      const afxRows = (foe.affixes || []).map(a =>
        `<div class="tip-stat-row"><span>★ ${esc(a)}</span><b class="tip-stat-val">${esc(AFFIX_DESCRIPTIONS[a] || 'Elite augmentation')}</b></div>`
      ).join('');
      return {
        kicker: foe.rank >= 3 ? `FLOOR ${session.world.floor} ABYSSAL SOVEREIGN` : foe.rank === 2 ? 'ELITE CHAMPION THREAT' : `VAULT MONSTER · FLOOR ${session.world.floor}`,
        title: foe.name,
        accent: foe.rank >= 3 ? '#ff7b29' : foe.rank === 2 ? '#ffd166' : '#ff5577',
        badges: [
          { text: `HP ${Math.ceil(foe.hp)} / ${Math.ceil(foe.maxHp)}`, tone: 'neg' },
          ...(foe.shield > 0 ? [{ text: `WARD ${Math.ceil(foe.shield)}`, tone: 'cyan' }] : []),
        ],
        body: foe.rank >= 3
          ? 'Slaying a Floor Sovereign awards massive XP, high-rarity relics, and +1 Constellation Mastery Point on milestone clears!'
          : foe.rank === 2
            ? 'Elite Champions wield dangerous cyber-affixes and drop superior loot & Creds.'
            : 'Hostile cyber-arcane denizen of the vaults.',
        statsHTML: afxRows ? `<div class="tip-stat-list">${afxRows}</div>` : '',
        footer: 'Press [ or ] to cycle target lock',
      };
    }

    if (kind === 'title-class') {
      const cDef = CLASS_DEFS[arg];
      const cHero = progress.heroes[arg];
      if (!cDef || !cHero) return null;
      const cTree = SKILL_TREES[arg];
      return {
        kicker: cDef.badge,
        title: `${cDef.name} · ${cDef.title}`,
        accent: cDef.color,
        iconHTML: artThumbHTML(CLASS_PORTRAIT_CELL[arg], cDef.color),
        badges: [
          { text: `LV.${cHero.level}`, tone: 'gold' },
          { text: cHero.deepest > 0 ? `BEST FLOOR ${cHero.deepest}` : 'NEW OPERATIVE', tone: 'cyan' },
          { text: `${fmt(cHero.creds)} ¤`, tone: 'neutral' },
        ],
        body: cDef.summary,
        statsHTML: `<div class="tip-stat-list">
          <div class="tip-stat-row"><span>Base Life / Flux</span><b class="tip-stat-val">${cDef.base.hp} HP / ${cDef.base.flux} FX</b></div>
          <div class="tip-stat-row"><span>Base ATK / MAG / DEF</span><b class="tip-stat-val">${cDef.base.atk} / ${cDef.base.mag} / ${cDef.base.def}</b></div>
          <div class="tip-stat-row"><span>Awakening Ultimate</span><b class="tip-stat-val">${esc(cTree.ultimate.core.name)}</b></div>
        </div>`,
        aspectHTML: `<div class="tip-aspect"><strong>Passive · ${esc(cDef.passiveName)}</strong><span>${esc(cDef.passiveDesc)}</span></div>`,
        footer: 'Click or press 1–5 / Arrow keys to select operative',
      };
    }

    if (kind === 'title-skill') {
      const cTree = SKILL_TREES[classId];
      if (arg === 'ult') {
        const u = cTree.ultimate;
        const ultK = prefs ? getAbilityBoundCombo(prefs, classId, 'ult') : '4·X';
        return {
          kicker: `AWAKENING ULTIMATE · [${ultK}]`,
          title: u.core.name,
          accent: '#ffd86b',
          iconHTML: `<span class="tip-svg-icon">${skillEmblemSVG(u.core.icon, u.core.color, '#ffd147')}</span>`,
          badges: [{ text: `✦ ${u.core.vfxBadge}`, tone: 'gold' }],
          body: u.core.desc,
          statsHTML: `<div class="tip-stat-list">
            <div class="tip-stat-row"><span>Ascension A</span><b class="tip-stat-val">${esc(u.ascA.name)}</b></div>
            <div class="tip-stat-row"><span>Ascension B</span><b class="tip-stat-val">${esc(u.ascB.name)}</b></div>
          </div>`,
          footer: 'Unlockable in [K] Constellation · Re-assign hotkey or slot in [B] Controls',
        };
      }
      const idx = Number(arg);
      const sk = def.skills[idx];
      const doc = cTree.doctrines[idx];
      const ico = (CLASS_SKILL_ICONS[classId] || [])[idx] || '';
      const skKey = prefs ? getAbilityBoundCombo(prefs, classId, `skill-${idx}`) : sk.key;
      return {
        kicker: `SIGNATURE SKILL ${idx + 1} · [${skKey}]`,
        title: sk.name,
        accent: doc.color,
        iconHTML: `<span class="tip-svg-icon">${ico}</span>`,
        badges: [{ text: `${sk.cost} FLUX`, tone: 'cyan' }, { text: `${sk.cd}s CD`, tone: 'gold' }],
        body: sk.desc,
        statsHTML: `<div class="tip-stat-list">
          <div class="tip-stat-row"><span>Morph A</span><b class="tip-stat-val">${esc(doc.morphA.name)}</b></div>
          <div class="tip-stat-row"><span>Morph B</span><b class="tip-stat-val">${esc(doc.morphB.name)}</b></div>
          <div class="tip-stat-row"><span>Keystone</span><b class="tip-stat-val">${esc(doc.keystone.name)}</b></div>
        </div>`,
        footer: `Doctrine Spire: ${doc.title}`,
      };
    }

    if (kind === 'blessing') {
      const b = BLESSINGS[Number(arg)];
      if (!b) return null;
      const isAct = hero.blessing === b.id && hero.blessingFloors > 0;
      return {
        kicker: 'SANCTUM RELIQUARY BLESSING · 3 FLOORS',
        title: b.name,
        accent: '#3dff9e',
        iconHTML: `<span class="tip-svg-icon">${BLESSING_ICONS[b.id] || ''}</span>`,
        badges: [
          { text: `${b.cost} ¤`, tone: 'gold' },
          ...(isAct ? [{ text: `ACTIVE (${hero.blessingFloors}F)`, tone: 'pos' }] : []),
        ],
        body: b.desc,
        footer: hero.creds >= b.cost ? 'Click Imbue to attune for your next 3 dungeon floors' : `Need ${b.cost - hero.creds} more ¤`,
      };
    }

    if (kind === 'waypoint') {
      const f = Number(arg);
      const bm = biomeForFloor(f);
      const sc = monsterScaleForFloor(f);
      const isBoss = f % 5 === 0;
      return {
        kicker: isBoss ? `★ SOVEREIGN BOSS VAULT · FLOOR ${f}` : `ATTUNED WAYPOINT · FLOOR ${f}`,
        title: bm.name,
        accent: isBoss ? '#ff7b29' : bm.neon,
        badges: [
          { text: `FOE HP ×${sc.hp.toFixed(1)}`, tone: 'neg' },
          { text: `FOE ATK ×${sc.dmg.toFixed(1)}`, tone: 'neutral' },
          { text: `LOOT iLVL ${f}`, tone: 'gold' },
        ],
        body: isBoss
          ? 'An Abyssal Sovereign rules this vault! Defeating the Sovereign unlocks deeper tiers, showers Rare+ relics, and grants bonus Mastery on first clear.'
          : 'Teleport directly into this dungeon sector. Every 3rd floor reached permanently attunes a new Astral Waypoint.',
        footer: `Click to warp directly to Floor ${f}`,
      };
    }

    if (kind === 'topbar') {
      if (arg === 'zone' && session) {
        if (session.world.zone === 'town') {
          return {
            kicker: 'SAFE SANCTUARY HUB',
            title: 'Sanctum Plaza',
            accent: '#38e8ff',
            body: 'Visit Vesper’s Bio-Sanctum for free healing & blessings, Kael’s Chrome Armory to buy & temper gear, or walk East down the causeway to enter the Abyssal Vaults.',
            footer: 'Click any floating world station plaque to walk over automatically',
          };
        }
        const f = session.world.floor;
        const sc = monsterScaleForFloor(f);
        return {
          kicker: `ABYSSAL VAULT · FLOOR ${f}`,
          title: session.world.theme.name,
          accent: session.world.theme.neon || '#38e8ff',
          badges: [{ text: `THREAT ×${sc.hp.toFixed(1)}`, tone: 'neg' }, { text: `LOOT iLVL ${f}`, tone: 'gold' }],
          body: 'Explore rooms, smash casks, claim shrines, and locate the Descent Stairs (or slay the Floor Sovereign on every 5th floor) to push deeper.',
          footer: 'Press Tab to toggle Tactical Automap · Press T for Town Portal',
        };
      }
      if (arg === 'sound') {
        return {
          kicker: 'PROCEDURAL AUDIO ENGINE',
          title: sound.settings.muted ? 'Audio Muted (Click to Unmute)' : 'Cyber-Arcane Soundtrack Active',
          accent: '#f0c35a',
          badges: [
            { text: `MUSIC ${Math.round(sound.settings.music * 100)}%`, tone: 'cyan' },
            { text: `SFX ${Math.round(sound.settings.effects * 100)}%`, tone: 'gold' },
          ],
          body: 'Synthesizes dynamic gothic-cyberpunk music and combat sound effects in real time. Adjust individual volumes in Menu [Esc].',
          footer: 'Shortcut: Press M to toggle mute anytime',
        };
      }
    }

    if (kind === 'footer') {
      const recs = recordsFromState(progress);
      if (arg === 'renown') {
        return {
          kicker: 'AUTOMATIC LEADERBOARD METRICS',
          title: 'Operative Renown & All-Time Bests',
          accent: '#f0c35a',
          statsHTML: `<div class="tip-stat-list">
            <div class="tip-stat-row"><span>Best Renown</span><b class="tip-stat-val">${fmt(recs.renown)} pts</b></div>
            <div class="tip-stat-row"><span>Deepest Vault</span><b class="tip-stat-val">Floor ${recs.depth}</b></div>
            <div class="tip-stat-row"><span>Monsters Slain</span><b class="tip-stat-val">${fmt(recs.slain)}</b></div>
          </div>`,
          body: 'Renown combines your operatives’ levels, deepest vault floors, monsters vanquished, and equipped relic tiers. Signed-in personal bests publish automatically!',
        };
      }
      if (arg === 'save') {
        return {
          kicker: 'PERSISTENCE & CLOUD VAULT',
          title: document.getElementById('save-status')?.textContent || 'Sanctum Save Status',
          accent: '#38e8ff',
          body: 'All 5 operative classes, equipped cyber-relics, constellations, and waypoints save automatically on this device and sync to your More AI Slop account when signed in.',
        };
      }
    }

    // Declarative inline tooltip fallback (data-tip-title / data-tip-body / data-tip-kicker / data-tip-footer)
    if (el.dataset.tipTitle) {
      return {
        kicker: el.dataset.tipKicker || 'CYBER SANCTUM',
        title: el.dataset.tipTitle,
        accent: el.dataset.tipAccent || '#f0c35a',
        body: el.dataset.tipBody || '',
        footer: el.dataset.tipFooter || '',
      };
    }

    return null;
  }

  function renderData(data) {
    const badgesHTML = data.badges?.length
      ? `<div class="tip-badges">${data.badges.map(b => `<span class="tip-badge tone-${b.tone || 'neutral'}">${esc(b.text)}</span>`).join('')}</div>`
      : '';
    tipEl.style.setProperty('--tip-accent', data.accent || '#f0c35a');
    tipEl.innerHTML = `
      <div class="tip-head">
        ${data.iconHTML || ''}
        <div class="tip-head-copy">
          <span class="tip-kicker">${esc(data.kicker || 'CYBER SANCTUM')}</span>
          <strong class="tip-title">${esc(data.title)}</strong>
          ${badgesHTML}
        </div>
      </div>
      ${data.body ? `<p class="tip-body">${esc(data.body)}</p>` : ''}
      ${data.statsHTML || ''}
      ${data.aspectHTML || ''}
      ${data.footer ? `<div class="tip-footer">${esc(data.footer)}</div>` : ''}
    `;
    activeTitle = data.title || '';
  }

  function showForAnchor(anchor, cx = NaN, cy = NaN) {
    const data = resolveData(anchor);
    if (!data) {
      hide();
      return;
    }
    currentAnchor = anchor;
    renderData(data);
    ensureTopLayer();
    tipEl.classList.add('is-visible');
    tipEl.setAttribute('aria-hidden', 'false');
    visible = true;
    positionNearPoint(cx, cy, anchor.getBoundingClientRect());
  }

  function findTipAnchor(target) {
    if (!target || typeof target.closest !== 'function') return null;
    return target.closest('[data-tip-kind], [data-tip-title]');
  }

  document.addEventListener('pointerover', e => {
    if (e.pointerType === 'touch') return;
    lastClientX = e.clientX;
    lastClientY = e.clientY;
    const anchor = findTipAnchor(e.target);
    if (!anchor) {
      if (visible) hide();
      return;
    }
    if (anchor !== currentAnchor || !visible) {
      showForAnchor(anchor, e.clientX, e.clientY);
    }
  }, { passive: true });

  document.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    lastClientX = e.clientX;
    lastClientY = e.clientY;
    if (!visible) {
      const anchor = findTipAnchor(e.target);
      if (anchor) showForAnchor(anchor, e.clientX, e.clientY);
      return;
    }
    if (currentAnchor && !currentAnchor.isConnected) {
      const next = findTipAnchor(e.target);
      if (next) showForAnchor(next, e.clientX, e.clientY);
      else hide();
      return;
    }
    positionNearPoint(e.clientX, e.clientY, currentAnchor?.getBoundingClientRect());
  }, { passive: true });

  document.addEventListener('pointerout', e => {
    if (!visible || !currentAnchor) return;
    const rel = e.relatedTarget;
    if (rel && currentAnchor.contains?.(rel)) return;
    const nextAnchor = findTipAnchor(rel);
    if (nextAnchor) {
      showForAnchor(nextAnchor, lastClientX, lastClientY);
    } else {
      hide();
    }
  }, { passive: true });

  document.addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch') hide();
  }, { capture: true, passive: true });

  document.addEventListener('focusin', e => {
    const ctx = getContext();
    if (ctx.isTouchLayout?.()) return;
    const anchor = findTipAnchor(e.target);
    if (!anchor || anchor.id === 'modal-close' || anchor.id === 'btn-enter') return;
    // Show anchored tooltip when navigating menus/HUD via Keyboard or Controller
    if (!ctx.mouseAimActive || anchor.closest('#modal')) {
      showForAnchor(anchor, NaN, NaN);
    }
  });

  document.addEventListener('focusout', e => {
    if (currentAnchor && e.target === currentAnchor && !currentAnchor.matches(':hover')) {
      hide();
    }
  });

  document.addEventListener('scroll', () => {
    if (visible && Number.isFinite(lastClientX)) {
      const elAtPoint = document.elementFromPoint(lastClientX, lastClientY);
      const next = findTipAnchor(elAtPoint);
      if (next) showForAnchor(next, lastClientX, lastClientY);
      else hide();
    } else if (visible) {
      hide();
    }
  }, { capture: true, passive: true });

  window.addEventListener('blur', hide);
  window.addEventListener('resize', hide);

  return {
    hide,
    refresh() {
      if (!visible) return;
      if (currentAnchor && currentAnchor.isConnected) {
        showForAnchor(currentAnchor, lastClientX, lastClientY);
      } else if (Number.isFinite(lastClientX) && Number.isFinite(lastClientY)) {
        const elAtPoint = document.elementFromPoint(lastClientX, lastClientY);
        const next = findTipAnchor(elAtPoint);
        if (next) showForAnchor(next, lastClientX, lastClientY);
        else hide();
      } else {
        hide();
      }
    },
    onModalToggle(isOpen) {
      if (!isOpen) {
        hide();
      } else if (visible) {
        ensureTopLayer();
      }
    },
    inspectState() {
      return { visible, title: activeTitle };
    },
  };
}
