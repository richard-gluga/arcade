const exact=(v,keys)=>!!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k));
const num=(v,max,min=0)=>typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max;
const int=(v,max,min=0)=>Number.isSafeInteger(v)&&num(v,max,min);
const array=(v,length,check)=>Array.isArray(v)&&v.length===length&&v.every(check);
const point=(p,v)=>exact(p,['x','y'])&&num(p.x,v>=7?8360:v>=2?5960:3560)&&num(p.y,v>=7?6240:v>=2?4080:2640);
// Level and point budgets are canonical so client and server cannot disagree.
export const MAX_LEVEL=21;
export const SKILL_KEYS=['grillcraft','hospitality','seasoning','composure'];
export const ABILITY_KEYS=['mastery','focus'];
export const xpForLevel=level=>40*(level-1)+10*(level-1)*(level-2);
export const MAX_XP=xpForLevel(MAX_LEVEL);
export function levelForXP(xp){let level=1;while(level<MAX_LEVEL&&xp>=xpForLevel(level+1))level++;return level;}
export const emptyTraining=(xp=0)=>({xp,shiftXp:0,skills:{grillcraft:0,hospitality:0,seasoning:0,composure:0},abilities:{mastery:0,focus:0}});
export const skillPoints=t=>levelForXP(t.xp)-1-SKILL_KEYS.reduce((n,k)=>n+t.skills[k],0);
export const abilityPoints=t=>Math.floor(levelForXP(t.xp)/4)-ABILITY_KEYS.reduce((n,k)=>n+t.abilities[k],0);
export function validTraining(t){return exact(t,['xp','shiftXp','skills','abilities'])&&int(t.xp,MAX_XP)&&int(t.shiftXp,t.xp)&&exact(t.skills,SKILL_KEYS)&&SKILL_KEYS.every(k=>int(t.skills[k],5))&&exact(t.abilities,ABILITY_KEYS)&&ABILITY_KEYS.every(k=>int(t.abilities[k],3))&&skillPoints(t)>=0&&abilityPoints(t)>=0;}
export const emptyState=()=>({version:9,records:{earnings:0,served:0,bestDay:0,streak:0},career:null});
export const validRecords=r=>exact(r,['earnings','served','bestDay','streak'])&&int(r.earnings,1e8)&&int(r.served,1e7)&&int(r.bestDay,1e6)&&int(r.streak,1e5);
export function validCareer(s,skipEstate=false){
 if(!exact(s,['v','mode','day','cash','earnings','served','reputation','fans','visits','loyalty','upgrades','claimed','x','y','location','destination','route','phase','clock','stock','grills','tray','orders','selected','nextId','seed','spawnIn','cheer','supply','streak','bestStreak','bestDay','days','shift','price','started','tutorial',...(s?.v>=3?['chef','lesson','power']:[]),...(s?.v>=4?['training']:[]),...(s?.v>=5?['rivals']:[]),...(s?.v>=6?['venture']:[]),...(s?.v>=8?['ambition']:[]),...(s?.v>=9?['estate']:[])]))return false;
 if(![1,2,3,4,5,6,7,8,9].includes(s.v)||!['career','relaxed'].includes(s.mode)||!int(s.day,9999,1)||!int(s.cash,1e8)||!int(s.earnings,1e8)||!int(s.served,1e7)||!num(s.reputation,100)||!num(s.x,s.v>=7?8360:s.v>=2?5960:3560)||!num(s.y,s.v>=7?6240:s.v>=2?4080:2640)||!int(s.location,s.v>=7?31:s.v>=2?15:7)||!int(s.destination,s.v>=7?31:s.v>=2?15:7)||!['planning','travel','service','closed'].includes(s.phase)||!num(s.clock,165)||!int(s.stock,9999)||!int(s.nextId,1e8,1)||!int(s.selected,1e8)||!int(s.seed,4294967295)||!num(s.spawnIn,100,-.1)||!num(s.cheer,26)||!num(s.supply,8)||!int(s.streak,1e5)||!int(s.bestStreak,1e5)||s.bestStreak<s.streak||!int(s.bestDay,1e6)||!int(s.days,1e7)||!int(s.price,2)||typeof s.started!=='boolean'||typeof s.tutorial!=='boolean')return false;
 if(s.v>=3&&(!int(s.chef,5,-1)||!int(s.lesson,9)||!exact(s.power,['cooldown','time','uses'])||!num(s.power.cooldown,60)||!num(s.power.time,s.v>=4?35:20)||!int(s.power.uses,1e7)||s.power.time>s.power.cooldown||s.chef===-1&&(s.lesson!==9||s.power.time!==0||s.power.cooldown!==0||s.power.uses!==0)))return false;
 if(s.v>=4&&!validTraining(s.training))return false;
 if(!array(s.fans,s.v>=7?32:s.v>=2?16:8,v=>int(v,99))||!array(s.visits,s.v>=7?32:s.v>=2?16:8,v=>int(v,1e7))||!array(s.loyalty,16,v=>int(v,999)))return false;
 if(!exact(s.upgrades,['truck','grill','awning','brand','cooler'])||!int(s.upgrades.truck,1)||!['grill','awning','brand','cooler'].every(k=>int(s.upgrades[k],3)))return false;
 if(!Array.isArray(s.claimed)||s.claimed.length>7||new Set(s.claimed).size!==s.claimed.length||!s.claimed.every(v=>int(v,6)))return false;
 if(!Array.isArray(s.route)||s.route.length>5||!s.route.every(p=>point(p,s.v))||s.phase==='travel'&&!s.route.length)return false;
 if(!array(s.grills,4,(g,i)=>g===null||((s.upgrades.truck||i<2)&&exact(g,['food','heat'])&&int(g.food,s.v>=6?4:s.upgrades.truck?1:0)&&(s.v<6||foodAvailable(s,g.food))&&num(g.heat,60))))return false;
 if(!exact(s.tray,['food','toppings','drink'])||!int(s.tray.food,s.v>=6?4:s.upgrades.truck?1:0,-1)||(s.v>=6&&s.tray.food>=0&&!foodAvailable(s,s.tray.food))||!int(s.tray.toppings,7)||typeof s.tray.drink!=='boolean'||s.tray.drink&&!s.upgrades.truck)return false;
 if(!Array.isArray(s.orders)||s.orders.length>5||!s.orders.every(o=>exact(o,['id','recipe','person','regular','drink','patience','max'])&&int(o.id,s.nextId-1,1)&&int(o.recipe,s.v>=9?29:s.v>=8?21:s.v>=6?12:s.upgrades.truck?5:3)&&(s.v<6||recipeAvailable(s,o.recipe))&&int(o.person,15)&&typeof o.regular==='boolean'&&typeof o.drink==='boolean'&&(!o.drink||!!s.upgrades.truck)&&num(o.max,120,1)&&num(o.patience,o.max,.000001))||new Set(s.orders.map(o=>o.id)).size!==s.orders.length)return false;
 if(s.orders.length&&!s.orders.some(o=>o.id===s.selected)||!s.orders.length&&s.selected!==0&&s.phase==='service')return false;
 if(!exact(s.shift,['served','lost','revenue','tips','costs'])||!['served','lost','revenue','tips','costs'].every(k=>int(s.shift[k],1e6)))return false;
 if(s.v>=5&&!validRivals(s))return false;
 if(s.v>=6&&!validVenture(s))return false;
 if(s.v>=8&&!validAmbition(s))return false;
 if(s.v>=9&&!skipEstate&&!validEstate(s))return false;
 return true;
}
export const validState=s=>exact(s,['version','records','career'])&&[1,2,3,4,5,6,7,8,9].includes(s.version)&&validRecords(s.records)&&(s.career===null||s.career.v===s.version&&validCareer(s.career));
export const canReplace=(previous,next)=>!previous||previous.version<=next.version;
export const recordsFromState=s=>({...s.records});
export const mergeAllTime=(a={},b={})=>Object.fromEntries(['earnings','served','bestDay','streak'].map(k=>[k,Math.max(a[k]??0,b[k]??0)]));
export function mergeRecords(chosen,other){if(!validState(chosen)||!validState(other))throw Error('Unsupported Little Chef save.');return {...upgradeState(chosen),records:mergeAllTime(chosen.records,other.records)};}

