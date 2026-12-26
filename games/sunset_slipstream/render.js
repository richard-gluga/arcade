import {ghostAt} from './club.js';
import {GATES} from './sunset-slipstream-club.js';
import {vehicleSprite} from './vehicle-art.js';
import {newBuild} from './sunset-slipstream-garage.js';
import {carPose,turningSprite} from './vehicle-motion.js';
import {TRACKS,DRIVERS,raceLaps} from './sunset-slipstream-tracks.js';
import {SEGMENT,SEGMENTS,LENGTH,PLAYER_Z,roadAt,zoneAt,mod,mix} from './core.js';
const palettes = [
  {sky:['#366a9e','#7aaac2','#f5cca0'],sun:'#ffdd9d',sea:'#3c9fae',shore:'#d7c49d',grass:['#679b7d','#6f9f7c'],mount:'#568a91',far:'#7299a5',road:['#626573','#686b78']},
  {sky:['#696b99','#c58f9e','#f7c293'],sun:'#ffe5a5',sea:'#c68c6d',shore:'#c78c61',grass:['#cd9468','#d49b6c'],mount:'#946d6c',far:'#ae7e80',road:['#62606b','#696771']},
  {sky:['#42446f','#a7788d','#f6b08a'],sun:'#ffcf91',sea:'#687f9c',shore:'#ac9d89',grass:['#73867d','#7a8c7f'],mount:'#625c7c',far:'#8b7890',road:['#555668','#5d5e70']},
  {sky:['#3b7788','#9bb6ae','#d9d4ae'],sun:'#f5e3a3',sea:'#416b68',shore:'#869c79',grass:['#4b795e','#527f63'],mount:'#456b65',far:'#72968a',road:['#59666c','#616e71']},
  {sky:['#407aa2','#9ac9d8','#e9e5ce'],sun:'#fff1cc',sea:'#8aafbd',shore:'#c8cfca',grass:['#b6c7c3','#c2ceca'],mount:'#7e9eac',far:'#a7b9c1',road:['#66717e','#707c87']},
  {sky:['#151c41','#35365b','#a56381'],sun:'#edc5cf',sea:'#354b69',shore:'#626779',grass:['#3b5060','#405665'],mount:'#303b59',far:'#4b506d',road:['#43485c','#4b5064']},
  {sky:['#537fa8','#bad8cc','#f6e6af'],sun:'#fff2bd',sea:'#b6b777',shore:'#d1b567',grass:['#a4ad63','#b5b66b'],mount:'#698c76',far:'#95ad88',road:['#656970','#6e7276']},
  {sky:['#26394f','#536e80','#a6b8ba'],sun:'#c5d7d3',sea:'#38596a',shore:'#789197',grass:['#4b686c','#527477'],mount:'#354e60',far:'#5b7787',road:['#3b5261','#435c6d']},
  {sky:['#352b49','#80505c','#de8a67'],sun:'#ffd09c',sea:'#b45942',shore:'#693d3d',grass:['#58434b','#62464b'],mount:'#573448',far:'#895267',road:['#555362','#605966']},
  {sky:['#112c42','#285466','#769fa2'],sun:'#d4e6cf',sea:'#426d80',shore:'#9eb9ba',grass:['#849da4','#91aab0'],mount:'#455d78',far:'#708798',road:['#505f77','#5d6c84']}
];
function polygon(ctx,color,points){ctx.fillStyle=color;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(Math.round(x),Math.round(y)):ctx.moveTo(Math.round(x),Math.round(y)));ctx.closePath();ctx.fill();}
function sprite(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));return c;}
function carSprite(color,player=false){return sprite(128,76,c=>{
  polygon(c,'#152638',[[8,60],[17,34],[35,17],[93,17],[111,34],[120,60],[115,72],[13,72]]);
  c.fillStyle='#101b2b';c.fillRect(11,52,16,24);c.fillRect(101,52,16,24);
  polygon(c,color,[[14,56],[21,35],[38,18],[90,18],[107,35],[114,56],[114,67],[14,67]]);
  polygon(c,'#f9d4b36b',[[24,34],[38,18],[90,18],[104,34],[100,37],[29,37]]);
  polygon(c,'#193748',[[34,32],[43,22],[85,22],[95,32],[98,42],[30,42]]);
  polygon(c,'#608da0',[[43,23],[84,23],[91,29],[39,29]]);c.fillStyle='#30586b';c.fillRect(35,33,58,3);
  polygon(c,color,[[20,43],[108,43],[114,58],[14,58]]);c.fillStyle='#ffddba66';c.fillRect(22,44,84,3);
  c.fillStyle='#1f2b3c';c.fillRect(11,49,106,5);c.fillStyle=player?'#ff8a7a':'#eee7c4';c.fillRect(10,46,108,4);c.fillStyle='#141d2b';c.fillRect(22,49,5,9);c.fillRect(101,49,5,9);
  c.fillStyle='#2b2938';c.fillRect(17,57,94,11);c.fillStyle='#ff5d63';c.fillRect(20,58,26,5);c.fillRect(82,58,26,5);c.fillStyle='#ffe59a';c.fillRect(21,58,23,2);c.fillRect(84,58,22,2);
  c.fillStyle='#f7e5ce';c.fillRect(55,60,18,6);c.fillStyle='#383b4a';c.fillRect(58,62,12,2);c.fillStyle='#78818a';c.fillRect(17,69,94,3);c.fillStyle='#181e2a';c.fillRect(23,68,11,6);c.fillRect(95,68,11,6);
  c.fillStyle='#fff0c98a';c.fillRect(15,54,3,3);c.fillRect(110,54,3,3);
});}
function palmSprite(){return sprite(128,220,c=>{
  polygon(c,'#66564b',[[58,220],[70,220],[78,132],[82,55],[75,47],[70,129]]);
  polygon(c,'#aa8263',[[63,218],[68,218],[75,131],[78,54],[75,54],[70,131]]);
  c.fillStyle='#4e5e4c';for(let y=75;y<214;y+=14)c.fillRect(69-(y>140?4:0),y,9,3);
  const fronds=[[[76,53],[47,20],[18,17],[0,31],[34,27],[62,49]],[[76,53],[54,39],[20,48],[2,79],[26,61],[52,56]],[[76,53],[86,23],[113,14],[125,24],[101,29],[88,48]],[[76,53],[105,43],[127,64],[128,85],[113,67],[91,57]],[[76,53],[69,9],[77,0],[88,10],[82,36]],[[76,53],[57,72],[52,98],[65,83],[81,60]]];
  fronds.forEach((p,i)=>polygon(c,i%2?'#245b52':'#38755c',p));
  polygon(c,'#5a9366',[[6,29],[34,24],[63,41],[48,25],[20,20]]);polygon(c,'#72a071',[[86,28],[110,18],[122,22],[99,30],[86,46]]);
  c.fillStyle='#bd8c59';c.fillRect(74,51,7,8);c.fillStyle='#7c634c';c.fillRect(81,56,6,7);
});}
function rockSprite(){return sprite(140,150,c=>{polygon(c,'#8f5e54',[[0,150],[12,72],[34,59],[47,13],[81,0],[103,23],[112,85],[137,110],[140,150]]);polygon(c,'#cd8c65',[[12,72],[34,59],[47,13],[81,0],[77,76],[54,150],[0,150]]);polygon(c,'#b8795a',[[81,0],[103,23],[112,85],[92,69],[77,76]]);polygon(c,'#dfaa77',[[47,13],[81,0],[78,17],[45,31]]);c.fillStyle='#704e4e';c.fillRect(12,112,90,7);c.fillStyle='#dc9a6a';c.fillRect(34,53,42,5);});}
function shrubSprite(){return sprite(64,40,c=>{polygon(c,'#315f54',[[0,40],[7,22],[19,26],[26,8],[39,1],[50,22],[58,17],[64,40]]);polygon(c,'#628966',[[7,22],[19,26],[26,8],[37,3],[30,26],[25,34]]);c.fillStyle='#a8ad79';c.fillRect(43,23,4,4);c.fillRect(20,29,4,3);});}
function signSprite(turn){return sprite(74,90,c=>{c.fillStyle='#576777';c.fillRect(33,42,7,48);c.fillStyle='#b9b6a1';c.fillRect(34,42,2,46);polygon(c,'#172d43',[[0,0],[74,0],[74,48],[0,48]]);c.fillStyle='#f7cf83';c.fillRect(3,3,68,42);for(let i=0;i<3;i++)polygon(c,'#273c4b',turn>0?[[9+i*20,9],[17+i*20,9],[30+i*20,24],[17+i*20,39],[9+i*20,39],[21+i*20,24]]:[[25+i*20,9],[17+i*20,9],[4+i*20,24],[17+i*20,39],[25+i*20,39],[13+i*20,24]]);});}
function pineSprite(){return sprite(100,190,c=>{c.fillStyle='#6b6355';c.fillRect(45,130,12,60);for(let i=0;i<4;i++)polygon(c,i%2?'#32665c':'#447c67',[[50,5+i*26],[6+i*3,91+i*24],[94-i*3,91+i*24]]);polygon(c,'#aac0a0',[[50,5],[39,29],[61,29]]);});}
function towerSprite(){return sprite(100,180,c=>{c.fillStyle='#25344e';c.fillRect(8,25,84,155);c.fillStyle='#3f425f';c.fillRect(65,25,27,155);c.fillStyle='#af84c2';c.fillRect(8,25,84,4);c.fillRect(5,45,90,3);c.fillStyle='#28344c';c.fillRect(34,10,40,15);c.fillStyle='#e0be94';for(let y=40;y<170;y+=15)for(let x=17;x<86;x+=16)if((x+y)%3)c.fillRect(x,y,7,5);c.fillStyle='#90c4c8';c.fillRect(17,82,68,4);});}
function windmillSprite(){return sprite(128,200,c=>{polygon(c,'#c4c7ad',[[49,200],[80,200],[72,64],[59,64]]);polygon(c,'#697b79',[[65,24],[59,68],[70,68]]);c.fillStyle='#ece6c4';c.fillRect(61,4,7,110);c.fillRect(13,57,105,7);c.fillStyle='#546a73';c.fillRect(58,55,14,14);polygon(c,'#f0dfaf',[[63,5],[50,42],[63,42]]);polygon(c,'#f0dfaf',[[116,60],[77,46],[77,60]]);});}
export class Renderer {
  constructor(canvas){this.canvas=canvas;this.ctx=canvas.getContext('2d',{alpha:false});this.palms=palmSprite();this.windmill=windmillSprite();this.rock=rockSprite();this.pine=pineSprite();this.tower=towerSprite();this.shrub=shrubSprite();this.signs=[signSprite(-1),signSprite(1)];this.player=carSprite('#d84a56',true);this.cars=['#f6d08a','#8bcbd2','#b0b0da','#ef8265','#a8c4a6'].map(c=>carSprite(c));this.resize();}
  resize(){this.w=Math.max(360,Math.min(960,Math.round(innerWidth/2)));this.h=Math.round(this.w*innerHeight/innerWidth);this.canvas.width=this.w;this.canvas.height=this.h;this.ctx.imageSmoothingEnabled=false;this.touchPortrait=matchMedia('(pointer:coarse)').matches&&innerHeight>innerWidth;this.carY=this.touchPortrait?this.h-140*this.w/innerWidth:this.h*.88;}
  draw(run,{time=0,title=false,steer=0,boost=false,ghost=null,brake=0,reducedMotion=false,flyover=false}={}){
    const c=this.ctx,w=this.w,h=this.h,zone=Number.isInteger(run.track)?TRACKS[run.track].zone:zoneAt(run.distance),p=palettes[zone],road=z=>roadAt(z,run.track??null),lineEvery=run.activity?.length&&run.mode==='license'?run.activity.length/SEGMENT:Number.isInteger(run.track)?TRACKS[run.track].length/SEGMENT:900;
    const motion=reducedMotion?0:1;const horizon=h*(flyover?.34:.43)+Math.sin(time*14)*Math.min(1.2,run.speed/12000)*motion,curve=road(run.distance+PLAYER_Z).curve,shift=curve*w*.055+run.x*w*.025;
    const sky=c.createLinearGradient(0,0,0,horizon);sky.addColorStop(0,p.sky[0]);sky.addColorStop(.65,p.sky[1]);sky.addColorStop(1,p.sky[2]);c.fillStyle=sky;c.fillRect(0,0,w,h);
    // A striped setting sun and pixel-stepped clouds anchor the horizon.
    const sx=w*.72-shift*.6,sy=horizon*.72,sr=Math.min(w*(zone===5?.025:.065),h*.11);
    if(zone===5||zone===9){c.fillStyle='#e5d9d299';for(let i=0;i<42;i++)c.fillRect(mod(i*79+23,w),mod(i*37+7,horizon*.7),1,1);}
    if(zone===9){for(let ribbon=0;ribbon<4;ribbon++){const pts=[];for(let x=0;x<=w;x+=12)pts.push([x,horizon*(.18+ribbon*.08)+Math.sin(x*.012+ribbon+time*.07*motion)*18]);for(let x=w;x>=0;x-=12)pts.push([x,horizon*(.24+ribbon*.08)+Math.sin(x*.012+ribbon+time*.07*motion)*18]);polygon(c,['#54c9ad44','#5fe2be33','#b7a1e544','#78cfd333'][ribbon],pts);}}
    c.fillStyle=p.sun;for(let y=-sr;y<sr;y+=2){const half=Math.sqrt(sr*sr-y*y);if(y<sr*.1||Math.floor(y/5)%3!==0)c.fillRect(Math.round(sx-half),Math.round(sy+y),Math.round(half*2),2);}
    for(let i=0;i<6;i++){const x=mod(i*w*.23-shift*.3,w+100)-50,y=horizon*(.22+(i%3)*.14);c.fillStyle='#f9dfc544';c.fillRect(x,y,65,3);c.fillRect(x+15,y-3,34,3);c.fillRect(x-10,y+3,90,2);}
    c.fillStyle=p.sea;c.fillRect(0,horizon,w,h-horizon);
    for(let layer=0;layer<2;layer++){
      const points=[[-60,horizon+12]];for(let x=-60;x<=w+80;x+=12){const v=x+shift*(layer+1);const peak=Math.sin(v*.016+layer*4)*.45+Math.sin(v*.037+2)*.23+Math.sin(v*.008)*.32;points.push([x,horizon-10-Math.max(0,peak+.12)*(layer?42:64)]);}points.push([w+80,horizon+12]);polygon(c,layer?p.mount:p.far,points);
    }
    c.fillStyle=p.sea;c.fillRect(0,horizon+9,w,h*.14);
    c.fillStyle='#f8ddb538';for(let j=0;j<13;j++){const yy=horizon+13+j*4;const len=12+j*4;c.fillRect(sx-len/2+Math.sin(j*3+time*.25)*12,yy,len,1);}
    const cameraHeight=flyover?2600:this.touchPortrait?(this.carY/h-.43)*2*PLAYER_Z/.84:1050;
    const cameraY=road(run.distance+PLAYER_Z).y+cameraHeight,base=Math.floor(run.distance/SEGMENT),fraction=mod(run.distance,SEGMENT)/SEGMENT;
    let x=0,dx=-road(run.distance).curve*fraction,maxY=h;const visible=[];
    const projection=(z,y,worldX)=>{const scale=.84/z;return {x:w/2+scale*(worldX-run.x*2000)*w/2,y:horizon-scale*(y-cameraY)*h/2,w:scale*2000*w/2,scale};};
    for(let n=0;n<170;n++){
      const index=base+n,worldZ=index*SEGMENT,z1=worldZ-run.distance,z2=z1+SEGMENT;
      const a=projection(Math.max(1,z1),road(worldZ).y,x),b=projection(z2,road(worldZ+SEGMENT).y,x+dx);
      x+=dx;dx+=road(worldZ).curve;
      if(z1<=.84||b.y>=maxY||b.y>=a.y)continue;
      const clip=maxY,band=Math.floor(index/3)%2;
      c.fillStyle=p.grass[band];c.fillRect(0,Math.max(0,Math.round(b.y)),w,Math.round(Math.min(a.y,maxY))-Math.round(b.y));
      // The coast remains visible beyond the left sand shoulder.
      if([0,2,5].includes(zone)){polygon(c,p.shore,[[0,a.y],[a.x-a.w*1.55,a.y],[b.x-b.w*1.55,b.y],[0,b.y]]);polygon(c,p.sea,[[0,a.y],[a.x-a.w*2.8,a.y],[b.x-b.w*2.8,b.y],[0,b.y]]);}
      polygon(c,band?'#f1e4ce':'#c66160',[[a.x-a.w*1.075,a.y],[a.x+a.w*1.075,a.y],[b.x+b.w*1.075,b.y],[b.x-b.w*1.075,b.y]]);
      polygon(c,p.road[band],[[a.x-a.w,a.y],[a.x+a.w,a.y],[b.x+b.w,b.y],[b.x-b.w,b.y]]);
      for(const edge of [-.965,.965])polygon(c,'#d9d8cb',[[a.x+a.w*(edge-.007),a.y],[a.x+a.w*(edge+.007),a.y],[b.x+b.w*(edge+.007),b.y],[b.x+b.w*(edge-.007),b.y]]);
      if(band)for(const lane of [-1/3,1/3])polygon(c,'#d6d4ca',[[a.x+a.w*(lane-.009),a.y],[a.x+a.w*(lane+.009),a.y],[b.x+b.w*(lane+.009),b.y],[b.x+b.w*(lane-.009),b.y]]);
      if(run.mode==='license'&&run.activity.id===0&&worldZ>=56000+PLAYER_Z&&worldZ<=65000+PLAYER_Z)polygon(c,band?'#4da5b9':'#68c3cf',[[a.x-a.w*.87,a.y],[a.x+a.w*.87,a.y],[b.x+b.w*.87,b.y],[b.x-b.w*.87,b.y]]);
      if(mod(index,lineEvery)<3){for(let k=0;k<12;k++)polygon(c,k%2===index%2?'#f6ecda':'#293142',[[a.x-a.w+k*a.w/6,a.y],[a.x-a.w+(k+1)*a.w/6,a.y],[b.x-b.w+(k+1)*b.w/6,b.y],[b.x-b.w+k*b.w/6,b.y]]);}
      visible.push({index,a,b,clip});maxY=b.y;
    }
    const racers=run.rivals?run.rivals.filter(r=>r.finish===null).map(r=>({z:r.distance+PLAYER_Z,x:r.x,color:r.id-1,id:r.id})):[...run.traffic];
    const ghostPosition=ghostAt(ghost,run.elapsed,run.track);if(ghostPosition){racers.push({ghost:true,z:ghostPosition.distance+PLAYER_Z,x:ghostPosition.x,color:0});const key=JSON.stringify(ghost.build);if(key!==this.ghostKey){this.ghostKey=key;this.ghostImage=vehicleSprite({...ghost.build,paint:5});}}
    const paint=(img,xx,yy,scale,clip)=>{const sw=img.width*scale,sh=img.height*scale,cut=Math.max(0,yy-clip);if(sh<=cut||sw<1)return;c.drawImage(img,0,0,img.width,img.height*(1-cut/sh),Math.round(xx-sw/2),Math.round(yy-sh),Math.round(sw),Math.round(sh-cut));};
    for(let j=visible.length-1;j>=0;j--){const s=visible[j],pnt=s.a,scale=pnt.w/2000;
      if(s.index%11===0){const side=s.index%22===0?-1:1;paint(zone===1||zone===8?this.rock:zone===3||zone===4||zone===9?this.pine:zone===5||zone===7?this.tower:zone===6?this.windmill:this.palms,pnt.x+pnt.w*side*(1.4+(s.index%5)*.12),pnt.y,scale*(zone===1?10:13),s.clip);}
      if(s.index%7===0)paint(this.shrub,pnt.x+pnt.w*(s.index%14?-1.24:1.3),pnt.y,scale*7,s.clip);
      if(s.index%37===0&&Math.abs(road(s.index*SEGMENT).curve)>.6){const turn=road(s.index*SEGMENT).curve;paint(this.signs[turn>0?1:0],pnt.x+pnt.w*(turn>0?-1.18:1.18),pnt.y,scale*6,s.clip);}
      for(const car of racers){if(Math.floor(car.z/SEGMENT)!==s.index)continue;const t=mod(car.z,SEGMENT)/SEGMENT,point={x:mix(s.a.x,s.b.x,t),y:mix(s.a.y,s.b.y,t),w:mix(s.a.w,s.b.w,t)};if(car.ghost){c.save();c.globalAlpha=.6;paint(this.ghostImage,point.x+point.w*car.x,point.y,point.w/2000*3.5,s.clip);c.restore();if(point.w>25){c.fillStyle='#b8fff0';c.font='bold 8px monospace';c.textAlign='center';c.fillText('PB GHOST',point.x+point.w*car.x,point.y-point.w*.16);}}else paint(this.cars[car.color],point.x+point.w*car.x,point.y,point.w/2000*3.5,s.clip);if(car.id&&point.w>70&&point.y<s.clip){c.font='bold '+Math.max(5,Math.min(10,Math.floor(point.w*.045)))+'px monospace';c.textAlign='center';c.fillStyle='#fff2c8';c.fillText(DRIVERS[car.id],point.x+point.w*car.x,point.y-point.w*.145);}}
      if(run.mode==='license'&&run.activity.id===2)for(const [i,gate]of GATES.entries())if(Math.floor((gate.distance+PLAYER_Z)/SEGMENT)===s.index){const center=pnt.x+pnt.w*gate.x,half=pnt.w*.34,top=pnt.y-pnt.w*.28;c.fillStyle='#79eddb';c.fillRect(center-half,top,Math.max(2,pnt.w*.025),pnt.w*.28);c.fillRect(center+half,top,Math.max(2,pnt.w*.025),pnt.w*.28);c.fillStyle='#93ecda66';c.fillRect(center-half,top,half*2,Math.max(2,pnt.w*.025));if(pnt.w>60){c.fillStyle='#eaffed';c.font='bold 10px monospace';c.textAlign='center';c.fillText('GATE '+(i+1),center,top-3);}}
      if(mod(s.index,lineEvery)===lineEvery-15){const pw=pnt.w*2.3,py=pnt.y-pnt.w*.8;c.fillStyle='#e8d7ac';c.fillRect(pnt.x-pw/2,py,Math.max(2,scale*14),pnt.y-py);c.fillRect(pnt.x+pw/2,py,Math.max(2,scale*14),pnt.y-py);c.fillStyle='#233c4b';c.fillRect(pnt.x-pw/2,py,pw,pnt.w*.16);if(pnt.w>40){c.fillStyle='#ffe3a6';c.textAlign='center';c.font=`bold ${Math.max(5,Math.floor(pnt.w*.1))}px monospace`;c.fillText(run.activity?(run.mode==='license'&&run.activity.id===0?'BRAKE':s.index>=lineEvery*(run.activity.laps-1)?'FINISH':'LAP '+(Math.floor(s.index/lineEvery)+1)):run.mode==='career'?(s.index>=lineEvery*(raceLaps(run)-1)?'FINISH':'LAP '+(Math.floor(s.index/lineEvery)+1)):(s.index%2700===2685?'FINISH':'CHECKPOINT'),pnt.x,py+pnt.w*.12);}}
    }
    if(zone===7){c.strokeStyle='#c4e7f344';c.lineWidth=1;for(let i=0;i<45;i++){const xx=mod(i*97-time*100*motion,w),yy=mod(i*61+time*170*motion,h);c.beginPath();c.moveTo(xx,yy);c.lineTo(xx-4,yy+10);c.stroke();}}
    const pose=carPose(run,steer),b=run.vehicle||newBuild(),key=[b.car,b.paint,b.livery,b.rims,b.number,b.fitted.aero].join(':');if(this.vehicleKey!==key){this.vehicleKey=key;this.vehicleFrames=Array.from({length:13},(_,i)=>turningSprite(b,(i-6)/10));}const player=this.vehicleFrames[Math.round(pose.turn*10)+6];this.pose=pose;
    const playerW=Math.min(w*.22,h*.39,152),playerH=playerW*76/128,px=w*.5+(run.dynamics?.lateral??steer)*4,py=this.carY+(Math.sin(time*32)*(run.speed>3000?1:0)-Math.min(1,Number(brake))*3)*motion,shake=run.collision>0?Math.sin(time*80)*3*motion:0;
    c.fillStyle='#14233466';c.beginPath();c.ellipse(px,py-1,playerW*.6,playerH*.12,0,0,Math.PI*2);c.fill();
    if(run.skill?.charge>0){c.strokeStyle=run.skill.charge===1?'#f9d886aa':'#8fe2d9aa';c.lineWidth=1;for(const side of [-1,1])for(let j=0;j<3;j++){const xx=px+side*(playerW*.6+j*5);c.beginPath();c.moveTo(xx,py-playerH*.9);c.lineTo(xx+side*8,py+7);c.stroke();}}
    if(boost){for(const side of [-1,1]){polygon(c,'#8ff6e3',[[px+side*playerW*.28-6,py-3],[px+side*playerW*.28+6,py-3],[px+side*playerW*.28+3,py+14+Math.sin(time*45)*5],[px+side*playerW*.28-3,py+19]]);polygon(c,'#eef8cb',[[px+side*playerW*.28-3,py-3],[px+side*playerW*.28+3,py-3],[px+side*playerW*.28,py+12]]);}}
    if(Math.abs(run.x)>1.03&&run.speed>500){c.fillStyle=['#d1b996aa','#d58a60bb','#c4baa1aa','#719c78bb','#e6f5f5bb','#b2a2a7aa','#c4b776aa','#9aafb3aa','#cf8766aa','#d3ebedaa'][zone];for(let i=0;i<10;i++){const xx=px+(i%2?1:-1)*playerW*.45+Math.sin(i*27+time*4)*10,yy=py+mod(time*70+i*7,35);c.fillRect(xx,yy,4+i%4,3);}}
    if(pose.sliding&&!flyover){
      const slip=run.dynamics.slip,trail=run.elapsed,tail=(run.dynamics.lateral-pose.turn*2)*playerW*.16;
      c.strokeStyle='#17212d88';c.lineWidth=Math.max(1,playerW*.035);
      for(const side of [-1,1]){c.beginPath();c.moveTo(px+side*playerW*.38,py-4);c.quadraticCurveTo(px+side*playerW*.4-tail*.5,py+playerH*.16,px+side*playerW*.42-tail,py+playerH*(.3+slip*.35));c.stroke();}
      for(let i=0;i<12;i++){const age=mod(trail*2+i/12,1),size=2+age*(4+slip*7),xx=px+(i%2?1:-1)*playerW*.4-tail*age+Math.sin(i*19)*age*10,yy=py+age*playerH*.6;c.fillStyle=`rgba(224,226,215,${(1-age)*(.22+slip*.35)})`;c.fillRect(Math.round(xx),Math.round(yy),Math.round(size),Math.round(size*.65));}
    }
    c.save();c.translate(px+shake,py-playerH*.4);c.rotate(pose.roll*motion);c.scale(1,1-Math.min(1,Number(brake))*.07*motion);if(!flyover)c.drawImage(player,-playerW/2,-playerH*.6,playerW,playerH);if(brake&&!flyover){c.fillStyle='#ffb8a1';for(const side of [-1,1])c.fillRect(side*playerW*.31-playerW*.09,playerH*.16,playerW*.18,3);}c.restore();
    if(run.collision>.9){c.fillStyle='#ff8a652b';c.fillRect(0,0,w,h);}
    if(!title&&boost&&!reducedMotion){c.strokeStyle='#c5f1e34a';c.lineWidth=1;for(let i=0;i<14;i++){const side=i%2?1:-1,xx=w*.5+side*(w*.32+i*4),yy=mod(time*220+i*41,h);c.beginPath();c.moveTo(xx,yy);c.lineTo(xx+side*15,yy+33);c.stroke();}}
  }
}
