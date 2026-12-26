import {dimensions, MAX_LEVEL, MAX_POINTS, STAR_COUNTS, REWARDS, CHARACTER_IDS,challengeTimeLimit,torchTimeLimit,isCaught} from './contract.js';
export {dimensions};
export const DIFFICULTIES = {
  tiny: {name: 'Tiny paws', note: 'A little help, a little maze', dots: 1},
  stroll: {name: 'Meadow stroll', note: 'Room to wander', dots: 2},
  tricky: {name: 'Trail finder', note: 'A few more twists', dots: 3},
  expert: {name: 'Maze master', note: 'Twisty paths and a timed chase', dots: 4},
  night: {name: 'Midnight maze', note: 'A fading torch and sleepy shadow sprites', dots: 5},
};
export const DIRECTIONS = [{dx:0,dy:-1,bit:1,opposite:4},{dx:1,dy:0,bit:2,opposite:8},{dx:0,dy:1,bit:4,opposite:1},{dx:-1,dy:0,bit:8,opposite:2}];
export function random(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t ^= t + Math.imul(t ^ t >>> 7, 61 | t); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
export function freshSeed(previous) {
  const data = new Uint32Array(1); crypto.getRandomValues(data);
  return data[0] === previous ? (data[0] + 1) >>> 0 : data[0];
}
export function neighbor(maze, cell, direction) {
  const d = DIRECTIONS[direction], x = cell % maze.cols + d.dx, y = Math.floor(cell / maze.cols) + d.dy;
  return x < 0 || y < 0 || x >= maze.cols || y >= maze.rows ? -1 : y * maze.cols + x;
}
export function step(maze, cell, direction) {
  return maze.cells[cell] & DIRECTIONS[direction].bit ? neighbor(maze, cell, direction) : -1;
}
export function route(maze, from = 0, to = maze.cells.length - 1) {
  const parents = new Int32Array(maze.cells.length).fill(-1), queue = [from]; parents[from] = from;
  for (let i = 0; i < queue.length && parents[to] < 0; i++) for (let d = 0; d < 4; d++) {
    const next = step(maze, queue[i], d);
    if (next >= 0 && parents[next] < 0) { parents[next] = queue[i]; queue.push(next); }
  }
  if (parents[to] < 0) return [];
  const result = [to]; while (result.at(-1) !== from) result.push(parents[result.at(-1)]);
  return result.reverse();
}
// Randomized growing-tree mazes: every cell is reachable, with exactly one route.
// Tiny mazes favour short routes. Later mazes add dimensions only every fourth win.
export function generate(mode, level, seed, variant='classic') {
  const {cols, rows} = dimensions(mode, level), rng = random(seed), index = Object.keys(DIFFICULTIES).indexOf(mode);
  const challenging=(mode==='expert'&&variant==='chase')||mode==='night';
  const target = (cols + rows - 2) * (1.05 + index * .28 + Math.min(1, (level - 1) * .025));
  let best, distance = Infinity;
  for (let attempt = 0; attempt < (challenging?24:16); attempt++) {
    const maze = {cols, rows, cells: Array(cols * rows).fill(0)}, seen = new Set([0]), frontier = [0];
    while (frontier.length) {
      const f = rng() < (challenging?.9:.4 + index * .12) ? frontier.length - 1 : Math.floor(rng() * frontier.length), cell = frontier[f];
      const options = DIRECTIONS.map((_, d) => ({d, next:neighbor(maze, cell, d)})).filter(o => o.next >= 0 && !seen.has(o.next));
      if (!options.length) { frontier.splice(f, 1); continue; }
      const {d, next} = options[Math.floor(rng() * options.length)];
      maze.cells[cell] |= DIRECTIONS[d].bit; maze.cells[next] |= DIRECTIONS[d].opposite;
      seen.add(next); frontier.push(next);
    }
    const path=route(maze);
    // Reward long, winding routes with misleading side branches, not just more cells.
    let turns=0,branches=0;
    if(challenging)for(let i=1;i<path.length-1;i++){
      if(path[i]-path[i-1]!==path[i+1]-path[i])turns++;
      if(DIRECTIONS.filter(d=>maze.cells[path[i]]&d.bit).length>2)branches++;
    }
    const delta = challenging?-(path.length+turns*2+branches*6):Math.abs(path.length - 1 - target);
    if (delta < distance) { best = maze; distance = delta; }
  }
  return best;
}
export const mazeForRun = run => generate(run.mode,run.level,run.seed,run.challenge?'chase':'classic');
export function newRun(mode, level = 1, previousSeed, character = 'fox') {
  if (!CHARACTER_IDS.includes(character)) throw Error('Choose a meadow friend.');
  level = Math.min(MAX_LEVEL, level);
  const seed = freshSeed(previousSeed), maze = generate(mode, level, seed,mode==='expert'?'chase':'classic');
  const challenge=mode==='expert'?{remainingMs:challengeTimeLimit(level),hunter:-1,moveInMs:0,caught:false}:null;
  const run={mode, level, seed, position:0, visited:[0], completed:false, character, stars:{spots:starSpots(maze,mode,seed),found:[]},challenge};
  if(mode==='night'){
    const path=route(maze),candidates=path.slice(7,-2),spots=[];
    for(const fraction of [.22,.5,.78]){const at=Math.min(candidates.length-1,Math.floor(candidates.length*fraction));spots.push(candidates[at]);}
    run.night={remainingMs:torchTimeLimit(level),fadeMs:0,facing:step(maze,0,1)>=0?1:2,caught:false,creatures:spots.map(position=>({position,chaseMs:0,wakeMs:0,cooldownMs:0,moveInMs:0}))};
  }
  return run;
}
// Removing the picnic cell prevents placing a star behind the finish line.
// Use an independent random stream so existing saved maze seeds never change.
export function starSpots(maze, mode, seed) {
  const goal = maze.cells.length - 1, reachable = new Set([0]), queue = [0];
  for (let i = 0; i < queue.length; i++) for (let d = 0; d < 4; d++) {
    const next = step(maze,queue[i],d);
    if (next >= 0 && next !== goal && !reachable.has(next)) {reachable.add(next);queue.push(next);}
  }
  const path = route(maze), onPath = new Set(path), rng = random(seed ^ 0x53544152);
  const side = queue.filter(cell => cell !== 0 && !onPath.has(cell) && (mode !== 'tiny' || route(maze,0,cell).filter(c => !onPath.has(c)).length <= 2));
  const spots = side.length ? [side[Math.floor(rng()*side.length)]] : [];
  const candidates = queue.filter(cell => cell !== 0 && (mode !== 'tiny' || onPath.has(cell)));
  // Spread pickups throughout the maze, with a little seeded variation.
  while (spots.length < STAR_COUNTS[mode]) {
    let best = -1, score = -1;
    for (const cell of candidates) {
      if (spots.includes(cell)) continue;
      const separation = Math.min(...[0,...spots].map(other => Math.abs(cell%maze.cols-other%maze.cols)+Math.abs(Math.floor(cell/maze.cols)-Math.floor(other/maze.cols))));
      const value = separation + rng()*.9;
      if (value > score) {best=cell;score=value;}
    }
    if (best < 0) throw Error('Not enough reachable star clearings.');
    spots.push(best);
  }
  return spots;
}
export function collectStar(state) {
  const r = state.run, stars = r?.stars;
  if (!r || r.completed || isCaught(r) || !stars || !stars.spots.includes(r.position) || stars.found.includes(r.position)) return false;
  stars.found.push(r.position);
  state.records.points = Math.min(MAX_POINTS, state.records.points + REWARDS.star);
  return true;
}
export const allStars = run => !!run?.stars && run.stars.found.length === run.stars.spots.length;
export function rewards(run) {
  return {stars:(run.stars?.found.length || 0)*REWARDS.star, picnic:run.completed?REWARDS.picnic:0, bonus:run.completed&&allStars(run)?REWARDS.allStars:0};
}
export function move(run, maze, direction) {
  if (run.completed || isCaught(run)) return false;
  if(run.night)run.night.facing=direction;
  const next = step(maze, run.position, direction);
  if (next < 0) return false;
  run.position = next; if (!run.visited.includes(next)) run.visited.push(next);
  return true;
}
export function settle(state, maze) {
  const r = state.run;
  if (!r || r.completed || isCaught(r) || r.position !== maze.cells.length - 1) return false;
  r.completed = true; state.records[r.mode] = Math.min(MAX_LEVEL, state.records[r.mode] + 1);
  state.records.points = Math.min(MAX_POINTS, state.records.points + REWARDS.picnic + (allStars(r)?REWARDS.allStars:0));
  return true;
}
