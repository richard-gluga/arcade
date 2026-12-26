import * as R from './estate.js';
import * as A from './ambition.js';
import {venueRush} from './districts.js';
import * as V from './business.js';
import {COOK_TIMES} from './business-data.js';
import {emptyEstate,emptyAmbition,emptyVenture,foodAvailable,CATERING_RULES} from './progress.js';
import {BOSS_RULES,rivalScoreAt,emptyRivals,emptyTraining,MAX_XP,MAX_LEVEL,levelForXP,skillPoints,abilityPoints,SKILL_KEYS,ABILITY_KEYS} from './progress.js';
import {CHEFS,chefFor,learning} from './chefs.js';
import {WORLD,SPOTS,RECIPES,UPGRADES,GOALS,eventFor,eventAt} from './data.js';
export const DAY_LENGTH=165;
export const copy=v=>structuredClone(v);
export function newCareer(mode='career',chef=0,guided=false){
 return {v:9,estate:emptyEstate(),ambition:emptyAmbition(),venture:emptyVenture(),rivals:emptyRivals(),training:emptyTraining(),chef,lesson:guided?0:9,power:{cooldown:0,time:0,uses:0},mode,day:1,cash:90,earnings:0,served:0,reputation:10,fans:Array(SPOTS.length).fill(0),visits:Array(SPOTS.length).fill(0),loyalty:Array(16).fill(0),upgrades:{truck:0,grill:0,awning:0,brand:0,cooler:0},claimed:[],x:575,y:850,location:0,destination:0,route:[],phase:'planning',clock:0,stock:26,grills:[null,null,null,null],tray:{food:-1,toppings:0,drink:false},orders:[],selected:0,nextId:1,seed:24681357,spawnIn:1,cheer:0,supply:0,streak:0,bestStreak:0,bestDay:0,days:0,shift:{served:0,lost:0,revenue:0,tips:0,costs:0},price:1,started:false,tutorial:true};
}
function rng(s){s.seed=(Math.imul(1664525,s.seed)+1013904223)>>>0;return s.seed/4294967296;}
export const cookTime=(s,food=0)=>COOK_TIMES[food]*(1-.18*s.upgrades.grill)*(1-.05*skillRank(s,'grillcraft'))*A.cookFactor(s,food);
export const burnWindow=s=>11+2*skillRank(s,'composure');
export const slotCount=s=>s.upgrades.truck?4:2;
export const totalFans=s=>s.fans.reduce((a,b)=>a+b,0);
export const careerRank=s=>s.estate?.venues[2].owned?'Restaurateur · city-wide brand':s.estate?.venues[1].owned?'Chef & bistro founder':s.venture?.restaurant?'Chef & restaurant owner':s.reputation>=85?'City legend':s.upgrades.truck?'Food-truck founder':s.reputation>=35?'Neighbourhood favourite':'Big dreams. Small cart.';
export function demand(s,index){const spot=SPOTS[index],e=eventFor(s.day),local=eventAt(s.day,index),pulse=V.special(s)?1:venueRush(spot.kind,s.started?s.clock:0)?.factor||1;return A.demandFactor(s,index)*pulse*V.townFactor(s,index)*spot.crowd*(local?.mult||1)*(e.weather==='Light rain'&&index===0?.65:1)*(1-spot.rival)*(1+s.upgrades.brand*.12+s.fans[index]*.012)*(s.price===2?.8:s.price===0?1.2:1);}
export function travel(s,index){if(activeRival(s)||V.activeJob(s)||A.special(s)||learning(s)||!Number.isInteger(index)||!SPOTS[index]||s.phase==='closed')return false;
 if(s.phase==='service')pack(s);
 const target=SPOTS[index],fromY=WORLD.ys.reduce((a,b)=>Math.abs(a-s.y)<Math.abs(b-s.y)?a:b),toY=target.y+90;
 const roadX=WORLD.xs.reduce((a,b)=>Math.abs(a-s.x)<Math.abs(b-s.x)?a:b);
 s.route=[{x:s.x,y:fromY}];if(fromY!==toY)s.route.push({x:roadX,y:fromY},{x:roadX,y:toY});s.route.push({x:target.x,y:toY},{x:target.x,y:target.y});s.destination=index;s.phase='travel';return true;
}
export function open(s,street=false){if(learning(s)&&s.lesson!==1)return false;if(s.phase!=='planning'||Math.hypot(s.x-SPOTS[s.location].x,s.y-SPOTS[s.location].y)>115)return false;s.phase='service';const venue=!street&&R.open(s);if(!venue)V.payTeam(s);A.onOpen(s);s.started=true;if(!street)R.startNetwork(s);s.visits[s.location]++;if(!venue){s.spawnIn=1;V.clearTray(s);}if(learning(s)){s.lesson=2;addOrder(s);}return true;}
export function pack(s){if(activeRival(s)||V.activeJob(s)||A.special(s)||learning(s))return false;if(s.phase!=='service')return false;if(R.depart(s))return true;s.shift.lost+=s.orders.length;s.reputation=Math.max(0,s.reputation-s.orders.length);s.orders=[];s.selected=0;s.grills.fill(null);V.clearKitchen(s);s.streak=0;s.phase='planning';return true;}
export function addOrder(s){if(s.orders.length>=5||learning(s)&&s.orders.length)return false;const r=rng(s),l=s.location;let recipe;
 if(s.upgrades.truck&&r>.64)recipe=r>.84?5:4;else if(l===0||l===5||l===13)recipe=r<.6?0:Math.floor(rng(s)*4);else if(l===3||l===4||l===10||l===14)recipe=r<.55?1:Math.floor(rng(s)*4);else if(l===1||l===7||l===8||l===11)recipe=r<.5?3:Math.floor(rng(s)*4);else recipe=Math.floor(rng(s)*4);
 if(l>=16&&r<.6)recipe=SPOTS[l].preference;
 // Every first order teaches the same two-action recipe.
 if(learning(s)||s.served===0&&s.shift.lost===0&&s.nextId===1)recipe=0;
 const duel=activeRival(s);if(duel){recipe=duel.boss===0?(r<.6?0:1):duel.boss===1?Math.floor(r*4):duel.boss===2?(r<.5?4:5):s.nextId%2?(r<.5?0:2):(r<.5?4:5);}
 const person=Math.floor(rng(s)*16),regular=s.loyalty[person]>=2,patience=Math.min(120,(s.mode==='relaxed'?42:29)*SPOTS[l].patience*(1+s.upgrades.awning*.15)*(regular?1.2:1)+2*skillRank(s,'hospitality')+A.gear(s).patience);
 const order={id:s.nextId++,recipe,person,regular,drink:!!s.upgrades.truck&&rng(s)<(A.gear(s).drink?.6:.35),patience,max:patience};if(A.activeFinale(s)){order.recipe=s.ambition.cup.tier===0?s.nextId%2:s.upgrades.truck&&s.nextId%2?4+s.nextId%2:s.nextId%4;order.max=order.patience=Math.max(order.max,45);}
 if(duel)order.drink=duel.boss===2||duel.boss===3&&s.nextId%3===0;if(R.current(s))R.shape(s,order);else{V.shapeOrder(s,order,r);A.shapeRegional(s,order);}s.orders.push(order);if(!s.selected||!s.orders.some(o=>o.id===s.selected))s.selected=order.id;return true;
}
export function grill(s,index,food=0){if(learning(s)&&(index!==0||food!==0||![3,4].includes(s.lesson)))return {ok:false,message:'Follow the highlighted step, or skip the lesson.'};if(s.phase!=='service'||index<0||index>=slotCount(s))return {ok:false};const g=s.grills[index];
 if(!g){if(s.stock<=0)return {ok:false,message:'Out of ingredients. Order a delivery.'};if(!Number.isInteger(food)||!foodAvailable(s,food))return {ok:false};s.stock--;s.grills[index]={food,heat:0};s.venture.craft.tech[index]=0;if(learning(s))s.lesson=4;return {ok:true,type:'sizzle',message:'On the grill!'};}
 if(g.heat>=cookTime(s,g.food)+burnWindow(s)){s.grills[index]=null;return {ok:true,type:'trash',message:'Burnt food cleared. Try another batch.'};}
 if(g.heat<cookTime(s,g.food)){const technique=V.technique(s,index,cookTime(s,g.food));if(technique){s.venture.craft.tech[index]++;return {ok:true,type:'toss',message:technique==='FLIP'?'Golden flip! Catch the perfect finish.':technique==='LAYER'?'Beautiful layers! Collect when ready.':'Wok toss! Keep an eye on the next cue.'};}return {ok:false,message:'Still cooking… watch the station cue.'};}
 if(s.tray.food!==-1)return {ok:false,message:'Your bun is full. Serve it or clear the tray.'};V.collect(s,index,cookTime(s,g.food));s.tray.food=g.food;s.grills[index]=null;if(learning(s))s.lesson=5;return {ok:true,type:'ready',message:(s.venture.craft.quality===2?'Perfect timing! ':'')+'On the board. Match the ticket toppings.'};
}
export function serve(s,id=s.selected){if(learning(s)&&s.lesson!==6)return {ok:false,message:'Add the mustard first.'};if(s.phase!=='service')return {ok:false};const o=s.orders.find(o=>o.id===id);if(!o)return {ok:false,message:'Choose a customer ticket first.'};const recipe=V.recipeFor(s,o.recipe);
 if(s.tray.food!==recipe.food||s.tray.toppings!==recipe.toppings||s.tray.drink!==o.drink){o.patience=Math.max(1,o.patience-2);A.penalize(s,'wrong');s.streak=0;Object.assign(s.venture.craft,{chain:0,link:0,lastSlot:-1});const duel=activeRival(s);if(duel){duel.mistakes=Math.min(9999,duel.mistakes+1);duel.score=Math.max(0,duel.score-(duel.boss===2?8:3));}return {ok:false,type:'wrong',message:'Check this ticket: '+recipe.name+(o.drink?' + lemonade':'')+'. Match every topping.'};}
 const quick=o.patience/o.max>.5;s.streak++;s.bestStreak=Math.max(s.bestStreak,s.streak);
 const ambition=A.onSale(s,o,quick,s.venture.craft.quality===2);
 const price=Math.round((recipe.price+(o.drink?5:0))*SPOTS[s.location].price*(1+s.upgrades.brand*.08)*[.85,1,1.2][s.price]*ambition.price);
 const craft=V.saleBonus(s,o,quick);const powerTip=s.chef===3&&s.power?.time>0?3+abilityRank(s,'mastery'):0;const tip=ambition.tip+craft.tip+powerTip+Math.floor((quick?2+skillRank(s,'seasoning'):0)+(o.regular?2:0)+Math.min(5,Math.floor(s.streak/3)));
 s.cash=Math.min(1e8,s.cash+price+tip);s.earnings=Math.min(1e8,s.earnings+price+tip);s.shift.revenue+=price+tip;s.shift.tips+=tip;s.shift.served++;s.served++;s.reputation=Math.min(100,s.reputation+(quick?.8:.35));
 s.loyalty[o.person]=Math.min(999,s.loyalty[o.person]+1);if(quick)s.fans[s.location]=Math.min(99,s.fans[s.location]+1);
 const xp=awardXP(s,craft.xp+12+(quick?4:0)+(o.regular?4:0)+(s.streak%5===0?8:0));
 const duel=activeRival(s);let judged=0;if(duel){const signature=duel.boss===0?o.recipe===0:duel.boss===1?quick:duel.boss===2?o.drink:duel.lastFood!==-1&&duel.lastFood!==recipe.food;judged=10+(quick?2:0)+(signature?(duel.boss<2?4:5):0)+(s.streak%3===0?3:0);duel.score=Math.min(9999,duel.score+judged);duel.quick+=quick?1:0;duel.signatures+=signature?1:0;duel.lastFood=recipe.food;}
 const estate=R.onSale(s,o);R.accountSale(s,price+tip);s.orders=s.orders.filter(x=>x.id!==o.id);s.selected=s.orders[0]?.id||0;V.clearTray(s);if(learning(s))s.lesson=7;
 return {ok:true,type:s.streak%5===0?'combo':'sale',amount:price+tip,tip,xp,judged,estate,regular:!o.regular&&s.loyalty[o.person]===2,ambition:ambition.events,message:craft.label+(s.streak%5===0?`${s.streak} in a row! `:'')+`+$${price+tip}`+(tip?` · $${tip} tip`:'')+(xp?` · +${xp} XP`:'')};
}
export function cheer(s){if(s.phase!=='service'||s.cheer>0||!s.orders.length)return false;s.orders.forEach(o=>o.patience=Math.min(o.max,o.patience+9));s.cheer=26;return true;}
export function restock(s){if(s.phase!=='service'||s.supply>0||s.cash<20)return false;s.cash-=20;s.shift.costs+=20;s.supply=A.gear(s).seaside?5:8;return true;}
export function purchase(s,id){const u=UPGRADES.find(u=>u.id===id);if(!u||s.upgrades[id]>=u.max)return false;const cost=u.cost*(s.upgrades[id]+1);if(s.cash<cost)return false;s.cash-=cost;s.upgrades[id]++;if(id==='truck')s.venture.brand.menu|=2;return true;}
export function goalValue(s,g){if(g.field==='fans')return totalFans(s);if(g.field==='visited')return s.visits.filter(Boolean).length;if(g.field==='truck')return s.upgrades.truck;return s[g.field];}
export function claimGoals(s){const result=[];GOALS.forEach((g,i)=>{if(!s.claimed.includes(i)&&goalValue(s,g)>=g.target){s.claimed.push(i);s.cash=Math.min(1e8,s.cash+g.reward);awardXP(s,30);result.push(g);}});return result;}
export function finishDay(s){if(s.phase==='closed')return false;if(A.activeEncore(s)){A.settleEncore(s,true);s.orders=[];s.selected=0;s.grills.fill(null);V.clearKitchen(s);return true;}A.settleFinale(s);settleRival(s);V.settleJob(s);R.finish(s);awardXP(s,s.shift.served?20+Math.min(40,s.shift.served*2):0);s.phase='closed';s.orders=[];s.selected=0;s.grills.fill(null);V.clearKitchen(s);s.route=[];s.bestDay=Math.max(s.bestDay,s.shift.revenue);s.days++;A.offerEncore(s);return true;}
export function nextDay(s){if(s.phase!=='closed')return false;A.bankEncore(s);s.day=Math.min(9999,s.day+1);s.rivals.current=null;s.clock=0;s.phase='planning';s.started=false;s.streak=0;s.shift={served:0,lost:0,revenue:0,tips:0,costs:0};s.stock=(s.upgrades.truck?36:26)+s.upgrades.cooler*10;
 // A small wholesale bill, with a recovery stipend: a bad day never ends a career.
 const bill=Math.min(s.cash,12+s.upgrades.cooler*3);s.cash-=bill;s.shift.costs=bill;s.supply=0;s.cheer=0;s.spawnIn=1;s.power.cooldown=0;s.power.time=0;s.training.shiftXp=0;V.newDay(s);A.newDay(s);R.newDay(s);return true;
}
export function walk(s,dx,dy,dt){if(learning(s)||!['planning','travel'].includes(s.phase)||(!dx&&!dy))return;const norm=Math.hypot(dx,dy),speed=s.upgrades.truck?390:235;s.route=[];s.phase='planning';
 const pass=(x,y)=>x>50&&x<WORLD.w-50&&y>70&&y<WORLD.h-70&&(WORLD.xs.some(r=>Math.abs(x-r)<118)||WORLD.ys.some(r=>Math.abs(y-r)<118));
 const nx=s.x+dx/norm*speed*dt,ny=s.y+dy/norm*speed*dt;if(pass(nx,s.y))s.x=nx;if(pass(s.x,ny))s.y=ny;
 const near=SPOTS.findIndex(p=>Math.hypot(p.x-s.x,p.y-s.y)<115);if(near>=0)s.location=near;
}
export function tick(s,dt){dt=Math.max(0,Math.min(dt,.1));const events=[];
 if(s.phase==='closed')return events;const learningNow=learning(s),powered=Math.min(dt,s.power?.time||0);if(s.power){s.power.cooldown=Math.max(0,s.power.cooldown-dt);s.power.time=Math.max(0,s.power.time-dt);}
 if(s.phase==='travel'&&s.route.length){const p=s.route[0],d=Math.hypot(p.x-s.x,p.y-s.y),speed=travelSpeed(s),step=dt*speed;if(d<=step){s.x=p.x;s.y=p.y;s.route.shift();if(!s.route.length){s.location=s.destination;s.phase='planning';events.push({type:'arrived',message:'Welcome to '+SPOTS[s.location].name+'.'});}}else{s.x+=(p.x-s.x)/d*step;s.y+=(p.y-s.y)/d*step;}}
 const beforeClock=s.clock,encore=A.activeEncore(s);if(encore)encore.time=Math.max(0,encore.time-(s.chef===5?dt-powered:dt));if(s.started&&!learningNow&&!encore){s.clock+=s.chef===5?dt-powered:dt;if(s.clock>=shiftLength(s)){s.clock=shiftLength(s);finishDay(s);events.push({type:'closed'});return events;}}
 events.push(...R.tick(s,dt,{addOrder,recipeFor:V.recipeFor,technique:V.technique,grill,cookTime}));if(s.phase!=='service')return events;
 const duel=activeRival(s);if(duel)for(const move of rivalMoves(duel.boss))if(beforeClock<move.at&&s.clock>=move.at)events.push({type:'rival',message:move.message});
 s.cheer=Math.max(0,s.cheer-dt);if(s.supply>0){s.supply=Math.max(0,s.supply-dt);if(s.supply===0){const supply=16+(A.gear(s).cooler?4:0);s.stock=Math.min(9999,s.stock+supply);events.push({type:'supply',message:'Delivery here! +'+supply+' ingredients.'});}}
 for(const g of s.grills)if(g){const old=g.heat;const heatStep=(s.chef===4||s.chef===0)&&old>=cookTime(s,g.food)&&old<cookTime(s,g.food)+burnWindow(s)?dt-powered:dt;g.heat=learningNow?Math.min(cookTime(s,g.food),g.heat+dt):Math.min(60,g.heat+heatStep);if(old<cookTime(s,g.food)&&g.heat>=cookTime(s,g.food))events.push({type:'ready'});if(old<cookTime(s,g.food)+burnWindow(s)&&g.heat>=cookTime(s,g.food)+burnWindow(s)){if(duel){duel.burns=Math.min(9999,duel.burns+1);duel.score=Math.max(0,duel.score-2);}A.penalize(s,'burn');events.push({type:'burn',message:'Something burnt! Clear the grill.'});}}
 if(learningNow)return events;
 events.push(...V.tickBusiness(s,dt,{restock,slotCount,cookTime,grill}));
 for(const o of s.orders)o.patience-=dt*R.patienceRate(s);
 const left=s.orders.filter(o=>o.patience<=0);if(left.length){R.lost(s,left.map(o=>o.id));A.penalize(s,'lost',left.length);if(duel)duel.score=Math.max(0,duel.score-4*left.length);s.shift.lost+=left.length;s.reputation=Math.max(0,s.reputation-left.length*1.4);s.streak=0;s.orders=s.orders.filter(o=>o.patience>0);if(!s.orders.some(o=>o.id===s.selected))s.selected=s.orders[0]?.id||0;events.push({type:'lost',message:'A customer left. A little kindness buys more time.'});}
 s.spawnIn-=dt;const rush=s.clock>55&&s.clock<105;if(s.spawnIn<=0){if(R.arrive(s,addOrder))events.push({type:'order'});s.spawnIn=R.arrivalTime(s)??(encore?Math.max(2.1,4.2-encore.round*.5):A.activeFinale(s)?(s.mode==='relaxed'?4.7:4.2):duel?rivalArrival(s):V.activeJob(s)?(s.mode==='relaxed'?4.7:4.2):s.venture.town.kind===2&&s.venture.town.choice===2&&s.venture.town.phase===2&&s.venture.town.delivered<20?2.5:Math.max(2.7,(s.mode==='relaxed'?9:7.5)/demand(s,s.location)/(rush?1.35:1))*(.9+rng(s)*.2));}
 s.venture.town.ids=s.venture.town.ids.filter(id=>s.orders.some(o=>o.id===id));if(encore&&(encore.time===0||encore.lost>=2)){A.settleEncore(s);s.orders=[];s.selected=0;s.grills.fill(null);V.clearKitchen(s);events.push({type:'closed'});}return events;
}

