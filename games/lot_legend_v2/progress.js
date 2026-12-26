const exact=(v,keys)=>!!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k));
const num=(v,max,min=0)=>Number.isFinite(v)&&v>=min&&v<=max;
const int=(v,max,min=0)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
const text=(v,max)=>typeof v==='string'&&v.length<=max;
const coords=(v,version)=>['x','tx'].every(k=>num(v[k],version===1?1200:1680))&&['y','ty'].every(k=>num(v[k],version===1?850:1120));
const reasons=['air','budget','fit','pressure','honest'];
const antics=()=>({events:0,bluffs:0,busts:0,complaints:0,referrals:0});
const tactics=['push','mirror','hype','payment','guilt','manager','scarcity','assume'];
export const XP_LEVEL_CAP=20;
export const xpFloor=level=>(level-1)*(100+25*(level-2));
export const XP_CAP=xpFloor(XP_LEVEL_CAP);
export function xpLevel(xp){let level=1;while(level<XP_LEVEL_CAP&&xp>=xpFloor(level+1))level++;return level;}
export const freshRpg=(xp=0)=>({xp:Math.min(XP_CAP,xp),ranks:Array(12).fill(0),spent:[]});
export const unspentPoints=r=>xpLevel(r.xp)-1-r.ranks.reduce((n,v)=>n+v,0);
export function validRpg(r){
 if(!exact(r,['xp','ranks','spent'])||!int(r.xp,XP_CAP)||!Array.isArray(r.ranks)||r.ranks.length!==12||!r.ranks.every((v,i)=>int(v,i%4===3?1:3))||unspentPoints(r)<0)return false;
 for(const i of [3,7,11])if(r.ranks[i]&&r.ranks.slice(i-3,i).reduce((a,b)=>a+b,0)<4)return false;
 return Array.isArray(r.spent)&&r.spent.length<=3&&new Set(r.spent).size===r.spent.length&&r.spent.every(id=>['empathy','phantom','audit'].includes(id));
}
export const emptyState=()=>({version:11,records:{month:0,sales:0,career:0},career:null});
export const validRecords=r=>exact(r,['month','sales','career'])&&int(r.month,1000000)&&int(r.sales,1000)&&int(r.career,1000000);
export function validCareer(s,version=10){
 const maxCar=version>=10?17:5;
 if(!exact(s,['month','day','time','status','rng','serial','player','customers','rivals','leads','dialog','wallet','totalEarned','totalSales','awards','reputation','skills','monthSales','monthEarned','daily','log','lastReport',...(version>=4?['callbacks','chaos']:[]),...(version>=6?['expansion']:[]),...(version>=7?['persona']:[]),...(version>=8?['spoken']:[]),...(version>=9?['rpg']:[])]))return false;
 if(!int(s.month,999,1)||!int(s.day,8,1)||!num(s.time,210)||!['playing','report'].includes(s.status)||!int(s.rng,4294967295)||!int(s.serial,1000000))return false;
 if(!['wallet','totalEarned'].every(k=>int(s[k],1000000000))||!int(s.totalSales,1000000)||!int(s.awards,999)||!num(s.reputation,100)||!int(s.monthSales,1000)||!int(s.monthEarned,1000000)||s.wallet>s.totalEarned||s.monthSales>s.totalSales)return false;
 if(!exact(s.skills,['charm','shoes','notebook'])||!Object.values(s.skills).every(v=>int(v,3)))return false;
 if(version>=7&&!int(s.persona,5,-1))return false;
 if(version>=9&&!validRpg(s.rpg))return false;
 if(version>=8&&(!Array.isArray(s.spoken)||s.spoken.length>96||new Set(s.spoken).size!==s.spoken.length||!s.spoken.every(n=>int(n,4294967295))))return false;
 if(!exact(s.player,['x','y','tx','ty','target'])||!coords(s.player,version)||!int(s.player.target,s.serial))return false;
 if(!exact(s.daily,['sales','earned','lost','spawn','stock',...(version>=10?['lineup']:[]),...(version>=3?['deals','rivalDeals','followups']:[]),...(version>=4?['antics']:[]),...(version>=5?['coffees','bingo']:[])])||!int(s.daily.sales,1000)||!int(s.daily.earned,1000000)||!int(s.daily.lost,1000)||!num(s.daily.spawn,30,-1)||!Array.isArray(s.daily.stock)||s.daily.stock.length!==(version>=10?18:6)||!s.daily.stock.every(v=>int(v,3)))return false;
 if(version>=10&&(!Array.isArray(s.daily.lineup)||s.daily.lineup.length!==6||!s.daily.lineup.every((id,i)=>int(id,17)&&id%6===i)||s.daily.stock.some((n,i)=>n>0&&!s.daily.lineup.includes(i))))return false;
 if(version>=3){const q=s.daily;
  if(!Array.isArray(q.deals)||q.deals.length>(version>=6?19:18)||q.deals.length>q.sales||!int(q.followups,1000))return false;
  if(!q.deals.every(d=>exact(d,['name','type','car','price','budget','fit','extra','earned','tactics','minute',...(version>=6?['special']:[])])&&int(d.name,23)&&int(d.type,7)&&int(d.car,maxCar)&&int(d.price,100000,1000)&&int(d.budget,100000,1000)&&int(d.fit,100)&&int(d.extra,3,-1)&&int(d.earned,10000)&&int(d.minute,480)&&(version<6||int(d.special,5,-1))&&Array.isArray(d.tactics)&&d.tactics.length<=(version>=6?8:4)&&new Set(d.tactics).size===d.tactics.length&&d.tactics.every(t=>tactics.includes(t))))return false;
  if(!Array.isArray(q.rivalDeals)||q.rivalDeals.length>(version>=6?19:18)||!q.rivalDeals.every(d=>exact(d,['rival','name','car','earned'])&&int(d.rival,2)&&int(d.name,23)&&int(d.car,maxCar)&&int(d.earned,10000)))return false;
 }
 if(!Array.isArray(s.customers)||s.customers.length>12||new Set(s.customers.map(c=>c?.id)).size!==s.customers.length||!s.customers.every(c=>exact(c,['id','name','type','x','y','tx','ty','car','patience','wait','commitment','budget','visits','status','owner','timer','thought','skin',...(version>=4?['memory']:[]),...(version>=5?['coffeeUntil']:[]),...(version>=8?['dossier']:[])])&&(version<8||validDossier(c.dossier,maxCar))&&int(c.id,s.serial,1)&&int(c.name,23)&&int(c.type,7)&&coords(c,version)&&int(c.car,maxCar)&&num(c.patience,100)&&num(c.wait,21,-1)&&num(c.commitment,100)&&int(c.budget,100000,1000)&&int(c.visits,2)&&['browsing','talking','rival','leaving','sold'].includes(c.status)&&int(c.owner,2,-1)&&num(c.timer,3)&&int(c.thought,3)&&int(c.skin,4)&&(version<5||num(c.coffeeUntil,210))&&(version<4||c.memory===null||(exact(c.memory,['car','reason',...(version>=6?['special']:[])])&&int(c.memory.car,maxCar)&&(reasons.includes(c.memory.reason)||version>=6&&c.memory.reason==='fault'&&int(c.memory.special,5))&&(version<6||int(c.memory.special,5,-1))))))return false;
 if(!Array.isArray(s.rivals)||s.rivals.length!==3||!s.rivals.every((r,i)=>exact(r,['id','x','y','tx','ty','target','timer','sales','earned'])&&r.id===i&&coords(r,version)&&int(r.target,s.serial)&&num(r.timer,50)&&int(r.sales,1000)&&int(r.earned,1000000)))return false;
 if(!Array.isArray(s.leads)||s.leads.length>24||!s.leads.every(l=>exact(l,['name','type','budget','commitment','day','visits',...(version>=8?['dossier']:[])])&&(version<8||validDossier(l.dossier,maxCar))&&int(l.name,23)&&int(l.type,7)&&int(l.budget,100000,1000)&&num(l.commitment,100)&&int(l.day,7994,1)&&int(l.visits,2,1)))return false;
 const d=s.dialog;if(d!==null&&(!exact(d,['customer','stage','car','extra','discount','rapport','feedback','result','earned',...(version>=2?['tactics']:[]),...(version>=4?['bluff']:[]),...(version>=5?['drive']:[])])||!int(d.customer,s.serial,1)||!s.customers.some(c=>c.id===d.customer)||!['greet','car','pitch','objection','extras','close','result',...(version>=4?['manager','return']:[]),...(version>=5?['drive']:[])].includes(d.stage)||!int(d.car,maxCar,-1)||!int(d.extra,3,-1)||typeof d.discount!=='boolean'||!int(d.rapport,3,-1)||!text(d.feedback,500)||!['','sold','lost','followup',...(version>=4?['resolved','deflected']:[])].includes(d.result)||!int(d.earned,10000)))return false;
 if(d&&version>=2&&(!Array.isArray(d.tactics)||d.tactics.length>(version>=6?8:4)||new Set(d.tactics).size!==d.tactics.length||!d.tactics.every(t=>tactics.includes(t))))return false;
 if(d&&d.stage!=='greet'&&d.stage!=='car'&&d.car<0)return false;
 if(s.customers.filter(c=>c.status==='talking').some(c=>c.id!==d?.customer)||s.customers.filter(c=>c.status==='rival').some(c=>!s.rivals.some(r=>r.id===c.owner&&r.target===c.id)))return false;
 if(version>=4){
  if(!Array.isArray(s.callbacks)||s.callbacks.length>24||!s.callbacks.every(l=>exact(l,['name','type','budget','car','skin','reason','day',...(version>=6?['special']:[]),...(version>=8?['dossier']:[])])&&(version<8||validDossier(l.dossier,maxCar))&&int(l.name,23)&&int(l.type,7)&&int(l.budget,100000,1000)&&int(l.car,maxCar)&&int(l.skin,4)&&(reasons.includes(l.reason)||version>=6&&l.reason==='fault'&&int(l.special,5))&&int(l.day,7994,1)&&(version<6||int(l.special,5,-1))))return false;
  const e=s.chaos;if(!exact(e,['slot','id','until'])||!int(e.slot,2)||!int(e.id,3,-1)||!num(e.until,210)||(e.id>=0&&(e.slot===0||e.until===0)))return false;
  const a=s.daily.antics;if(!exact(a,['events','bluffs','busts','complaints','referrals'])||!Object.values(a).every(v=>int(v,1000))||a.events>2)return false;
  if(d){const b=d.bluff;if(b!==null&&(!exact(b,['heat','round','bonus','outcome'])||!int(b.heat,95)||!int(b.round,2)||![0,14,28,42,56].includes(b.bonus)||!['','banked','caught'].includes(b.outcome)))return false;
   if(d.stage==='manager'&&(!b||b.outcome!==''||!d.tactics.includes('manager')))return false;
   if(b&&(!d.tactics.includes('manager')||(b.outcome===''&&d.stage!=='manager')||(b.outcome==='caught'&&b.bonus!==0)))return false;
   if(d.stage==='return'&&!s.customers.some(c=>c.id===d.customer&&c.memory&&c.memory.reason!=='honest'))return false;
  }
 }
 if(version>=5){
  if(!int(s.daily.coffees,3)||!int(s.daily.bingo,2))return false;
  if(d){const v=d.drive,groups=[['school','ramp','coast'],['boot','valet','park'],['straight','boast','radio']];
   if(v!==null&&(!exact(v,['round','score','picks','returnTo'])||!int(v.round,3)||!int(v.score,(version>=8&&s.persona===3?(version>=10?46:44):40)+(version>=9?s.rpg.ranks[9]*3:0),-30)||!['objection','extras'].includes(v.returnTo)||!Array.isArray(v.picks)||v.picks.length!==v.round||!v.picks.every((id,i)=>groups[i].includes(id))||(v.round===0&&v.score!==0)))return false;
   if(d.stage==='drive'&&(!v||v.round>=3))return false;
   if(v&&((v.round<3&&d.stage!=='drive')||(v.round===3&&(version>=6?['greet','drive']:['greet','car','pitch','drive']).includes(d.stage))))return false;
  }
 }
 if(!Array.isArray(s.log)||s.log.length>12||!s.log.every(v=>text(v,250)))return false;
 const r=s.lastReport;if(r!==null&&(!exact(r,['sales','earned','lost','bonus','monthWon',...(version>=3?['evening']:[])])||!int(r.sales,1000)||!int(r.earned,1000000)||!int(r.lost,1000)||![0,350].includes(r.bonus)||typeof r.monthWon!=='boolean'))return false;
 if(r&&version>=3){const e=r.evening;if(!exact(e,['venue','beat','seen'])||![null,'bar','home'].includes(e.venue)||!int(e.beat,3)||typeof e.seen!=='boolean'||(e.venue===null&&(e.beat!==0||e.seen))||(e.seen&&e.beat!==3))return false;}
 if(version>=11&&[...s.customers,...s.leads,...s.callbacks].some(person=>!int(person.dossier.origin,s.serial,1)||!int(person.dossier.referredBy,s.serial)))return false;
 if(version>=6&&!validExpansion(s.expansion,s,version))return false;
 return s.status!=='report'||(s.time===210&&r!==null&&d===null);
}
export const validState=s=>exact(s,['version','records','career'])&&[1,2,3,4,5,6,7,8,9,10,11].includes(s.version)&&validRecords(s.records)&&(s.career===null||validCareer(s.career,s.version));
export function normalize(s){
 if(!validState(s))throw Error('Unsupported Lot Legend II save.');const result=structuredClone(s),c=result.career;
 if(result.version===1&&c?.dialog)c.dialog.tactics=[];
 if(result.version<3&&c){Object.assign(c.daily,{deals:[],rivalDeals:[],followups:0});if(c.lastReport)c.lastReport.evening={venue:null,beat:0,seen:false};}
 if(result.version<4&&c){c.callbacks=[];c.chaos={slot:c.time>=300/480*210?2:c.time>=120/480*210?1:0,id:-1,until:0};c.daily.antics=antics();for(const customer of c.customers)customer.memory=null;if(c.dialog)c.dialog.bluff=null;}
 if(result.version<5&&c){c.daily.coffees=3;c.daily.bingo=2;for(const customer of c.customers)customer.coffeeUntil=0;if(c.dialog)c.dialog.drive=null;}
 if(result.version<6&&c){c.expansion=freshExpansion(c.month,c.day);c.expansion.kit.locked=c.time>0||!!c.dialog;if(c.dialog)c.expansion.deal=freshDeal(c.dialog.customer);for(const d of c.daily.deals)d.special=-1;for(const l of c.callbacks)l.special=-1;for(const customer of c.customers)if(customer.memory)customer.memory.special=-1;}
 if(result.version<7&&c)c.persona=-1;
 if(result.version<8&&c){c.spoken=[];for(const person of [...c.customers,...c.leads,...c.callbacks])person.dossier=freshDossier();}
 if(result.version<9&&c)c.rpg=freshRpg(c.totalSales*60+((c.month-1)*8+c.day-1+(c.status==='report'?1:0))*25+c.awards*100);
 if(result.version<10&&c){c.daily.lineup=[0,1,2,3,4,5];c.daily.stock.push(...Array(12).fill(0));}
 if(result.version<11&&c){for(const person of [...c.customers,...c.leads,...c.callbacks]){person.dossier.origin||=person.id??++c.serial;person.dossier.referredBy??=0;}}
 result.version=11;return result;
}
export const canReplace=(previous,next)=>!previous||previous.version<=next.version;
export const recordsFromState=s=>({...s.records});
export const mergeAllTime=(a={},b={})=>Object.fromEntries(['month','sales','career'].map(k=>[k,Math.max(a[k]??0,b[k]??0)]));
export function mergeRecords(chosen,other){const result=normalize(chosen);if(!validState(other))throw Error('Unsupported Lot Legend II save.');result.records=mergeAllTime(result.records,other.records);return result;}

