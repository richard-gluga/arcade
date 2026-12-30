import {surface} from './draw.js';

const cocoa = '#783f34';
const ink = '#412e34';


export function paintPip(canvas, box, happy, outfit = []) {
  const a = surface(canvas,box.w,box.h,340);
  const {path, rect, oval, place, shade, star} = a;
  const fur = shade(104,320,'#f8b361','#f3a05f','#da7a48');
  const head = shade(43,220,'#ffcb85','#ffb369','#eb8956');
  oval(170,307,119,19,'#89483847');
  // Feet and belly
  path('M93 178Q59 212 82 275C47 308 90 321 122 314Q140 311 140 299H200Q200 319 237 316C273 315 287 293 258 275Q278 214 244 177Z',fur,cocoa,6);
  oval(170,247,65,50,'#ffdfa6');
  for (const x of [89,103,230,244]) path('M'+x+' 307q-4-6 0-11',null,'#ad5d42',4);
  if (outfit.includes('shirt')) miniature(a,170,237,178,0,'shirt');
  if (outfit.includes('sock')) miniature(a,103,295,73,0,'sock');
  if (outfit.includes('left')) miniature(a,101,297,103,0,'left');
  if (outfit.includes('right')) miniature(a,234,297,103,0,'right');
  // Paws lift in the celebration pose.
  for (const side of [-1,1]) {
    place(170+side*76,193,1,side*(happy?-118:side===1?-94:3),() => {
      path('M-22 6Q-30 24-23 47C-20 78 28 75 28 40Q28 21 17 3',fur,cocoa,6);
      oval(3,49,18,15,'#ffc884');
      path('M-6 57v8M6 56v9',null,'#a95339',3.5);
    });
  }
  path('M227 193Q294 163 277 199Q257 214 229 210Q271 211 264 233Q242 248 219 208Z','#20877f','#155962',5);
  path('M80 170Q171 213 257 170L253 204Q214 240 172 256Q121 239 83 206Z',shade(196,259,'#0e8a83','#46d4b0'),'#155962',5);
  path('M111 215Q142 236 172 246Q202 234 227 216',null,'#a1efd0',4);
  star(171,223,26,'#ffdc60','#ffeb8b');
  place(170,120,1,happy?5:-4,() => {
    for (const side of [-1,1]) {
      oval(89*side,-52,48,49,head,cocoa,6);
      oval(90*side,-52,32,33,'#d77754');
      oval(89*side,-47,28,28,'#ffada0');
    }
    path('M-125 9Q-119-73-34-86Q-42-97-31-99Q-9-100 1-83Q20-103 26-90L24-84C93-80 123-32 126 12C137 68 84 85 1 86C-86 86-141 68-125 9Z',head,cocoa,6);
    path('M-101-16Q-85-58-42-67',null,'#ffe09b',8);
    oval(-31,-70,5,4,'#ffe09b');
    oval(-81,38,23,12,'#ef8069');
    oval(81,38,23,12,'#ef8069');
    for (const x of [-83,78]) {
      path('M'+x+' 35l-4 6m14-6-4 6',null,'#ffb08a',4);
    }
    path('M-58 38C-57-17 55-18 58 39Q60 72 0 74Q-59 74-58 38Z','#ffe5ae');
    for (const x of [-65,65]) {
      if (happy) path('M'+(x-14)+' 15q14-23 28 0',null,ink,8);
      else {
        oval(x,8,12,17,ink);
        oval(x-3,2,4.5,5,'white');
        oval(x+5,13,2.5,2.5,'#935747');
      }
    }
    path('M-32 12C-31-6 31-6 32 12Q34 32 0 41Q-33 31-32 12Z',ink);
    oval(-11,10,10,4,'#896064');
    if (happy) {
      path('M-27 43Q0 53 27 43Q24 68 0 69Q-22 68-27 43Z',ink);
      path('M-17 60Q0 49 17 60Q0 77-17 60Z','#f88488');
    } else {
      path('M-20 48Q-2 68 20 48',null,ink,6);
    }
  });
}