export function upgradeState(state){if(!validState(state))throw Error('Unsupported Little Chef save.');const s=structuredClone(state);if(s.version===1){s.version=2;if(s.career){s.career.v=2;s.career.fans.push(...Array(8).fill(0));s.career.visits.push(...Array(8).fill(0));}}if(s.version===2){s.version=3;if(s.career){s.career.v=3;s.career.chef=-1;s.career.lesson=9;s.career.power={cooldown:0,time:0,uses:0};}}if(s.version===3){s.version=4;if(s.career){s.career.v=4;s.career.training=emptyTraining(Math.min(MAX_XP,s.career.served*12+s.career.claimed.length*30));}}if(s.version===4){s.version=5;if(s.career){s.career.v=5;s.career.rivals=emptyRivals();}}if(s.version===5){s.version=6;if(s.career){s.career.v=6;s.career.venture=emptyVenture(s.career.day);s.career.venture.brand.menu=s.career.upgrades.truck?3:1;}}if(s.version===6){s.version=7;if(s.career){s.career.v=7;s.career.fans.push(...Array(16).fill(0));s.career.visits.push(...Array(16).fill(0));}}if(s.version===7){s.version=8;if(s.career){s.career.v=8;s.career.ambition=emptyAmbition(s.career.day);}}if(s.version===8){s.version=9;if(s.career){s.career.v=9;s.career.estate=emptyEstate();if(s.career.venture.restaurant){s.career.estate.venues[0].owned=true;s.career.estate.venues[0].kitchen=emptyVenueKitchen();}}}return s;}

