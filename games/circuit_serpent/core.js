export const COLS = 48, ROWS = 30;
export const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];
export const EVOLUTIONS = ['hydra', 'ouroboros', 'conductor', 'second-life'];
export const UPGRADES = [
  { id: 'hydra', name: 'Hydra', tag: 'SHEDSKIN EVOLUTION', text: 'Split your shed tail into three hunters. Each can strike a rival once.', icon: '⋔' },
  { id: 'ouroboros', name: 'Ouroboros', tag: 'SHEDSKIN EVOLUTION', text: 'In their final 3 seconds, ghosts return to you. Catch them to regrow their tail.', icon: '∞' },
  { id: 'conductor', name: 'Conductor', tag: 'SHEDSKIN EVOLUTION', text: 'Ghost kills electrify nearby rival trails for 3 seconds. Cross blue trails safely; they stun their owner.', icon: 'ϟ' },
  { id: 'second-life', name: 'Second Life', tag: 'SHEDSKIN EVOLUTION', text: 'Once per run: crash with a ghost hunting, then earn a ghost kill within 2 seconds to ride again at its position.', icon: '↺' },
  { id: 'capacitor', name: 'Long live the tail', tag: 'CAPACITOR', text: '+5 starting segments. More fuel. Bigger traps.', icon: '≋' },
  { id: 'efficient', name: 'Slipstream', tag: 'PHASE DRIVE', text: 'Dash costs one less segment. Minimum cost: 2.', icon: '»' },
  { id: 'magnet', name: 'Get over here', tag: 'FLUX MAGNET', text: 'Collect energy from one extra cell away.', icon: '⌁' },
  { id: 'resonance', name: 'Stay in the groove', tag: 'RESONANCE', text: '+3 seconds to keep your score multiplier alive.', icon: '×' },
  { id: 'shield', name: 'Second chance', tag: 'GHOST SHELL', text: 'Ignore one trail collision per sector. Walls still hurt.', icon: '◇' },
  { id: 'pulse', name: 'Make some space', tag: 'SHOCKWAVE', text: 'Your dash clears a wider path through rival trails.', icon: '◎' },
];
export const SECTORS = [
  { name: 'First contact', color: '#c8ff55', flavor: 'Find your line.' },
  { name: 'Mirror Cathedral', color: '#e6a3ff', flavor: 'Your ghosts take the scenic route.' },
  { name: 'Blackout', color: '#55e8ff', flavor: 'Follow what still burns.' },
  { name: 'The Remixer', color: '#ffad60', flavor: 'Your last line is its next weapon.' },
  { name: 'Hot circuit', color: '#ffad60', flavor: 'A little closer to the edge.' },
  { name: 'Ghost frequency', color: '#73fff0', flavor: 'Leave nothing but light.' },
  { name: 'Overload', color: '#ff628e', flavor: 'Make room. Make trouble.' },
  { name: 'The last transmission', color: '#e3ff9c', flavor: 'One more beautiful escape.' },
];
export const same = (a, b) => a.x === b.x && a.y === b.y;
export const CONTRACTS = [
  { id: 'combo', name: 'Find your flow', goal: 4, text: 'Reach a ×4 combo', reward: 'Ghost shell + 25 charge' },
  { id: 'hunt', name: 'Circuit breaker', goal: 1, text: 'Trap or phase a rival', reward: 'Ghost shell + 25 charge' },
  { id: 'rush', name: 'Gold rush', goal: 3, text: 'Collect 3 golden rush sparks', reward: 'Ghost shell + 25 charge' },
  { id: 'loop', name: 'Close the circuit', goal: 1, text: 'Phase through your tail to seal a loop', reward: 'Ghost shell + 25 charge' },
];
export const key = p => p.y * COLS + p.x;
const inside = p => p.x >= 0 && p.y >= 0 && p.x < COLS && p.y < ROWS;
const distance = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
export function random(seed) { let n = seed >>> 0 || 1; return () => { n ^= n << 13; n ^= n >>> 17; n ^= n << 5; return (n >>> 0) / 4294967296; }; }

