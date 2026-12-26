import {createDialogueRunner} from './dialogue.js';
import {glassrootConversations} from './glassroot-conversations.js';
import {contract} from './checkpoints.js';
export const glassrootRules={events:{...contract.campaign.OPENING_EVENTS,...contract.journey.EVENTS},encounters:{...contract.campaign.OPENING_ENCOUNTERS,...contract.journey.ENCOUNTERS},choices:{...contract.campaign.OPENING_CHOICES,...contract.journey.CHOICES},actions:['recover','buy_potion','buy_ether']};
export function createGlassroot(api){
  const director=createDialogueRunner(glassrootConversations,glassrootRules,{...api,actions:{
    recover:()=>{api.recover();api.toast('Party restored · HP and MP fully recovered.');},
    buy_potion:()=>api.buy('potions',25,'Med capsule',()=>director.interact('seed_exchange')),
    buy_ether:()=>api.buy('ethers',35,'Ether cell',()=>director.interact('seed_exchange')),
  }});
  const interact=point=>{director.cancel();return director.interact(point.id);};interact.cancel=director.cancel;return interact;
}
