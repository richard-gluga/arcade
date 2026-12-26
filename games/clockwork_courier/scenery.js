// Painted miniature scenery. All artwork is drawn locally, without remote assets.
export function polygon(c, points, fill, stroke) {
  c.beginPath(); points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath();
  if(fill){c.fillStyle=fill;c.fill();} if(stroke){c.strokeStyle=stroke;c.stroke();}
}
export function ellipse(c,x,y,rx,ry,fill){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();}
export function round(c,x,y,w,h,r,fill,stroke){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.stroke();}}
export function pine(c,x,y,size=1,tone=0){
  c.save();c.translate(x,y);c.scale(size,size);
  ellipse(c,9,5,17,6,'#24483927');c.fillStyle='#7b6143';c.fillRect(-2,-7,4,13);
  const shades=[['#224e42','#3c7055','#608b5e'],['#315a43','#557e51','#8a9c62'],['#9a693a','#bc8c43','#e3b45d']][tone%3];
  for(let k=0;k<3;k++){const y=-k*10,w=17-k*3;polygon(c,[[0,y-28],[-w,y],[w,y]],shades[0]);polygon(c,[[0,y-28],[-w,y],[1,y-3]],shades[1]);polygon(c,[[0,y-28],[1,y-3],[w,y]],shades[2]);}
  c.restore();
}
export function tree(c,x,y,size=1,tone=0){
  c.save();c.translate(x,y);c.scale(size,size);ellipse(c,10,4,20,7,'#23463728');c.strokeStyle='#746145';c.lineWidth=4;c.beginPath();c.moveTo(0,4);c.lineTo(0,-21);c.stroke();
  const colors=[['#49744b','#6a9257','#a4b86c'],['#a06b38','#cb9349','#edbb65'],['#506d4f','#7b9565','#afbe80']][tone%3];
  ellipse(c,2,-23,17,18,colors[0]);ellipse(c,-6,-29,14,15,colors[1]);ellipse(c,5,-37,12,12,colors[1]);ellipse(c,-6,-35,9,10,colors[2]);ellipse(c,10,-24,9,12,colors[1]);
  c.restore();
}
export function building(c,x,y,{scale=1,roof='#b75f43',wall='#f5dfab',tower=false,shop=false}={}){
  c.save();c.translate(x,y);c.scale(scale,scale);c.lineJoin='round';c.lineWidth=1;
  polygon(c,[[-22,7],[7,22],[42,5],[14,-11]],'#28493928');
  // Two plaster faces, a tiled gable and a shaded eave establish a consistent miniature perspective.
  polygon(c,[[-22,-15],[7,-5],[7,17],[-22,7]],wall,'#926e4733');
  polygon(c,[[7,-5],[31,-18],[31,4],[7,17]],'#c3af82');
  polygon(c,[[-22,-15],[-7,-33],[7,-5]],'#fbe8bd');
  polygon(c,[[-25,-16],[-8,-37],[18,-28],[7,-4]],roof);
  polygon(c,[[7,-4],[18,-28],[35,-19]],'#734d3d');
  c.strokeStyle='#f2c98c45';c.lineWidth=1;for(let i=1;i<4;i++){c.beginPath();c.moveTo(-25+i*4,-16-i*5);c.lineTo(7+i*3,-4-i*6);c.stroke();}
  polygon(c,[[-6,-4],[1,-2],[1,14],[-6,12]],'#4e6252');
  for(const wx of [-17,10,22]){const side=wx>0,wy=side?-wx*.49+2:-8;c.fillStyle='#415f56';c.fillRect(wx,wy,5,7);c.fillStyle='#e7c784';c.fillRect(wx+1,wy+1,2,5);}
  polygon(c,[[16,-25],[16,-39],[21,-41],[25,-39],[25,-25],[21,-23]],'#b0a182');polygon(c,[[16,-39],[21,-42],[26,-40],[21,-37]],'#ddc9a2');
  if(shop){polygon(c,[[-24,-7],[6,3],[9,9],[-26,-3]],'#fff0c6');for(let i=0;i<4;i++)polygon(c,[[-24+i*8,-7+i*2.7],[-20+i*8,-5.7+i*2.7],[-22+i*8,-1.7+i*2.7],[-26+i*8,-3+i*2.7]],roof);}
  if(tower){polygon(c,[[-10,-31],[-10,-57],[3,-53],[3,-27]],wall);polygon(c,[[3,-53],[13,-59],[13,-33],[3,-27]],'#b5a37d');polygon(c,[[-14,-57],[1,-75],[17,-59],[3,-51]],roof);ellipse(c,-4,-46,4,5,'#fff3cd');c.strokeStyle='#4b6053';c.lineWidth=1;c.beginPath();c.moveTo(-4,-49);c.lineTo(-4,-46);c.lineTo(-1,-45);c.stroke();}
  c.restore();
}
export function windmill(c,x,y,time=0){
  c.save();c.translate(x,y);ellipse(c,12,8,25,9,'#33554125');polygon(c,[[-12,4],[-7,-46],[9,-40],[17,12]],'#eee1ba');polygon(c,[[9,-40],[17,-46],[22,5],[17,12]],'#b8b18d');polygon(c,[[-11,-45],[5,-65],[22,-45],[8,-39]],'#7d5c43');
  c.translate(3,-36);c.rotate(time*.18);c.strokeStyle='#574e3c';c.lineWidth=3;
  for(let i=0;i<4;i++){c.rotate(Math.PI/2);c.beginPath();c.moveTo(0,0);c.lineTo(0,-37);c.stroke();polygon(c,[[2,-12],[10,-12],[10,-35],[2,-37]],'#faf0ce','#9b936f');c.lineWidth=.7;for(let y=-16;y>-35;y-=6){c.beginPath();c.moveTo(2,y);c.lineTo(10,y);c.stroke();}c.lineWidth=3;}
  ellipse(c,0,0,4,4,'#d2ad60');c.restore();
}

