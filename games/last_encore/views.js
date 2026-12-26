import { rooms, spots, objections, guests, caseFile, prompts, choices, objective, keys } from './case.js';
import { essential, proof, points, readyToAccuse } from './progress.js';
import { icon } from './icons.js';
import { prefs } from './audio.js';
import { saveStatus, saves } from './platform.js';

export const button = (act, text, cls='action') => `<button class="${cls}" data-act="${act}">${text}</button>`;
const link = (act,text) => button(act,text,'link');
const line = (act,text) => button(act, text + icon('right'),'choice');
const head = (tag,title) => `<small>${tag}</small><h2 id="heading" tabindex="-1">${title}</h2>`;
const face = i => `<div class="face" role="img" aria-label="${guests[i].name}" style="background-position:${i%2*100}% ${Math.floor(i/2)*100}%"></div>`;
const art = i => `assets/${rooms[i].art}.webp`;
const detail = id => `<div class="detail"><i style="background-position:${(id%4)*100/3}% ${Math.floor(id/4)*100/3}%"></i></div>`;
const question = (act, text, done) => line(act, (done ? icon('done') : '') + text);

export function brief(s) {
  return head('Chapter I of VI · Blackthorn Manor · 1934','The Last Encore') +
    `<p>At ten, four guests stood outside the music room listening to Sir Victor’s nocturne. At ten past, they opened the door and found him dead.</p>
      <p class="quote">One of them has arranged a most convincing alibi.</p>
      <p class="label">Inspect the glowing marks. Use the arrows or map to change rooms. In portrait, swipe to look around. Catch each guest in a lie by presenting a clue, then make your accusation.</p>
      <div class="actions">${button('lead',objective(s)[0])} ${link('book','Casebook')}</div>`;
}
export function map(s) {
  return head('Explore the estate','Blackthorn Manor') +
    '<div class="gallery rooms">' + rooms.map((r,i)=> button('room:'+i,
      `<img src="${art(i)}" alt=""><span>${r.name}</span><small>${s.room===i?'Here · ':''}${s.clues.filter(id=>Math.floor(id/5)===i).length} / 5 clues</small>`,
      'tile '+(i===s.room?'here':''))).join('')+'</div>';
}
function evidenceButtons(s,act) {
  const {evidence} = caseFile(s.variant);
  return `<div class="inventory">${s.clues.map(id=>button(act+id,detail(id)+'<span>'+evidence[id][0]+'</span>','choice item')).join('')}</div>`;
}
export function book(s) {
  return head('Detective’s notes','Casebook') +
    `<div class="stats"><span>${s.clues.length} / 15 clues</span><span>${s.exposed.length} / 4 lies</span><span>${points(s)} points</span></div>
     ${s.asked.length?'<div class="statements">'+guests.map((g,i)=>s.asked.includes(2*i)||s.asked.includes(2*i+1)?button('interview:'+i,face(i)+'<span>'+g.name.split(' ').at(-1)+(s.exposed.includes(i)?' ✓':'')+'</span>','witness'):'').join('')+'</div>':''}
     ${s.clues.length ? evidenceButtons(s,'review:') : '<p>Each clue you find goes here. Start with the pianist in the music room.</p>'}
     <div class="actions">${button('lead',objective(s)[0])} ${link('brief','Case briefing')}</div>`;
}
export function clue(s,id,fresh,review=false) {
  const [title,text]=caseFile(s.variant).evidence[id];
  const who=proof.indexOf(id);
  const follow = who!==-1 && !s.exposed.includes(who) ? link('suspects','Question guests') :
    id===3 && !s.clues.includes(2) ? link('spot:2','Try the piano') :
    id===2 && !s.clues.includes(5) ? link('room:1','Visit the study') : '';
  return `<div class="split">${detail(id)}<section>${head(fresh ? 'Clue found &nbsp;·&nbsp; +40' : rooms[Math.floor(id/5)].name,title)}
    <p>${text}</p>
    <div class="actions">${button(review?'book':'close',review?'Casebook':'Continue')}${follow}</div></section></div>`;
}

