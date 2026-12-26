// HTML view builders for Journey Planner, Field Inspection, Trivia & Experiences,
// Tactile Puzzles, Mystery Casebook, Travel Passport, Settings, Help, and Finale.

import { DESTINATIONS, DEST_BY_ID, REGIONS, CIPHER_STAMPS, MYSTERY_ACTS } from './data-world.js';
import { SPOTS_BY_LOC } from './data-spots.js';
import { getRoutes, formatMoney, formatDuration, canAfford, regionCurrency } from './transit.js';
import { PUZZLE_DEFS, FINALE_STEPS } from './puzzles.js';
import { computeScore, LOCATIONS } from './contract.js';
import { icon } from './icons.js';
import { prefs } from './audio.js';

const esc = (s) =>
  String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const modeIcon = (m) =>
  m === 'walk' ? 'walk' : m === 'boat' ? 'boat' : m === 'bus' ? 'bus' : m === 'taxi' ? 'taxi' : 'train';

export function nextMysteryLead(s) {
  if (s.phase === 'solved') {
    const unvisited = DESTINATIONS.find((d) => !s.visited.includes(d.id));
    if (unvisited) {
      return {
        loc: unvisited.id,
        title: `Grand Tour: Visit ${unvisited.short}`,
        body: `Mystery solved! Continue your Grand Tour to ${unvisited.name} (${unvisited.district}) to collect every Passport Stamp and Trivia bonus.`,
      };
    }
    return {
      loc: s.loc,
      title: 'Grand Tour Complete!',
      body: 'You have explored every single stop across Paris, the Eurostar, London, and Oxford and solved The Channel Cipher!',
    };
  }
  const nextStamp = CIPHER_STAMPS.find((st) => !s.stamps.includes(st.id));
  if (nextStamp) {
    const dest = DEST_BY_ID[nextStamp.loc];
    return {
      loc: nextStamp.loc,
      puzzle: nextStamp.puzzle,
      title: `Seek ${nextStamp.title} at ${dest.short}`,
      body:
        s.loc === nextStamp.loc
          ? `You are at ${dest.name}! Click the glowing puzzle hotspot in the scene to unlock ${nextStamp.title}.`
          : `Open the Map and travel via public transport to ${dest.name} (${REGIONS[dest.region].name}) to uncover ${nextStamp.title}.`,
    };
  }
  return {
    loc: 'bodleian',
    finale: true,
    title: 'All 6 Cipher Stamps Ready — Solve the Mystery!',
    body: 'You have gathered all six Cipher Stamps from Paris, the Channel Tunnel, London, and Oxford! Open your Casebook or click Solve Mystery to unlock the Meridian Vault.',
  };
}

