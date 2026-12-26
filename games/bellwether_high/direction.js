// Recommendations are derived from the real story. Reading or following one never pays a reward.
import {CAST,ITEMS,PROJECTS,EVENTS} from './content.js';
import {date,clock,nextLesson,projectProgress,readyProject,request,totals} from './core.js';
import * as school from './campus.js';
import * as city from './leisure.js';
import * as saga from './saga.js';
import * as field from './exploration.js';
import * as curios from './curios.js';
import {available} from './weather.js';
import {place} from './world.js';

const task=(key,title,text,action,id='',label='Show me the way',group='next')=>({key,title,text,action,id,label,group});
const route=(key,title,text,id,group)=>task(key,title,text,'route',id,'Show me the way',group);
const menu=(key,title,text,id,group)=>task(key,title,text,'open',id,'See the details',group);
export const progressRatio=(s,p)=>projectProgress(s,p).reduce((n,t)=>n+Math.min(1,t.value/t.target),0)/Object.keys(p.targets).length;
function projectStepBase(s,p){
 if(readyProject(s,p))return task('project:'+p.id,p.name,`Ready to finish: +${p.merit} spirit${p.reward?` and $${p.reward}`:''}${p.cost?` · spends $${p.cost}`:''}.`,'project',p.id,'Finish project','project');
 const remaining=projectProgress(s,p).filter(t=>t.value<t.target),t=remaining[0];if(!t)return null;
 const why=`For “${p.name}”: ${Math.floor(t.value)}/${t.target} ${t.key}. `,key='project:'+p.id;
 if(['met','friends'].includes(t.key)){
  const candidates=s.friends.filter(f=>f.points<(t.key==='met'?1:40)),f=candidates.find(f=>f.talked!==s.day)||candidates[0],n=CAST.find(n=>n.id===f?.id);
  return task(key,`Get to know ${n?.name||'a classmate'}`,why+(f?.talked===s.day?'Today’s chat is done. A favourite gift or an after-school hangout helps; tomorrow’s hello is free.':'A free daily hello adds 10 friendship. At 20 you can invite companions; 40 counts as a friend.'),'find-friend',f?.id||'maya','Find classmate','project');
 }
 if(t.key==='classes'){
  const l=nextLesson(s);return l?route(key,`Make time for ${l.subject}`,why+`Arrive by ${clock(l.end)} at ${place(l.room).name}. Wrong answers still count.`,l.room,'project'):route(key,'Catch up on a lesson',why+'Lessons return on the next weekday. Missing today costs no progress; try another goal while you wait.','hall','project');
 }
 if(t.key==='harvests'){
  if(!s.inventory.seeds&&!s.plots.some(p=>p.planted))return route(key,'Start a new planting',why+(s.cash>=4?'Bits & Bobs sells seeds for $4. Harvests return a seed, so you can keep growing.':'Earn $10 doing dishes at home, then buy a $4 seed packet. Harvests return a seed.'),s.cash>=4?'shop':'home','project');
  const ripe=s.plots.some(p=>p.planted&&p.growth>=3),dry=s.plots.some(p=>p.planted&&p.growth<3&&p.watered!==s.day);
  return route(key,ripe?'Your radishes are ready':dry?'Give the garden a drink':'Grow your next harvest',why+(ripe?'Harvesting also saves a seed for replanting.':dry?'Three watered nights grow a radish. A missed watering only delays it.':s.plots.some(p=>!p.planted)&&s.inventory.seeds?'Plant another plot. Harvested plants return a seed.':'The garden is growing. Try a different goal today; crops never wither.'),'garden','project');
 }
 if(t.key==='cash'){
  if(!s.daily.includes('shift')&&s.minute>=600&&s.minute<=1230)return route(key,'A shift toward something bigger',why+'The café pays $24 per shift. Serving customers in the café minigame also earns tips.','cafe','project');
  if(!s.daily.includes('chore'))return route(key,'A little pocket money at home',why+'Doing dishes takes 30 minutes, costs 8 energy and pays $10.','home','project');
  if(['fish','radish','flower'].some(id=>s.inventory[id]))return route(key,'Your bag can fund the next step',why+'Sell a fish ($12), radish ($9) or flower ($8) at Bits & Bobs.','shop','project');
  return route(key,'Catch something for your savings',why+'Canal fishing costs 30 minutes and 4 energy. Sell a successful catch for $12; rain can bring two fish.','canal','project');
 }
 if(t.key==='projects')return task(key,'Finish a smaller project first',why+'Ready projects pay immediately. Pick a nearly finished project below.','planner-tab','projects','Choose a project','project');
 const destinations={knowledge:'library',creativity:'studio',fitness:'gym',labs:'lab',research:'library',rehearsals:'studio',baskets:'gym',shifts:'cafe',chores:'home',fish:'canal'};
 const details={knowledge:'Study for +6 knowledge, or take a lesson for up to +8.',creativity:'Make art for +7 creativity, or play a band rehearsal.',fitness:'Train for +7 fitness, or play basketball.',labs:'Help with the robot, take science, or play the lab puzzle. All count.',research:'Use “Research the goose story” at the library.',rehearsals:'A band rehearsal or the rhythm minigame both count.',baskets:'Score a timed basket, or finish basketball practice at 40% or better.',shifts:s.daily.includes('shift')?'Today’s shift is complete. Try another project until tomorrow.':'One café shift daily, from 10 am–8:30 pm.',chores:s.daily.includes('chore')?'Today’s dishes are done. Try another goal until tomorrow.':'Do the dishes at home; they also pay $10.',fish:'Fish beside the canal. Rain brings a bonus fish on success.'};
 return route(key,`Next: ${t.key}`,why+details[t.key],destinations[t.key]||'board','project');
}