export function selectOrder(s,id){if(!s.orders.some(o=>o.id===id))return false;s.selected=id;if(learning(s)&&s.lesson===2)s.lesson=3;return true;}
export function topping(s,bit){if(![1,2,4].includes(bit)||s.phase!=='service')return false;if(learning(s)&&(bit!==2||![5,6].includes(s.lesson)))return false;s.tray.toppings^=bit;if(learning(s))s.lesson=s.tray.toppings===2?6:5;return true;}
export function finishTutorial(s){if(!learning(s))return false;s.lesson=9;s.spawnIn=3;return true;}
export function powerReady(s){if(s?.phase!=='service'||learning(s)||!CHEFS[s.chef]||s.power.cooldown>0)return false;if(s.chef===0)return s.grills.some(g=>g&&g.heat<cookTime(s,g.food));if(s.chef===1)return s.orders.some(o=>o.patience<o.max);if(s.chef===2)return s.stock<9999;return true;}
export function usePower(s){if(!powerReady(s))return {ok:false,message:learning(s)?'Finish your first lesson to unlock your special.':s.power?.cooldown>0?'Your special is recharging.':'Your special needs '+(s.chef===0?'something cooking.':s.chef===1?'a customer who has been waiting.':'a little room in your stock.')};const c=chefFor(s);s.power.cooldown=powerCooldown(s);s.power.time=powerDuration(s);s.power.uses=Math.min(1e7,s.power.uses+1);if(s.chef===0)for(const g of s.grills)if(g&&g.heat<cookTime(s,g.food))g.heat=cookTime(s,g.food);if(s.chef===1)for(const o of s.orders)o.patience=Math.min(o.max,o.patience+15+5*abilityRank(s,'mastery'));if(s.chef===2)s.stock=Math.min(9999,s.stock+12+4*abilityRank(s,'mastery'));return {ok:true,type:'combo',message:c.power+'! '+powerSummary(s),power:true};}