function duck({path, oval, shade}) {
  const edge = '#a95620';
  path('M42 125C17 83 37 29 82 27C131 21 156 72 137 106Q168 116 190 95C200 154 172 187 108 185C49 189 17 157 42 125Z',shade(33,184,'#fff663','#ffcf19','#ffa11a'),edge,5);
  path('M22 88Q37 90 44 83Q52 104 73 103Q51 127 22 110Q1 97 22 88Z','#ff7925','#b24d23',4);
  oval(66,75,7.8,10,ink);
  oval(64,72,2.6,3,'white');
  oval(90,92,12,7,'#ff9a4f');
  path('M52 56Q62 42 80 42',null,'#fffbb0',7);
  path('M89 134C100 109 124 128 156 123Q157 153 126 161C107 164 88 155 89 134Z','#ffdc31','#ec8b19',4);
  path('M103 132q5-4 17-1',null,'#fff59c',5);
}

function car({path, rect, oval, shade, star}) {
  const edge = '#922d36';
  path('M14 119Q12 99 35 94L50 66Q56 52 75 51H111Q128 50 139 67L155 91Q190 91 193 113V137Q192 147 178 147H26Q11 147 14 119Z',shade(53,142,'#ff8261','#ff4934','#de223e'),edge,5);
  path('M48 93L61 69Q64 63 76 63H87V93ZM101 63H111Q120 63 126 72L140 93H101Z','#b4ecff',edge,4);
  path('M56 89l16-22h9L65 89ZM105 81l8-14h5l-12 20Z','white');
  rect(7,121,191,23,10,'#df2b3a',edge,4);
  rect(174,104,16,16,7,'#ffea81');
  rect(12,104,16,11,5,'#ffae5b');
  star(103,119,30,'#ffe366');
  for (const x of [48,155]) {
    oval(x,143,26,26,'#35405c','#422939',4);
    oval(x,143,14,14,'#faf1dc');
    oval(x,143,7,7,'#94b3c6');
  }
}

function book({path, rect, oval, place, shade}) {
  const edge = '#213f86';
  rect(35,22,134,157,12,'#3b53af',edge,5);
  rect(38,28,128,146,9,'#fff4cf',edge,4);
  path('M52 166H158',null,'#ecbd84',3);
  rect(33,18,136,140,9,shade(20,160,'#60c8ff','#517df2'),edge,5);
  path('M43 153Q35 156 35 167V31Q35 18 48 18H58V154Z','#475bc8',edge,4);
  path('M69 28H157',null,'#aaeafa',5);
  path('M127 161v26l10-8 10 8v-26','#ff7060','#bf3a46',3);
  place(112,88,1,0,() => {
    for (let i = 0; i < 8; i++) place(0,0,1,i*45,()=>oval(0,-24,11,18,'#fffcde'));
    oval(0,0,19,19,'#ffbb28','#ea811c',3);
  });
}

const artists = {
  duck, car, book, sock, shirt,
  left: a => shoe(a, false),
  right: a => shoe(a, true),
  red: a => crayon(a, '#ef3443', '#ff9183', '#9a243b'),
  blue: a => crayon(a, '#287feb', '#85ceff', '#224d9d'),
  green: a => brush(a, '#52c36d'),
  violet: a => brush(a, '#a55bd7'),
};
const tilts = {duck: -5, car: 7, book: -14, sock: 19, shirt: 12, left: -8, right: 6, red: 21, blue: -20, green: -32, violet: 31};

export function piece(canvas, box, kind) {
  const a = surface(canvas,box.w,box.h,222);
  a.place(111,111,1,tilts[kind] || 0,() => {
    a.c.translate(-100,-100);
    artists[kind](a);
  });
}

export function miniature(a, x, y, size, tilt, kind) {
  a.place(x,y,size/200,tilt,()=>{
    a.c.translate(-100,-100);
    artists[kind](a);
  });
}

function teddy({path, oval, shade}) {
  const fur = shade(0,120,'#efa35b','#ce7036');
  for (const x of [-46,46]) {
    oval(x,23,23,23,fur,cocoa,5);
    oval(x,24,13,13,'#ab542c');
  }
  oval(0,64,60,54,fur,cocoa,5);
  oval(0,78,30,24,'#ffde9b');
  for (const x of [-28,28]) oval(x,54,6,8,ink);
  oval(0,69,10,7,ink);
  path('M-12 82q8 8 12 0q5 8 12 0M0 82v-8',null,ink,3);
}

