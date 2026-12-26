export const WAVE_COUNT=16;
export const MAPS={
  verdant:{name:'Verdant Gate',label:'01 · The first frontier',description:'Long bends, sheltered groves. A good place to learn the art of defense.',difficulty:'Recommended',hp:1,reward:1,ground:0x426957,grass:0x62846b,stone:0x707e87,sky:0x172b3d,accent:'#81e8c5',
    path:[[-6,-2],[-3,-2],[-3,2],[0,2],[0,-2],[3,-2],[3,2],[6,2]],
    pads:[[-5,0],[-4,-3],[-4,1],[-2,0],[-1,3],[1,1],[1,-3],[2,0],[4,-1],[4,3],[5,1],[-1,-3]]},
  ember:{name:'Ember Crossing',label:'02 · The shattered forge',description:'Armored invaders cross an ancient foundry. Magic breaks their iron ranks.',difficulty:'Veteran',hp:1.15,reward:1.25,ground:0x64534d,grass:0x876347,stone:0x78635e,sky:0x302333,accent:'#ffbb86',
    path:[[-6,2],[-4,2],[-4,-2],[0,-2],[0,2],[3,2],[3,-2],[6,-2]],
    pads:[[-5,0],[-3,1],[-3,-3],[-2,-1],[-1,1],[1,-1],[1,3],[2,0],[4,1],[4,-3],[5,-1],[-2,3]]},
  glacier:{name:'Moonfrost Reach',label:'03 · The silent rift',description:'A cold, swift invasion. Slow the advance and build for long sightlines.',difficulty:'Expert',hp:1.3,reward:1.5,ground:0x577784,grass:0x97b7bb,stone:0x718a9d,sky:0x152039,accent:'#ace8ff',
    path:[[-6,-3],[-4,-3],[-4,1],[-1,1],[-1,-2],[2,-2],[2,2],[6,2]],
    pads:[[-5,-1],[-3,-2],[-3,2],[-2,0],[0,0],[0,3],[1,-3],[3,-1],[3,3],[4,1],[5,3],[-2,-3]]},
  tempest:{name:'Tempest Atoll',label:'04 · The stormbound coast',description:'Rain sweeps a shattered coast. Shorter physical sightlines make lightning and magic valuable allies.',difficulty:'Stormbound',hp:1.12,reward:1.35,ground:0x426f72,grass:0x59988c,stone:0x637f91,sky:0x152f46,accent:'#8edfff',
    path:[[-6,-2],[-2,-2],[-2,2],[2,2],[2,-2],[5,-2],[5,2],[6,2]],
    pads:[[-5,0],[-4,-3],[-3,1],[-1,0],[-1,3],[1,0],[1,-3],[3,0],[3,3],[4,-3],[4,1],[0,-3]]},
  dunes:{name:'Sunscar Dunes',label:'05 · The buried empire',description:'A winding spiral guards a sunken relic. Prepare for sandstorms and seize the caches revealed by the wind.',difficulty:'Relic hunter',hp:1.22,reward:1.6,ground:0xb48c5c,grass:0xb99963,stone:0x9b7354,sky:0x3d3040,accent:'#efce92',
    path:[[-6,2],[-4,2],[-4,-3],[4,-3],[4,2],[0,2],[0,-.5],[2,-.5]],
    pads:[[-5,0],[-3,1],[-3,-2],[-2,-1],[-1,3],[1,3],[2,-2],[3,0],[5,-1],[5,3],[-2,3],[1,1]]},
  hollow:{name:'Mycelium Hollow',label:'06 · Beneath the blood moon',description:'Luminous spores mend the invaders. Poison thrives here, and the blood moon rewards a dangerous defense.',difficulty:'Moonstruck',hp:1.26,reward:1.75,ground:0x514368,grass:0x8985a2,stone:0x695475,sky:0x24172f,accent:'#ecacd9',
    path:[[-6,-1],[-4,-1],[-4,3],[-1,3],[-1,-2],[3,-2],[3,2],[6,2]],
    pads:[[-5,1],[-3,-2],[-3,2],[-2,0],[0,2],[1,0],[1,-3],[2,0],[4,-1],[4,3],[5,1],[-2,-3]]},
  coral:{name:'Coral Crown',label:'07 · The drowned sanctuary',description:'A reef causeway curls around luminous tidal pools. Rising water slows the invasion but dampens flame; the pearl bloom empowers magic.',difficulty:'Tidekeeper',hp:1.2,reward:1.6,ground:0x528e89,grass:0x77b9aa,stone:0x9ab6b0,sky:0x123c50,accent:'#8af2de',
    path:[[-6,0],[-4,0],[-4,-3],[0,-3],[0,0],[-2,0],[-2,3],[3,3],[3,-1],[6,-1]],
    pads:[[-5,-2],[-5,2],[-3,-2],[-1,-1],[-3,2],[1,1],[1,-2],[2,2],[4,1],[4,-2],[5,0],[-1,1]]},
  clockwork:{name:'Clockwork Meridian',label:'08 · The engine of ages',description:'Brass bridges zigzag through a vast celestial machine. Magnetic squalls strain your mechanisms until the great gears align.',difficulty:'Machinist',hp:1.24,reward:1.8,ground:0x5d646d,grass:0x9b8d6a,stone:0x8b8176,sky:0x252b40,accent:'#f8d18f',
    path:[[-6,2],[-4,2],[-4,-2],[-1,-2],[1,0],[-1,2],[2,2],[4,0],[2,-2],[6,-2]],
    pads:[[-5,0],[-5,3],[-3,-3],[-2,0],[-3,1],[-.25,0],[0,-3],[2,0],[3,3],[5,-1],[5,2],[1,3.2]]},
  astral:{name:'Astral Causeway',label:'09 · At the edge of infinity',description:'A fractured star-road winds between floating obelisks. Low gravity accelerates invaders and extends physical reach; a rare conjunction recharges abilities.',difficulty:'Starwarden',hp:1.3,reward:2,ground:0x41465e,grass:0x858cb9,stone:0x646981,sky:0x151529,accent:'#c4bdff',
    path:[[-6,-3],[-2,-3],[0,-1],[-3,2],[0,2],[2,0],[2,-3],[5,-3],[5,2],[6,2]],
    pads:[[-5,-1],[-4,-2],[-4,1],[-.3,.8],[-2,3],[.8,-.2],[1,-3],[3,-1],[3,2],[4,-2],[4,3],[0,-3]]},
};
export const TOWERS={
  sentry:{name:'Bolt Sentry',short:'Sentry',track:'tech',cost:75,damage:15,range:2.6,interval:.65,color:'#f5be73',icon:'sentry',text:'Fast, precise bolts. Reliable against unshielded enemies.'},
  ember:{name:'Ember Spire',short:'Ember',track:'magic',cost:90,damage:32,range:2.5,interval:1.1,color:'#c39cff',icon:'ember',text:'Arcane fire ignores stone armor and splashes nearby foes.'},
  frost:{name:'Frost Prism',short:'Frost',track:'magic',cost:115,damage:13,range:2.65,interval:.9,color:'#86e2ff',requires:'frost',text:'Chills enemies to half speed. A perfect support for heavy hitters.'},
  mortar:{name:'Siege Mortar',short:'Mortar',track:'tech',cost:145,damage:62,range:3.45,interval:2.25,color:'#ffc883',requires:'artillery',text:'Explosive shells punish tightly packed formations.'},
  storm:{name:'Storm Conductor',short:'Storm',track:'magic',cost:195,damage:39,range:2.8,interval:1.15,color:'#c5b3ff',requires:'tempest',text:'Lightning leaps between four enemies. Made for crowds.'},
  rail:{name:'Dawn Railgun',short:'Railgun',track:'tech',cost:220,damage:105,range:4.3,interval:1.85,color:'#79ebdb',requires:'railgun',text:'Armor-piercing energy lances strike a whole line of enemies.'},
  venom:{name:'Venom Bloom',short:'Venom',track:'magic',cost:135,damage:8,range:2.65,interval:1.45,color:'#abeb83',requires:'venom',text:'Spores poison a cluster for 4 seconds. Poison does not stack; upgrades strengthen it.'},
  void:{name:'Void Lantern',short:'Void',track:'magic',cost:205,damage:20,range:2.7,interval:1.9,color:'#f1a5e5',requires:'singularity',text:'Gravity pulses slow a cluster and make it take 20% more damage for 2 seconds.'},
  flame:{name:'Sunforge Battery',short:'Sunforge',track:'tech',cost:150,damage:22,range:2.15,interval:.65,color:'#ff9b60',requires:'combustion',text:'A broad flame cone burns enemies for 3 seconds. Short range, excellent coverage.'},
  relay:{name:'Aether Relay',short:'Relay',track:'tech',cost:130,damage:0,range:2.8,interval:1,color:'#83e5df',requires:'relay',text:'Nearby attack towers gain 15% damage and 12% fire rate. Overlapping relays do not stack.'},
};
export const RESEARCH={
  arcana:{name:'Arcane attunement',track:'magic',cost:1,requires:[],row:0,text:'+20% damage for every magic tower.'},
  frost:{name:'Cryomancy',track:'magic',cost:2,requires:['arcana'],row:1,text:'Unlock the Frost Prism. Slow the advance.'},
  resonance:{name:'Far-reaching runes',track:'magic',cost:2,requires:['arcana'],row:1,text:'+0.45 range to all magic towers.'},
  tempest:{name:'Storm binding',track:'magic',cost:3,requires:['frost'],row:2,text:'Unlock the chain-lightning Storm Conductor.'},
  meteor:{name:'Celestial fire',track:'magic',cost:3,requires:['resonance'],row:2,text:'Unlock Meteor: a devastating targeted blast.'},
  archmage:{name:'Archmage covenant',track:'magic',cost:4,requires:['tempest','meteor'],row:3,text:'+35% magic damage. Frost slows last longer.'},
  engineering:{name:'Precision gears',track:'tech',cost:1,requires:[],row:0,text:'Technology towers fire 15% faster.'},
  artillery:{name:'Heavy ordnance',track:'tech',cost:2,requires:['engineering'],row:1,text:'Unlock the explosive Siege Mortar.'},
  optics:{name:'Prismatic optics',track:'tech',cost:2,requires:['engineering'],row:1,text:'+0.55 range to technology towers.'},
  railgun:{name:'Flux acceleration',track:'tech',cost:3,requires:['artillery'],row:2,text:'Unlock the armor-piercing Dawn Railgun.'},
  overdrive:{name:'Reactor overdrive',track:'tech',cost:3,requires:['optics'],row:2,text:'Unlock Overdrive: all towers fire twice as fast for 8 seconds.'},
  automation:{name:'Autonomous foundry',track:'tech',cost:4,requires:['railgun','overdrive'],row:3,text:'+20% kill gold and another 25% technology fire rate.'},
  venom:{name:'Verdant alchemy',track:'magic',cost:2,requires:['arcana'],row:1,branch:'Alchemy',text:'Unlock Venom Bloom: lingering poison for clustered invaders.'},
  corrosion:{name:'Caustic spores',track:'magic',cost:2,requires:['venom'],row:2,branch:'Alchemy',text:'Poison lasts 6 seconds and strips 25 percentage points of physical armor.'},
  singularity:{name:'Event horizon',track:'magic',cost:3,requires:['resonance'],row:2,branch:'Gravity',text:'Unlock Void Lantern: slow and expose groups to +20% damage.'},
  permafrost:{name:'Brittle winter',track:'magic',cost:2,requires:['frost'],row:2,branch:'Elements',text:'Chilled enemies take 20% more magic damage.'},
  conductivity:{name:'Forked heavens',track:'magic',cost:2,requires:['tempest'],row:3,branch:'Elements',text:'Storm lightning leaps to six targets with less damage falloff.'},
  chronostasis:{name:'Stillness of time',track:'magic',cost:3,requires:['singularity','frost'],row:3,branch:'Gravity',text:'Unlock Stasis: slow the entire invasion to 20% speed for 4 seconds.'},
  combustion:{name:'Solar combustion',track:'tech',cost:2,requires:['engineering'],row:1,branch:'Combustion',text:'Unlock the Sunforge Battery and its burning flame cone.'},
  napalm:{name:'Everlasting embers',track:'tech',cost:2,requires:['combustion'],row:2,branch:'Combustion',text:'Sunforge burns last 5 seconds and deal 50% more damage.'},
  relay:{name:'Resonant network',track:'tech',cost:2,requires:['optics'],row:2,branch:'Support',text:'Unlock Aether Relay: nearby towers gain damage and fire rate.'},
  capacitors:{name:'Harmonic capacitors',track:'tech',cost:3,requires:['relay'],row:3,branch:'Support',text:'Relay auras grant another 10% damage and 10% fire rate.'},
  shrapnel:{name:'Fragmentation shells',track:'tech',cost:2,requires:['artillery'],row:2,branch:'Ordnance',text:'Mortar blast radius increases from 1.35 to 1.8.'},
  salvage:{name:'Modular construction',track:'tech',cost:2,requires:['engineering'],row:1,branch:'Economy',text:'Recover 85% of a tower’s investment when selling, instead of 70%.'},
};
export const ENEMIES={
  crawler:{name:'Rift crawler',hp:1,speed:1,armor:0,ward:0,leak:1,color:0x795f9e},
  runner:{name:'Shade runner',hp:.6,speed:1.65,armor:0,ward:0,leak:1,color:0xcd83a4},
  shell:{name:'Ironclad',hp:1.8,speed:.73,armor:.5,ward:0,leak:2,color:0xa99477},
  wisp:{name:'Spell wisp',hp:.85,speed:1.2,armor:0,ward:.55,leak:1,color:0x76d5d6},
  brute:{name:'Rift brute',hp:2.4,speed:.68,armor:.2,ward:.15,leak:2,color:0x8c728f},
  boss:{name:'The hollow colossus',hp:12,speed:.5,armor:.25,ward:.25,leak:8,color:0xa56dad},
};
export const towerAvailable=(run,type)=>Object.hasOwn(TOWERS,type)&&(!TOWERS[type].requires||run.research.includes(TOWERS[type].requires));
// Auras use the strongest nearby relay; overlapping support never multiplies buffs.
export function relayBonus(run,tower){
  if(tower.type==='relay'||!MAPS[run.map]?.pads[tower.pad])return{damage:0,rate:0};
  const [x,z]=MAPS[run.map].pads[tower.pad];let level=0;
  for(const relay of run.towers??[])if(relay.type==='relay'){
    const [rx,rz]=MAPS[run.map].pads[relay.pad],range=TOWERS.relay.range+(relay.level-1)*.18+(run.research.includes('optics')?.55:0);
    if(Math.hypot(rx-x,rz-z)<=range)level=Math.max(level,relay.level);
  }
  const capacitor=run.research.includes('capacitors')?.1:0;
  return level?{damage:.15+(level-1)*.05+capacitor,rate:.12+(level-1)*.04+capacitor}:{damage:0,rate:0};
}
export function towerStats(run,tower){
  const t=TOWERS[tower.type],has=id=>run.research.includes(id),magic=t.track==='magic',aura=relayBonus(run,tower);
  return {...t,aura,damage:t.damage*(1+(tower.level-1)*.75)*(magic?(1+(has('arcana')?.2:0)+(has('archmage')?.35:0)):1)*(1+aura.damage),
    range:t.range+(tower.level-1)*.18+(has(magic?'resonance':'optics')?(magic?.45:.55):0),
    interval:t.interval/((1+(tower.level-1)*.13+(magic?0:(has('engineering')?.15:0)+(has('automation')?.25:0)))*(1+aura.rate))};
}
export const sellValue=(run,tower)=>Math.floor(towerInvestment(tower)*(run.research.includes('salvage')?.85:.7));
export const upgradeCost=tower=>Math.round(TOWERS[tower.type].cost*(tower.level===1?.8:1.25));
export const towerInvestment=tower=>TOWERS[tower.type].cost+(tower.level>=2?Math.round(TOWERS[tower.type].cost*.8):0)+(tower.level>=3?Math.round(TOWERS[tower.type].cost*1.25):0);
export function wavePlan(wave,map='verdant'){
  const count=7+Math.floor(wave*1.4),types=[];
  for(let i=0;i<count;i++){
    let type=wave>=3&&i%4===0?'runner':'crawler';
    if(wave>=4&&i%5===2)type='shell';if(wave>=5&&i%6===3)type='wisp';if(wave>=7&&i%7===4)type='brute';
    if(map==='ember'&&wave>=3&&i%5===1)type='shell';if(map==='glacier'&&i%4===1)type='runner';
    if(map==='coral'&&wave>=4&&i%6===1)type='runner';if(map==='clockwork'&&wave>=4&&i%6===1)type='shell';if(map==='astral'&&wave>=5&&i%7===1)type='wisp';types.push(type);
  }
  if(wave===8||wave===16)types.splice(Math.floor(count/2),0,'boss');
  return types;
}
