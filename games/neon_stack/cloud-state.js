import {TURN_FIELDS} from './game.js';
import {neonStack} from './save-contract.js';
const {validState,validRun,emptyState,modes}=neonStack;
export {validState,emptyState};

function encodeTurn(game) {
  if(!game)return null;
  const run={version:game.mode==='journey'?4:2};
  for(const key of TURN_FIELDS)if(key!=='journey'||game.mode==='journey')run[key]=structuredClone(game[key]);
  // String rows keep the wire format compatible with Firestore.
  run.board=game.board.map(row=>row.map(cell=>cell??'.').join(''));
  if(run.active)run.active.matrix=game.active.matrix.map(row=>row.join(''));
  if(run.status==='playing')run.status='paused';
  return run;
}
function decodeTurn(run) {
  if(!run)return null;
  const result=structuredClone(run);delete result.version;
  result.board=run.board.map(row=>[...row].map(cell=>cell==='.'?null:cell));
  if(result.active)result.active.matrix=run.active.matrix.map(row=>[...row].map(Number));
  result.journey??=null;
  return result;
}
export function captureRun(game) {
  if(game.status==='idle')return null;
  const run={...encodeTurn(game),version:5,undoCooldown:game.undoCooldown,slowCooldown:game.slowCooldown,bulletTime:game.bulletTime,turnStart:encodeTurn(game.turnStart),undoTurn:encodeTurn(game.undoTurn)};
  if(!validRun(run))throw new Error('The board is not at a valid checkpoint.');
  return run;
}
export function restoreRun(game,run) {
  if(!validRun(run))throw new Error('Unsupported board checkpoint.');
  const listener=game.onEvent;
  game.onEvent=()=>{};
  try {
    game.reset(run?.mode??'journey');
    if(run){Object.assign(game,decodeTurn(run));game.turnStart=decodeTurn(run.turnStart);game.undoTurn=decodeTurn(run.undoTurn);}
    else game.status='idle';
    if(run?.version===3)game.journey.entryStage=1;
    // Legacy boards start with ready abilities and no fabricated undo history.
    // New boards preserve slow motion and cooldowns, and always resume paused.
    game.bulletTime=run?.version===5?run.bulletTime:false;
  }finally{game.onEvent=listener;}
}
export function normalizeBests(value) {
  return Object.fromEntries(modes.map(mode=>[mode,Number.isSafeInteger(value?.[mode])&&value[mode]>=0&&value[mode]<=1_000_000_000?value[mode]:0]));
}
export const adapter={
  schemaVersion:1,validate:validState,fresh:emptyState,
  hasProgress:s=>s.run!==null||Object.values(s.bests).some(n=>n>0),
  summarize:s=>`${s.run?`${s.run.mode==='journey'?`Journey level ${s.run.journey.stage}${s.run.journey.completed?' · mission complete':''}`:s.run.mode} · ${s.run.score.toLocaleString()} points · ${s.run.lines} lines`:'No run in progress'}; best ${Math.max(...Object.values(s.bests)).toLocaleString()}`,
  mergeRecords(chosen,other){const result=structuredClone(chosen);for(const mode of modes)result.bests[mode]=Math.max(chosen.bests[mode]??0,other.bests[mode]??0);return result;},
};
