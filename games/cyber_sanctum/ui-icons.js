/**
 * Illustrated dual-tone glowing SVG RPG spell, weapon, potion, portal, slot,
 * blessing, attribute, and cyber-operative paper-doll icons for Cyber Sanctum.
 */
const WRAP = (gradA, gradB, uid, inner) =>
  `<svg class="svg-skill-art" viewBox="0 0 64 64" aria-hidden="true"><defs>` +
  `<radialGradient id="bg_${uid}" cx="50%" cy="45%" r="58%"><stop offset="0%" stop-color="${gradA}" stop-opacity="0.42"/><stop offset="100%" stop-color="#07070d" stop-opacity="0.96"/></radialGradient>` +
  `<linearGradient id="fg_${uid}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#ffffff"/><stop offset="48%" stop-color="${gradA}"/><stop offset="100%" stop-color="${gradB}"/></linearGradient>` +
  `</defs><rect x="2" y="2" width="60" height="60" rx="8" fill="url(#bg_${uid})"/>${inner}</svg>`;

export const PRIMARY_ICONS = {
  bolt: WRAP('#3bf0ff', '#1c6bff', 'p_bolt',
    `<circle cx="32" cy="30" r="18" fill="none" stroke="#3bf0ff" stroke-opacity="0.35" stroke-width="1.6" stroke-dasharray="5 3"/>` +
    `<path d="M16 48 L34 30 M32 14 L40 24 L50 32 L38 36 L30 46 L28 34 L16 30 L28 26 Z" fill="url(#fg_p_bolt)" stroke="#dffbff" stroke-width="1.4" stroke-linejoin="round"/>`),
  cleave: WRAP('#ff2e7e', '#990d3c', 'p_cleave',
    `<path d="M12 48 Q26 16 52 12 Q40 28 22 52 Z" fill="url(#fg_p_cleave)" stroke="#ffd6e6" stroke-width="1.5"/>` +
    `<path d="M10 38 Q28 10 54 18" fill="none" stroke="#ffffff" stroke-opacity="0.7" stroke-width="2.2" stroke-linecap="round"/>`),
  hammer: WRAP('#ffbe3b', '#c75b12', 'p_hammer',
    `<path d="M16 50 L36 30" stroke="#e5b96e" stroke-width="5" stroke-linecap="round"/>` +
    `<rect x="26" y="12" width="26" height="16" rx="3" transform="rotate(42 39 20)" fill="url(#fg_p_hammer)" stroke="#fff3cf" stroke-width="1.6"/>` +
    `<circle cx="40" cy="22" r="5" fill="#ffffff" fill-opacity="0.8"/>`),
  revolver: WRAP('#b86bff', '#5b1bc4', 'p_rev',
    `<path d="M12 36 L38 20 L44 26 L26 37 L22 48 L14 45 Z" fill="url(#fg_p_rev)" stroke="#f0dcff" stroke-width="1.4" stroke-linejoin="round"/>` +
    `<circle cx="48" cy="18" r="6" fill="#ffcf6e"/><path d="M44 18 L56 12 M46 22 L56 22" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>`),
  lance: WRAP('#2dffb5', '#0c7d56', 'p_lance',
    `<path d="M14 52 L42 18" stroke="#9be8ce" stroke-width="3.8" stroke-linecap="round"/>` +
    `<path d="M36 14 Q54 16 52 36 Q44 25 32 22 Z" fill="url(#fg_p_lance)" stroke="#e2fff3" stroke-width="1.5"/>`),
};

