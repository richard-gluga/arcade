import {salesperson} from './characters.js';
import {standings} from './core.js';
import {cash} from './content.js';

// Appearance is derived from durable career achievements, never spendable cash or
// account bests. Existing saves acquire their earned look without a migration.
export const HAPPINESS=42;
export const LIFESTYLES=[
 {id:'starter',name:'The starter package',earned:0,sales:0,awards:0,
  outfit:'Borrowed confidence blazer',jacket:'#da955b',tie:'#9a493a',trim:'#ede2bd',shoes:'#334d48',
  car:'Bean Survivor',carColor:'#aaa68a',carStyle:0,home:'The studio with potential',
  bar:'The Balloon Payment',barActivity:'Happy-hour networking',homeActivity:'TV dinner & group chat',
  object:'A sofa that is also most of the apartment.',desire:'A better car would definitely fix this.',
  barOpening:'You split a bowl of peanuts four ways. Gary asks if the fourth way can be financed.',
  homeOpening:'The microwave rotates your dinner. The sofa rotates between “seating” and “bed.” Both are considered amenities.',
  barEnding:'You check the whiteboard on your phone. Deb suggests checking whether you are having a nice evening. You ask where that leaderboard is.',
  homeEnding:'You browse luxury apartments. The listing says “room to grow.” So did the blazer. Happiness: still 42/100.'},
 {id:'comfortable',name:'Business casual debt',earned:3000,sales:4,awards:1,
  outfit:'Actually-your-own navy suit',jacket:'#4e6e92',tie:'#cf8960',trim:'#e6d7b8',shoes:'#423d39',
  car:'Bean Sprout · nearly new',carColor:'#7facc0',carStyle:0,home:'A flat with a separate bedroom',
  bar:'The Balloon Payment · premium booth',barActivity:'Networking karaoke',homeActivity:'Premium meal-box unboxing',
  object:'A second room. The same person in both.',desire:'A sports car would definitely fix this.',
  barOpening:'You book the premium booth and sing “My Way” at networking karaoke. Chad calls it a sales funnel with a backing track. Your suit now belongs to you. The confidence is still leased.',
  homeOpening:'Your meal box arrives in recyclable insulation worth more than yesterday’s dinner. You eat it in a separate bedroom, because having two rooms demands a tour.',
  barEnding:'The booth costs extra because it is farther from the toilets. You feel exactly the same, but from a better location. Happiness: still 42/100.',
  homeEnding:'You move from the living room to the bedroom. Same thoughts. Different room. You rate the meal box five stars because the cardboard was reassuring. Happiness: still 42/100.'},
 {id:'executive',name:'Executive emptiness',earned:12000,sales:15,awards:1,
  outfit:'Tailored teal suit & statement watch',jacket:'#317b79',tie:'#dcbb70',trim:'#e6cb8b',shoes:'#1d3839',
  car:'Ego GT · commission edition',carColor:'#ce6f58',carStyle:3,home:'A loft with an opinionated espresso machine',
  bar:'The Equity Lounge',barActivity:'Rooftop cocktails & personal branding',homeActivity:'Wine pairing for one',
  object:'A television large enough to advertise larger televisions.',desire:'A penthouse would definitely fix this.',
  barOpening:'The rooftop cocktail contains one giant ice cube and a backstory. You photograph your watch beside it. Deb asks if the drink is nice. You have not checked.',
  homeOpening:'The espresso machine has an app. The television has an app. You have three apps for making friends and no plans tonight. You pair a supermarket lasagne with a wine that has a family crest.',
  barEnding:'Your post gets twelve likes. You refresh it twelve times. Chad says this is compounding interest. Happiness: still 42/100.',
  homeEnding:'Your television is now wider than your social circle. You watch a man explain why your watch is the wrong watch. Happiness: still 42/100.'},
 {id:'platinum',name:'The platinum plateau',earned:35000,sales:35,awards:2,
  outfit:'Plum bespoke suit & gold cufflinks',jacket:'#72576e',tie:'#dfc58b',trim:'#e6c473',shoes:'#252d36',
  car:'Velvet Royale · executive lease',carColor:'#6e6389',carStyle:5,home:'The skyline apartment',
  bar:'The Inner Circle',barActivity:'Members-only networking dinner',homeActivity:'A tasting menu delivered in six boxes',
  object:'Floor-to-ceiling windows. Wall-to-wall comparison.',desire:'A yacht would definitely fix this.',
  barOpening:'The members’ club checks your name, your jacket and whether you look expensive enough to ignore. You order bottle service. Gary asks if the bottle can provide after-sales support.',
  homeOpening:'Six tasting courses arrive in six separate boxes. You arrange them beside the skyline view. The property brochure promised an elevated lifestyle. Technically, you are on floor twenty-eight.',
  barEnding:'You pay for exclusivity and spend the evening hoping someone notices you are there. The group chat is the same four salespeople. Happiness: still 42/100.',
  homeEnding:'You ask the smart blinds for privacy. Nobody was looking. The view is magnificent. You spend dinner checking another man’s commission figures. Happiness: still 42/100.'},
 {id:'peak',name:'Peak consumption',earned:75000,sales:70,awards:3,
  outfit:'Ivory dinner jacket & unnecessary gold',jacket:'#eee4c9',tie:'#263e44',trim:'#d9b34c',shoes:'#2d3036',
  car:'Ego GT · Nobody Asked edition',carColor:'#e4c67b',carStyle:3,home:'The penthouse with the decorative pool',
  bar:'The Liquid Asset',barActivity:'Private yacht-club launch party',homeActivity:'Private chef. Public loneliness.',
  object:'An infinity pool. A surprisingly finite amount of enthusiasm.',desire:'A bigger yacht would definitely fix this.',
  barOpening:'You host a launch party on a yacht called The Liquid Asset. The guest list is still Chad, Deb and Gary. Gary wants to know whether the ocean comes with the premium air package.',
  homeOpening:'Your private chef presents a single pea on a plate the size of a satellite dish. You photograph it from three angles. The penthouse pool reflects the skyline. You reflect on the Wi-Fi password.',
  barEnding:'The yacht has six bedrooms and everyone wants to go home. You check a brochure for a larger yacht. This one may have been insufficiently large to create a personality. Happiness: still 42/100.',
  homeEnding:'The chef asks whether you enjoyed dinner. You ask whether anyone else ordered a more expensive one. Your infinity pool has reached the end of its emotional range. Happiness: still 42/100.'}
];
export function lifestyleFor(s){
 const earned=s?.totalEarned||0,sales=s?.totalSales||0,awards=s?.awards||0;
 const tier=LIFESTYLES.findLastIndex(l=>earned>=l.earned&&(sales>=l.sales||awards>=l.awards));
 const index=Math.max(0,tier),position=s?standings(s).findIndex(r=>r.id==='you')+1:4;
 return {...LIFESTYLES[index],...(s?.persona>=0?{persona:s.persona,skin:salesperson(s).skin,hair:salesperson(s).hair,...(index===0?{jacket:salesperson(s).color,tie:salesperson(s).dark}:{})}:{}),tier:index,next:LIFESTYLES[index+1]||null,position,leader:!!s?.monthSales&&position===1,happiness:HAPPINESS};
}
export function lifestyleRequirement(l){return l.earned?`${cash(l.earned)} career earnings and either ${l.sales} career sales or ${l.awards} monthly award${l.awards===1?'':'s'}`:'Your first lanyard is complimentary.';}
export function lifestyleAtDawn(s){
 return lifestyleFor({...s,totalEarned:Math.max(0,s.totalEarned-s.daily.earned-(s.lastReport?.monthWon&&s.status==='report'?1500:0)),totalSales:Math.max(0,s.totalSales-s.daily.sales),awards:Math.max(0,s.awards-(s.lastReport?.monthWon&&s.status==='report'?1:0))});
}
export const lifestyleProgress=s=>{
 const l=lifestyleFor(s),n=l.next;
 return {look:l,earnings:n?Math.min(100,s.totalEarned/n.earned*100):100,proof:n?Math.min(100,Math.max(s.totalSales/n.sales,s.awards/n.awards)*100):100};
};
