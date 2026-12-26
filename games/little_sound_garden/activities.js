import {PICNIC,RHYMES,SYLLABLES,WORLDS,CALLS,item} from './contract.js?v=20261222-worlds';
import {picture,flower} from './art.js?v=20261222-worlds';
import {companion} from './adventures.js?v=20261222-worlds';

export const activities={
  mix:'A little of everything',letters:'Letter sounds',call:'Animal calls',feed:'Hungry friends',
  world:'Explore six places',rhyme:'Rhyme time',clap:'Tap the syllables',clue:'I spy clues',
};
const clues={
  yellow:['What is yellow?','yellow'],swim:['Who can swim?','waves'],wear:['What can we wear?','jacket'],
  fly:['What can fly?','cloud'],yellowFruit:['Which fruit is yellow?','yellow'],
  greenAnimal:['Which animal is green?','green'],wheels:['What has wheels and drives on roads?','wheel'],
  ears:['Who hops and has long ears?','ears'],
};
const icons={
  yellow:'<circle cx="50" cy="50" r="40" fill="#f9d655"/>',
  green:'<circle cx="50" cy="50" r="40" fill="#7cb879"/>',
  waves:'<path d="M8 44q14-20 28 0t28 0t28 0M8 67q14-20 28 0t28 0t28 0" fill="none" stroke="#5ea9c5" stroke-width="9"/>',
  cloud:'<path d="M22 64C0 61 5 35 24 36c5-35 49-28 49 0 27-4 25 30 5 28ZM8 78h42M31 90h55" fill="#fff" stroke="#87b7c1" stroke-width="5"/>',
  wheel:'<circle cx="50" cy="50" r="36" stroke="#426858" fill="#c3d7c8" stroke-width="13"/><circle cx="50" cy="50" r="13" fill="#648473"/>',
  ears:'<path d="M27 88C-19-26 53-16 45 85M55 85C48-16 118-26 73 88" fill="#e6ad9c" stroke="#b67e69" stroke-width="6"/>',
  sound:'<path fill="#62876d" d="M5 34h17L46 14v72L22 66H5z"/><path d="M60 32q16 18 0 36M74 18q30 32 0 64" fill="none" stroke="#62876d" stroke-width="8"/>',
};
const icon=id=>icons[id]?`<svg viewBox="0 0 100 100" aria-hidden="true" stroke-linecap="round">${icons[id]}</svg>`:picture(id);
const titles={farm:'On the farm',sea:'Under the sea',safari:'On safari',space:'In space',beach:'At the beach',home:'Around the house'};
const calls={cat:'Meow',dog:'Woof',duck:'Quack',frog:'Ribbit',horse:'Neigh',pig:'Oink',goat:'Baa'};
export const drumming=round=>round?.lesson==='clap'&&round.beats>=0&&!round.complete;
export function prompt(round,visual){
  const {lesson}=round,id=round.options[round.target],{letter}=item(id);
  if(!lesson)return null;
  const match=(title,question,symbol,speech=[question])=>({title,question,art:icon(visual?id:symbol),speech});
  if(lesson==='call')return match('Animal sounds',calls[id]+'! Who is it?','sound',['Who makes this sound?',{sound:'call-'+id}]);
  if(lesson==='feed'){
    const animal=PICNIC[id],request=`Give the ${animal} ${/^[ao]/.test(id)?'an':'a'} ${id}.`;
    return {title:'Picnic time',question:request,art:picture(animal)+picture(id,'snack'),speech:[request]};
  }
  if(lesson==='rhyme'){
    const cue=RHYMES[id];
    return match('Rhyme time',`What rhymes with ${cue}?`,cue,[`Which word rhymes with ${cue}?`,cue]);
  }
  if(lesson==='clap')return match('Tap with Pip',drumming(round)?'Tap once for each part!':`Can you find the ${id}?`,id,[`Find the ${id}. Let’s tap it together!`]);
  if(WORLDS.includes(lesson)){
    const question=titles[lesson]+', what belongs here?';
    return match('Explore together',question,'sound',[question,'Listen for its first sound.',{sound:letter,repeat:3}]);
  }
  const [question,symbol]=clues[lesson];
  return match('I spy',question,symbol);
}
export function reward(round,id){
  if(round.lesson==='feed')return ['Munch, munch! Thank you!'];
  if(round.lesson==='rhyme'){
    const cue=RHYMES[id];
    return [cue,id,cue+' and '+id+'!'].map((text,i)=>({text,note:[392,493.88,587.33][i],pitch:[1,1.2,1.35][i]}));
  }
  return ['Well done! That’s right.'];
}
export function rhythmArt(id,beats){
  return `<span class="beat-pip">${companion()}</span><span class="beat-dots">${SYLLABLES[id][0].split(' ').map((s,i)=>`<b class="${i<beats?'tapped':''}">${s}</b>`).join('')}</span>
  <svg class="drum-face" viewBox="0 0 190 134" aria-hidden="true">
    <path d="M10 32v69a85 24 0 0 0 170 0V32" fill="#d97e68" stroke="#ac685b" stroke-width="5"/>
    <path d="M14 49l24 64 25-55 31 66 31-66 26 56 25-65" stroke="#ffdfa2" fill="none" stroke-width="9"/>
    <ellipse cx="95" cy="33" rx="85" ry="26" fill="#fff4d3" stroke="#e3ac59" stroke-width="9"/>
    <ellipse cx="95" cy="32" rx="51" ry="12" fill="#f6dca5"/>
  </svg>`;
}
export function beatModel(id,bounce){
  return [id,...SYLLABLES[id][1].split(' ').map((text,i)=>({text,note:196+i*49,pitch:1.02+i*.06,bounce:()=>bounce(i)})),'Your turn. Tap the drum.'];
}
const butterfly='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 52C14-30-25 44 24 61c-23 28 15 40 26 8 11 32 49 20 26-8 49-17 10-91-26-9" fill="#cea7df" stroke="#976dac" stroke-width="4"/><path d="M50 72V43L39 29m11 14 11-14" stroke-width="6" stroke="#605868" fill="none" stroke-linecap="round"/><g fill="#ffe3a6"><circle cx="22" cy="36" r="9"/><circle cx="78" cy="36" r="9"/></g></svg>';
// The same earned total always reconstructs the same garden on another device.
export function gardenArt(matches){
  const plant=(name,x,y,art)=>`<button data-friend="${name}" style="left:${x}%;top:${y}%" aria-label="Listen to ${name}">${art}</button>`;
  const friends=[['flower',1,15,62],['fish',3,50,76],['butterfly',7,23,20],['rabbit',12,83,60],['frog',16,59,26],['duck',20,83,14]];
  const bed=Array.from({length:Math.min(matches,18)},(_,i)=>`<span style="left:${i*5.5}%;bottom:${(i%4)*3}%">${flower(i)}</span>`).join('');
  return `<div class="little-pond">${bed}${friends.filter(([,n])=>n<=matches).map(([id,,x,y])=>plant(id,x,y,id==='flower'?flower(1):id==='butterfly'?butterfly:picture(id))).join('')}</div>`;
}
export function friendSounds(id){
  return [id,...(CALLS.includes(id)?[{sound:'call-'+id}]:[]),{sound:id[0]},id];
}
