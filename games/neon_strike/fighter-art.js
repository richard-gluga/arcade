/* Shared advanced-fighter VFX for combat, the flight deck and engineering.
   Atlas textures are baked once. Effects never mutate combat or use its RNG. */
(() => {
  'use strict';
  const TAU=Math.PI*2,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  function textures(){
    const filament=Object.assign(document.createElement('canvas'),{width:32,height:32}),c=filament.getContext('2d'),g=c.createLinearGradient(0,0,32,0);
    for(const [stop,color]of [[0,'#fff0'],[.18,'#fff1'],[.38,'#fff6'],[.48,'#ffff'],[.52,'#ffff'],[.62,'#fff6'],[.82,'#fff1'],[1,'#fff0']])g.addColorStop(stop,color);
    c.fillStyle=g;c.fillRect(0,0,32,32);return{filament};
  }
  function strand(r,a,b,width,color,alpha=1){
    const dx=b.x-a.x,dy=b.y-a.y;
    r.sprite('filament',(a.x+b.x)/2,(a.y+b.y)/2,width,Math.hypot(dx,dy),-Math.atan2(dx,dy),color,alpha);
  }
  function corona(r,x,y,size,color,fade,t){
    r.sprite('glow',x,y,size*2.5,size*2.5,0,color,fade*.38);
    r.sprite('spark',x,y,size*.9,size*.9,t*.4,color,fade*.7);
    r.sprite('spark',x,y,size*.35,size*.35,-t*.25,'#ffffff',fade);
  }
  function beam(r,fx,t){
    const fade=clamp(fx.life/fx.maxLife,0,1),w=fx.width,path=fx.path;if(path.length<2)return;
    for(let i=1;i<path.length;i++){
      const a=path[i-1],b=path[i];
      strand(r,a,b,w*5+9,fx.color,fade*.12);strand(r,a,b,w*2.1+3,'#ffbf55',fade*.6);
      strand(r,a,b,w,'#fff8db',fade);strand(r,a,b,Math.max(1,w*.26),'#ffffff',fade);
      if(w>=5)for(const side of [-1,1]){
        const shift=side*(w*.65+Math.sin(t*15+i*.65)*1.2);
        strand(r,{x:a.x+shift,y:a.y},{x:b.x+shift,y:b.y},1.1,fx.color,fade*.55);
      }
    }
    const origin=path[0];
    corona(r,origin.x,origin.y,17+w*1.7,fx.color,fade,t);
    r.sprite('ring',origin.x,origin.y,14+w*2,7+w,0,fx.color,fade*.7);
    for(const hit of fx.impacts||[]){corona(r,hit.x,hit.y,17+w*1.3,fx.color,fade,t);r.sprite('ring',hit.x,hit.y,16+(1-fade)*40,10+(1-fade)*24,0,fx.color,fade*.65);}
    // Highlights follow the actual guided path, not a wider damage cone.
    for(let j=0;j<3;j++){
      const u=((t*2+j/3)%1)*(path.length-1),i=Math.min(path.length-2,Math.floor(u)),f=u-i;
      const a=path[i],b=path[i+1];r.sprite('glow',a.x+(b.x-a.x)*f,a.y+(b.y-a.y)*f,w*2+4,18+w*2,0,'#fff4ca',fade*.45);
    }
  }
  function arc(r,fx,t){
    const fade=clamp(fx.life/(fx.maxLife||.18),0,1),color=fx.color||'#b69bff',w=fx.width||4;
    const dx=fx.tx-fx.x,dy=fx.ty-fx.y,len=Math.hypot(dx,dy)||1,n=Math.max(5,Math.min(14,Math.ceil(len/15)));
    const nx=-dy/len,ny=dx/len,phase=t*18+fx.x*.071+fx.ty*.037,points=[{x:fx.x,y:fx.y}];
    for(let i=1;i<=n;i++){
      const u=i/n,jitter=(Math.sin(i*13.7+phase)*.7+Math.sin(i*5.3-phase)*.3)*Math.min(12,len*.15)*Math.sin(u*Math.PI);
      points.push({x:fx.x+dx*u+nx*jitter,y:fx.y+dy*u+ny*jitter});
    }
    strand(r,points[0],points.at(-1),w*6,color,fade*.1);
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i];strand(r,a,b,w*3,color,fade*.3);strand(r,a,b,w,color,fade*.9);strand(r,a,b,1.3,'#f4fcff',fade);
      if(i%3===1&&i<n){
        const side=i%2?1:-1,tip={x:b.x+nx*side*(9+w)+dx/len*9,y:b.y+ny*side*(9+w)+dy/len*9};
        strand(r,b,tip,2.5,color,fade*.6);strand(r,tip,{x:tip.x+nx*side*5-dx/len*4,y:tip.y+ny*side*5-dy/len*4},1,'#eefaff',fade*.55);
      }
    }
    corona(r,fx.tx,fx.ty,12+w*2,color,fade,t);
    r.sprite('ring',fx.tx,fx.ty,13+(1-fade)*28,13+(1-fade)*28,0,color,fade*.55);
  }
  function bolt(r,shot,t){
    arc(r,{x:shot.x,y:shot.y+48,tx:shot.x,ty:shot.y,life:1,maxLife:1,width:3.5,color:shot.color},t);
    r.sprite('beam',shot.x,shot.y+10,12,39,0,'#eafaff',.65);
  }
  function blade(r,shot){
    const color=shot.color,rad=shot.r,angle=r.reduced?0:shot.rotation,pts=shot.trail||[];
    for(let i=1;i<pts.length;i++){
      const fade=1-i/pts.length;strand(r,pts[i-1],pts[i],rad*1.5,color,fade*.13);
      for(const side of [-1,1])strand(r,{x:pts[i-1].x+side*rad*.5,y:pts[i-1].y},{x:pts[i].x+side*rad*.5,y:pts[i].y},2,color,fade*.45);
    }
    r.sprite('glow',shot.x,shot.y,rad*4,rad*4,0,color,.28);
    if(!r.reduced)for(let i=2;i>=1;i--)r.sprite('blade',shot.x,shot.y,rad*2.7,rad*2.7,angle-i*.28,'#ffffff',.09/i);
    // Keep the metal opaque instead of washing out its details additively.
    r.backend.blend(false);r.sprite('blade',shot.x,shot.y,rad*2.7,rad*2.7,angle,'#ffffff',1);r.backend.blend(true);
    for(let i=0;i<3;i++){
      const a=angle+i*TAU/3-.7;r.sprite('spark',shot.x+Math.sin(a)*rad*.97,shot.y-Math.cos(a)*rad*.97,rad*.32,rad*.32,a,'#ffe6f8',.85);
    }
    r.sprite('glow',shot.x,shot.y,rad*.8,rad*.8,0,color,.75);
  }
  function mounts(r,ship,x,y,size,bank,t,flash=0){
    const color=StrikeFighters.ships[ship].color,scale=size/98,cos=Math.cos(bank),sin=Math.sin(bank);
    const place=(px,py)=>({x:x+(px*cos-py*sin)*scale,y:y+(px*sin+py*cos)*scale});
    for(const side of [-1,1]){
      const p=place(side*(ship===3?9:ship===4?25:22),ship===3?-22:ship===4?9:1);
      if(ship===3){
        const end=place(side*9,-36);strand(r,p,end,2.6*scale,color,.28+flash*.65);
        r.sprite('glow',end.x,end.y,(9+flash*14)*scale,(9+flash*14)*scale,bank,color,.22+flash*.35);
      }else{
        const diameter=(ship===4?13:11)*scale;r.sprite('ring',p.x,p.y,diameter,diameter,bank,color,.23+flash*.4);
        const a=(ship===4?1:-1)*t*2.5+side;r.sprite('spark',p.x+Math.cos(a)*diameter*.4,p.y+Math.sin(a)*diameter*.4,3*scale,3*scale,a,color,.85);
        if(flash)r.sprite('glow',p.x,p.y,24*scale,24*scale,0,color,flash*.35);
      }
    }
  }
  // Cache tinted cells for the flight-deck Canvas, just like CanvasBatch does.
  const painters=new WeakMap();
  function canvasPainter(c,r){
    const cached=painters.get(c);if(cached?.renderer===r)return cached;
    const tints=new Map(),painter={renderer:r,reduced:r.reduced,backend:{blend:add=>{c.globalCompositeOperation=add?'lighter':'source-over';}},
      sprite(name,x,y,w,h=w,angle=0,color='#ffffff',alpha=1){
        const source=r.sources[name];if(!source)return;let img=source;
        if(color!=='#ffffff'){
          const key=name+color;img=tints.get(key);
          if(!img){img=Object.assign(document.createElement('canvas'),{width:source.width,height:source.height});const d=img.getContext('2d');d.drawImage(source,0,0);d.globalCompositeOperation='multiply';d.fillStyle=color;d.fillRect(0,0,img.width,img.height);d.globalCompositeOperation='destination-in';d.drawImage(source,0,0);tints.set(key,img);}
        }
        c.save();c.translate(x,y);c.rotate(angle);c.globalAlpha=alpha;c.drawImage(img,-w/2,-h/2,w,h);c.restore();
      }};
    painters.set(c,painter);return painter;
  }
  function preview(c,r,ship,level,time,color){
    c.save();const p=canvasPainter(c,r),t=p.reduced?0:time;p.backend.blend(true);
    if(ship===3){
      const spec=StrikeFighters.laser(level),path=[];
      for(let i=0;i<=8;i++){const u=i/8;path.push({x:240+Math.sin(t*.8)*spec.guide*150*u*u,y:146-u*158});}
      beam(p,{path,width:spec.width*.7,color,life:1,maxLife:1},t);
    }else if(ship===4){
      const spec=StrikeFighters.lightning(level);let x=240,y=146;
      for(let i=0;i<=spec.hops;i++){
        const tx=240+Math.sin(i*2.1+t*.25)*(i?86:12),ty=111-i*25;
        arc(p,{x,y,tx,ty,color,width:3+level*.2,life:Math.pow(spec.retention,i),maxLife:1},t);x=tx;y=ty;
      }
    }else{
      const spec=StrikeFighters.blade(level);
      for(let i=0;i<spec.count;i++){
        const u=(t*.42+i*.13+.28)%1,lane=i-(spec.count-1)/2||.65;
        const position=v=>({x:240+Math.sin(v*Math.PI)*lane*68,y:154-Math.sin(v*Math.PI)*150});
        blade(p,{...position(u),r:spec.radius*.85,color,rotation:t*9+i*2,trail:Array.from({length:8},(_,n)=>position(Math.max(0,u-n*.015)))});
      }
    }
    c.restore();
  }
  globalThis.StrikeFighterArt={textures,beam,arc,bolt,blade,mounts,canvasPainter,preview};
})();
