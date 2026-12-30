import {stroke} from './sketch.js';
import {miniature} from './art.js';
import {surface} from './draw.js';

function windowView({c, path, rect, oval, shade, place, star},night) {
  rect(-174, -175, 348, 314, 43, '#d4915844');
  rect(-174, -184, 348, 314, 42, '#fffcdf', '#e2b17e', 5);
  rect(-158, -170, 316, 285, 29, night ? shade(-150,80,'#43529e','#907dc6') : shade(-150, 80, '#73cef1', '#c2eff9', '#fcffea'), '#ffdfa8', 6);
  c.save();
  const clip = new Path2D();
  clip.roundRect(-156,-168,312,281,28);
  c.clip(clip);
  oval(64,-85,38,38,'#fff1a1');
  if (night) {
    oval(82,-100,34,34,'#525da6');
    star(-46,-92,28,'#fff7c2');
    star(-91,-140,17,'#fff7c2');
    star(134,-48,25,'#fff7c2');
  }
  for (const [x,y] of [[-68,-67],[125,-24]]) {
    place(x,y,1,0,() => path('M-70 0Q-80-25-44-27C-42-65 13-67 20-28Q52-37 65 0Z','#ffffffd9'));
  }
  path('M-160 14Q-48-26 52 46Q130-11 160 0V132H-160Z','#87d4b0');
  path('M-160 63Q-46-10 89 64Q119 37 160 39V126H-160Z','#b4e380');
  for (let x = -150; x < 161; x += 48) {
    oval(x,120,39,29 + 19*Math.sin(x),'#6cc29a');
  }
  path('M-87-156l-69 101v-39l44-62ZM-44-156-139-4h-14l94-152Z','#ffffff47');
  c.restore();
  rect(-7,-170,14,286,6,'#fffae3');
  rect(-160,-24,320,13,6,'#fffae3');
  rect(-195,112,390,31,14,'#cf8c57');
  rect(-195,106,390,25,11,'#ffdda6','#ecac71',4);
  rect(-186,108,371,6,3,'#fff5cd');
}

function drawing({c, path, rect, oval, place}) {
  rect(-126,-85,252,190,8,'#bf83543d');
  rect(-126,-93,252,187,7,'#fffef0','#ffdfae',3);
  for (const [i,color] of ['#fc8772','#ffbd51','#ffdd61','#61cba3','#6ab9dd'].entries()) {
    c.beginPath();
    c.arc(0,37,89-i*16,Math.PI,Math.PI*2);
    c.lineWidth = 17;
    c.strokeStyle = color;
    c.stroke();
  }
  for (const x of [-68,68]) {
    place(x,42,1,0,() => {
      path('M-28 16C-56 16-52-10-28-10C-25-39 16-39 19-13C46-19 54 16 30 16Z','#d4ecf0','#96cedb',3);
    });
  }
  rect(-50,-108,100,33,3,'#87cdb9b5');
  oval(-94,-55,8,8,'#ffcd68');
  oval(98,-35,7,7,'#ffc4b1');
}

function plant({c, path, oval, rect, place, shade}) {
  oval(0,0,96,20,'#8c46372b');
  for (const [angle,length] of [[-54,1], [17,1.15], [-17,1.28], [55,1.05], [-36,.75],[26,.78]]) {
    place(0,-82,length,angle,() => {
      path('M0 0Q-20-20-19-59C-95-137-12-187-5-167Q61-85-10-60L4-3Z',shade(-160,-45,'#9fd878','#40a985','#318577'));
      path('M-13-55Q-21-91-9-132',null,'#e1ee986b',4);
    });
  }
  path('M-65-99H65L51-17Q49 0 28 0H-32Q-51 0-53-18Z',shade(-90,0,'#e8805c','#ffa271','#ef825c'),'#c8764e',4);
  rect(-75,-109,150,29,11,'#ffb089','#d27b5b',4);
  path('M-48-50l13 14 17-14 18 14 18-14 17 14 13-14',null,'#ffe2b3',6);
}

