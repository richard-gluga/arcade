export const rooms = [
  {
    id: 'toyplay', place: 'Playroom', title: 'Play with the toys!',
    wall: ['#fff1cb', '#ffdaab'], rug: ['#65c4bf', '#82dad0', '#52b6b8'],
    homes: {
      toys: ['Toy box', 'Toys in the box!'],
      books: ['Bookshelf', 'Books on the shelf!'],
    },
    pieces: [
      ['book', 'Picture book', 'books'],
      ['duck', 'Toy duck', 'toys'],
      ['car', 'Toy car', 'toys'],
    ],
  },
  {
    id: 'dress', place: 'Laundry', title: 'Dress up Pip!',
    wall: ['#f2efff', '#d1c8eb'], rug: ['#83bfde', '#99d9ee', '#60a7ce'],
    homes: {
      shoes: ['Shoe rack', 'Shoes on the rack!'],
      clothes: ['Laundry basket', 'Clothes in the basket!'],
    },
    pieces: [
      ['left', 'Left shoe', 'shoes'],
      ['shirt', 'T-shirt', 'clothes'],
      ['right', 'Right shoe', 'shoes'],
      ['sock', 'Striped sock', 'clothes'],
    ],
  },
  {
    id: 'draw', place: 'Art room', title: 'Draw a picture!',
    wall: ['#e1f4d3', '#ade3cd'], rug: ['#ef9f91', '#ffccaa', '#f29887'],
    homes: {
      crayons: ['Crayon box', 'Crayons in the box!'],
      brushes: ['Brush pot', 'Brushes in the pot!'],
    },
    pieces: [
      ['blue', 'Blue crayon', 'crayons'],
      ['violet', 'Purple paintbrush', 'brushes'],
      ['green', 'Green paintbrush', 'brushes'],
      ['red', 'Red crayon', 'crayons'],
    ],
  },
  {
    id: 'stack', place: 'Playroom', title: 'Build a tower!',
    wall: ['#fff1cb', '#ffdaab'], rug: ['#65c4bf', '#82dad0', '#52b6b8'],
    homes: {blocks: ['Block box', 'Blocks in the box!']},
    pieces: [
      ['coralBlock', 'Red block', 'blocks'],
      ['sunBlock', 'Yellow block', 'blocks'],
      ['skyBlock', 'Blue block', 'blocks'],
    ],
  },
  {
    id:'apples', place:'Kitchen', title:'Pick three apples!',
    wall:['#fff4d0','#ffe2ac'], rug:['#ef9084','#ffab96','#ec7167'],
    homes:{fruit:['Fruit bowl','Apples in the bowl!']},
    pieces:[['apple','Red apple','fruit'],['gold','Yellow apple','fruit'],['lime','Green apple','fruit']],
  },
  {
    id:'picnic', place:'Kitchen', title:'Set the picnic!',
    wall:['#fff4d0','#ffe2ac'], rug:['#ef9084','#ffab96','#ec7167'],
    homes:{plates:['Plate stack','Stack the plates!'],cups:['Cup tray','Cups together!']},
    pieces:[['plate','Blue plate','plates'],['cup','Yellow cup','cups'],['plate','Blue plate','plates'],
      ['mug','Pink cup','cups'],['plate','Blue plate','plates']],
  },
  {
    id:'splash', place:'Bathroom', title:'Pop the bubbles!',
    wall:['#dcf9ff','#9edeea'], rug:['#929adc','#bcbbee','#878bd4'],
    homes:{blueHook:['Blue star hooks','Blue on blue!'],redHook:['Red heart hooks','Red on red!']},
    pieces:[['redTowel','Red heart towel','redHook'],['blueTowel','Blue star towel','blueHook'],
      ['blueTowel','Blue star towel','blueHook'],['redTowel','Red heart towel','redHook']],
  },
  {
    id:'wind', place:'Garden', title:'Blow the leaves!',
    wall:['#86dafa','#d8f7f8'], rug:['#a4d975','#cced83','#a2d567'],
    homes:{leaves:['Leaf basket','Leaves in the basket!'],tools:['Tool bucket','Tools in the bucket!']},
    pieces:[['leaf','Autumn leaf','leaves'],['trowel','Little spade','tools'],['amber','Golden leaf','leaves'],['fork','Garden fork','tools']],
  },
  {
    id:'bed', place:'Bedroom', title:'Pull up the blanket!',
    wall:['#efe7ff','#dfbee5'], rug:['#7691d2','#9cb7ec','#758dda'],
    homes:{big:['Big bed','Big bears in the big bed!'],small:['Small bed','Little bears in the little bed!']},
    pieces:[['littleBear','Little bear','small'],['bigBear','Big bear','big'],['littleBear','Little bear','small'],['bigBear','Big bear','big']],
  },
  {
    id:'spin', place:'Laundry', title:'Spin the washing!',
    wall:['#f2efff','#d1c8eb'], rug:['#83bfde','#99d9ee','#60a7ce'],
    homes:{dots:['Spotted sock','Find the spots!'],stripes:['Striped sock','Find the stripes!']},
    pieces:[['stripe','Striped sock','stripes'],['dot','Spotted sock','dots']],
  },
];

