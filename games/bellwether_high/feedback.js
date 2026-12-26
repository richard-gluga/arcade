import {CAST,ITEMS} from './content.js';

// Compare the actual committed action, including caps and time-related needs.
// This presentation data is never saved or sent to analytics.
export function changes(before,after){
  if(!before||!after)return [];
  const entries=[];
  const add=(label,a,b,unit='')=>{const delta=Math.round((b-a)*10)/10;if(delta)entries.push({label,value:`${delta>0?'+':'−'}${unit}${Math.abs(delta)}`,positive:delta>0});};
  if(after.day!==before.day)add('Day',before.day,after.day);
  else {const elapsed=Math.round((after.minute-before.minute)*10)/10;if(elapsed>0)entries.push({label:'Time',value:`${elapsed} min spent`,positive:false});}
  for(const [key,label]of [['cash','Money'],['merit','School spirit'],['knowledge','Knowledge'],['creativity','Creativity'],['fitness','Fitness'],['energy','Energy'],['hunger','Hunger'],['mood','Mood']])add(label,before[key],after[key],key==='cash'?'$':'');
  for(const f of after.friends){const old=before.friends.find(n=>n.id===f.id);if(old)add(`${CAST.find(n=>n.id===f.id).name} · friendship`,old.points,f.points);}
  for(const [id,count]of Object.entries(after.inventory))add(ITEMS[id].name,before.inventory[id],count);
  add('Projects',before.done.length,after.done.length);
  return entries;
}