function bunting({c, path, place}, width, depth) {
  const flags = ['#ef9180','#ffc55d','#6bc9ac','#93bae4','#f897a5'];
  const count = Math.ceil(width / (depth * .74));
  const step = width / count;
  for (const side of [-1,1]) {
    place(width/2,0,1,0,() => {
      c.scale(side,1);
      c.beginPath();
      for (let i = 0; i <= 80; i++) {
        const t = i/80;
        c.lineTo(t*width/2, depth * (3.3*t*(1-t) - .19));
      }
      c.lineWidth = depth * .028;
      c.strokeStyle = '#c48d61';
      c.stroke();
      for (let i = 1; i < count/2; i++) {
        const t = 2*i/count;
        const angle = Math.atan(6.6*depth/width*(1-2*t));
        place(i * step, depth * (3.3*t*(1-t) - .18), .0061 * step, angle*180/Math.PI, () => {
          path('M-47 6Q-51-2-41-3H42Q52-2 47 7L7 90Q0 100-7 89Z', '#aa614322');
          path('M-47 4Q-51-4-41-5H42Q52-4 47 5L6 82Q0 91-6 81Z', flags[(i+(side<0?0:2)) % flags.length]);
        });
      }
    });
  }
}

export function room(canvas, w, h, view, palette, prizes = [], lines) {
  const a = surface(canvas,w,h);
  const {c, rect, oval, path, shade, place} = a;
  const {floor, rug, span, portrait} = view;
  const unit = h / 960;
  rect(0,0,w,h,0,shade(0, floor, ...palette.wall));
  if (palette.id === 'wind') garden(a,w,h,floor);
  else {
  for (let x = w/2 - Math.ceil(w / unit / 148)*74*unit; x < w; x += unit*74) {
    rect(x,0,36*unit,floor,0,'#fff8e928');
  }
  if (['Bathroom','Kitchen'].includes(palette.place)) {
    const edge=palette.place==='Kitchen'?'#ffffff69':'#ffffff92';
    for(let x=0;x<w;x+=unit*100) rect(x,0,unit*4,floor,0,edge);
    for(let y=0;y<floor;y+=unit*100) rect(0,y,w,unit*4,0,edge);
  }
  const rail = floor - (portrait ? 65 : 119) * unit;
  rect(0,rail,w,floor-rail,0,shade(rail, floor, '#67b4a2','#9ad2b4','#86c3a9'));
  for (let x = w/2 - Math.ceil(w / unit / 158)*79*unit; x < w; x += unit*79) {
    rect(x,rail,5*unit,floor-rail,0,'#63ae9980');
    rect(x+5*unit,rail,3*unit,floor-rail,0,'#cdf3d590');
  }
  rect(0,rail-10*unit,w,21*unit,0,'#fff0c7');
  rect(0,rail+6*unit,w,5*unit,0,'#edbb8e');
  rect(0,floor-23*unit,w,24*unit,0,'#ffebba');
  rect(0,floor-23*unit,w,5*unit,0,'#fff6d3');
  rect(0,floor,w,h - floor,0,shade(floor,h,'#df9766','#ffcb88','#ffe0a6','#ffc58a'));
  c.save();
  c.translate(w/2,floor);
  c.scale(unit,unit);
  for (let i = -17; i < 18; i++) {
    const x = i*191 + 94;
    c.beginPath();
    c.moveTo(x,0);
    c.lineTo(x*2.1,590);
    c.lineWidth = 4;
    c.strokeStyle = '#b9693640';
    c.stroke();
    for (let j = 0; j < 5; j++) {
      const y = ((i*37+j*139+1200)%515);
      const dx = (x+41+13*j)*(1+y/540);
      place(dx,y,1,-Math.atan(dx/(540+y))*180/Math.PI, () => {
        rect(0,0,5,24+(j*16)%40,3,'#ae58231c');
        rect(12,15,4,18,2,'#fff8c166');
      });
    }
  }
  c.restore();
  const scenery = Math.min(unit,w/1130,rail/288);
  place(w/2-span*.366,rail*.42,scenery,0,()=>windowView(a,palette.id==='bed'));
  place(w/2+span*.326,rail*.557,scenery,7,()=>{
    if (lines?.length) return picture(a,lines);
    if (prizes.length && !portrait) return;
    if (palette.place==='Bedroom') {
      for (const [x,y,size] of [[-76,-30,50],[-8,33,77],[64,-2,43]]) {
        path('M'+x+' -198V'+y,null,'#fffaeb',4);
        a.star(x,y,size,'#ffe273','#d28636');
      }
    }
    else if (palette.place==='Kitchen') {
      rect(-125,62,250,19,8,'#ffbd78','#bd7344',4);
      miniature(a,-60,12,114,-10,'apple');
      miniature(a,53,12,112,4,'lime');
    } else if (palette.place==='Bathroom') {
      oval(0,0,95,101,'#fffcde','#4798c3',5);
      oval(0,0,82,88,'#9dd9f8','#70bddb',5);
      path('M-40 17L20 -52M-11 30L31 -20',null,'#cff5ff',13);
    } else if (palette.place==='Laundry') {
      path('M-160 -67Q0 -12 140 -64',null,'#ba804b',5);
      miniature(a,-61,20,137,2,'shirt');
      miniature(a,48,9,105,-8,'stripe');
    } else drawing(a);
  });
  bunting(a,w,Math.min(unit*107,w*.089));
  if (!portrait) {
    place(w/2-span*.536,floor+unit*65,unit,2,()=>plant(a));
    place(w/2+span*.53,floor+unit*67,unit*.85,-4,()=>plant(a));
  }
  path('M0 '+rail+'L'+w*.37+' '+h+'H'+w*.65+'L'+w*.19+' '+rail+'Z','#fff6b929');
  }
  if (prizes.length) {
    const size=Math.min(h*.15,w*.159);
    prizes.forEach((kind,i)=>{
      const x=portrait ? w*(i?.73:.27) : w/2+span*(.335+(i?-.062:prizes.length===2?.062:0));
      const y=portrait ? h*.226 : h*.16;
      if (!portrait && !lines?.length) rect(x-size*.48,y+size*.38,size*.96,size*.095,4,'#ffbb70','#b36a36',3);
      if (lines?.length && kind==='frame') return;
      miniature(a,x,y,size,i?-7:7,kind);
    });
  }
  // Soft superellipse rug with a stitched border.
  c.save();
  c.translate(rug.x,rug.y);
  c.scale(rug.w/1200, rug.h/400);
  function mat(inset, down, fill, line) {
    c.save();
    c.translate(0,down);
    c.scale(1 - inset/600, 1 - inset/200);
    path('M-570-88C-520-198-362-200 0-200S520-198 570-88C669 125 529 200 308 200H-308C-529 200-669 125-570-88Z',fill,line,5);
    c.restore();
  }
  mat(-3,18,'#9e562b38');
  mat(0,10,'#307e86');
  mat(0,0,shade(-200,200,...palette.rug),'#4f9991');
  if (prizes.length) {
    for(const sign of [-1,1])for(let j=-1;j<=1;j++) a.star(sign*(495-Math.abs(j)*56),j*102,39,'#ffffbc8a');
  }
  mat(13,0,null,'#e8f6cb');
  c.setLineDash([13,16]);
  mat(26,0,null,'#e0f7d3af');
  c.restore();
  // A little paper grain, computed only on a fresh background.
  const grain = document.createElement('canvas');
  grain.width = grain.height = 160;
  const g = grain.getContext('2d');
  const pixels = g.createImageData(160,160);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const ink = Math.random() > .5 ? 255 : 0;
    pixels.data[i] = pixels.data[i+1] = pixels.data[i+2] = ink;
    pixels.data[i+3] = Math.random() * 12;
  }
  g.putImageData(pixels,0,0);
  rect(0,0,w,h,0,c.createPattern(grain,'repeat'));
}


