// Realistic public transport route, duration, fare, Navigo Day Pass, and London Oyster cap engine.

import { DEST_BY_ID, REGIONS } from './data-world.js';
import { LIMITS } from './contract.js';

// Real approximate geographic coordinates (lat, lon) for realistic km & timing calculations!
export const COORDS = Object.freeze({
  // Paris
  eiffel: [48.8584, 2.2945],
  arc: [48.8738, 2.2950],
  seine: [48.8575, 2.3414],
  cite: [48.8534, 2.3488],
  louvre: [48.8606, 2.3376],
  orsay: [48.8600, 2.3266],
  opera: [48.8719, 2.3316],
  passages: [48.8669, 2.3401],
  latin: [48.8502, 2.3422],
  montmartre: [48.8867, 2.3431],
  versailles: [48.8049, 2.1204],
  disneyland: [48.8722, 2.7758],
  // Channel
  eurostar: [50.9513, 1.8587],
  // London
  westminster: [51.5007, -0.1246],
  tower: [51.5081, -0.0759],
  city: [51.5112, -0.0836],
  'british-museum': [51.5229, -0.1270],
  legal: [51.5145, -0.1145],
  'south-ken': [51.4967, -0.1764],
  'west-end': [51.5105, -0.1260],
  mayfair: [51.5082, -0.1415],
  borough: [51.5055, -0.0910],
  'hampton-court': [51.4036, -0.3378],
  'wb-studio': [51.6906, -0.4180],
  // Oxford
  bodleian: [51.7540, -1.2540],
  'christ-church': [51.7501, -1.2558],
  'oxford-science': [51.7544, -1.2552],
});

const PARIS_LINE_NAMES = {
  M1: { label: 'Métro Line 1', color: '#f2c300' },
  M4: { label: 'Métro Line 4', color: '#bb4b9c' },
  M6: { label: 'Métro Line 6', color: '#6ec49c' },
  M7: { label: 'Métro Line 7', color: '#f39ebc' },
  M8: { label: 'Métro Line 8', color: '#c5a3ca' },
  M12: { label: 'Métro Line 12', color: '#007852' },
  RERA: { label: 'RER A Express', color: '#e2231a' },
  RERB: { label: 'RER B Express', color: '#4b92db' },
  RERC: { label: 'RER C Express', color: '#f3c300' },
};

const LONDON_LINE_NAMES = {
  JUBILEE: { label: 'Jubilee Line', color: '#868f98' },
  PICCADILLY: { label: 'Piccadilly Line', color: '#003688' },
  CENTRAL: { label: 'Central Line', color: '#e32017' },
  CIRCLE: { label: 'Circle Line', color: '#ffd300' },
  DISTRICT: { label: 'District Line', color: '#00782a' },
  NORTHERN: { label: 'Northern Line', color: '#2b2d30' },
  BAKERLOO: { label: 'Bakerloo Line', color: '#b36305' },
  ELIZABETH: { label: 'Elizabeth Line', color: '#6950a1' },
};

