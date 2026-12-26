import {TRAIN_CAPACITY} from './progress.js';
export const TRAIN_TYPES={
  local:{name:'Local',capacity:TRAIN_CAPACITY.local,speed:72,dwell:.7,surcharge:0,color:'#bc633f',summary:'3 parcels · balanced speed',role:'An affordable all-rounder for everyday village connections.'},
  courier:{name:'Courier',capacity:TRAIN_CAPACITY.courier,speed:108,dwell:.4,surcharge:30,color:'#397f88',summary:'2 parcels · 50% faster',role:'Quick journeys and short stops. Ideal for distant express deliveries.'},
  freight:{name:'Freight',capacity:TRAIN_CAPACITY.freight,speed:54,dwell:1,surcharge:60,color:'#5b6485',summary:'6 parcels · 25% slower',role:'Clears busy queues in larger loads. Give it express track to keep traffic flowing.'}
};
export const trainType=t=>TRAIN_TYPES[t?.kind||'local']||TRAIN_TYPES.local;
export const DAILY_RULES={
  classic:{name:'Classic dispatch',description:'The original daily railway. Deliver 80 parcels to earn its stamp.',goal:80},
  express:{name:'Express Post',description:'Couriers cost 25 coins less. Prompt arrivals earn 3 extra coins.',goal:90},
  freight:{name:'Freight Fair',description:'Freight engines cost 40 coins less. Every arrival earns 1 extra coin.',goal:100},
  bridges:{name:'Bridge Festival',description:'Begin with 3 bridges and 8 extra rails. Open up both riverbanks.',goal:80},
  market:{name:'Market Parade',description:'Parcels arrive 25% more often. Every delivery earns 2 extra coins.',goal:110}
};
export const ruleForSeed=seed=>['express','freight','bridges','market'][seed%4];
export const dailyRule=s=>DAILY_RULES[s?.rule||'classic']||DAILY_RULES.classic;
export const LIVERY_ART={
  heritage:{name:'Heritage',body:null,trim:'#efca72',description:'The valley’s original brass and enamel.'},
  coastal:{name:'Coastal Blue',body:'#3569aa',trim:'#f1e1ae',description:'Earn the First Post badge.'},
  brass:{name:'Golden Railway',body:'#b48734',trim:'#fff0b4',description:'Grow a town into a city.'},
  midnight:{name:'Midnight Mail',body:'#4e4a78',trim:'#d5c9f1',description:'Complete a dated Daily dispatch.'},
  festival:{name:'Festival Green',body:'#3d8062',trim:'#f4c76a',description:'Complete a calendar-week objective.'}
};
