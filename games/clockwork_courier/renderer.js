import {drawRival,drawTruck,drawTownShare} from './rival-view.js';
import {network,pointOn} from './network.js';
import {survey,terrainFactor} from './land.js';
import {paintEngine} from './locomotives.js';
import {Terrain} from './terrain.js';
import {trackCenter} from './weather.js';
import {WIDTH,HEIGHT,WORLD_WIDTH,WORLD_HEIGHT,exploredBounds,NAMES,COLORS,stationCode,townTier,riverX,trainPosition,distance,quoteTrack,market,townCapacity} from './core.js';
import {polygon,ellipse,round,building,windmill,structure} from './scenery.js';
const TAU=Math.PI*2;
const path=(c,points)=>{c.beginPath();points.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));};
function nearLine(p,points,radius){for(let i=1;i<points.length;i++){const a=points[i-1],b=points[i],dx=b.x-a.x,dy=b.y-a.y,t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1)));if(distance(p,{x:a.x+dx*t,y:a.y+dy*t})<radius)return true;}return false;}
export class Renderer {
  constructor(canvas){this.canvas=canvas;this.ctx=canvas.getContext('2d');this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;this.effects=[];this.terrain=new Terrain();this.stationSprites=new Map();document.fonts.ready.then(()=>this.stationSprites.clear());this.zoom=1;this.center={x:500,y:330};this.targetZoom=1;this.targetCenter={...this.center};this.view={scale:1,x:0,y:0};this.lastFrame=0;this.highlights=[];this.resize();}
  resize(){
    const r=this.canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2),changed=this.w!==r.width||this.h!==r.height;
    if(this.canvas.width!==Math.round(r.width*dpr)||this.canvas.height!==Math.round(r.height*dpr)){this.canvas.width=Math.round(r.width*dpr);this.canvas.height=Math.round(r.height*dpr);}
    this.dpr=dpr;this.w=r.width;this.h=r.height;
    const mobile=r.width<=680,short=r.height<480;
    this.insets={left:mobile?18:40,right:mobile?48:70,top:short?76:mobile?210:100,bottom:short?110:mobile?220:175};
    const panel=document.querySelector('#construction-panel');if(panel&&!panel.hidden){const box=panel.getBoundingClientRect();if(!mobile&&r.height<=600)this.insets={left:35,right:r.width-box.left+18,top:90,bottom:30};else{this.insets.top=mobile?145:100;this.insets.bottom=r.height-box.top+20;}}
    if(changed&&this.framing)this.frameBounds(this.framing);
    const v=this.insets,scale=Math.min(r.width/WIDTH,r.height/HEIGHT)*this.zoom;
    this.view={scale,x:(v.left+r.width-v.right)/2-this.center.x*scale,y:(v.top+r.height-v.bottom)/2-this.center.y*scale};
  }
  frameBounds(s,animated=false){
    const v=this.insets,base=Math.min(this.w/WIDTH,this.h/HEIGHT),xs=s.towns.map(t=>t.x),ys=s.towns.map(t=>t.y);
    const left=Math.min(...xs)-83,right=Math.max(...xs)+83,top=Math.min(...ys)-105,bottom=Math.max(...ys)+88;
    const center={x:(left+right)/2,y:(top+bottom)/2},zoom=Math.max(.08,Math.min(2.15,Math.min((this.w-v.left-v.right)/(right-left),Math.max(120,this.h-v.top-v.bottom)/(bottom-top))/base));this.aim(center,zoom,animated);
  }
  aim(center,zoom,animated=true){this.targetCenter={...center};this.targetZoom=zoom;this.zoomAnchor=null;if(!animated||this.reduced){this.center={...center};this.zoom=zoom;}}
  fit(s,animated=false){this.framing=s;this.resize();if(s)this.frameBounds(s,animated);else this.aim({x:500,y:330},1.2,false);this.resize();}
  focus(town){this.framing=null;this.resize();const base=Math.min(this.w/WIDTH,this.h/HEIGHT),v=this.insets,scale=Math.min(this.w<=680?1.05:1.8,Math.max(.45,(this.h-v.top-v.bottom)/220),Math.max(.5,(this.w-v.left-v.right)/250));this.aim({x:town.x,y:town.y-25},Math.min(4.5,scale/base));}
  zoomBy(factor,event=null){
    this.framing=null;this.targetZoom=Math.max(.08,Math.min(4.5,this.targetZoom*factor));
    if(event){const rect=this.canvas.getBoundingClientRect(),world=this.point(event),screen={x:event.clientX-rect.left,y:event.clientY-rect.top};this.zoomAnchor={world,screen};}
    else this.zoomAnchor=null;
    if(this.reduced){this.zoom=this.targetZoom;this.anchorZoom();this.resize();}
  }
  gesture(world,screen,zoom){this.framing=null;this.zoom=this.targetZoom=Math.max(.08,Math.min(4.5,zoom));this.zoomAnchor={world,screen};this.anchorZoom();this.resize();}
  anchorZoom(){if(!this.zoomAnchor)return;const {world,screen}=this.zoomAnchor,v=this.insets,scale=Math.min(this.w/WIDTH,this.h/HEIGHT)*this.zoom;this.center={x:world.x-(screen.x-(v.left+this.w-v.right)/2)/scale,y:world.y-(screen.y-(v.top+this.h-v.bottom)/2)/scale};this.targetCenter={...this.center};}
  animate(time){const dt=this.lastFrame?Math.min(.08,time-this.lastFrame):.016;this.lastFrame=time;const k=this.reduced?1:1-Math.exp(-dt*11);this.zoom+=(this.targetZoom-this.zoom)*k;if(Math.abs(this.targetZoom-this.zoom)<.0001)this.zoom=this.targetZoom;this.center.x+=(this.targetCenter.x-this.center.x)*k;this.center.y+=(this.targetCenter.y-this.center.y)*k;this.anchorZoom();}
  pan(dx,dy){this.framing=null;this.zoomAnchor=null;this.center.x=Math.max(0,Math.min(WORLD_WIDTH,this.center.x-dx/this.view.scale));this.center.y=Math.max(0,Math.min(WORLD_HEIGHT,this.center.y-dy/this.view.scale));this.targetCenter={...this.center};this.targetZoom=this.zoom;this.resize();}
  highlight(town,label){this.highlights=this.highlights.filter(h=>h.x!==town.x||h.y!==town.y);this.highlights.push({x:town.x,y:town.y,label,born:performance.now()/1000});}
  point(event){const r=this.canvas.getBoundingClientRect(),v=this.view;return {x:(event.clientX-r.left-v.x)/v.scale,y:(event.clientY-r.top-v.y)/v.scale};}
  townAt(s,p){return s?.towns.find(t=>distance(t,p)<Math.max(33,16/this.view.scale));}
  edgeAt(s,p){return s.tracks.find(e=>nearLine(p,e.points,Math.max(13,10/this.view.scale)));}
  text(text,x,y,font,color,align='center'){const c=this.ctx;c.font=font;c.fillStyle=color;c.textAlign=align;c.fillText(text,x,y);}
  effect(town,count,express,income=0){if(this.reduced)return;this.effects.push({x:town.x,y:town.y-45,text:income?`+${income} coins`:'+'+count,express,born:performance.now()/1000});}
  track(e,c=this.ctx){const points=e.points;
    if(e.structure==='tunnel'){path(c,points);c.strokeStyle='#364d4870';c.lineWidth=18;c.setLineDash([10,8]);c.stroke();c.setLineDash([]);for(const [i,j]of [[0,1],[points.length-1,points.length-2]]){const p=points[i],q=points[j];c.save();c.translate(p.x+(q.x-p.x)*.12,p.y+(q.y-p.y)*.12);c.rotate(Math.atan2(q.y-p.y,q.x-p.x));round(c,-4,-17,17,34,8,'#c4b493','#536457');round(c,0,-11,13,22,5,'#263e35');c.restore();}return;}
    if(e.structure==='overpass'){c.save();c.translate(6,10);path(c,points);c.strokeStyle='#324b3b50';c.lineWidth=25;c.stroke();c.restore();path(c,points);c.strokeStyle='#ede1bf';c.lineWidth=25;c.stroke();c.strokeStyle='#8b9171';c.lineWidth=21;c.stroke();}

    // Bridges have a pale deck, cut-stone piers and raised guard rails.
    if(e.bridge){for(let i=1;i<points.length;i++){const a=points[i-1],b=points[i],steps=Math.ceil(distance(a,b)/9);for(let j=0;j<=steps;j++){const t=j/steps,x=a.x+(b.x-a.x)*t,y=a.y+(b.y-a.y)*t;if(Math.abs(x-riverX(y))<41){c.save();c.translate(x,y);c.rotate(Math.atan2(b.y-a.y,b.x-a.x));c.fillStyle='#314f4540';c.fillRect(-5,-8,10,27);c.fillStyle='#c4b08b';c.fillRect(-5,-12,10,24);c.fillStyle='#efe1ba';c.fillRect(-5,-12,10,3);c.fillStyle='#8b775a';c.fillRect(-5,9,10,3);c.restore();}}}}
    path(c,points);c.strokeStyle='#314e3c24';c.lineWidth=e.fast?21:15;c.stroke();c.strokeStyle=e.fast?'#d7bc7d':'#b9ad87';c.lineWidth=e.fast?17:11;c.stroke();
    c.strokeStyle=e.fast?'#a57a42':'#776752';c.lineWidth=e.fast?15:11;c.setLineDash([2,6]);c.stroke();c.setLineDash([]);
    c.strokeStyle='#354c45';c.lineWidth=e.fast?10:6;c.stroke();c.strokeStyle='#e9e3c5';c.lineWidth=e.fast?8:4;c.stroke();c.strokeStyle=e.fast?'#8d784c':'#716b55';c.lineWidth=e.fast?5:2;c.stroke();if(e.fast){c.strokeStyle='#eedbb0';c.lineWidth=1;c.stroke();}
  }
  drawNetwork(s,lens,inspected=null){const c=this.ctx,g=network(s),visible=p=>{const x=p.x*this.view.scale+this.view.x,y=p.y*this.view.scale+this.view.y;return x>-60&&x<this.w+60&&y>-60&&y<this.h+60;};
    if(lens)for(const e of s.tracks){const active=s.trains.filter(t=>t.edge===e.id),closed=s.weather.damage.some(d=>d.edge===e.id),queue=active.some(t=>t.queue>.1);path(c,e.points);c.strokeStyle=closed||queue?'#b54f3888':active.length?'#dfad4488':'#377e6670';c.lineWidth=8;c.setLineDash(e.structure==='tunnel'?[9,9]:[]);c.stroke();c.setLineDash([]);const p=pointOn(e,500000);if(e.id===inspected&&visible(p)&&this.view.scale>.38){const label=`${Math.round(e.length)}m · ${(e.length/72/(e.fast?1.65:1)/terrainFactor(e)).toFixed(0)}s · ${survey(e).label}`;round(c,p.x-82,p.y-24,164,20,5,'#fff4dce8');this.text(label,p.x,p.y-10,'600 9px DM','#315a47');}}
    for(const j of g.junctions){if(!visible(j))continue;const light=s.signals.find(x=>x.node===j.key),owner=light&&s.trains.find(t=>t.id===light.owner);c.save();c.translate(j.x,j.y);if(this.view.scale<.38){ellipse(c,0,0,5/this.view.scale,5/this.view.scale,light?'#dbb45a':'#547e5f');c.restore();continue;}ellipse(c,0,0,14,14,'#d4c193');ellipse(c,0,0,9,9,'#445e4c');for(const leg of j.links){const e=g.edges.get(leg.edge),p=pointOn(e,leg.start+(leg.end-leg.start)*Math.min(1,30/leg.length)),a=Math.atan2(p.y-j.y,p.x-j.x);c.save();c.rotate(a);c.fillStyle='#e2c783';c.fillRect(0,-2,13,4);round(c,15,-12,9,15,3,'#284b3e');ellipse(c,19.5,-7,2.5,2.5,owner?.edge===leg.edge?'#73d994':light?'#e57960':'#d6bb65');c.restore();}if(lens)this.text('SWITCH',0,-22,'700 8px DM','#365641');c.restore();}
  }
  stationSprite(town){
    const {id}=town,key=id+':'+(town.level??1)+':'+(town.buildings||[]).join('-');
    if(this.stationSprites.has(key))return this.stationSprites.get(key);
    const sprite=document.createElement('canvas');sprite.width=520;sprite.height=460;const c=sprite.getContext('2d');c.scale(2,2);c.translate(130,180);const color=COLORS[id];
    if(town.level>=4){building(c,-78,-70,{scale:.85,roof:'#647e86',tower:true});building(c,77,-76,{scale:.9,roof:color,tower:true});building(c,48,-105,{scale:.7,roof:'#8b775f'});}if(town.level>=5){building(c,-25,-116,{scale:1.05,roof:'#596b7b',tower:true});building(c,-97,-35,{scale:.6,roof:color});building(c,101,-37,{scale:.6,roof:color});}
    if(town.level>=2){building(c,-55,-42,{scale:.75,roof:color});building(c,52,-48,{scale:.7,roof:color});}if(town.level>=3){building(c,8,-74,{scale:.72,roof:color,tower:true});building(c,-79,-17,{scale:.55,roof:color});building(c,82,-20,{scale:.6,roof:color});}
    if(town.buildings?.includes('trading_hall'))structure(c,-35,-72,'trading_hall',.9);
    building(c,-25,-20,{scale:.75,roof:color,shop:id%3===0});building(c,22,-31,{scale:.9,roof:color,tower:id%3===1});
    if(id%2===0)building(c,46,-3,{scale:.48,roof:'#697e64'});
    if(town.buildings?.includes('warehouse'))structure(c,-65,8,'warehouse',.9);if(town.buildings?.includes('depot'))structure(c,63,14,'depot',.9);
    polygon(c,[[-24,-1],[10,-13],[32,-3],[-2,10]],'#f7e7bd');polygon(c,[[-24,-1],[-2,10],[-2,16],[-24,5]],'#b5a582');polygon(c,[[-2,10],[32,-3],[32,3],[-2,16]],'#8c8e6c');
    round(c,-14,-12,28,27,7,'#1e4b3c');round(c,-12,-12,24,24,6,color,'#fff5d6');c.font=id<26?'800 14px DM':'800 10px DM';c.fillStyle='#fff8e7';c.textAlign='center';c.fillText(stationCode(id),0,5);
    this.stationSprites.set(key,sprite);while(this.stationSprites.size>96)this.stationSprites.delete(this.stationSprites.keys().next().value);return sprite;
  }
  town(s,t,{selected,hover,time}){
    const c=this.ctx,isSelected=selected===t.id,isHover=hover===t.id,capacity=townCapacity(t),warning=t.parcels.length>=capacity*.75,full=t.parcels.length>=capacity&&s.mode!=='calm';
    c.save();c.translate(t.x,t.y);
    if(this.view.scale<.32){const k=1/this.view.scale;round(c,-9*k,-8*k,18*k,16*k,4*k,COLORS[t.id],'#fff4d5');this.text(stationCode(t.id),0,3*k,`700 ${8*k}px DM`,'#fff8de');c.restore();return;}
    if(isSelected||isHover){ellipse(c,0,0,40,24,'#fff7c64d');c.beginPath();c.ellipse(0,0,40,24,0,0,TAU);c.strokeStyle=isSelected?'#fff2b0':'#ffffff80';c.lineWidth=2;c.stroke();}
    c.drawImage(this.stationSprite(t),-130,-180,260,230);
    if(t.level>1){round(c,15,3,17,13,3,'#f0d99c');this.text(String(t.level),23.5,13,'800 9px DM','#705329');}
    if(full){c.beginPath();c.arc(0,0,35,-Math.PI/2,-Math.PI/2+TAU*t.pressure/30);c.strokeStyle='#d94d32';c.lineWidth=4;c.stroke();}
    const labelWidth=Math.max(84,NAMES[t.id].length*7.3+20);round(c,-labelWidth/2,23,labelWidth,22,6,'#fcf5dfee');this.text(NAMES[t.id],0,38,'700 11px DM','#254a3d');
    if(t.level>=4)this.text(townTier(t).toUpperCase(),0,-158,'800 9px DM','#315c45');
    if(t.parcels.length){const width=Math.max(49,Math.min(t.parcels.length,6)*12+10);round(c,-width/2,48,width,20,5,full?'#a8402d':warning?'#725335':'#244d40e8');
      if(t.parcels.length<=6){t.parcels.forEach((p,i)=>{const x=-width/2+6+i*12;round(c,x,53,10,10,2,COLORS[p.to]);this.text(stationCode(p.to),x+5,61,'700 7px DM','#fff8e0');});}
      else{this.text(`${t.parcels.length} / ${capacity}`,0,62,'700 10px DM','#fff3cc');}
    }
    if(t.buildings.length){const label=t.buildings.map(b=>({warehouse:'Warehouse',depot:'Depot',trading_hall:'Market'})[b]).join(' · ');round(c,-67,74,134,16,4,'#fff5dcdd');this.text(label,0,85,'600 8px DM','#45654b');}
    if(full)this.text(`${Math.ceil(30-t.pressure)}s`,39,2,'800 12px DM','#a53624');
    if(!s.tracks.some(e=>e.a===t.id||e.b===t.id)){round(c,22,-55,21,18,5,'#fff3c9');this.text('+',32.5,-42,'700 15px DM','#a36b32');}
    c.restore();
  }
  train(s,t,time){const p=trainPosition(s,t),c=this.ctx;c.save();c.translate(p.x,p.y);c.rotate(p.angle);if(t.edge===null)c.translate(-25-(s.trains.filter(o=>o.edge===null&&o.at===t.at&&o.id<t.id).length%3)*17,11+Math.floor(s.trains.filter(o=>o.edge===null&&o.at===t.at&&o.id<t.id).length/3)*14);if(t.edge!==null&&s.tracks.find(e=>e.id===t.edge)?.structure==='tunnel')c.globalAlpha=.45;
    // A brass chimney, cab roof, running wheels and parcel wagons read as a tiny locomotive.
    const wiggle=t.edge===null?0:Math.sin(time*22)*.35;c.translate(0,wiggle);round(c,-31,3,49,10,6,'#284b3d35');
    for(let i=t.cargo.length-1;i>=0;i--){const x=-29-i*13;c.fillStyle='#29483e';c.fillRect(x-5,-8,9,3);c.fillRect(x-5,5,9,3);round(c,x-7,-6,12,12,2,'#a9804e');round(c,x-5,-5,8,10,1,COLORS[t.cargo[i].to]);c.strokeStyle='#f9df9d';c.lineWidth=1;c.beginPath();c.moveTo(x-1,-5);c.lineTo(x-1,5);c.stroke();}
    paintEngine(c,t.kind||'local',this.livery);
    if(t.edge!==null&&!this.reduced){for(let i=0;i<4;i++){const age=((time*1.4+i*.26)%1);ellipse(c,5-age*45,-12-age*20,2+age*6,2+age*5,`rgba(255,247,219,${(1-age)*.55})`);}}
    c.restore();
  }
  weather(s,time){
    const c=this.ctx,event=s.weather?.event;
    if(event){const targets=event.targets.map(id=>s.tracks.find(e=>e.id===id)).filter(Boolean),center=targets.length?trackCenter(targets[0]):s.towns[event.region];
      if(event.kind==='flood'){
        c.save();c.beginPath();for(let y=center.y-320;y<=center.y+320;y+=12)y===center.y-320?c.moveTo(riverX(y),y):c.lineTo(riverX(y),y);
        c.lineWidth=event.stage==='warning'?88:130+Math.sin(time*.9)*4;c.strokeStyle=event.stage==='warning'?'#b6d9cc66':'#5cabb4a3';c.stroke();c.lineWidth=2;c.setLineDash([8,12]);c.strokeStyle='#d8f4e8a6';c.stroke();c.restore();
      }else if(event.stage==='active'){
        ellipse(c,center.x,center.y-25,280,200,'#46697e25');if(!this.reduced){c.strokeStyle='#d6ebed88';c.lineWidth=1.5;for(let i=0;i<55;i++){const x=center.x-250+(i*79)%500,y=center.y-190+(i*47+time*180)%380;c.beginPath();c.moveTo(x,y);c.lineTo(x-7,y+16);c.stroke();}}
        for(let i=0;i<4;i++)ellipse(c,center.x-100+i*67,center.y-135+(i%2)*10,65,25,'#6b839b70');
      }
      if(event.stage==='warning')for(const edge of targets){path(c,edge.points);c.setLineDash([6,9]);c.strokeStyle='#eab65fd9';c.lineWidth=6;c.stroke();c.setLineDash([]);}
    }
    for(const damage of s.weather?.damage||[]){const edge=s.tracks.find(e=>e.id===damage.edge);if(!edge)continue;path(c,edge.points);c.strokeStyle=damage.kind==='flood'?'#6bbccbbf':'#b6794bd9';c.lineWidth=16;c.stroke();c.strokeStyle='#563f38';c.lineWidth=3;c.setLineDash([4,9]);c.stroke();c.setLineDash([]);const p=trackCenter(edge),k=Math.max(1,.65/this.view.scale);round(c,p.x-17*k,p.y-13*k,34*k,26*k,6*k,'#fff1d8','#c57e49');this.text('⚒',p.x,p.y+4*k,`800 ${16*k}px DM`,'#925a36');
      if(damage.kind==='storm'){ellipse(c,p.x+28,p.y,9,6,'#8b8d79');ellipse(c,p.x+38,p.y+7,7,5,'#a4a18a');}
    }
  }
  draw(s,{selected=null,draft=[],cursor=null,tool='track',time=0,preview=false,planning=false,placement=null,livery='heritage',networkLens=false,inspectedEdge=null}={}){
    this.livery=livery;this.animate(time);this.resize();const c=this.ctx;c.setTransform(this.dpr,0,0,this.dpr,0,0);const meadow=c.createLinearGradient(0,0,this.w,this.h);meadow.addColorStop(0,'#a5b97e');meadow.addColorStop(.55,'#bdcb92');meadow.addColorStop(1,'#89aa7e');c.fillStyle=meadow;c.fillRect(0,0,this.w,this.h);c.save();c.translate(this.view.x,this.view.y);c.scale(this.view.scale,this.view.scale);c.lineJoin='round';c.lineCap='round';this.terrain.draw(c,s,this.view,this.w,this.h,(edge,ctx)=>this.track(edge,ctx));
    this.drawNetwork(s,networkLens,inspectedEdge);drawRival(this,s);
    // Moving highlights remain separate from the cached landscape.
    if(!this.reduced){c.strokeStyle='#e1f2ca55';c.lineWidth=1;for(let i=0;i<15;i++){const y=(i*49+time*7)%680-10,x=riverX(y);path(c,[{x:x+6,y},{x:x+18,y:y-2}]);c.stroke();}}
    windmill(c,870,180,this.reduced?0:time);
    // Pale uncharted land recedes as new routes and stations open the map.
    if(!preview){const b=exploredBounds(s);c.save();c.beginPath();c.rect(-600,-500,WORLD_WIDTH+1200,WORLD_HEIGHT+1000);c.roundRect(b.left,b.top,b.right-b.left,b.bottom-b.top,70);c.fillStyle='#e8e8cfb3';c.fill('evenodd');c.setLineDash([5,10]);c.strokeStyle='#83987488';c.lineWidth=2;c.strokeRect(b.left+2,b.top+2,b.right-b.left-4,b.bottom-b.top-4);c.setLineDash([]);this.text('UNCHARTED COUNTRYSIDE',b.right-120,b.bottom+24,'700 10px DM','#7a8c6e');c.restore();}
    this.weather(s,time);
    const hovered=cursor?this.townAt(s,cursor):null;
    if(tool!=='track'&&tool!=='pan'&&cursor){const e=this.edgeAt(s,cursor);if(e){path(c,e.points);c.strokeStyle=tool==='erase'?'#d95d4a99':'#ffe0a9aa';c.lineWidth=18;c.stroke();}}
    if(planning&&s.tracks.length===0){const a=s.towns[0],b=s.towns[1];path(c,[a,b]);c.strokeStyle='#fff0baaa';c.lineWidth=3;c.setLineDash([5,7]);c.stroke();c.setLineDash([]);}
    let quote=null;
    if(selected!==null&&s.towns[selected]&&tool==='track'){
      const target=hovered&&hovered.id!==selected?hovered:null;quote=target?quoteTrack(s,selected,target.id,draft):null;
      const points=quote?.points||[s.towns[selected],...draft,...(cursor?[cursor]:[])];path(c,points);c.strokeStyle=quote&&!quote.ok?'#c34331':'#fff1b8';c.lineWidth=8;c.stroke();c.strokeStyle=quote&&!quote.ok?'#f7cbb3':'#557353';c.lineWidth=3;c.setLineDash([7,7]);c.lineDashOffset=-time*12;c.stroke();c.setLineDash([]);c.lineDashOffset=0;
    }
    for(const truck of s.rival?.trucks||[])drawTruck(this,s,truck);if(s.rival?.roads.length)for(const edge of s.tracks.filter(e=>e.structure==='overpass'))this.track(edge);
    const sprites=[...s.towns.map(t=>({y:t.y,draw:()=>{this.town(s,t,{selected,hover:hovered?.id,time});drawTownShare(this,s,t);}})),...s.trains.map(t=>({y:trainPosition(s,t).y+7,draw:()=>this.train(s,t,time)}))];sprites.sort((a,b)=>a.y-b.y);for(const sprite of sprites)sprite.draw();
    if(placement){
      const target=placement.town;
      if(placement.points){path(c,placement.points);c.strokeStyle='#fff4b8';c.lineWidth=14;c.stroke();c.strokeStyle='#578875';c.lineWidth=5;c.setLineDash([8,6]);c.stroke();c.setLineDash([]);}
      if(target){c.save();c.globalAlpha=.65;if(placement.kind==='town'||placement.kind==='town_upgrade')c.drawImage(this.stationSprite(target),target.x-130,target.y-180,260,230);else if(['warehouse','depot','trading_hall'].includes(placement.kind)){const offset={warehouse:[-65,8],depot:[63,14],trading_hall:[-35,-72]}[placement.kind];structure(c,target.x+offset[0],target.y+offset[1],placement.kind,.95);}if(placement.kind==='engine'){c.save();c.translate(26,12);this.train(s,{at:target.id,edge:null,cargo:[],kind:placement.trainKind||'local'},time);c.restore();}c.globalAlpha=1;c.strokeStyle='#fff0ad';c.lineWidth=3;c.setLineDash([6,5]);c.beginPath();c.ellipse(target.x,target.y-15,100,63,0,0,TAU);c.stroke();c.setLineDash([]);c.restore();}
    }
    for(const h of this.highlights){const age=time-h.born;if(age>9)continue;c.globalAlpha=Math.min(1,(9-age)/2);c.strokeStyle='#ffedac';c.lineWidth=3;c.beginPath();c.ellipse(h.x,h.y-18,105+Math.sin(time*3)*3,68,0,0,TAU);c.stroke();round(c,h.x-110,h.y-153,220,27,7,'#244f42ee');this.text(h.label,h.x,h.y-135,'700 11px DM','#fff4cf');c.globalAlpha=1;}this.highlights=this.highlights.filter(h=>time-h.born<9);
    const rush=market(s);if(!preview&&rush.active){const town=s.towns[rush.town],badgeY=town.y<115?town.y+78:town.y-93;round(c,town.x-40,badgeY,80,20,5,'#f9df9e');this.text('MARKET DAY',town.x,badgeY+14,'800 8px DM','#76512e');}
    for(const fx of this.effects){const age=time-fx.born;if(age<1.5){c.globalAlpha=Math.max(0,1-age/1.5);this.text(fx.text,fx.x,fx.y-age*25,'800 22px DM',fx.express?'#fff0af':'#fff9e4');c.globalAlpha=1;}}this.effects=this.effects.filter(fx=>time-fx.born<1.5);
    if(quote&&cursor){const text=quote.ok?`${quote.cost} rails${quote.bridge?' + bridge':''}${quote.crossings?' + '+quote.crossings+' crossing(s)':''}${quote.cashCost?' · '+quote.cashCost+' coins':''} · build`:quote.message;const width=Math.min(380,text.length*6+24),x=Math.max(width/2+8,Math.min(WORLD_WIDTH-width/2,cursor.x)),y=Math.max(28,cursor.y-112);round(c,x-width/2,y-16,width,29,7,quote.ok?'#234c40f5':'#934431f5');this.text(text,x,y+3,'700 10px DM','#fff4d5');}
    // A subtle edge vignette makes the brightly lit railway feel like a diorama.
    c.restore();const vignette=c.createRadialGradient(this.w/2,this.h/2,Math.min(this.w,this.h)*.28,this.w/2,this.h/2,Math.hypot(this.w,this.h)/2);vignette.addColorStop(0,'#234e3a00');vignette.addColorStop(1,'#214b3a24');c.fillStyle=vignette;c.fillRect(0,0,this.w,this.h);
  }
}