export function haversineKm(aId, bId) {
  const a = COORDS[aId];
  const b = COORDS[bId];
  if (!a || !b) return 1;
  const R = 6371;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(b[0] - a[0]);
  const dLon = toRad(b[1] - a[1]);
  const lat1 = toRad(a[0]);
  const lat2 = toRad(b[0]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function formatMoney(cents, currency = 'EUR') {
  const sym = currency === 'GBP' ? '£' : '€';
  const whole = Math.floor(cents / 100);
  const frac = String(cents % 100).padStart(2, '0');
  return `${sym}${whole}.${frac}`;
}

export function formatClock(minute) {
  const m = ((minute % 1440) + 1440) % 1440;
  const hh = String(Math.floor(m / 60)).padStart(2, '0');
  const mm = String(m % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function timeOfDayLabel(minute) {
  const h = Math.floor((((minute % 1440) + 1440) % 1440) / 60);
  if (h < 12) return 'Morning';
  if (h < 16) return 'Afternoon';
  if (h < 19) return 'Golden Hour';
  if (h < 22) return 'Evening';
  return 'Late Night';
}

export function formatDuration(mins) {
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
}

function pickSharedLine(fromDest, toDest, dict, fallback) {
  const shared = (fromDest.lines || []).find((l) => (toDest.lines || []).includes(l) && dict[l]);
  if (shared) return dict[shared];
  const a = (fromDest.lines || []).find((l) => dict[l]);
  const b = (toDest.lines || []).find((l) => dict[l]);
  if (a && b && a !== b) {
    return {
      label: `${dict[a].label} → ${dict[b].label}`,
      color: dict[a].color,
    };
  }
  return dict[a || b] || fallback;
}

function oysterFare(state, rawPence) {
  const spent = state.oysterDay === state.day ? state.oysterSpentPence : 0;
  const remaining = Math.max(0, LIMITS.oysterCapPence - spent);
  const actual = Math.min(rawPence, remaining);
  return {
    costCents: actual,
    cappedNote: actual === 0 ? 'Oyster £8.50 daily cap reached!' : actual < rawPence ? 'Capped at £8.50/day' : null,
  };
}

/**
 * Returns realistic public transport options from `fromId` to `toId` given current player `state`.
 * Each option: { id, mode, title, line, color, durationMin, costCents, currency, energyDelta, km, badge, note, sound, countsTowardOyster }
 */
export function getRoutes(fromId, toId, state) {
  if (fromId === toId) return [];
  const from = DEST_BY_ID[fromId];
  const to = DEST_BY_ID[toId];
  if (!from || !to) return [];

  const km = Math.max(0.2, Math.round(haversineKm(fromId, toId) * 10) / 10);
  const hasNavigo = state.navigoDay === state.day;

  // ---------- CROSS-REGION TRANSFERS ----------
  if (from.region !== to.region) {
    // Paris -> Eurostar / London
    if (from.region === 'paris' && (to.region === 'channel' || to.region === 'london')) {
      return [
        {
          id: 'eurostar-std',
          mode: 'eurostar',
          title: 'Eurostar Standard',
          line: 'Paris Gare du Nord → Channel Tunnel → St Pancras',
          color: '#f2c300',
          durationMin: 136,
          costCents: 7800,
          currency: 'EUR',
          energyDelta: -5,
          km: 492,
          badge: '300 km/h High Speed',
          note: 'Includes UK border control at Gare du Nord · 20 min under the English Channel',
          sound: 'eurostar',
        },
        {
          id: 'eurostar-plus',
          mode: 'eurostar',
          title: 'Eurostar Plus',
          line: 'Spacious seat + light meal at your seat',
          color: '#4ea8de',
          durationMin: 136,
          costCents: 12800,
          currency: 'EUR',
          energyDelta: 30,
          km: 492,
          badge: 'Restores +30 Energy',
          note: 'Priority lounge pace & complimentary bistro dining across the Channel',
          sound: 'eurostar',
        },
      ];
    }
    // Eurostar -> London (arriving at St Pancras -> any London destination)
    if (from.region === 'channel' && to.region === 'london') {
      const f = oysterFare(state, 280);
      return [
        {
          id: 'stpancras-tube',
          mode: 'tube',
          title: 'Arrive St Pancras → London Underground',
          line: `King’s Cross St Pancras → ${to.short}`,
          color: '#003688',
          durationMin: to.id === 'wb-studio' ? 48 : to.id === 'hampton-court' ? 52 : 18,
          costCents: f.costCents,
          currency: 'GBP',
          energyDelta: 0,
          km: to.id === 'wb-studio' ? 28 : to.id === 'hampton-court' ? 22 : 4.2,
          badge: f.cappedNote || 'Oyster / Contactless',
          note: 'Step beneath St Pancras’s Victorian iron roof straight onto the Underground.',
          sound: 'tube',
          countsTowardOyster: true,
        },
      ];
    }
    // London / Eurostar -> Paris (Return Eurostar!)
    if ((from.region === 'london' && to.region === 'channel') ||
        ((from.region === 'london' || from.region === 'channel') && to.region === 'paris')) {
      return [
        {
          id: 'eurostar-return',
          mode: 'eurostar',
          title: 'Eurostar Return to Paris',
          line: 'London St Pancras Int’l → Paris Gare du Nord',
          color: '#f2c300',
          durationMin: 136,
          costCents: 6600,
          currency: 'GBP',
          energyDelta: -4,
          km: 492,
          badge: '2h 16m · High Speed',
          note: 'Fast high-speed crossing back to Gare du Nord + Métro transfer.',
          sound: 'eurostar',
        },
      ];
    }
    // London -> Oxford (Day trip!)
    if ((from.region === 'london' || from.region === 'channel') && to.region === 'oxford') {
      return [
        {
          id: 'gwr-oxford',
          mode: 'rail',
          title: 'GWR Fast Train (from Paddington)',
          line: 'Great Western Railway · London Paddington → Oxford',
          color: '#0a493e',
          durationMin: 56,
          costCents: 1950,
          currency: 'GBP',
          energyDelta: 4,
          km: 90,
          badge: 'Fastest · Off-Peak',
          note: 'Scenic Thames Valley express through Reading straight into Oxford.',
          sound: 'eurostar',
        },
        {
          id: 'oxford-tube',
          mode: 'bus',
          title: 'Oxford Tube Double-Decker Coach',
          line: 'Victoria / Marble Arch → Oxford High Street',
          color: '#c8102e',
          durationMin: 100,
          costCents: 1300,
          currency: 'GBP',
          energyDelta: -4,
          km: 92,
          badge: 'Budget Coach',
          note: 'Frequent 24/7 coach dropping off right beside St Mary’s & the colleges.',
          sound: 'tube',
        },
      ];
    }
    // Oxford -> London
    if (from.region === 'oxford' && to.region === 'london') {
      return [
        {
          id: 'gwr-london',
          mode: 'rail',
          title: 'GWR Fast Train to London Paddington',
          line: 'Great Western Railway · Oxford → Paddington + Tube',
          color: '#0a493e',
          durationMin: 62,
          costCents: 1950,
          currency: 'GBP',
          energyDelta: 0,
          km: 90,
          badge: 'Fast Express',
          note: 'Direct express back to Paddington with Elizabeth line & Tube links.',
          sound: 'eurostar',
        },
        {
          id: 'oxford-tube-return',
          mode: 'bus',
          title: 'Oxford Tube Coach to London',
          line: 'Oxford High Street → Marble Arch / Victoria',
          color: '#c8102e',
          durationMin: 102,
          costCents: 1300,
          currency: 'GBP',
          energyDelta: -5,
          km: 92,
          badge: 'Budget Coach',
          note: 'Relaxed upper-deck coach ride back into central London.',
          sound: 'tube',
        },
      ];
    }
    // Direct Paris <-> Oxford via London St Pancras + Paddington
    if (from.region === 'paris' && to.region === 'oxford') {
      return [
        {
          id: 'eurostar-gwr',
          mode: 'eurostar',
          title: 'Eurostar + GWR Express via London',
          line: 'Gare du Nord → St Pancras → Paddington → Oxford',
          color: '#4ea8de',
          durationMin: 215,
          costCents: 9800,
          currency: 'EUR',
          energyDelta: -10,
          km: 582,
          badge: 'Combined Rail Ticket',
          note: 'Seamless high-speed Channel crossing connecting straight onto GWR.',
          sound: 'eurostar',
        },
      ];
    }
    if (from.region === 'oxford' && (to.region === 'paris' || to.region === 'channel')) {
      return [
        {
          id: 'gwr-eurostar',
          mode: 'eurostar',
          title: 'GWR + Eurostar via St Pancras',
          line: 'Oxford → Paddington → St Pancras → Channel Tunnel',
          color: '#4ea8de',
          durationMin: 210,
          costCents: 8400,
          currency: 'GBP',
          energyDelta: -10,
          km: 582,
          badge: 'Combined Rail Ticket',
          note: 'Fast rail transfer from Oxford to St Pancras for the Eurostar.',
          sound: 'eurostar',
        },
      ];
    }
  }

  // ---------- PARIS INTRA-CITY & EXCURSIONS ----------
  if (from.region === 'paris' && to.region === 'paris') {
    const routes = [];
    const isExcursion = to.id === 'versailles' || to.id === 'disneyland' || from.id === 'versailles' || from.id === 'disneyland';

    if (to.id === 'disneyland' || from.id === 'disneyland') {
      routes.push({
        id: 'rer-a-disney',
        mode: 'metro',
        title: 'RER A Suburban Express',
        line: 'RER A · Central Paris ↔ Marne-la-Vallée / Chessy',
        color: '#e2231a',
        durationMin: 44,
        costCents: hasNavigo ? 0 : 250,
        currency: 'EUR',
        energyDelta: -4,
        km,
        badge: hasNavigo ? 'Covered by Navigo Pass' : 'Flat €2.50 Île-de-France Ticket',
        note: 'Stops literally steps outside the Disneyland Paris park gates!',
        sound: 'metro',
      });
      routes.push({
        id: 'paris-taxi-disney',
        mode: 'taxi',
        title: 'Paris Licensed Taxi',
        line: 'Direct A4 autoroute transfer',
        color: '#d4a348',
        durationMin: 38,
        costCents: 6500,
        currency: 'EUR',
        energyDelta: 4,
        km,
        badge: 'Door-to-Door',
        note: 'Private sedan ride when traveling late after the Castle Fireworks.',
        sound: 'metro',
      });
      return routes;
    }

    if (to.id === 'versailles' || from.id === 'versailles') {
      routes.push({
        id: 'rer-c-versailles',
        mode: 'metro',
        title: 'RER C Yellow Line',
        line: 'RER C · Champ de Mars / Orsay ↔ Versailles Château Rive Gauche',
        color: '#f3c300',
        durationMin: 38,
        costCents: hasNavigo ? 0 : 250,
        currency: 'EUR',
        energyDelta: -3,
        km,
        badge: hasNavigo ? 'Covered by Navigo Pass' : 'Flat €2.50 Rail Ticket',
        note: 'Double-decker RER train running right along the Seine to the Palace gates.',
        sound: 'metro',
      });
      routes.push({
        id: 'paris-taxi-versailles',
        mode: 'taxi',
        title: 'Paris Licensed Taxi',
        line: 'Direct transfer via Pont de Sèvres',
        color: '#d4a348',
        durationMin: 32,
        costCents: 4200,
        currency: 'EUR',
        energyDelta: 4,
        km,
        badge: 'Direct Comfort',
        note: 'Comfortable private transfer straight to Place d’Armes.',
        sound: 'metro',
      });
      return routes;
    }

    const line = pickSharedLine(from, to, PARIS_LINE_NAMES, { label: 'RATP Métro', color: '#3b82f6' });
    const metroMin = Math.max(9, Math.round(7 + km * 3.4));
    routes.push({
      id: 'paris-metro',
      mode: 'metro',
      title: 'Paris Métro',
      line: line.label,
      color: line.color,
      durationMin: metroMin,
      costCents: hasNavigo ? 0 : 250,
      currency: 'EUR',
      energyDelta: -2,
      km,
      badge: hasNavigo ? 'Covered by Navigo Pass' : '€2.50 Single Ticket',
      note: `Fast underground hop to ${to.station}.`,
      sound: 'metro',
    });

    const busMin = Math.max(12, Math.round(9 + km * 5.2));
    routes.push({
      id: 'paris-bus',
      mode: 'bus',
      title: 'RATP Scenic Bus',
      line: from.river || to.river ? 'Bus 72 / 69 · Seine & Boulevards' : 'Bus 42 / 29 · Haussmann Boulevards',
      color: '#00a082',
      durationMin: busMin,
      costCents: hasNavigo ? 0 : 200,
      currency: 'EUR',
      energyDelta: 0,
      km,
      badge: hasNavigo ? 'Covered by Navigo Pass' : '€2.00 Bus Ticket',
      note: 'Street-level views of Parisian balconies, plazas, and café terraces.',
      sound: 'metro',
    });

    if (from.river && to.river) {
      routes.push({
        id: 'paris-batobus',
        mode: 'boat',
        title: 'Batobus Seine River Shuttle',
        line: 'Glass-roofed trimaran along the Seine quays',
        color: '#38bdf8',
        durationMin: Math.max(14, Math.round(10 + km * 4.5)),
        costCents: 600,
        currency: 'EUR',
        energyDelta: 6,
        km,
        badge: 'Scenic · +6 Energy',
        note: 'Glide past illuminated stone bridges directly between riverside landmarks.',
        sound: 'boat',
      });
    }

    if (!isExcursion && km <= 6.5) {
      const walkMin = Math.max(6, Math.round(km * 13.5));
      routes.push({
        id: 'paris-walk',
        mode: 'walk',
        title: 'Walk Through Paris',
        line: from.river && to.river ? 'Along the UNESCO Seine quays' : 'Historic Parisian boulevards & passages',
        color: '#63b38b',
        durationMin: walkMin,
        costCents: 0,
        currency: 'EUR',
        energyDelta: -Math.min(12, Math.max(2, Math.round(km * 2))),
        km,
        badge: 'Free · Scenic Stroll',
        note: 'Zero fare — spot bakeries, bookshops, and hidden courtyards on foot.',
        sound: 'walk',
      });
    }
    return routes;
  }

  // ---------- LONDON INTRA-CITY & RAIL EXCURSIONS ----------
  if (from.region === 'london' && to.region === 'london') {
    const routes = [];

    if (to.id === 'hampton-court' || from.id === 'hampton-court') {
      routes.push({
        id: 'swr-hampton',
        mode: 'rail',
        title: 'South Western Railway',
        line: 'London Waterloo ↔ Hampton Court (Zone 6)',
        color: '#1b3c87',
        durationMin: 36,
        costCents: 680,
        currency: 'GBP',
        energyDelta: -2,
        km,
        badge: 'Direct National Rail',
        note: 'Crosses the Thames right beside the Tudor palace gates.',
        sound: 'eurostar',
      });
      routes.push({
        id: 'london-cab-hampton',
        mode: 'taxi',
        title: 'London Black Cab',
        line: 'Direct ride via Richmond Park',
        color: '#d4a348',
        durationMin: 46,
        costCents: 4800,
        currency: 'GBP',
        energyDelta: 4,
        km,
        badge: 'Classic Black Cab',
        note: 'Relaxing private ride across southwest London.',
        sound: 'tube',
      });
      return routes;
    }

    if (to.id === 'wb-studio' || from.id === 'wb-studio') {
      routes.push({
        id: 'lnr-wb',
        mode: 'rail',
        title: 'London Northwestern + Studio Shuttle',
        line: 'London Euston ↔ Watford Junction (20m) + Shuttle Bus (15m)',
        color: '#006853',
        durationMin: 45,
        costCents: 1450,
        currency: 'GBP',
        energyDelta: -3,
        km,
        badge: 'Official Rail + Shuttle',
        note: 'Fast train from Euston with frequent themed electric shuttle to Leavesden.',
        sound: 'eurostar',
      });
      routes.push({
        id: 'london-cab-wb',
        mode: 'taxi',
        title: 'London Black Cab / Private Transfer',
        line: 'Direct M1 transfer to Leavesden Studios',
        color: '#d4a348',
        durationMin: 50,
        costCents: 6800,
        currency: 'GBP',
        energyDelta: 4,
        km,
        badge: 'Door-to-Door',
        note: 'Direct studio entrance drop-off with zero transfers.',
        sound: 'tube',
      });
      return routes;
    }

    const line = pickSharedLine(from, to, LONDON_LINE_NAMES, { label: 'London Underground', color: '#003688' });
    const tubeFare = oysterFare(state, 280);
    routes.push({
      id: 'london-tube',
      mode: 'tube',
      title: 'London Underground (Tube)',
      line: line.label,
      color: line.color,
      durationMin: Math.max(9, Math.round(7 + km * 3.3)),
      costCents: tubeFare.costCents,
      currency: 'GBP',
      energyDelta: -2,
      km,
      badge: tubeFare.cappedNote || '£2.80 Zone 1 Contactless',
      note: `Mind the gap! Direct Underground connection to ${to.short}.`,
      sound: 'tube',
      countsTowardOyster: true,
    });

    const busFare = oysterFare(state, 175);
    routes.push({
      id: 'london-bus',
      mode: 'bus',
      title: 'Red Double-Decker Bus',
      line: 'TfL Heritage Route 11 / 15 / 24 (Upper Deck)',
      color: '#dc241f',
      durationMin: Math.max(14, Math.round(10 + km * 5.6)),
      costCents: busFare.costCents,
      currency: 'GBP',
      energyDelta: 0,
      km,
      badge: busFare.cappedNote || '£1.75 Hopper Fare',
      note: 'Grab the front upper-deck seats past Trafalgar Square, Strand, and St Paul’s.',
      sound: 'tube',
      countsTowardOyster: true,
    });

    if (from.river && to.river) {
      routes.push({
        id: 'london-boat',
        mode: 'boat',
        title: 'Uber Boat by Thames Clippers',
        line: 'RB1 Express Riverboat · Westminster ↔ London Bridge ↔ Tower',
        color: '#38bdf8',
        durationMin: Math.max(14, Math.round(9 + km * 3.8)),
        costCents: 640,
        currency: 'GBP',
        energyDelta: 8,
        km,
        badge: 'Thames Views · +8 Energy',
        note: 'Breezy open stern deck passing St Paul’s Cathedral, the Globe, and Tower Bridge.',
        sound: 'boat',
      });
    }

    if (km <= 6.5) {
      routes.push({
        id: 'london-walk',
        mode: 'walk',
        title: 'Walk Across London',
        line: from.river && to.river ? 'Thames Path & historic bridges' : 'Royal parks, squares & Victorian lanes',
        color: '#63b38b',
        durationMin: Math.max(8, Math.round(km * 13.5)),
        costCents: 0,
        currency: 'GBP',
        energyDelta: -Math.min(12, Math.max(2, Math.round(km * 2))),
        km,
        badge: 'Free · Historic Walk',
        note: 'Discover blue plaques, leafy squares, and iconic phone boxes on foot.',
        sound: 'walk',
      });
    }
    return routes;
  }

  // ---------- OXFORD LOCAL ----------
  if (from.region === 'oxford' && to.region === 'oxford') {
    const walkMin = Math.max(3, Math.round(km * 14));
    return [
      {
        id: 'oxford-walk',
        mode: 'walk',
        title: 'Stroll the Dreaming Spires',
        line: 'Cobblestone college lanes · Catte St / High St / St Aldate’s',
        color: '#63b38b',
        durationMin: walkMin,
        costCents: 0,
        currency: 'GBP',
        energyDelta: -1,
        km,
        badge: 'Free · 3–8 min Walk',
        note: 'Oxford’s historic university heart is compact and magical on foot.',
        sound: 'walk',
      },
      {
        id: 'oxford-bus',
        mode: 'bus',
        title: 'Oxford City Hop Bus',
        line: 'High Street ↔ St Aldate’s Loop',
        color: '#2563eb',
        durationMin: 6,
        costCents: 200,
        currency: 'GBP',
        energyDelta: 2,
        km,
        badge: '£2.00 Local Hop',
        note: 'Quick city bus hop if saving your energy for St Mary’s 127 tower steps!',
        sound: 'tube',
      },
    ];
  }

  return [];
}

/**
 * Checks whether the player can pay `costCents` in `currency`, allowing automatic
 * fee-free cross-currency card conversion (1 GBP ≈ 1.18 EUR) if one wallet is low.
 */
export function canAfford(state, costCents, currency) {
  if (costCents <= 0) return true;
  if (currency === 'EUR') {
    const totalEurEquiv = state.eurCents + Math.floor(state.gbpPence * 1.18);
    return totalEurEquiv >= costCents;
  }
  const totalGbpEquiv = state.gbpPence + Math.floor(state.eurCents / 1.18);
  return totalGbpEquiv >= costCents;
}

/**
 * Deducts `costCents` cleanly from primary currency wallet, spilling over at 1.18 FX if needed.
 * Returns mutated delta object `{ eurCents, gbpPence, converted }` or null if unaffordable.
 */
export function spendFunds(state, costCents, currency) {
  if (costCents <= 0) return { eurCents: state.eurCents, gbpPence: state.gbpPence, converted: false };
  if (!canAfford(state, costCents, currency)) return null;
  if (currency === 'EUR') {
    if (state.eurCents >= costCents) {
      return { eurCents: state.eurCents - costCents, gbpPence: state.gbpPence, converted: false };
    }
    const shortfallEur = costCents - state.eurCents;
    const neededGbp = Math.ceil(shortfallEur / 1.18);
    return {
      eurCents: 0,
      gbpPence: Math.max(0, state.gbpPence - neededGbp),
      converted: true,
    };
  }
  if (state.gbpPence >= costCents) {
    return { eurCents: state.eurCents, gbpPence: state.gbpPence - costCents, converted: false };
  }
  const shortfallGbp = costCents - state.gbpPence;
  const neededEur = Math.ceil(shortfallGbp * 1.18);
  return {
    eurCents: Math.max(0, state.eurCents - neededEur),
    gbpPence: 0,
    converted: true,
  };
}

export function regionCurrency(regionId) {
  return REGIONS[regionId]?.currency || 'EUR';
}
