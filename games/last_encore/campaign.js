import { chapters, places, objects, cast, files, witnesses, inquiries, crossroads, aftermath,
  chapterStart, chapterIds, witnessIds, prerequisites } from './story.js';
import { readyToAccuse, corroboration, points } from './progress.js';
import { puzzles, shift, adjacent, routeValid, flip } from './puzzles.js';
import { guests, caseFile } from './case.js';
import { button, clue } from './views.js';
import { sound, playNotes } from './audio.js';
import { guide } from './scene.js';
import { episodes } from './episodes.js';
import { icon } from './icons.js';

const head=(tag,title)=>`<small>${tag}</small><h2 id="heading" tabindex="-1">${title}</h2>`;
const option=(act,label)=>button(act,label+icon('right'),'choice');
const link=(act,label)=>button(act,label,'link');
const row=html=>'<div class="actions">'+html+'</div>';
const portrait=i=>`<div role="img" aria-label="${cast[i][0]}" class="face newCast" style="background-position:${100*(i%2)}% ${100*Math.floor(i/2)}%"></div>`;
const image=i=>`<div class="vista" style="background-image:url(assets/${places[i][1]}.webp);background-position:center ${i%2?'bottom':'top'}"></div>`;
const photo=id=>{
  const [_,x,y]=objects[id], j=Math.floor(id/4);
  const px=Math.max(0,Math.min(100,(x-13)/.74)),py=Math.max(0,Math.min(34,(y-24)/1.52));
  return `<div class="sample" style="background-image:url(assets/${places[j][1]}.webp);background-position:${px}% ${py+(j%2)*66}%"></div>`;
};
const feedback='<div id="feedback" role="status"></div>';
const speaker=i=>cast[witnesses[i][0]][0];
const ordinal=c=>'Chapter '+chapters[c][0]+' · '+chapters[c][2];
function nextLead(s) {
  const unseen=chapterIds(s).filter(i=>!s.trail.includes(i));
  const id=unseen.find(i=>(prerequisites[i]||[]).every(n=>s.trail.includes(n)));
  const person=witnessIds(s).find(i=>!s.broken.includes(i) && s.trail.includes(corroboration[i]));
  if(person!==undefined)return ['Question '+speaker(person),'person:'+person];
  if(id!==undefined)return ['Inspect '+objects[id][0].toLowerCase(),'find:'+id];
  return [s.chapter===5?'Expose the killer':'Reconstruct the night','accuse'];
}
export function storyTask(s) {
  if (s.phase==='solved') return 'Read the epilogue';
  if (s.phase==='interlude') return 'Continue the story';
  return nextLead(s)[0];
}
function missing(s,id) {
  return (prerequisites[id]||[]).find(n=>!s.trail.includes(n));
}
function lineup(s) {
  return head(ordinal(s.chapter),'Witnesses')+'<div class="gallery duo">'+witnessIds(s).map(i=>{
    const who=witnesses[i][0], locked=who===3 && s.chapter===3 && !s.trail.includes(23);
    return button(locked?'find:23':'person:'+i,(locked?image(5):portrait(who))+
      '<span>'+(locked?'Find the passenger':speaker(i))+'</span><small>'+
      (locked?'Pull the brake':s.broken.includes(i)?'Lie exposed':cast[who][1])+'</small>','tile');
  }).join('')+'</div>';
}
function chat(s,i,topic) {
  const [who,claim,query,response,confession]=witnesses[i];
  const broken=s.broken.includes(i);
  const reply=topic===1?response:broken?confession:claim;
  const answers=option('talk:'+i+':0',broken?'Review admission':'Give your statement')+
    option('talk:'+i+':1',query)+(broken?'<small>Lie exposed · +20</small>':s.heard.includes(i*2)?button('offer:'+i,'Present evidence'):'');
  return `<div class="split interview"><div class="portrait">${portrait(who)}</div><section>
    ${head(cast[who][1],speaker(i))}<p class="quote">“${reply}”</p>
    ${answers}${link('suspects','All witnesses')}</section></div>`;
}
function inventory(s,ids,cmd) {
  return '<div class="inventory">'+ids.map(i=>button(cmd+i,photo(i)+'<span>'+files[i][0]+'</span>','choice item')).join('')+'</div>';
}
function archive(s,chapter) {
  const ids=s.trail.filter(n=>Math.floor(n/8)===chapter-1);
  const choices=chapters.slice(0,s.chapter+1).map(([num,title],i)=>
    button('archive:'+i,num,'tab '+(chapter===i?'selected':''))).join('');
  const previous = s.choices[chapter]!==undefined ? '<p class="label">Your choice · '+crossroads[chapter][2][s.choices[chapter]]+'</p>':'';
  const statements=chapter?witnessIds({chapter}).filter(i=>s.broken.includes(i)).map(i=>
      '<details><summary>'+speaker(i)+' · admission</summary><p>“'+witnesses[i][4]+'”</p></details>').join(''):'';
  const items=chapter?inventory(s,ids,'recall:'):'<div class="inventory">'+s.clues.map(i=>
    button('earlier:'+i,caseFile(s.variant).evidence[i][0],'choice')).join('')+'</div>';
  return head('Casebook · '+(s.trail.length+s.clues.length)+' / 55 clues · '+points(s)+' points',chapters[chapter][1])+
    '<div class="tabs">'+choices+'</div>'+previous+statements+
    (chapter && !ids.length?'<p>Search both locations to fill this chapter.</p>':items)+link('brief','Chapter briefing');
}
function reveal(s,id,newFind=false,review=false) {
  const [label,text]=files[id];
  const chapter=Math.floor(id/8)+1;
  return `<div class="sceneFrame">${image(Math.floor(id/4))}
    <section>${head(newFind?'Clue found · +15':places[Math.floor(id/4)][0],label)}
    <p>${text}</p>${row(button(review?'archive:'+chapter:'close',review?'Casebook':'Continue')+
       (newFind && corroboration.includes(id)?link('suspects','Question witnesses'):''))}</section></div>`;
}
function sceneMap(s) {
  return head(ordinal(s.chapter),chapters[s.chapter][1])+'<div class="gallery duo">'+[0,1].map(i=>{
    const j=2*(s.chapter-1)+i;
    return button('room:'+i,image(j)+'<span>'+places[j][0]+'</span><small>'+
      (i===s.room?'Here · ':'')+s.trail.filter(n=>Math.floor(n/4)===j).length+' / 4 clues</small>','tile');
  }).join('')+'</div>'+link('brief','Story so far');
}
function chapterPage(s) {
  const c=s.chapter;
  return '<div class="sceneFrame">'+image(2*c-2)+'<section>'+head(ordinal(c),chapters[c][1])+
    '<p class="quote">'+crossroads[c-1][3][s.choices[c-1]]+'</p><p>'+chapters[c][3]+'</p>'+
    row(button('close','Investigate')+link('hint','Follow a lead'))+'</section></div>';
}
function encounter(s,beat) {
  const [location,title,body,actions]=episodes[s.chapter][beat];
  const controls=actions ? actions.map((text,i)=>option('respond:'+i,text)).join('') : button('respond:0','Continue');
  return '<div class="sceneFrame">'+image(location)+'<section>'+
    head(places[location][0]+' · '+(beat+1)+' of '+episodes[s.chapter].length,title)+
    '<p>'+body+'</p>'+controls+feedback+'</section></div>';
}
function interlude(s) {
  const c=s.chapter, [title,body,choices]=crossroads[c];
  const confession=c===0?'<p class="quote">“'+guests[caseFile(s.variant).culprit].confession+'”</p>':'';
  const intro=c===0?guests[caseFile(s.variant).culprit].name+' confesses':'Chapter '+chapters[c][0]+' complete';
  return head(intro,title)+confession+'<p>'+body+'</p>'+choices.map((text,i)=>option('branch:'+i,text)).join('');
}
function epilogue(s) {
  return '<div class="sceneFrame">'+image(9)+'<section>'+head('The end · '+points(s)+' / 2000','The last word')+
    aftermath(s).map(p=>'<p>'+p+'</p>').join('')+'<div class="label">'+(s.clues.length+s.trail.length)+
    ' clues · 14 lies exposed · Best '+s.best+'</div>'+row(button('replay','A different culprit')+link('book','Casebook'))+'</section></div>';
}
function deduction(s,answers) {
  const [lead,act]=nextLead(s);
  if (!readyToAccuse(s))return head(ordinal(s.chapter),'More to uncover')+
    '<p>Inspect both scenes and press each witness on a lie.</p><div class="stats"><span>'+
    (s.trail.length-chapterStart(s))+' / 8 clues</span><span>'+(s.broken.length-(s.chapter-1)*2)+
    ' / 2 lies</span></div>'+row(button(act,lead)+link('book','Casebook'));
  const questions=inquiries[s.chapter-1], pos=questions.findIndex((_,i)=>answers[i]===undefined);
  const review=answers.map((a,i)=>option('edit:'+i,questions[i][1][a])).join('');
  const options=pos<0 ? row(button('deduce',s.chapter===5?'Name the killer':'Test theory','red'))+
    '<p class="label">A wrong theory costs 50 bonus points.</p>' :
    '<div class="theories">'+questions[pos][1].map((a,i)=>option('pick:'+pos+':'+i,a)).join('')+'</div>';
  return head(ordinal(s.chapter),pos<0?'Your reconstruction':questions[pos][0])+review+options+feedback+link('book','Casebook');
}

