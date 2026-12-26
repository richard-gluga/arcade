import {parcelTerms} from './land.js';
import {recordSpend} from './operations.js';
import {TRAIN_TYPES} from './fleet.js';
import {PRICES,MAX_TOWNS,MAX_TRAINS,addTrain,addTown,addTrack,quoteTrack,route,distance,townCapacity} from './core.js';
export const BUILDINGS={
  warehouse:{name:'Parcel warehouse',price:PRICES.warehouse,benefit:'Room for 8 extra waiting parcels. Gives a busy town breathing space.',icon:'warehouse'},
  depot:{name:'Engine depot',price:PRICES.depot,benefit:'Trains depart 15% faster and spend less time loading at this station.',icon:'depot'},
  trading_hall:{name:'Trading hall',price:PRICES.trading_hall,benefit:'Earn 3 extra coins for every parcel delivered here.',icon:'trading_hall'}
};
const fail=message=>({ok:false,message});
const playable=s=>s?.phase==='running'&&Number.isSafeInteger(s.coins);
export const enginePrice=(s,kind='local')=>Object.hasOwn(TRAIN_TYPES,kind)?95+25*Math.max(0,s.trains.length-2)+TRAIN_TYPES[kind].surcharge-(s.rule==='express'&&kind==='courier'?25:s.rule==='freight'&&kind==='freight'?40:0):null;
export const townUpgradePrice=t=>t.level>=5?null:[70,110,180,260][t.level-1];
export function supplyOffer(s,item){
  const offers={rails:{name:'6 rail pieces',price:30,amount:6,key:'rails',max:250},bridge:{name:'River bridge',price:65,amount:1,key:'bridges',max:40},bypass:{name:'Express track',price:55,amount:1,key:'bypasses',max:40},engine:{name:'Delivery engine',price:enginePrice(s),amount:1,key:'trains',max:MAX_TRAINS}};
  if(!Object.hasOwn(offers,item))return null;const offer=offers[item];return {...offer,full:(item==='engine'?s.trains.length:s[offer.key])+offer.amount>offer.max};
}
export function buySupply(s,item,townId=null,kind='local'){
  if(!playable(s))return fail('Open the workshop during your railway run.');const offer=supplyOffer(s,item);if(item==='engine'){if(!Object.hasOwn(TRAIN_TYPES,kind))return fail('Choose a train type.');offer.price=enginePrice(s,kind);offer.name=TRAIN_TYPES[kind].name+' engine';}
  if(!offer)return fail('Choose a workshop item.');if(offer.full)return fail('You already have the maximum supply.');if(s.coins<offer.price)return fail(`You need ${offer.price} coins.`);
  if(item==='engine'){if(townId!==null&&!s.towns[townId])return fail('Choose a station for the engine.');addTrain(s,townId??s.towns.reduce((a,b)=>b.parcels.length>a.parcels.length?b:a).id,kind);}else s[offer.key]+=offer.amount;
  s.coins-=offer.price;recordSpend(s,offer.price);return {ok:true,item,cashCost:offer.price,message:`${offer.name} ready for service.`};
}
export function upgradeTown(s,id){
  if(!playable(s)||!s.towns[id])return fail('Choose a town in your railway.');const t=s.towns[id],price=townUpgradePrice(t);
  if(price===null)return fail('This town is fully expanded.');if(s.coins<price)return fail(`You need ${price} coins.`);
  s.coins-=price;recordSpend(s,price);t.level++;return {ok:true,item:'town_upgrade',cashCost:price,message:`Town expanded: room for ${townCapacity(t)} parcels and better delivery income.`};
}
export function buildStructure(s,id,kind){
  if(!playable(s)||!s.towns[id]||!Object.hasOwn(BUILDINGS,kind))return fail('Choose a town and structure.');const t=s.towns[id],b=BUILDINGS[kind];
  if(t.buildings.includes(kind))return fail('This town already has that structure.');if(s.coins<b.price)return fail(`You need ${b.price} coins.`);
  s.coins-=b.price;recordSpend(s,b.price);t.buildings.push(kind);return {ok:true,item:kind,cashCost:b.price,message:`${b.name} opened. ${b.benefit}`};
}
// Expansion quotes run on a disposable candidate, so rejected purchases never spend money or RNG.
export function connectionPlan(s,id){
  if(!s.towns[id]||route(s,0,id,false,true))return fail('This station is already connected.');
  const anchors=s.towns.filter(t=>t.id!==id&&route(s,0,t.id,false,true)).sort((a,b)=>distance(a,s.towns[id])-distance(b,s.towns[id]));
  let first=null;for(const anchor of anchors){const quote=quoteTrack(s,anchor.id,id);const plan={...quote,from:anchor.id,to:id};first??=plan;if(quote.ok)return plan;}
  return first||fail('Connect your first stations to start expanding.');
}
export function connectTown(s,id){
  if(!playable(s))return fail('Resume your railway first.');const plan=connectionPlan(s,id);if(!plan.ok)return plan;
  const result=addTrack(s,plan.from,id);return {...result,item:'connection',from:plan.from,to:id};
}
export function expansionPlan(s){
  if(!playable(s))return fail('Resume your railway first.');if(s.towns.length>=MAX_TOWNS)return fail('All 64 settlements are settled. Expand their buildings instead.');
  if(s.towns.some(t=>!route(s,0,t.id,false,true)))return fail('Connect the existing stations before founding another town.');
  const price=120+(s.towns.length-3)*25,candidate=structuredClone(s),town=addTown(candidate);
  // Quote even when unaffordable so the player can see the complete investment in advance.
  candidate.coins=10000000;const connection=connectionPlan(candidate,town.id);if(!connection.ok)return connection;
  const cashCost=price+connection.cashCost;
  return {...connection,ok:s.coins>=cashCost,cashCost,townPrice:price,town,connectionCost:connection.cashCost,message:s.coins<cashCost?`Save ${cashCost} coins to found and connect this town.`:''};
}
export function foundTown(s){
  const plan=expansionPlan(s);if(!plan.ok)return plan;
  const candidate=structuredClone(s),town=addTown(candidate);candidate.coins-=plan.townPrice;recordSpend(candidate,plan.townPrice);
  const track=addTrack(candidate,plan.from,town.id);if(!track.ok)return track;
  town.parcels.push({to:plan.from,age:0,origin:town.id,...parcelTerms(town,candidate.towns[plan.from])});const origin=candidate.towns[plan.from];if(origin.parcels.length<townCapacity(origin))origin.parcels.push({to:town.id,age:0,origin:origin.id,...parcelTerms(origin,town)});
  Object.assign(s,candidate);return {ok:true,item:'town',town:town.id,from:plan.from,cashCost:plan.cashCost,bridge:track.bridge};
}
