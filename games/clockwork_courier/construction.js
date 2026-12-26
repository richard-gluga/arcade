import {roadCrossings,cleanGates} from './roadways.js';
import {structurePrice,terrainFactor} from './land.js';
import {pathReserved,network,invalidateNetwork,reconcilePlans} from './network.js';
import {recordSpend} from './operations.js';
import {TRAIN_TYPES} from './fleet.js';
import {repairTrack} from './weather.js';
import {addTrack,bypassTrack,NAMES,townCapacity,connectedTowns} from './core.js';
import {BUILDINGS,buySupply,buildStructure,upgradeTown,foundTown,connectTown} from './economy.js';
export const CONSTRUCTION_NAMES={overpass:'Railway overpass',tunnel:'Railway tunnel',repair:'Railway repair',rails:'Rail supplies',bridge:'River crossing',bypass:'Express railway',engine:'Delivery engine',town:'New town',connection:'Station connection',town_upgrade:'Town expansion',...Object.fromEntries(Object.entries(BUILDINGS).map(([id,b])=>[id,b.name]))};
// Quotes perform the real operation on a copy. Cancelling never spends money or RNG.
export function constructionQuote(s,kind,{townId=0,edgeId=null,from=null,to=null,trainKind='local'}={}){
  const fail=message=>({ok:false,message,kind});if(!s||s.phase!=='running')return fail('Resume your railway before building.');
  if(!Object.hasOwn(CONSTRUCTION_NAMES,kind))return fail('Choose something from the workshop.');
  const next=structuredClone(s);let result,town=next.towns[townId],points=null,description='';
  if(kind==='bridge'){
    if(from===null||to===null)return fail('Choose two stations on opposite riverbanks.');
    result=addTrack(next,from,to);if(result.ok&&!result.bridge)return fail('These stations are on the same bank. Use Build to draw an ordinary railway.');
    points=next.tracks.at(-1)?.points;town=next.towns[to];description=`A visible bridge and railway from ${NAMES[from]} to ${NAMES[to]}. ${result.cost||0} rails and one bridge; owned supplies are used first.`;
  }else if(kind==='overpass'||kind==='tunnel'){
    const edge=next.tracks.find(e=>e.id===edgeId);if(!edge)return fail('Choose an existing railway.');if(edge.structure===kind)return fail('This railway already has that structure.');if(pathReserved(s,edgeId))return fail('An engine has reserved this route. Let its delivery arrive before rebuilding.');const cashCost=structurePrice(edge,kind);if(next.coins<cashCost)return fail(`This project needs ${cashCost} coins.`);const connected=connectedTowns(next).size,oldTime=edge.length/72/(edge.fast?1.65:1)/terrainFactor(edge),roadCount=roadCrossings(next).filter(c=>c.edge===edge.id).length,oldSwitches=network(next).junctions.filter(j=>j.links.some(l=>l.edge===edge.id)).length;edge.structure=kind;invalidateNetwork(next);const disconnected=connected-connectedTowns(next).size;if(disconnected>0)return fail(`This would disconnect ${disconnected} station(s) by removing a switch. Build an alternative connection first.`);next.coins-=cashCost;recordSpend(next,cashCost);reconcilePlans(next);cleanGates(next);result={ok:true,cashCost};points=edge.points;town=next.towns[edge.b];const seconds=Math.max(0,oldTime-edge.length/72/(edge.fast?1.65:1));description=`${NAMES[edge.a]} ↔ ${NAMES[edge.b]}: ${kind==='tunnel'?'tunnel through the hills, protected from storms and flooding':'elevated railway, protected from flooding'}. ${oldSwitches} rail switch(es) and ${roadCount} road crossing(s) separated; no switching between levels. ${seconds>=1?`About ${Math.round(seconds)} seconds faster for a Local engine, before traffic.`:'Crossing queues are removed.'}`;
  }else if(kind==='repair'){
    result=repairTrack(next,edgeId);const edge=next.tracks.find(e=>e.id===edgeId);points=edge?.points;town=next.towns[edge?.b];description=`Repair ${NAMES[edge?.a]} ↔ ${NAMES[edge?.b]}. Reopen this route immediately; trains resume automatically.`;
  }else if(kind==='bypass'){
    if(edgeId===null)return fail('Choose an existing railway on the map or in the list.');
    result=bypassTrack(next,edgeId);const edge=next.tracks.find(e=>e.id===edgeId);points=edge?.points;town=next.towns[edge?.b];description=`${NAMES[edge?.a]} ↔ ${NAMES[edge?.b]} becomes a double track: passing trains and 65% faster travel.`;
  }else if(kind==='town'){result=foundTown(next);town=next.towns[result.town];points=result.ok?next.tracks.at(-1).points:null;description=result.ok?`${NAMES[town.id]} opens here, connected to ${NAMES[result.from]}. New countryside joins your map.`:result.message;}
  else if(!town)return fail('Choose a station.');
  else if(kind==='engine'){result=buySupply(next,'engine',town.id,trainKind);description=TRAIN_TYPES[trainKind]?`${TRAIN_TYPES[trainKind].name} engine at ${NAMES[town.id]}. ${TRAIN_TYPES[trainKind].summary}. ${TRAIN_TYPES[trainKind].role}`:'Choose a train type.';}
  else if(kind==='town_upgrade'){const before=townCapacity(town);result=upgradeTown(next,town.id);description=`${NAMES[town.id]} grows to level ${town.level}: ${before} → ${townCapacity(town)} parcel spaces, more homes and +1 coin per delivery.`;}
  else if(kind==='connection'){result=connectTown(next,town.id);points=result.ok?next.tracks.at(-1).points:null;description=`Connect ${NAMES[town.id]} to the existing network with a visible railway.`;}
  else if(kind==='rails'){result=buySupply(next,'rails');description='Six rail pieces added to your supplies. Use Build, then choose two stations to lay them.';}
  else{const before=townCapacity(town);result=buildStructure(next,town.id,kind);description=`${CONSTRUCTION_NAMES[kind]} at ${NAMES[town.id]}. `+(kind==='warehouse'?`Parcel capacity ${before} → ${townCapacity(town)}.`:BUILDINGS[kind].benefit);}
  return {...result,kind,trainKind,next:result.ok?next:null,town,points,description,message:result.ok?description:result.message,cashCost:result.cashCost??0};
}
export function commitConstruction(s,kind,target){const quote=constructionQuote(s,kind,target);if(quote.ok)Object.assign(s,quote.next);return quote;}
