/* Permanent engineering and run-only refits. All prices use credits earned in play. */
(() => {
  'use strict';
  const KEY = 'neonstrike-workshop-v1';
  const cap = (value, max) => Number.isFinite(value) ? Math.max(0, Math.min(max, Math.floor(value))) : 0;
  const upgrades = [
    {id:'reactor',name:'Hot-core reactor',icon:'◈',category:'weapons',costs:[220,480,850,1400,2200],description:'Projectiles deal 10% more damage per rank.',effect:r=>`+${r*10}% weapon damage`},
    {id:'cycler',name:'Flux accelerator',icon:'≋',category:'weapons',costs:[260,560,1050,1750],description:'Cycle your main weapons 8% faster per rank.',effect:r=>`+${r*8}% firing speed`},
    {id:'rack',name:'Precharged arsenal',icon:'⋮',category:'weapons',costs:[700,1700],description:'Launch with an extra weapon level per rank. P cores still evolve it to level 5.',effect:r=>`Start at weapon level ${1+r}`},
    {id:'signature',name:'Signature system',icon:'✣',category:'weapons',costs:[500,1100,2100],description:'Unlock this fighter’s exclusive weapon system.',effect:r=>`Signature rank ${r}`},
    {id:'plating',name:'Titanium weave',icon:'⬡',category:'defense',costs:[200,460,850,1400],description:'Add one permanent hull segment per rank.',effect:r=>`+${r} maximum hull`},
    {id:'aegis',name:'Aegis shield',icon:'◇',category:'defense',costs:[380,900,1700],description:'Absorb one hit per charge. Recover a charge after 12 seconds without being hit.',effect:r=>`${r} regenerating shield charge${r===1?'':'s'}`},
    {id:'capacitor',name:'Phase capacitor',icon:'ϟ',category:'defense',costs:[300,700,1300],requires:'aegis',description:'Recover each shield charge 1.25 seconds sooner per rank. Requires Aegis shield.',effect:r=>`${12-r*1.25}s shield recharge`},
    {id:'repair',name:'Dockside nanites',icon:'✚',category:'defense',costs:[450,1100],description:'Repair one hull per rank at each of the three field refits.',effect:r=>`Repair ${r} hull at each refit`},
    {id:'thrusters',name:'Vector thrusters',icon:'»',category:'systems',costs:[180,400,780],description:'Gain 7% flight speed per rank, including touch and mouse steering.',effect:r=>`+${r*7}% movement speed`},
    {id:'tractor',name:'Tractor array',icon:'◎',category:'systems',costs:[140,320,650],description:'Pull supply cores from 45 pixels farther away per rank.',effect:r=>`${115+r*45}px pickup range`},
    {id:'bounty',name:'Salvage license',icon:'¤',category:'systems',costs:[400,950,1800],description:'Earn 15% more credits from enemy takedowns per rank.',effect:r=>`+${r*15}% takedown credits`},
    {id:'ordnance',name:'Nova magazine',icon:'✧',category:'systems',costs:[500,1200],description:'Start each flight with one extra nova per rank, and carry one more.',effect:r=>`${2+r} starting novas · ${4+r} capacity`}
  ];
  const signatures = [
    {name:'Crosswind repeaters',description:'Wing-mounted guns fire a piercing crossfire every fourth / third / second volley.',effect:r=>r?`Crossfire every ${5-r} volleys`:'Wing repeaters offline'},
    {name:'Arc conductor',description:'Weapon impacts arc to 1 / 2 / 3 nearby enemies for 35% damage. One discharge every 0.12 seconds.',effect:r=>`Chain to ${r} nearby target${r===1?'':'s'}`},
    {name:'Blast chamber',description:'Seeker impacts splash nearby enemies for 55% damage. Each rank expands the blast radius.',effect:r=>r?`${34+r*14}px missile blast radius`:'Missile splash offline'},
    {name:'Focusing crystal',description:'Amplify the solar beam by 10% and pierce one more target per rank. Power cores unlock mild guidance at level 3.',effect:r=>`+${r*10}% beam damage · +${r} pierced targets`},
    {name:'Superconductor',description:'Lose less energy at each lightning hop and bridge wider gaps. Each rank adds 2.5 percentage points of retention and 12 pixels of reach.',effect:r=>`+${r*2.5}% hop retention · +${r*12}px jump range`},
    {name:'Gyroforge',description:'Enlarge every blade by 2 pixels per rank and recover 5% more of its outbound damage on the return pass.',effect:r=>`+${r*2}px blade radius · +${r*5}% return damage`}
  ];
  // A shared drone fleet with one freely swappable companion per fighter.
  const droneTypes = [
    {id:'wasp',name:'Wasp',role:'BURST INTERCEPTOR',color:'#6ee7d5',costs:[480,1000,1800],description:'Tracks the nearest enemy ahead and peppers it with quick, aimed bursts.',tiers:['2 bolts per burst · 1s cycle','3 bolts per burst · 1.15s cycle','4 stronger bolts · 1.2s cycle']},
    {id:'prism',name:'Prism',role:'PIERCING LANCE',color:'#b69bff',costs:[620,1150,2000],description:'Fires a straight ion lance through formations. Line up enemies to make every pulse count.',tiers:['14 damage · pierces 2 targets','19 damage · pierces 3 targets','25 damage · pierces 4 targets']},
    {id:'comet',name:'Comet',role:'SEEKER POD',color:'#ffbc70',costs:[680,1250,2200],description:'Homing micro-rockets chase evasive targets. The final tier adds a small splash blast.',tiers:['1 seeker · 21 damage · 2s cycle','2 seekers · 15 damage each','2 seekers · 20 damage + splash']},
    {id:'halo',name:'Halo',role:'POINT DEFENSE',color:'#6ee7d5',costs:[750,1200,2100],description:'Zaps the closest incoming bullets near your fighter, then recharges. No protection from collisions.',tiers:['Intercept 2 bullets · 8s recharge','Intercept 3 bullets · 7s recharge','Intercept 4 bullets · 6s recharge']}
  ];
  const refits = [
    {id:'overclock',name:'Redline drive',icon:'ϟ',category:'WEAPON',color:'#ffbc70',description:'+25% firing speed. Feed the sky a little more thunder.',pair:'With Drone escort: drones fire twice as fast.'},
    {id:'arc',name:'Storm conductor',icon:'⌁',category:'WEAPON',color:'#b69bff',description:'Weapon hits arc at 35% power to two targets. Tempest instead gains two native chain hops.',pair:'With Chrono wake: longer arcs slow their targets.'},
    {id:'splitter',name:'Prism fork',icon:'⋔',category:'WEAPON',color:'#b69bff',description:'Every volley adds two diagonal piercing bolts.',pair:'Extra bolts inherit your reactor and critical hits.'},
    {id:'drone',name:'Drone escort',icon:'⟡',category:'SYSTEM',color:'#6ee7d5',description:'Two orbiting drones fire independently at nearby targets.',pair:'With Redline drive: double drone firing speed.'},
    {id:'crit',name:'Deadeye optics',icon:'⊕',category:'WEAPON',color:'#ffbc70',description:'25% of projectiles deal 2.2× damage.',pair:'With Ember rounds: critical hits double the burn.'},
    {id:'glass',name:'Glass reactor',icon:'◈',category:'TRADEOFF',color:'#ff8297',description:'+45% weapon damage, but lose 2 maximum hull. Minimum hull is 1.',pair:'A shield can protect a very dangerous glass cannon.'},
    {id:'aegis',name:'Borrowed halo',icon:'◇',category:'DEFENSE',color:'#6ee7d5',description:'Gain two rechargeable shield charges immediately.',pair:'With Prism retaliation: stronger shield counterattacks.'},
    {id:'retaliation',name:'Prism retaliation',icon:'✳',category:'DEFENSE',color:'#b69bff',description:'Gain one shield charge. Each blocked hit fires an eight-way counterattack.',pair:'With Borrowed halo: counterattacks deal double damage.'},
    {id:'repair',name:'Scrap surgeon',icon:'✚',category:'DEFENSE',color:'#6ee7d5',description:'Repair one hull every 28 takedowns. Starts counting now.',pair:'Sustain your run by staying on the offensive.'},
    {id:'chrono',name:'Chrono wake',icon:'◷',category:'SYSTEM',color:'#b69bff',description:'Hostile bullets slow by 32% within 135 pixels of your ship.',pair:'With Storm conductor: chain lightning also slows enemies.'},
    {id:'graze',name:'Graze capacitor',icon:'◎',category:'DEFENSE',color:'#6ee7d5',description:'Gain one shield charge. Every 12 grazes restore a charge.',pair:'Close calls become fuel. Grazing never requires a hit.'},
    {id:'salvager',name:'Goldrush protocol',icon:'¤',category:'SYSTEM',color:'#ffbc70',description:'Earn 35% more takedown credits for the rest of this flight.',pair:'With Vacuum bloom: every P core earns 8 extra credits.'},
    {id:'magnet',name:'Vacuum bloom',icon:'⊙',category:'SYSTEM',color:'#6ee7d5',description:'+130 pickup range. Power cores also repair one hull.',pair:'With Goldrush protocol: P cores mint bonus credits.'},
    {id:'nova',name:'Supernova payload',icon:'✧',category:'WEAPON',color:'#ffbc70',description:'+60% nova damage, two extra novas now, and +2 carrying capacity.',pair:'Emergency escape meets a very large explosion.'},
    {id:'echo',name:'Ghost battery',icon:'≋',category:'WEAPON',color:'#b69bff',description:'Every fifth volley releases a seven-way piercing echo.',pair:'Echoes inherit reactor damage and Deadeye optics.'},
    {id:'burn',name:'Ember rounds',icon:'♨',category:'WEAPON',color:'#ff8297',description:'Hits ignite targets for 20 damage per second over 1.8 seconds. Burns refresh, not stack.',pair:'With Deadeye optics: critical hits ignite at 40 damage per second.'},
    {id:'rally',name:'Last-light engine',icon:'↟',category:'TRADEOFF',color:'#ff8297',description:'At half hull or below, gain +35% damage and +20% firing speed.',pair:'A reactive boost when the flight gets dangerous.'},
    {id:'barrier',name:'Repulsor pulse',icon:'◉',category:'DEFENSE',color:'#6ee7d5',description:'Every 9 seconds, erase hostile bullets within 160 pixels.',pair:'Leaves a safe pocket; bosses remain dangerous beyond it.'}
  ];
  const synergies = [
    {ids:['arc','chrono'],name:'Storm cage',description:'Longer chain lightning slows its targets.'},
    {ids:['drone','overclock'],name:'Wing command',description:'Drone escorts fire twice as fast.'},
    {ids:['aegis','retaliation'],name:'Prism shell',description:'Shield counterattacks deal double damage.'},
    {ids:['salvager','magnet'],name:'Salvage reactor',description:'Every power core earns 8 credits.'},
    {ids:['burn','crit'],name:'Starfire',description:'Critical hits ignite a stronger burn.'}
  ];
  const shipCount=6;
  function fresh(){return{version:2,credits:0,lifetime:0,flights:0,wins:0,highest:1,ships:Array.from({length:shipCount},()=>({})),discovered:[],drones:{},droneLoadouts:Array(shipCount).fill(null)};}
  function sanitize(input){
    const p=fresh();if(!input||typeof input!=='object'||![1,2].includes(input.version))return p;
    for(const key of ['credits','lifetime','flights','wins'])p[key]=cap(input[key],99999999);
    p.highest=Math.max(1,cap(input.highest,8));
    p.ships=p.ships.map((_,i)=>Object.fromEntries(upgrades.map(u=>[u.id,cap(input.ships?.[i]?.[u.id],u.costs.length)])));
    p.discovered=refits.filter(r=>Array.isArray(input.discovered)&&input.discovered.includes(r.id)).map(r=>r.id);
    p.drones=Object.fromEntries(droneTypes.map(d=>[d.id,cap(input.drones?.[d.id],d.costs.length)]));
    p.droneLoadouts=p.droneLoadouts.map((_,i)=>droneTypes.some(d=>d.id===input.droneLoadouts?.[i]&&p.drones[d.id]>0)?input.droneLoadouts[i]:null);
    return p;
  }
  class Store {
    constructor(storage){
      this.storage=storage;this.persistent=!!storage;this.profile=fresh();
      try{const value=storage?.getItem(KEY);if(value){try{this.profile=sanitize(JSON.parse(value));}catch{this.profile=fresh();}}}catch{this.persistent=false;}
      this.save();
    }
    save(){if(!this.persistent)return;try{this.storage.setItem(KEY,JSON.stringify(this.profile));}catch{this.persistent=false;}}
    purchase(ship,id){
      const u=upgrades.find(u=>u.id===id);if(!Number.isInteger(ship)||ship<0||ship>=shipCount||!u)return{ok:false,reason:'Unknown upgrade.'};
      const ranks=this.profile.ships[ship],rank=ranks[id]||0,cost=u.costs[rank];
      if(cost===undefined)return{ok:false,reason:'Already fully engineered.'};
      if(u.requires&&!ranks[u.requires])return{ok:false,reason:'Install Aegis shield first.'};
      if(this.profile.credits<cost)return{ok:false,reason:`Earn ${cost-this.profile.credits} more credits.`};
      this.profile.credits-=cost;ranks[id]=rank+1;this.save();return{ok:true,cost,rank:rank+1};
    }
    purchaseDrone(ship,id){
      const d=droneTypes.find(d=>d.id===id);
      if(!Number.isInteger(ship)||ship<0||ship>=shipCount||!d)return{ok:false,reason:'Unknown drone or fighter.'};
      const rank=this.profile.drones[id]||0,cost=d.costs[rank];
      if(cost===undefined)return{ok:false,reason:'Drone already at maximum tier.'};
      if(this.profile.credits<cost)return{ok:false,reason:`Earn ${cost-this.profile.credits} more credits.`};
      this.profile.credits-=cost;this.profile.drones[id]=rank+1;
      if(!this.profile.droneLoadouts[ship])this.profile.droneLoadouts[ship]=id;
      this.save();return{ok:true,cost,rank:rank+1};
    }
    equipDrone(ship,id){
      if(!Number.isInteger(ship)||ship<0||ship>=shipCount)return false;
      if(id!==null&&!droneTypes.some(d=>d.id===id&&this.profile.drones[id]>0))return false;
      this.profile.droneLoadouts[ship]=id;this.save();return true;
    }
    earn(amount){const n=cap(amount,100000);this.profile.credits=Math.min(99999999,this.profile.credits+n);this.profile.lifetime=Math.min(99999999,this.profile.lifetime+n);this.save();return n;}
    finish(won,depth){this.profile.flights++;if(won){this.profile.wins++;this.profile.highest=Math.min(8,Math.max(this.profile.highest,depth+1));}this.save();}
    discover(id){if(refits.some(r=>r.id===id)&&!this.profile.discovered.includes(id)){this.profile.discovered.push(id);this.save();}}
  }
  function stats(profile,ship){const r=profile.ships[ship]||{};return{
    damage:1+(r.reactor||0)*.1,rate:1+(r.cycler||0)*.08,hull:r.plating||0,shield:r.aegis||0,recharge:12-(r.capacitor||0)*1.25,
    repair:r.repair||0,speed:1+(r.thrusters||0)*.07,magnet:115+(r.tractor||0)*45,bounty:1+(r.bounty||0)*.15,
    bombs:2+(r.ordnance||0),bombMax:4+(r.ordnance||0),level:1+(r.rack||0),signature:r.signature||0
  };}
  function random(seed){let value=seed>>>0;return()=>{value+=0x6D2B79F5;let t=value;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
  function offers(owned,rng=Math.random){
    const pool=refits.filter(r=>!owned.includes(r.id));
    for(let i=pool.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
    const combo=pool.find(r=>synergies.some(s=>s.ids.includes(r.id)&&s.ids.some(id=>owned.includes(id))));
    if(combo&&rng()<.7){pool.splice(pool.indexOf(combo),1);pool.unshift(combo);}
    return pool.slice(0,3);
  }
  globalThis.StrikeProgression={KEY,shipCount,upgrades,signatures,droneTypes,refits,synergies,fresh,sanitize,Store,stats,random,offers};
})();