export const chefLevel=s=>levelForXP(s.training?.xp||0);
export const skillRank=(s,key)=>s.training?.skills[key]||0;
export const abilityRank=(s,key)=>s.training?.abilities[key]||0;
export const powerCooldown=s=>Math.round(chefFor(s).cooldown*(1-.1*abilityRank(s,'focus')));
export function powerDuration(s){const rank=abilityRank(s,'mastery');return chefFor(s).duration+(s.chef===0?3*rank:s.chef===4?5*rank:s.chef===5?2*rank:0);}
export function powerSummary(s){const rank=abilityRank(s,'mastery');return [rank?`Finish cooking instantly; protect ready food for ${rank*3}s.`:'Finish every cooking grill instantly.',`Restore up to ${15+rank*5}s patience to every waiting customer.`,`Bring in ${12+rank*4} free ingredients instantly.`,`Earn $${3+rank} extra tips per order for 18s.`,`Keep ready food from burning for ${20+rank*5}s.`,`Stop the shift clock for ${12+rank*2}s.`][s.chef]||chefFor(s).summary;}
export function awardXP(s,amount){if(!s.training||!Number.isSafeInteger(amount)||amount<=0)return 0;const earned=Math.min(MAX_XP-s.training.xp,amount);s.training.xp+=earned;s.training.shiftXp+=earned;return earned;}
export function learn(s,kind,key){if(!s.training||s.chef<0||learning(s))return false;const ability=kind==='ability',keys=ability?ABILITY_KEYS:kind==='skill'?SKILL_KEYS:[];if(!keys.includes(key))return false;const ranks=ability?s.training.abilities:s.training.skills,points=ability?abilityPoints(s.training):skillPoints(s.training);if(points<1||ranks[key]>=(ability?3:5))return false;
 const oldCooks=COOK_TIMES.map((_,f)=>cookTime(s,f)),oldBurn=burnWindow(s);ranks[key]++;
 // Training never turns cooked food raw, burns a ready grill, or rescues burnt food.
 if(kind==='skill'&&(key==='grillcraft'||key==='composure'))for(const g of s.grills)if(g){const oldCook=oldCooks[g.food];const burnt=g.heat>=oldCook+oldBurn;g.heat=g.heat<oldCook?g.heat/oldCook*cookTime(s,g.food):g.heat+cookTime(s,g.food)-oldCook;if(burnt)g.heat=Math.max(g.heat,cookTime(s,g.food)+burnWindow(s));}
 return true;
}

