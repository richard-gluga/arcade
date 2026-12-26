import {ITEMS,LETTERS,FIRST_LETTERS,MAX_MATCHES,item,matchesSound,soundFor,LEARNING_ORDER,ADVENTURE_GOALS,emptyAdventure,canDistract,LESSONS,WORLDS,beatCount} from './contract.js?v=20261222-worlds';
export {item};
export const DIRECTIONS=['up','right','down','left'];
export function shuffled(items,random=Math.random){const result=[...items];for(let i=result.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;}
export function familiarLetters(learning){
  let size=6;
  while(size<26&&LEARNING_ORDER.slice(0,size).every(l=>learning.comfortable[LETTERS.indexOf(l)]>0))size=Math.min(26,size+2);
  return LEARNING_ORDER.slice(0,size);
}
// Keep the word rotation local to this play session, including across adventures.
// Restores and account changes replace the state and start a fresh rotation.
const rotations=new WeakMap();
export function newRound(previous,mode='four',random=Math.random,practice='all',adaptive=null,used=new Set()){
  const familiar=adaptive?familiarLetters(adaptive.learning):LETTERS;
  const pool=LETTERS.includes(practice)?[practice]:(practice==='first'?FIRST_LETTERS:LETTERS).filter(l=>familiar.includes(l));
  const last=previous?soundFor(item(previous.options[previous.target]).letter):null;
  const available=pool.filter(l=>soundFor(l)!==last),eligible=available.length?available:pool;
  const review=adaptive?eligible.filter(l=>adaptive.learning.review[LETTERS.indexOf(l)]>0):[];
  const unseen=adaptive?eligible.filter(l=>adaptive.learning.comfortable[LETTERS.indexOf(l)]===0):[];
  // Space review between other sounds. This is a gentle practice heuristic,
  // never a diagnosis, accuracy score or requirement to speak.
  const candidatesForTarget=adaptive&&adaptive.matches%2===0&&review.length?review:unseen.length?unseen:eligible;
  const letter=shuffled(candidatesForTarget,random)[0];
  const words=ITEMS.filter(x=>x.letter===letter);
  const fresh=words.filter(x=>!previous?.options.includes(x.id));
  let unplayed=fresh.filter(x=>!used.has(x.id));
  if(!unplayed.length){
    for(const word of words)used.delete(word.id);
    unplayed=fresh;
  }
  const targetItem=shuffled(unplayed,random)[0];
  used.add(targetItem.id);
  const positions=mode==='two'?[1,3]:[0,1,2,3],target=shuffled(positions,random)[0];
  const vocabulary=adaptive?familiar:practice==='first'?FIRST_LETTERS:LETTERS;
  // A fox also starts with /f/. c/k and qu/k must never compete.
  const candidates=shuffled(ITEMS.filter(x=>!previous?.options.includes(x.id)&&!matchesSound(x,letter)&&!(letter==='q'&&x.onset==='k')&&vocabulary.includes(x.letter)),random);
  const options=[null,null,null,null];
  for(const i of positions)options[i]=i===target?targetItem.id:candidates.pop().id;
  return {mode,options,target,misses:[],complete:false};
}
// Return to the garden's letter game regularly. Focused sound practice
// and adaptive review keep their own target selection and learning history.
const rotationOrder=['letters','call','feed','world','rhyme','clap','clue','world'];
const easy=['yellow','swim','wear','fly'],combined=['yellowFruit','greenAnimal','wheels','ears'];
export function worldAt(n){return WORLDS[Math.floor(n/4)%WORLDS.length];}
function activityRound(n,activity,previous,mode,used,random){
  const mix=activity==='mix';
  let lesson=mix?rotationOrder[n%rotationOrder.length]:activity;
  if(!lesson||lesson==='letters')return null;
  if(lesson==='world')lesson=mix?worldAt(n):WORLDS[n%WORLDS.length];
  if(lesson==='clue'){
    const index=mix?Math.floor(n/rotationOrder.length):n;
    const pool=index<4?easy:[...combined,...easy];
    lesson=pool[(index<4?index:index-4)%pool.length];
  }
  const group=LESSONS[lesson],fresh=id=>!previous?.options.includes(id);
  const bag=group.targets.filter(fresh);
  const pool=bag.length?bag:group.targets;
  let unseen=pool.filter(id=>!used.has(id));
  if(!unseen.length){for(const id of group.targets)used.delete(id);unseen=pool;}
  const word=item(shuffled(unseen,random)[0]);
  used.add(word.id);
  const others=group.others.filter(id=>canDistract(item(id),word,lesson));
  const choices=shuffled(others.filter(fresh),random);
  // A very small themed pool can overlap the previous round.
  if(choices.length<3)choices.push(...shuffled(others.filter(id=>!fresh(id)),random));
  const positions=mode==='two'?[1,3]:[0,1,2,3],target=shuffled(positions,random)[0];
  const options=[null,null,null,null];
  for(const i of positions)options[i]=i===target?word.id:choices.shift();
  return {mode,options,target,misses:[],complete:false,lesson,...(lesson==='clap'?{beats:-1}:{})};
}
export const adventureDone=state=>state.adventure.found===ADVENTURE_GOALS[state.adventure.kind];
export function fillFourChoices(round,random=Math.random){
  if(!round||round.mode!=='two'||round.complete||round.beats>=0)return false;
  const word=item(round.options[round.target]);
  const candidates=shuffled(ITEMS.filter(x=>!round.options.includes(x.id)&&canDistract(x,word,round.lesson)),random);
  // Retain the saved target, left/right pictures and misses. Only fill the
  // previously empty up/down positions, without settling or replacing the run.
  for(const direction of [0,2])round.options[direction]=candidates.pop().id;
  round.mode='four';return true;
}
export function beginRound(state,preferences,random=Math.random){
  if(state.adventure.phase!=='playing'||adventureDone(state))return false;
  const mode=preferences.mode==='auto'?(state.learning.choices===2?'two':'four'):preferences.mode;
  const rotation=rotations.get(state)??{used:new Set()};
  const previous=state.round??rotation.previous;
  const activity=preferences.mode==='auto'||preferences.practice!=='all'?'letters':preferences.activity;
  state.round=activityRound(state.matches,activity,previous,mode,rotation.used,random)??newRound(previous,mode,random,preferences.practice,preferences.mode==='auto'?state:null,rotation.used);
  rotation.previous=state.round;
  rotations.set(state,rotation);
  return true;
}
export function answer(state,direction){
  const r=state.round;
  if(state.version!==3||state.adventure.phase!=='playing'||!r||r.complete||r.beats>=0||!Number.isInteger(direction)||!r.options[direction]||r.misses.includes(direction))return 'ignored';
  const index=LETTERS.indexOf(item(r.options[r.target]).letter),learning=state.learning;
  if(direction!==r.target){r.misses.push(direction);if(!r.lesson){learning.review[index]=3;learning.streak=0;learning.choices=2;}return 'try';}
  if(r.lesson==='clap'){r.beats=0;return 'drum';}
  return settle(state);
}
export function tapBeat(state){
  const r=state.round;
  if(!r||r.lesson!=='clap'||r.beats<0||r.complete||state.adventure.phase!=='playing')return 'ignored';
  return ++r.beats===beatCount(r.options[r.target])?settle(state):'beat';
}
function settle(state){
  const r=state.round,learning=state.learning,index=LETTERS.indexOf(item(r.options[r.target]).letter);
  r.complete=true;state.matches=Math.min(MAX_MATCHES,state.matches+1);state.adventure.found=Math.min(ADVENTURE_GOALS[state.adventure.kind],state.adventure.found+1);
  if(!r.lesson&&!r.misses.length){learning.comfortable[index]=Math.min(3,learning.comfortable[index]+1);learning.review[index]=Math.max(0,learning.review[index]-1);learning.streak=Math.min(3,learning.streak+1);if(learning.streak===3)learning.choices=4;}
  return 'correct';
}
export function finishAdventure(state){if(!adventureDone(state)||state.adventure.phase!=='playing')return false;state.adventure.phase='finished';return true;}
export function changeScene(state,phase){if(!adventureDone(state)||!['finished','outside','rest'].includes(phase))return false;state.adventure.phase=phase;return true;}
export function anotherAdventure(state){if(!adventureDone(state)||state.adventure.phase==='playing')return false;state.adventure=emptyAdventure((state.adventure.kind+1)%3);state.round=null;return true;}
export function swipeDirection(dx,dy){if(Math.hypot(dx,dy)<36||Math.max(Math.abs(dx),Math.abs(dy))<Math.min(Math.abs(dx),Math.abs(dy))*1.25)return null;return Math.abs(dx)>Math.abs(dy)?dx>0?1:3:dy>0?2:0;}
