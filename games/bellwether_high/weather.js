import {ZONES} from './saga-content.js';
// Seeded forecasts and encounters: opening a menu or reloading never rerolls a day.
export const CONDITIONS={
 sun:{name:'Clear skies',icon:'sun',note:'A good day to wander. Clear evenings reveal the stars.'},
 overcast:{name:'Cloud cover',icon:'overcast',note:'Soft light, enormous clouds, absolutely no urgency.'},
 rain:{name:'Rain showers',icon:'rain',note:'Waters the garden. Outdoors: a little extra mood loss. Rain improves fishing rewards.'},
 storm:{name:'Thunderstorm',icon:'storm',note:'Waters the garden. Outdoors: a little extra energy and mood loss. Buildings offer shelter.'},
 fog:{name:'Morning mist',icon:'fog',note:'Mist softens the view. Paths and your map still work normally.'},
 wind:{name:'Blustery winds',icon:'wind',note:'Flying leaves, ambitious paperwork. Outdoors: a little extra energy use.'},
 heat:{name:'Hot sunshine',icon:'heat',note:'Outdoors: hunger drains a little faster. Pack lunch or find some shade indoors.'},
 snow:{name:'Snow flurries',icon:'snow',note:'Waters the garden. Outdoors: a little extra energy use. Excellent snow-goose conditions.'}
};
export function hash(seed,day,salt=0){let n=(seed^Math.imul(day,0x45d9f3b)^Math.imul(salt+1,0x27d4eb2d))>>>0;n=Math.imul(n^(n>>>16),0x7feb352d);n=Math.imul(n^(n>>>15),0x846ca68b);return(n^(n>>>16))>>>0;}
export const phase=minute=>minute<720?0:minute<1080?1:2;
const TABLES=[['sun','sun','overcast','rain','rain','wind','fog','storm'],['sun','sun','sun','heat','heat','overcast','wind','storm'],['sun','overcast','overcast','rain','wind','wind','fog','storm'],['sun','overcast','snow','snow','snow','wind','fog','rain']];
export function weatherAt(s,day=s.day,period=phase(s.minute)){
 if(day===1)return 'sun';
 // A regular clear evening keeps astronomy and exploration attainable.
 if(period===2&&day%4===0)return 'sun';
 const seed=s.atmosphere?.seed??481516,season=Math.floor((day-1)/28)%4,table=TABLES[season];
 const front=hash(seed,day,11)%3===0?0:period;
 let type=table[hash(seed,day,20+front)%table.length];
 if(type==='fog'&&period>0)type='overcast';
 if(type==='heat'&&period===2)type='sun';
 return type;
}
export const weather=s=>weatherAt(s);
export const wet=type=>['rain','storm','snow'].includes(type);
export const watersGarden=s=>[0,1,2].some(p=>wet(weatherAt(s,s.day,p)));
export const forecast=(s,day=s.day)=>[0,1,2].map(p=>({period:['Morning','Afternoon','Evening'][p],type:weatherAt(s,day,p)}));
export const rainbow=s=>s.minute>=720&&s.minute<1140&&weather(s)==='sun'&&wet(weatherAt(s,s.day,phase(s.minute)-1));
export const meteors=s=>s.minute>=1200&&weather(s)==='sun'&&hash(s.atmosphere?.seed??481516,s.day,91)%4===0;
export function outdoorRates(s){if(s.room&&!ZONES[s.room]?.outdoor||s.atmosphere?.kit)return{energy:0,hunger:0,mood:0};const type=weather(s);return{energy:['snow','wind','storm'].includes(type)?.012:0,hunger:type==='heat'?.018:0,mood:['rain','storm'].includes(type)?.015:0};}