// Shared deterministic judging schedule. The opponent never reads the player's score.
export const BOSS_RULES=[
 {spot:2,level:2,truck:false,duration:75,cash:180,xp:80,rematchCash:50,rematchXP:25,beats:[8,16,24,31,38,45,52,60,67,74],points:[8,8,8,10,10,10,10,10,10,12]},
 {spot:5,level:5,truck:false,duration:90,cash:300,xp:120,rematchCash:80,rematchXP:40,beats:[6,13,20,27,34,41,48,55,62,69,76,84,89],points:[10,10,12,12,16,16,12,12,16,16,12,12,18]},
 {spot:6,level:8,truck:true,duration:100,cash:450,xp:160,rematchCash:120,rematchXP:60,beats:[10,20,30,40,50,60,70,80,90,99],points:[14,16,16,18,18,14,16,18,18,20]},
 {spot:14,level:12,truck:true,duration:120,cash:700,xp:220,rematchCash:180,rematchXP:80,beats:[8,16,24,32,40,48,56,64,72,80,88,96,102,108,114,119],points:[12,12,14,14,16,16,14,16,16,18,18,22,22,22,22,26]}
];
export const emptyRivals=()=>({wins:[0,0,0,0],bests:[0,0,0,0],attemptDay:0,current:null});
export function rivalScoreAt(boss,clock,mode='career'){const r=BOSS_RULES[boss];if(!r)return 0;return Math.floor(r.points.reduce((n,v,i)=>n+(clock>=r.beats[i]?v:0),0)*(mode==='relaxed'?.75:1));}
export function validRivals(s){const r=s.rivals;if(!exact(r,['wins','bests','attemptDay','current'])||!array(r.wins,4,v=>int(v,9999))||!array(r.bests,4,v=>int(v,9999))||!int(r.attemptDay,s.day))return false;
 const c=r.current;if(c===null)return true;
 if(!exact(c,['boss','status','score','mistakes','burns','quick','signatures','lastFood','reward','xp','first'])||!int(c.boss,3)||!['active','won','lost','draw','forfeit'].includes(c.status)||!['score','mistakes','burns'].every(k=>int(c[k],9999))||!int(c.quick,s.shift.served)||!int(c.signatures,s.shift.served)||!int(c.lastFood,1,-1)||!int(c.reward,700)||!int(c.xp,220)||typeof c.first!=='boolean')return false;
 const b=BOSS_RULES[c.boss];if(s.lesson!==9||s.chef<0||!s.started||s.location!==b.spot||s.destination!==b.spot||s.route.length||r.attemptDay!==s.day||s.clock>b.duration||levelForXP(s.training.xp)<b.level||b.truck&&!s.upgrades.truck||c.boss>0&&!r.wins[c.boss-1])return false;
 if(c.status==='active')return s.phase==='service'&&s.clock<b.duration&&c.reward===0&&c.xp===0&&!c.first;
 if(s.phase!=='closed'||r.bests[c.boss]<c.score)return false;
 if(c.status==='forfeit')return s.clock<b.duration&&c.reward===0&&c.xp===0&&!c.first;
 const opponent=rivalScoreAt(c.boss,s.clock,s.mode);if(s.clock!==b.duration)return false;
 if(c.status!=='won')return c.reward===0&&c.xp===0&&!c.first&&(c.status==='draw'?c.score===opponent:c.score<opponent);
 return c.score>opponent&&r.wins[c.boss]>0&&c.first===(r.wins[c.boss]===1)&&c.reward===(c.first?b.cash:b.rematchCash)&&c.xp<=(c.first?b.xp:b.rematchXP);
}

