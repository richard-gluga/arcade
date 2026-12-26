// Presentation only: attack selection never reads or changes the chess position.
const define=(piece,rows)=>rows.map(([id,name,style,hits],index)=>Object.freeze({piece,id,name,style,super:index===3,hits:Object.freeze(hits||[.58]),duration:index===3?3.3:2.45}));
export const ATTACKS=Object.freeze({
 p:define('p',[
  ['spear-jab','Spear Jab','jab'],['shield-bash','Shield Bash','shield'],['scout-sweep','Scout Sweep','sweep'],['braveheart-vault','Braveheart Vault','vault']]),
 n:define('n',[
  ['lance-charge','Lance Charge','lance'],['rearing-strike','Rearing Strike','hooves'],['cavalry-wheel','Cavalry Wheel','orbit'],['meteor-gallop','Meteor Gallop','meteor',[.54,.60,.66]]]),
 b:define('b',[
  ['arcane-bolt','Arcane Bolt','bolt'],['rune-prison','Rune Prison','runes'],['chain-lightning','Chain Lightning','lightning',[.50,.58,.66]],['celestial-storm','Celestial Storm','storm',[.50,.58,.66]]]),
 r:define('r',[
  ['stone-fist','Stone Fist','fist'],['seismic-stomp','Seismic Stomp','quake'],['boulder-toss','Boulder Toss','boulder'],['fortress-fall','Fortress Fall','fortress']]),
 q:define('q',[
  ['star-volley','Star Volley','volley',[.50,.58,.66]],['blade-dance','Blade Dance','blades'],['petal-vortex','Petal Vortex','vortex'],['royal-eclipse','Royal Eclipse','eclipse',[.54,.60,.66]]]),
 k:define('k',[
  ['royal-cleave','Royal Cleave','cleave'],['guard-breaker','Guard Breaker','charge'],['crown-pulse','Crown Pulse','crown'],['sovereigns-judgment','Sovereign’s Judgment','judgment']]),
});
for(const list of Object.values(ATTACKS))Object.freeze(list);
export function attackFor(piece,id){return ATTACKS[piece]?.find(a=>a.id===id)||ATTACKS[piece]?.[0]||null;}
export class AttackDirector{
 constructor(random=Math.random){this.random=random;this.states=new Map();}
 next(piece){
  const choices=ATTACKS[piece];if(!choices)throw Error('Unknown piece type.');
  let s=this.states.get(piece);if(!s){s={bag:[],last:-1,cooldown:0};this.states.set(piece,s);}
  // An 8% eligible chance, with at least three ordinary attacks between supers.
  if(s.cooldown===0&&this.random()<.08){s.cooldown=3;return choices[3];}
  s.cooldown=Math.max(0,s.cooldown-1);
  if(!s.bag.length){s.bag=[0,1,2];for(let i=2;i>0;i--){const j=Math.floor(this.random()*(i+1));[s.bag[i],s.bag[j]]=[s.bag[j],s.bag[i]];}if(s.bag.at(-1)===s.last)[s.bag[0],s.bag[2]]=[s.bag[2],s.bag[0]];}
  s.last=s.bag.pop();return choices[s.last];
 }
}