function toyBox(a, stored) {
  const {path, rect, place, shade, star, oval} = a;
  const edge = '#873447';
  path('M25 160L39 108Q41 96 58 96H342Q359 96 361 108L375 160Z','#ad3544',edge,6);
  place(200,33,1,6,()=>teddy(a));
  stored.filter(id=>id.endsWith("Block")).forEach((id,i)=>miniature(a,[95,300,197][i],102,122,i===0?-8:7,id));
  if (stored.includes('duck')) miniature(a,107,94,142,-11,'duck');
  if (stored.includes('car')) miniature(a,297,86,152,13,'car');
  path('M31 155H369L351 267Q348 288 327 288H73Q52 288 49 267Z',shade(163,290,'#ce324b','#ff645a','#ea4053'),edge,6);
  path('M58 182L70 261Q71 271 84 271H314Q328 271 329 261L342 182',null,'#ff9080',5);
  rect(17,133,366,42,15,shade(133,175,'#ff9781','#ff5552'),edge,6);
  rect(29,141,335,7,4,'#ffb093');
  star(200,228,77,'#ffdb5e','#b23b42');
  star(200,225,68,'#ffda4a','#fff2ac');
  for (const x of [116,284]) {
    oval(x,226,10,10,'#ffba84');
    oval(x+(x<200?-23:23),226,5,5,'#ffba84');
  }
}

function bookshelf(a,stored) {
  const {rect, shade, place, path, oval} = a;
  const edge = '#834435';
  const wood = shade(72,244,'#ffcf78','#e99143');
  for (const x of [40,307]) rect(x,241,53,55,11,'#bb673e',edge,5);
  rect(28,74,344,179,16,shade(88,249,'#9b4a2f','#d27b45','#f6ac58'),edge,6);
  for (const x of [22,349]) rect(x,78,29,179,6,wood,edge,5);
  rect(10,48,380,43,16,shade(47,91,'#ffda86','#f09642'),edge,6);
  rect(24,55,348,9,4,'#ffe7a3');
  const colors = ['#57cbb5','#ffce47','#ff7a79','#9c83dc'];
  colors.forEach((color,i) => {
    const height = [117,130,108,116][i];
    place(75+i*35,236,1,i === 3 ? 12 : 0,() => {
      rect(-17,-height,34,height+5,7,color,'#703d3d',4);
      rect(-13,13-height,26,8,1,'#fff0bd');
      rect(-13,-26,26,8,1,'#fff0bd');
      oval(0,39-height,6,6,'#fff6c8');
    });
  });
  if (stored.includes('book')) miniature(a,283,167,168,0,'book');
  else {
    a.c.setLineDash([10,10]);
    rect(237,108,94,116,9,'#fff6c931','#ffe9ad',4);
    a.c.setLineDash([]);
    path('M251 149Q267 141 283 153Q300 141 317 149V186Q299 178 283 190Q267 178 251 186Z','#ffefb2');
    path('M283 155v31',null,'#d89156',3);
  }
  rect(12,236,376,40,12,wood,edge,6);
  rect(25,242,350,9,4,'#ffda83');
}

const homes = {toys: toyBox, books: bookshelf, shoes: rack, clothes: laundry, crayons: crayonBox, brushes: pot};

export function furniture(canvas, box, name, stored) {
  const a = surface(canvas,box.w,box.h,400);
  if (!name.endsWith('Hook')) a.oval(202,287,184,20,'#77342242');
  homes[name](a,stored);
}

function shirt({path, rect, shade, star}) {
  const edge = '#603e85';
  path('M70 22Q100 15 130 22L155 29 194 74 162 103 145 87 149 179Q115 187 51 179L55 87 38 103 6 74 45 29Z',shade(30,180,'#d297f8','#9966de','#8547c5'),edge,5);
  path('M73 24Q99 10 127 24Q103 75 73 24Z','#7545a5');
  path('M70 23Q100 83 130 23M20 65l28 24M180 65l-28 24',null,'#ffdafc',9);
  path('M64 168Q105 174 138 168',null,'#c690fc',4);
  star(100,106,54,'#ffda45','#ffea88');
}

function sock({path, rect, shade}) {
  const edge = '#265c6c';
  path('M73 24H145V141C145 175 112 183 89 176L29 152C-6 136 14 82 46 91L73 98Z',shade(37,170,'#54debf','#2eb59d','#169b84'),edge,5);
  path('M76 54H142V68H76ZM76 79H142V93H76Z','#f4f8d2');
  path('M107 176Q97 138 145 126Q148 171 107 176ZM48 92Q17 104 30 152C-6 139 13 79 48 92Z','#ffba36',edge,4);
  rect(66,14,86,30,9,'#ffd852',edge,5);
}

