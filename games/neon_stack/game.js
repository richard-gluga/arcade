import {createJourney,journeyComplete} from './levels.js';
export const COLS = 10;
export const ROWS = 20;
const CONTROLLED_DROP_ROWS = 3;
const BULLET_TIME_INTERVAL = 1200;
const BULLET_TIME_LOCK_DELAY = 1500;
export const ABILITY_COOLDOWN = 3;
export const TURN_FIELDS = ['mode','status','board','queue','held','canHold','active','score','lines','level','elapsed','combo','backToBack','gravityClock','lockClock','lockResets','clearClock','clearing','boost','journey'];
export const BOOST_DURATION = {2: 10000, 3: 20000, 4: 30000};
export const COLORS = { I: '#58ddea', O: '#ebce66', T: '#b08aec', S: '#91dea0', Z: '#f07b91', J: '#749aef', L: '#efa66b' };
export const SHAPES = {
  I: [[0,0,0,0],[1,1,1,1],[0,0,0,0],[0,0,0,0]],
  O: [[1,1],[1,1]],
  T: [[0,1,0],[1,1,1],[0,0,0]],
  S: [[0,1,1],[1,1,0],[0,0,0]],
  Z: [[1,1,0],[0,1,1],[0,0,0]],
  J: [[1,0,0],[1,1,1],[0,0,0]],
  L: [[0,0,1],[1,1,1],[0,0,0]]
};
const JLSTZ_KICKS = {
  '0>1': [[0,0],[-1,0],[-1,-1],[0,2],[-1,2]], '1>0': [[0,0],[1,0],[1,1],[0,-2],[1,-2]],
  '1>2': [[0,0],[1,0],[1,1],[0,-2],[1,-2]], '2>1': [[0,0],[-1,0],[-1,-1],[0,2],[-1,2]],
  '2>3': [[0,0],[1,0],[1,-1],[0,2],[1,2]], '3>2': [[0,0],[-1,0],[-1,1],[0,-2],[-1,-2]],
  '3>0': [[0,0],[-1,0],[-1,1],[0,-2],[-1,-2]], '0>3': [[0,0],[1,0],[1,-1],[0,2],[1,2]]
};
const I_KICKS = {
  '0>1': [[0,0],[-2,0],[1,0],[-2,1],[1,-2]], '1>0': [[0,0],[2,0],[-1,0],[2,-1],[-1,2]],
  '1>2': [[0,0],[-1,0],[2,0],[-1,-2],[2,1]], '2>1': [[0,0],[1,0],[-2,0],[1,2],[-2,-1]],
  '2>3': [[0,0],[2,0],[-1,0],[2,-1],[-1,2]], '3>2': [[0,0],[-2,0],[1,0],[-2,1],[1,-2]],
  '3>0': [[0,0],[1,0],[-2,0],[1,2],[-2,-1]], '0>3': [[0,0],[-1,0],[2,0],[-1,-2],[2,1]]
};
export class Game {
  constructor(onEvent = () => {}, random = Math.random) {
    this.onEvent = onEvent; this.random = random; this.mode = 'marathon'; this.reset(); this.status = 'idle';
  }
  reset(mode = this.mode, stage = 1) {
    if(mode === 'journey' && (!Number.isInteger(stage) || stage < 1 || stage > 3))return false;
    this.mode = mode; this.score = 0; this.lines = 0; this.level = 1; this.elapsed = 0;
    this.undoCooldown = 0; this.slowCooldown = 0;
    this.journey = mode === 'journey' ? createJourney(stage,0,0,stage) : null;
    this.prepareBoard(); this.onEvent({type: 'start'});
  }
  prepareBoard() {
    this.turnStart = null; this.undoTurn = null;
    this.board = Array.from({length: ROWS}, () => Array(COLS).fill(null));
    this.queue = []; this.held = null; this.canHold = true; this.active = null;
    this.combo = -1; this.backToBack = false; this.boost = {multiplier: 1, remainingMs: 0};
    this.gravityClock = 0; this.bulletTime = false; this.lockClock = 0; this.lockResets = 0; this.clearClock = 0; this.clearing = []; this.status = 'playing';
    this.fillQueue(); this.spawn();
  }
  nextPiece() {
    const completed = this.journey && !this.journey.completed && journeyComplete(this);
    if(completed)this.journey.completed = true;
    this.spawn();
    if(completed){
      this.status = 'cleared';
      this.onEvent({type:'level-complete',stage:this.journey.stage,score:this.score-this.journey.startScore});
    }
  }
  keepPlaying() {
    if(this.status !== 'cleared' || !this.journey?.completed || !this.active)return false;
    this.journey.extended = true; this.status = 'playing';
    this.onEvent({type:'level-continue',stage:this.journey.stage});return true;
  }
  advanceLevel() {
    if(!this.journey?.completed || this.journey.stage >= 3 || !['playing','paused','cleared'].includes(this.status))return false;
    this.journey = createJourney(this.journey.stage+1,this.score,this.lines,this.journey.entryStage);
    this.prepareBoard();this.onEvent({type:'level-start',stage:this.journey.stage});return true;
  }
  retryLevel() {
    if(this.mode !== 'journey' || this.status !== 'over')return false;
    this.score = this.journey.startScore; this.lines = this.journey.startLines;this.level = Math.floor(this.lines/10)+1;
    this.journey = createJourney(this.journey.stage,this.score,this.lines,this.journey.entryStage);
    this.prepareBoard();this.onEvent({type:'level-retry',stage:this.journey.stage});return true;
  }
  finishJourney() {
    if(this.journey?.stage !== 3 || !this.journey.completed || !['playing','paused','cleared'].includes(this.status))return false;
    this.finish(true);return true;
  }
  fillQueue() {
    while(this.queue.length < 7) {
      const bag = Object.keys(SHAPES);
      for(let i = bag.length - 1; i > 0; i--) { const j = Math.floor(this.random() * (i + 1)); [bag[i],bag[j]] = [bag[j],bag[i]]; }
      this.queue.push(...bag);
    }
  }
  spawn(type = null) {
    const kind = type ?? this.queue.shift(); this.fillQueue();
    this.active = {type: kind, matrix: SHAPES[kind].map(row => [...row]), x: kind === 'O' ? 4 : 3, y: kind === 'I' ? -1 : 0, rotation: 0};
    this.gravityClock = 0; this.bulletTime = false; this.lockClock = 0; this.lockResets = 0;
    if(this.collides(this.active)) this.finish(false);
  }
  collides(piece, dx = 0, dy = 0, matrix = piece.matrix) {
    return matrix.some((row,y) => row.some((cell,x) => cell && (piece.x+x+dx < 0 || piece.x+x+dx >= COLS || piece.y+y+dy >= ROWS || (piece.y+y+dy >= 0 && this.board[piece.y+y+dy][piece.x+x+dx]))));
  }
  isPlayable() { return this.status === 'playing' && this.active && !this.clearing.length; }
  rememberTurn() {
    if(!this.turnStart && this.isPlayable())this.turnStart = Object.fromEntries(TURN_FIELDS.map(key=>[key,structuredClone(this[key])]));
  }
  get canUndo() { return Boolean(this.undoTurn && this.undoCooldown === 0 && ['playing','paused','cleared','over'].includes(this.status)); }
  undo() {
    if(!this.canUndo)return false;
    const paused = this.status === 'paused', elapsed = this.elapsed;
    const spent = Math.max(0,elapsed-this.undoTurn.elapsed);
    // Cooldowns and the run clock are never rewound. Only one placement is
    // retained, including the hold and queue from the start of that turn.
    for(const key of TURN_FIELDS)if(key !== 'elapsed')this[key] = structuredClone(this.undoTurn[key]);
    this.elapsed = elapsed; this.status = paused ? 'paused' : 'playing';
    this.boost.remainingMs = Math.max(0,this.boost.remainingMs-spent);
    if(!this.boost.remainingMs)this.boost.multiplier = 1;
    this.bulletTime = false; this.gravityClock = 0; this.lockClock = 0; this.lockResets = 0;
    this.undoTurn = null; this.turnStart = null; this.undoCooldown = ABILITY_COOLDOWN;
    this.onEvent({type:'undo'});return true;
  }
  isGrounded() { return this.active && this.collides(this.active, 0, 1); }
  resetLock(wasGrounded) { if(wasGrounded && this.lockResets < 15) { this.lockClock = 0; this.lockResets++; } }
  move(dx, dy = 0, soft = false) {
    if(!this.isPlayable() || this.collides(this.active, dx, dy)) return false;
    this.rememberTurn();
    const grounded = this.isGrounded(); this.active.x += dx; this.active.y += dy;
    if(dx) this.resetLock(grounded);
    if(dy > 0) { this.lockClock = 0; if(soft) this.score += dy; }
    if(dx || soft) this.onEvent({type: 'move', soft}); return true;
  }
  rotate(direction = 1) {
    if(!this.isPlayable() || this.active.type === 'O') return false;
    this.rememberTurn();
    const p = this.active, n = p.matrix.length, next = (p.rotation + direction + 4) % 4;
    const matrix = Array.from({length:n}, (_,y) => Array.from({length:n}, (_,x) => direction === 1 ? p.matrix[n-1-x][y] : p.matrix[x][n-1-y]));
    const kicks = (p.type === 'I' ? I_KICKS : JLSTZ_KICKS)[`${p.rotation}>${next}`];
    const grounded = this.isGrounded();
    for(const [dx,dy] of kicks) if(!this.collides(p,dx,dy,matrix)) {
      p.x += dx; p.y += dy; p.matrix = matrix; p.rotation = next; this.resetLock(grounded); this.onEvent({type:'rotate'}); return true;
    }
    return false;
  }
  ghostY() { if(!this.active) return 0; let offset = 0; while(!this.collides(this.active,0,offset+1)) offset++; return this.active.y + offset; }
  controlledDrop() {
    if(!this.isPlayable()) return false;
    if(this.bulletTime) {
      if(!this.move(0,1,true))return false;
      // Each tap gets exactly one row and a fresh slow-fall interval. A
      // blocked tap leaves the landing timer alone instead of delaying lock.
      this.gravityClock = 0; return true;
    }
    // Down remains useful as a precise one-row soft drop while recharging.
    if(this.slowCooldown > 0){
      if(!this.move(0,1,true))return false;
      this.gravityClock = 0;return true;
    }
    this.rememberTurn(); this.slowCooldown = ABILITY_COOLDOWN;
    const distance = Math.max(0,this.ghostY()-this.active.y-CONTROLLED_DROP_ROWS);
    // Stay in slow motion for this piece, including after release or moving
    // over a deeper gap. Further presses advance only one row at a time.
    this.bulletTime = true; this.gravityClock = 0; this.lockClock = 0;
    if(distance) this.move(0,distance,true);
    this.onEvent({type:'bullet-time'}); return true;
  }
  hardDrop() {
    if(!this.isPlayable()) return;
    this.rememberTurn();
    const from = this.active.y, target = this.ghostY(); this.score += Math.max(0,target-from)*2; this.active.y = target;
    this.onEvent({type:'drop',piece:{...this.active},from}); this.lock();
  }
  hold() {
    if(!this.isPlayable() || !this.canHold) return false;
    this.rememberTurn();
    const type = this.active.type, held = this.held; this.held = type; this.spawn(held); this.canHold = false;
    this.onEvent({type:'hold'}); return true;
  }
  lock() {
    if(!this.isPlayable()) return;
    this.rememberTurn(); this.undoTurn = this.turnStart; this.turnStart = null;
    this.undoCooldown = Math.max(0,this.undoCooldown-1);
    this.slowCooldown = Math.max(0,this.slowCooldown-1);
    this.bulletTime = false;
    const p = this.active;
    let aboveTop = false;
    p.matrix.forEach((row,y) => row.forEach((cell,x) => { if(cell) { if(p.y+y < 0) aboveTop = true; else this.board[p.y+y][p.x+x] = p.type; } }));
    this.onEvent({type:'lock',piece:{...p}}); this.active = null;
    if(aboveTop) { this.finish(false); return; }
    this.clearing = this.board.flatMap((row,i) => row.every(Boolean) ? [i] : []);
    this.canHold = true;
    if(this.clearing.length) {
      this.clearClock = 0; this.combo++;
      const count = this.clearing.length, b2b = count === 4 && this.backToBack;
      const basePoints = Math.floor([0,100,300,500,800][count] * this.level * (b2b ? 1.5 : 1)) + Math.max(0,this.combo) * 50 * this.level;
      // A clear spends the existing boost, then earns a boost for future clears.
      const multiplier = this.boost.multiplier, points = basePoints * multiplier;
      const boostEarned = count >= 2 && count >= multiplier;
      if(boostEarned)this.boost = {multiplier: count, remainingMs: BOOST_DURATION[count]};
      this.score += points; this.lines += count; this.backToBack = count === 4;
      if(this.journey){if(count>=2)this.journey.multiClears++;if(count===4)this.journey.tetrises++;}
      this.onEvent({type:'clear',rows:[...this.clearing],count,points,basePoints,multiplier,boostEarned,boost:{...this.boost},combo:this.combo,backToBack:b2b});
    } else { this.combo = -1; this.nextPiece(); }
  }
  finishClear() {
    this.board = this.board.filter((_,i) => !this.clearing.includes(i));
    while(this.board.length < ROWS) this.board.unshift(Array(COLS).fill(null));
    this.clearing = []; const level = Math.floor(this.lines/10)+1;
    if(level > this.level) { this.level = level; this.onEvent({type:'level',level}); }
    if(this.mode === 'sprint' && this.lines >= 40) { this.finish(true); return; }
    this.nextPiece();
  }
  tick(dt) {
    if(this.status !== 'playing') return;
    if(!Number.isFinite(dt) || dt < 0)return;
    this.rememberTurn();
    if(this.boost.remainingMs > 0){
      this.boost.remainingMs = Math.max(0,this.boost.remainingMs-dt);
      if(this.boost.remainingMs === 0)this.boost.multiplier = 1;
    }
    this.elapsed += dt;
    if(this.mode === 'ultra' && this.elapsed >= 120000) { this.elapsed = 120000; this.finish(true); return; }
    if(this.clearing.length) { this.clearClock += dt; if(this.clearClock >= 260) this.finishClear(); return; }
    if(!this.active) return;
    const interval = this.bulletTime ? BULLET_TIME_INTERVAL : this.gravityInterval;
    if(this.isGrounded()) { this.gravityClock = 0; this.lockClock += dt; }
    else {
      this.lockClock = 0; this.gravityClock += dt;
      while(this.gravityClock >= interval) {
        this.gravityClock -= interval; this.move(0,1,this.bulletTime);
        // Only time spent touching the stack counts toward the lock delay.
        if(this.isGrounded()) { this.lockClock = this.gravityClock; this.gravityClock = 0; break; }
      }
    }
    if(this.isGrounded() && this.lockClock >= (this.bulletTime ? BULLET_TIME_LOCK_DELAY : 500)) this.lock();
  }
  get gravityInterval() { return Math.max(65, 900 * Math.pow(.79,this.level-1)); }
  pause() { if(this.status === 'playing') { this.status = 'paused'; this.onEvent({type:'pause'}); } }
  resume() { if(this.status === 'paused') { this.status = 'playing'; this.onEvent({type:'resume'}); } }
  finish(won) {
    if(['over','won'].includes(this.status)||this.status==='cleared'&&!this.active&&!won)return;
    this.bulletTime = false;
    // Topping out after a completed mission never removes the next-level choice.
    if(!won&&this.journey?.completed){this.status='cleared';this.active=null;this.clearing=[];this.onEvent({type:'bonus-end',stage:this.journey.stage});return;}
    this.status = won ? 'won' : 'over'; this.onEvent({type:'end',won,score:this.score,lines:this.lines,elapsed:this.elapsed});
  }
  snapshot() { return {status:this.status,mode:this.mode,score:this.score,lines:this.lines,level:this.level,elapsedMs:Math.round(this.elapsed),boost:{...this.boost},journey:this.journey?{...this.journey}:null,held:this.held,next:this.queue.slice(0,3)}; }
}