export const tour = [3,0,1,2,4,5,6,7,8,9];
export const tasks = {
  stack:['home','Put a toy away',['coralBlock']],
  toyplay:['home','Put a toy away',['car']],
  dress:['homeDress','Put your shoes together',['left','right']],
  draw:['homeArt','Put your crayons away',['blue','red']],
  apples:['homeFood','Take your cup to the kitchen',['cup']],
  picnic:['homeFood','Take your cup to the kitchen',['mug']],
  splash:['homeBath','Hang up your towel',['blueTowel']],
  wind:['homeGarden','Put three things away',['car','book','duck']],
  bed:['homeBed','Make your bed with a grown-up',['bigBear']],
  spin:['homePair','Find two matching socks',['dot','dot']],
};
export const prizes = {stack:'plant',toyplay:'kitten',dress:'flower',draw:'frame',apples:'flower',
  picnic:'plant',splash:'fish',wind:'kitten',bed:'moon',spin:'frame'};
export const places = [...new Set(tour.map(i => rooms[i].place))];
export const numbers = ['one','two','three','four','five'];

export function newGame(room = 0, replay = false, assisted = false) {
  const total = rooms[room].pieces.length;
  const count = assisted && total > 3 ? total - 1 : total;
  return {room, replay, count, away: [], held: null, playing: true, steps: [], helped: false};
}

export function finished(game) {
  return game.away.length === game.count;
}

export function choose(game, index) {
  const pieces = rooms[game.room].pieces;
  if (Number.isInteger(index) && index < game.count && pieces[index] && !game.away.includes(index)) game.held = index;
}

export function destination(game) {
  return rooms[game.room].pieces[game.held]?.[2];
}

export function putAway(game, home) {
  if (game.held === null || destination(game) !== home) return false;
  game.away.push(game.held);
  game.held = null;
  return true;
}

// A household contains a separate unfinished activity for each visitable room.
// Retain old three-round saves without forcing the child to repeat a tidy-up.
export function household() {
  return {version:2, active:tour[0], rounds:[], wins:rooms.map(() => 0), skill:1, muted:false, missions:[]};
}

export function visit(house, index) {
  house.active = index;
  const round = house.rounds[index];
  if (round && !finished(round)) return round;
  const game = newGame(index, house.wins[index] % 2 === 1, house.skill === 0);
  house.rounds[index] = game;
  return game;
}

export function praise(house, game) {
  if (!finished(game)) return;
  house.wins[game.room] = Math.min(9999,house.wins[game.room]+1);
}

export function helpNeeded(house, game) {
  if (!game.helped) house.skill = Math.max(0,house.skill-2);
  game.helped = true;
}

export function advance(house) {
  const at = tour.indexOf(house.active);
  return [...tour.slice(at+1), ...tour.slice(0,at)].find(i => !house.wins[i]);
}

export function forPlace(house, name) {
  const options = tour.filter(i => rooms[i].place === name);
  return options.find(i => house.rounds[i] && !finished(house.rounds[i]))
    ?? options.reduce((a,b) => house.wins[a] <= house.wins[b] ? a : b);
}