export const CLASS_SKILL_ICONS = {
  technomancer: [
    WRAP('#3bf0ff', '#ff47a3', 'tm_0',
      `<circle cx="32" cy="32" r="13" fill="url(#fg_tm_0)"/>` +
      `<ellipse cx="32" cy="32" rx="24" ry="9" transform="rotate(-28 32 32)" fill="none" stroke="#ffffff" stroke-width="2.2"/>` +
      `<ellipse cx="32" cy="32" rx="24" ry="9" transform="rotate(34 32 32)" fill="none" stroke="#3bf0ff" stroke-width="2"/>`),
    WRAP('#4ef2ff', '#2563eb', 'tm_1',
      `<path d="M14 42 L28 32 L18 22 M28 46 L46 32 L28 18" fill="none" stroke="url(#fg_tm_1)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<circle cx="48" cy="32" r="5" fill="#ffffff"/>`),
    WRAP('#9d5cff', '#2b095c', 'tm_2',
      `<ellipse cx="32" cy="32" rx="22" ry="12" transform="rotate(-20 32 32)" fill="none" stroke="url(#fg_tm_2)" stroke-width="3.5"/>` +
      `<circle cx="32" cy="32" r="9" fill="#06030d" stroke="#e4c7ff" stroke-width="2"/>`),
  ],
  ronin: [
    WRAP('#ff2e7e', '#ff8c42', 'rn_0',
      `<path d="M10 46 L54 18" stroke="url(#fg_rn_0)" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M18 52 L56 28 M10 34 L44 12" stroke="#ffd1e3" stroke-width="2" stroke-linecap="round"/>`),
    WRAP('#ff3d8b', '#3bf0ff', 'rn_1',
      `<path d="M32 10 A22 22 0 1 1 12 40" fill="none" stroke="url(#fg_rn_1)" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M32 54 A22 22 0 0 1 52 24" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>` +
      `<circle cx="32" cy="32" r="5" fill="#ff2e7e"/>`),
    WRAP('#ff245c', '#ffb838', 'rn_2',
      `<path d="M32 10 L44 26 L38 28 L48 46 L32 40 L16 46 L26 28 L20 26 Z" fill="url(#fg_rn_2)" stroke="#fff0d4" stroke-width="1.5" stroke-linejoin="round"/>`),
  ],
  paladin: [
    WRAP('#ffbe3b', '#ff5722', 'pl_0',
      `<ellipse cx="32" cy="44" rx="22" ry="8" fill="none" stroke="url(#fg_pl_0)" stroke-width="3.5"/>` +
      `<path d="M32 10 L32 40 M22 28 L32 42 L42 28" fill="none" stroke="#fff4cc" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`),
    WRAP('#ffd15c', '#3bf0ff', 'pl_1',
      `<path d="M32 10 L50 18 V33 C50 45 41 52 32 56 C23 52 14 45 14 33 V18 Z" fill="url(#fg_pl_1)" stroke="#ffffff" stroke-width="1.8"/>` +
      `<path d="M32 18 V46 M21 29 H43" stroke="#1a1408" stroke-width="3.5" stroke-linecap="round"/>`),
    WRAP('#ffe484', '#ff881b', 'pl_2',
      `<rect x="24" y="8" width="16" height="42" fill="url(#fg_pl_2)" opacity="0.9"/>` +
      `<ellipse cx="32" cy="50" rx="20" ry="6" fill="#fff6cc"/>`),
  ],
  hexslinger: [
    WRAP('#b86bff', '#ff3d9a', 'hx_0',
      `<path d="M32 50 L14 18 M32 50 L26 14 M32 50 L38 14 M32 50 L50 18" stroke="url(#fg_hx_0)" stroke-width="3.4" stroke-linecap="round"/>` +
      `<circle cx="14" cy="18" r="3.5" fill="#fff"/><circle cx="26" cy="14" r="3.5" fill="#fff"/><circle cx="38" cy="14" r="3.5" fill="#fff"/><circle cx="50" cy="18" r="3.5" fill="#fff"/>`),
    WRAP('#3bf0ff', '#b86bff', 'hx_1',
      `<polygon points="32,12 46,26 32,40 18,26" fill="url(#fg_hx_1)" stroke="#ffffff" stroke-width="1.6"/>` +
      `<circle cx="18" cy="48" r="5" fill="#3bf0ff"/><circle cx="46" cy="48" r="5" fill="#3bf0ff"/>`),
    WRAP('#e39cff', '#5f17d6', 'hx_2',
      `<line x1="8" y1="48" x2="56" y2="16" stroke="url(#fg_hx_2)" stroke-width="7" stroke-linecap="round"/>` +
      `<line x1="8" y1="48" x2="56" y2="16" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>` +
      `<circle cx="46" cy="23" r="10" fill="none" stroke="#ffd8ff" stroke-width="2"/>`),
  ],
  necrorigger: [
    WRAP('#2dffb5', '#0f8a5f', 'nr_0',
      `<circle cx="32" cy="28" r="10" fill="url(#fg_nr_0)" stroke="#e6fff5" stroke-width="1.5"/>` +
      `<ellipse cx="32" cy="28" rx="22" ry="7" fill="none" stroke="#2dffb5" stroke-width="2.2"/>` +
      `<circle cx="28" cy="28" r="2.2" fill="#06140f"/><circle cx="36" cy="28" r="2.2" fill="#06140f"/>` +
      `<path d="M24 44 L20 54 M40 44 L44 54" stroke="#2dffb5" stroke-width="3" stroke-linecap="round"/>`),
    WRAP('#3dff9e', '#8b3dff', 'nr_1',
      `<circle cx="32" cy="32" r="18" fill="none" stroke="url(#fg_nr_1)" stroke-width="3" stroke-dasharray="6 4"/>` +
      `<circle cx="24" cy="26" r="4" fill="#3dff9e"/><circle cx="39" cy="24" r="3.5" fill="#b86bff"/><circle cx="34" cy="38" r="4.5" fill="#3dff9e"/><circle cx="22" cy="39" r="3" fill="#fff"/>`),
    WRAP('#5effc8', '#ff477e', 'nr_2',
      `<polygon points="32,10 52,32 32,54 12,32" fill="none" stroke="url(#fg_nr_2)" stroke-width="3.5"/>` +
      `<circle cx="32" cy="32" r="9" fill="#ffffff"/><path d="M32 6 V18 M32 46 V58 M6 32 H18 M46 32 H58" stroke="#2dffb5" stroke-width="2.5"/>`),
  ],
};

