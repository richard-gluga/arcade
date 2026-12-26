import { householdLimit, validMember } from './contract.js';
import {
  resident,
  preset,
  presets,
  kinds,
  members,
  styles,
  interests,
  coats,
  temperaments,
  skin,
  hair,
  fur,
  colours,
  isPet,
} from './residents.js';
import { icon } from './icons.js';
const $ = (id) => document.getElementById(id);
const hex = (n) => '#' + n.toString(16).padStart(6, '0');
const swatchNames = {
  tone: ['Porcelain', 'Honey', 'Amber', 'Caramel', 'Umber', 'Chestnut', 'Cocoa', 'Espresso'],
  hair: ['Ebony', 'Walnut', 'Copper', 'Golden', 'Silver', 'Ash', 'Plum', 'Rose'],
  fur: ['Honey', 'Brown', 'Snow', 'Midnight', 'Ginger', 'Grey', 'Sable', 'Cream'],
  colour: [
    'Teal',
    'Coral',
    'Blue',
    'Gold',
    'Rose',
    'Plum',
    'Olive',
    'Lagoon',
    'Cream',
    'Slate',
    'Wine',
    'Mint',
  ],
};
export function portrait(m) {
  const pet = isPet(m),
    coat = hex((pet ? fur : skin)[m.tone]),
    lock = hex((pet ? fur : hair)[m.hair]),
    shirt = hex(colours[m.colour]);
  let art;
  if (pet) {
    const ear = m.style === 4 || m.kind === 5 ? lock : coat;
    art =
      m.kind === 11
        ? [-1, 1]
            .map((s) => '<ellipse cx="' + (32 + s * 8) + '" cy="18" rx="5" ry="14" fill="' + ear + '"/>')
            .join('')
        : m.kind >= 8 || m.kind === 6
          ? '<path d="M13 33V11l18 15 20-15v24" fill="' + ear + '"/>'
          : '<path d="M17 20Q2 24 9 45q8 6 12-7M47 20q15 4 8 25-8 6-12-7" fill="' + ear + '"/>';
    art +=
      '<rect x="14" y="20" width="36" height="32" rx="15" fill="' +
      coat +
      '"/><path d="M21 50q11 6 22 0" stroke="' +
      shirt +
      '" stroke-width="5" fill="none"/><ellipse cx="32" cy="43" rx="10" ry="6" fill="#fff0d7"/><path d="m28 40 4 4 4-4Z" fill="#362535"/>';
  } else {
    art =
      '<ellipse cx="32" cy="64" rx="22" ry="15" fill="' +
      shirt +
      '"/><rect x="12" y="11" width="40" height="' +
      (m.style === 3 ? 42 : 32) +
      '" rx="14" fill="' +
      lock +
      '"/><rect x="15" y="16" width="34" height="34" rx="14" fill="' +
      coat +
      '"/><path d="M13 30Q12 6 34 11q18 0 17 18L35 20Q24 28 13 30" fill="' +
      lock +
      '"/>';
    if (m.style === 4 || m.style === 7) art += '<circle cx="32" cy="11" r="9" fill="' + lock + '"/>';
    if (m.style === 2)
      for (let j = 0; j < 4; j++)
        art +=
          '<circle cx="' +
          (17 + j * 10) +
          '" cy="' +
          (20 - Math.sin(j) * 4) +
          '" r="7" fill="' +
          lock +
          '"/>';
    if (m.kind === 3)
      art +=
        '<g fill="none" stroke="#443647"><circle cx="25" cy="34" r="6"/><circle cx="39" cy="34" r="6"/></g>';
    art +=
      '<path d="M28 42q4 4 8 0" stroke="#834134" stroke-width="1.9" fill="none" stroke-linecap="round"/>';
  }
  return (
    '<svg aria-hidden="true" class="portrait" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="' +
    shirt +
    '" opacity=".19"/>' +
    art +
    '<g fill="#302530"><circle cx="25" cy="34" r="2.2"/><circle cx="39" cy="34" r="2.2"/></g></svg>'
  );
}
export function householdUI(api) {
  const { plot, dialog, world, esc, note } = api;
  let slot, draft;
  function change(list) {
    const { pet, ...next } = plot();
    if (!api.edit({ ...next, household: list }, 0)) {
      note('This plot is full');
      return false;
    }
    api.commit(null, 'place');
    return true;
  }
  function open() {
    draft = null;
    const list = members(plot()),
      states = world.household;
    dialog(
      'Household',
      '<div class="household"><p>Residents and pets choose their own routines. Select the eye to watch them around the house.</p>' +
        '<div class="life-actions">' +
        (list.length < householdLimit
          ? '<button data-action="addPerson" class="primary">' +
            icon('plus', 17) +
            ' Resident</button><button data-action="addPet">' +
            icon('plus', 17) +
            ' Pet</button>'
          : '') +
        '<b>' +
        list.length +
        ' / ' +
        householdLimit +
        '</b></div>' +
        (list.length
          ? list
              .map((m, i) => {
                const state = states[i],
                  label = state?.label || 'Settling in';
                return (
                  '<div class="person-row"><button data-action="person:' +
                  i +
                  '" aria-label="Edit ' +
                  esc(m.name) +
                  '">' +
                  portrait(m) +
                  '<span><b>' +
                  esc(m.name) +
                  '</b> · ' +
                  kinds[m.kind] +
                  '<small>' +
                  esc(label) +
                  ' · ' +
                  (state?.level || 'Floor 1') +
                  '</small></span>' +
                  icon('adjust', 16) +
                  '</button><button data-action="observe:' +
                  i +
                  '" title="Watch ' +
                  esc(m.name) +
                  '" aria-label="Watch ' +
                  esc(m.name) +
                  '">' +
                  icon('eye', 20) +
                  '</button></div>'
                );
              })
              .join('')
          : '<h3>Move in a household</h3>' +
            presets
              .map(
                ([name], i) =>
                  '<button class="family" data-action="family:' +
                  i +
                  '"><span>' +
                  preset(i).map(portrait).join('') +
                  '</span>' +
                  name +
                  icon('right', 16) +
                  '</button>',
              )
              .join('')) +
        '<p>Try a sofa facing a TV, a swimming pool or a pet bed. Connect rooms with doors and leave space to walk.</p></div>',
    );
  }
  function editor() {
    const pet = isPet(draft),
      existing = slot < members(plot()).length;
    const choice = (title, key, values, start = 0) =>
      '<label>' +
      title +
      '<select id="person-' +
      key +
      '">' +
      values
        .map(
          (v, i) =>
            '<option value="' +
            (i + start) +
            '" ' +
            (draft[key] === i + start ? 'selected' : '') +
            '>' +
            v +
            '</option>',
        )
        .join('') +
      '</select></label>';
    const palette = (label, key, colors, paletteKey = key) =>
      '<div class="life-colours"><b>' +
      label +
      '</b>' +
      colors
        .map(
          (c, i) =>
            '<button aria-label="' +
            label +
            ' ' +
            swatchNames[paletteKey][i] +
            '" title="' +
            swatchNames[paletteKey][i] +
            '" style="--paint:' +
            hex(c) +
            '" data-action="palette' +
            key +
            ':' +
            i +
            '" aria-pressed="' +
            (draft[key] === i) +
            '"></button>',
        )
        .join('') +
      '</div>';
    dialog(
      existing ? 'Edit ' + (pet ? 'pet' : 'resident') : pet ? 'Add a pet' : 'Add a resident',
      '<div class="household personal"><div class="life-id"><div id="face">' +
        portrait(draft) +
        '</div><label>Name<input type="text" id="person-name" maxlength="20" autocomplete="off" value="' +
        esc(draft.name) +
        '"></label></div>' +
        choice(pet ? 'Pet type' : 'Age', 'kind', pet ? kinds.slice(4) : kinds.slice(0, 4), pet ? 4 : 0) +
        choice(pet ? 'Temperament' : 'Personality', 'trait', pet ? temperaments : interests) +
        choice(pet ? 'Markings' : 'Hairstyle', 'style', pet ? coats : styles) +
        palette(pet ? 'Coat' : 'Skin', 'tone', pet ? fur : skin, pet ? 'fur' : 'tone') +
        palette(pet ? 'Marking colour' : 'Hair', 'hair', pet ? fur : hair, pet ? 'fur' : 'hair') +
        palette(pet ? 'Collar' : 'Outfit', 'colour', colours) +
        '<div class="life-actions"><button data-action="household">Back</button>' +
        (existing ? '<button class="danger" data-action="moveOut">Move out</button>' : '') +
        '<button class="primary" data-action="savePerson">' +
        (existing ? 'Save changes' : 'Move in') +
        '</button></div></div>',
    );
  }
  function input(t) {
    if (!draft || !t.id.startsWith('person-')) return false;
    const key = t.id.slice(7);
    draft[key] = key === 'name' ? t.value : +t.value;
    if (key === 'kind' && isPet(draft)) {
      const next = resident(slot, draft.kind);
      draft.tone = next.tone;
      draft.style = next.style;
      editor();
    } else $('face').innerHTML = portrait(draft);
    return true;
  }
  function actions(a, n) {
    if (a === 'household') {
      if (api.photo()) api.togglePhoto();
      api.cancel();
      open();
    } else if (a === 'family') {
      if (!members(plot()).length && change(preset(n))) open();
    } else if (a === 'observe') {
      $('dialog').close();
      api.observe(n);
    } else if (['addPerson', 'addPet', 'person'].includes(a)) {
      const list = members(plot());
      slot = a === 'person' ? n : list.length;
      draft = list[slot] ? { ...list[slot] } : resident(slot, a === 'addPet' ? 4 : 0);
      editor();
    } else if (a.startsWith('palette') && draft) {
      const key = a.slice(7);
      draft[key] = n;
      for (const b of document.querySelectorAll('button[data-action^="' + a + ':"]'))
        b.setAttribute('aria-pressed', b.dataset.action === a + ':' + n);
      $('face').innerHTML = portrait(draft);
    } else if (a === 'savePerson' && draft) {
      draft.name = $('person-name').value.trim();
      if (!validMember(draft)) {
        $('person-name').focus();
        return true;
      }
      const list = members(plot()).slice();
      list[slot] = draft;
      if (change(list)) open();
    } else if (a === 'moveOut' && draft) {
      if (change(members(plot()).filter((_, i) => i !== slot))) open();
    } else return false;
    return true;
  }
  return { actions, input };
}
