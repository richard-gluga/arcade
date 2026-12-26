import {Chess} from './vendor/chess.js';
import {resultOf,DIFFICULTIES} from './catalog.js';
import {emptyState,validState} from './progress.js';
export const freshState=emptyState;
export function restoreMatch(value){
 const state=structuredClone(value??freshState()),chess=new Chess();
 if(!validState(state))throw Error('Unsupported chess checkpoint.');
 for(const uci of state.moves){
  if(chess.isGameOver())throw Error('This history continues after the match ended.');
  const move=chess.move({from:uci.slice(0,2),to:uci.slice(2,4),promotion:uci[4]});
  if(uciOf(move)!==uci)throw Error('The recorded promotion does not match the move.');
 }
 const actual=resultOf(chess)||(state.moves.length===512?{winner:null,reason:'move-limit'}:null);
 if(state.result?.reason==='resigned'){
  const loser=state.mode==='solo'?state.human:chess.turn();
  if(actual||state.result.winner===loser)throw Error('The resignation does not match this game.');
 }else if(actual?.winner!==state.result?.winner||actual?.reason!==state.result?.reason){
  throw Error('The saved result does not match the legal move history.');
 }
 return{state,chess};
}
export const boardOf=chess=>chess.board().flat().filter(Boolean);
export const uciOf=move=>move.from+move.to+(move.promotion||'');
export function newMatch(previous,{mode='solo',difficulty='warden',human='w'}={}){if(!['solo','local'].includes(mode)||!DIFFICULTIES[difficulty]||!['w','b'].includes(human))throw Error('Invalid match settings.');return restoreMatch({...freshState(),started:true,mode,difficulty,human,records:{...previous.records}});}
export function settleResult(state,chess,forced=null){if(state.result)return state.result;const result=forced||resultOf(chess)||(state.moves.length>=512?{winner:null,reason:'move-limit'}:null);if(!result)return null;state.result=result;if(state.mode==='solo'&&result.winner===state.human&&!state.assisted){state.records.wins=Math.min(1000000,state.records.wins+1);if(state.difficulty==='sage')state.records.sageWins=Math.min(1000000,state.records.sageWins+1);}return result;}
export function undoTurn(state,chess){if(!state.moves.length||state.result)return false;chess.undo();state.moves.pop();if(state.mode==='solo'&&chess.turn()!==state.human&&state.moves.length){chess.undo();state.moves.pop();}state.assisted=true;return true;}