export const UTILITY_ICONS = {
  hpPot: WRAP('#ff3868', '#8f0a28', 'u_hp',
    `<rect x="26" y="10" width="12" height="7" rx="2" fill="#d8ab5c"/>` +
    `<path d="M25 17 H39 L47 31 C49 42 43 52 32 52 C21 52 15 42 17 31 Z" fill="url(#fg_u_hp)" stroke="#ffd6e0" stroke-width="1.6"/>` +
    `<path d="M32 28 V42 M25 35 H39" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>`),
  fluxPot: WRAP('#38b6ff', '#1340a8', 'u_fx',
    `<rect x="26" y="10" width="12" height="7" rx="2" fill="#d8ab5c"/>` +
    `<polygon points="26,17 38,17 48,34 38,52 26,52 16,34" fill="url(#fg_u_fx)" stroke="#d9f4ff" stroke-width="1.6"/>` +
    `<polygon points="32,24 38,34 32,44 26,34" fill="#ffffff" opacity="0.85"/>`),
  portal: WRAP('#4ef2ff', '#7a3cff', 'u_tp',
    `<ellipse cx="32" cy="32" rx="15" ry="22" fill="none" stroke="url(#fg_u_tp)" stroke-width="4.2"/>` +
    `<ellipse cx="32" cy="32" rx="8" ry="14" fill="#bffaff" opacity="0.8"/>`),
  evade: WRAP('#38e8ff', '#ffd166', 'u_ev',
    `<path d="M12 42 L28 32 L12 22 M28 46 L48 32 L28 18" fill="none" stroke="url(#fg_u_ev)" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<circle cx="50" cy="32" r="4.5" fill="#ffffff"/>`),
};

export const SLOT_EMBLEMS = {
  helm: WRAP('#d8ab5c', '#5a4320', 'sl_helm',
    `<path d="M18 38 V26 C18 16 46 16 46 26 V38 L40 46 H24 Z" fill="none" stroke="url(#fg_sl_helm)" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<path d="M22 29 H42 M32 20 V44" stroke="#f6dfa8" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round"/>`),
  weapon: WRAP('#f0c35a', '#7c4c18', 'sl_weap',
    `<path d="M16 48 L46 16 M40 14 L50 14 L50 24" fill="none" stroke="url(#fg_sl_weap)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M19 37 L27 45 M13 51 L21 43" stroke="#f6dfa8" stroke-width="2.4" stroke-linecap="round"/>`),
  armor: WRAP('#d8ab5c', '#5a4320', 'sl_arm',
    `<path d="M22 14 L32 19 L42 14 L50 22 L45 30 V48 H19 V30 L14 22 Z" fill="none" stroke="url(#fg_sl_arm)" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<circle cx="32" cy="31" r="5" fill="none" stroke="#38e8ff" stroke-opacity="0.75" stroke-width="2"/>`),
  boots: WRAP('#d8ab5c', '#5a4320', 'sl_boot',
    `<path d="M24 14 H36 V34 L48 41 V48 H18 V38 L24 33 Z" fill="none" stroke="url(#fg_sl_boot)" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<path d="M21 43 H45" stroke="#f6dfa8" stroke-opacity="0.6" stroke-width="2"/>`),
  implant: WRAP('#38e8ff', '#1b568f', 'sl_imp',
    `<rect x="20" y="20" width="24" height="24" rx="4" fill="none" stroke="url(#fg_sl_imp)" stroke-width="2.6"/>` +
    `<circle cx="32" cy="32" r="5" fill="#8af4ff"/>` +
    `<path d="M26 12 V20 M38 12 V20 M26 44 V52 M38 44 V52 M12 26 H20 M12 38 H20 M44 26 H52 M44 38 H52" stroke="#38e8ff" stroke-width="2.2" stroke-linecap="round"/>`),
  relic: WRAP('#c266ff', '#581f99', 'sl_rel',
    `<polygon points="32,11 49,32 32,53 15,32" fill="none" stroke="url(#fg_sl_rel)" stroke-width="2.6"/>` +
    `<circle cx="32" cy="32" r="6" fill="none" stroke="#ffe082" stroke-width="2.2"/>`),
};