export function renderJourneyPlanner(s, targetId) {
  const dest = DEST_BY_ID[targetId];
  if (!dest) return '';
  const here = s.loc === targetId;
  const visited = s.visited.includes(targetId);
  const spotsDone = (SPOTS_BY_LOC[targetId] || []).filter((sp) => s.spots.includes(sp.id)).length;
  const triviaDone = s.trivia.includes(targetId);
  const expDone = s.experiences.includes(targetId);
  const routes = here ? [] : getRoutes(s.loc, targetId, s);
  const hasNavigo = s.navigoDay === s.day;
  const oysterSpent = s.oysterDay === s.day ? s.oysterSpentPence : 0;

  let passBanner = '';
  if (dest.region === 'paris' && !hasNavigo && !here) {
    passBanner = `<div class="pass-tip">
      <span><strong>Paris Navigo Day Pass</strong> (€12.00) — unlimited Métro, RER &amp; Bus today!</span>
      <button type="button" class="btn-chip" data-act="buy-navigo" ${canAfford(s, 1200, 'EUR') ? '' : 'disabled'}>Buy €12 Pass</button>
    </div>`;
  } else if (dest.region === 'london' && !here) {
    passBanner = `<div class="pass-tip">
      <span><strong>Oyster / Contactless Daily Cap:</strong> ${formatMoney(oysterSpent, 'GBP')} / £8.50 today${oysterSpent >= 850 ? ' · Rides FREE rest of day!' : ''}</span>
    </div>`;
  }

  return `
    <div class="planner-hero">
      <img src="./assets/${dest.id}.webp" alt="${esc(dest.name)}" decoding="async">
      <div class="planner-hero-text">
        <span class="eyebrow">${esc(REGIONS[dest.region].name)} · ${esc(dest.district)}</span>
        <h3>${esc(dest.name)}</h3>
      </div>
    </div>
    <p class="planner-station">${icon('train')} <span>${esc(dest.station)}</span></p>
    <p class="planner-intro">${esc(dest.intro)}</p>
    <div class="mini-pills">
      <span class="${visited ? 'done' : ''}">${visited ? '✓ Visited' : 'Unvisited'}</span>
      <span>${spotsDone}/4 Spots</span>
      <span class="${expDone ? 'done' : ''}">${expDone ? '✓ Stamp' : 'Activity'}</span>
      <span class="${triviaDone ? 'done' : ''}">${triviaDone ? '✓ Trivia' : 'Trivia'}</span>
    </div>
    ${passBanner}
    ${
      here
        ? `<div class="planner-here">
             <p>You are currently here! Step straight into the panoramic scene to inspect clues, experience the sights, and test your trivia.</p>
             <button type="button" class="btn-primary full" data-act="enter-scene">${icon('eye')} Explore ${esc(dest.short)}</button>
           </div>`
        : `<div class="route-list" role="list" aria-label="Public transport options">
             <div class="route-heading">Public transport from <strong>${esc(DEST_BY_ID[s.loc].short)}</strong>:</div>
             ${routes
               .map((r, i) => {
                 const ok = canAfford(s, r.costCents, r.currency);
                 const fareTxt = r.costCents === 0 ? 'Free' : formatMoney(r.costCents, r.currency);
                 return `<button type="button" class="route-card" data-act="depart:${esc(targetId)}:${i}" ${ok ? '' : 'disabled'}>
                   <span class="route-stripe" style="background:${r.color}"></span>
                   <span class="route-icon">${icon(modeIcon(r.mode))}</span>
                   <span class="route-body">
                     <strong>${esc(r.title)}</strong>
                     <small>${esc(r.line)}</small>
                     <span class="route-meta">
                       <b>${formatDuration(r.durationMin)}</b> · <b>${fareTxt}</b> · ${r.km} km
                       ${r.badge ? `· <em>${esc(r.badge)}</em>` : ''}
                     </span>
                   </span>
                   <span class="route-go">${ok ? 'Board →' : 'Low funds'}</span>
                 </button>`;
               })
               .join('')}
           </div>`
    }
  `;
}

export function renderSpotDialog(s, spot, fresh) {
  const dest = DEST_BY_ID[spot.locId];
  const hasPuzzle = !!spot.puzzle;
  const puzzleSolved = hasPuzzle && s.puzzles.includes(spot.puzzle);
  return `
    <span class="eyebrow">${esc(dest.short)} · ${esc(spot.tag)}${fresh ? ' · +35 pts' : ''}</span>
    <h2 id="dialogTitle" tabindex="-1">${esc(spot.title)}</h2>
    <p class="lead-copy">${esc(spot.body)}</p>
    ${spot.clue ? `<div class="clue-box">${icon('book')}<div><strong>Casebook Note</strong><p>${esc(spot.clue)}</p></div></div>` : ''}
    <div class="dialog-actions">
      ${
        hasPuzzle
          ? `<button type="button" class="btn-primary" data-act="open-puzzle:${spot.puzzle}">${icon('puzzle')} ${puzzleSolved ? 'Review Solved Puzzle' : 'Inspect Lock / Puzzle'}</button>`
          : ''
      }
      <button type="button" class="${hasPuzzle ? 'btn-secondary' : 'btn-primary'}" data-act="close-dialog">Continue Exploring</button>
    </div>
  `;
}

