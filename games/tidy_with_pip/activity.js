import {surface} from './draw.js';
import {piece, miniature, paintPip, bed} from './art.js';
import {stroke} from './sketch.js';
import {numbers} from './game.mjs';

// Playtime and cleanup use the same objects. Repaint from the saved taps
// on resize so turning a phone never resets a tower or a drawing.
export function playtime(api) {
  const {game, scene, view, area, make, position, sound, prompt, finish, change, pip, save, motion, usingKeys} = api;
  const steps = game.steps;
  const pieces = scene.pieces.slice(0,game.count);
  const ready = pieces.length === steps.length;
  const tap = (index) => {
    if (steps.includes(index)) return;
    steps.push(index);
    sound.note(steps.length-1);
    change();
  };
  function thing(i, kind = pieces[i][0], label = pieces[i][1], box = view.pieces[i]) {
    const b = make(area,label);
    b.className = 'play-piece';
    position(b,box);
    piece(b.firstChild,box,kind);
    return b;
  }

  if (scene.id === 'stack') {
    const box = view.homes[1];
    const button = make(area, ready ? 'Knock the tower down' : 'Add a block');
    button.id = 'tower';
    button.classList.toggle('ready',ready);
    position(button,box);
    const a = surface(button.firstChild,box.w,box.h,400);
    a.oval(200,293,130,15,'#8f49253a');
    a.rect(66,269,268,26,11,'#ffcf74','#985633',5);
    a.rect(82,275,234,5,2,'#fff1b6');
    for(let i=0;i<3;i++) {
      if (steps.length>i) miniature(a,200,227-i*84,104,0,pieces[steps[i]][0]);
      else {
        a.c.setLineDash([10,10]);
        a.rect(158,188-i*84,84,79,10,'#ffffff63','#9b6c54',4);
        a.c.setLineDash([]);
      }
    }
    button.onclick = () => {
      if (ready) return finish();
      const i = pieces.findIndex((_,j) => !steps.includes(j));
      tap(i);
      sound.say(steps.length === 3 ? 'crash' : numbers[steps.length-1]);
    };
    pieces.forEach((p,i) => {
      if (steps.includes(i)) return;
      thing(i).onclick = buttonForBlock;
      function buttonForBlock() {
        tap(i);
        sound.say(steps.length === 3 ? 'crash' : numbers[steps.length-1]);
      }
    });
    prompt(ready ? 'Knock it down!' : scene.title,ready ? 'crash' : scene.id);
    return;
  }
  prompt(scene.title,scene.id);
  const {rug,homes,portrait} = view;
  const side = homes[1];
  const big = {x:rug.x,y:rug.y,w:Math.min(rug.w*.89,rug.h*1.15)};
  big.h = big.w*.78;

  // One-button activities keep their last pose until the child touches it.
  function panel(box,label,draw,action=finish) {
    const b=make(area,label);
    b.className='play-piece';
    position(b,box);
    draw(surface(b.firstChild,box.w,box.h,400));
    b.onclick=action;
    return b;
  }
  function complete(box) {
    const b=panel(box,'Ready to tidy',a=>{
      a.oval(200,160,128,128,'#106451');
      a.oval(200,148,126,126,a.shade(23,274,'#42d399','#109476'),'#fff9db',10);
      a.path('M133 150L184 202L272 100',null,'white',32);
    });
    b.classList.add('ready');
    prompt('Let’s tidy up!','ready');
  }
  function added(i) {
    tap(i);
    if (steps.length === game.count) sound.say('ready');
    else sound.say(numbers[steps.length-1]);
  }
  if (scene.id === 'draw') {
    const size=Math.min(rug.w*.21,Math.max(49,rug.h*.31));
    const lines=game.lines ??= [];
    const tool=steps[0] ?? 0;
    const paper={x:rug.x,y:rug.y-size*.53,w:Math.min(rug.w*.74,(rug.h-size)*1.84),h:Math.min(rug.h*.59,rug.h-size-7)};
    const pad=make(area,'Make a mark on the paper');
    pad.id='paper';
    position(pad,paper);
    const a=surface(pad.firstChild,paper.w,paper.h,400);
    a.c.scale(1,paper.h*2/paper.w);
    lines.forEach(line=>stroke(a,line));
    const check=()=>{
      if (area.querySelector('.ready')) return;
      area.parentElement.querySelector('[data-home=brushes]').hidden=true;
      const w=homes[1].w*.82;
      complete({...homes[1],w,h:w*.78});
    };
    if (lines.length) check();
    let line;
    const mark=e=>{
      const r=pad.getBoundingClientRect();
      const v=(x,max)=>Math.max(0,Math.min(max,Math.round(x*max)));
      line.push(v((e.clientX-r.left)/r.width,400),v((e.clientY-r.top)/r.height,200));
      stroke(a,line.length>3 ? [tool,...line.slice(-4)] : line);
    };
    pad.onpointerdown=e=>{
      if(!e.isPrimary) return;
      pad.setPointerCapture(e.pointerId);
      line=[tool];
      mark(e);
    };
    pad.onpointermove=e=>{
      if(line && line.length<401 && pad.hasPointerCapture(e.pointerId)) mark(e);
    };
    pad.onlostpointercapture=()=>{
      if (!line) return;
      lines.push(line);
      line=null;
      if (lines.length>48) lines.shift();
      sound.note(tool);
      check();
      save();
    };
    pad.onclick=e=>{
      if (e.detail!==0) return;
      if (lines.length>=48) lines.shift();
      lines.push([tool,65,126,146,57,230,122,318,52]);
      change();
    };
    pieces.forEach(([kind,name],i)=>{
      const b=thing(i,kind,name,{x:rug.x+(i-(game.count-1)/2)*size*1.09,
        y:rug.y+rug.h*.302,w:size,h:size});
      b.classList.toggle('ink',tool===i);
      b.onclick=()=>{
        game.steps=[i];
        if (!lines.length || usingKeys()) {
          if (lines.length>=48) lines.shift();
          lines.push([i,48+70*i,78,103+70*i,35,125+70*i,84]);
        }
        sound.note(i);
        change();
      };
    });
    return;
  }
  if (scene.id === 'dress') {
    paintPip(pip.firstChild,view.pip,ready,steps.map(i=>pieces[i][0]));
    pieces.forEach((p,i)=>{
      if (!steps.includes(i)) thing(i).onclick=()=>added(i);
    });
    if (ready) complete(big);
    return;
  }
  if (scene.id === 'toyplay') {
    const car=thing(2);
    const duck=thing(1);
    const book=thing(0);
    for (const b of [car,duck,book]) b.onclick=()=>{
      if(b.disabled) return;
      b.disabled=true;
      sound.pop();
      const pt=view.pieces[2];
      const dx=view.rug.x-pt.x;
      const frames=b===car ? [{},{transform:'translateX('+dx+'px) rotate(-8deg)'},{}]
        : [{},{transform:'translateY(-25%) rotate(18deg)'},{}];
      b.animate(frames,{duration:motion.matches?0:720,easing:'ease-in-out'}).onfinish=()=>{
        if (area.contains(b)) finish();
      };
    };
    return;
  }
  if (scene.id === 'apples') {
    const tree=make(area,'Apple tree');
    tree.disabled=true;
    position(tree,rug);
    const a=surface(tree.firstChild,rug.w,rug.h);
    a.rect(rug.w*.455,rug.h*.33,rug.w*.09,rug.h*.64,14,'#ae633d','#743f2f',4);
    for (const pt of view.pieces) {
      const x=pt.x-rug.x+rug.w/2, y=pt.y-rug.y+rug.h/2;
      a.oval(x,y,pt.w*.69,pt.h*.58,a.shade(y-pt.h*.5,y+pt.h*.5,'#8bdb53','#37834a'),'#337050',5);
    }
    pieces.forEach(([kind,label],i)=>{
      const box=view.pieces[i];
      if (steps.includes(i)) {
        const k=steps.indexOf(i);
        const w=side.w*.42;
        const item=thing(i,kind,label,{x:side.x+(k===0?-.24:k===1?.24:0)*side.w,
          y:side.y+(k===2?-.22:.12)*side.h,w,h:w});
        item.disabled=true;
        item.className='picked';
      } else thing(i).onclick=()=>{tap(i);sound.say(numbers[steps.length-1]);};
    });
    if (ready) complete(big);
    return;
  }
  if (scene.id === 'picnic') {
    pieces.forEach(([kind,label],i)=>{
      const j=steps.indexOf(i);
      if (j<0) {
        const item=thing(i);
        item.onclick=()=>added(i);
      } else {
        const spot=view.pieces[i];
        const b=panel(spot,'Picnic place',a=>{
          a.oval(200,200,190,190,'#fff8d4','#e6a95d',7);
          miniature(a,200,200,324,0,kind);
          if(kind==='plate')miniature(a,200,195,190,0,'apple');
          else a.oval(172,114,79,14,'#ffb01b');
        });
        b.className='picked';
        b.disabled=true;
      }
    });
    if (ready) complete(side);
    return;
  }
  if (scene.id === 'splash') {
    if (ready) {
      prompt('Duck in the bath!', 'ready');
      panel(big,'Put the duck in the bath',a=>{
        a.oval(200,197,182,85,'#77e4fa','#195e93',7);
        a.path('M22 193Q21 289 102 289H305Q380 289 379 193Z','#fafbff','#195e93',6);
        a.rect(8,181,384,36,18,'#b9f4ff','#195e93',7);
        miniature(a,200,103,199,0,'duck');
      });
      return;
    }
    pieces.forEach((_,i)=>{
      if (steps.includes(i)) return;
      const box=view.pieces[i];
      panel(box,'Pop a bubble',a=>{
        a.oval(200,200,171,171,a.shade(29,371,'#ccffffc4','#d5f7ff59','#74e3ffed'),'#fff',8);
        if(i===2) miniature(a,200,200,258,0,'duck');
        a.path('M74 140Q102 77 170 65',null,'white',22);
        a.oval(220,67,15,12,'white');
        a.path('M307 276Q278 312 238 324',null,'#ffe0f9',18);
      },()=>{sound.pop();tap(i);});
    });
    return;
  }
  if (scene.id === 'wind') {
    panel(big,'Blow the leaves',a=>{
      a.path('M32 146H288C400 146 365-5 273 63M35 213H222Q303 213 254 279',null,'#267a85',33);
      a.path('M32 146H288C400 146 365-5 273 63M35 213H222Q303 213 254 279',null,'white',20);
      miniature(a,105,73,138,20,'amber');
      miniature(a,333,210,141,18,'leaf');
    });
    return;
  }
  if (scene.id === 'bed') {
    const button=panel(big,'Make the bed',a=>bed(a,false,[],!steps.length),()=>{
      if (steps.length) return finish();
      tap(0);
      sound.say('ready');
    });
    button.onpointerdown = e=>button.setPointerCapture(e.pointerId);
    if(steps.length) {
      complete({...big,w:big.w*.47,h:big.h*.47});
    } else {
      const a=button.firstChild.getContext('2d');
      a.lineCap=a.lineJoin='round';
      for(const color of ['#216f80','#fff4c9']) {
        a.strokeStyle=color;
        a.lineWidth=color==='#216f80'?31:16;
        a.stroke(new Path2D('M200 225V116M153 164L200 116L247 164'));
      }
    }
    return;
  }
  if(scene.id==='spin') {
    const b=panel(big,'Spin the washing',a=>{
      a.rect(51,5,298,301,26,'#fffcf0','#235477',7);
      a.rect(74,23,104,29,9,'#b1e1ec','#235477',5);
      a.oval(286,38,17,17,'#ff8356','#943a3d',5);
      a.oval(200,176,108,108,'#bdeffc','#235477',6);
      a.oval(200,176,87,87,'#528cc3','#235477',6);

    },()=>{
      if(b.disabled) return;
      b.disabled=true;
      sound.pop();
      drum.animate([{transform:'rotate(0deg)'},{transform:'rotate(720deg)'}],
        {duration:motion.matches?0:850,easing:'ease-in-out'}).onfinish=()=>{if(area.contains(b)) finish();};
    });
    const drum=document.createElement('canvas');
    drum.className='drum';
    b.append(drum);
    const a=surface(drum,210,210,200);
    miniature(a,76,84,117,-68,'dot');
    miniature(a,124,115,115,95,'stripe');
  }
}
