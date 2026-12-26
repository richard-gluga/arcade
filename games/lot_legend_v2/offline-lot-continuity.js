// Server-owned pacing and spoken/unspoken context. No model controls these limits.
export const PACING=Object.freeze({stalls:2,stageTurns:4,encounterTurns:24,staffTurns:4,recentChoices:12});
const goals={greet:'Establish rapport, then choose a vehicle.',car:'Choose a suitable available vehicle.',pitch:'Explain this vehicle’s fit, then address objections.',objection:'Address the outstanding concern, then decide on extras.',drive:'Complete the next stop of the three-stop test drive.',manager:'Finish the bounded manager negotiation and bank the outcome.',extras:'Decide on extras or decline them, then discuss closing.',close:'Resolve any unsupported promise and decide: sale attempt or follow-up.',return:'Address this complaint and finish the encounter.',result:'Acknowledge the actual outcome and end this encounter.'};
export function directTurn(frame,{memory={},conversation=null,selected=null,conversationId}){
  const stage=frame.transition.stage;
  const key=frame.context.scene==='staff'||frame.practice?conversationId:frame.transition.encounter;
  const saved=conversation?.pacing||memory.pacing;
  const old=saved?.key===key?saved:null,same=old?.stage===stage;
  const pacing={key,stage,turns:(old?.turns||0)+(selected?1:0),stageTurns:same?(old.stageTurns||0)+(selected?1:0):0,stalls:same&&selected&&!frame.transition.meaningful?(old.stalls||0)+1:0,used:same?[...(old.used||[])]:[]};
  if(selected&&same)pacing.used=[...new Set([...pacing.used,selected.candidateId])].slice(-24);
  let choices=frame.candidates.filter(c=>c.progresses||!pacing.used.includes(c.id));
  const forceAdvance=pacing.stageTurns>=PACING.stageTurns||pacing.turns>=PACING.encounterTurns;
  const forceProgress=forceAdvance||pacing.stalls>=PACING.stalls;
  if(frame.context.scene==='staff'){
    if(pacing.turns>=PACING.staffTurns)choices=[];
    if(!choices.length)frame.terminal=true;
  }else if(forceProgress&&!frame.terminal){
    const advancing=choices.filter(c=>forceAdvance?c.advances:c.progresses);
    // Never dead-end a valid legacy scene or invent an action/outcome.
    if(advancing.length)choices=advancing;
  }
  frame.candidates=choices;frame.pacing=pacing;
  frame.recentChoices=(conversation?.recentChoices||memory.recentChoices||conversation?.choices||[]).slice(-PACING.recentChoices);
  frame.currentExchanges=conversation?.recentExchanges||null;
  frame.exchange={previousNpc:(conversation?.result?.lines||[]).map(({speakerId,speaker,text})=>({speakerId:speakerId||'main',speaker,text})),selectedReply:selected?{text:selected.text,action:selected.candidateId}:null};
  const known=frame.context.facts.customer?.known||0,topics=['daily use','deal-breaker','buying motivation'];
  frame.direction={goal:goals[stage]||(frame.context.scene==='staff'?'Answer this topic once; wrap up when no new topics remain.':'React to this evening beat, then continue the story.'),forceProgress,forceAdvance,answeredTopics:topics.filter((_,i)=>known&(1<<i)),unresolvedTopics:frame.context.facts.customer?topics.filter((_,i)=>!(known&(1<<i))):[],progressingIds:choices.filter(c=>c.progresses).map(c=>c.id),advancingIds:choices.filter(c=>c.advances).map(c=>c.id)};
  return frame;
}

const words=text=>String(text||'').normalize('NFKC').toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
export function repeats(a,b){
  const left=words(a),right=words(b);if(!left.length||!right.length)return false;
  if(left.join(' ')===right.join(' '))return true;
  // Conservative lexical near-duplicates; this is not a semantic classifier.
  if(Math.min(left.length,right.length)<6)return false;
  const x=new Set(left),y=new Set(right),common=[...x].filter(w=>y.has(w)).length;
  return common/new Set([...x,...y]).size>=.85;
}
