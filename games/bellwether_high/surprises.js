import {advance} from './core.js';
import {place,BUILDINGS} from './world.js';
import {encounters,rollDay} from './weather.js';
const no=msg=>({ok:false,msg,kind:'error'});
const ok=msg=>({ok:true,msg,kind:'milestone'});
const at=(s,id)=>BUILDINGS.some(b=>b.id===id)?s.room===id:!s.room&&Math.hypot(s.x-place(id).x,s.y-place(id).y)<120;
export function reason(s,e,choice){
 if(!e||e.choice)return 'This little moment has already passed.';
 if(s.minute<e.start||s.minute>e.end)return 'Come back during the encounter’s hours.';
 if(choice===3)return '';
 const a=e.options[choice-1];if(!a)return 'Choose one of the available options.';
 if(!at(s,e.place))return `Visit ${place(e.place).name}${BUILDINGS.some(b=>b.id===e.place)?' and head inside':''}.`;
 if(s.minute+a.time>e.end)return 'There is not enough time left for this today.';
 if(s.energy<a.energy)return `You need ${a.energy} energy first.`;
 if(s.cash<(a.cash||0))return `You need $${a.cash}.`;
 if(a.item&&!s.inventory[a.item])return `Bring one ${a.item}.`;
 if(a.give&&s.inventory[a.give]+a.amount>99)return 'Make room in your backpack first.';
 return '';
}
export function choose(s,slot,choice){
 if(!Number.isInteger(slot)||!Number.isInteger(choice)||slot<0||slot>1||choice<1||choice>3)return no('Choose one of the available options.');
 const e=encounters(s).find(e=>e.slot===slot),why=reason(s,e,choice);if(why)return no(why);
 rollDay(s);s.atmosphere.choices[slot]=choice;s.atmosphere.announced|=1<<slot;
 if(choice===3)return ok('You leave the moment to someone else. There will be other little adventures.');
 const a=e.options[choice-1];s.cash-=a.cash||0;s.energy-=a.energy;if(a.item)s.inventory[a.item]--;if(a.give)s.inventory[a.give]+=a.amount;
 advance(s,a.time);
 for(const[k,n]of Object.entries(a.rewards))s[k]=Math.min(['cash','merit'].includes(k)?999999:100,s[k]+n);
 if(a.boost)s.atmosphere.boostUntil=Math.min(1440,s.minute+90);
 s.atmosphere.helped=Math.min(19998,s.atmosphere.helped+1);if(!s.atmosphere.memories.includes(e.id))s.atmosphere.memories.push(e.id);
 return ok(a.text+(a.boost?' Second wind: walk 15% faster for 90 minutes.':''));
}
export function buyKit(s){if(s.atmosphere.kit)return no('Your all-weather kit is already packed.');if(s.room!=='shop')return no('Visit Bits & Bobs and head inside.');if(s.cash<18)return no('The reusable weather kit costs $18.');s.cash-=18;s.atmosphere.kit=true;return ok('Umbrella, warm scarf and refillable bottle packed. Outdoor weather penalties are now covered.');}