export class Game {
  constructor(emit = () => {}) { this.emit = emit; this.status = 'idle'; this.seed = 1; this.score = 0; this.sector = 1; this.mode = 'circuit'; this.upgrades = []; this.events = []; }
  start({ mode = 'circuit', sector = 1, score = 0, upgrades = [], seed = Date.now(), secondLifeUsed = false } = {}) {
    this.mode = mode; this.sector = sector; this.score = score; this.upgrades = [...upgrades]; this.seed = seed >>> 0; this.rng = random(this.seed);
    this.secondLifeUsed = secondLifeUsed; this.cleared = sector - 1; this.kills = 0; this.totalFlux = 0;
    this.stats = { loops: 0, closeCalls: 0, overdrives: 0, contracts: 0, bestCombo: 1, echoes: 0, echoKills: 0, returns: 0, revivals: 0, reflections: 0 }; this.startSector();
  }
  count(id) { return this.upgrades.filter(u => u === id).length; }
  get speed() { if (this.sector === 1 && this.guide !== 'done') return 6; return Math.min(12.5, 7.8 + (this.sector - 1) * .48); }
  get phaseCost() { return this.overdriveLeft > 0 ? 0 : Math.max(2, 4 - this.count('efficient')); }
  get canPhase() { return this.status === 'playing' && !this.lastChance && !this.guideHold && this.phaseLeft === 0 && this.cooldown <= 0 && this.player.length > this.phaseCost + 3; }
  get canOverdrive() { return this.status === 'playing' && !this.lastChance && !this.guideHold && this.charge >= 100 && this.overdriveLeft <= 0; }
  get echo() { return this.echoes?.[0] || null; }
  set echo(value) { this.echoes = value ? [value] : []; }
  get canShed() { return this.status === 'playing' && !this.lastChance && !this.echo && this.player.length >= 20; }
  // The checkpoint is the entry to an arena, never a partly played grid.
  checkpoint() { return { mode: this.mode, sector: this.sector, score: this.entryScore, upgrades: [...this.upgrades], secondLifeUsed: this.secondLifeUsed }; }
  startSector() {
    this.status = 'playing'; this.time = 0; this.accumulator = 0; this.entryScore = this.score; this.turns = []; this.flux = 0;
    this.target = Math.min(12, 5 + Math.floor(this.sector / 2)); this.combo = 1; this.chainLeft = 0; this.phaseLeft = 0; this.cooldown = 0; this.shield = this.count('shield') > 0;
    this.charge = 0; this.overdriveLeft = 0; this.grazeCooldown = 0; this.phaseHits = new Set(); this.phaseLoopDone = false; this.phaseCast = false;
    this.nextRush = 9; this.rushLeft = 0; this.nextWave = 15; this.spawnSignals = []; this.wave = 1; this.echoes = []; this.lastChance = null;
    this.guide = this.sector === 1 ? 'grow' : 'done'; this.guideHold = false;
    this.encounter = this.sector % 4 === 2 ? 'mirror' : this.sector % 4 === 3 ? 'blackout' : this.sector % 4 === 0 ? 'remixer' : 'open';
    this.mirrors = this.encounter === 'mirror' ? [{ x: 14, y: 9, slash: true }, { x: 33, y: 9, slash: false }, { x: 14, y: 21, slash: false }, { x: 33, y: 21, slash: true }] : [];
    this.history = []; this.remix = null; this.nextRemix = 7; this.blackout = false; this.blackoutWarning = false;
    this.contract = { ...CONTRACTS[(this.sector - 1) % CONTRACTS.length], progress: 0, done: false };
    this.player = Array.from({ length: 12 + this.count('capacitor') * 5 }, (_, i) => i < 10 ? { x: 9 - i, y: 15 } : { x: 0, y: 24 - i });
    // The starting tail bends along the left edge, entirely inside the arena.
    this.capacity = 12 + this.count('capacitor') * 5; this.direction = 0;
    this.walls = []; this.items = []; this.bots = []; this.gate = { x: COLS - 3, y: 15 }; this.gateOpen = false;
    if (this.sector >= 3) {
      const layout = (this.sector - 3) % 3;
      for (let i = 0; i < (layout === 1 ? 4 : 6); i++) {
        if (layout === 0) this.walls.push({ x: 23, y: 3 + i }, { x: 23, y: ROWS - 4 - i });
        if (layout === 1) this.walls.push({ x: 16 + i, y: 9 }, { x: 29 + i, y: 21 });
        if (layout === 2) this.walls.push({ x: 17, y: 4 + i }, { x: 31, y: 20 + i });
      }
    }
    const starts = [{ x: 37, y: 7, d: 2 }, { x: 34, y: 23, d: 2 }, { x: 23, y: 4, d: 1 }, { x: 42, y: 24, d: 3 }];
    const count = Math.min(4, 2 + Math.floor((this.sector - 1) / 3));
    for (let i = 0; i < count; i++) {
      const p = starts[i], warden = i === 0 && this.sector % 4 === 0;
      this.bots.push({ id: i, direction: p.d, body: [{ x: p.x, y: p.y }], length: warden ? 55 : 22 + Math.min(30, this.sector * 3), color: warden ? '#ffb85c' : ['#ff53ac', '#59c4ff', '#b78cff', '#ff9955'][i], alive: true, stun: 1.5, clock: 0, armor: warden ? 2 : 0, warden, role: ['hunter', 'weaver', 'hunter', 'weaver'][i] });
    }
    // A readable opening: the first three pickups teach growth immediately.
    for (const x of (this.sector === 1 ? [13, 17, 21, 25] : [14, 20, 27])) this.items.push({ x, y: 15, kind: 'flux' });
    for (let i = 0; i < 4; i++) this.spawnItem();
    if (this.sector === 1) Object.assign(this.bots[0], { body: [{ x: 10, y: 11 }], stun: 7 });
    this.emit('sector', { sector: this.sector });
    if (this.encounter !== 'open') this.emit('encounter', { encounter: this.encounter });
  }
  queue(direction) {
    if (this.status !== 'playing' || this.lastChance || !Number.isInteger(direction) || direction < 0 || direction > 3 || this.turns.length >= 2) return false;
    const previous = this.turns.at(-1) ?? this.direction;
    if (direction === previous || direction === (previous + 2) % 4) return false;
    this.turns.push(direction); return true;
  }
  phase() {
    if (!this.canPhase) return false;
    const cost = this.phaseCost; this.capacity = Math.max(4, this.capacity - cost); this.player.splice(Math.max(4, this.player.length - cost));
    this.phaseLeft = .72; this.cooldown = this.overdriveLeft > 0 ? 1.05 : 4.5; this.phaseHits.clear(); this.phaseLoopDone = false; this.phaseCast = true; this.emit('phase', { ...this.player[0] });
    const radius = 2 + this.count('pulse');
    for (const bot of this.bots) if (bot.alive) { bot.stun = Math.max(bot.stun, .35); bot.body = bot.body.filter((p, i) => i === 0 || distance(p, this.player[0]) > radius); }
    return true;
  }
  addCharge(amount) {
    if (this.overdriveLeft > 0) return;
    const before = this.charge; this.charge = Math.min(100, this.charge + amount);
    if (before < 100 && this.charge === 100) this.emit('charged', this.player[0]);
  }
  shed() {
    if (!this.canShed) return false;
    const body = this.player.splice(10).reverse().map(p => ({ ...p }));
    this.capacity = 10; // The discarded tail must be earned again from flux.
    const count = this.count('hydra') ? 3 : 1;
    this.echoes = Array.from({ length: count }, (_, i) => {
      const part = body.slice(Math.floor(i * body.length / count), Math.floor((i + 1) * body.length / count));
      const [a, b] = part, direction = DIRS.findIndex(([dx, dy]) => a.x - b.x === dx && a.y - b.y === dy);
      return { id: i, body: part, direction: Math.max(0, direction), length: part.length, left: 9, clock: 0, hit: new Set(), reflected: new Set(), forced: 0, color: ['#c69cff', '#91baff', '#f6a0ed'][i] };
    });
    this.guideHold = false; if (this.guide !== 'done') this.guide = 'hunt';
    this.stats.echoes++; this.emit('echo', { ...body[0], color: this.echo.color, count }); return true;
  }
  dismissGuide() { this.guideHold = false; this.guide = 'done'; }
  updateEcho(dt) {
    for (const echo of [...this.echoes]) this.moveEcho(echo, dt);
    this.echoes = this.echoes.filter(e => e.left > 0);
  }
  moveEcho(echo, dt) {
    echo.left -= dt; if (echo.left <= 0) return;
    echo.returning = !!this.count('ouroboros') && echo.left <= 3 && !this.lastChance;
    echo.clock += dt; const interval = 1 / (this.speed * (echo.returning ? 2.3 : 1.4));
    const hit = () => {
      if (echo.returning && distance(echo.body[0], this.player[0]) <= 1) {
        this.capacity = Math.min(85, this.capacity + echo.length); echo.left = 0; this.stats.returns++;
        this.emit('return', { ...this.player[0], segments: echo.length, color: '#c8ff55' }); return;
      }
      for (const bot of this.bots) if (bot.alive && !echo.hit.has(bot.id) && same(bot.body[0], echo.body[0])) {
        echo.hit.add(bot.id);
        if (bot.armor > 0) { bot.armor--; bot.stun = 1.4; bot.body = bot.body.slice(0, 3); this.emit('armor', { ...bot.body[0], armor: bot.armor, color: bot.color }); }
        else {
          this.stats.echoKills++; this.killBot(bot, true, true);
          if (this.guide !== 'done') { this.guide = 'done'; this.emit('first_hunt', { ...echo.body[0] }); }
          if (this.count('conductor')) {
            for (const other of this.bots) if (other.alive && other.body.some(p => distance(p, echo.body[0]) <= 7)) { other.electricUntil = this.time + 3; other.stun = Math.max(other.stun, 1); }
            this.emit('conduct', { ...echo.body[0], color: '#5ef8ff' });
          }
          if (this.lastChance) this.revive(echo);
        }
      }
    };
    hit();
    while (echo.clock >= interval && echo.left > 0) {
      echo.clock -= interval;
      const walls = new Set(this.walls.map(key)), targets = new Set(echo.returning ? [key(this.player[0])] : this.bots.filter(b => b.alive && !echo.hit.has(b.id)).map(b => key(b.body[0])));
      const start = echo.body[0], seen = new Set([key(start)]), queue = [{ ...start, first: null }]; let direction = null;
      if (echo.forced > 0) {
        const [dx, dy] = DIRS[echo.direction], p = { x: start.x + dx, y: start.y + dy };
        if (inside(p) && !walls.has(key(p))) direction = echo.direction;
        echo.forced--;
      }
      for (let i = 0; direction === null && i < queue.length && targets.size; i++) {
        const p = queue[i]; if (targets.has(key(p))) { direction = p.first; break; }
        for (let n = 0; n < 4; n++) {
          const d = (echo.direction + n) % 4, [dx, dy] = DIRS[d], next = { x: p.x + dx, y: p.y + dy };
          if (!inside(next) || walls.has(key(next)) || seen.has(key(next))) continue;
          seen.add(key(next)); queue.push({ ...next, first: p.first ?? d });
        }
      }
      if (direction === null) direction = [0, 1, 3, 2].map(n => (echo.direction + n) % 4).find(d => { const [dx, dy] = DIRS[d], p = { x: start.x + dx, y: start.y + dy }; return inside(p) && !walls.has(key(p)); });
      if (direction === undefined) break;
      const [dx, dy] = DIRS[direction]; echo.direction = direction; echo.body.unshift({ x: start.x + dx, y: start.y + dy }); echo.body.length = echo.length;
      const mirror = this.mirrors.find(p => same(p, echo.body[0]));
      if (mirror && !echo.returning) {
        echo.direction = (mirror.slash ? [3, 2, 1, 0] : [1, 0, 3, 2])[direction]; echo.forced = 3;
        if (!echo.reflected.has(key(mirror))) { echo.reflected.add(key(mirror)); echo.left = Math.min(12, echo.left + 1); this.stats.reflections++; this.emit('reflect', { ...mirror, color: '#e6a3ff' }); }
      }
      hit();
    }
  }
  revive(echo) {
    this.player = echo.body.slice(0, 10).map(p => ({ ...p })); this.direction = echo.direction; this.capacity = Math.max(10, this.player.length);
    // A ghost can be facing a wall when the kill lands. Point the revived
    // rider down the longest clear runway so resurrection never forces a crash.
    let runway = -1;
    for (const d of [echo.direction, (echo.direction + 1) % 4, (echo.direction + 3) % 4, (echo.direction + 2) % 4]) {
      let clear = 0; const [dx, dy] = DIRS[d];
      for (let n = 1; n <= 8; n++) { const p = { x: this.player[0].x + dx * n, y: this.player[0].y + dy * n }; if (!inside(p) || this.walls.some(w => same(w, p))) break; clear++; }
      if (clear > runway) { runway = clear; this.direction = d; }
    }
    this.turns = []; this.accumulator = 0; this.phaseLeft = 1.5; this.phaseCast = false; this.phaseHits.clear(); this.lastChance = null; this.stats.revivals++;
    echo.left = 0; this.emit('revive', { ...this.player[0], color: '#c8ff55' });
  }
  updateEncounter() {
    if (this.encounter === 'blackout') {
      const beat = this.time % 14; this.blackoutWarning = beat >= 4 && beat < 6;
      const dark = beat >= 6 && beat < 12;
      if (dark !== this.blackout) { this.blackout = dark; this.emit(dark ? 'blackout' : 'power_restored', {}); }
    }
    if (this.encounter !== 'remixer') return;
    const boss = this.bots.find(b => b.warden && b.alive);
    if (!boss) { this.remix = null; return; }
    if (this.remix && this.time >= this.remix.ends) this.remix = null;
    if (!this.remix && this.time >= this.nextRemix && this.history.length >= 6) {
      // Replay the actual recent route, translated towards the rider. The full
      // attack is marked for 2 seconds; physics never depends on music timing.
      const pattern = this.history.slice(-18), last = pattern.at(-1), head = this.player[0];
      const offset = DIRS[(this.direction + 1) % 4];
      const cells = pattern.map(p => ({ x: p.x + head.x - last.x + offset[0] * 3, y: p.y + head.y - last.y + offset[1] * 3 })).filter(p => inside(p) && !this.walls.some(w => same(w, p)));
      this.remix = { cells, fires: this.time + 2, ends: this.time + 4.5 }; this.nextRemix = this.time + 8;
      this.emit('remix', { ...boss.body[0], color: '#ffb85c' });
    }
    if (this.remix && this.time >= this.remix.fires && !this.lastChance && this.phaseLeft <= 0 && this.remix.cells.some(p => same(p, this.player[0]))) {
      if (this.shield) { this.shield = false; this.phaseLeft = .8; this.phaseCast = false; this.phaseHits.clear(); this.emit('shield', this.player[0]); }
      else this.die('remix');
    }
  }
  overdrive() {
    if (!this.canOverdrive) return false;
    this.charge = 0; this.overdriveLeft = 7; this.cooldown = 0; this.stats.overdrives++;
    this.emit('overdrive', { ...this.player[0], color: '#5ef8ff' }); return true;
  }
  contractProgress(id, value = 1) {
    const c = this.contract; if (c.id !== id || c.done) return;
    c.progress = Math.min(c.goal, id === 'combo' ? Math.max(c.progress, value) : c.progress + value);
    if (c.progress < c.goal) return;
    c.done = true; this.stats.contracts++; this.shield = true; this.addCharge(25);
    this.emit('contract', { ...this.player[0], id, color: '#78f5d0' });
  }
  checkGate() {
    if (!this.gateOpen && this.flux >= this.target && !this.bots.some(b => b.alive && b.warden)) { this.gateOpen = true; this.emit('gate', this.gate); }
  }
  // Closing a phased loop harvests its interior. Boundary cells are included;
  // open, disconnected or degenerate trails cannot claim arbitrary territory.
  captureLoop(next, index) {
    const path = this.player.slice(0, index + 1);
    if (index < 7 || this.phaseLoopDone || !this.phaseCast || this.phaseLeft <= 0 || !same(next, path.at(-1)) || distance(next, path[0]) !== 1 || path.some((p, i) => i && distance(p, path[i - 1]) !== 1)) return false;
    const boundary = new Set(path.map(key)), cells = [];
    for (let y = Math.min(...path.map(p => p.y)); y <= Math.max(...path.map(p => p.y)); y++) for (let x = Math.min(...path.map(p => p.x)); x <= Math.max(...path.map(p => p.x)); x++) {
      let enclosed = false;
      for (let i = 0, j = path.length - 1; i < path.length; j = i++) {
        const a = path[i], b = path[j];
        if ((a.y > y) !== (b.y > y) && x < (b.x - a.x) * (y - a.y) / (b.y - a.y) + a.x) enclosed = !enclosed;
      }
      if (enclosed && !boundary.has(key({ x, y }))) cells.push({ x, y });
    }
    if (!cells.length) return false;
    this.phaseLoopDone = true; const area = new Set([...cells, ...path].map(key)); this.stats.loops++;
    for (const item of [...this.items]) if (area.has(key(item))) this.collect(item);
    for (const bot of this.bots) if (bot.alive && area.has(key(bot.body[0]))) this.killBot(bot, true);
    this.addCharge(35); this.contractProgress('loop');
    this.emit('loop', { ...next, cells, color: '#5ef8ff' }); return true;
  }
  beginRush() {
    this.rushLeft = 9; this.nextRush = this.time + 24;
    const occupied = this.occupied(), horizontal = this.rng() > .5;
    const origin = { x: 6 + Math.floor(this.rng() * 30), y: 5 + Math.floor(this.rng() * 16) };
    for (let i = 0; i < 7; i++) {
      const p = { x: origin.x + (horizontal ? i : 0), y: origin.y + (horizontal ? 0 : i) };
      if (!occupied.has(key(p)) && !this.items.some(item => same(item, p)) && !same(this.gate, p)) this.items.push({ ...p, kind: 'rush', expires: this.time + 9 });
    }
    this.emit('rush', { ...origin, color: '#ffcd66' });
  }
  reinforcements(dt) {
    for (const signal of [...this.spawnSignals]) {
      signal.left -= dt; if (signal.left > 0) continue;
      this.spawnSignals.splice(this.spawnSignals.indexOf(signal), 1);
      const bot = this.bots.find(b => b.id === signal.botId);
      const blocked = this.occupied();
      // A warning never materializes underneath a rider. Unsafe spawns cancel.
      if (!bot || bot.alive || distance(signal, this.player[0]) < 6 || blocked.has(key(signal))) continue;
      Object.assign(bot, { body: [{ x: signal.x, y: signal.y }], alive: true, stun: .6, clock: 0, electricUntil: 0, direction: signal.x > COLS / 2 ? 2 : 0 });
    }
    if (this.time < this.nextWave || this.gateOpen) return;
    this.nextWave = this.time + 12;
    const bot = this.bots.find(b => !b.alive && !b.warden && !this.spawnSignals.some(s => s.botId === b.id));
    if (!bot) return;
    const corners = [{ x: 5, y: 5 }, { x: 42, y: 24 }, { x: 42, y: 5 }, { x: 5, y: 24 }];
    corners.sort((a, b) => distance(b, this.player[0]) - distance(a, this.player[0]));
    this.spawnSignals.push({ ...corners[0], botId: bot.id, color: bot.color, left: 2.5 }); this.wave++;
    this.emit('wave', { wave: this.wave });
  }
  addScore(value) { this.score = Math.min(10_000_000, this.score + Math.max(0, Math.round(value))); }
  spawnItem(kind = 'flux', around = null) {
    const blocked = new Set([...this.player, ...this.walls, ...this.items, this.gate, ...this.bots.flatMap(b => b.alive ? b.body : [])].map(key));
    for (let i = 0; i < 250; i++) {
      const p = around && i < 25 ? { x: around.x + Math.floor(this.rng() * 7) - 3, y: around.y + Math.floor(this.rng() * 7) - 3 } : { x: 2 + Math.floor(this.rng() * (COLS - 4)), y: 2 + Math.floor(this.rng() * (ROWS - 4)) };
      if (inside(p) && !blocked.has(key(p))) { this.items.push({ ...p, kind }); return true; }
    }
    return false;
  }
  update(dt) {
    if (this.status !== 'playing' || !Number.isFinite(dt) || dt <= 0) return;
    if (this.guideHold) return;
    dt = Math.min(dt, .05); this.time += dt; this.cooldown = Math.max(0, this.cooldown - dt); this.phaseLeft = Math.max(0, this.phaseLeft - dt);
    if (!this.phaseLeft) this.phaseCast = false;
    this.overdriveLeft = Math.max(0, this.overdriveLeft - dt); this.grazeCooldown = Math.max(0, this.grazeCooldown - dt); this.rushLeft = Math.max(0, this.rushLeft - dt);
    this.items = this.items.filter(item => !item.expires || item.expires > this.time);
    if (this.time >= this.nextRush) this.beginRush();
    this.reinforcements(dt);
    this.chainLeft = Math.max(0, this.chainLeft - dt); if (!this.chainLeft) this.combo = 1;
    this.updateEncounter();
    if (this.status !== 'playing') return;
    if (this.lastChance) {
      this.lastChance.left = Math.max(0, this.lastChance.left - dt);
      if (this.lastChance.left <= 0) { this.finishDeath(this.lastChance.reason); return; }
      this.updateEcho(dt); return;
    }
    this.accumulator += dt;
    const period = 1 / (this.speed * (this.phaseLeft > 0 ? 1.55 : 1));
    while (this.accumulator >= period && this.status === 'playing' && !this.lastChance && !this.guideHold) { this.accumulator -= period; this.step(); }
    if (this.status !== 'playing' || this.lastChance || this.guideHold) return;
    for (const bot of this.bots) {
      if (!bot.alive) continue;
      if (bot.stun > 0) { bot.stun -= dt; continue; }
      bot.clock += dt; const interval = 1 / (this.speed * (.72 + bot.id * .025) * (this.overdriveLeft > 0 ? .55 : 1));
      if (bot.clock >= interval) { bot.clock -= interval; this.moveBot(bot); }
    }
    this.updateEcho(dt);
  }
  step() {
    if (this.status !== 'playing' || this.lastChance || this.guideHold) return;
    if (this.turns.length) this.direction = this.turns.shift();
    const [dx, dy] = DIRS[this.direction], head = this.player[0], next = { x: head.x + dx, y: head.y + dy };
    if (!inside(next) || this.walls.some(p => same(p, next))) { this.die('wall'); return; }
    // The tail tip moves away on this tick unless still growing.
    const own = this.player.slice(0, this.player.length >= this.capacity ? -1 : undefined);
    const loopIndex = own.findIndex(p => same(p, next));
    const attack = this.remix && this.time >= this.remix.fires && this.remix.cells.some(p => same(p, next));
    const collided = attack || own.some(p => same(p, next)) || this.bots.some(b => b.alive && !(b.electricUntil > this.time) && b.body.some(p => same(p, next)));
    if (collided && this.phaseLeft <= 0) {
      if (this.shield) { this.shield = false; this.phaseLeft = .8; this.phaseCast = false; this.phaseHits.clear(); this.emit('shield', next); }
      else { this.die(attack ? 'remix' : 'trail'); return; }
    }
    if (loopIndex >= 7 && this.phaseLeft > 0 && this.phaseCast) this.captureLoop(next, loopIndex);
    this.history.push({ ...next }); if (this.history.length > 18) this.history.shift();
    this.player.unshift(next); while (this.player.length > this.capacity) this.player.pop();
    if (this.phaseLeft > 0) {
      const radius = this.count('pulse');
      for (const bot of this.bots) if (bot.alive) {
        if (same(bot.body[0], next)) {
          if (bot.armor > 0) {
            if (!this.phaseHits.has(bot.id)) { this.phaseHits.add(bot.id); bot.armor--; bot.stun = 1.4; bot.body = bot.body.slice(0, 3); this.emit('armor', { ...next, armor: bot.armor, color: bot.color }); }
          } else if (!this.phaseHits.has(bot.id)) this.killBot(bot, true);
        }
        else bot.body = bot.body.filter((p, i) => i === 0 || distance(p, next) > radius);
      }
    }
    if (this.phaseLeft <= 0 && this.grazeCooldown <= 0 && this.bots.some(b => b.alive && b.body.some(p => distance(p, next) === 1))) {
      this.grazeCooldown = 1.2; this.stats.closeCalls++; this.addCharge(7); this.emit('graze', { ...next, color: '#a9edff' });
    }
    const reach = this.count('magnet') + (this.overdriveLeft > 0 ? 1 : 0);
    for (const item of [...this.items]) if (distance(item, next) <= reach) this.collect(item);
    if (this.guide === 'grow' && this.canShed) { this.guide = 'shed'; this.guideHold = true; this.emit('guide_ready', next); }
    if (this.guide === 'hunt' && this.time > 20) this.guide = 'done';
    if (this.gateOpen && distance(next, this.gate) <= 1) this.completeSector();
  }
  collect(item) {
    const index = this.items.indexOf(item); if (index < 0) return;
    this.items.splice(index, 1);
    if (item.kind === 'shield') { this.shield = true; this.emit('powerup', item); return; }
    this.combo = this.chainLeft > 0 ? Math.min(8, this.combo + 1) : 1;
    this.chainLeft = 5 + this.count('resonance') * 3; this.flux++; this.totalFlux++;
    this.capacity = Math.min(85, this.capacity + 2); this.addScore(100 * this.combo);
    this.stats.bestCombo = Math.max(this.stats.bestCombo, this.combo); this.addCharge(10 + this.combo);
    this.contractProgress('combo', this.combo); if (item.kind === 'rush') this.contractProgress('rush');
    this.emit('pickup', { ...item, combo: this.combo, points: 100 * this.combo });
    if (item.kind !== 'rush') this.spawnItem();
    this.checkGate();
  }
  occupied(except = null) {
    return new Set([...this.walls, ...this.player, ...this.bots.filter(b => b.alive && b !== except).flatMap(b => b.body), ...(except?.body.slice(0, -1) ?? [])].map(key));
  }
  // Flood-fill prevents rivals from blindly circling into their own tails.
  room(p, blocked, limit = 65) {
    if (!inside(p) || blocked.has(key(p))) return 0;
    const seen = new Set([key(p)]), queue = [p];
    for (let i = 0; i < queue.length && seen.size < limit; i++) for (const [dx, dy] of DIRS) {
      const n = { x: queue[i].x + dx, y: queue[i].y + dy }, k = key(n);
      if (inside(n) && !seen.has(k) && !blocked.has(k)) { seen.add(k); queue.push(n); }
    }
    return seen.size;
  }
  chooseBotDirection(bot) {
    const blocked = this.occupied(bot), head = bot.body[0];
    const [dx, dy] = DIRS[this.direction], target = bot.role === 'hunter' ? { x: this.player[0].x + dx * 3, y: this.player[0].y + dy * 3 } : this.items.reduce((a, b) => distance(head, a) < distance(head, b) ? a : b, this.player[0]);
    let best = -Infinity, choice = bot.direction;
    for (let d = 0; d < 4; d++) {
      if (d === (bot.direction + 2) % 4) continue;
      const p = { x: head.x + DIRS[d][0], y: head.y + DIRS[d][1] }, room = this.room(p, blocked);
      if (!room) continue;
      const chase = this.sector > 1 ? -distance(p, target) * (bot.warden ? .5 : .25) : 0;
      const score = room + chase + (d === bot.direction ? 2 : 0) + this.rng() * 4;
      if (score > best) { best = score; choice = d; }
    }
    return choice;
  }
  moveBot(bot) {
    bot.direction = this.chooseBotDirection(bot);
    const head = bot.body[0], [dx, dy] = DIRS[bot.direction], next = { x: head.x + dx, y: head.y + dy };
    if (!inside(next) || this.occupied(bot).has(key(next))) { this.killBot(bot, this.player.some(p => same(p, next))); return; }
    bot.body.unshift(next); while (bot.body.length > bot.length) bot.body.pop();
  }
  killBot(bot, trapped, ghost = false) {
    if (!bot.alive) return;
    bot.alive = false; this.kills++; this.addScore((trapped ? 600 : 200) * this.combo);
    this.addCharge(trapped ? 25 : 10); if (trapped) this.contractProgress('hunt');
    this.emit('kill', { ...bot.body[0], color: ghost ? '#c69cff' : bot.color, trapped, ghost, warden: bot.warden, points: (trapped ? 600 : 200) * this.combo });
    for (let i = 0; i < 3; i++) this.spawnItem('flux', bot.body[0]);
    if (!this.shield && this.rng() > .5) this.spawnItem('shield', bot.body[0]);
    this.checkGate();
  }
  completeSector() {
    if (this.status !== 'playing') return;
    this.cleared = this.sector; this.addScore(1000 + Math.max(0, 1200 - Math.floor(this.time * 15)));
    this.status = this.mode === 'circuit' && this.sector === 8 ? 'won' : 'upgrade';
    this.choices = [...UPGRADES].filter(u => this.count(u.id) < (u.id === 'shield' || EVOLUTIONS.includes(u.id) ? 1 : 2)); // Selection below uses the seeded RNG.
    for (let i = this.choices.length - 1; i > 0; i--) { const j = Math.floor(this.rng() * (i + 1)); [this.choices[i], this.choices[j]] = [this.choices[j], this.choices[i]]; }
    const evolution = this.choices.find(u => EVOLUTIONS.includes(u.id));
    this.choices = this.choices.slice(0, 3);
    if (evolution && !this.choices.some(u => EVOLUTIONS.includes(u.id))) this.choices[2] = evolution;
    if (!this.choices.length) this.choices = [{ id: 'recharge', name: 'Keep the signal alive', tag: 'FULL RECHARGE', text: 'All systems tuned. Continue to the next sector.', icon: '↗' }];
    this.emit('clear', { sector: this.sector });
  }
  choose(id) {
    if (this.status !== 'upgrade' || !this.choices.some(u => u.id === id)) return false;
    if (id !== 'recharge') this.upgrades.push(id);
    this.sector = Math.min(99, this.sector + 1); this.startSector(); return true;
  }
  die(reason) {
    if (this.status !== 'playing' || this.lastChance) return;
    if (this.count('second-life') && !this.secondLifeUsed && this.echoes.some(e => e.left > 0)) {
      this.secondLifeUsed = true; this.lastChance = { left: 2, reason }; this.turns = [];
      this.emit('last_chance', { ...this.player[0], color: '#c69cff' }); return;
    }
    this.finishDeath(reason);
  }
  finishDeath(reason) { this.lastChance = null; this.status = 'dead'; this.reason = reason; this.emit('death', { ...this.player[0], reason }); }
}