export function suspects(s) {
  return head(s.exposed.length+' of 4 lies exposed','The Suspects')+
    '<div class="gallery guests">'+guests.map((g,i)=>button('interview:'+i,
      face(i)+'<span>'+g.name+'</span><small>'+(s.exposed.includes(i)?'Lie exposed':g.role)+'</small>','tile')).join('')+'</div>';
}
export function interview(s,i,part='opening',note='') {
  const g=guests[i], spoken=s.asked.includes(2*i), exposed=s.exposed.includes(i);
  if (part==='opening' && spoken) part=exposed?'rebuttal':'claim';
  const text = part === 'rebuttal' ? g.rebuttal : g[part];
  return `<div class="split interview"><div class="portrait">${face(i)}</div><section>${head(g.role,g.name)}
    <p class="quote">“${text}”</p>
    ${note?'<div role="status" class="result">'+note+'</div>':''}
    ${question('ask:'+i+':1','Where were you at ten?',s.asked.includes(2*i+1))}
    ${question('ask:'+i+':0',g.question,spoken)}
    ${exposed ? line('truth:'+i,icon('done')+'Lie exposed · review admission') : spoken ? button('present:'+i,'Present evidence') : ''}
    ${link('suspects','All suspects')}</section></div>`;
}
export function present(s,i) {
  return head('Challenge '+guests[i].name,'Which clue contradicts this?')+
    `<p class="quote">“${guests[i].claim}”</p>
     ${s.clues.length ? evidenceButtons(s,'show:'+i+':') : '<p>Inspect the rooms first. You need evidence.</p>'}
     <div id="feedback" role="status"></div><div class="actions">${link('interview:'+i,'Back to interview')} ${link('close','Keep searching')}</div>`;
}

export const tips = {
  3:'Thirteen turns in ten seconds means six times thirteen in a minute. Play at 78 rpm.',
  2:'Press the lettered keys in the order printed on the gramophone record.',
  5:'Start with C = 1, D = 2, E = 3 and count up to B = 7. Convert each note in the opening to a digit.',
  4:'Read the fragments like a newspaper receipt. Start with the name of the paper, then the payment.',
  13:'Look for two halves of the same blue bottle. Turn over pairs until they match.',
};
export function hint(s) {
  const [title,target] = objective(s);
  const [type,arg] = target.split(':'), id=Number(arg);
  let body='Compare the photograph with the pin. Read the announcement to check the motive.';
  if (type==='spot') body = 'Look for '+spots[id][0].toLowerCase()+' in '+rooms[Math.floor(id/5)].name.toLowerCase()+'. The mark will glow when you follow this lead.';
  if (type==='interview') body = 'Ask the second question. Then present the clue about '+['a London call','a forged cheque','an original manuscript','a newspaper payment'][id]+'.';
  return head('A lead',title)+'<p>'+body+'</p>'+button('lead','Follow lead');
}
export function puzzle(s,id) {
  const {notes} = caseFile(s.variant);
  if (id===2 && !s.clues.includes(3)) return head('The piano','A brass inscription')+
    '<p class="quote">“Echo the first four notes of my record to find the original.”</p>'+button('spot:3','Examine the gramophone');
  if (id===5 && !s.clues.includes(2)) return head('The wall safe','Four brass wheels')+
    '<p>The combination is missing. A note under the dial reads “The piano holds the key.”</p>'+button('room:0','Go to the music room');
  const top = head(rooms[Math.floor(id/5)].name,spots[id][0]);
  const foot = `<div id="feedback" role="status"></div>${s.hints.includes(id)?'<p class="label">'+tips[id]+'</p>':link('tip:'+id,'Puzzle hint  ·  −25 from final bonus')}`;
  if (id===3) return top + `<div class="record"><span>Vale<br><i>Op. 13</i></span></div>
    <p>The label reads “13 turns in 10 seconds.” Set the speed in revolutions per minute.</p>
    <div class="actions">${[60,72,78,90].map(n=>button('rpm:'+n,n+' rpm','choice speed')).join('')}</div>
    ${button('play','Lower the needle')}` + foot;
  if (id===2) return top + `<p>Echo the opening of the record to release the hidden catch.</p>
    ${link('listen', 'Hear it again  ·  '+[...notes].join('  '))}
    <div class="piano">${[...keys].map(n=>button('note:'+n,n,'ivory')).join('')}</div><div id="played" aria-live="polite">— — — —</div>` + foot;
  if (id===5) return top + `<p>“Number the white keys from C, starting at 1. Play the same four.”</p>
    <div class="label">${[...notes].join(' &nbsp;·&nbsp; ')} &nbsp; / &nbsp; C D E F G A B</div>
    <div class="wheels">${Array.from({length:4},(_,n)=>`<div><button data-act="up:${n}" aria-label="Increase dial ${n+1}">+</button><output>0</output><button data-act="down:${n}" aria-label="Decrease dial ${n+1}">−</button></div>`).join('')}</div>
    ${button('unlock','Turn the handle')}`+foot;
  if (id===4) return top + `<p>A receipt, torn and tossed into the grate. Put the scraps in order from the top down.</p>
    <div id="scraps">${[2,0,3,1].map(n=>button('scrap:'+n,['THE DAILY TRUMPET','Paid £50 for','Sir Victor’s diagnosis.','Signed, A. Sen'][n],'scrap')).join('')}</div>
    <div id="assembled"></div>`+foot;
  if (id===13) return top + `<p>Something glints beneath the coins. Lift two coins at a time to find the matching pieces of blue glass.</p>
    <div class="pool">${Array.from({length:8},(_,n)=>button('coin:'+n,'<span>♛</span>','coin')).join('')}</div>`+foot;
}

