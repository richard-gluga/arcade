// Career identities are fixed choices, not account names or purchasable upgrades.
export const SALESPEOPLE = [
 {id:0,name:'Vic Voss',short:'Vic',title:'The Velvet Shark',pronouns:'he / him',color:'#bd794a',dark:'#714735',skin:'#d8a17b',hair:'#48372f',style:'slick',accessory:'watch',
  quote:'“I don’t sell cars. I interrupt objections.”',
  bio:'A handshake like a binding contract. His divorce had optional extras.',
  strength:'Pressure pitches gain +9 commitment.',weakness:'Listening, needs, numbers and proof lose 6 commitment from their usual effect.',
  tip:'Go big on theatre. The consequences still come with receipts.'},
 {id:1,name:'Maya Patel',short:'Maya',title:'The Fine-Print Assassin',pronouns:'she / her',color:'#468d83',dark:'#285f5c',skin:'#b67f5e',hair:'#292f32',style:'bun',accessory:'glasses',
  quote:'“The terms are clear. That’s what frightens management.”',
  bio:'Can smell an undisclosed fee through three laminated brochures. Gary calls it a hostile superpower.',
  strength:'Listening, needs, numbers and proof gain +9 commitment.',weakness:'Pressure pitches lose 8 commitment from their usual effect.',
  tip:'Match the car, then bury them in reassuringly accurate facts.'},
 {id:2,name:'Jules Sterling',short:'Jules',title:'The Luxury Whisperer',pronouns:'she / her',color:'#ab79a1',dark:'#684d74',skin:'#efc3a1',hair:'#8c493f',style:'bob',accessory:'earrings',
  quote:'“Your neighbours deserve to feel this inadequate.”',
  bio:'Once called a cupholder “an intimate beverage salon”. The buyer ordered two.',
  strength:'Weekend heroes and corner-office buyers start +14 commitment warmer.',weakness:'First-time buyers and deal detectives start 10 commitment colder.',
  tip:'Work the premium wing. Some budgets are allergic to you.'},
 {id:3,name:'Theo Bennett',short:'Theo',title:'The Torque Therapist',pronouns:'he / him',color:'#668ab2',dark:'#354f71',skin:'#9b694c',hair:'#34302d',style:'curls',accessory:'beard',
  quote:'“Hear that? That’s a healthy engine. Unlike my pension.”',
  bio:'Actually knows what is under the bonnet. HR is investigating whether that counts as a sales tactic.',
  strength:'Each positive test-drive stop gains +5 extra commitment.',weakness:'Pitching any paid extra loses another 8 commitment.',
  tip:'Let the car do the talking. It has fewer awkward silences.'},
 {id:4,name:'Frankie Flores',short:'Frankie',title:'The Commission Comet',pronouns:'she / her',color:'#cf6c54',dark:'#7e403d',skin:'#c8906b',hair:'#352e38',style:'pony',accessory:'sneakers',
  quote:'“I can do small talk. How small are we talking?”',
  bio:'Has a personal best for crossing the showroom. Has never finished asking someone how they are.',
  strength:'Walk 25% faster, including click-to-walk and the phone stick.',weakness:'Every customer starts 7 commitment colder after your rushed hello.',
  tip:'Beat Chad to the prospect, then recover from the handshake.'},
 {id:5,name:'Sam Okafor',short:'Sam',title:'The Referral Magnet',pronouns:'he / him',color:'#b39b56',dark:'#67633d',skin:'#80523c',hair:'#332c2c',style:'bald',accessory:'beard',
  quote:'“You’re practically family. Please stop asking for lifts.”',
  bio:'Remembers every birthday, dog and finance term. His contact list needs its own postcode.',
  strength:'Listening and jokes gain +8; returning leads and referrals arrive +12 warmer.',weakness:'Earn 10% less base car commission. Extras and bonuses pay normally.',
  tip:'Build repeat business. Friendship is a volume strategy.'},
];
const LEGACY={id:-1,name:'Original closer',short:'You',title:'The original questionable hire',color:'#da955b',dark:'#785346',skin:'#cc9471',hair:'#614638',style:'slick',accessory:'',strength:'Your existing career keeps its original sales balance.',weakness:'No character modifiers. Choose a new persona when starting a new career.'};
export const salesperson=s=>SALESPEOPLE[s?.persona]||LEGACY;
export const validPersona=id=>Number.isInteger(id)&&id>=0&&id<SALESPEOPLE.length;
export const walkingMultiplier=s=>s?.persona===4?1.25:1;
export const baseCarCommission=(s,car)=>Math.round(car.commission*(s?.persona===5?.9:1));
const pressure=new Set(['push','mirror','hype','payment','guilt','manager','scarcity','assume']);
const evidence=new Set(['listen','needs','numbers','proof']);
export function choiceTrait(s,stage,id){
 if(!['greet','pitch','objection','extras','close'].includes(stage))return 0;
 if(s?.persona===0)return pressure.has(id)?9:evidence.has(id)?-6:0;
 if(s?.persona===1)return evidence.has(id)?9:pressure.has(id)?-8:0;
 if(s?.persona===3)return stage==='extras'&&id!=='none'?-8:0;
 if(s?.persona===5)return stage==='greet'&&['listen','joke'].includes(id)?8:0;
 return 0;
}
export const driveTrait=(s,amount)=>s?.persona===3&&amount>0?5:0;
export function greetingTrait(s,c){
 if(s?.persona===2)return [2,4].includes(c.type)?14:[0,6].includes(c.type)?-10:0;
 if(s?.persona===4)return -7;
 if(s?.persona===5&&(c.visits>0||c.memory?.reason==='honest'))return 12;
 return 0;
}