function startPuzzle(id) {
  const [kind,,,key]=puzzles[id];
  return {id,kind,key,pattern:key,code:'',offset:0,order:[],path:[0]};
}
function lockView(s,p) {
  const {id,kind,key,pattern,code,offset,order,path}=p;
  const [,title,instruction,,tip]=puzzles[id];
  let controls='';
  if (kind==='keys') {
    const keys=/^\d+$/.test(key)?'1234567890':'CDEFGAB';
    controls='<div class="display">'+[...code.padEnd(key.length,'·')].join(' ')+'</div>'+
      '<div class="keypad">'+[...keys].map(k=>button('type:'+k,k,'pad')).join('')+'</div>';
  }
  if (kind==='circuit') controls='<div class="switches">'+[...pattern].map((on,i)=>
    '<button aria-pressed="'+(on==='1')+'" data-act="flip:'+i+'"><i></i>'+(i+1)+'</button>').join('')+'</div>';
  if (kind==='wheel') controls='<div class="wheel">'+button('turn:-1',icon('left'),'round')+
    '<div class="display">'+shift(key,offset)+'</div>'+button('turn:1',icon('right'),'round')+'</div>'+button('read','Decipher');
  if (kind==='order') {
    const pieces=key.split('|');
    controls='<div class="sorting">'+[2,0,3,1].map(i=>button('sort:'+i,pieces[i],'scrap')).join('')+
       '<div class="display">'+order.length+' / 4</div></div>';
  }
  if (kind==='route')controls='<div class="route">'+[...key].map((v,i)=>
    '<button data-act="step:'+i+'" '+(v==='#'?'disabled':'')+' class="'+(path.includes(i)?'passed':'')+
    '">'+(i===path.at(-1)?'◆':i===15?'⚑':v==='#'?'×':path.includes(i)?path.indexOf(i)+1:'·')+'</button>').join('')+'</div>';
  const context=(prerequisites[id]||[]).map(n=>'<details><summary>'+files[n][0]+'</summary><p>'+files[n][1]+'</p></details>').join('');
  return head(objects[id][0],title)+'<p>'+instruction+'</p>'+context+controls+feedback+
    row(link('clear','Reset puzzle')+(s.tips.includes(id)?'<p class="label">'+tip+'</p>':link('tip2','Hint · −25 bonus')));
}
export function campaign({get,show,close,save,checkpoint,event,finish,feedback:warn,travel}) {
  let lock,answers=[],beat=0;
  const clear=()=>{answers=[];lock=null;beat=0;};
  const handle=(act,id,extra)=>{
    const s=get(), n=Number(id), c=s.chapter;
    const continueScene=()=>{
      if(c && beat<episodes[c].length) show('chapter',encounter(s,beat));
      else show('interlude',interlude(s));
    };
    const complete=()=>{
      checkpoint();
      s.phase='interlude';
      clear();save();checkpoint();sound('win');
      continueScene();
    };
    if(act==='conclude'){complete();return true;}
    if(s.phase==='interlude' && ['accuse','lead','brief','hint'].includes(act)){
      continueScene();return true;
    }
    if(act==='respond' && c && s.phase==='interlude'){
      const [,,,actions,answer,hints]=episodes[c][beat];
      if(actions && answer!==n)warn(hints[n]);
      else {
        if(c===2 && beat===1)playNotes('DA');
        else if(c===4 && beat===1)playNotes('FCE');
        else sound(actions?'page':'lie');
        beat++;continueScene();
      }
      return true;
    }
    if(act==='branch'){
      if(s.phase!=='interlude')return true;
      s.choices.push(n);
      if(c===5) {
        s.phase='solved';
        save(); checkpoint(); finish();sound('win');show('chapter',epilogue(s));
      } else {
        s.chapter++;s.phase='active';s.room=0;
        clear();save();checkpoint();sound('move');show('chapter',chapterPage(s));
      }
      return true;
    }
    if(!c)return false;
    const inspect=i=>{
      if(s.trail.includes(i))return show('chapter',reveal(s,i));
      const dependency=missing(s,i);
      if(dependency!==undefined) return show('barrier',head(objects[i][0],'A missing link')+
        '<p>Inspect the '+objects[dependency][0].toLowerCase()+' in '+places[Math.floor(dependency/4)][0].toLowerCase()+' first.</p>'+
        button('find:'+dependency,'Show me'));
      if(!puzzles[i])return discover(i);
      lock=startPuzzle(i);
      show('lock',lockView(s,lock));
    };
    const discover=i=>{
      if(!s.trail.includes(i)) {
        s.trail.push(i);save();event('discovery');sound('clue');
        if(s.trail.filter(n=>Math.floor(n/4)===Math.floor(i/4)).length===4)checkpoint();
      }
      show('chapter',reveal(s,i,true));
    };
    const redraw=()=>{
      const sheet=document.getElementById('sheet'), y=sheet.scrollTop;
      const active=document.activeElement?.dataset.act;
      show('lock',lockView(s,lock));
      if(lock.kind==='order')sheet.querySelectorAll('.scrap').forEach(b=>{
        const rank=lock.order.indexOf(Number(b.dataset.act.split(':')[1]));
        if(rank>=0){b.disabled=true;b.textContent=(rank+1)+' · '+b.textContent;}
      });
      if(active)sheet.querySelector('[data-act="'+active+'"]')?.focus({preventScroll:true});
      sheet.scrollTop=y;
    };
    switch(act) {
      case 'prev':case 'next': travel(1-s.room);break;
      case 'map':show('map',sceneMap(s));break;
      case 'brief':show('chapter',chapterPage(s));break;
      case 'book':case 'archive': show('book',archive(s,act==='book'?c:n));break;
      case 'earlier':show('clue',clue(s,n,false,true).replace('data-act="book"','data-act="archive:0"'));break;
      case 'recall':show('chapter',reveal(s,n,false,true));break;
      case 'suspects':show('suspects',lineup(s));break;
      case 'trail':inspect(n);break;
      case 'find':travel(Math.floor((n-chapterStart(s))/4));guide(n);break;
      case 'hint':case 'lead':{
        if(s.phase==='solved'){show('chapter',epilogue(s));break;}
        const [text,cmd]=nextLead(s);
        if(act==='lead')return handle(...cmd.split(':'));
        const i=Number(cmd.split(':')[1]);
        show('hint',head(ordinal(c),text)+'<p>'+(cmd.startsWith('person')?
          'Challenge their statement using the evidence about '+files[corroboration[i]][0].toLowerCase()+'.':
          cmd.startsWith('find')?'Search '+places[Math.floor(i/4)][0].toLowerCase()+'. Follow the light to the next clue.':
          'Read the witness admissions in your casebook before you present your theory.')+'</p>'+button(cmd,'Follow lead'));break;
      }
      case 'person':case 'talk':{
        const topic=Number(extra||0);
        if(!s.heard.includes(2*n+topic) && s.phase==='active'){
          s.heard.push(2*n+topic);save();
        }
        show('interview',chat(s,n,topic));break;
      }
      case 'offer':show('present',head('Challenge '+speaker(n),'Disprove the statement')+
        '<p class="quote">“'+witnesses[n][1]+'”</p>'+inventory(s,s.trail.filter(i=>i>=chapterStart(s)),'counter:'+n+':')+
        feedback+link('close','Keep searching'));break;
      case 'counter':
        if(Number(extra)!==corroboration[n])warn('“What does that prove?” Try a different exhibit.');
        else if(!s.broken.includes(n)){
          s.broken.push(n);save();checkpoint();event('contradiction');sound('lie');show('interview',chat(s,n,0));
        }
        break;
      case 'accuse':case 'pick':case 'edit':
        if(act==='pick')answers[n]=Number(extra);
        if(act==='edit')delete answers[n];
        if(s.phase==='solved')show('chapter',epilogue(s));else show('accuse',deduction(s,answers));
        break;
      case 'deduce':{
        const wrong=inquiries[c-1].find((q,i)=>answers[i]!==q[2]);
        event('accusation');
        if(wrong){s.mistakes=Math.min(99,s.mistakes+1);save();warn(wrong[3]);}
        else complete();
        break;
      }
      case 'clear':lock=startPuzzle(lock.id);redraw();break;
      case 'tip2':
        if(!s.tips.includes(lock.id)){s.tips.push(lock.id);save();event('hint');}
        redraw();document.getElementById('sheet').scrollTop=10000;break;
      case 'type':{
        if(/[A-G]/.test(id))playNotes(id);else sound('tick');
        lock.code+=id;
        if(lock.code===lock.key)discover(lock.id);
        else if(lock.code.length===lock.key.length){lock.code='';redraw();warn('No response. Try the sequence again.');}
        else redraw();
        break;
      }
      case 'sort':
        if(lock.order.length!==n)warn('That belongs later in the sequence.');
        else {sound('page');lock.order.push(n);if(lock.order.length===4)discover(lock.id);else redraw();}
        break;
      case 'flip':
        sound('lock');lock.pattern=flip(lock.pattern,n);
        if(lock.pattern==='11111')discover(lock.id);else redraw();
        break;
      case 'turn':lock.offset=(lock.offset+n+26)%26;sound('tick');redraw();break;
      case 'read':
        if(lock.offset===({6:23,28:21,32:22})[lock.id])discover(lock.id);
        else warn('The letters are still scrambled.');
        break;
      case 'step':
        if(lock.path.includes(n)){lock.path=lock.path.slice(0,lock.path.indexOf(n)+1);redraw();}
        else if(adjacent(lock.path.at(-1),n)) {
          lock.path.push(n);sound('tick');
          if(routeValid(lock.path,lock.key))discover(lock.id);
          else {redraw();if(n===15)warn('You missed a section. Tap an earlier step to retrace.');}
        }else warn('Move one space horizontally or vertically. Tap a visited space to retrace.');
        break;
      default:return false;
    }
    return true;
  };
  return {handle,clear};
}
