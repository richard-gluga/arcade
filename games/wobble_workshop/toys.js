// Shared, dimensional toy pieces. Board previews, trays and the village use
// the same silhouettes. Each piece has its local origin at the centre.
const palette = {
  red:['#ff9985','#ff4937','#bb1521'], blue:['#85ecff','#279ffc','#1059be'],
  yellow:['#fff897','#ffca24','#ea8114'], green:['#cbff81','#77ce36','#31912d'],
  mint:['#89fff7','#17cabb','#007e88'], plum:['#e6beff','#b275fb','#743ac1'],
  pink:['#ffbbe3','#ff71ab','#c32c73'], wood:['#ffdfa0','#e99447','#a44819'],
  metal:['#fbffff','#bfdbea','#618298'], ink:['#65829d','#35495f','#16233f'],
  milk:['#fff','#fff8e3','#eabb7e'], orange:['#ffcc72','#ff8524','#df4313']
};
export const defs = Object.entries(palette).map(([key,[top,main,bottom]]) =>
  `<linearGradient id="${key}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset=".32" stop-color="${main}"/><stop offset=".76" stop-color="${main}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>`).join('');
const paint = c => palette[c] ? 'url(#'+c+')' : c;
export const box = (x,y,w,h,r,c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${paint(c)}"/>`;
export const oval = (x,y,w,h,c) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${paint(c)}"/>`;
export const dot = (x,y,r,c) => oval(x,y,r,r,c);
export const path = (d,c,stroke='none',size=0) => `<path d="${d}" fill="${paint(c)}" stroke="${paint(stroke)}" stroke-width="${size}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const line = (d,c,size) => path(d,'none',c,size);
export const group = (x,y,k,content,cls='') => `<g transform="translate(${x} ${y}) scale(${k})"><g class="${cls}">${content}</g></g>`;
export const many = (n,render) => Array.from({length:n},(_,i)=>render(i)).join('');
export const svg = (view,art) => `<svg aria-hidden="true" viewBox="${view}" xmlns="http://www.w3.org/2000/svg">${art}</svg>`;
export function friend(id,x,y,size) {
  // Use a nested viewport so the atlas stays cached even in the full village.
  return `<svg x="${x-size/2}" y="${y-size}" width="${size}" height="${size}" viewBox="${(id%4)*362} ${Math.floor(id/4)*362} 362 362" overflow="hidden"><image href="./assets/friends.webp" width="1448" height="1086"/></svg>`;
}
export const star = (x,y,k,c='yellow') => group(x,y,k,path('M0 -39 12 -14 40 -11 19 9 24 36 0 23 -24 36 -19 9 -40 -11 -12 -14Z',c,c,8));
export const shadow = (x,y,w) => oval(x,y,w,w*.105,'#70361638');
export const ghost = art => `<g class="ghost">${art}</g>`;
const shine = line('M-29 -18Q-23 -29 -14 -30','#ffffff9c',7);
export function shape(name,c) {
  if (name==='square') return box(-41,-41,82,82,12,c||'blue')+line('M-31 -12V-24Q-31 -31 -23 -31H-9','#ffffff88',6);
  if (name==='triangle') return path('M0 -38 40 31H-40Z',c||'yellow',c||'yellow',11)+line('M-17 4 -3 -20','#ffffffae',6);
  if (name==='heart') return path('M0 35C-80 -16 -25 -59 0 -24C28 -59 80 -16 0 35Z',c||'pink');
  if (name==='star') return star(0,0,1,c);
  return dot(0,0,43,c||'mint')+shine;
}
export const wheel = name => shape(name)+dot(0,0,20,'ink')+dot(0,0,13,'metal')+dot(-2,-2,6,'#fff');
export const hat = k => group(0,0,k,box(-31,-31,62,56,19,'plum')+box(-31,-3,62,16,3,'yellow')+box(-48,12,96,17,9,'plum')+star(14,3,.24));
export function ladder(h) {
  return box(-24,-h,9,h,4,'wood')+box(15,-h,9,h,4,'wood')+
    many(Math.floor(h/17),i=>box(-21,-h+8+i*17,42,7,3,'yellow'));
}
export const plank = w => box(-w/2,-10,w,20,5,'wood')+line(`M${7-w/2} -2h${w-14}`,'#ffc881',2)+[-1,1].map(d=>dot((w/2-8)*d,1,3,'metal')).join('');
export const peg = c => path('M-22 58V-40L0 -60 22 -40V58Z',c,c,6)+dot(0,-22,5,'metal')+dot(0,32,5,'metal');
const leaf = path('M0 -22Q3 -50 30 -44Q26 -22 0 -22','green');
const fruit = pear => (pear ? path('M-20 -15Q0 -50 20 -15C18 2 46 3 32 29Q0 55 -32 29C-46 3 -18 2 -20 -15','green') :
  path('M0 -24C-58 -46 -44 48 -6 38L0 36C47 57 65 -48 0 -24','red'))+
  line('M0 -21Q-1 -35 -7 -40','#7d4626',6)+leaf+line('M-24 3Q-24 -9 -16 -12','#fff9',6);
export const pipe = name => {
  const d = name==='corner pipe'?'M-44 -30H0V26':name==='low pipe'?'M-44 -30H0V0H43':'M-44 -30H44';
  return line(d,'#13608f',27)+line(d,'blue',21)+line(d,'#a4faff',5)+box(-48,-46,10,32,3,'mint')+
    (name==='corner pipe'?box(-16,24,32,10,4,'mint'):box(38,name==='low pipe'?-16:-46,10,32,3,'mint'));
};
export const sock = name => {
  const c = {'star sock':'plum','spotty sock':'red','striped sock':'mint'}[name] || 'mint';
  return path('M-15 -33H26V17Q26 24 14 29L-16 42C-44 51 -55 15 -30 8L-15 2Z',c)+
    box(-20,-42,50,17,7,'milk')+(c==='plum'?star(5,-4,.35):c==='mint'?box(-15,-17,41,8,0,'#fff')+box(-15,-2,41,8,0,'#fff'):
    dot(-3,-14,6,'white')+dot(15,-3,6,'white')+dot(-5,9,6,'white'));
};
export const keyHead = key => shape(key.split(' ')[0],{'star key':'yellow','heart key':'red','square key':'blue'}[key]);
export const bell = name => dot(0,-29,12,'wood')+dot(0,29,12,'ink')+
  path('M-40 28C-21 5 -43 -29 0 -31C43 -29 21 5 40 28Z',name.split(' ')[0])+box(-42,18,84,13,7,'yellow')+line('M-18 -6Q-16 -15 -9 -16','#fff9',6);
export const blocks = name => many(['one block','two blocks','three blocks'].indexOf(name)+1,i=>
  box(-17,-34*i-32,34,33,6,'blue')+dot(0,-34*i-16,6,'#d0fbff'));
export const fan = many(4,i=>`<g transform="rotate(${i*90})">${path('M0 2Q-38 -51 0 -44Q26 -43 0 2','mint')}</g>`)+dot(0,0,10,'yellow');
export const sun = many(8,i=>`<g transform="rotate(${45*i})">${box(-5,-48,10,14,5,'orange')}</g>`)+dot(0,0,29,'yellow')+dot(-10,-4,3,'#633311')+dot(10,-4,3,'#633311')+line('M-7 8Q0 15 7 8','#633311',3);
export const spring = line('M-26 37C-76 15 76 40 26 13S-76 6 -26 -7S76 -16 26 -29S-63 -48 -25 -26','plum',11);
export const button = oval(0,11,48,32,'ink')+oval(0,3,46,32,'metal')+box(-36,-12,72,28,12,'red')+oval(0,-9,36,25,'red')+path('M-8 -22 14 -9 -8 4Z','white','white',3);
export const sail = path('M-32 35H39Q32 -6 -32 -41Z','red','red',5)+path('M-32 9H28L17 -7H-32Z','milk');
export const seed = path('M-21 21Q-40 -9 23 -39Q49 35 -6 28Z','wood')+line('M-21 29Q-4 -1 13 -15','#8b4417',5);
export const wateringCan = line('M23 10C58 10 45 -37 21 -18','mint',10)+path('M-9 5 -41 -19 -47 -10 -12 28Z','mint')+box(-20,-21,51,57,10,'mint')+star(6,6,.34)+box(-50,-23,16,10,3,'blue');
export const hammer = line('M-25 36L13 -23','wood',15)+path('M-26 -26 -14 -45 36 -12 42 9 20 5Z','metal');
export const flower = line('M0 35V-12','green',7)+group(0,36,.85,leaf)+many(6,i=>`<g transform="translate(0 -14) rotate(${i*60})">${oval(0,-19,12,19,'pink')}</g>`)+dot(0,-14,14,'yellow');
export function piece(name,job) {
  if (job===0) return wheel(name);
  if (name.endsWith(' hat')) return hat({'tiny hat':.45,'little hat':.7,'big hat':1}[name]);
  if (name.endsWith(' ladder')) return group(0,46,1,ladder({'short ladder':40,'middle ladder':66,'tall ladder':96}[name]));
  if (name.endsWith(' plank')) return plank({'short plank':41,'middle plank':70,'long plank':98}[name]);
  if (job===4) return group(0,0,.76,peg(name));
  if (job===2) return box(-37,-26,74,64,12,'metal')+box(-36,-16,72,44,6,name)+oval(0,-24,38,14,'milk')+oval(0,-24,32,10,name)+
    path('M12 -20V-4Q21 11 26 -7V-21Z',name);
  if (name.endsWith(' pipe')) return group(0,9,1,pipe(name));
  if (name.endsWith(' sock')) return sock(name);
  if (name.endsWith(' key')) return line('M-19 0H39V17M20 0V12','wood',12)+group(-19,0,.64,keyHead(name))+dot(-19,0,6,'white');
  if (name.endsWith(' bell')) return bell(name);
  if (name.endsWith(' block')||name.endsWith(' blocks')) return group(0,46,.94,blocks(name));
  switch (name) {
    case 'apple': case 'pear': return fruit(name==='pear');
    case 'carrot': return path('M-32 36Q-15 -46 17 -19Q40 5 -32 36','orange','orange',6)+line('M11 -12 10 -36M13 -11 32 -30M16 -7 41 -10','green',10);
    case 'sock': return sock(name);
    case 'hat': return hat(1);
    case 'ball': return dot(0,0,41,'pink')+path('M-41 -5Q-6 -10 4 -41L22 -35Q15 -1 -37 14Z','milk')+star(12,12,.38);
    case 'block': return box(-35,-35,70,70,12,'blue')+star(0,0,.55);
    case 'plank': return plank(92);
    case 'rope': return line('M-36 31C-77 -39 35 -8 -6 1S-17 -48 37 -23','wood',12);
    case 'spring': return spring;
    case 'button': return button;
    case 'sail': return sail;
    case 'fan': return fan;
    case 'hammer': return hammer;
    case 'umbrella': return line('M0 -35V26Q0 46 18 30','wood',7)+path('M-46 0Q-36 -66 0 -35Q38 -50 46 0Q20 -9 0 2Q-24 -9 -46 0Z','plum');
    case 'water': return wateringCan;
    case 'seed': return seed;
    case 'sun': return sun;
    case 'moon': return path('M26 -41C-36 -6 23 47 42 12C32 76 -72 22 -31 -28Q-13 -51 26 -41','yellow');
    default: return shape(name);
  }
}
