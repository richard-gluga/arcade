import {TECH,BRANCHES} from './content.js';

// Experience is derived from archived victories. Existing captains retain their
// experience without a new currency, save migration or separate upgrade menu.
export const CREW_RANKS=[['Green',0],['Blooded',100],['Seasoned',300],['Veteran',700],['Elite',1500],['Legend',2500]];
export function veterancy(s){
 const xp=Math.min(2178,Math.max(0,s?.victories||0))*100,level=CREW_RANKS.findLastIndex(([,at])=>xp>=at),[name,at]=CREW_RANKS[level],next=CREW_RANKS[level+1]?.[1]??null;
 return {xp,level,name,next,progress:next===null?1:(xp-at)/(next-at),damage:1+level*.04,repair:1+level*.05,research:1+level*.03};
}
export const FACTION_SALVAGE={
 raider:{blueprints:['lasers','missiles','flak'],tier:0},
 swarm:{blueprints:['tracking','swarmbots','drones'],tier:0},
 leech:{blueprints:['graft','symbiosis','regrowth'],tier:1},
 wraith:{blueprints:['cloak','ghost','timefold'],tier:2},
 sentinel:{blueprints:['memory','sentinel','zero'],tier:3,relic:true},
 titan:{blueprints:['graviton','tides','inertia'],tier:4,relic:true},
};
export function encounterLoot(s,kind){
 const f=FACTION_SALVAGE[kind];if(!f)return null;
 const blueprint=f.blueprints.find(id=>!s.tech.includes(id)&&!s.deck.blueprints.includes(id)&&s.deck.build?.id!==id&&s.research?.id!==id)??null;
 const discovery=blueprint?BRANCHES.find(b=>b.id===TECH[blueprint].branch)?.hidden:null;
 return {blueprint,discovery:discovery&&!s.discoveries.includes(discovery)?discovery:null,relic:!!f.relic,alloy:55+s.sector*15+f.tier*20,data:45+f.tier*15+(blueprint?0:60),fuel:10+f.tier*2,xp:s.victories<2178?100:0};
}