function shoe({path, rect, star, place, c}, flip) {
  place(flip ? 200 : 0,0,1,0,() => {
    if (flip) {
      // Mirror the second shoe so the pair points inwards on the shoe rack.
      c.scale(-1,1);
    }
    const edge = '#8c3435';
    path('M19 135 21 63Q22 51 39 57Q59 75 80 57L96 42Q103 36 111 48L142 87Q185 87 187 135Z','#f04849',edge,5);
    path('M27 66Q60 87 83 64L100 48',null,'#ffac83',6);
    path('M123 129Q127 92 150 88Q186 87 187 129Z','#ffeed1',edge,4);
    for (const [x,y] of [[96,76],[110,92],[122,107]]) path('M'+x+' '+y+'l17-12',null,'#fff5cf',8);
    rect(12,128,181,30,12,'#ffefd3',edge,5);
    rect(22,140,161,4,2,'#f3b27a');
    star(56,100,34,'#ffdf60','#fff09e');
  });
}

function rack(a,stored) {
  const {path,rect,shade,place,c} = a;
  const edge = '#88442f';
  const wood = shade(80,278,'#ffcb75','#ce7839');
  for (const x of [32,332]) rect(x,121,36,176,10,wood,edge,5);
  for (const x of [75,206]) {
    place(x,10,.87,0,() => {
      path('M12 15H89L85 84Q150 88 139 137H12Z','#ffbd31',edge,5);
      rect(4,4,92,28,8,'#ffda64',edge,4);
      path('M28 47v48',null,'#fff38f',8);
      rect(8,119,137,24,8,'#246d75','#23495f',5);
    });
  }
  for (const y of [117,246]) {
    rect(18,y,364,36,13,wood,edge,5);
    rect(27,y+6,346,8,4,'#ffe299');
  }
  for (const [i,key] of ['left','right'].entries()) {
    const x = 131+138*i;
    if (stored.includes(key)) miniature(a,x,199,143,0,key);
    else {
      c.setLineDash([9,9]);
      rect(x-60,165,120,70,17,'#fff9e456','#b26a47',4);
      c.setLineDash([]);
    }
  }
}

function laundry(a,stored) {
  const {rect,path,shade,place,c} = a;
  const edge = '#8d5234';
  path('M28 153L47 104Q49 96 62 96H338Q350 96 354 104L372 153Z','#a86548',edge,5);
  place(207,52,.66,9,()=>shirt(a));
  if (stored.includes('shirt')) miniature(a,122,93,159,-13,'shirt');
  if (stored.includes('sock')) miniature(a,285,76,138,29,'sock');
  const bowl = 'M29 149H371L342 264Q337 284 313 284H87Q63 284 58 264Z';
  path(bowl,shade(150,280,'#cb7838','#ffbf60','#f4ac55'),edge,6);
  c.save();
  c.clip(new Path2D(bowl));
  for (let j = 0; j < 4; j++) {
    for (let i = 0; i < 8; i++) {
      const x = i*55+(j%2)*27, y = j*28+172;
      rect(x,y,48,23,8,'#db8745');
      rect(x,y,48,17,8,'#ffcf78');
    }
  }
  c.restore();
  rect(15,125,370,42,16,'#fff4d8',edge,6);
  for (let x = 46; x < 370; x += 29) rect(x,135,10,22,5,'#75c6be');
  rect(136,165,128,106,25,'#fff8df','#b96c45',4);
  miniature(a,200,217,98,0,'shirt');
}

function crayon({path,rect,oval,shade,place}, color, light, edge) {
  path('M63 61 90 18Q100 3 110 18L137 61V176Q137 190 122 190H78Q63 190 63 176Z',shade(13,160,light,color,edge),edge,5);
  path('M85 47l14-23',null,'#fffff37d',6);
  rect(62,60,76,109,6,light,edge,5);
  for (const y of [73,146]) {
    path('M65 '+y+'q17 11 35 0q18-10 35 0v10q-18-9-35 0q-17 11-35 0Z',edge);
  }
  oval(100,113,21,16,color,edge,4);
}

function brush({path,rect,shade}, color) {
  path('M79 88H121L112 179Q100 207 88 179Z',color,ink,5);
  path('M77 82Q55 60 81 32L100 9Q101 28 124 39Q154 64 121 82Z','#ac5c3c',ink,5);
  path('M68 64Q65 48 81 32L100 9Q101 28 124 39Q137 49 136 62Q116 50 109 62Q94 78 91 57Q87 49 68 64Z',color,ink,4);
  path('M84 43l9-11',null,'#fffffb99',5);
  rect(74,74,52,32,7,shade(75,105,'#f5ffff','#98b6ca','#c5d7e4'),ink,5);
  path('M78 96h44',null,'#647b96',3);
  path('M88 118l5 39',null,'#ffffff8c',5);
}

