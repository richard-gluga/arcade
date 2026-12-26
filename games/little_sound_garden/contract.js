// British-English picture vocabulary. c/k share /k/; qu represents /kw/;
// x is heard at the END of a word. Keep its real onset for other clues.
export const FIRST_LETTERS=Object.freeze(['s','m','f','n','t','p','c','b','d','h','l','r']);
export const LETTERS=Object.freeze([... 'abcdefghijklmnopqrstuvwxyz']);
export const soundFor=letter=>letter==='c'?'k':letter==='q'?'kw':letter==='x'?'ks':letter;
export const graphemeFor=letter=>letter==='q'?'qu':letter;
const originalWords=[
  ['sun','s'],['sock','s'],['moon','m'],['mouse','m'],
  ['fish','f'],['fan','f'],['nest','n'],['net','n'],
  ['tap','t'],['tiger','t'],['pig','p'],['pear','p'],
  ['cat','c'],['car','c'],['ball','b'],['bee','b'],
  ['dog','d'],['duck','d'],['hat','h'],['horse','h'],
  ['leaf','l'],['lion','l'],['rabbit','r'],['ring','r'],
  ['apple','a'],['ant','a'],['egg','e'],['elephant','e'],
  ['goat','g'],['gift','g'],['igloo','i'],['ink','i'],
  ['jam','j'],['jug','j'],['kite','k'],['key','k'],
  ['octopus','o'],['orange','o'],['queen','q'],['quilt','q'],
  ['umbrella','u'],['underpants','u'],['van','v'],['violin','v'],
  ['web','w'],['whale','w'],['fox','x','f'],['box','x','b'],
  ['yak','y'],['yo-yo','y'],['zebra','z'],['zip','z'],
];
const originalIds=new Set(originalWords.map(([id])=>id));
export const ITEMS=Object.freeze([
  ...originalWords,
  ['anchor','a'],['arrow','a'],['boat','b'],['banana','b'],
  ['cup','c'],['cake','c'],['dolphin','d'],['dinosaur','d'],
  ['elbow','e'],['elf','e'],['frog','f'],['fork','f'],
  ['gate','g'],['guitar','g'],['house','h'],['heart','h'],
  ['insect','i'],['iguana','i'],['jelly','j'],['jacket','j'],
  ['kettle','k'],['koala','k'],['lamp','l'],['lemon','l'],
  ['mushroom','m'],['mitten','m'],['nose','n'],['nut','n'],
  ['otter','o'],['olive','o'],['panda','p'],['pencil','p'],
  ['quail','q'],['quill','q'],['rainbow','r'],['rocket','r'],
  ['seal','s'],['sandwich','s'],['turtle','t'],['tent','t'],
  ['umpire','u'],['underpass','u'],['vase','v'],['volcano','v'],
  ['watch','w'],['worm','w'],['ox','x','o'],['six','x','s'],
  ['yarn','y'],['yoghurt','y'],['zero','z'],['zoo','z'],
].map(([id,letter,onset=soundFor(letter)])=>Object.freeze({id,letter,onset,ending:letter==='x'?'ks':null})));
// Only stable catalogue keys go into saves. Each constrained clue has a
// reviewed pool of wrong choices as well as the ordinary sound exclusions.
export const CALLS=Object.freeze(['cat','dog','duck','frog','horse','pig','goat']);
export const PICNIC=Object.freeze({apple:'rabbit',pear:'pig',banana:'elephant',leaf:'goat',nut:'mouse',orange:'elephant'});
export const RHYMES=Object.freeze({
  cat:'hat',hat:'cat',fox:'box',box:'fox',bee:'key',key:'bee',goat:'boat',boat:'goat',
  whale:'quail',quail:'whale',frog:'dog',dog:'frog',mouse:'house',house:'mouse',
});
// Each row holds the written syllables and a speech-friendly rendering.
export const SYLLABLES=Object.freeze({
  banana:['ba na na','buh nah nuh'],dinosaur:['di no saur','dye nuh sore'],
  elephant:['el e phant','ell uh fant'],
  umbrella:['um brel la','um brell uh'],octopus:['oc to pus','ock tuh puss'],
  rainbow:['rain bow','rain beau'],rocket:['rock et','rock it'],turtle:['tur tle','tur tull'],
  rabbit:['rab bit','rab bit'],apple:['ap ple','app pull'],mushroom:['mush room','mush room'],
  dolphin:['dol phin','doll fin'],panda:['pan da','pan duh'],mitten:['mit ten','mitt un'],
});
export const WORLDS=Object.freeze(['farm','sea','safari','space','beach','home']);
const list=words=>words.split(' ');
const group=(targets,others)=>({targets:list(targets),others:list(others)});
const worlds='sock fan kettle lamp pencil fork jacket tap watch cup mitten jug ring box';
export const LESSONS=Object.freeze({
  call:{targets:CALLS,others:list('cat dog duck frog horse pig goat lion mouse seal fox elephant tiger bee zebra')},
  feed:{targets:Object.keys(PICNIC),others:list('apple pear banana leaf nut orange sandwich lemon olive cake mushroom egg')},
  clap:{targets:Object.keys(SYLLABLES),others:list('sun fish cat key hat goat pig dog ball moon mouse cup kite bee fan net sock leaf')},
  rhyme:{targets:Object.keys(RHYMES),others:list('pig ant net tap duck lion ring leaf fan kite fork zebra egg pencil gift')},
  yellow:group('banana lemon sun','frog sock pig leaf apple panda dolphin zebra mouse whale rabbit'),
  swim:group('whale fish dolphin seal turtle','pencil sock fan lamp gate cup watch tap kettle fork hat mitten'),
  wear:group('mitten hat jacket sock underpants','car fan frog leaf moon sun apple cup lamp rocket house elephant'),
  fly:group('bee kite quail','tap sock gate watch lamp net cat pig horse dog turtle rabbit'),
  // Later clues include near misses sharing just one property.
  yellowFruit:group('banana lemon','sun duck bee apple pear orange olive frog sock mushroom leaf hat'),
  greenAnimal:group('frog turtle iguana','leaf pear olive cat fox pig zebra tiger duck lion panda ant'),
  wheels:group('car van','house apple lamp sun ball tent kettle rocket watch ring cup pencil'),
  ears:group('rabbit','elephant dog lion cat frog duck mouse pig goat horse panda koala'),
  farm:group('pig duck goat horse egg gate','whale rocket dolphin octopus zebra lion seal tiger elephant igloo'),
  sea:group('octopus whale fish dolphin turtle seal','goat rocket lamp lion zebra horse pig pencil kettle watch'),
  safari:group('zebra elephant lion','octopus whale rocket kettle pencil lamp watch fork mitten igloo'),
  space:group('rocket moon sun',worlds),
  beach:group('boat umbrella kite ball net','kettle lamp watch fork jacket tap pencil jug mitten fan'),
  home:group('lamp kettle fan tap cup fork jug','zebra lion rocket whale octopus dolphin elephant seal goat tiger'),
});
export const ACTIVITY_TYPES=Object.freeze(['mix','letters','call','feed','world','rhyme','clap','clue']);
export const beatCount=id=>SYLLABLES[id][0].split(' ').length;
export function canDistract(candidate,word,lesson){
  return !matchesSound(candidate,word.letter)&&!(word.letter==='q'&&candidate.onset==='k')
    &&(!lesson||LESSONS[lesson].others.includes(candidate.id));
}
export const MAX_MATCHES=999999;
export const ADVENTURE_GOALS=Object.freeze([3,4,5]);
export const LEARNING_ORDER=Object.freeze([...FIRST_LETTERS,'a','e','i','o','u','g','j','k','v','w','y','z','q','x']);
export const emptyLearning=()=>({comfortable:Array(26).fill(0),review:Array(26).fill(0),streak:0,choices:2});
export const emptyAdventure=(kind=0)=>({kind,found:0,phase:'playing'});
const exact=(v,keys)=>v!==null&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k));
const int=(v,min,max)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
export const item=id=>ITEMS.find(x=>x.id===id);
export const matchesSound=(picture,letter)=>letter==='x'?picture.ending==='ks':picture.onset.startsWith(soundFor(letter));
export const emptyState=()=>({version:3,matches:0,round:null,learning:emptyLearning(),adventure:emptyAdventure()});
export function validRound(r,version=3){
  const hasLesson=version===3&&r!=null&&Object.hasOwn(r,'lesson');
  if(hasLesson&&(typeof r.lesson!=='string'||!Object.hasOwn(LESSONS,r.lesson)))return false;
  const extra=hasLesson?(r.lesson==='clap'?['lesson','beats']:['lesson']):[];
  if(!exact(r,['mode','options','target','misses','complete',...extra])||!['two','four'].includes(r.mode)||!Array.isArray(r.options)||r.options.length!==4||!int(r.target,0,3)||typeof r.complete!=='boolean'||!Array.isArray(r.misses))return false;
  const positions=r.mode==='two'?[1,3]:[0,1,2,3];
  if(!positions.includes(r.target)||!r.options.every((id,i)=>positions.includes(i)?!!item(id):id===null))return false;
  const choices=positions.map(i=>item(r.options[i]));
  if(version<3&&choices.some(x=>!originalIds.has(x.id)))return false;
  if(version===1){if(choices.some(x=>!FIRST_LETTERS.includes(x.letter))||new Set(choices.map(x=>x.letter)).size!==positions.length)return false;}
  else if(new Set(choices.map(x=>x.id)).size!==positions.length||choices.filter(x=>matchesSound(x,item(r.options[r.target]).letter)).length!==1)return false;
  if(hasLesson){
    const word=item(r.options[r.target]);
    if(!LESSONS[r.lesson].targets.includes(word.id)||choices.some(x=>x!==word&&!canDistract(x,word,r.lesson)))return false;
    if(r.lesson==='clap'){
      const count=beatCount(word.id);
      if(!int(r.beats,-1,count)||r.complete!==(r.beats===count))return false;
    }
  }
  return r.misses.length<positions.length&&new Set(r.misses).size===r.misses.length&&r.misses.every(i=>Number.isInteger(i)&&positions.includes(i)&&i!==r.target);
}
function validLearning(l){return exact(l,['comfortable','review','streak','choices'])&&['comfortable','review'].every(k=>Array.isArray(l[k])&&l[k].length===26&&l[k].every(x=>int(x,0,3)))&&int(l.streak,0,3)&&[2,4].includes(l.choices);}
function validAdventure(a,s){
  if(!exact(a,['kind','found','phase'])||!int(a.kind,0,2)||!int(a.found,0,ADVENTURE_GOALS[a.kind])||a.found>s.matches||!['playing','finished','outside','rest'].includes(a.phase))return false;
  if(a.phase!=='playing'&&a.found!==ADVENTURE_GOALS[a.kind])return false;
  return a.found!==ADVENTURE_GOALS[a.kind]||s.round?.complete===true;
}
export function validState(s){
  return exact(s,['version','matches','round',...(s?.version===3?['learning','adventure']:[])])&&[1,2,3].includes(s.version)&&int(s.matches,0,MAX_MATCHES)&&(s.round===null||validRound(s.round,s.version))&&(!s.round?.complete||s.matches>0)&&(s.version<3||validLearning(s.learning)&&validAdventure(s.adventure,s));
}
export const canReplace=(previous,next)=>validState(next)&&(!previous||previous.version<=next.version);
export function upgradeState(s){if(!validState(s))throw Error('Unsupported garden save.');return s.version===3?structuredClone(s):{...structuredClone(s),version:3,learning:emptyLearning(),adventure:emptyAdventure()};}
export const recordsFromState=s=>({matches:validState(s)?s.matches:0});
export function mergeAllTime(a,b){return {matches:Math.max(int(a?.matches,0,MAX_MATCHES)?a.matches:0,int(b?.matches,0,MAX_MATCHES)?b.matches:0)};}
export function mergeRecords(a,b){if(!validState(a)||!validState(b))throw Error('Unsupported garden save.');return {...upgradeState(b),matches:Math.max(a.matches,b.matches)};}
