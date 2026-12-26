// Procedural capital weapon machinery. Static metalwork is cached by ArtBank;
// the renderer adds live turbines, charge rings, heat and muzzle light.
export function capitalBase(c,w,{metal,cut,vent,light}){
 const h=w.size*27-5;
 metal(c,cut(-h,-h,h*2,h*2,12),{top:'#aebbc4',mid:'#415768',bottom:'#101e2e',depth:6});
 metal(c,cut(-h+5,-h+5,h*2-10,h*2-10,10),{top:'#344957',mid:'#172b3e',bottom:'#071421',depth:2});
 for(const sign of [-1,1])for(let i=-h+16;i<h-8;i+=18){
  vent(c,sign>0?h-12:-h+5,i,7,12);light(c,i,sign>0?h-7:-h+5,9,2,w.color);
 }
 for(const x of [-h+10,h-10])for(const y of [-h+10,h-10]){
  metal(c,cut(x-6,y-6,12,12,3),{top:'#bbc4c7',mid:'#607586',bottom:'#263a4a'});
  light(c,x-2,y-2,4,4,w.color);
 }
 c.strokeStyle=w.color+'70';c.lineWidth=1;c.beginPath();c.arc(0,0,h*.72,0,Math.PI*2);c.stroke();
 c.fillStyle='#b9d1d4';c.font='5px monospace';c.textAlign='center';c.fillText(w.short+' / CAPITAL',0,h-12);
}
export function capitalHead(c,type,w,{metal,cut,vent,light}){
 const h=w.size*27-12,TAU=Math.PI*2;
 const armor=(x,y,width,height)=>metal(c,cut(x,y,width,height,6),{top:'#d2d7cf',mid:'#6e8999',bottom:'#223c53',depth:4});
 const ring=(r,width,color)=>{c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.arc(0,0,r,0,TAU);c.stroke();};
 if(type==='helix'){
  armor(-27,-12,54,37);
  for(const x of [-21,12]){armor(x,-h,9,h+12);for(let y=-h+4;y<10;y+=9)light(c,x+2,y,5,4,w.color);armor(x-5,-h+5,19,9);}
  armor(-9,-25,18,47);light(c,-3,-20,6,30,w.color);vent(c,-20,28,40,7);
 }else if(type==='tempest'){
  ring(25,12,'#71839f');ring(25,2,w.color);
  for(let i=0;i<6;i++){c.save();c.rotate(i*TAU/6);armor(-6,-h,12,22);for(let y=-h+4;y<-h+20;y+=4)light(c,-7,y,14,1,w.color);c.restore();}
  c.fillStyle='#e5dfff';c.beginPath();c.arc(0,0,12,0,TAU);c.fill();ring(13,3,w.color);
 }else if(type==='hiveforge'){
  for(const side of [-1,1]){armor(side<0?-h:5,-h,h-5,h*2);for(let i=0;i<3;i++){
   const x=side<0?-h+5:10,y=-h+5+i*(h*2-12)/3;c.fillStyle='#030d17';c.fillRect(x,y,h-15,20);
   light(c,x+2,y+2,2,15,w.color);light(c,x+h-20,y+2,2,15,w.color);
   c.fillStyle='#9dc2bd';c.beginPath();c.moveTo(x+12,y+4);c.lineTo(x+7,y+15);c.lineTo(x+17,y+15);c.fill();
  }}armor(-5,-h-3,10,h*2+6);light(c,-2,-h+2,4,24,w.color);
 }else if(type==='starfall'){
  armor(-h+4,-h+4,h*2-8,h*2-8);
  for(let row=0;row<3;row++)for(let col=0;col<3;col++){
   const x=(col-1)*37,y=(row-1)*37;armor(x-17,y-17,34,34);vent(c,x-12,y+11,24,4);light(c,x-13,y-14,5,2,w.color);c.fillStyle='#06121c';c.beginPath();c.arc(x,y,14,0,TAU);c.fill();
   c.strokeStyle='#9daeb3';c.lineWidth=2;c.stroke();c.fillStyle=w.color;c.beginPath();c.arc(x,y,9,0,TAU);c.fill();
   c.fillStyle='#f4f1d5';c.beginPath();c.moveTo(x,y-10);c.lineTo(x-5,y+5);c.lineTo(x+5,y+5);c.fill();
  }
 }else{
  const ultimate=type==='dawnstar';ring(h*.7,13,'#71879c');ring(h*.7,2,w.color);ring(h*.47,9,'#273e55');ring(h*.47,2,w.color);
  for(let i=0;i<(ultimate?8:6);i++){c.save();c.rotate(i*TAU/(ultimate?8:6));armor(-8,-h,16,h*.48);light(c,-3,-h+5,6,h*.29,w.color);vent(c,-5,-h+9,10,10);c.restore();}
  const g=c.createRadialGradient(-5,-6,0,0,0,h*.38);g.addColorStop(0,ultimate?'#fffbed':'#030714');g.addColorStop(.6,ultimate?'#ffe298':'#080d25');g.addColorStop(1,w.color);c.fillStyle=g;c.beginPath();c.arc(0,0,h*.37,0,TAU);c.fill();
  if(ultimate){armor(-16,-h-2,10,h*.7);armor(6,-h-2,10,h*.7);light(c,-13,-h,4,h*.6,w.color);light(c,9,-h,4,h*.6,w.color);}
 }
}