function crayonBox(a, stored) {
  const {path, rect, shade, place, star} = a;
  const edge = '#8d4c24';
  rect(45,111,310,154,19,'#914632',edge,6);
  const colors = [
    ['#63b761','#bcf191','#33704b'], ['#9860cf','#d8a2ec','#683a90'], ['#ff912b','#ffcf61','#ae512b'],
  ];
  colors.forEach((inks,i) => place(55+61*i,33-13*(i%2),.84,0,()=>crayon(a,...inks)));
  if (stored.includes('blue')) miniature(a,98,101,159,-8,'blue');
  if (stored.includes('red')) miniature(a,302,101,159,8,'red');
  path('M39 139H361L350 265Q350 287 325 287H75Q50 287 50 265Z',shade(139,286,'#ffdd59','#ffa82b'),edge,6);
  path('M46 169H354L351 195H49ZM52 246H348L346 267H54Z','#127b70');
  rect(127,160,146,111,47,'#fffcde','#cd7629',4);
  for (let i=0;i<3;i++) place(170+i*29,208,.39,-9,()=>{
    a.c.translate(-100,-100);
    crayon(a,...colors[i]);
  });
}

function pot(a,stored) {
  const {path, rect, oval, shade, place} = a;
  const edge = '#23446b';
  place(120,16,1,5,()=>brush(a,'#ffad32'));
  if (stored.includes('green')) miniature(a,142,97,186,-24,'green');
  if (stored.includes('violet')) miniature(a,265,96,186,23,'violet');
  path('M89 159H311L289 258Q285 287 259 287H141Q115 287 111 258Z',shade(158,285,'#265e9a','#40a9cd','#3876b5'),edge,6);
  rect(75,131,250,44,19,'#75c9e7',edge,6);
  path('M90 140h170',null,'#d5f8ff',6);
  path('M126 182Q129 237 148 200T170 209Q173 233 187 207Q195 169 219 207T243 188Q249 175 268 193Q301 213 301 182L303 166Q286 155 270 168T235 162Q217 151 195 166Q174 175 156 162Q117 151 126 182Z','#ffcf40','#905738',4);
  oval(168,243,10,13,'#ffce54');
  oval(235,231,14,17,'#ffc443');
}

function block({rect,path,star,oval},fill,top,base,edge,mark) {
  path('M28 44L52 20H164L181 41V161L157 184H37Z',base,edge,6);
  path('M28 44L52 20H164L181 41L158 60H28Z',top,edge,6);
  rect(20,42,139,142,17,fill,edge,6);
  rect(33,55,113,116,11,null,top,6);
  if (mark === 0) star(90,114,75,top);
  if (mark === 1) oval(90,113,35,35,top);
  if (mark === 2) path('M89 76L128 143H50Z',top,top,8);
}

artists.coralBlock = a => block(a,'#ff6053','#ffd5a5','#ce3952','#9a363b',0);
artists.sunBlock = a => block(a,'#ffbd20','#fff5ab','#eb7826','#a95723',1);
artists.skyBlock = a => block(a,'#4c9bf7','#c0f4ff','#3763be','#2b4e8b',2);
homes.blocks = toyBox;

