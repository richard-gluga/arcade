// Fixed frontier settlements. Array order and IDs are permanent save identities.
export const COLONY_SITES = [
 {id:'glass',name:'Glasspetal colony',x:169,z:-125,flower:12,honey:140,seeds:6,seconds:240,risk:1,color:0xe5aece,description:'A sheltered garden start. Nearby hibiscus feeds your little pioneers.'},
 {id:'fen',name:'Firefly colony',x:166,z:151,flower:14,honey:170,seeds:8,seconds:280,risk:1.15,color:0xb8c5ed,description:'Rich wetland flowers, hungry frogs and long rainy nights.'},
 {id:'bay',name:'Bramble colony',x:-166,z:151,flower:16,honey:190,seeds:9,seconds:310,risk:1.3,color:0xeac18b,description:'A sweet berry coast. Thorny supply paths and persistent wasps.'},
 {id:'cloud',name:'Cloudbell colony',x:-164,z:-169,flower:18,honey:220,seeds:10,seconds:340,risk:1.45,color:0xb3d7da,description:'Beautiful highland blooms. Cold winds make every delivery count.'},
];
export const emptySettlement=()=>({phase:'empty',food:0,health:0,age:0,deliveries:0,raid:0,forage:0,surplus:0,production:0,rewarded:false});
export const freshColonies=()=>({focus:-1,sites:COLONY_SITES.map(emptySettlement)});
const exact=(v,keys)=>!!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k));
const num=(n,min,max)=>Number.isFinite(n)&&n>=min&&n<=max;
export function validColonies(c){return exact(c,['focus','sites'])&&Number.isInteger(c.focus)&&num(c.focus,-1,3)&&Array.isArray(c.sites)&&c.sites.length===4&&c.sites.every((p,i)=>
 exact(p,Object.keys(emptySettlement()))&&['empty','settling','established','evacuated'].includes(p.phase)&&num(p.food,0,100)&&num(p.health,0,100)&&num(p.age,0,COLONY_SITES[i].seconds)&&Number.isInteger(p.deliveries)&&num(p.deliveries,0,3)&&num(p.raid,0,110)&&num(p.forage,0,25)&&Number.isInteger(p.surplus)&&num(p.surplus,0,40)&&num(p.production,0,12)&&typeof p.rewarded==='boolean'
 &&(!['empty','evacuated'].includes(p.phase)||['food','health','age','deliveries','raid','forage','surplus','production'].every(k=>p[k]===0))
 &&(p.phase!=='empty'||!p.rewarded)&&(p.phase!=='settling'||p.health>0&&p.raid>0&&p.surplus===0&&p.production===0)
 &&(p.phase!=='established'||p.rewarded&&p.age===COLONY_SITES[i].seconds&&p.deliveries===3&&p.food===100&&p.health===100&&p.raid===0));}
