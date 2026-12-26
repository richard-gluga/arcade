import {maxRepairs, steps} from './contract.js';

export const friends = ['Duck','Elephant','Giraffe','Bunny','Croc','Bear','Penguin','Kangaroo','Piglet','Kitten','Koala','Fox'];
export const customers = [0,1,3,2,4,5,6,7,8,9,10,11,0,1,3,2];
export const names = ['Duck’s car','Elephant’s hat','Bunny’s cottage','Giraffe’s ladder','Croc’s fence',
  'Bear’s picnic','Penguin’s bridge','Kangaroo’s bouncer','Piglet’s fountain','Kitten’s washing line',
  'Koala’s treasure','Fox’s bells','Duck’s sailboat','Elephant’s scales','Bunny’s garden','Giraffe’s rocket'];
export const colours = ['red','blue','yellow'];
export const shapes = ['circle','square','triangle'];
export const bells = ['red bell','blue bell','yellow bell'];
export const clips = {
  roll:'Which wheel will roll?', hat:'Find the biggest hat!', roof:'Match the roof colour!', door:'Now paint the door!',
  ladder:'Which ladder reaches the star?', fence:'What comes next?', picnic:'Pack a fruit for Bear!',
  snack:'Now find a vegetable!', bridge:'Which plank reaches across?', spring:'Find the bouncy spring!',
  bounce:'Push the button!', pipe:'Join the pipes!', socks:'Find the matching sock!', key:'Which key fits?',
  music:'Play these bells in order!', sail:'Find a sail for Duck!', wind:'What makes the wind blow?',
  balance:'Can you balance the scales?', seed:'Plant a seed!', water:'Give it a drink!', sun:'Now it needs sunshine!',
  rocket:'Find the nose of the rocket!', window:'Fit the round window!', launch:'Blast off!',
  square:'Bump, bump! Square wheels!', triangle:'What a wobble!', small:'Too small!', short:'Oops! Too short!',
  try:'Let’s try another one!', again:'Have another go!', snap:'That fits!', ding:'Lovely!',
  town:'Look at your village!', full:'Hooray! The whole village is here!',
};
export const cheers = ['Round wheels roll!', 'A perfect fit!', 'What a colourful house!', 'You reached the star!',
  'What a pattern!', 'Yum! A picnic!', 'Across we go!', 'Boing, boing!', 'Splish, splash!', 'Two matching pairs!',
  'Treasure!', 'Beautiful music!', 'Sail away!', 'Both sides match!', 'You grew a flower!', 'Off to the moon!'];
cheers.forEach((line,i) => { clips['won'+i] = line; });

export function fresh(seed = Math.floor(Math.random()*2**32)) {
  return {version:1, seed, job:0, step:0, repairs:0};
}
export const settled = s => s.step === steps[s.job];
export function fit(s) {
  if (settled(s)) return s;
  const step = s.step+1;
  return {...s, step, repairs: Math.min(maxRepairs, s.repairs + Number(step === steps[s.job]))};
}
export function next(s) {
  if (!settled(s)) return s;
  return {...s, step:0, job:(s.job+1)%steps.length};
}

// One seed keeps the next piece and all the village colours stable on reload.
function mix(value) {
  const n = Math.imul(value ^ (value >>> 16), 0x45d9f3b);
  return (n ^ (n >>> 16)) >>> 0;
}
export function puzzle(s) {
  const {job,step} = s;
  const day = Math.floor((s.repairs-Number(settled(s)))/steps.length);
  const number = mix(s.seed + job*177 + day*113);
  const a = number%3, b = (a+1+(number%2))%3;
  const coloursForJob = [colours[a],colours[b]];
  const sequence = [bells[a],bells[b],bells[number%2 ? a : 3-a-b]];
  const hatSizes = ['tiny hat','little hat','big hat'];
  const heights = ['short ladder','middle ladder','tall ladder'];
  const widths = ['short plank','middle plank','long plank'];
  const socks = ['striped sock','spotty sock','star sock'];
  const keys = ['star key','heart key','square key'];
  const bends = ['corner pipe','straight pipe','low pipe'];
  const weights = ['one block','two blocks','three blocks'];
  const plan = [
    [['roll','circle',shapes]],
    [['hat','big hat',hatSizes]],
    [['roof',coloursForJob[0],colours],['door',coloursForJob[1],colours]],
    [['ladder','tall ladder',heights]],
    [['fence',coloursForJob[0],colours],['fence',coloursForJob[1],colours]],
    [['picnic',a===0?'pear':'apple',[a===0?'pear':'apple','sock','ball']],['snack','carrot',['carrot','hat','block']]],
    [['bridge','long plank',widths]],
    [['spring','spring',['spring','plank','rope']],['bounce','button',['button']]],
    [['pipe',bends[number%2],bends]],
    [['socks',socks[a],socks],['socks',socks[b],socks]],
    [['key',keys[a],keys]],
    sequence.map(bell => ['music',bell,bells]),
    [['sail','sail',['sail','hat','umbrella']],['wind','fan',['fan','hammer','water']]],
    [['balance',weights[a],weights]],
    [['seed','seed',['block','seed','ball']],['water','water',['water','hammer','hat']],['sun','sun',['moon','sun','umbrella']]],
    [['rocket','triangle',shapes],['window','circle',shapes],['launch','button',['button']]],
  ][job];
  const [cue,answer,options] = plan[Math.min(step,plan.length-1)];
  const choices = [...options];
  if (job !== 11) {
    const shuffle = mix(number + step*97);
    if (shuffle%2) choices.reverse();
    choices.push(...choices.splice(0,(shuffle>>>1)%choices.length));
  }
  return {job,step,cue,answer,choices,plan:plan.map(p => p[1]),pet:customers[job]};
}
export function village(s) {
  if (!s) return [];
  return names.slice(0,s.repairs).map((_,job) => {
    const repairs = s.repairs - ((s.repairs-job-1)%steps.length);
    return puzzle({...s, repairs, job, step:steps[job]});
  });
}