export function projectStep(s,p){
 const t=projectStepBase(s,p);if(!t)return null;
 const key=projectProgress(s,p).find(t=>t.value<t.target)?.key;
 t.waiting=key==='classes'&&!nextLesson(s)||key==='shifts'&&(s.daily.includes('shift')||s.minute<600||s.minute>1230)||key==='chores'&&s.daily.includes('chore')||key==='harvests'&&s.plots.some(p=>p.planted)&&!s.plots.some(p=>p.planted&&(p.growth>=3||p.watered!==s.day)||!p.planted&&s.inventory.seeds>0);
 return t;
}

export function commitments(s){
 const list=[];
 for(const q of s.school.stories.filter(q=>q.step===1&&q.promise==='waiting')){const a=school.ADVENTURES[q.id];list.push(route('promise:'+q.id,`Your promise to ${CAST.find(n=>n.id===q.id).name}`,`${a.task} After 3 pm at ${place(a.place).name}; ${q.due===s.day?'due today':`due in ${Math.max(0,q.due-s.day)} days`}. Missing it can be repaired.`,a.place,'commitment'));}
 const v=s.saga.social.invite;
 if([1,2,4].includes(v.status))list.push(task('invite','An afternoon with a friend',v.status===4?'An apology reopens the conversation. No friendship is lost forever.':`${v.status===1?'Reply to the invitation':'Keep your promise'} in People. ${v.due===s.day?'Today is the deadline.':`Deadline: day ${v.due}.`}`,'saga-tab','people','Open People','commitment'));
 if(s.oddities.copy.phase===1)list.push(menu('copy','Your paper double is waiting','Check its appointment before ending the day. A missed appointment can be reprinted tomorrow.','oddities','commitment'));
 return list;
}

export function careerStep(s){
 const c=s.saga.career,y=saga.grade(s)-1;
 if(c.ending)return null;
 if(s.day>=448&&c.projects.every(Boolean))return task('career','Choose your next chapter','All four capstones are complete. Return to the main hall to graduate; the city stays playable.','saga-tab','years','Plan graduation','career');
 const pending=c.projects.findIndex((n,i)=>!n&&i<=y),year=pending<0?y:pending;
 if(pending<0)return task('career','You have earned a new chapter','Your capstones are complete for this year. Keep exploring, or turn the page at home/the school office. No need to sleep through empty days.','saga-tab','years','Choose your pace','career');
 if(!c.electives[year])return route('career',`Choose your ${saga.YEARS[year].toLowerCase()} elective`,'Enrol at the main hall. Three focused sessions unlock a capstone; completing it can open the next school year.','hall','career');
 const e=saga.ELECTIVES[c.electives[year]-1];
 if(c.credits[year]<3)return c.lastStudy===s.day?{...task('career','Your elective is growing',`${c.credits[year]}/3 credits. Today’s session is done. Try a club, friend or discovery before tomorrow.`,'saga-tab','years','See your chapter','career'),waiting:true}:route('career',`One session toward ${saga.CAPSTONES[year].name}`,`${c.credits[year]}/3 credits. ${e.name}: 40 min, 8 energy at ${place(e.room).name}.`,e.room,'career');
 if(year===1&&!Object.values(s.saga.clubs).some(b=>b.built))return task('career','A club that changes campus','Your elective credits are ready. Recruit two friends, earn 30 club XP and gather $60 in club funds to build a venue. Scored club activities earn budget as well as XP.','saga-tab','clubs','Build your club','career');
 if(year===2&&s.saga.hidden.solved.length<3)return task('career','Bring a discovery to your capstone',`${s.saga.hidden.solved.length}/3 hidden mechanisms restored. Start at the old library stairs; your notes preserve every clue and opened route.`,'saga-tab','hidden','Follow the hidden city','career');
 if(year===3&&(s.saga.trips.visits.length<3||!Object.values(s.saga.trips.games).some(g=>g.medal)))return task('career','Bring home a story from the wider world',`${s.saga.trips.visits.length}/3 destinations visited. Earn one tournament medal: 40 mastery XP opens tournaments, 70% wins bronze. Rehearsal is free and missed targets can retry.`,'saga-tab','trips','Plan the next adventure','career');
 return task('career',saga.CAPSTONES[year].name,`${saga.CAPSTONES[year].need} ${saga.capstoneReason(s,year)||'Ready to present at the main hall.'}`,'saga-tab','years','See capstone requirements','career');
}

