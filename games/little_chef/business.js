import * as Estate from './estate.js';
import {VENUE_RECIPES} from './estate-data.js';
import * as A from './ambition.js';
import {REGIONAL_RECIPES} from './ambition-data.js';
import {coveredVenue} from './districts.js';
import {CATERING_RULES,MAX_XP,levelForXP,emptyCraft,emptyTown,foodAvailable,businessName} from './progress.js';
import {SPOTS,RECIPES} from './data.js';
import {learning} from './chefs.js';
import {COOK_TIMES,EXTRA_RECIPES,SAUCES,STATIONS,FRIENDS,STAFF,RADIO} from './business-data.js';
export const level=s=>levelForXP(s.training.xp);
export function xp(s,n){const earned=Math.min(MAX_XP-s.training.xp,n);s.training.xp+=earned;s.training.shiftXp+=earned;return earned;}
const credit=(s,n)=>s.cash=Math.min(1e8,s.cash+n);
export const activeJob=s=>s?.venture?.catering?.current?.status==='active'?s.venture.catering.current:null;
export const special=s=>A.special(s)||!!activeJob(s)||s?.rivals?.current?.status==='active';
export const canPlan=s=>s.phase==='planning'&&!s.started&&!learning(s)&&s.chef>=0;
export const recipeFor=(s,id)=>id>=22?VENUE_RECIPES[id-22]:id>=13?REGIONAL_RECIPES[id-13]:id===12?{name:s.venture.brand.dish,food:s.venture.brand.food,toppings:s.venture.brand.toppings,price:COOK_TIMES[s.venture.brand.food]>4?25:16}:id<6?RECIPES[id]:EXTRA_RECIPES[id-6];
export const toppingsFor=food=>SAUCES[Math.max(0,food)||0].map((name,i)=>({name,bit:1<<i,color:['#cf624c','#d6aa3b','#78955d'][i]}));
export const availableFoods=s=>[0,1,2,3,4].filter(f=>foodAvailable(s,f));
export function clearTray(s){s.tray={food:-1,toppings:0,drink:false};Object.assign(s.venture.craft,{quality:0,slot:-1,finish:false});}
export function clearKitchen(s){clearTray(s);Object.assign(s.venture.craft,{tech:[0,0,0,0],chain:0,link:0,lastSlot:-1});s.venture.town.ids=[];}
export function technique(s,index,cook){const g=s.grills[index],n=s.venture.craft.tech[index];if(!g||g.food<2||g.heat>=cook)return '';const f=g.heat/cook;
 if(g.food===3)return n===0&&f>=.22&&f<=.46?'TOSS':n===1&&f>=.57&&f<=.82?'TOSS AGAIN':'';
 return n===0&&f>=.32&&f<=.72?(g.food===2?'FLIP':'LAYER'):'';
}
export function perfect(s,index,cook){const g=s.grills[index];return !!g&&g.heat>=cook&&g.heat<=cook+1.5+.15*s.training.skills.composure+A.gear(s).perfectWindow&&(g.food<2||s.venture.craft.tech[index]>=(g.food===3?2:1));}
export function collect(s,index,cook){const c=s.venture.craft;Object.assign(c,{quality:!learning(s)&&perfect(s,index,cook)?2:1,slot:index,finish:false});c.tech[index]=0;}
export function flourish(s){const c=s.venture.craft;if(s.phase!=='service'||learning(s)||s.tray.food<0||c.flair<3||c.finish)return false;c.flair=0;c.finish=true;return {ok:true,type:'flourish',message:'Chef’s finish! Serve for +$5, +6 XP and a calmer queue.'};}
export function saleBonus(s,o,quick){const c=s.venture.craft;if(learning(s))return {tip:0,xp:0,label:''};let tip=0,earned=0,label='';
 if(c.quality===2){tip+=2;earned+=2;c.perfect++;c.shiftPerfect++;c.flair=Math.min(3,c.flair+1);label='Perfect! ';}
 if(c.slot>=0&&c.link>0&&c.lastSlot>=0&&c.lastSlot!==c.slot){c.chain=Math.min(8,c.chain+1);tip+=Math.min(4,c.chain);earned+=2;c.flair=Math.min(3,c.flair+1);label=`Station relay ×${c.chain}! `;}else c.chain=1;
 c.bestChain=Math.max(c.bestChain,c.chain);c.link=8;c.lastSlot=c.slot;
 if(c.finish){tip+=5;earned+=6;c.shiftFinish++;s.orders.forEach(q=>q.patience=Math.min(q.max,q.patience+3));label='Chef’s finish! ';}
 if(o.recipe===12){c.shiftSignature++;if(quick)s.fans[s.location]=Math.min(99,s.fans[s.location]+1);}
 if(s.venture.stories[1].chapter===3&&quick)tip++;
 const friend=FRIENDS.findIndex(f=>f.person===o.person&&f.recipe===o.recipe&&f.spot===s.location),q=s.venture.stories[friend];
 if(!special(s)&&q?.accepted&&q.count<q.chapter+1&&(q.chapter===0||q.chapter===1&&quick||q.chapter===2&&c.quality===2)){q.count++;if(q.count===q.chapter+1)label=FRIENDS[friend].name+' has news! Open Regulars. ';}
 const t=s.venture.town;if(t.ids.includes(o.id)){t.ids=t.ids.filter(id=>id!==o.id);t.delivered=Math.min(20,t.delivered+1);if(t.delivered===20&&!t.rewarded&&s.clock<=150){t.rewarded=true;t.ids=[];credit(s,160);earned+=90;label='Twenty lunches delivered! +$160 bonus · ';}}
 return {tip,xp:earned,label};
}
export function shapeOrder(s,o,random){if(learning(s)||s.rivals.current||A.activeFinale(s))return;const b=s.venture.brand,t=s.venture.town,job=activeJob(s);
 if(t.kind===2&&t.choice===2&&t.phase===2&&t.delivered+t.ids.length<20){o.recipe=0;o.drink=false;o.max=o.patience=Math.max(o.max,50);t.ids.push(o.id);return;}
 const foods=job?.kind===0?[0,1]:job?.kind===1?availableFoods(s):availableFoods(s).filter(f=>b.menu&(1<<f)),f=foods[Math.floor(random*foods.length)]??0;
 if(job||s.served>0){o.recipe=b.signature&&o.id%4===0?12:f===0?o.recipe<4?o.recipe:o.id%4:f===1?4+o.id%2:6+(f-2)*2+o.id%2;}
 if(!job)for(let i=0;i<FRIENDS.length;i++){const friend=FRIENDS[i],q=s.venture.stories[i];if(q.accepted&&friend.spot===s.location&&o.id%3===0){o.person=friend.person;o.recipe=friend.recipe;o.drink=false;o.regular=s.loyalty[friend.person]>=2;break;}}
 if(s.venture.stories[2].chapter===3)o.max=o.patience=Math.min(120,o.max+3);
 if(job)o.max=o.patience=Math.max(o.max,s.mode==='relaxed'?65:50);
}
export function townFactor(s,index){if(learning(s)||special(s))return 1;const t=s.venture.town;let f=s.venture.stories[0].chapter===3?1.12:1;if(t.phase===2&&t.kind===0&&index===7)f*=2.3;if(t.phase===2&&t.kind===1)f*=coveredVenue(SPOTS[index])?1.8:s.upgrades.awning?1:.6;if(t.choice===1&&index===t.origin)f*=1.12;if(s.venture.restaurant&&index===13)f*=1.25;return f;}
export const raining=s=>s.venture?.town.kind===1&&s.venture.town.phase===2&&!special(s);
export const radioTarget=s=>RADIO[s.venture.town.kind].target;
export function radioChoice(s,choice){const t=s.venture.town;if(learning(s)||special(s)||s.phase==='closed'||t.choice||t.phase!==1&&t.phase!==2||![1,2].includes(choice))return false;t.choice=choice;t.origin=s.location;return {ok:true,type:'radio',message:t.kind===2?choice===2?'Office order accepted. Twenty Classics by 150s!':'Office order declined. Your own regulars come first.':choice===1?'Holding your pitch. Local loyalty brings 12% more customers today.':'Follow the crowd using the city map. Packing up clears your queue and food.'};}
export function configure(s,values){if(!values||typeof values!=='object'||!canPlan(s)||!businessName(values.name)||!businessName(values.dish)||!Number.isInteger(values.paint)||values.paint<0||values.paint>5||!foodAvailable(s,values.food)||!Number.isInteger(values.toppings)||values.toppings<1||values.toppings>7||!Number.isInteger(values.menu)||values.menu<1||values.menu>31||availableFoods(s).reduce((mask,f)=>mask|(1<<f),0)!==(availableFoods(s).reduce((mask,f)=>mask|(1<<f),0)|values.menu))return false;for(const key of ['name','paint','dish','food','toppings','menu'])s.venture.brand[key]=values[key];return {ok:true,type:'buy',message:'Your kitchen has a new look. Your name belongs on this city.'};}
export function signature(s){if(!canPlan(s)||s.venture.brand.signature||level(s)<3||s.cash<120)return false;s.cash-=120;s.venture.brand.signature=true;return true;}
export function station(s,i){const a=STATIONS[i];if(!a||!canPlan(s)||!s.upgrades.truck||s.venture.stations[i]||level(s)<a.level||s.cash<a.cost)return false;s.cash-=a.cost;s.venture.stations[i]=1;s.venture.brand.menu|=1<<a.food;return true;}
export function story(s,i,choice){const f=FRIENDS[i],q=s.venture.stories[i];if(!f||learning(s)||q.chapter>=3)return false;if(choice==='accept'){if(q.accepted||level(s)<2)return false;q.accepted=true;return true;}if(![0,1].includes(choice)||!q.accepted||q.count<q.chapter+1||choice===0&&s.cash<20)return false;const chapter=q.chapter;if(choice===0)s.cash-=20;credit(s,40+25*chapter+(choice===1?25:0));xp(s,40+20*chapter+(choice===0?15:0));q.choices[chapter]=choice;q.chapter++;q.count=0;q.accepted=false;s.fans[f.spot]=Math.min(99,s.fans[f.spot]+(choice===0?6:3));return true;}
export const staffRank=h=>Math.min(3,Math.floor(h.xp/40));
export function hire(s,i){const h=s.venture.team[i],a=STAFF[i];if(!a||!canPlan(s)||!s.upgrades.truck||h.hired||level(s)<a.level||s.cash<a.cost)return false;s.cash-=a.cost;h.hired=true;if(!s.venture.team.some(p=>p.role===a.role))h.role=a.role;return true;}
export function assign(s,i,role){const h=s.venture.team[i];if(!h?.hired||!canPlan(s)||!Number.isInteger(role)||role<0||role>3)return false;if(role)s.venture.team.forEach(p=>{if(p.role===role)p.role=0;});h.role=role;h.timer=0;return true;}
export function trainStaff(s,i){const h=s.venture.team[i],cost=60*(staffRank(h)+1);if(!h?.hired||!canPlan(s)||h.xp>=120||s.cash<cost)return false;s.cash-=cost;h.xp=Math.min(120,h.xp+40);return true;}
export function payTeam(s){for(let i=0;i<3;i++){const h=s.venture.team[i],w=STAFF[i].wage;if(h.hired&&h.role&&h.paidDay!==s.day&&s.cash>=w){s.cash-=w;s.shift.costs+=w;h.paidDay=s.day;}}}
export function buyRestaurant(s){return Estate.buy(s,0);}
export function jobLock(s,i){const r=CATERING_RULES[i];if(!r)return 'Unknown booking.';if(learning(s)||s.chef<0)return 'Finish your first lesson.';if(level(s)<r.level)return 'Reach chef level '+r.level+'.';if(!s.upgrades.truck)return 'Bring your food truck.';if(i===1&&s.venture.stations.filter(Boolean).length<2)return 'Install two new kitchen stations.';if(i>0&&!s.venture.brand.signature)return 'Create your signature dish.';if(i===2&&!s.venture.restaurant)return 'Buy the Orchard restaurant first.';return '';}
export function enterJob(s,i,open){if(A.special(s)||jobLock(s,i)||!canPlan(s)||s.venture.catering.attemptDay===s.day||s.rivals.attemptDay===s.day||s.location!==CATERING_RULES[i].spot)return false;if(!open(s,true))return false;s.destination=s.location;s.route=[];s.venture.catering.attemptDay=s.day;s.venture.catering.current={kind:i,status:'active',reward:0,xp:0,first:false};s.spawnIn=.2;return true;}
export function settleJob(s){const j=activeJob(s);if(!j)return;const r=CATERING_RULES[j.kind],c=s.venture.craft;j.status=s.clock<r.duration?'forfeit':s.shift.served>=r.served&&s.shift.lost<=r.lost&&c.shiftPerfect>=r.perfect&&c.shiftSignature>=r.signature?'won':'lost';if(j.status==='won'){j.first=s.venture.catering.wins[j.kind]===0;s.venture.catering.wins[j.kind]=Math.min(9999,s.venture.catering.wins[j.kind]+1);j.reward=j.first?r.cash:r.repeatCash;j.xp=xp(s,j.first?r.xp:r.repeatXP);credit(s,j.reward);}}
export function newDay(s){const v=s.venture,c=v.craft;v.craft={...emptyCraft(),perfect:c.perfect,bestChain:c.bestChain};v.town=emptyTown(s.day);v.helped=0;v.catering.current=null;v.team.forEach(h=>h.timer=0);}
export function tickBusiness(s,dt,api){const v=s.venture,c=v.craft,events=[];c.link=Math.max(0,c.link-dt);if(!c.link)c.chain=0;if(learning(s)||s.phase!=='service')return events;
 if(!special(s)){const t=v.town;if(t.phase===0&&s.clock>=35){t.phase=1;events.push({type:'radio',message:RADIO[t.kind].alert});}if(t.phase===1&&s.clock>=55){t.phase=2;events.push({type:'radio',message:t.kind===2?'The office lunch window is open. Check Town radio.':RADIO[t.kind].alert});}if(t.phase===2&&s.clock>=(t.kind===2?150:115)){t.phase=3;t.ids=[];events.push({type:'radio',message:t.kind===2&&!t.rewarded&&t.choice===2?`Office pickup closed · ${t.delivered}/20 lunches. You keep every sale.`:'The town settles into its afternoon rhythm.'});}
 for(let i=0;i<3;i++)if(v.stories[i].chapter===3&&!(v.helped&(1<<i))&&s.clock>=40+20*i&&s.orders.length>=2){v.helped|=1<<i;const aid=8+2*v.stories[i].choices.filter(x=>x===0).length;s.orders.forEach(o=>o.patience=Math.min(o.max,o.patience+aid));events.push({type:'cheer',message:FRIENDS[i].name+` stopped by to help the queue. +${aid}s patience!`});}}
 v.town.ids=v.town.ids.filter(id=>s.orders.some(o=>o.id===id));
 for(let i=0;i<3;i++){const h=v.team[i];if(Estate.current(s)||!h.hired||!h.role||h.paidDay!==s.day)continue;h.timer=Math.max(0,h.timer-dt);if(h.timer>0)continue;let worked=false;const o=s.orders.find(o=>o.id===s.selected),r=o&&recipeFor(s,o.recipe);
 if(h.role===1&&o?.drink&&s.tray.food>=0&&!s.tray.drink){s.tray.drink=true;worked=true;}
 if(h.role===2&&s.stock<8&&s.supply===0&&s.cash>=20)worked=api.restock(s);
 if(h.role===3&&r){const slot=s.grills.findIndex((g,j)=>j<api.slotCount(s)&&g&&technique(s,j,api.cookTime(s,g.food)));if(slot>=0)worked=api.grill(s,slot).ok;else if(!s.grills.some(g=>g?.food===r.food)&&s.tray.food!==r.food){const empty=s.grills.findIndex((g,j)=>!g&&j<api.slotCount(s));if(empty>=0)worked=api.grill(s,empty,r.food).ok;}}
 if(worked){h.xp=Math.min(120,h.xp+1);h.actions=Math.min(1e7,h.actions+1);h.timer=Math.max(.6,(h.role===3?1.2:h.role===1?3.5:8)*(1-.15*staffRank(h))*(h.role===STAFF[i].role?.8:1));events.push({type:'staff',message:h.role===2?STAFF[i].name+' ordered ingredients · $20.':undefined});}else h.timer=.2;
 }
 return events;
}
