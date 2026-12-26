// Shared save/score limits. These are numeric safety ceilings, never victory conditions.
export const CAMPAIGN_WAVES=40;
export const MAX_WAVE=Number.MAX_SAFE_INTEGER;
export const MAX_SCORE=1_000_000_000_000;
export const MAX_KILLS=1_000_000_000_000;
export const isEndless=run=>run?.mode==='endless'||(run?.wave||1)>CAMPAIGN_WAVES;
export const campaignCleared=run=>run?.mode==='endless'?0:(run?.cleared||0);
// Preserve all forty campaign waves. Beyond them, keep raising the floor
// without quadratic raw-wave health or unbounded entities/reward inflation.
export const combatTier=wave=>wave<=CAMPAIGN_WAVES?wave:CAMPAIGN_WAVES+20*Math.log2(1+(wave-CAMPAIGN_WAVES)/20);
export const nextWave=wave=>Math.min(MAX_WAVE,wave+1);
export const waveSeed=(seed,wave,salt)=>((seed>>>0)^Math.imul(wave%4294967296,salt)^Math.imul(Math.floor(wave/4294967296),2654435761))>>>0;
