const TAU=Math.PI*2;
export function invasionHull(c,type,{hull,light,ring,cylinder,vent,accent}){
 if(!['aegis','blink','disruptor','leech','vortex','mirror','glacier','tempest','maw','nexus'].includes(type))return false;
 const lamp=(x,y,w,h)=>light(c,x,y,w,h,accent);
 if(type==='aegis'){
  hull([[-12,-31],[12,-31],[17,25],[0,35],[-17,25]]);
  for(const x of [-26,26]){c.save();c.translate(x,0);ring(c,14,'#9bbac9',5);ring(c,10,accent,2);lamp(-2,-8,4,16);c.restore();}lamp(-4,-23,8,20);
 }else if(type==='blink'){
  for(const sign of [-1,1]){c.save();c.scale(sign,1);hull([[3,-8],[21,-37],[30,-29],[17,6],[31,29],[10,18]]);lamp(17,-24,3,18);c.restore();}hull([[0,-28],[7,4],[0,26],[-7,4]]);lamp(-2,-12,4,27);
 }else if(type==='disruptor'){
  hull([[-34,20],[-30,-14],[-12,-24],[12,-24],[30,-14],[34,20],[0,30]]);
  for(const x of [-24,0,24]){cylinder(c,x-3,-40,6,48);c.save();c.translate(x,-27);ring(c,8,accent,2);c.restore();}vent(c,-14,4,28,15);lamp(-8,22,16,3);
 }else if(type==='leech'){
  hull([[-13,-27],[13,-27],[21,26],[0,36],[-21,26]]);
  for(const sign of [-1,1]){c.save();c.scale(sign,1);hull([[12,-10],[31,-36],[38,-16],[26,19],[15,24],[22,-10]]);lamp(27,-12,3,20);c.restore();}ring(c,12,accent,3);lamp(-3,-8,6,17);
 }else if(type==='vortex'||type==='maw'){
  const n=type==='maw'?8:5;ring(c,28,'#8898b5',7);ring(c,22,accent,2);
  for(let i=0;i<n;i++){c.save();c.rotate(i/n*TAU);hull([[-7,-22],[-11,-37],[0,-44],[9,-33],[6,-22]]);lamp(-2,-37,4,11);c.restore();}
  c.fillStyle='#040a1a';c.beginPath();c.arc(0,0,18,0,TAU);c.fill();ring(c,15,'#695687',1);if(type==='vortex')hull([[-6,8],[0,-16],[6,8],[0,17]]);
 }else if(type==='mirror'){
  for(let i=0;i<4;i++){c.save();c.rotate(i/4*TAU);hull([[0,-40],[19,-16],[6,-6],[-6,-6],[-19,-16]]);lamp(-2,-30,4,15);c.restore();}ring(c,11,'#d0b8ca',3);lamp(-3,-6,6,12);
 }else if(type==='glacier'){
  hull([[-28,-24],[0,-39],[28,-24],[31,27],[0,39],[-31,27]]);
  for(const x of [-31,-13,13,31]){hull([[x-6,-35],[x+6,-35],[x+8,30],[x,39],[x-8,30]]);lamp(x-2,-28,4,46);}ring(c,15,accent,3);vent(c,-8,-8,16,19);
 }else if(type==='tempest'){
  hull([[-12,-35],[12,-35],[20,29],[0,40],[-20,29]]);
  for(const sign of [-1,1]){c.save();c.scale(sign,1);for(const y of [-20,0,20]){hull([[9,y-9],[37,y-16],[44,y-2],[27,y+9],[11,y+8]]);lamp(27,y-9,4,13);}c.restore();}ring(c,13,accent,2);lamp(-3,-26,6,51);
 }else if(type==='nexus'){
  hull([[-38,20],[-30,-22],[-11,-14],[0,-42],[11,-14],[30,-22],[38,20],[0,40]]);
  for(const x of [-32,-16,0,16,32]){const tip=-40+Math.abs(x)*.4;hull([[x-4,12],[x-5,tip],[x,tip-8],[x+5,tip],[x+4,12]]);lamp(x-2,tip+2,4,24);}ring(c,18,'#c4a59b',4);ring(c,13,accent,2);lamp(-3,-6,6,16);vent(c,-9,24,18,8);
 }
 return true;
}
export function invasionState(r,e,time){
 const c=r.ctx,t=r.graphics.motion?time:0;
 if(['vortex','maw'].includes(e.type)){c.save();c.strokeStyle=e.color+'55';c.lineWidth=1;c.setLineDash([12,9]);c.beginPath();c.arc(0,0,e.boss?140:100,t*.6,t*.6+TAU);c.stroke();c.restore();}
 if(e.type==='mirror'){const kinetic=Math.floor(e.t/3)%2===1;c.strokeStyle=kinetic?'#ffd17d':'#be9cff';c.lineWidth=3;c.beginPath();for(let i=0;i<4;i++){const a=i/4*TAU;c.moveTo(Math.cos(a)*(e.radius+7),Math.sin(a)*(e.radius+7));c.lineTo(Math.cos(a+Math.PI/2)*(e.radius+7),Math.sin(a+Math.PI/2)*(e.radius+7));}c.stroke();}
 if(['aegis','glacier'].includes(e.type)){c.strokeStyle='#9deeff88';c.lineWidth=1;c.beginPath();c.ellipse(0,0,e.radius+10,e.radius+4,t*.2,0,TAU);c.stroke();}
}
export function jammedMounts(r,battle){
 const c=r.ctx;for(const [key,seconds]of battle.doctrines.jammed){const [x,y]=key.split(',').map(Number),{x:px,y:py}=battle.position({x,y});c.save();c.strokeStyle='#ffcf7e';c.lineWidth=1;c.setLineDash([3,3]);c.strokeRect(px-24,py-24,48,48);c.setLineDash([]);c.fillStyle='#ffdc93';c.textAlign='center';c.font='7px monospace';c.fillText('JAM '+Math.ceil(seconds)+'s',px,py-28);c.restore();}
}
export function paintFront(c,w,h,level){
 if(!level||level.number<5)return;c.save();c.strokeStyle=level.color+'35';c.fillStyle=level.color+'14';c.lineWidth=1;
 if(level.id==='aurora')for(let i=0;i<7;i++){c.beginPath();c.moveTo(-20,h*(.11+i*.024));c.bezierCurveTo(w*.3,h*(.36+i*.03),w*.55,h*(-.1+i*.025),w+30,h*(.2+i*.03));c.lineWidth=4+i*2;c.stroke();}
 if(level.id==='tempest')for(let i=0;i<8;i++){const x=(i+.3)/8*w;c.beginPath();c.moveTo(x,0);c.lineTo(x-25,h*.12);c.lineTo(x+15,h*.18);c.lineTo(x-40,h*.35);c.stroke();}
 if(level.id==='rift'){const x=w*.68,y=h*.23;c.translate(x,y);c.rotate(-.3);for(let i=0;i<5;i++){c.beginPath();c.ellipse(0,0,w*(.13+i*.007),h*(.11+i*.004),0,0,TAU);c.stroke();}c.fillStyle='#050515';c.beginPath();c.ellipse(0,0,w*.12,h*.1,0,0,TAU);c.fill();}
 if(level.id==='crown')for(let i=0;i<6;i++){const x=w*(.06+i*.18),y=h*(.14+(i%2)*.12);c.beginPath();c.moveTo(x-28,y+15);c.lineTo(x,y-40);c.lineTo(x+28,y+15);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(x,y-40);c.lineTo(x+w*.18,y+(i%2?-1:1)*h*.12-40);c.stroke();}
 c.restore();
}