export function structure(c,x,y,kind,size=1){
  c.save();c.translate(x,y);c.scale(size,size);
  if(kind==='warehouse'){
    building(c,0,0,{scale:.8,roof:'#667c78',wall:'#ded9b8'});
    for(let i=0;i<3;i++){const x=-19+i*10,y=8+i%2*3;polygon(c,[[x,y],[x+7,y-3],[x+14,y],[x+7,y+4]],'#e9bc73');polygon(c,[[x,y],[x+7,y+4],[x+7,y+12],[x,y+8]],'#b88b4d');polygon(c,[[x+7,y+4],[x+14,y],[x+14,y+8],[x+7,y+12]],'#917845');}
  }else if(kind==='depot'){
    building(c,0,0,{scale:.85,roof:'#b36946',wall:'#e4d4a6'});
    c.strokeStyle='#6b7052';c.lineWidth=2;for(const x of [-18,-8]){c.beginPath();c.moveTo(x,2);c.lineTo(x-18,20);c.stroke();}
    round(c,-27,6,23,10,3,'#355b48');round(c,-25,5,8,10,2,'#e3ba68');round(c,-14,7,10,6,2,'#ca7743');
  }else if(kind==='trading_hall'){
    building(c,0,0,{scale:.9,roof:'#a48138',shop:true});
    polygon(c,[[-30,6],[-9,13],[-9,23],[-30,16]],'#a9894d');polygon(c,[[-30,6],[-9,13],[1,7],[-21,0]],'#e0bb6c');
    for(let i=0;i<5;i++)ellipse(c,-24+i*4,6+i,2.5,2,i%2?'#b56c3a':'#67814b');
    c.strokeStyle='#896b39';c.lineWidth=2;c.beginPath();c.moveTo(24,-21);c.lineTo(24,-45);c.stroke();polygon(c,[[24,-45],[40,-40],[24,-35]],'#e9c86e');
  }
  c.restore();
}
export function workshopArt(canvas,kind){
  const c=canvas.getContext('2d');c.clearRect(0,0,180,110);c.save();c.translate(90,69);c.scale(1.3,1.3);ellipse(c,0,7,48,22,'#b9c69a60');
  if(['warehouse','depot','trading_hall'].includes(kind))structure(c,0,0,kind);
  else if(kind==='town'||kind==='town_upgrade'){building(c,-17,-3,{scale:.65,roof:'#b76043'});building(c,15,-13,{scale:.8,roof:'#ba9445',tower:true});tree(c,-40,9,.5,0);}
  else if(kind==='bridge'){c.strokeStyle='#76aba0';c.lineWidth=15;c.beginPath();c.moveTo(-45,15);c.quadraticCurveTo(0,-5,44,14);c.stroke();polygon(c,[[-40,-16],[40,-16],[40,13],[29,13],[29,-3],[17,-3],[17,13],[5,13],[5,-3],[-7,-3],[-7,13],[-19,13],[-19,-3],[-29,-3],[-29,13],[-40,13]],'#ad9a73');round(c,-44,-20,88,8,2,'#e8d1a0');}
  else if(kind==='rails'||kind==='bypass'){for(let i=-32;i<=32;i+=8){c.fillStyle='#a58c59';c.fillRect(i,-21,3,41);}for(const y of (kind==='bypass'?[-15,-8,8,15]:[-9,9])){c.strokeStyle='#385849';c.lineWidth=3;c.beginPath();c.moveTo(-40,y);c.lineTo(40,y);c.stroke();}}
  else if(kind==='engine'){round(c,-35,-12,67,23,4,'#b4643d');round(c,11,-30,25,38,3,'#c48743');round(c,16,-25,15,14,2,'#e9dbac');round(c,-34,-8,44,14,3,'#d4a14e');round(c,-27,-24,8,17,2,'#3a5d46');for(const x of [-24,-1,24]){ellipse(c,x,14,9,9,'#355340');ellipse(c,x,14,4,4,'#c6b178');}}
  c.restore();
}
