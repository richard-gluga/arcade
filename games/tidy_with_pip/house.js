import {rooms, tour, places, forPlace, prizes, tasks} from './game.mjs';
import {surface} from './draw.js';
import {piece, miniature, paintPip} from './art.js';

const symbols = {
  Playroom:['duck','car','book'], Laundry:['shirt','stripe','dot'], 'Art room':['blue','green','red'],
  Kitchen:['apple','cup','plate'], Bedroom:['littleBear','bigBear','littleBear'],
  Bathroom:['blueTowel','duck','redTowel'], Garden:['leaf','flower','fork'],
};

export function decorations(house,scene) {
  return tour.filter(i=>rooms[i].place===scene.place && house.wins[i]).map(i=>prizes[rooms[i].id]);
}

export function showHouse(album,house,enter) {
  album.innerHTML=`<h1>Pip’s Happy Home</h1><div class="cottage"><div class="roof"></div><div class="rooms"></div></div>`;
  const grid=album.querySelector('.rooms');
  const ordered = places.filter(n=>n!=='Garden').concat('Garden');
  for (const name of ordered) {
    const i=forPlace(house,name);
    const scene=rooms[i];
    const rewards=decorations(house,scene);
    const options=tour.filter(j=>rooms[j].place===name);
    const button=document.createElement('button');
    button.className='tile';
    button.setAttribute('aria-label',name+' · '+scene.title);
    button.innerHTML='<canvas></canvas><span></span>';
    button.lastChild.textContent=name;
    grid.append(button);
    button.style.gridColumn= name==="Garden"?"1/-1":"auto";
    const width=button.clientWidth,height=button.clientHeight;
    const a=surface(button.firstChild,width,height);
    const {oval,rect,shade,star}=a;
    const base=height*.7;
    rect(0,0,width,height,0,shade(0,base,...scene.wall));
    rect(0,base,width,height-base,0,name==='Garden'?'#95cf68':'#f5b677');
    rect(0,base-6,width,7,0,'#fff1bc');
    const x=width*.5;
    const s=Math.min(height*.82,width*.4);
    const spacing=Math.min(width*.256,s*.75);
    oval(x,base,width*.428,height*.084,scene.rug[0]);
    symbols[name].forEach((k,j)=>{
      miniature(a,x+(j-1)*spacing,base-s*(j===1?.47:.33),s*(j===1?.98:.68),(j-1)*16,k);
    });
    const side=Math.min(width*.185,height*.34);
    rewards.forEach((kind,j)=>miniature(a,side*(j+.64),side*.61,side,0,kind));
    for(let j=0;j<options.length;j++) {
      const on=house.wins[options[j]];
      star(width-side*(j*.84+.56),side*.5,side*.62,on?'#ffcc2c':'#fff9df',on?'#b96726':'#bf8f67');
    }
    button.onclick=()=>enter(i);
  }
}

const words = [
  ['Pick it up!', 'car'], ['Find its home!', 'book'], ['One little block,','coralBlock'],
  ['two little shoes,','left','right'], ['pop them away,','cup'], ['dance if you choose!', 'flower'],
  ['Pick it up!','duck'], ['Find its home!', 'dot','dot'], ['Room for a wiggle!', 'kitten'], ['Room to roam!', 'moon'],
];

export function sing(mission,audio) {
  const line = mission.querySelector('.lyrics');
  if (!line || mission.hidden) return;
  line.hidden = audio.muted || !audio.music;
  if (line.hidden) return;
  const index = Math.floor(audio.tune.currentTime/2.4) % words.length;
  if (line.dataset.index === String(index)) return;
  line.dataset.index = index;
  const [text,...icons] = words[index];
  line.querySelector('span').textContent=text;
  const a=surface(line.firstChild,140,96);
  icons.forEach((kind,i)=>miniature(a,70+(i-(icons.length-1)/2)*58,48,icons.length===1?93:69,0,kind));
}

export function showMission({mission,scene,game,house,audio,save,after}) {
  const [clip,title,icons]=tasks[scene.id];
  mission.innerHTML=`<h1>Your turn at home!</h1>
    <div class="card"><h2 role="status"></h2><div class="illustration">
    <button class="friend" aria-label="Hear it again"><canvas></canvas></button><canvas class="job"></canvas></div>
    <div class="lyrics" hidden><canvas></canvas><span></span></div></div>
    <div class="responses"><button class="action did">I did it!</button><button class="action onward">Next →</button></div>`;
  const titleBox = mission.querySelector('h2');
  const friend = mission.querySelector('.friend');
  const did = mission.querySelector('.did');
  const onward = mission.querySelector('.onward');
  titleBox.textContent = title;
  const job = mission.querySelector('.job');
  const a=surface(job,540,320);
  const size=icons.length===3 ? 192 : icons.length===2 ? 250 : 315;
  icons.forEach((kind,i)=>miniature(a,270+(i-(icons.length-1)/2)*size*.86,159,size,i%2?8:-7,kind));
  const happy = () => {
    titleBox.textContent='You did it!';
    paintPip(friend.firstChild,{w:320,h:320},true);
    friend.classList.add('happy');
    did.hidden=true;
    const stars=surface(job,540,320);
    for (const [x,y,s] of [[81,145,137],[457,145,137],[270,164,250]]) stars.star(x,y,s,'#ffda44','#d17b25');
  };
  paintPip(friend.firstChild,{w:320,h:320},false);
  if (game.did) happy();
  friend.onclick=()=>audio.say(game.did?'helped':clip);
  did.onclick=()=>{
    game.did=true;
    house.missions[game.room]=true;
    save();
    happy();
    audio.note(4);
    audio.say('helped','cheer');
    onward.focus({preventScroll:true});
  };
  onward.onclick=after;
  sing(mission,audio);
  return game.did?'helped':clip;
}