// Kitchen
function apple({path,oval,shade},light,dark,edge) {
  path('M99 65Q101 32 82 19',null,'#7e4829',12);
  path('M104 46Q114 5 158 14Q152 51 104 46Z','#82ce51','#357247',5);
  path('M100 62C7 11 0 122 59 177Q75 188 100 178C161 211 222 54 145 51Q121 48 100 62Z',
    shade(54,181,light,dark),edge,6);
  path('M81 60Q99 72 119 60',null,edge,6);
  path('M53 103Q52 85 69 80',null,'#fff7bf',11);
  oval(55,120,5,5,'#fff7bf');
}
artists.apple = a=>apple(a,'#ff7952','#e62246','#a1253b');
artists.gold = a=>apple(a,'#ffea57','#ff9418','#ae561c');
artists.lime = a=>apple(a,'#c9ee59','#72bc35','#407039');
artists.plate = ({oval,shade,path,star})=>{
  oval(100,106,90,84,'#2e87b2','#235488',6);
  oval(100,98,90,84,shade(17,185,'#b8faff','#42c7f6'),'#235488',6);
  oval(100,99,68,63,'#e6fbff','#4199bf',6);
  path('M29 73Q45 39 74 31',null,'white',6);
  star(100,100,70,'#75d1ff');
};
function cup({oval,rect,path,shade},flame,deep,edge) {
  path('M134 80C204 16 213 151 134 143',null,edge,29);
  path('M134 80C204 16 213 151 134 143',null,flame,18);
  path('M15 45H151L140 149C138 185 27 185 25 147Z',shade(53,176,flame,deep),edge,6);
  oval(83,45,68,22,flame,edge,6);
  oval(83,44,52,12,edge);
  rect(33,71,10,47,4,'#ffffff90');
  oval(88,116,24,23,'#fff7cd');
}
artists.cup = a=>cup(a,'#ffe566','#ffa028','#aa4e24');
artists.mug = a=>cup(a,'#ffa4bc','#ed4c72','#9b3151');

homes.fruit = (a,stored)=>{
  const {oval,path,shade,star}=a;
  oval(200,164,178,55,'#17677c','#144568',6);
  stored.forEach((k,i)=>miniature(a,[118,276,200][i],i===2?94:130,159,i===0?-13:10,k));
  path('M22 164Q42 290 173 290H227Q358 290 378 164Q189 231 22 164Z',shade(165,298,'#4fd5dd','#1d87ae'),'#144568',6);
  path('M43 188Q201 243 357 188',null,'#acf9ee',8);
  for(const x of [125,200,275])star(x,x===200?248:234,33,'#fff1a1');
};
function tray({rect,shade},y=245) {
  rect(29,y,342,44,18,shade(y,y+44,'#ffdb86','#e68941'),'#925139',6);
  rect(43,y+6,311,8,4,'#ffefaa');
}
homes.plates = (a,stored)=>{
  tray(a);
  miniature(a,200,103,200,0,'plate');
  for(let j=0;j<=stored.length;j++) {
    a.oval(200,229-j*23,131,35,'#51bbe8','#235488',5);
    a.oval(200,218-j*23,131,33,'#bdeeff','#235488',4);
    a.oval(200,218-j*23,106,21,'#edfaff','#4299cb',4);
  }
};
homes.cups = (a,stored)=>{
  tray(a);
  miniature(a,192,stored.length?128:151,stored.length?178:241,0,'cup');
  stored.forEach((k,i)=>miniature(a,i?276:120,180,171,0,k));
};

// Bath and laundry. A shape repeats on each towel and its corresponding hook.
function mark(a,x,y,size,blue) {
  if (blue) return a.star(x,y,size,'#fff6ab');
  a.place(x,y,size/100,0,()=>a.path('M0 44L-41 3C-72-27-28-68 0-32C28-68 72-27 41 3Z','#ffdfdb'));
}
function towel(a,blue) {
  const [light,dark,edge] = blue?['#75d9ff','#1885e3','#224787']:['#ff947e','#ed324b','#982a40'];
  const {rect,shade,path}=a;
  rect(35,21,139,148,15,dark,edge,6);
  rect(27,21,131,163,15,shade(23,183,light,dark),edge,6);
  path('M30 144H155M30 158H155',null,'#fff5d3',6);
  rect(39,32,105,8,4,'#ffffff80');
  mark(a,93,91,78,blue);
}
for (const blue of [true,false]) {
  artists[blue?'blueTowel':'redTowel']=a=>towel(a,blue);
  homes[blue?'blueHook':'redHook']=(a,stored)=>{
    const {oval,rect}=a;
    rect(23,54,354,54,24,'#ffcc7b',cocoa,6);
    [118,282].forEach((x,i)=>{
      oval(x,83,53,53,blue?'#209af4':'#ff545a',blue?'#224787':'#982a40',6);
      mark(a,x,79,69,blue);
      rect(x-9,121,18,46,8,'#fff2c4',cocoa,5);
      if (stored[i]) miniature(a,x,203,192,0,stored[i]);
      else oval(x,157,18,18,'#ffd555',cocoa,5);
    });
  };
}
function pairSock(a,spots) {
  const {path,rect,oval,shade}=a;
  const [edge,light,base]=spots?['#773169','#ff96bc','#e954a0']:['#12506c','#48d3d0','#159da9'];
  path('M67 41H157V131Q157 179 117 182H45C4 182 2 129 39 121L67 112Z',shade(40,181,light,base),edge,7);
  rect(58,15,109,42,14,'#fff9d7',edge,6);
  path('M47 123Q77 150 55 179M154 125Q105 125 114 179',null,'#fff9d7',10);
  if(spots) for(const [x,y] of [[91,76],[134,83],[110,107],[83,135]]) oval(x,y,12,12,'#fff9d7');
  else path('M71 78H153M71 105H153',null,'#fff9d7',13);
}
for (const spots of [true,false]) {
  const kind = spots?'dot':'stripe';
  artists[kind]=a=>pairSock(a,spots);
  homes[spots?'dots':'stripes']=(a,stored)=>{
    const {rect,shade,c}=a;
    rect(27,50,346,239,28,shade(50,290,'#fff3b6','#ffb764'),cocoa,6);
    rect(44,68,312,191,18,'#ffedcd','#df8f48',5);
    miniature(a,130,162,187,0,kind);
    if (stored.length) miniature(a,275,162,187,0,kind);
    else {
      c.setLineDash([10,10]);
      a.path('M241 110H328V197Q328 233 292 233H224Q185 205 224 189L241 183Z',null,'#b37d57',5);
      c.setLineDash([]);
    }
  };
}