export function restore(raw) {
  const house = household();
  if (!raw || ![1,2].includes(raw.version)) return house;
  house.muted = raw.muted === true;
  if (raw.version === 1) {
    if (![0,1,2].includes(raw.room)) return house;
    house.active = raw.room;
    // The optional sock now comes last so both shoes always stay together.
    const away = raw.room === 1 && Array.isArray(raw.away) ?
      raw.away.map(i => Number.isInteger(i) ? [3,0,1,2][i] : null) : raw.away;
    house.rounds[raw.room] = readRound({room:raw.room,replay:raw.replay,away,playing:false},raw.room);
    for (let i=0; i<raw.room; i++) house.wins[i] = 1;
    if (house.rounds[raw.room] && finished(house.rounds[raw.room])) house.wins[raw.room] = 1;
    return house;
  }
  if (tour.includes(raw.active)) house.active = raw.active;
  if ([0,1,2,3,4].includes(raw.skill)) house.skill = raw.skill;
  for (const i of tour) {
    house.rounds[i] = readRound(raw.rounds?.[i], i);
    const n = raw.wins?.[i];
    if (Number.isInteger(n) && n >= 0 && n <= 9999) house.wins[i] = n;
    if (raw.missions?.[i] === true) house.missions[i] = true;
  }
  return house;
}

function readRound(data,i) {
  if (data?.room !== i || !Array.isArray(data.away) || data.away.length > 5) return null;
  const g = newGame(i, data.replay === true, data.count < rooms[i].pieces.length);
  for (const index of data.away) {
    choose(g,index);
    if (!putAway(g,destination(g))) return null;
  }
  if (finished(g) && data.did === true) g.did=true;
  g.playing = data.playing === true && !g.away.length;
  if (g.playing && Array.isArray(data.steps)) {
    g.steps = [...new Set(data.steps.slice(0,g.count).filter(n => Number.isInteger(n) && n >= 0 && n < g.count))];
  }
  if (rooms[i].id === 'draw' && Array.isArray(data.lines)) {
    g.lines = data.lines.slice(0,48).filter(line => Array.isArray(line) && line.length>1 && line.length<=401 &&
      Number.isInteger(line[0]) && line[0]>=0 && line[0]<g.count && line.length%2 === 1 &&
      line.every(v => Number.isInteger(v) && v>=0 && v<=400));
  }
  return g;
}

// Rectangles use centre coordinates in CSS pixels, local to the play area.
export function layout(w, h, count) {
  const portrait = w / h < 1.05;
  const mid = w / 2;
  const span = Math.min(w, h * 1.79);
  const homeWidth = portrait ? Math.min(w * .45, h * .35) : Math.min(span * .327, h * .463);
  const offset = portrait ? .241 * w : .295 * span;
  const floor = (portrait ? .312 : .453) * h;
  const foot = (portrait ? .504 : .562) * h;
  const homes = [-1, 1].map(side => ({
    x: mid + side * offset, y: foot - .39 * homeWidth, w: homeWidth, h: homeWidth * .78,
  }));
  const pipSize = portrait ? Math.min(.397 * w, .257 * h) : Math.min(span * .273, h * .386);
  const pip = {x: mid, y: (portrait ? .298 : .552) * h - pipSize * (portrait ? .15 : .5), w: pipSize, h: pipSize};
  const rug = {x: mid, y: (portrait ? .749 : .78) * h, w: span * .95, h: (portrait ? .465 : .402) * h};
  const size = portrait ? Math.min((count === 5 ? .292 : .37) * w, .194 * h)
    : Math.min((count <= 3 ? .217 : count === 4 ? .184 : .155) * span, .298 * h);
  const columns = count === 5 ? 3 : 2;
  const pieces = Array.from({length: count}, (_, i) => {
    const rowLength = i < columns ? Math.min(count,columns) : count-columns;
    const x = portrait
      ? mid + (i % columns - (rowLength-1)/2) * (columns === 3 ? .304 : .384) * w
      : mid + (i - (count - 1) / 2) * (count <= 3 ? .256 : count === 4 ? .207 : .175) * span;
    const y = portrait
      ? rug.y + (count <= 2 ? 0 : i < columns ? -1 : 1) * Math.min(h * .099, size * .59)
      : rug.y + (i % 2 === 0 ? -.028 : .021) * h;
    return {x, y, w: size, h: size};
  });
  return {w, h, homes, pip, rug, pieces, floor, portrait, span};
}
