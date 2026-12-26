import {CARS,DISPLAYS,DAYS,EVENTS} from './content.js';

// Stable catalogue IDs are also used by receipts, promises and returning buyers.
export const familyOf=id=>id%6;
export const lineupFor=s=>s?.daily?.lineup??[0,1,2,3,4,5];
export function deliveryFor(month,day){
 const shift=(month-1)*DAYS+day,editions=shift>=4?3:2;
 const lineup=Array.from({length:6},(_,family)=>family+(shift===1?0:Math.floor((shift+family)/2)%editions)*6);
 const stock=CARS.map(()=>0);
 for(const id of lineup)stock[id]=shift===1?3:2+Number((shift*7+familyOf(id)*3)%4===0);
 return {lineup,stock};
}
export const tomorrowDelivery=s=>s.month===999&&s.day===DAYS?null:deliveryFor(s.month+Number(s.day===DAYS),s.day===DAYS?1:s.day+1);
export const displayCars=s=>DISPLAYS.map(d=>({...d,car:lineupFor(s)[d.car]}));
export const featuredCar=s=>lineupFor(s)[CARS.slice(0,6).findIndex(c=>c.id===EVENTS[s.day-1].bonus)];
export const featuredBonus=(s,id)=>featuredCar(s)===id?200:0;
export const deliverySummary=s=>`Fresh delivery: ${lineupFor(s).map(id=>CARS[id].name).join(', ')}. The transporter has left. The targets have not.`;