export function accuse(s, answers) {
  if (!readyToAccuse(s)) {
    const missing=essential.filter(i=>!s.clues.includes(i));
    return head('A case to prove','Before you accuse')+`<p>Find the key evidence and expose all four lies. Each guest has a secret worth protecting.</p>
      <div class="stats"><span>${essential.length-missing.length} / ${essential.length} key clues</span><span>${s.exposed.length} / 4 lies</span></div>
      <div class="actions">${button('lead',objective(s)[0])}${link('hint','Get a lead')}</div>`;
  }
  const at=[0,1,2,3].find(i=>answers[i]===undefined);
  const index=at ?? 4;
  const previous=answers.map((a,i)=>button('revise:'+i,
    '<small>'+['Culprit','Motive','Method','Alibi'][i]+'</small><span>'+choices[i][a]+'</span>'+icon('right'),'choice recap')).join('');
  const pick = index===0 ?
    '<div class="gallery guests">'+guests.map((g,i)=>button('answer:0:'+i,face(i)+'<span>'+g.name+'</span>','tile')).join('')+'</div>' :
    index<4 ? '<div class="theories">'+choices[index].map((c,i)=>line('answer:'+index+':'+i,c)).join('')+'</div>' :
    '<p class="label">A mistaken accusation costs 50 bonus points.</p>';
  return head('The drawing room &nbsp;·&nbsp; '+(index<4?'Question '+(index+1)+' of 4':'The verdict'),prompts[index] ?? 'Your reconstruction') +
    previous + pick + '<div role="status" id="feedback"></div><div class="actions">' +
    (index===4 ? button('verdict','Present your case','red') : '') + link('book','Casebook')+'</div>';
}
export function menu(s) {
  return head('The Last Encore','Game menu')+
    `<div class="mix">${['music','effects'].map(k=>`<label>${k}<input id="${k}" type="range" value="${prefs[k]}" min="0" max="100"><output>${prefs[k]}</output></label>`).join('')}
    <label>Mute all<input type="checkbox" id="silent" ${prefs.mute?'checked':''}></label></div>
    <div class="menuGrid">${line('brief',s.chapter?'Chapter briefing':'How to play')+line('reset','Restart case')+
      (saves?line('rank','Leaderboard'):'') + line('privacy','Privacy') +
      (document.fullscreenEnabled?line('full',document.fullscreenElement?'Exit fullscreen':'Fullscreen'):'') + line('home','Arcade')}</div>
    <div class="label" id="status">${saveStatus}</div><div class="label">Personal best · ${s.best} / 2000</div>
    ${button('close','Resume')}`;
}
export const reset = () => head('Start over','Restart this case?')+
  '<p>You’ll lose all chapters, evidence and decisions in this investigation. Your personal best and audio settings will stay.</p>'+button('again','Restart')+link('menu','Cancel');

export function confrontation(s, round, picked) {
  const {culprit,evidence}=caseFile(s.variant), guest=guests[culprit];
  const {quote,prompt,pool}=objections[round];
  const cards=pool.map(id=> {
    const selected=picked.includes(id);
    return `<button class="tile proof" aria-pressed="${selected}" data-act="connect:${id}">
      ${detail(id)}<span>${evidence[id][0]}</span>${selected?icon('done'):''}
    </button>`;
  }).join('');
  return head('The drawing room &nbsp;·&nbsp; Objection '+(round+1)+' of 2',guest.name)+
    `<div class="defence">${face(culprit)}<p class="quote">${quote}</p></div>
    <p>${prompt}</p>
    <div class="gallery guests">${cards}</div>
    <div role="status" id="feedback">${picked.length?evidence[picked[0]][1]:'Choose two pieces of evidence.'}</div>`;
}
export function deduction(s) {
  const {culprit}=caseFile(s.variant);
  return head('Your deduction','A mechanical witness')+
    `<div class="linked">${detail(0)}${icon('arrow')}${detail(3)}</div>
    <p>${objections[0].explanation}</p><p class="quote">${guests[culprit].name} takes a step towards the door.</p>
    ${button('objection','One more thing…')}`;
}
