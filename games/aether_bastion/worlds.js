// Deterministic world rules: forecasts and combat use this same schedule.
// Transient hazards replay from the saved preparation checkpoint after a reload.
export const WORLD_EVENTS=Object.freeze({
  monsoon:{name:'Monsoon rain',kind:'weather',icon:'☂',color:'#8edfff',description:'Physical attack towers lose 15% range. Storm Conductors deal 35% more damage.',start:5,duration:20},
  sandstorm:{name:'Shifting sands',kind:'weather',icon:'≋',color:'#efd49a',description:'Attack towers lose 20% range. Siege Mortars and relay auras are unaffected.',start:5,duration:18},
  spores:{name:'Sporefall',kind:'weather',icon:'✧',color:'#c5e890',description:'Invaders regenerate 0.3% of their maximum health each second. Poison damage rises 50%.',start:5,duration:20},
  lightning:{name:'Lightning convergence',kind:'special',icon:'ϟ',color:'#b7edff',description:'Every 5 seconds a marked invader draws a lightning strike, damaging nearby enemies.',start:8,duration:20},
  cache:{name:'Relic supply cache',kind:'special',icon:'◈',color:'#ffe0a0',description:'Secure a supply cache during its 12-second window for extra building gold.',start:10,duration:12},
  bloodmoon:{name:'Blood moon',kind:'special',icon:'◐',color:'#ff9dc8',description:'Invaders move 15% faster, but every kill earns 50% more gold.',start:10,duration:18},
  tide:{name:'Rising tide',kind:'weather',icon:'≈',color:'#8ee9e1',description:'Invaders move 18% slower. Sunforge direct damage and all lingering burns deal 25% less damage.',start:5,duration:20},
  bloom:{name:'Pearl bloom',kind:'special',icon:'✺',color:'#f1bbdf',description:'All magic towers deal 30% more direct damage as the reef lights up.',start:10,duration:16},
  magnetic:{name:'Magnetic squall',kind:'weather',icon:'⌁',color:'#a5dfff',description:'Technology attack towers fire 20% slower. Magic towers and relay auras are unaffected.',start:5,duration:18},
  alignment:{name:'Great gear alignment',kind:'special',icon:'⚙',color:'#ffe2a5',description:'Technology attack towers fire 50% faster. This also offsets an active magnetic squall.',start:10,duration:16},
  lowgravity:{name:'Gravity ebb',kind:'weather',icon:'◇',color:'#c4bdff',description:'Invaders move 12% faster. Physical attack towers gain 20% range; relay auras stay unchanged.',start:5,duration:20},
  conjunction:{name:'Astral conjunction',kind:'special',icon:'✧',color:'#c2edff',description:'Meteor, Overdrive and Stasis cooldowns recharge twice as fast. Active ability durations stay unchanged.',start:10,duration:16},
});
export const WORLD_RULES=Object.freeze({
  tempest:{weather:'monsoon',special:'lightning',tagline:'Ride the storm. Harness the lightning.'},
  dunes:{weather:'sandstorm',special:'cache',tagline:'Fight through the dust. Recover the relics.'},
  hollow:{weather:'spores',special:'bloodmoon',tagline:'A living forest. A hungry moon.'},
  coral:{weather:'tide',special:'bloom',tagline:'Read the tides. Wake the sleeping reef.'},
  clockwork:{weather:'magnetic',special:'alignment',tagline:'Weather the squall. Time your machinery.'},
  astral:{weather:'lowgravity',special:'conjunction',tagline:'Hold the star-road. Harness the conjunction.'},
});
export function forecast(map,wave){
  const rules=WORLD_RULES[map];if(!rules)return[];
  const ids=[];if(wave>=2&&wave%3!==1)ids.push(rules.weather);if(wave%4===0)ids.push(rules.special);
  return ids.map(id=>({id,...WORLD_EVENTS[id],end:WORLD_EVENTS[id].start+WORLD_EVENTS[id].duration}));
}
export function worldAt(map,wave,time=0){
  const schedule=forecast(map,wave),active=schedule.filter(e=>time>=e.start&&time<e.end);
  const has=id=>active.some(e=>e.id===id);
  return{schedule,active,range:has('sandstorm')?.8:has('monsoon')?.85:1,stormDamage:has('monsoon')?1.35:1,poisonDamage:has('spores')?1.5:1,regeneration:has('spores')?.003:0,enemySpeed:has('bloodmoon')?1.15:has('tide')?.82:has('lowgravity')?1.12:1,bounty:has('bloodmoon')?1.5:1,
    flameDamage:has('tide')?.75:1,magicDamage:has('bloom')?1.3:1,techRate:(has('magnetic')?.8:1)*(has('alignment')?1.5:1),physicalRange:has('lowgravity')?1.2:1,cooldownRate:has('conjunction')?2:1};
}
export function weatherStats(stats,tower,world){
  const sheltered=tower.type==='relay'||tower.type==='mortar'&&world.active.some(e=>e.id==='sandstorm');
  const rain=world.active.some(e=>e.id==='monsoon');
  const tech=stats.track==='tech'&&tower.type!=='relay';
  return{...stats,range:stats.range*(sheltered||rain&&stats.track==='magic'?1:world.range)*(tech?world.physicalRange:1),damage:stats.damage*(tower.type==='storm'?world.stormDamage:1)*(stats.track==='magic'?world.magicDamage:1)*(tower.type==='flame'?world.flameDamage:1),interval:stats.interval/(tech?world.techRate:1)};
}
export const cacheGold=wave=>50+wave*3;
