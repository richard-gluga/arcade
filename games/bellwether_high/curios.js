import {advance} from './core.js';
import {weather,hash} from './weather.js';
import {CURIOS,TRAIL,location,curioSpots} from './curios-content.js';
export {CURIOS,TRAIL,location,curioSpots};
const ok=(msg,kind='milestone')=>({ok:true,msg,kind}),no=msg=>({ok:false,msg,kind:'error'});
const cap=(n,max=100)=>Math.max(0,Math.min(max,n));
export const at=(s,id)=>{const p=curioSpots(s).find(p=>p.curio===id);return !!p&&Math.hypot(s.x-p.x,s.y-p.y)<65;};
export const unlocked=s=>TRAIL.every(id=>s.curios.found.includes(id));
export function inspect(s,id){if(!CURIOS[id]||!at(s,id))return no('Walk closer to inspect this little detail.');if(s.curios.clues.includes(id))return no('This clue is already in your notebook.');s.curios.clues.push(id);return ok('A new clue in your Curiosities notebook. Take your time with it.','talk');}
export function condition(s,id){const p=CURIOS[id];if(!p)return 'Unknown curiosity.';if(p.requires?.some(id=>!s.curios.found.includes(id)))return 'Follow the earlier claim ticket first. Your notebook keeps the trail.';if(p.start&&(s.minute<p.start||s.minute>p.end))return `Return during the hours in the clue.${id==='trolley'?' Tonight’s stop: '+location(s,id).area+'.':''}`;if(p.weather&&!p.weather.includes(weather(s)))return `This secret needs ${p.weather.map(w=>({sun:'clear skies',fog:'morning mist',rain:'rain',storm:'a thunderstorm',snow:'snow flurries'})[w]).join(' or ')}. Check the forecast (V).`;return '';}
export function reason(s,id){if(!CURIOS[id]||!s.curios.clues.includes(id))return 'Inspect this object to collect its clue.';if(s.curios.found.includes(id))return 'This memory is already yours.';if(!at(s,id))return 'Return to the object to investigate.';const why=condition(s,id);if(why)return why;if(s.minute+12>1440)return 'Leave a little time for this tomorrow.';if(s.energy<3)return 'Rest or have a snack first.';return '';}
export function solve(s,id,choice){const why=reason(s,id);if(why)return no(why);const p=CURIOS[id];let correct,record;
 if(p.sequence){if(!Array.isArray(choice)||choice.length!==p.sequence.length||choice.some(n=>!Number.isInteger(n)||n<0||n>2))return no('Play three notes first.');correct=choice.every((n,i)=>n===p.sequence[i]);record=1;}
 else{if(!Number.isInteger(choice)||choice<0||choice>=p.options.length)return no('Choose one of the available answers.');correct=p.answer===null||choice===p.answer;record=choice+1;}
 advance(s,correct?12:3);s.energy=cap(s.energy-(correct?3:1));if(!correct)return ok('Not quite. The clue is still here, and you can try again. Nothing has been locked.','talk');
 s.curios.found.push(id);s.curios.choices[id]=record;s.merit=cap(s.merit+(p.merit||35),999999);s[p.stat]=cap(s[p.stat]+p.gain);return {...ok(`${p.texts?.[record-1]||p.text} Keepsake: ${p.keepsake}. +${p.merit||35} school spirit.`),discovered:true};
}
export function enter(s){if(!at(s,'door'))return no('Find the unnumbered door on Yesterday Arcade’s north wall.');if(!unlocked(s))return no('Three lost-property claim tickets fit this lock. Start with the impossible receipt inside Bits & Bobs.');s.room='lostroom';s.x=120;s.y=664;return ok('The key turns. Welcome to Room 0. It has been saving you a seat.','door');}
export function leave(s){if(!at(s,'exit'))return no('Walk to the exit first.');s.room='mall';s.x=440;s.y=128;return ok('Back to Yesterday Arcade. The little room stays open for you.','door');}
export function rumour(s){const ids=Object.keys(CURIOS).filter(id=>!s.curios.found.includes(id)&&!CURIOS[id].requires?.some(k=>!s.curios.found.includes(k)));if(!ids.length)return 'Your shelf is full of stories. The city still has its older mysteries, and your friends have stories of their own.';const id=ids[hash(s.atmosphere.seed,s.day,204)%ids.length];return CURIOS[id].rumour+(id==='trolley'?' Tonight’s chalk mark points to '+location(s,id).area+'.':'');}