export function renderGuideDialog(s, destId, feedback = '') {
  const dest = DEST_BY_ID[destId];
  const cur = regionCurrency(dest.region);
  const exp = dest.experience;
  const expDone = s.experiences.includes(destId);
  const triviaDone = s.trivia.includes(destId);
  const affordable = canAfford(s, exp.costCents, cur);
  const spots = SPOTS_BY_LOC[destId] || [];

  return `
    <span class="eyebrow">${esc(REGIONS[dest.region].name)} · ${esc(dest.category)}</span>
    <h2 id="dialogTitle" tabindex="-1">${esc(dest.name)}</h2>
    <p class="lead-copy">${esc(dest.intro)}</p>
    ${feedback ? `<div class="status-banner" role="status">${feedback}</div>` : ''}

    <div class="guide-grid">
      <section class="guide-card">
        <div class="card-head">${icon('star')} <h3>Signature Experience</h3></div>
        <p class="card-title">${esc(exp.title)}</p>
        <p class="card-sub">${expDone ? esc(exp.stampText) : `Duration: ${formatDuration(exp.minutes)} · Cost: ${formatMoney(exp.costCents, cur)} · Energy: ${exp.energyDelta >= 0 ? '+' : ''}${exp.energyDelta}`}</p>
        ${
          expDone
            ? `<span class="badge-done">${icon('done')} Passport Stamped (+120 pts)</span>`
            : `<button type="button" class="btn-primary" data-act="do-exp:${destId}" ${affordable ? '' : 'disabled'}>
                 ${affordable ? `Experience Now (${formatMoney(exp.costCents, cur)})` : `Need ${formatMoney(exp.costCents, cur)} — Answer Trivia or Rest`}
               </button>`
        }
      </section>

      <section class="guide-card">
        <div class="card-head">${icon('trivia')} <h3>Real-World Trivia (+150 pts · +${cur === 'GBP' ? '£20' : '€20'})</h3></div>
        <p class="card-title">${esc(dest.trivia.question)}</p>
        ${
          triviaDone
            ? `<div class="trivia-fact"><strong>${icon('done')} Mastered!</strong> ${esc(dest.trivia.fact)}</div>`
            : `<div class="trivia-choices">
                 ${dest.trivia.choices
                   .map(
                     (c, i) =>
                       `<button type="button" class="choice-btn" data-act="answer-trivia:${destId}:${i}">${esc(c)}</button>`,
                   )
                   .join('')}
               </div>`
        }
      </section>
    </div>

    <div class="spot-checklist">
      <h4>Scene Hotspots (${spots.filter((sp) => s.spots.includes(sp.id)).length}/4)</h4>
      <div class="spot-pills">
        ${spots
          .map((sp) => {
            const seen = s.spots.includes(sp.id);
            return `<button type="button" class="spot-pill ${seen ? 'done' : ''}" data-act="focus-spot:${sp.id}">${seen ? '✓' : '✦'} ${esc(sp.title)}</button>`;
          })
          .join('')}
      </div>
    </div>

    <div class="dialog-actions">
      <button type="button" class="btn-secondary" data-act="open-map">Plan Next Journey</button>
      <button type="button" class="btn-primary" data-act="close-dialog">Back to Scene</button>
    </div>
  `;
}