// Garden
function leaf(a,orange) {
  a.path('M36 155Q-8 58 168 17Q191 177 36 155Z',a.shade(29,162,...(orange?['#ff9751','#ef4926']:['#fff56a','#ffb52c'])),'#934423',6);
  a.path('M20 179L140 51M73 121L70 85M75 120L123 112M107 86L107 59',null,'#ac5225',7);
}
artists.leaf = a=>leaf(a,true);
artists.amber = a=>leaf(a,false);
for (const fork of [true,false]) {
  artists[fork?'fork':'trowel']=({path,rect,oval,shade})=>{
    rect(88,66,24,82,9,'#8aa8b7','#41567a',6);
    rect(76,106,48,85,18,fork?'#be8dfa':'#45e3db','#524176',6);
    oval(100,169,9,9,'#424360');
    if (fork) {
      for(const [weight,ink] of [[27,'#41567a'],[15,'#a1cbe3']])path('M47 22V56Q47 81 73 81H127Q153 81 153 56V22M100 22V79',null,ink,weight);
    } else {
      path('M100 8Q36 33 52 92H148Q164 33 100 8Z',shade(11,93,'#ddf9ff','#7aabc6'),'#41567a',6);
      path('M70 63L90 33',null,'#fffaff',9);
    }
  };
}
Object.assign(tilts,{fork:28,trowel:-27,amber:30,leaf:-23,dot:-12,stripe:15,redTowel:-10,blueTowel:10});
for(const leaves of [true,false]) {
  homes[leaves?'leaves':'tools']=(a,stored)=>{
    const {rect,oval,path,shade}=a;
    const edge = leaves?'#974b28':'#18586e';
    oval(200,133,162,43,edge,edge,5);
    stored.forEach((k,i)=>miniature(a,i?265:135,114,191,i?23:-23,k));
    path('M38 133H362L335 258Q331 285 308 285H92Q69 285 65 258Z',
      shade(132,286,...(leaves?['#ffdd8a','#da773a']:['#67dbda','#26a3b8'])),edge,6);
    if(leaves) for(let y=172;y<270;y+=35)rect(69,y,264,14,7,'#aa491f59');
    rect(28,127,344,36,14,leaves?'#ffbb5e':'#9befea',edge,6);
    oval(200,217,58,57,'#fff7db',edge,4);
    miniature(a,200,217,98,leaves?0:28,leaves?'leaf':'trowel');
  };
}