const option=(label,time,energy,rewards,text,extra={})=>({label,time,energy,rewards,text,...extra});
export const SURPRISES={
 umbrellas:{name:'The umbrella union',place:'hall',intro:'A rain-soaked umbrella stand has become a student-run lending library. Its constitution is mostly drawings of ducks.',options:[option('Help repair the loan umbrellas',25,4,{merit:18,knowledge:2},'Three umbrellas rescued. The duck constitution gains an appendix.'),option('Join the doorway tea circle',15,0,{mood:15,energy:6},'Someone calls it a symposium. It is mostly biscuits.')]},
 kite:{name:'An extremely unofficial kite club',place:'field',intro:'A kite shaped like a report card is trying to leave the education system.',options:[option('Chase down the runaway kite',20,5,{fitness:3,merit:15},'You catch it. Your legs remain convinced they can fly.',{boost:true}),option('Sketch its dramatic escape',20,2,{creativity:4,mood:12},'Your drawing is titled “B minus, ascending.”')]},
 snow:{name:'Build-a-principal workshop',place:'quad',intro:'The snow-goose sculpture is missing a tie. Several students insist this makes it unqualified.',options:[option('Give the snow principal a makeover',25,5,{creativity:4,merit:18},'A twig tie. A leaf badge. A leadership style everyone can respect.'),option('Start a tiny snow sculpture gallery',20,3,{mood:18,fitness:2},'Your miniature school has better heating. Metaphorically.')]},
 ice:{name:'The great ice-pop rescue',place:'cafe',intro:'The café freezer has chosen a hot day to become a cupboard. The ice pops need heroes.',options:[option('Help deliver the melting treats',25,4,{cash:12,merit:12},'Every ice pop reaches a student. Your sleeves take one for the team.'),option('Buy a rescue ice pop · $3',10,0,{hunger:15,mood:16},'You salute the freezer. It hums apologetically.',{cash:3})]},
 bookcart:{name:'The book-cart avalanche',place:'library',intro:'A wheel has escaped the returns cart. The books have organised themselves by how far they bounced.',options:[option('Help rebuild the world’s smallest library',25,3,{knowledge:4,merit:18},'You sort everything except one book labelled “miscellaneous feelings”.'),option('Read a rescued comic together',15,0,{mood:15,creativity:2},'The librarian insists that laughter counts as literary criticism.')]},
 papers:{name:'Homework takes flight',place:'quad',intro:'A stack of worksheets is migrating south. Nobody has told it that maths is compulsory.',options:[option('Round up the escaped worksheets',20,4,{fitness:2,merit:18},'You return almost every sheet. Question seven is living its dream.'),option('Turn the spare copies into paper birds',20,2,{creativity:4,mood:12},'The flock receives full marks for aerodynamics.')]},
 cat:{name:'A very small campus inspector',place:'conservatory',intro:'A cat has taken over the glasshouse. It is inspecting the plants by sitting on their labels.',options:[option('Help the gardener find its owner',25,2,{merit:20,knowledge:2},'The owner is three metres away. The cat had simply resigned.'),option('Sit quietly with the inspector',20,0,{energy:12,mood:18},'You pass inspection. The official report is a purr.')]},
 swap:{name:'The ten-minute swap shop',place:'garden',intro:'A pop-up stall offers seeds for tea. Economics has rarely smelled this nice.',options:[option('Trade one tea for three seeds',10,0,{merit:8},'The stallholder thanks you with a deeply unnecessary receipt.',{item:'tea',give:'seeds',amount:3}),option('Help label the mystery seedlings',20,3,{knowledge:3,merit:15},'You rename “probably salad” to “an adventure”.')]},
 radio:{name:'You are accidentally on air',place:'studio',intro:'The student radio guest has vanished. The microphone is live. The emergency playlist is one kazoo solo.',options:[option('Improvise a campus weather report',20,3,{creativity:4,merit:20},'“A 90% chance of homework, with scattered excuses.” Instant classic.'),option('Run the sound desk',20,2,{knowledge:3,merit:15},'You fade out the kazoo. The whole campus owes you.')]},
 goose:{name:'The goose has a hall pass',place:'park',intro:'The goose has stolen a blank permission slip and now considers itself authorised for everything.',options:[option('Organise a dignified goose escort',20,4,{fitness:3,merit:15},'The goose marches home. You discover a surprisingly brisk walking pace.',{boost:true}),option('Draw its official portrait',20,2,{creativity:4,mood:15},'It refuses to smile. A strong administrative presence.')]},
 lantern:{name:'A tiny lantern rehearsal',place:'theatre',intro:'The theatre crew is testing paper lanterns. One looks exactly like a worried potato.',options:[option('Help paint the lanterns',25,3,{creativity:4,merit:18},'The potato now looks optimistic. That is what art is for.'),option('Stay for the impromptu rehearsal',20,0,{energy:8,mood:18},'Four students, six lanterns, one surprisingly lovely evening.')]},
 blackout:{name:'A brief electrical personality crisis',place:'arcade',intro:'One arcade cabinet has gone dark. The owner announces an emergency tournament of rock-paper-scissors.',options:[option('Help diagnose the loose cable',25,3,{knowledge:4,cash:10},'The machine returns. Its high score still says “DAD”.'),option('Enter the analog championship',20,2,{mood:18,merit:12},'You place third. There were two entrants. The goose appealed.')]}
};
const COMMON=['bookcart','papers','cat','swap','radio','goose','lantern','blackout'];
export function encounters(s){
 const seed=s.atmosphere.seed;
 return [630,990].flatMap((start,slot)=>{
  if(s.day===1||hash(seed,s.day,40+slot)%5===0)return[];
  const type=weatherAt(s,s.day,slot),special=({rain:'umbrellas',storm:'umbrellas',wind:'kite',snow:'snow',heat:'ice'})[type];
  const id=special&&hash(seed,s.day,60+slot)%2===0?special:COMMON[(hash(seed,s.day,50)%COMMON.length+slot*3)%COMMON.length];
  const choice=s.atmosphere.day===s.day?s.atmosphere.choices[slot]:0;
  return[{...SURPRISES[id],id,slot,start,end:1350,choice}];
 });
}
export const available=s=>encounters(s).filter(e=>s.minute>=e.start&&s.minute<=e.end&&!e.choice);
export function rollDay(s){if(s.atmosphere.day===s.day)return;Object.assign(s.atmosphere,{day:s.day,announced:0,choices:[0,0],boostUntil:0});}
export function updateNotices(s){rollDay(s);const due=encounters(s).filter(e=>s.minute>=e.start&&!(s.atmosphere.announced&(1<<e.slot)));if(!due.length)return null;for(const e of due)s.atmosphere.announced|=1<<e.slot;return due.find(e=>s.minute<=e.end&&!e.choice)||null;}