export function renderPuzzleDialog(s, puzzleId, pState, feedback = '') {
  const def = PUZZLE_DEFS[puzzleId];
  if (!def) return '';
  const solved = s.puzzles.includes(puzzleId);

  let body = '';
  if (solved) {
    body = `<div class="solved-box">${icon('done')}<div><strong>Puzzle Solved!</strong><p>${esc(def.rewardText)}</p></div></div>`;
  } else if (def.kind === 'bearings') {
    body = `<div class="puzzle-rows">
      ${def.targets
        .map(
          (t, i) => `<div class="puzzle-row">
            <span>${esc(t.label)}</span>
            <div class="seg-group">
              ${t.options
                .map(
                  (opt) =>
                    `<button type="button" class="seg-btn ${pState.picks[i] === opt ? 'active' : ''}" data-act="puz-pick:${i}:${opt}">${opt}</button>`,
                )
                .join('')}
            </div>
          </div>`,
        )
        .join('')}
    </div>
    <button type="button" class="btn-primary" data-act="puz-submit">Lock Compass Bearings</button>`;
  } else if (def.kind === 'rose') {
    const a = pState.angles;
    body = `
      <div class="rose-wrap">
        <svg class="rose-svg" viewBox="0 0 220 220" aria-label="Three concentric stained-glass rings">
          <line x1="110" y1="6" x2="110" y2="38" stroke="#f7dca1" stroke-width="3" stroke-linecap="round"/>
          <polygon points="110,4 104,16 116,16" fill="#f7dca1"/>
          <g transform="rotate(${a[0]} 110 110)">
            <circle cx="110" cy="110" r="86" fill="none" stroke="#3b82f6" stroke-width="18" stroke-dasharray="14 6"/>
            <circle cx="110" cy="24" r="10" fill="#fde047" stroke="#0c1522" stroke-width="2.5"/>
          </g>
          <g transform="rotate(${a[1]} 110 110)">
            <circle cx="110" cy="110" r="58" fill="none" stroke="#e11d48" stroke-width="16" stroke-dasharray="12 5"/>
            <circle cx="110" cy="52" r="9" fill="#fde047" stroke="#0c1522" stroke-width="2.5"/>
          </g>
          <g transform="rotate(${a[2]} 110 110)">
            <circle cx="110" cy="110" r="32" fill="none" stroke="#10b981" stroke-width="14" stroke-dasharray="10 4"/>
            <circle cx="110" cy="78" r="8" fill="#fde047" stroke="#0c1522" stroke-width="2.5"/>
          </g>
          <circle cx="110" cy="110" r="13" fill="#e4b85e"/>
        </svg>
        <div class="rose-controls">
          ${['Outer Sapphire Ring', 'Middle Ruby Ring', 'Inner Emerald Ring']
            .map(
              (lbl, i) =>
                `<button type="button" class="btn-secondary" data-act="puz-rose:${i}">${lbl} (${a[i]}°) ↻</button>`,
            )
            .join('')}
        </div>
      </div>`;
  } else if (def.kind === 'match') {
    body = `<div class="puzzle-rows">
      ${def.pairs
        .map(
          (pair, i) => `<div class="puzzle-row stack">
            <strong>${esc(pair.item)}</strong>
            <div class="seg-group wrap">
              ${pair.choices
                .map(
                  (c, ci) =>
                    `<button type="button" class="seg-btn ${pState.picks[i] === ci ? 'active' : ''}" data-act="puz-match:${i}:${ci}">${esc(c)}</button>`,
                )
                .join('')}
            </div>
          </div>`,
        )
        .join('')}
    </div>
    <button type="button" class="btn-primary" data-act="puz-submit">Verify Archival Lock</button>`;
  } else if (def.kind === 'dials') {
    body = `
      <ul class="dial-clues">${def.clues.map((c, i) => `<li><b>Wheel ${i + 1}:</b> ${esc(c)}</li>`).join('')}</ul>
      <div class="dial-row">
        ${pState.digits
          .map(
            (d, i) => `<div class="dial-box">
              <button type="button" data-act="puz-dial:${i}:1" aria-label="Increase wheel ${i + 1}">▲</button>
              <output aria-label="Wheel ${i + 1} value">${d}</output>
              <button type="button" data-act="puz-dial:${i}:-1" aria-label="Decrease wheel ${i + 1}">▼</button>
            </div>`,
          )
          .join('')}
      </div>
      <button type="button" class="btn-primary" data-act="puz-submit">Turn Brass Clasp</button>`;
  } else if (def.kind === 'order') {
    const seq = pState.order;
    body = `
      <div class="order-list">
        ${def.items
          .map((item) => {
            const idx = seq.indexOf(item.id);
            return `<button type="button" class="choice-btn ${idx >= 0 ? 'picked' : ''}" data-act="puz-order:${item.id}">
              <span>${idx >= 0 ? `#${idx + 1} · ` : ''}${esc(item.label)}</span>
            </button>`;
          })
          .join('')}
      </div>
      <div class="dialog-actions left">
        <button type="button" class="btn-secondary" data-act="puz-order-clear">Clear Order</button>
        <button type="button" class="btn-primary" data-act="puz-submit" ${seq.length === def.answer.length ? '' : 'disabled'}>Press Rubbing Plate</button>
      </div>`;
  } else if (def.kind === 'maze') {
    const rows = def.grid.length;
    const cols = def.grid[0].length;
    const { r: pr, c: pc } = pState.pos;
    let cells = '';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const ch = def.grid[r][c];
        const isPlayer = r === pr && c === pc;
        const adj = Math.abs(r - pr) + Math.abs(c - pc) === 1 && ch !== '#';
        cells += `<button type="button" class="maze-cell ${ch === '#' ? 'hedge' : 'path'} ${ch === 'G' ? 'goal' : ''} ${isPlayer ? 'player' : ''} ${adj ? 'adj' : ''}" data-act="puz-maze:${r}:${c}" ${ch === '#' ? 'disabled tabindex="-1"' : ''} aria-label="${ch === '#' ? 'Hedge' : isPlayer ? 'You' : ch === 'G' ? 'Center bench goal' : `Move to row ${r + 1} column ${c + 1}`}">${isPlayer ? '●' : ch === 'G' ? '★' : ''}</button>`;
      }
    }
    body = `
      <div class="maze-grid" style="grid-template-columns:repeat(${cols},1fr)">${cells}</div>
      <div class="maze-pad">
        <button type="button" class="btn-secondary" data-act="puz-maze-dir:-1:0" aria-label="Move north">↑</button>
        <div class="maze-pad-mid">
          <button type="button" class="btn-secondary" data-act="puz-maze-dir:0:-1" aria-label="Move west">←</button>
          <button type="button" class="btn-secondary" data-act="puz-maze-dir:1:0" aria-label="Move south">↓</button>
          <button type="button" class="btn-secondary" data-act="puz-maze-dir:0:1" aria-label="Move east">→</button>
        </div>
      </div>`;
  }

  return `
    <span class="eyebrow">${esc(def.subtitle)}</span>
    <h2 id="dialogTitle" tabindex="-1">${esc(def.title)}</h2>
    <p class="lead-copy">${esc(def.prompt)}</p>
    ${feedback ? `<div class="status-banner" role="status">${esc(feedback)}</div>` : ''}
    ${body}
    ${!solved && pState.showHint ? `<div class="hint-box"><strong>Cartographer’s Hint:</strong> ${esc(def.hint)}</div>` : ''}
    <div class="dialog-actions">
      ${!solved && !pState.showHint ? `<button type="button" class="btn-secondary" data-act="puz-hint">${icon('hint')} Show Hint</button>` : ''}
      <button type="button" class="btn-secondary" data-act="close-dialog">Close</button>
    </div>
  `;
}