// Bedroom
function bear(a,small) {
  a.place(100,small?67:6,small?.62:1,0,()=>{
    const {oval,place,path}=a;
    oval(0,132,57,53,'#de8146',cocoa,6);
    oval(0,144,37,31,'#ffe39f');
    for(const side of [-1,1]){
      place(side*56,124,1,-side*30,()=>oval(0,0,21,35,'#e78b49',cocoa,5));
      oval(side*44,168,29,26,'#f4ac64',cocoa,5);
      oval(side*44,171,16,14,'#ffda93');
    }
    teddy(a);
    path('M0 125Q-52 167-32 115L0 125Q53 167 32 115Z',small?'#f45c94':'#2cc7bf',cocoa,4);
  });
}
artists.bigBear=a=>bear(a,false);
artists.littleBear=a=>bear(a,true);
export function bed(a,small,stored,open=false) {
  a.place(small?70:0,small?104:0,small?.65:1,0,()=>{
    const {rect,oval,shade,star}=a;
    const edge = small?'#933961':'#235d74';
    rect(22,29,356,255,47,shade(28,229,'#ffd98a','#eb984a'),cocoa,6);
    for(const x of [55,345])oval(x,63,14,14,'#fff2b9');
    rect(45,66,310,146,30,'#fff7d5','#c77f48',5);
    for(const x of [126,274])rect(x-68,80,136,101,21,'#fffefd','#ebc299',4);
    stored.forEach((k,i)=>miniature(a,i?270:130,small?90:130,small?243:169,0,k));
    const top = open?227:154;
    rect(19,top,362,287-top,23,small?'#f66e9c':'#30b7c5',edge,6);
    rect(19,top,362,36,16,small?'#ffb9ce':'#a4f1ed',edge,5);
    if(!open)for(const x of [101,200,299])star(x,236,47,'#fffac5');
  });
}
homes.big=(a,s)=>bed(a,false,s);
homes.small=(a,s)=>bed(a,true,s);

// Decorations earned by caring for a room.
artists.flower = a=>{
  a.path('M103 162V71M102 134Q68 147 55 106Q92 111 102 134M103 155Q110 104 160 113Q140 155 103 155','#6ec762','#318459',8);
  for(let i=0;i<6;i++)a.place(103,68,1,i*60,()=>a.oval(0,-32,21,27,'#ff8b9e','#b8345d',5));
  a.oval(103,68,26,26,'#ffdf58','#d67d27',5);
  a.rect(58,155,84,33,13,'#5ed7d0','#246a86',6);
};
artists.plant = a=>{
  for(const angle of [-54,0,54]) a.place(100,124,1,angle,()=>{
    a.oval(0,-56,27,53,'#8ed257','#22764f',6);
    a.path('M0 0V-71',null,'#3a9560',7);
  });
  a.path('M45 112H155L142 182H58Z','#fa7852',cocoa,6);
  a.rect(33,100,134,27,11,'#ffc270',cocoa,6);
  a.star(100,154,37,'#ffedab');
};
artists.frame = a=>{
  a.rect(12,19,176,161,17,'#ffb53d',cocoa,6);
  a.rect(25,32,150,135,7,'#fff8d2',cocoa,4);
  for(const [i,color] of ['#ff6d64','#ffe051','#4ac5b5'].entries()){
    const r=58-15*i;
    a.path('M'+(100-r)+' 123a'+r+' '+r+' 0 0 1 '+(2*r)+' 0',null,color,16);
  }
  for (const x of [53,147]) a.oval(x,127,26,15,'white');
};
artists.kitten = a=>{
  a.path('M33 94Q18 9 41 18L82 52H116L163 18Q180 13 166 93C237 210-33 210 33 94Z','#ffb25c',cocoa,7);
  a.path('M48 73L43 41L70 64M132 64L156 41L152 77','#ff867b');
  a.oval(100,134,45,26,'#fff0bd');
  a.oval(100,119,10,7,cocoa);
  a.path('M51 109q12-26 25 0M124 109q12-26 25 0M79 131q10 15 21 0q11 15 21 0M20 126l-14-3M23 140l-14 4M180 126l14-3M177 140l14 4',null,ink,6);
};
artists.fish = a=>{
  a.oval(99,108,87,77,'#9ce7ff','#227d9b',6);
  a.path('M119 110L166 80V141L119 119','#ffb455',cocoa,5);
  a.oval(84,113,50,34,'#ff9b48',cocoa,5);
  a.oval(58,107,7,8,ink);
  a.path('M93 85Q75 113 93 141',null,'#fff9d6',11);
  for (const [x,y] of [[69,59],[99,26],[123,62]]) a.oval(x,y,13,13,'#eaffff','#227d9b',4);
};
artists.moon = a=>{
  a.path('M103 13C-10 25-14 181 104 184Q166 178 185 115Q70 159 103 13Z','#ffe365','#b96f27',6);
  a.star(155,58,55,'#ffe76c','#ce832e');
  a.path('M44 112q14 18 27 0M76 140q13 15 25 0',null,ink,6);
};