export function recommendations(s,focus=''){
 const list=[],add=x=>{if(x&&!list.some(t=>t.key===x.key))list.push(x);};
 const zone=saga.ZONES[s.room],snack=Object.entries(ITEMS).find(([id,i])=>s.inventory[id]&&i.hunger);
 if(s.hunger<25)add(snack?menu('food','A snack before the next adventure','Food restores hunger and energy. Open your bag and use a snack.','bag','care'):route('food','A meal, even with empty pockets','The food shelf at home, the main hall and the library is free when hunger is below 45.',['home','hall','library'].includes(s.room)?s.room:'hall','care'));
 if(s.energy<15)add(snack?menu('energy','Put a little energy back','Eat a snack, take a 30-minute break or sleep. Walking remains free even at zero energy.','bag','care'):route('energy','Take a free breather','A park bench or your home restores 22 energy in 30 minutes. No money needed.',s.room==='home'?'home':'park','care'));
 if(s.minute>=1320)add(zone?menu('late','A safe way home','Use the local map: transit offers a free lift; destination night crews offer a free bed.','map','care'):route('late','Save tomorrow’s energy','Sleep at home before midnight. Water crops and check promises first.','home','care'));
 if(zone){add(menu('local',zone.name,'Your local map labels activities, clues, connecting passages and exits. Following a marker only walks there; press E to interact.','map','explore'));return list;}
 commitments(s).forEach(add);
 PROJECTS.filter(p=>readyProject(s,p)).forEach(p=>add(projectStep(s,p)));
 for(const [id,m]of Object.entries(city.STAMPS))if(!s.leisure.stamps.includes(id)&&city.stampProgress(s,id)>=m.need)add(task('stamp:'+id,'A passport reward is ready',`${m.name}: +$${m.cash} and +${m.merit} spirit.`,'town-open','passport','Open passport','ready'));
 const event=EVENTS[date(s).day];if(event&&!s.events.includes(s.day)&&s.minute<=1395)add(route('event',event.name,`Today from 4 pm at ${place(event.place).name}. ${totals(s)[event.stat]>=event.need?'Your exhibit qualifies for $30 and 100 spirit.':'Help out for $8 and 25 spirit; no skill requirement.'}`,event.place,'event'));
 const festival=city.todayFestival(s);if(festival&&s.minute<=festival.end&&s.leisure.festivals[festival.id]!==date(s).year)add(route('festival',festival.name,`Today ${clock(festival.start)}–${clock(festival.end)}. +65 spirit and a shared memory.`,festival.place,'event'));
 const surprise=available(s)[0];if(surprise)add(route('surprise',surprise.name,'An unexpected opportunity is nearby. Weather & surprises lists the choices and costs.',surprise.place,'event'));
 const clue=s.curios.clues.find(id=>!s.curios.found.includes(id)&&!curios.condition(s,id));if(clue)add(menu('clue','A clue is ready to follow',`${curios.CURIOS[clue].name}: its time and weather conditions are right. Your Curiosities notebook has the clue and location.`,'curios','explore'));
 const chosen=PROJECTS.find(p=>p.id===focus&&!s.done.includes(p.id));
 const projects=PROJECTS.filter(p=>!s.done.includes(p.id)).sort((a,b)=>progressRatio(s,b)-progressRatio(s,a));
 add(projectStep(s,chosen||(!s.done.includes('orientation')?PROJECTS[0]:projects[0])||PROJECTS[0]));
 add(careerStep(s));
 const story=s.school.stories.find(q=>q.step===2&&s.day>=q.ready)||s.school.stories.find(q=>q.step===0&&s.friends.find(f=>f.id===q.id).points>=20);
 if(story)add(task('friend-story',`${CAST.find(n=>n.id===story.id).name} has a story`,story.step===2?'Return after 3 pm to finish your adventure. A lasting perk, $20 and friendship await.':'One heart opens a personal adventure. Its ending gives a lasting perk as well as a shared memory.','school-tab','adventures','Open friend adventures','people'));
 const ambition=s.saga.social.goals.find(g=>g.claimed<3&&g.progress>=(g.claimed+1)*30);if(ambition)add(task('ambition','Someone has good news',`${CAST.find(n=>n.id===ambition.id).name} reached an ambition milestone. Celebrate together for friendship and spirit.`,'saga-tab','people','Celebrate with them','people'));
 const r=request(s);if(!s.daily.includes('request')&&s.inventory[r.item])add(route('favour','A small favour you can finish now',`Bring your ${ITEMS[r.item].name.toLowerCase()} to the noticeboard: $${r.reward}, 12 friendship and 15 spirit.`,'board','money'));
 const ripe=s.plots.some(p=>p.planted&&p.growth===3);if(ripe)add(route('harvest','Something grew while you were busy','Harvest your radishes: food or pocket money, plus seeds to replant.','garden','garden'));
 const area=Object.keys(field.AREAS).find(id=>!s.exploration.visited.includes(id));if(area)add(route('explore','A corner you have not seen',`${field.AREAS[area].name} has an activity and nearby details to investigate. Visits fill your field notebook.`,area,'explore'));
 if(s.curios.found.length<Object.keys(curios.CURIOS).length)add(menu('rumour','Follow a little rumour',curios.rumour(s),'curios','explore'));
 if(!Object.values(s.saga.clubs).some(b=>b.built))add(task('club','Build a place of your own','Recruit friends at 20 friendship. Club meetings and activities help fund a permanent campus venue.','saga-tab','clubs','Explore student clubs','club'));
 add(task('trip','A weekend with a different skyline','Five destinations have postcards, games, competitions and after-dark stories. Friday afternoon and weekends are travel time.','saga-tab','trips','Plan an adventure','explore'));
 if(!s.oddities.court.verdict||!s.oddities.copy.ending||!s.oddities.city.charter)add(menu('odd','Something deeply unofficial','The goose court, a paper double and a tiny city each have a lasting reward. Your notebook keeps the clues you find.','oddities','explore'));
 return list.sort((a,b)=>Number(!!a.waiting)-Number(!!b.waiting));
}