export function renderCasebookDialog(s) {
  const lead = nextMysteryLead(s);
  const ready = s.stamps.length === CIPHER_STAMPS.length && s.phase !== 'solved';
  return `
    <span class="eyebrow">Professor Henriette Valmont’s Trail · ${s.stamps.length} / 6 Cipher Stamps</span>
    <h2 id="dialogTitle" tabindex="-1">Mystery Casebook</h2>
    <div class="lead-banner">
      <strong>${esc(lead.title)}</strong>
      <p>${esc(lead.body)}</p>
      <div class="dialog-actions left">
        ${ready ? `<button type="button" class="btn-primary" data-act="open-finale">${icon('star')} Solve the Meridian Vault!</button>` : ''}
        ${lead.loc && lead.loc !== s.loc ? `<button type="button" class="btn-primary" data-act="plan-to:${lead.loc}">${icon('map')} Plan Route to ${esc(DEST_BY_ID[lead.loc].short)}</button>` : ''}
      </div>
    </div>

    <div class="act-list">
      ${MYSTERY_ACTS.map((act) => {
        const done = act.check(s);
        return `<div class="act-item ${done ? 'done' : ''}">
          <span class="act-mark">${done ? icon('done') : icon('spark')}</span>
          <div><strong>${esc(act.title)}</strong><small>${esc(act.goal)}</small></div>
        </div>`;
      }).join('')}
    </div>

    <div class="stamp-grid">
      ${CIPHER_STAMPS.map((st) => {
        const has = s.stamps.includes(st.id);
        const dest = DEST_BY_ID[st.loc];
        return `<button type="button" class="stamp-card ${has ? 'collected' : ''}" data-act="plan-to:${st.loc}">
          <span class="stamp-code">${has ? st.code : 'LOCKED'}</span>
          <strong>${esc(st.title)}</strong>
          <small>${has ? esc(st.clue) : `Location: ${esc(dest.short)} (${esc(REGIONS[dest.region].name)})`}</small>
        </button>`;
      }).join('')}
    </div>

    <div class="dialog-actions">
      <button type="button" class="btn-primary" data-act="close-dialog">Close Casebook</button>
    </div>
  `;
}