export const BLESSING_ICONS = {
  1: WRAP('#38e8ff', '#2563eb', 'bl_1',
    `<circle cx="32" cy="32" r="19" fill="none" stroke="#38e8ff" stroke-width="2" stroke-dasharray="5 3"/>` +
    `<path d="M35 12 L22 33 H33 L27 52 L44 29 H33 Z" fill="url(#fg_bl_1)" stroke="#ffffff" stroke-width="1.4" stroke-linejoin="round"/>`),
  2: WRAP('#3dff9e', '#0d8a59', 'bl_2',
    `<path d="M32 10 L50 18 V33 C50 45 41 52 32 56 C23 52 14 45 14 33 V18 Z" fill="url(#fg_bl_2)" stroke="#e6fff4" stroke-width="1.8"/>` +
    `<path d="M32 20 V44 M21 31 H43" stroke="#082419" stroke-width="3.6" stroke-linecap="round"/>`),
  3: WRAP('#ffd166', '#d97706', 'bl_3',
    `<polygon points="32,10 38,24 53,26 41,36 45,51 32,43 19,51 23,36 11,26 26,24" fill="url(#fg_bl_3)" stroke="#fff7db" stroke-width="1.5" stroke-linejoin="round"/>`),
};

export function heroRigSilhouetteSVG(classId, color = '#38e8ff', secondary = '#ffd166', equippedMap = {}) {
  const lit = slot => Boolean(equippedMap?.[slot]);
  const node = (cx, cy, slot) => {
    const active = lit(slot);
    const col = active ? color : '#7a6848';
    return `<circle cx="${cx}" cy="${cy}" r="${active ? 5.2 : 4}" fill="${active ? '#ffffff' : '#12101c'}" stroke="${col}" stroke-width="2"/>` +
      (active ? `<circle cx="${cx}" cy="${cy}" r="9.5" fill="none" stroke="${col}" stroke-opacity="0.45" stroke-width="1.2"/>` : '');
  };
  return `<svg class="paperdoll-rig-svg" viewBox="0 0 180 230" aria-hidden="true">
    <defs>
      <radialGradient id="pd_aura" cx="50%" cy="46%" r="52%">
        <stop offset="0%" stop-color="${color}" stop-opacity="0.26"/>
        <stop offset="62%" stop-color="${secondary}" stop-opacity="0.08"/>
        <stop offset="100%" stop-color="#07060d" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="pd_body" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${color}" stop-opacity="0.42"/>
        <stop offset="100%" stop-color="${secondary}" stop-opacity="0.16"/>
      </linearGradient>
    </defs>
    <rect width="180" height="230" fill="url(#pd_aura)"/>
    <!-- Gothic Astrolabe Rose Circles -->
    <circle cx="90" cy="108" r="72" fill="none" stroke="rgba(214,170,92,0.22)" stroke-width="1"/>
    <circle cx="90" cy="108" r="56" fill="none" stroke="${color}" stroke-opacity="0.28" stroke-width="1.2" stroke-dasharray="5 4"/>
    <polygon points="90,26 154,108 90,190 26,108" fill="none" stroke="rgba(214,170,92,0.18)" stroke-width="1"/>
    <!-- Neural Conduit Lines to 6 Equipment Sockets -->
    <path d="M90 42 L26 42 M90 88 L154 42 M62 108 L18 115 M118 108 L162 115 M76 186 L24 190 M104 186 L156 190" stroke="${color}" stroke-opacity="0.32" stroke-width="1.2" stroke-dasharray="3 3"/>
    <!-- Armored Cyber-Operative Silhouette -->
    <path d="M90 30 C99 30 104 37 104 46 C104 54 98 60 90 60 C82 60 76 54 76 46 C76 37 81 30 90 30 Z" fill="url(#pd_body)" stroke="${color}" stroke-width="1.6"/>
    <path d="M64 68 L90 62 L116 68 L128 96 L116 128 L108 122 L112 96 L104 88 L106 134 L114 192 L98 194 L93 144 H87 L82 194 L66 192 L74 134 L76 88 L68 96 L72 122 L64 128 L52 96 Z" fill="url(#pd_body)" stroke="rgba(246,225,184,0.68)" stroke-width="1.5" stroke-linejoin="round"/>
    <!-- Reactor Heart Sigil -->
    <polygon points="90,76 99,88 90,100 81,88" fill="${secondary}" fill-opacity="0.65" stroke="#ffffff" stroke-width="1.1"/>
    <!-- 6 Socket Resonance Nodes -->
    ${node(90, 44, 'helm')}
    ${node(60, 114, 'weapon')}
    ${node(90, 108, 'armor')}
    ${node(102, 72, 'implant')}
    ${node(75, 188, 'boots')}
    ${node(120, 124, 'relic')}
  </svg>`;
}
