import {xpLevel,xpFloor,XP_CAP,XP_LEVEL_CAP,unspentPoints} from './progress.js';
export {xpLevel,xpFloor,XP_CAP,XP_LEVEL_CAP,unspentPoints};
export const TREES=[
 {id:'charm',name:'Bard of the Forecourt',icon:'♡',line:'The real treasure was the customer data we remembered along the way.'},
 {id:'pressure',name:'Necromancer of Urgency',icon:'☄',line:'Raise imaginary buyers from the dead. Your target demands a sacrifice.'},
 {id:'paperwork',name:'Wizard of Small Print',icon:'▤',line:'Your spellbook is a service history. Gary cannot read either.'}
];
// Index order is part of save profile 9. Existing cash upgrades remain separate.
export const TALENTS=[
 {id:'handshake',tree:0,name:'Legendary Handshake',icon:'✧',max:3,flavour:'A firm grip. An entirely optional release.',effect:r=>`+${r*2} commitment when greeting a buyer.`},
 {id:'questions',tree:0,name:'Speed Dating the Budget',icon:'?',max:3,flavour:'Discover hopes, dreams and credit limits before the coffee cools.',effect:r=>`Discovery questions take ${r} fewer minutes (minimum 2).`},
 {id:'rapport',tree:0,name:'Weaponised Small Talk',icon:'☏',max:3,flavour:'You also have a cousin. Several, if necessary.',effect:r=>`Listening, jokes and giving space gain +${r*2} commitment.`},
 {id:'empathy',tree:0,name:'Mass Empathy',icon:'♡',max:1,flavour:'Feel their feelings. Then remember where the signature goes.',effect:()=>'+12 commitment and reveal all three needs. Once per shift; 4 minutes.',ability:true},
 {id:'urgency',tree:1,name:'FOMO Aura',icon:'◷',max:3,flavour:'Nearby shoppers feel their rational thinking expire.',effect:r=>`Push, hype, scarcity and assumptive closes gain +${r*2} commitment.`},
 {id:'fern',tree:1,name:'Summon Middle Management',icon:'♧',max:3,flavour:'The fern has been promoted. Its salary remains photosynthesis.',effect:r=>`Manager performances are ${r*4} percentage points less likely to expose you (minimum 5%).`},
 {id:'margin',tree:1,name:'Loot the Glovebox',icon:'✦',max:3,flavour:'Every optional extra is a tiny treasure chest with terms attached.',effect:r=>`Paid extras add $${r*25} commission. Free committee gifts earn none.`},
 {id:'phantom',tree:1,name:'Raise Imaginary Buyer',icon:'☄',max:1,flavour:'He is on his way. He has always been on his way.',effect:()=>'+20 for a real deadline/status motive; sceptics or repeat tricks lose 12. Adds scarcity risk. Once per shift; 4 minutes.',ability:true},
 {id:'facts',tree:2,name:'Critical Fact',icon:'▤',max:3,flavour:'A devastating strike with a properly maintained logbook.',effect:r=>`Needs, numbers and evidence gain +${r*2} commitment.`},
 {id:'wheels',tree:2,name:'Test Drive Paladin',icon:'↗',max:3,flavour:'Your sacred mount has cupholders and an outstanding recall.',effect:r=>`Each successful test-drive stop gains +${r} commitment.`},
 {id:'discounts',tree:2,name:'Coupon Alchemy',icon:'%',max:3,flavour:'Transmute a smaller commission into a slightly less small commission.',effect:r=>`A $1,800 customer discount costs you $${260-r*40} commission instead of $260.`},
 {id:'audit',tree:2,name:'Power Word: Evidence',icon:'⚑',max:1,flavour:'The specification is mightier than the laminated adjective.',effect:()=>'+18 if the car meets their real minimum; otherwise −12. Records the evidence. Once per shift; 4 minutes.',ability:true}
];
export const rankOf=(s,id)=>s?.rpg?.ranks[TALENTS.findIndex(t=>t.id===id)]||0;
export const treePoints=(s,tree)=>s.rpg.ranks.slice(tree*4,tree*4+3).reduce((a,b)=>a+b,0);
export function levelInfo(s){const xp=s?.rpg?.xp||0,level=xpLevel(xp),floor=xpFloor(level),next=level<XP_LEVEL_CAP?xpFloor(level+1):floor;return {xp,level,points:s?.rpg?unspentPoints(s.rpg):0,current:xp-floor,needed:next-floor,fraction:level===XP_LEVEL_CAP?1:(xp-floor)/(next-floor),title:['Probationary Loot Goblin','Junior Deal Caster','Certified Margin Mage','Assistant Regional Demigod','Lord of the Small Print'][Math.min(4,Math.floor((level-1)/4))]};}
export const trainingAllowed=s=>!!s?.rpg&&!s.dialog&&['playing','report'].includes(s.status);
export function talentLock(s,id){const i=TALENTS.findIndex(t=>t.id===id),t=TALENTS[i];if(!t||!s?.rpg)return 'Start a career first';if(!trainingAllowed(s))return 'Finish this conversation first';if(s.rpg.ranks[i]>=t.max)return 'Max rank';if(t.ability&&treePoints(s,t.tree)<4)return 'Invest 4 points above to unlock';if(unspentPoints(s.rpg)<1)return 'Earn another level for a point';return '';}
export function learnTalent(s,id){if(talentLock(s,id))return false;s.rpg.ranks[TALENTS.findIndex(t=>t.id===id)]++;return true;}
export const canRespec=s=>trainingAllowed(s)&&s.status==='report'&&s.wallet>=250&&s.rpg.ranks.some(Boolean)&&!(s.rpg.ranks[9]>0&&s.dialog?.drive);
export function respec(s){if(!canRespec(s))return false;s.wallet-=250;s.rpg.ranks.fill(0);return true;}
export function gainXp(s,amount){if(!s.rpg)return {amount:0,levels:0};const before=s.rpg.xp,old=xpLevel(before);s.rpg.xp=Math.min(XP_CAP,before+amount);return {amount:s.rpg.xp-before,levels:xpLevel(s.rpg.xp)-old};}
export const talentGreeting=s=>rankOf(s,'handshake')*2;
export function talentChoice(s,stage,id){if(!['greet','pitch','objection','close'].includes(stage))return 0;return (['listen','joke','space'].includes(id)?rankOf(s,'rapport')*2:0)+(['push','hype','scarcity','assume'].includes(id)?rankOf(s,'urgency')*2:0)+(['needs','numbers','proof'].includes(id)?rankOf(s,'facts')*2:0);}
export const talentDrive=(s,amount)=>amount>0?rankOf(s,'wheels'):0;
export const managerRisk=(s,d,id,base)=>Math.max(5,base-rankOf(s,'fern')*4);
export const discoveryCost=(s,key,cost)=>['use','constraint','trigger'].includes(key)?Math.max(2,cost-rankOf(s,'questions')):cost;
export const extraMargin=(s,paid)=>paid?rankOf(s,'margin')*25:0;
export const discountCost=s=>260-rankOf(s,'discounts')*40;
