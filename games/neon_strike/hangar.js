/* Flight-deck illustrations reuse the combat sprites. Presentation never advances combat. */
(() => {
  'use strict';
  const colors=StrikeFighters.ships.map(s=>s.color),TAU=Math.PI*2;
  const families={reactor:'core',glass:'core',rally:'core',crit:'target',cycler:'guns',overclock:'guns',rack:'rack',echo:'guns',splitter:'guns',signature:'signature',
    plating:'armor',aegis:'shield',capacitor:'shield',barrier:'shield',retaliation:'shield',graze:'shield',repair:'repair',
    thrusters:'engine',chrono:'time',tractor:'magnet',magnet:'magnet',bounty:'salvage',salvager:'salvage',ordnance:'nova',nova:'nova',burn:'burn',arc:'arc',drone:'drone'};
  const droneImages=new Map();
  function line(c,x,y,tx,ty,color,width=1){c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(tx,ty);c.stroke();}
  function ring(c,x,y,r,color,width=1,start=0,end=TAU){c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.arc(x,y,r,start,end);c.stroke();}
  function sprite(c,image,x,y,size,angle=0,alpha=1){if(!image)return;c.save();c.translate(x,y);c.rotate(angle);c.globalAlpha=alpha;c.drawImage(image,-size/2,-size/2,size,size);c.restore();}
  function base(c,color,t){
    const glow=c.createRadialGradient(240,175,20,240,175,230);glow.addColorStop(0,color+'25');glow.addColorStop(1,'#06132000');c.fillStyle=glow;c.fillRect(0,0,480,320);
    c.save();c.strokeStyle=color+'16';c.lineWidth=1;
    for(let y=20;y<320;y+=30)line(c,18,y,462,y,color+'12');
    for(let x=30;x<480;x+=40)line(c,x,0,x,320,color+'12');
    c.translate(240,239);c.scale(1,.35);ring(c,0,0,160,color+'35');ring(c,0,0,135,color+'20');ring(c,0,0,165,color+'88',2,t*.2,t*.2+1.5);c.restore();
    for(const x of [18,462])for(const y of [16,304]){const dx=x<240?1:-1,dy=y<160?1:-1;line(c,x,y,x+20*dx,y,color+'80');line(c,x,y,x,y+12*dy,color+'80');}
    for(let i=0;i<6;i++){const x=35+i*82,y=310-((t*21+i*49)%285);c.fillStyle=color+'70';c.fillRect(x,y,2,2);}
  }
  function aircraft(c,r,ship,x,y,size,t,angle=0){
    c.save();c.translate(x,y);c.rotate(angle);
    sprite(c,r.sources['shadowPlayer'+ship],12,18,size*1.08,0,.4);
    c.globalCompositeOperation='lighter';
    for(const side of [-1,1]){c.globalAlpha=.7;c.drawImage(r.sources.flame,side*size*.13-size*.035,size*.26,size*.07,size*(.3+Math.sin(t*5)*.025));}
    c.globalAlpha=1;c.globalCompositeOperation='source-over';sprite(c,r.sources['player'+ship],0,0,size);
    if(ship>=3){c.globalCompositeOperation='lighter';StrikeFighterArt.mounts(StrikeFighterArt.canvasPainter(c,r),ship,0,0,size,0,r.reduced?0:t);}
    c.restore();
  }
  function weapon(c,r,ship,level,t,color){
    if(ship>=3){StrikeFighterArt.preview(c,r,ship,level,t,color);return;}
    c.save();c.globalCompositeOperation='lighter';
    const count=ship===0?[2,3,5,5,7][level-1]:ship===1?(level>=5?3:level>=3?2:1):[2,3,4,4,6][level-1];
    for(let i=0;i<count;i++){
      const side=i-(count-1)/2,reach=ship===2?StrikeBalance.titanWeapon(level).range/740*170:170;
      for(let j=0;j<3;j++){
        const u=(t*(ship===2?.55:ship===1?1.1:.85)+j/3)%1,dy=u*reach;
        const x=240+side*(ship===1?20:12)+(ship===0?side*dy*.13:ship===2?Math.sin(u*3+side)*u*24:0),y=151-dy;
        const alpha=(1-u)*.8;c.globalAlpha=alpha;
        if(ship===1){line(c,x,y,x,y+45,color,7);line(c,x,y,x,y+45,'#fff',2);}
        else{line(c,x,y,x-side*2,y+12,ship===2?'#ffe4b1':color,ship===2?4:3);if(ship===2)line(c,x,y+12,x-side*6,y+31,color+'70',2);}
      }
    }
    c.restore();
  }
  function effect(c,r,id,ship,t,color){
    const family=families[id]||'drone',x=240,y=174;
    c.save();c.globalCompositeOperation='lighter';c.shadowColor=color;c.shadowBlur=9;
    if(family==='rack'){
      for(const side of[-1,1])for(let i=0;i<3;i++){const px=x+side*(68+i*16);c.strokeStyle=color;c.strokeRect(px-5,y-32,10,55);c.fillStyle=color+'88';c.fillRect(px-3,y-23,6,35);line(c,px,y-37,px,y-51,color,2);}
    }else if(family==='signature'&&ship===2){
      for(const [px,py]of[[134,99],[343,105]]){line(c,x,y-55,px,py,color+'88',2);sprite(c,r.sources.fire,px,py,55,t*.1,.5);ring(c,px,py,34,color,2);ring(c,px,py,44,color+'55');}
    }else if(family==='signature'&&ship>=3){weapon(c,r,ship,5,t,color);}
    else if(family==='guns'||(family==='signature'&&ship===0)){weapon(c,r,ship,3,t,color);for(const side of [-1,1]){c.fillStyle=color;c.fillRect(x+side*54-5,y-17,10,33);line(c,x+side*54,y-17,x+side*90,y-75,color,2);}}
    else if(family==='shield'||family==='armor'){
      const sides=family==='armor'?6:32;c.beginPath();for(let i=0;i<=sides;i++){const a=i/sides*TAU-Math.PI/2,px=x+Math.cos(a)*91,py=y+Math.sin(a)*99;i?c.lineTo(px,py):c.moveTo(px,py);}c.strokeStyle=color;c.lineWidth=2;c.stroke();c.fillStyle=color+'0e';c.fill();
      for(let i=0;i<5;i++)ring(c,x,y,106+i*3,color+(i===0?'77':'18'),1,t*.4,t*.4+.7);
    }else if(family==='core'||family==='nova'||family==='burn'){
      const rad=family==='nova'?85:family==='burn'?52:28;
      sprite(c,r.sources[family==='burn'?'fire':'glow'],x,y,rad*2.6,t*.15,.5);
      for(let i=0;i<3;i++)ring(c,x,y,rad+i*12+(t*12%12),color+(i===0?'cc':'44'),2);
      if(family==='core'){c.fillStyle='#fff0b1';c.fillRect(x-9,y-9,18,18);}
    }else if(family==='arc'||family==='signature'){
      const pts=[[145,62],[337,51],[371,151]];let prev=[x,y-48];
      for(const [px,py]of pts){line(c,...prev,(px+prev[0])/2+11,(py+prev[1])/2,color,3);line(c,(px+prev[0])/2+11,(py+prev[1])/2,px,py,color,3);ring(c,px,py,15,color);prev=[px,py];}
    }else if(family==='repair'){
      for(const side of [-1,1]){const px=x+side*83,py=y-10;c.fillStyle=color;c.fillRect(px-18,py-5,36,10);c.fillRect(px-5,py-18,10,36);line(c,px,py+27,x,215,color+'77');}
    }else if(family==='magnet'||family==='salvage'){
      for(let i=0;i<5;i++){const a=i/5*TAU+t*.22,rad=90+(1-(t*.35+i*.2)%1)*36,px=x+Math.cos(a)*rad,py=y+Math.sin(a)*rad*.7;ring(c,px,py,9,color,2);line(c,px,py,x+(px-x)*.62,y+(py-y)*.62,color+'44');if(family==='salvage')line(c,px,py-5,px,py+5,color,2);}
      if(family==='magnet'){ring(c,x,y,88,color+'66',1);ring(c,x,y,115,color+'33',1);}
    }else if(family==='time'){ring(c,x,y,101,color,3);for(let i=0;i<12;i++){const a=i*TAU/12;line(c,x+Math.cos(a)*93,y+Math.sin(a)*93,x+Math.cos(a)*101,y+Math.sin(a)*101,color,2);}line(c,x,y,x+40,y-35,color,3);}
    else if(family==='engine'){for(const side of[-1,1]){line(c,x+side*30,y+55,x+side*50,y+120,color,5);line(c,x+side*65,y+30,x+side*85,y+99,color+'88',2);}}
    else if(family==='target'){ring(c,x,y-80,32,color,2);line(c,x-42,y-80,x+42,y-80,color);line(c,x,y-122,x,y-38,color);}
    else{
      const type=StrikeProgression.droneTypes.find(d=>d.id===id)?.id||'wasp';if(!droneImages.has(type))droneImages.set(type,StrikeDrones.texture(type));
      for(const side of [-1,1]){const px=x+side*102,py=y+Math.sin(t+side)*16;line(c,x,212,px,py,color+'66');sprite(c,droneImages.get(type),px,py,62);}
    }
    c.restore();
  }
  function draw(canvas,r,{ship=0,time=0,color=colors[ship],mode='ship',id='reactor',level=1}={}){
    if(!r.ready||!canvas)return;
    const c=canvas.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height);c.save();c.scale(canvas.width/480,canvas.height/320);base(c,color,time);
    if(mode==='module'){aircraft(c,r,ship,240,180,190,time);effect(c,r,id,ship,time,color);}
    else{weapon(c,r,ship,level,time,color);aircraft(c,r,ship,240,188,mode==='hero'?222:190,time,-.09+Math.sin(time*.5)*.025);}
    c.restore();
  }
  globalThis.StrikeHangar={draw,colors};
})();
