// Primordia — Evolutionary Timeline, Stage Consequence Traits, Space Archetypes & Expeditions

export const CONSEQUENCE_CARDS = Object.freeze({
  cell: {
    herbivore: {
      id: 'herbivore',
      label: 'Herbivore',
      tone: 'harmony',
      score: 1,
      perk: 'Photosynthetic Regen (+3 HP/s in sunlight & +20% Social Charm)',
    },
    omnivore: {
      id: 'omnivore',
      label: 'Omnivore',
      tone: 'adaptive',
      score: 0,
      perk: 'Adaptive Metabolism (+20% DNA & Food from all sources)',
    },
    carnivore: {
      id: 'carnivore',
      label: 'Carnivore',
      tone: 'power',
      score: -1,
      perk: 'Apex Fangs (+25% Combat Damage & Hunt Feast heal)',
    },
  },
  creature: {
    social: {
      id: 'social',
      label: 'Social',
      tone: 'harmony',
      score: 1,
      perk: 'Starburst Diplomacy (Calms hostile tribes & +25% Concert power)',
    },
    adaptable: {
      id: 'adaptable',
      label: 'Adaptable',
      tone: 'adaptive',
      score: 0,
      perk: 'Pack Ingenuity (+25% Gathering speed & Beast Taming)',
    },
    predator: {
      id: 'predator',
      label: 'Predator',
      tone: 'power',
      score: -1,
      perk: 'Feral Ambush (+25% Raider speed & Chieftain cleave)',
    },
  },
  tribal: {
    friendly: {
      id: 'friendly',
      label: 'Friendly',
      tone: 'harmony',
      score: 1,
      perk: 'Festive Aura (+20% City Happiness & Cultural Broadcast range)',
    },
    industrious: {
      id: 'industrious',
      label: 'Industrious',
      tone: 'adaptive',
      score: 0,
      perk: 'Master Refiners (+25% Spice Derrick & Factory output)',
    },
    aggressive: {
      id: 'aggressive',
      label: 'Aggressive',
      tone: 'power',
      score: -1,
      perk: 'War Foundry (+25% Vehicle Hull & Siege Bombardment)',
    },
  },
  civ: {
    cultural: {
      id: 'cultural',
      label: 'Cultural',
      tone: 'harmony',
      score: 1,
      perk: 'Galactic Harmony (+25 Empire Standing & Beacon conversion)',
    },
    economic: {
      id: 'economic',
      label: 'Economic',
      tone: 'adaptive',
      score: 0,
      perk: 'Spice Syndicate (+30% Spice Sale Margin & Trade Buyout speed)',
    },
    military: {
      id: 'military',
      label: 'Military',
      tone: 'power',
      score: -1,
      perk: 'Dreadnought Capacitor (+35% UFO Laser Power & Colony Turrets)',
    },
  },
});

export const ARCHETYPE_CATALOG = Object.freeze({
  shaman: {
    id: 'shaman',
    name: 'Shaman',
    badge: 'Harmony Mystic',
    powerName: 'Return Ticket',
    cooldown: 35,
    desc: 'Fourfold path of peace. Warps instantly back to your Homeworld with full energy.',
  },
  ecologist: {
    id: 'ecologist',
    name: 'Ecologist',
    badge: 'Biosphere Warden',
    powerName: 'Safari Pulse',
    cooldown: 40,
    desc: 'Protector of life. Instantly stabilizes flora/fauna tiers on the current planet.',
  },
  bard: {
    id: 'bard',
    name: 'Bard',
    badge: 'Starlight Troubadour',
    powerName: 'Soothing Song',
    cooldown: 45,
    desc: 'Charismatic voyager. Pacifies hostile empire fleets and halts attacks for 45s.',
  },
  diplomat: {
    id: 'diplomat',
    name: 'Diplomat',
    badge: 'Concord Envoy',
    powerName: 'Static Cling',
    cooldown: 40,
    desc: 'Skilled mediator. Disables planetary defense turrets peacefully and boosts alliances.',
  },
  wanderer: {
    id: 'wanderer',
    name: 'Scientist',
    badge: 'Cosmic Researcher',
    powerName: 'Atmosphere Wave',
    cooldown: 40,
    desc: 'Balanced intellect. Nudges planet temperature & atmosphere halfway toward habitable T3.',
  },
  trader: {
    id: 'trader',
    name: 'Trader',
    badge: 'Spice Magnate',
    powerName: 'Cash Infusion',
    cooldown: 45,
    desc: 'Master of commerce. Fills colony spice silos immediately and boosts trade standing.',
  },
  knight: {
    id: 'knight',
    name: 'Knight',
    badge: 'Solar Paladin',
    powerName: 'Summon Wingman',
    cooldown: 45,
    desc: 'Honorable protector. Deploys an allied escort UFO that fights alongside you.',
  },
  zealot: {
    id: 'zealot',
    name: 'Zealot',
    badge: 'Ascendant Herald',
    powerName: 'Harmonic Wave',
    cooldown: 55,
    desc: 'Fervent unifier. Captures an orbital colony through overwhelming awe.',
  },
  warrior: {
    id: 'warrior',
    name: 'Warrior',
    badge: 'Apex Conqueror',
    powerName: 'Orbital Barrage',
    cooldown: 40,
    desc: 'Unrelenting might. Unleashes high-energy plasma volleys across enemy targets.',
  },
});