// Profile 6 keeps the entire business, including active tasks, in the chosen snapshot.
export const CATERING_RULES=[
 {spot:9,level:8,duration:150,served:18,perfect:4,signature:0,lost:3,cash:450,xp:150,repeatCash:150,repeatXP:50},
 {spot:14,level:12,duration:165,served:24,perfect:6,signature:2,lost:4,cash:650,xp:200,repeatCash:220,repeatXP:75},
 {spot:13,level:12,duration:165,served:22,perfect:8,signature:2,lost:3,cash:800,xp:300,repeatCash:280,repeatXP:90}
];
export const businessName=v=>typeof v==='string'&&v.length>=1&&v.length<=24&&v===v.trim()&&/^[\p{L}\p{N} '&.!-]+$/u.test(v);
export const emptyTown=day=>({kind:(day-1)%3,phase:0,choice:0,origin:0,delivered:0,rewarded:false,ids:[]});
export const emptyCraft=()=>({tech:[0,0,0,0],quality:0,slot:-1,finish:false,chain:0,bestChain:0,link:0,lastSlot:-1,flair:0,perfect:0,shiftPerfect:0,shiftFinish:0,shiftSignature:0});
export const emptyVenture=(day=1)=>({craft:emptyCraft(),brand:{name:'Little Chef',paint:0,signature:false,dish:'The Morrow Special',food:0,toppings:3,menu:1},stations:[0,0,0],stories:Array.from({length:3},()=>({chapter:0,count:0,accepted:false,choices:[-1,-1,-1]})),helped:0,town:emptyTown(day),team:Array.from({length:3},()=>({hired:false,role:0,xp:0,timer:0,actions:0,paidDay:0})),restaurant:false,catering:{wins:[0,0,0],attemptDay:0,current:null}});
export const foodAvailable=(s,food)=>food===0||food===1&&!!s.upgrades.truck||food>=2&&food<=4&&!!s.upgrades.truck&&s.venture?.stations?.[food-2]===1;
export const recipeAvailable=(s,id)=>id>=22?s.v>=9&&s.estate?.venues?.[0]?.owned&&foodAvailable(s,[1,2,3,4,3,2,4,1][id-22]):id>=13?!!(s.ambition?.pantry?.recipes&(1<<(id-13)))&&!!REGIONAL_RULES[id-13]&&foodAvailable(s,REGIONAL_RULES[id-13].food):id===12?!!s.venture?.brand?.signature&&foodAvailable(s,s.venture.brand.food):foodAvailable(s,id<4?0:id<6?1:2+Math.floor((id-6)/2));
export function validVenture(s){const v=s.venture;if(!exact(v,['craft','brand','stations','stories','helped','town','team','restaurant','catering']))return false;
 if(!array(v.stations,3,x=>int(x,1))||v.stations.some(Boolean)&&!s.upgrades.truck||typeof v.restaurant!=='boolean'||v.restaurant&&!s.upgrades.truck)return false;
 const b=v.brand;if(!exact(b,['name','paint','signature','dish','food','toppings','menu'])||!businessName(b.name)||!businessName(b.dish)||!int(b.paint,5)||typeof b.signature!=='boolean'||!int(b.food,4)||!foodAvailable(s,b.food)||!int(b.toppings,7,1)||!int(b.menu,31,1)||[0,1,2,3,4].some(f=>(b.menu&(1<<f))&&!foodAvailable(s,f)))return false;
 const c=v.craft;if(!exact(c,['tech','quality','slot','finish','chain','bestChain','link','lastSlot','flair','perfect','shiftPerfect','shiftFinish','shiftSignature'])||!array(c.tech,4,x=>int(x,2))||!int(c.quality,2)||!int(c.slot,3,-1)||typeof c.finish!=='boolean'||!int(c.chain,8)||!int(c.bestChain,8)||c.chain>c.bestChain||!num(c.link,8)||!int(c.lastSlot,3,-1)||!int(c.flair,3)||!int(c.perfect,s.served)||!int(c.shiftPerfect,s.shift.served)||!int(c.shiftFinish,s.shift.served)||!int(c.shiftSignature,s.shift.served))return false;
 if(s.tray.food<0&&(c.quality!==0||c.slot!==-1||c.finish))return false;
 if(!int(v.helped,7)||!array(v.stories,3,q=>exact(q,['chapter','count','accepted','choices'])&&int(q.chapter,3)&&int(q.count,q.chapter<3?q.chapter+1:0)&&typeof q.accepted==='boolean'&&(q.accepted?q.chapter<3:q.count===0)&&array(q.choices,3,(x,i)=>int(x,1,-1)&&(i<q.chapter?x>=0:x===-1))))return false;
 const t=v.town;if(!exact(t,['kind','phase','choice','origin','delivered','rewarded','ids'])||!int(t.kind,2)||!int(t.phase,3)||!int(t.choice,2)||!int(t.origin,s.v>=7?31:15)||!int(t.delivered,20)||typeof t.rewarded!=='boolean'||t.rewarded&&(t.kind!==2||t.delivered!==20||t.choice!==2)||!Array.isArray(t.ids)||t.ids.length>5||new Set(t.ids).size!==t.ids.length||!t.ids.every(id=>s.orders.some(o=>o.id===id&&o.recipe===0))||t.ids.length&&(t.kind!==2||t.choice!==2||t.delivered===20))return false;
 if(!array(v.team,3,h=>exact(h,['hired','role','xp','timer','actions','paidDay'])&&typeof h.hired==='boolean'&&int(h.role,3)&&int(h.xp,120)&&num(h.timer,20)&&int(h.actions,1e7)&&int(h.paidDay,s.day)&&(h.hired||h.role===0&&h.xp===0&&h.timer===0&&h.actions===0&&h.paidDay===0)))return false;
 const roles=v.team.filter(h=>h.role).map(h=>h.role);if(new Set(roles).size!==roles.length)return false;
 const a=v.catering;if(!exact(a,['wins','attemptDay','current'])||!array(a.wins,3,x=>int(x,9999))||!int(a.attemptDay,s.day))return false;
 const j=a.current;if(j===null)return true;if(!exact(j,['kind','status','reward','xp','first'])||!int(j.kind,2)||!['active','won','lost','forfeit'].includes(j.status)||!int(j.reward,800)||!int(j.xp,300)||typeof j.first!=='boolean')return false;
 const r=CATERING_RULES[j.kind];if(s.rivals.current||s.lesson!==9||!s.started||!s.upgrades.truck||levelForXP(s.training.xp)<r.level||s.location!==r.spot||s.destination!==r.spot||s.route.length||a.attemptDay!==s.day||s.clock>r.duration||j.kind===1&&(!b.signature||v.stations.filter(Boolean).length<2)||j.kind===2&&!v.restaurant)return false;
 if(j.status==='active')return s.phase==='service'&&s.clock<r.duration&&j.reward===0&&j.xp===0&&!j.first;
 if(s.phase!=='closed')return false;if(j.status==='forfeit')return s.clock<r.duration&&j.reward===0&&j.xp===0&&!j.first;
 if(s.clock!==r.duration)return false;const won=s.shift.served>=r.served&&s.shift.lost<=r.lost&&c.shiftPerfect>=r.perfect&&c.shiftSignature>=r.signature;
 return j.status==='won'?won&&a.wins[j.kind]>0&&j.first===(a.wins[j.kind]===1)&&j.reward===(j.first?r.cash:r.repeatCash)&&j.xp<=(j.first?r.xp:r.repeatXP):!won&&j.reward===0&&j.xp===0&&!j.first;
}

// Profile 8: choices and active challenges travel with one coherent career.
export const REGIONAL_RULES=[
 {pair:[0,1],food:0,toppings:3,price:17},{pair:[2,3],food:0,toppings:6,price:18},
 {pair:[0,4],food:3,toppings:5,price:29},{pair:[1,5],food:2,toppings:6,price:25},
 {pair:[2,5],food:4,toppings:6,price:25},{pair:[1,3],food:1,toppings:4,price:24},
 {pair:[3,4],food:3,toppings:6,price:30},{pair:[0,2],food:1,toppings:3,price:26},
 {pair:[4,5],food:0,toppings:2,price:19}
];
export const INGREDIENT_RULES=[{spot:3,kind:'quick',target:6},{spot:26,kind:'perfect',target:3},{spot:23,kind:'quick',target:6},{spot:28,kind:'served',target:8},{spot:11,kind:'perfect',target:3},{spot:5,kind:'served',target:8}];
export const DISTRICT_RULES=[{served:6,quick:3,perfect:0,days:1,cash:75,xp:30},{served:18,quick:0,perfect:4,days:2,cash:180,xp:60},{served:40,quick:0,perfect:10,days:3,cash:400,xp:100}];
export const CUP_RULES=[{name:'Bronze',qualify:60,cash:500,xp:160,points:132},{name:'Silver',qualify:100,cash:850,xp:240,points:180},{name:'Gold',qualify:140,cash:1300,xp:320,points:228}];
export const cupOpponent=(tier,clock,mode='career')=>Math.floor(Math.min(1,Math.max(0,clock)/90)*CUP_RULES[tier].points*(mode==='relaxed'?.8:1));
export const emptyEncore=()=>({status:'none',round:0,time:0,served:0,lost:0,pot:0,banked:0});
export const emptyCup=(startDay=1,tier=0,wins=[0,0,0],previous=null)=>({startDay,tier,wins,scores:Array(7).fill(0),entries:Array(7).fill(-1),finale:null,previous});
export const emptyAmbition=(day=1)=>({cup:emptyCup(day),encore:emptyEncore(),rig:{owned:0,slots:[-1,-1,-1]},pantry:{ingredients:0,progress:Array(6).fill(0),recipes:0,featured:-1},districts:Array.from({length:32},()=>({level:0,served:0,quick:0,perfect:0,days:0,lastDay:0}))});
export function validAmbition(s){
 const a=s.ambition;if(!exact(a,['cup','encore','rig','pantry','districts']))return false;
 const r=a.rig;if(!exact(r,['owned','slots'])||!int(r.owned,511)||!array(r.slots,3,x=>int(x,8,-1))||new Set(r.slots.filter(x=>x>=0)).size!==r.slots.filter(x=>x>=0).length||r.slots.some(x=>x>=0&&!(r.owned&(1<<x)))||!s.upgrades.truck&&r.slots.slice(1).some(x=>x!==-1))return false;
 const p=a.pantry;if(!exact(p,['ingredients','progress','recipes','featured'])||!int(p.ingredients,63)||!array(p.progress,6,(x)=>int(x,8))||p.progress.some((x,i)=>x>INGREDIENT_RULES[i].target||!!(p.ingredients&(1<<i))!==(x===INGREDIENT_RULES[i].target))||!int(p.recipes,511)||!int(p.featured,8,-1)||p.featured>=0&&!(p.recipes&(1<<p.featured)))return false;
 if(REGIONAL_RULES.some((r,i)=>(p.recipes&(1<<i))&&r.pair.some(j=>!(p.ingredients&(1<<j)))))return false;
 if(!array(a.districts,32,d=>exact(d,['level','served','quick','perfect','days','lastDay'])&&int(d.level,3)&&int(d.served,99999)&&int(d.quick,d.served)&&int(d.perfect,d.served)&&int(d.days,s.day)&&int(d.lastDay,s.day)&&d.days<=d.lastDay&&(d.level===0||['served','quick','perfect','days'].every(k=>d[k]>=DISTRICT_RULES[d.level-1][k]))))return false;
 const c=a.cup;if(!exact(c,['startDay','tier','wins','scores','entries','finale','previous'])||!int(c.startDay,s.day,1)||s.day-c.startDay>6||!int(c.tier,2)||!array(c.wins,3,x=>int(x,1429))||!array(c.scores,7,x=>int(x,40))||!array(c.entries,7,x=>int(x,31,-1))||c.scores.some((x,i)=>i>s.day-c.startDay&&x!==0)||c.entries.some((x,i)=>i>s.day-c.startDay&&x!==-1)||c.scores[6]!==0||c.entries[6]!==-1||c.tier>0&&!c.wins[c.tier-1])return false;
 if([0,1,2].some(i=>(r.owned&(1<<(6+i)))&&!c.wins[i]))return false;
 if(c.previous!==null&&(!exact(c.previous,['tier','status','score','reward'])||!int(c.previous.tier,2)||!['won','lost','draw','forfeit','missed'].includes(c.previous.status)||!int(c.previous.score,9999)||!int(c.previous.reward,1300)||(c.previous.status==='won'?c.previous.reward!==CUP_RULES[c.previous.tier].cash||!c.wins[c.previous.tier]:c.previous.reward!==0)))return false;
 const f=c.finale;if(f!==null){
  if(!exact(f,['status','score','reward','xp'])||!['active','won','lost','draw','forfeit'].includes(f.status)||!int(f.score,9999)||!int(f.reward,1300)||!int(f.xp,320)||s.day-c.startDay!==6||c.scores.reduce((n,x)=>n+x,0)<CUP_RULES[c.tier].qualify||s.location!==14||s.destination!==14||s.route.length||s.rivals.current||s.venture.catering.current||s.lesson!==9||!s.started||s.clock>90)return false;
  if(f.status==='active'){if(s.phase!=='service'||s.clock>=90||f.reward||f.xp)return false;}
  else {if(s.phase!=='closed')return false;const opponent=cupOpponent(c.tier,s.clock,s.mode);if(f.status==='forfeit'){if(s.clock>=90||f.reward||f.xp)return false;}else if(s.clock!==90)return false;else if(f.status==='won'){if(f.score<=opponent||!c.wins[c.tier]||f.reward!==CUP_RULES[c.tier].cash||f.xp>CUP_RULES[c.tier].xp)return false;}else if(f.reward||f.xp||(f.status==='draw'?f.score!==opponent:f.score>=opponent))return false;}
 }
 const e=a.encore;if(!exact(e,['status','round','time','served','lost','pot','banked'])||!['none','offer','active','won','failed','banked'].includes(e.status)||!int(e.round,3)||!num(e.time,30)||!int(e.served,999)||!int(e.lost,5)||!int(e.pot,420)||!int(e.banked,420)||e.served>s.shift.served)return false;
 if(e.status==='none')return e.round===0&&e.time===0&&e.served===0&&e.lost===0&&e.pot===0&&e.banked===0;
 if(s.rivals.current||s.venture.catering.current||f||s.lesson!==9||s.clock!==165||!s.started||s.shift.served<1)return false;
 if(e.status==='offer')return s.phase==='closed'&&e.round===0&&e.time===0&&e.served===0&&e.lost===0&&e.pot===0&&e.banked===0;
 if(e.status==='active')return s.phase==='service'&&e.round>=1&&e.time>0&&e.lost<2&&e.banked===0&&e.pot===60*(2**(e.round-1)-1);
 if(s.phase!=='closed')return false;
 if(e.status==='won')return e.round>=1&&e.time===0&&e.lost<2&&e.served>=e.round+2&&e.pot===60*(2**e.round-1)&&e.banked===0;
 if(e.status==='failed')return e.round>=1&&e.pot===0&&e.banked===0;
 return e.pot===0&&e.banked===60*(2**e.round-1)&&e.time===0&&e.lost<2&&(e.round===0?e.served===0:e.served>=e.round+2);
}

// Profile 9: every branch, table, helper and kitchen belongs to the chosen snapshot.
export const emptyTable=()=>({state:'free',order:0,timer:0,course:0});
export const emptyVenueKitchen=()=>({stock:28,orders:[],selected:0,grills:[null,null,null,null],tray:{food:-1,toppings:0,drink:false},spawnIn:1,cheer:0,supply:0,craft:{tech:[0,0,0,0],quality:0,slot:-1,finish:false,chain:0,link:0,lastSlot:-1}});
export const emptyEstate=()=>({active:-1,truckStock:26,tour:0,tourPaid:false,venues:[13,1,12,14,0].map(spot=>({owned:false,spot,open:false,menu:0,expansion:0,personal:0,crewSales:0,revenue:0,stars:0,dayPersonal:0,dayRevenue:0,goal:false,waiting:0,waitTimer:0,pressure:0,issue:0,rescue:0,rally:0,boost:0,tables:Array.from({length:9},emptyTable),kitchen:null})),staff:Array.from({length:12},()=>({hired:false,venue:-1,role:0,xp:0,timer:0,paidDay:0}))});
export function validEstate(s){const e=s.estate;if(!exact(e,['active','truckStock','tour','tourPaid','venues','staff'])||!int(e.active,4,-1)||!int(e.truckStock,9999)||!int(e.tour,31)||typeof e.tourPaid!=='boolean'||e.tourPaid&&!(e.tour&(e.tour-1)))return false;
 const ids=new Set(s.orders.map(o=>o.id));
 if(!array(e.venues,5,(v,i)=>{
  if(!exact(v,['owned','spot','open','menu','expansion','personal','crewSales','revenue','stars','dayPersonal','dayRevenue','goal','waiting','waitTimer','pressure','issue','rescue','rally','boost','tables','kitchen'])||typeof v.owned!=='boolean'||typeof v.open!=='boolean'||!int(v.spot,31)||i<3&&v.spot!==[13,1,12][i]||i===3&&![14,3,7,23,26,28].includes(v.spot)||i===4&&![0,2,4,5,16,19].includes(v.spot)||!int(v.menu,i===0||i>=3?1:2)||!int(v.expansion,i<3?2:0)||!int(v.personal,99999)||!int(v.crewSales,99999)||!int(v.revenue,1e8)||!int(v.stars,99)||!int(v.dayPersonal,Math.min(v.personal,9999))||!int(v.dayRevenue,Math.min(v.revenue,1e6))||typeof v.goal!=='boolean'||v.goal&&v.dayPersonal<6||!int(v.waiting,i<3?3:0)||!num(v.waitTimer,10)||!num(v.pressure,60)||!int(v.issue,1)||!int(v.rescue,3)||!num(v.rally,35)||!num(v.boost,12))return false;
  if(!v.owned&&(v.open||v.menu||v.expansion||v.personal||v.crewSales||v.revenue||v.stars||v.waiting||v.issue||v.rally||v.boost||v.kitchen!==null))return false;
  if(v.owned&&(!s.upgrades.truck||i>0&&!e.venues[0].owned)||v.open&&!s.started||v.open&&s.phase==='closed'||(e.tour&(1<<i))&&(!v.owned||!v.dayPersonal))return false;
  let orders=s.orders;
  if(e.active===i){if(!v.owned||!v.open||v.kitchen!==null||s.phase!=='service'||s.location!==v.spot)return false;}
  else if(v.owned){const k=v.kitchen;if(!exact(k,['stock','orders','selected','grills','tray','spawnIn','cheer','supply','craft'])||!exact(k.craft,['tech','quality','slot','finish','chain','link','lastSlot']))return false;
   const {craft,...kitchen}=k;const temp={...s,...kitchen,phase:'service',route:[],venture:{...s.venture,craft:{...s.venture.craft,...craft},town:{...s.venture.town,ids:[]}},rivals:emptyRivals(),ambition:{...s.ambition,encore:emptyEncore(),cup:{...s.ambition.cup,finale:null}}};temp.venture.catering={...temp.venture.catering,current:null};
   if(!validCareer(temp,true))return false;orders=k.orders;for(const o of orders){if(ids.has(o.id))return false;ids.add(o.id);}
  }else orders=[];
  const seats=[3,5,7,0,0][i]+v.expansion,used=new Set();return array(v.tables,9,(t,j)=>{if(!exact(t,['state','order','timer','course'])||!['free','ordered','dining','dirty'].includes(t.state)||!int(t.order,s.nextId-1)||!num(t.timer,7)||!int(t.course,1)||t.course&&v.menu!==2||j>=seats&&t.state!=='free'||!v.owned&&t.state!=='free')return false;if(t.state==='ordered'){if(!orders.some(o=>o.id===t.order)||used.has(t.order)||t.timer)return false;used.add(t.order);}else if(t.order)return false;if(t.state!=='dining'&&t.timer)return false;return t.state!=='free'||!t.course;});
 }))return false;
 if(s.venture.restaurant!==e.venues[0].owned)return false;
 if(!array(e.staff,12,h=>exact(h,['hired','venue','role','xp','timer','paidDay'])&&typeof h.hired==='boolean'&&int(h.venue,4,-1)&&int(h.role,3)&&int(h.xp,90)&&num(h.timer,20)&&int(h.paidDay,s.day)&&(h.hired?(h.venue<0||e.venues[h.venue].owned):h.venue===-1&&h.role===0&&h.xp===0&&h.timer===0&&h.paidDay===0)))return false;
 return [2,4,6,2,1].every((max,i)=>e.staff.filter(h=>h.hired&&h.venue===i).length<=max);
}
