import {paintRoad} from './rival-view.js';
import {LAND} from './land.js';
import {WORLD_WIDTH,WORLD_HEIGHT,riverX,distance} from './core.js';
import {ellipse,pine,tree,building} from './scenery.js';
const nearLine=(p,e)=>{for(let i=1;i<e.points.length;i++){const a=e.points[i-1],b=e.points[i],dx=b.x-a.x,dy=b.y-a.y,k=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1)));if(Math.hypot(p.x-a.x-dx*k,p.y-a.y-dy*k)<25)return true;}return false;};
const hash=(x,y,seed)=>{let v=Math.imul(x+173,374761393)^Math.imul(y+431,668265263)^seed;v=Math.imul(v^(v>>>13),1274126177);return (v^(v>>>16))>>>0;};
// Bounded LRU tiles keep the much larger countryside usable on phones.
export class Terrain{
  constructor(){this.tiles=new Map();}
  draw(c,s,view,width,height,paintTrack){
    const key=`${s.seed}:`+s.towns.map(t=>`${t.x},${t.y},${t.level}`).join(';')+s.tracks.map(e=>`${e.id}:${e.fast}:${e.structure}`).join(';')+';roads:'+(s.rival?.roads.length||0);
    if(s!==this.run||s.tracks!==this.trackSource||key!==this.key){this.run=s;this.trackSource=s.tracks;this.key=key;this.tiles.clear();this.edges=s.tracks.map(e=>({edge:e,left:Math.min(...e.points.map(p=>p.x))-25,right:Math.max(...e.points.map(p=>p.x))+25,top:Math.min(...e.points.map(p=>p.y))-25,bottom:Math.max(...e.points.map(p=>p.y))+25}));}
    const size=view.scale<.3?2048:view.scale<.7?1024:512,resolution=512;
    const left=Math.max(-600,-view.x/view.scale),top=Math.max(-500,-view.y/view.scale),right=Math.min(WORLD_WIDTH+600,(width-view.x)/view.scale),bottom=Math.min(WORLD_HEIGHT+500,(height-view.y)/view.scale);
    for(let ty=Math.floor(top/size);ty<Math.ceil(bottom/size);ty++)for(let tx=Math.floor(left/size);tx<Math.ceil(right/size);tx++){
      const id=`${size}:${tx}:${ty}`;let tile=this.tiles.get(id);if(!tile){tile=this.paint(s,tx*size,ty*size,size,resolution,paintTrack);this.tiles.set(id,tile);}else{this.tiles.delete(id);this.tiles.set(id,tile);}c.drawImage(tile,tx*size,ty*size,size,size);
    }
    while(this.tiles.size>40)this.tiles.delete(this.tiles.keys().next().value);
  }
  paint(s,left,top,size,resolution,paintTrack){
    const canvas=document.createElement('canvas');canvas.width=canvas.height=resolution;const c=canvas.getContext('2d');c.scale(resolution/size,resolution/size);c.translate(-left,-top);c.lineJoin='round';c.lineCap='round';
    const gradient=c.createLinearGradient(0,0,WORLD_WIDTH,WORLD_HEIGHT);gradient.addColorStop(0,'#b5c78d');gradient.addColorStop(.5,'#abc291');gradient.addColorStop(1,'#a5bc8c');c.fillStyle=gradient;c.fillRect(left,top,size,size);
    let seed=hash(left,top,s.seed);const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    for(let i=0;i<500;i++){const x=left+rnd()*size,y=top+rnd()*size;c.fillStyle=i%3?'#426e4720':'#fff0b133';c.fillRect(x,y,1.4,1.1);}
    for(let i=0;i<9;i++)ellipse(c,left+rnd()*size,top+rnd()*size,40+rnd()*100,25+rnd()*60,i%2?'#ebdfac12':'#4d81520b');
    for(const z of LAND){if(z.x+z.rx<left||z.x-z.rx>left+size||z.y+z.ry<top||z.y-z.ry>top+size)continue;c.save();if(z.kind==='hill'){for(let n=4;n>=1;n--){const k=n/4;ellipse(c,z.x,z.y-z.ry*(1-k)*.15,z.rx*k,z.ry*k,['','#95a57c80','#a5b38b80','#b2bd9680','#84956d40'][n]);c.strokeStyle='#657e5540';c.lineWidth=2;c.beginPath();c.ellipse(z.x,z.y-z.ry*(1-k)*.15,z.rx*k,z.ry*k,0,0,Math.PI*2);c.stroke();}}else{ellipse(c,z.x,z.y,z.rx,z.ry,'#639e8c70');for(let n=0;n<20;n++){const a=n*2.4,r=Math.sqrt(n/20);ellipse(c,z.x+Math.cos(a)*z.rx*r*.8,z.y+Math.sin(a)*z.ry*r*.8,18,6,'#a9c7a880');}}c.restore();}
    const river=[];for(let y=top-10;y<=top+size+10;y+=7)river.push({x:riverX(y),y});
    c.beginPath();river.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));for(const [color,line]of [['#7a9b6d',85],['#ddcda2',74],['#477f77',61],['#69aa9f',55]]){c.strokeStyle=color;c.lineWidth=line;c.stroke();}
    c.strokeStyle='#c1e3c15c';c.lineWidth=1.4;for(let y=Math.floor(top/29)*29;y<top+size;y+=29){c.beginPath();c.moveTo(riverX(y)-18,y);c.lineTo(riverX(y)+3,y+2);c.stroke();}
    const towns=s.towns.filter(t=>t.x>left-160&&t.x<left+size+160&&t.y>top-160&&t.y<top+size+160),edges=this.edges.filter(e=>e.right>left-30&&e.left<left+size+30&&e.bottom>top-30&&e.top<top+size+30).map(e=>e.edge);
    for(const t of towns){const growth=(t.level-1)*10;ellipse(c,t.x,t.y-12,76+growth,52+growth*.5,'#87a16b38');ellipse(c,t.x,t.y-8,64+growth,37+growth*.5,'#dfd2a48c');c.strokeStyle='#dbcca0';c.lineWidth=9;c.beginPath();c.moveTo(t.x-35,t.y-20);c.lineTo(t.x+20,t.y+1);c.lineTo(t.x+42,t.y-21);c.stroke();}
    // Global grid seeds make trees continuous across tile edges and zoom levels.
    const plants=[];for(let gy=Math.floor((top-70)/65);gy<=Math.ceil((top+size+70)/65);gy++)for(let gx=Math.floor((left-50)/65);gx<=Math.ceil((left+size+50)/65);gx++){
      const h=hash(gx,gy,s.seed),x=gx*65+(h%43),y=gy*65+((h>>>8)%47);if(h%100>58||Math.abs(x-riverX(y))<55||towns.some(t=>distance(t,{x,y})<88+(t.level-1)*12)||edges.some(e=>nearLine({x,y},e))||s.rival?.roads.some(e=>nearLine({x,y},e)))continue;
      plants.push({x,y,h});
    }
    plants.sort((a,b)=>a.y-b.y);for(const {x,y,h}of plants){if(h%29===0){c.save();c.translate(x-40,y-15);c.rotate(-.14);c.fillStyle='#c6af65';c.fillRect(0,0,95,48);c.strokeStyle='#edd58c';c.lineWidth=2;for(let i=7;i<95;i+=9){c.beginPath();c.moveTo(i,2);c.lineTo(i,46);c.stroke();}c.restore();building(c,x+35,y+8,{scale:.45,roof:'#a0704b'});}else(h%3?pine:tree)(c,x,y,.55+(h%55)/100,h%5===0?2:0);}
    for(const road of s.rival?.roads||[])paintRoad(road,c);
    for(const edge of [...edges].sort((a,b)=>({tunnel:0,surface:1,overpass:2}[a.structure]??1)-({tunnel:0,surface:1,overpass:2}[b.structure]??1)))paintTrack(edge,c);
    return canvas;
  }
}