export function evaluateCellTrait(plantsEaten = 0, meatEaten = 0) {
  const total = Math.max(1, plantsEaten + meatEaten);
  const ratio = plantsEaten / total;
  if (ratio >= 0.68) return 'herbivore';
  if (ratio <= 0.32) return 'carnivore';
  return 'omnivore';
}

export function evaluateCreatureTrait(allied = 0, hunted = 0) {
  if (allied > hunted + 1) return 'social';
  if (hunted > allied + 1) return 'predator';
  return 'adaptable';
}

export function evaluateTribalTrait(allied = 0, raided = 0) {
  if (allied >= 4 && raided === 0) return 'friendly';
  if (raided >= 4 && allied === 0) return 'aggressive';
  if (allied > raided) return 'friendly';
  if (raided > allied) return 'aggressive';
  return 'industrious';
}

export function evaluateCivTrait(cultural = 0, economic = 0, military = 0) {
  if (cultural >= economic && cultural >= military && cultural > 0) return 'cultural';
  if (military > cultural && military > economic) return 'military';
  return 'economic';
}

export function deriveSpaceArchetype(lineage) {
  const c1 = CONSEQUENCE_CARDS.cell[lineage?.cellTrait]?.score ?? 0;
  const c2 = CONSEQUENCE_CARDS.creature[lineage?.creatureTrait]?.score ?? 0;
  const c3 = CONSEQUENCE_CARDS.tribal[lineage?.tribalTrait]?.score ?? 0;
  const c4 = CONSEQUENCE_CARDS.civ[lineage?.civTrait]?.score ?? 0;
  const sum = c1 + c2 + c3 + c4; // -4 .. +4

  if (sum >= 4) return 'shaman';
  if (sum === 3) return 'ecologist';
  if (sum === 2) return lineage?.civTrait === 'cultural' ? 'bard' : 'diplomat';
  if (sum === 1) return 'diplomat';
  if (sum === 0) return lineage?.civTrait === 'economic' ? 'trader' : 'wanderer';
  if (sum === -1) return 'knight';
  if (sum === -2) return lineage?.civTrait === 'cultural' ? 'zealot' : 'knight';
  if (sum === -3) return 'zealot';
  return 'warrior';
}

export const EXPEDITION_CATALOG = Object.freeze([
  {
    id: 1,
    stage: 1,
    name: 'Luminous Tidepool',
    goal: 'Reach 650 Growth Biomass & Tidepool Apex across all 4 ocean biomes',
    seed: 91011,
    baseReward: 8_000,
  },
  {
    id: 2,
    stage: 2,
    name: 'Chorus of Dawn',
    goal: 'Ally 3 rival species nests on Emerald Pangaea',
    seed: 92022,
    baseReward: 10_000,
  },
  {
    id: 3,
    stage: 2,
    name: 'Apex Canyon',
    goal: 'Triumph over 3 rival packs or the Canyon Epic',
    seed: 93033,
    baseReward: 12_000,
  },
  {
    id: 4,
    stage: 3,
    name: 'Five-Totem Accord',
    goal: 'Unite all 5 tribes around Whispering Atoll',
    seed: 94044,
    baseReward: 14_000,
  },
  {
    id: 5,
    stage: 4,
    name: 'Spice Archipelago',
    goal: 'Unify every island city on Pelagic-Prime',
    seed: 95055,
    baseReward: 16_000,
  },
  {
    id: 6,
    stage: 5,
    name: 'Genesis of Lazarus-IV',
    goal: 'Terraform barren Lazarus-IV from T0 to a living T3 paradise',
    seed: 96066,
    baseReward: 20_000,
  },
  {
    id: 7,
    stage: 5,
    name: 'Purple Nebula Syndicate',
    goal: 'Amass §25,000 through interstellar spice trading & colonies',
    seed: 97077,
    baseReward: 22_000,
  },
  {
    id: 8,
    stage: 5,
    name: 'Breach the Vortex Core',
    goal: 'Navigate the Core Hegemony blockade and reach the Galactic Center',
    seed: 98088,
    baseReward: 30_000,
  },
]);
