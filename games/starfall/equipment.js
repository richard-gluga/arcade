import { modules, emptyFit } from './progress.js';

export const BRANCHES = [
  { name: 'ARSENAL', color: '#ffbd87', ids: ['damage', 'rate', 'wing'] },
  { name: 'SURVIVAL', color: '#9aefcb', ids: ['hull', 'shield', 'reactor'] },
  { name: 'FLIGHT SYSTEMS', color: '#baa9ff', ids: ['thrusters', 'magnet', 'signature'] },
];
export const EQUIPMENT = {
  damage: { name: 'Plasma forge', icon: '↗', effect: '+20% cannon, missile and escort damage per rank.' },
  rate: { name: 'Pulse accelerator', icon: 'ϟ', effect: 'Cannons fire 10% faster per rank.' },
  wing: { name: 'Prism array', icon: '⋔', effect: 'One extra pair of angled cannon shots per rank.' },
  hull: { name: 'Titanium frame', icon: '⬡', effect: '+1 maximum hull per rank.' },
  shield: { name: 'Aegis reserve', icon: '◈', effect: 'Begin each wave with one shield hit per rank.' },
  reactor: { name: 'Nova capacitor', icon: '✳', effect: '+20% nova damage and kill recharge per rank.' },
  thrusters: { name: 'Vector engines', icon: '»', effect: '+10% thrust; dash cooldown −0.3s per rank.' },
  magnet: { name: 'Recovery field', icon: '◎', effect: '+35 pickup range and +15% capsule duration per rank.' },
  signature: { name: 'Ship mastery', icon: '✧', effect: 'Per rank: Wayfarer +25% throw damage / +30 reach; Wraith +1s echo / −0.2s dash; Bulwark +20% escort fire rate.' },
};
const runWeights = { damage: 2, rate: 2, wing: 5, hull: 1, thrusters: 1, magnet: .5, reactor: 1.5, repair: 0 };
// Locked once per wave. Technology research and unspent currency add no threat.
// Offense grows faster than armor; incoming damage and warning times never scale.
export function threatFor(fit = emptyFit(), upgrades = {}) {
  const rating = Object.entries(modules).reduce((sum, [id, m]) => sum + fit[id] * m.weight, 0) + Object.entries(runWeights).reduce((sum, [id, weight]) => sum + (upgrades[id] || 0) * weight, 0);
  return { rating, armor: 1 + Math.min(1.5, rating * .025), tempo: 1 + Math.min(.28, rating * .0045), speed: 1 + Math.min(.25, rating * .004), extra: Math.min(4, Math.floor(rating / 12)) };
}