export function renderPassportDialog(s) {
  const byRegion = ['paris', 'channel', 'london', 'oxford'].map((rid) => ({
    region: REGIONS[rid],
    places: DESTINATIONS.filter((d) => d.region === rid),
  }));

  return `
    <span class="eyebrow">Grand Itinerary Passport · ${s.visited.length}/${LOCATIONS.length} Stops · ${s.trivia.length}/${LOCATIONS.length} Trivia · ${s.experiences.length}/${LOCATIONS.length} Stamps</span>
    <h2 id="dialogTitle" tabindex="-1">Traveler’s Passport &amp; Itinerary</h2>
    <div class="passport-stats">
      <div><small>Score</small><strong>${computeScore(s).toLocaleString()}</strong></div>
      <div><small>Distance</small><strong>${(s.kmTenths / 10).toFixed(1)} km</strong></div>
      <div><small>Trips</small><strong>${s.trips}</strong></div>
      <div><small>Hotspots</small><strong>${s.spots.length}/108</strong></div>
    </div>
    <div class="passport-regions">
      ${byRegion
        .map(
          ({ region, places }) => `
        <section class="passport-region">
          <h3>${esc(region.name)} <span>${places.filter((p) => s.visited.includes(p.id)).length}/${places.length}</span></h3>
          <div class="passport-grid">
            ${places
              .map((p) => {
                const v = s.visited.includes(p.id);
                const e = s.experiences.includes(p.id);
                const t = s.trivia.includes(p.id);
                const sp = (SPOTS_BY_LOC[p.id] || []).filter((x) => s.spots.includes(x.id)).length;
                return `<button type="button" class="passport-stop ${v ? 'visited' : ''} ${s.loc === p.id ? 'here' : ''}" data-act="plan-to:${p.id}">
                  <strong>${s.loc === p.id ? '★ ' : v ? '✓ ' : ''}${esc(p.short)}</strong>
                  <small>${sp}/4 spots · ${e ? 'Stamp ✓' : 'Activity'} · ${t ? 'Trivia ✓' : 'Trivia'}</small>
                </button>`;
              })
              .join('')}
          </div>
        </section>`,
        )
        .join('')}
    </div>
    <div class="dialog-actions">
      <button type="button" class="btn-primary" data-act="close-dialog">Close Passport</button>
    </div>
  `;
}

