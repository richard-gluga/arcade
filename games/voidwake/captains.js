// Captain identity and simulation timers belong to the campaign, never the device.
export const CAPTAINS = {
 voss:{id:'voss',name:'Mara Voss',surname:'Voss',role:'Vanguard',ship:'Ironwake',color:'#ffb27e',portrait:0,tech:'missiles',cooldown:60,power:'Broadside',glyph:'✶',style:'Stand your ground.',bonuses:['+35 hull · missile launchers fitted','8 missiles ready at departure'],detail:'Fire a 42-damage salvo, then boost battery damage by 60% for 8 seconds.',hint:'Combat only · 60s recharge'},
 vale:{id:'vale',name:'Lyra Vale',surname:'Vale',role:'Pathfinder',ship:'Starling',color:'#80e7ec',portrait:1,tech:'drive',cooldown:55,power:'Phasewake',glyph:'↯',style:'Reach what others cannot.',bonuses:['Ion drive · 25% faster travel','20 extra fuel · jumps cost 1 less'],detail:'Triple travel and escape speed for 8 seconds. Take 75% less incoming damage.',hint:'Travel or combat · 55s recharge'},
 kade:{id:'kade',name:'Orin Kade',surname:'Kade',role:'Artificer',ship:'Foundry',color:'#f7d17f',portrait:2,tech:'drones',cooldown:75,power:'Nanoforge',glyph:'✚',style:'Build. Mend. Outlast.',bonuses:['Repair drones fitted · 40 extra alloy','Construction is another 25% faster'],detail:'Restore 30 hull, 20 integrity to every room and 30 drone health. Double repairs for 8 seconds.',hint:'When damaged · 75s recharge'},
};
export const captainOf=s=>CAPTAINS[s?.captain?.id]||null;
export const captainActive=(s,id)=>s?.captain?.id===id&&s.captain.active>0;
export const captainRepair=s=>captainActive(s,'kade')?2:1;
export const captainPortrait=id=>`<span class="captain-portrait" aria-hidden="true" style="--portrait:${CAPTAINS[id].portrait*50}%"></span>`;