function picture(a,lines) {
  a.rect(-135,-78,270,156,12,'#fffef3','#f2aa54',9);
  a.rect(-47,-92,94,28,4,'#80cdb7bd');
  a.place(-125,-62.5,.625,0,()=>lines.forEach(line=>stroke(a,line)));
}

function garden(a,w,h,floor) {
  const {rect,oval,path,shade,place}=a;
  const s=Math.min(w/1000,h/780);
  oval(w*.2,floor*.34,s*65,s*65,'#ffe56f');
  for (const x of [.05,.73,.92]) {
    place(w*x,floor*.4,s,0,()=>{
      oval(0,0,72,26,'#fffceb');
      oval(-10,-14,40,39,'#fffceb');
      oval(39,-13,35,26,'#fffceb');
    });
  }
  for (const x of [.15,.76,.58]) oval(w*x,floor,w*.45,floor*.45,'#70c899');
  rect(0,floor,w,h-floor,0,shade(floor,h,'#78c66a','#d2ed72'));
  for(let x=0;x<w;x+=67*s) place(x,floor,s,0,()=>{
    path('M0 0V-130L28-156L56-130V0Z','#ffecbb','#c99156',3);
    rect(-2,-59,72,26,0,'#ffc782');
  });
  for (const x of [0,w]) place(x,floor,s,0,()=>{
    rect(-38,-360,76,376,24,'#b0693a');
    oval(0,-281,128,150,'#349767');
    oval(0,-349,153,133,'#7acb56');
    oval(0,-20,127,76,'#5cad50');
    for (const sign of [-1,1]) miniature(a,sign*71,-31,109,sign*9,'flower');
  });
}