export function renderFinaleDialog(s, fState, feedback = '') {
  if (s.phase === 'solved') {
    return `
      <span class="eyebrow">Mystery Solved · The Folio of Two Crowns Recovered!</span>
      <h2 id="dialogTitle" tabindex="-1">Professor Valmont Reunited!</h2>
      <p class="lead-copy">As the Meridian key <strong>S·E·T·B</strong> clicks home beneath Radcliffe Square, Professor Henriette Valmont steps out of the Bodleian’s ancient conservation vault with the illuminated <em>Folio of Two Crowns</em> safe in her leather satchel—the Syndicate’s agents left empty-handed on the cobblestones outside.</p>
      <div class="passport-stats">
        <div><small>Explorer Score</small><strong>${computeScore(s).toLocaleString()}</strong></div>
        <div><small>Stops Visited</small><strong>${s.visited.length}/${LOCATIONS.length}</strong></div>
        <div><small>Trivia Mastered</small><strong>${s.trivia.length}/${LOCATIONS.length}</strong></div>
        <div><small>Puzzles Solved</small><strong>${s.puzzles.length}/8</strong></div>
      </div>
      <p class="card-sub">Your score has been automatically checkpointed! Keep exploring in <strong>Grand Tour Mode</strong> to visit every single Paris, London, and Oxford destination and claim the +1,000 Grand Tour bonus.</p>
      <div class="dialog-actions">
        <button type="button" class="btn-secondary" data-act="open-passport">View Passport</button>
        <button type="button" class="btn-primary" data-act="close-dialog">Continue Grand Tour</button>
      </div>
    `;
  }
  return `
    <span class="eyebrow">Grand Deduction · All 6 Cipher Stamps Aligned</span>
    <h2 id="dialogTitle" tabindex="-1">Unlock the Meridian Vault</h2>
    <p class="lead-copy">Combine your six Cipher Stamps (<em>LUMIÈRE · APOLLON · MANCHE · CORONA · ROSETTA · MERIDIAN</em>) to reconstruct Professor Valmont’s hiding place and open the vault.</p>
    ${feedback ? `<div class="status-banner" role="status">${esc(feedback)}</div>` : ''}
    <div class="puzzle-rows">
      ${FINALE_STEPS.map(
        (step, i) => `<div class="puzzle-row stack">
          <strong>${esc(step.prompt)}</strong>
          <div class="trivia-choices">
            ${step.options
              .map(
                (opt, oi) =>
                  `<button type="button" class="choice-btn ${fState.picks[i] === oi ? 'picked' : ''}" data-act="finale-pick:${i}:${oi}">${esc(opt)}</button>`,
              )
              .join('')}
          </div>
        </div>`,
      ).join('')}
    </div>
    <div class="dialog-actions">
      <button type="button" class="btn-primary" data-act="finale-submit">Present Final Deduction</button>
      <button type="button" class="btn-secondary" data-act="close-dialog">Back</button>
    </div>
  `;
}

export function renderHelpDialog() {
  return `
    <span class="eyebrow">How to Play</span>
    <h2 id="dialogTitle" tabindex="-1">Field Guide &amp; Controls</h2>
    <div class="help-list">
      <div><strong>1. Realistic Transit Maps (M)</strong><p>Switch between Paris, the Eurostar Channel Crossing, London, and Oxford. Tap any destination to inspect authentic public transport options (Métro, RER, Batobus, Eurostar, Tube, Double-Decker Bus, Thames Clippers, National Rail, GWR &amp; walking) with realistic times, fares, Paris Navigo Day Pass, and London’s £8.50 Oyster daily cap.</p></div>
      <div><strong>2. Point-and-Click Exploration</strong><p>Inside each painted destination, click glowing brass spots (4 per location = 108 total) to examine landmarks, uncover clues, and trigger 8 tactile puzzles. On phones, drag or swipe horizontally to pan the panorama.</p></div>
      <div><strong>3. Experiences, Trivia &amp; Stipends</strong><p>Click <em>Sights &amp; Trivia</em> at any location to experience signature rides, river cruises, museum halls, afternoon tea, or fireworks—and answer real-world trivia to earn +€20 / £20 Valmont Research Stipends.</p></div>
      <div><strong>4. Keyboard Shortcuts</strong><p><kbd>M</kbd> Map / Scene · <kbd>C</kbd> Casebook · <kbd>P</kbd> Passport · <kbd>H</kbd> Hint · <kbd>←</kbd> <kbd>→</kbd> Pan scene · <kbd>Esc</kbd> Close dialog.</p></div>
    </div>
    <div class="dialog-actions">
      <button type="button" class="btn-primary" data-act="close-dialog">Got It</button>
    </div>
  `;
}

