import {createDialogueRunner} from './dialogue.js';
import {switchyardConversations} from './switchyard-conversations.js';
import {contract} from './checkpoints.js';
export const switchyardRules={events:{...contract.campaign.OPENING_EVENTS,...contract.journey.EVENTS},encounters:{...contract.campaign.OPENING_ENCOUNTERS,...contract.journey.ENCOUNTERS},choices:{...contract.campaign.OPENING_CHOICES,...contract.journey.CHOICES},actions:['recover','buy_potion','buy_ether','chapter_two_recap']};
export function createSwitchyard(api){
  const director=createDialogueRunner(switchyardConversations,switchyardRules,{...api,actions:{
    recover:()=>{api.recover();api.toast('Party restored · HP and MP fully recovered.');},
    buy_potion:()=>{api.buy('potions',25,'Med capsule',()=>director.interact('canteen'));},
    buy_ether:()=>{api.buy('ethers',35,'Ether cell',()=>director.interact('canteen'));},
    chapter_two_recap:api.finish,
  }});
  const interact=point=>{director.cancel();return director.interact(point.id);};
  interact.cancel=director.cancel;return interact;
}
