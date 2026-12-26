import { modules, moduleCost } from './progress.js';
import { BRANCHES, EQUIPMENT, threatFor } from './equipment.js';

export function workshopHTML(hangar, tab, upgrades = {}) {
  const threat = threatFor(hangar.levels, upgrades);
  return `<button id="workshop-close" class="workshop-close" aria-label="Close research and shop">✕</button><div class="eyebrow">FLEET ENGINEERING / PERMANENT PROGRESSION</div>
    <h2 id="panel-title">Build beyond this flight.</h2>
    <div class="wallet" aria-live="polite"><strong>${hangar.credits.toLocaleString()} <small>SALVAGE CREDITS</small></strong><strong>${hangar.data} <small>RESEARCH DATA</small></strong></div>
    <p>Clear waves to earn credits and data; titans pay extra. Research a blueprint, then buy its ranks in the shop. Equipment serves all three ships and survives lost flights.</p>
    <div class="workshop-tabs" role="group" aria-label="Engineering section"><button id="tab-research" aria-pressed="${tab === 'research'}">01 / RESEARCH TREE</button><button id="tab-shop" aria-pressed="${tab === 'shop'}">02 / UPGRADE SHOP</button></div>
    <p class="workshop-help">${tab === 'research' ? 'Follow each branch from top to bottom. Research unlocks a blueprint; buy equipment to gain its effect.' : 'Each purchase equips the next rank permanently. Prices increase per rank. Locked modules need research first.'}</p>
    <div class="research-tree">${BRANCHES.map(branch => `<section class="research-branch" style="--branch:${branch.color}"><h3>${branch.name}</h3>${branch.ids.map((id, i) => {
      const m = modules[id], item = EQUIPMENT[id], known = hangar.researched[id], level = hangar.levels[id];
      const parentReady = !m.parent || hangar.researched[m.parent], maxed = level >= m.max;
      const can = tab === 'research' ? !known && parentReady && hangar.data >= m.data : known && !maxed && hangar.credits >= moduleCost(hangar, id);
      const label = tab === 'research' ? known ? 'BLUEPRINT READY' : !parentReady ? `NEEDS ${EQUIPMENT[m.parent].name.toUpperCase()}` : `RESEARCH · ${m.data} DATA` : !known ? 'RESEARCH REQUIRED' : maxed ? 'FULLY EQUIPPED' : `BUY RANK ${level + 1} · ${moduleCost(hangar, id)} CR`;
      const shortfall = tab === 'research' ? !known && parentReady && hangar.data < m.data ? `Need ${m.data - hangar.data} more data` : '' : known && !maxed && hangar.credits < moduleCost(hangar, id) ? `Need ${moduleCost(hangar, id) - hangar.credits} more credits` : '';
      return `${i ? '<div class="tree-link" aria-hidden="true">↓</div>' : ''}<article class="research-node ${known ? 'researched' : ''}"><div class="node-heading"><span>${item.icon}</span><small>${tab === 'research' ? `TIER ${i + 1}` : `RANK ${level} / ${m.max}`}</small></div><h4>${item.name}</h4><p>${item.effect}</p><button id="module-${id}" data-module="${id}" ${can ? '' : 'disabled'}>${label}</button><small class="shortfall">${shortfall}</small></article>`;
    }).join('')}</section>`).join('')}</div>
    <div class="threat-preview"><strong>ENEMY RESPONSE · POWER ${threat.rating.toFixed(0)}</strong><span>Armor +${Math.round((threat.armor - 1) * 100)}% · Fire rate +${Math.round((threat.tempo - 1) * 100)}% · Up to ${threat.extra} extra contacts</span><p>Applied at departure. Damage per hit and attack warnings stay the same. Research and banked credits add no difficulty. A saved flight keeps its equipment until its next departure.</p></div>
    <button class="primary" id="workshop-done">BACK TO FLIGHT PREPARATION <span>↗</span></button>`;
}