export function beforeSleep(s){
 const list=commitments(s).map(x=>x.text);
 const dry=s.plots.filter(p=>p.planted&&p.growth<3&&p.watered!==s.day).length;
 if(dry&&!s.school.builds.greenhouse)list.push(`${dry} growing plot${dry===1?' needs':'s need'} water unless rain covers tonight. Dry crops wait safely; they never die.`);
 const ready=PROJECTS.filter(p=>readyProject(s,p));if(ready.length)list.push(`${ready.length} project reward${ready.length===1?' is':'s are'} ready in your planner. They will still be there tomorrow.`);
 const e=EVENTS[date(s).day];if(e&&!s.events.includes(s.day))list.push(`${e.name} is today from 4 pm. You can help even without the exhibit requirements; it returns next term.`);
 return list;
}

export function unlocks(before,s){
 if(!before)return [];
 const news=[];
 for(const n of CAST){const a=before.friends.find(f=>f.id===n.id),b=s.friends.find(f=>f.id===n.id);if(a.points<20&&b.points>=20)news.push(`${n.name}: personal adventure, club recruitment and travel companion unlocked.`);if(a.points<40&&b.points>=40)news.push(`${n.name} now counts as a friend toward your projects.`);if(a.points<60&&b.points>=60)news.push(`${n.name} is ready for a personal conversation.`);if(a.points<120&&b.points>=120)news.push(`You can invite ${n.name} to the dance, or stay close friends.`);}
 for(const n of [25,60])if(before.fitness<n&&s.fitness>=n)news.push(`Fitness ${n}: running now uses ${n===25?'25':'50'}% less energy.`);
 if(before.knowledge<20&&s.knowledge>=20)news.push('20 knowledge: you can repair the hidden station relay without a companion.');
 for(const p of PROJECTS)if(!readyProject(before,p)&&readyProject(s,p))news.push(`Ready to collect: “${p.name}” in Projects.`);
 for(const [id,g]of Object.entries(s.saga.trips.games)){const old=before.saga.trips.games[id];if(old.xp<40&&g.xp>=40)news.push(`${saga.CHALLENGES[id].name}: tournaments and level-one equipment unlocked.`);if(old.xp<80&&g.xp>=80)news.push(`${saga.CHALLENGES[id].name}: level-two equipment unlocked.`);}
 return news;
}
