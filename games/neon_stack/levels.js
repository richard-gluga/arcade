import {neonStack} from './save-contract.js';
export const {journeyStages,createJourney,journeyGoals,journeyComplete}=neonStack;
export const LEVELS=Object.freeze([
  {id:'circuit',name:'Midnight Circuit',eyebrow:'01 · FIND YOUR FLOW',description:'Light the circuit. Build your score and clear ten lines.',color:'#85fbc8',hue:170,track:'Midnight Circuit · Driving neon synthwave',metric:'Lines cleared',goal:'Score 3,000 points and clear 10 lines.'},
  {id:'aurora',name:'Aurora Drift',eyebrow:'02 · CONNECT THE LIGHTS',description:'Shape the aurora with doubles, triples and four-line clears.',color:'#9cdfff',hue:205,track:'Polar Glass · Spacious keys & half-time beats',metric:'Multi-row clears',goal:'Score 7,000 points and make 4 clears of two or more rows.'},
  {id:'solar',name:'Solar Bloom',eyebrow:'03 · IGNITE THE SUN',description:'Save space for the long piece. Unleash two four-line surges.',color:'#ffd18b',hue:32,track:'Helios Garden · Warm broken beats & sunlit plucks',metric:'Four-row clears',goal:'Score 12,000 points and make 2 four-row clears.'},
]);
export const levelFor=game=>LEVELS[(game.journey?.stage??1)-1];