export function renderSettingsDialog(s, { saveStatus, hasRankings, hasPrivacy, isPaused }) {
  return `
    <span class="eyebrow">The Channel Cipher</span>
    <h2 id="dialogTitle" tabindex="-1">${isPaused ? 'Paused · Game Menu' : 'Settings &amp; Audio'}</h2>
    <div class="mix-panel">
      <label class="mix-row">
        <span>Music Volume</span>
        <input type="range" min="0" max="100" value="${prefs.music}" data-volume="music" aria-label="Music volume">
        <output id="musicOut">${prefs.music}%</output>
      </label>
      <label class="mix-row">
        <span>Effects Volume</span>
        <input type="range" min="0" max="100" value="${prefs.effects}" data-volume="effects" aria-label="Effects volume">
        <output id="effectsOut">${prefs.effects}%</output>
      </label>
      <label class="mix-row check">
        <span>Mute All Audio</span>
        <input type="checkbox" id="muteCheck" ${prefs.mute ? 'checked' : ''} data-action="toggle-mute">
      </label>
    </div>
    <div class="menu-grid">
      <button type="button" class="choice-btn" data-act="open-help">How to Play &amp; Shortcuts</button>
      <button type="button" class="choice-btn" data-act="rest-night">${icon('sleep')} Rest Overnight (Next Day 09:00 · +100% Energy · +€30/£30 Grant)</button>
      ${hasRankings ? `<button type="button" class="choice-btn" data-act="open-boards">${icon('trophy')} Leaderboard</button>` : ''}
      ${hasPrivacy ? `<button type="button" class="choice-btn" data-act="open-privacy">Privacy &amp; Analytics</button>` : ''}
      ${document.fullscreenEnabled ? `<button type="button" class="choice-btn" data-act="toggle-fullscreen">${document.fullscreenElement ? 'Exit Fullscreen' : 'Enter Fullscreen'}</button>` : ''}
      <a class="choice-btn" href="/">Back to More AI Slop Arcade ↗</a>
    </div>
    <p class="save-note">Status: <strong>${esc(saveStatus)}</strong> · Best Score: <strong>${s.best.score.toLocaleString()} pts</strong></p>
    <div class="dialog-actions">
      <button type="button" class="btn-primary" data-act="close-dialog">${isPaused ? 'Resume Journey' : 'Done'}</button>
    </div>
  `;
}

export function renderHintDialog(s) {
  const lead = nextMysteryLead(s);
  return `
    <span class="eyebrow">Cartographer’s Lead</span>
    <h2 id="dialogTitle" tabindex="-1">${esc(lead.title)}</h2>
    <p class="lead-copy">${esc(lead.body)}</p>
    <div class="dialog-actions">
      ${lead.finale ? `<button type="button" class="btn-primary" data-act="open-finale">Open Final Deduction</button>` : ''}
      ${lead.loc && lead.loc !== s.loc ? `<button type="button" class="btn-primary" data-act="plan-to:${lead.loc}">${icon('map')} Plan Route on Map</button>` : ''}
      ${lead.puzzle && lead.loc === s.loc ? `<button type="button" class="btn-primary" data-act="open-puzzle:${lead.puzzle}">${icon('puzzle')} Open Puzzle</button>` : ''}
      <button type="button" class="btn-secondary" data-act="close-dialog">Close</button>
    </div>
  `;
}