export const freshDeal=customer=>({customer,special:false,cut:0,cost:0,assist:0,early:false,switched:false,demonstrated:false,evidence:false});
export function freshExpansion(month=1,day=1){return {
 kit:{slots:['mats','warranty','calculator'],spent:[],locked:false},
 office:{bonds:[0,0,0],favors:[0,0,0],night:'',referral:false,wager:false,wagerResult:0},
 special:{id:((month-1)*8+day-1)%6,condition:(month*7+day*3)%5<2?1:0,inspected:false,repaired:false,offer:0,sold:0,hold:false},
 story:{kind:(month-1)%3,points:0,models:0,customer:0,finale:0,settled:false,reward:0,completed:0,history:[]},
 parties:[],deal:null
};}
function validExpansion(e,s,version){
 if(!exact(e,['kit','office','special','story','parties','deal']))return false;
 const k=e.kit,tools=['mats','warranty','calculator','watch','photo','stamp'],unique=a=>Array.isArray(a)&&a.length<=3&&new Set(a).size===a.length&&a.every(t=>tools.includes(t));
 if(!exact(k,['slots','spent','locked'])||!unique(k.slots)||!unique(k.spent)||!k.spent.every(t=>k.slots.includes(t))||typeof k.locked!=='boolean'||(k.spent.length&&!k.locked))return false;
 const o=e.office;if(!exact(o,['bonds','favors','night','referral','wager','wagerResult'])||!Array.isArray(o.bonds)||o.bonds.length!==3||!o.bonds.every(n=>int(n,3,-3))||!Array.isArray(o.favors)||o.favors.length!==3||!o.favors.every(n=>int(n,3))||!['','deb','gary','wager','reconcile'].includes(o.night)||typeof o.referral!=='boolean'||typeof o.wager!=='boolean'||![-200,0,400].includes(o.wagerResult))return false;
 const q=e.special;if(!exact(q,['id','condition','inspected','repaired','offer','sold','hold'])||!int(q.id,5)||!int(q.condition,1)||!int(q.offer,3)||!int(q.sold,2)||!['inspected','repaired','hold'].every(key=>typeof q[key]==='boolean')||(q.repaired&&(!q.inspected||q.condition!==1||![1,2].includes(q.offer)))||(q.sold&&![1,2].includes(q.offer))||(q.hold&&![1,2].includes(q.offer)))return false;
 const a=e.story;if(!exact(a,['kind','points','models','customer','finale','settled','reward','completed','history'])||!int(a.kind,2)||!int(a.points,100)||!int(a.models,version>=10?262143:63)||!int(a.customer,s.serial)||!int(a.finale,2)||typeof a.settled!=='boolean'||![0,1800,2100,2400].includes(a.reward)||!int(a.completed,999)||!Array.isArray(a.history)||a.history.length>6||!a.history.every(h=>exact(h,['month','kind','won'])&&int(h.month,999,1)&&int(h.kind,2)&&typeof h.won==='boolean')||(a.reward&&!a.settled))return false;
 if(!Array.isArray(e.parties)||e.parties.length>12||new Set(e.parties.map(p=>p?.customer)).size!==e.parties.length||!e.parties.every(p=>exact(p,['customer','role','revealed','resolved','tried','counter'])&&int(p.customer,s.serial,1)&&s.customers.some(c=>c.id===p.customer)&&int(p.role,3)&&['revealed','resolved','tried','counter'].every(key=>typeof p[key]==='boolean')&&(!(p.resolved||p.tried||p.counter)||p.revealed)))return false;
 const d=e.deal;if((d===null)!==(s.dialog===null))return false;
 if(d!==null&&(!exact(d,['customer','special','cut','cost','assist','early','switched','demonstrated','evidence'])||d.customer!==s.dialog.customer||!int(d.cut,3000)||!int(d.cost,500)||![0,15,25].includes(d.assist)||!['special','early','switched','demonstrated','evidence'].every(key=>typeof d[key]==='boolean')||(d.special&&(![1,2].includes(q.offer)||q.sold===2||s.dialog.car<0))))return false;
 return true;
}