export const activeRival=s=>s?.rivals?.current?.status==='active'?s.rivals.current:null;
export const shiftLength=s=>s?.ambition?.cup.finale?90:s?.rivals?.current?BOSS_RULES[s.rivals.current.boss].duration:s?.venture?.catering.current?CATERING_RULES[s.venture.catering.current.kind].duration:DAY_LENGTH;
export function rivalLock(s,id){const b=Number.isInteger(id)&&id>=0&&id<4?BOSS_RULES[id]:null;if(!b)return 'Unknown rival.';if(learning(s)||s.chef<0)return 'Finish your first lesson.';if(chefLevel(s)<b.level)return 'Reach chef level '+b.level+'.';if(id>0&&!s.rivals.wins[id-1])return 'Beat the previous rival first.';if(b.truck&&!s.upgrades.truck)return 'Bring your own food truck.';return '';}
export function enterRival(s,id){if(A.special(s)||V.activeJob(s)||s.venture.catering.attemptDay===s.day||rivalLock(s,id)||s.phase!=='planning'||s.started||s.rivals.attemptDay===s.day||s.location!==BOSS_RULES[id].spot)return false;if(!open(s,true))return false;s.destination=s.location;s.route=[];s.rivals.attemptDay=s.day;s.rivals.current={boss:id,status:'active',score:0,mistakes:0,burns:0,quick:0,signatures:0,lastFood:-1,reward:0,xp:0,first:false};s.spawnIn=1;addOrder(s);return true;}
function settleRival(s){const c=activeRival(s);if(!c)return;const b=BOSS_RULES[c.boss],opponent=rivalScoreAt(c.boss,s.clock,s.mode);c.status=s.clock<b.duration?'forfeit':c.score>opponent?'won':c.score===opponent?'draw':'lost';s.rivals.bests[c.boss]=Math.max(s.rivals.bests[c.boss],c.score);if(c.status==='won'){c.first=s.rivals.wins[c.boss]===0;s.rivals.wins[c.boss]=Math.min(9999,s.rivals.wins[c.boss]+1);c.reward=c.first?b.cash:b.rematchCash;c.xp=awardXP(s,c.first?b.xp:b.rematchXP);s.cash=Math.min(1e8,s.cash+c.reward);}}
export const rivalMoves=id=>[
 [{at:25,message:'Rosie: “My regulars know a good lunch!” Regulars’ Rally · heavier rival scores until 45s.'}],
 [{at:27,message:'Bruno: “Next train in three seconds!” Platform Rush · faster arrivals at 30–45s.'},{at:62,message:'Bruno: “One more train!” Second rush at 65–80s. Keep both grills busy.'}],
 [{at:45,message:'Celeste: “The critics are watching.” Remember the lemonade. Wrong orders cost 8 points.'}],
 [{at:85,message:'Magnus: “Show me your range!” Grand Finale at 90s · faster orders and rival scoring.'}]
][id]||[];
export function rivalArrival(s){const id=activeRival(s)?.boss,t=s.clock,rush=id===1&&(t>=30&&t<45||t>=65&&t<80)||id===3&&t>=90;return ([4.8,4.3,5.1,4.2][id]||5)*(rush?.68:1)*(s.mode==='relaxed'?1.12:1);}

// The untimed morning drive runs faster across the expanded city. Mid-shift travel keeps its cost.
export const travelSpeed=s=>(s.upgrades.truck?470:340)*(s.started?(R.venueAt(s,s.destination)>=0?1.8:1):2);
export function travelSeconds(s,index){const clone=copy(s);if(!travel(clone,index))return 0;let x=s.x,y=s.y,d=0;for(const p of clone.route){d+=Math.hypot(p.x-x,p.y-y);x=p.x;y=p.y;}return Math.ceil(d/travelSpeed(clone));}
