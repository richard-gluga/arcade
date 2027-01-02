import { chapters, decisions, options, progress } from './serial.js';
// HTML view builders for Journey Planner, Field Inspection, Trivia & Experiences,
// Tactile Puzzles, Mystery Casebook, Travel Passport, Settings, Help, and Finale.

import { DESTINATIONS, DEST_BY_ID, REGIONS, CIPHER_STAMPS, MYSTERY_ACTS } from './data-world.js';
import { SPOTS_BY_LOC } from './data-spots.js';
import { getRoutes, formatMoney, formatDuration, canAfford, regionCurrency } from './transit.js';
import { PUZZLE_DEFS, TOOLS, toolFor } from './puzzles.js';
import { computeScore, stuntTotal } from './case.js';
import { LOCATIONS } from './contract.js';
import { icon } from './icons.js';
import { pursuitLead, conclusion } from './case.js';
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
  const mission = pursuitLead(s);
  if (mission) return mission;
  const next = CIPHER_STAMPS.find((st) => !s.stamps.includes(st.id));
  const pursuit = s.loc === 'eiffel' && !s.puzzles.includes('eiffel-dial') && !s.stamps.length;
  const puzzle = pursuit ? 'eiffel-dial' : next?.puzzle;
  if (!puzzle)
    return {
      loc: 'bodleian',
      finale: true,
      title: 'Open the Meridian Vault',
      body: 'Fit your six seals into the vault door.',
    };
  const def = PUZZLE_DEFS[puzzle];
  const here = s.loc === def.loc;
  return {
    loc: def.loc,
    puzzle,
    title: here ? def.lead : 'Go to ' + DEST_BY_ID[def.loc].short,
    body: here
      ? 'Use the lens or follow the gold lead.'
      : def.lead + ' at ' + DEST_BY_ID[def.loc].short + '.',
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
  return `
    <span class="eyebrow">${esc(dest.short)} · ${esc(spot.tag)}${fresh ? ' · +35 pts' : ''}</span>
    <h2 id="dialogTitle" tabindex="-1">${esc(spot.title)}</h2>
    ${toolFor(spot) === 2 ? `<div class="photo" role="img" aria-label="${esc(spot.title)}" style="background-image:url(./assets/${spot.locId}.webp);background-position:${spot.x}% ${spot.y}%"></div>` : ''}
    <p class="lead-copy">${esc(spot.body)}</p>
    ${spot.clue ? `<div class="clue-box">${icon('book')}<div><strong>Casebook Note</strong><p>${esc(spot.clue)}</p></div></div>` : ''}
    <div class="dialog-actions">
      <button type="button" class="btn-primary" data-act="close-dialog">Back to scene</button>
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
      <h4>Field notes (${spots.filter((sp) => s.spots.includes(sp.id)).length}/4)</h4>
      <div class="spot-pills">
        ${spots
          .map((sp) => {
            const seen = s.spots.includes(sp.id);
            return `<button type="button" class="spot-pill ${seen ? 'done' : ''}" data-act="${seen ? 'read-spot' : 'focus-spot'}:${sp.id}">${seen ? '✓' : TOOLS[toolFor(sp)][0] + ' ·'} ${esc(sp.title)}</button>`;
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

export function renderCasebookDialog(s) {
  const lead = nextMysteryLead(s);
  const ready = lead.finale,
    story = s.intel?.story;
  return `
    <span class="eyebrow">Professor Henriette Valmont’s Trail · ${s.stamps.length} / 6 Cipher Stamps</span>
    <h2 id="dialogTitle" tabindex="-1">${story ? 'The Night Edition · ' + story.chapter + '/12 chapters' : 'Mystery Casebook'}</h2>
    <div class="lead-banner">
      <strong>${esc(lead.title)}</strong>
      <p>${esc(lead.body)}</p>
      <div class="dialog-actions left">
        ${ready ? `<button type="button" class="btn-primary" data-act="open-finale">${icon('star')} Solve the Meridian Vault!</button>` : ''}
        ${lead.loc && lead.loc !== s.loc ? `<button type="button" class="btn-primary" data-act="plan-to:${lead.loc}">${icon('map')} Travel to ${esc(DEST_BY_ID[lead.loc].short)}</button>` : ''}
      </div>
    </div>

    <div class="act-list">
      ${
        story
          ? chapters
              .slice(0, story.chapter)
              .reverse()
              .map((ch) => {
                const decision = ch.scenes.at(-1),
                  n = decision[2];
                const chosen = decision[0] === 'fork' ? ' · ' + options[n][story[decisions[n]] - 1] : '';
                return `<div class="act-item done"><span class="act-mark">${icon('done')}</span><div><strong>${esc(ch.title + chosen)}</strong><small>${esc(ch.note)}</small></div></div>`;
              })
              .join('')
          : ''
      }
      ${(story ? [] : MYSTERY_ACTS)
        .map((act) => {
          const done = act.check(s);
          return `<div class="act-item ${done ? 'done' : ''}">
          <span class="act-mark">${done ? icon('done') : icon('spark')}</span>
          <div><strong>${esc(act.title)}</strong><small>${esc(act.goal)}</small></div>
        </div>`;
        })
        .join('')}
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
      <div><small>Finds</small><strong>${s.spots.length}/108</strong></div>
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

export function renderVictory(s) {
  const [title, story] = conclusion(s);
  return `
      <article class="edition">
      <div class="masthead"><span>Oxford</span><strong>The Channel Gazette</strong><span>Extra</span></div>
      <span class="eyebrow">The Folio of Two Crowns · Recovered</span>
      <h2 id="dialogTitle" tabindex="-1">${title}</h2>
      <div class="front-page"><div class="press-photo"><img src="./assets/bodleian.webp" alt="">
      ${s.intel?.story?.edition?'<canvas aria-hidden="true" width="768" height="480"></canvas>':''}</div><p class="lead-copy">${story}</p></div></article>
      ${stuntTotal(s) ? '<p>Stunt bonus included · +' + stuntTotal(s) + '</p>' : ''}
      <div class="passport-stats case-totals">
        ${s.intel?.story ? `<div><small>Story scenes</small><strong>${progress(s.intel.story)}</strong></div>` : ''}
        <div><small>Seals recovered</small><strong>${s.stamps.length}/6</strong></div>
        <div><small>Explorer Score</small><strong>${computeScore(s).toLocaleString()}</strong></div>
        <div><small>Stops Visited</small><strong>${s.visited.length}/${LOCATIONS.length}</strong></div>
        <div><small>Trivia Mastered</small><strong>${s.trivia.length}/${LOCATIONS.length}</strong></div>
        <div><small>Puzzles Solved</small><strong>${s.puzzles.length}/8</strong></div>
      </div>
      <div class="dialog-actions">
        <button type="button" class="btn-secondary" data-act="open-passport">View Passport</button>
        <button type="button" class="btn-primary" data-act="close-dialog">Continue Grand Tour</button>
      </div>
  `;
}

export function renderHelpDialog() {
  return `
    <span class="eyebrow">Field guide</span>
    <h2 id="dialogTitle" tabindex="-1">On the Fox’s trail</h2>
    <div class="help-list">
      <p>Catch the flying photo and jump the café table. Use the back arrow to skip. At the Louvre, move the time slider or use ← → to scrub, ↑ to change view and Enter to catch a lie.</p>
      <p>Start a fresh hunt for The Night Edition. Each chapter saves after every scene. Follow the gold lead to resume. Open the journal from the board to review your choices. The three decisions at the curtain, the club and the press are permanent for that case.</p>
      <p>Follow the gold lead for the next challenge. Sweep the painting with the lens to find four details at each stop. Tap a detail to investigate or see which gadget it needs.</p>
      <p>Unlock the UV torch on the Paris chase or your first seal. The first four seals also bring a camera, receiver, wheel and hook. Revisit earlier stops to open hidden routes.</p>
      <p>Board connects four finds. Visit the safehouse to trade two diamonds for an upgrade. Follow the Fox signal to intercept or set a trap to recover your torch.</p><p>Notes holds your finds and optional trivia. Turn on Explorer in Settings to pick routes, manage fares and rest overnight.</p>
      <p>Gamepad · Move with the D-pad or left stick, press south to act, east to leave, and the shoulders to focus. In a scene, north follows the lead and west opens the map.</p>
      <p>Swipe to pan. Use arrows or WASD to move, Enter or Space to act, numbers for tools, Tab to focus, H for help and Escape to pause. M opens the map, C the board and P the passport.</p>
    </div>`;
}

export function renderSettingsDialog(
  s,
  { saveStatus, hasRankings, hasPrivacy, isPaused, relaxed, explorer },
) {
  return `
    <span class="eyebrow">The Channel Cipher</span>
    <h2 id="dialogTitle" tabindex="-1">${isPaused ? 'Paused · Game Menu' : 'Settings &amp; Audio'}</h2>
    <div class="mix-panel">
      <label class="mix-row check"><span>Reduced motion · steady camera and normal speed</span>
        <input type="checkbox" id="motionCheck" ${document.documentElement.classList.contains('steady') ? 'checked' : ''} ${matchMedia('(prefers-reduced-motion: reduce)').matches ? 'disabled' : ''}>
      </label>
      <label class="mix-row check"><span>Relaxed · no pursuit clock or theft</span>
        <input type="checkbox" id="relaxedCheck" ${relaxed ? 'checked' : ''}>
      </label>
      <label class="mix-row check"><span>Explorer · plan routes &amp; pay fares</span>
        <input type="checkbox" id="explorerCheck" ${explorer ? 'checked' : ''}>
      </label>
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
      <a class="choice-btn" href="/">Back to Open Slop Arcade ↗</a>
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
      ${lead.finale ? `<button type="button" class="btn-primary" data-act="open-finale">Open the vault</button>` : ''}
      ${lead.loc && lead.loc !== s.loc ? `<button type="button" class="btn-primary" data-act="plan-to:${lead.loc}">${icon('map')} Travel there</button>` : ''}
      ${lead.puzzle && lead.loc === s.loc ? `<button type="button" class="btn-primary" data-act="open-puzzle:${lead.puzzle}">${icon('puzzle')} Open Puzzle</button>` : ''}
      <button type="button" class="btn-secondary" data-act="close-dialog">Close</button>
    </div>
  `;
}