// No dialogue text is accepted into history. All history identifiers are bounded.
export const freshDossier=()=>({case:-1,known:0,stance:0,car:-1,special:-1,used:[],history:[],origin:0,referredBy:0});
const branchKeys=['use','constraint','trigger','verify','promise','own','double','receipt','vic','maya','jules','theo','frankie','sam','charm','notebook','shoes'];
const historyKeys=[...branchKeys,'listen','joke','push','mirror','needs','drive','hype','payment','guilt','numbers','proof','space','manager','scarcity','care','finish','green','air','none','close','discount','assume','followup'];
function validDossier(d,maxCar=5){return exact(d,['case','known','stance','car','special','used','history',...(Object.hasOwn(d||{},'origin')?['origin','referredBy']:[])])&&(!Object.hasOwn(d||{},'origin')||int(d.origin,1000000)&&int(d.referredBy,1000000))&&int(d.case,31,-1)&&int(d.known,7)&&int(d.stance,5)&&int(d.car,maxCar,-1)&&int(d.special,5,-1)&&Array.isArray(d.used)&&d.used.length<=18&&new Set(d.used).size===d.used.length&&d.used.every(k=>branchKeys.includes(k))&&Array.isArray(d.history)&&d.history.length<=16&&d.history.every(k=>historyKeys.includes(k))&&(d.stance===0||d.car>=0)&&(d.case>=0||d.known===0&&d.stance===0&&d.car===-1&&d.special===-1&&d.used.length===0&&d.history.length===0);}
