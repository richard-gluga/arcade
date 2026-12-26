import { neonRequiem as contract } from './save-contract.js';

// These functions do not upload, alter a local outbox or touch identity. The
// shared SaveClient remains the only owner of persistence and account state.
export { contract };
export const readCheckpoint = snapshot => snapshot === null ? contract.emptyState() : contract.normalize(snapshot);

export function commitStory(profile, command) {
  if (profile?.version !== 4 || !contract.validState(profile)) throw new TypeError('Invalid campaign checkpoint.');
  const later=command?.type==='equipment'||command?.type==='puzzle'||Object.hasOwn(command?.type==='encounter'?contract.journey.ENCOUNTERS:contract.journey.EVENTS,command?.id);
  const result = later?contract.journey.reduceJourney(profile,command):contract.campaign.reduceCampaign(profile, command);
  if (!result.changed) return result;
  result.profile.quest = contract.questForCampaign(result.profile.campaign);
  if (!contract.validState(result.profile)) throw new Error('Story transition produced an invalid checkpoint.');
  return result;
}

export function checkpointAt(profile, position) {
  if (!position || !Number.isFinite(position.x) || !Number.isFinite(position.y)) throw new TypeError('Invalid checkpoint position.');
  const next = readCheckpoint(profile);
  next.x = Math.round(position.x); next.y = Math.round(position.y);
  if (!contract.validState(next)) throw new TypeError('Invalid exploration checkpoint.');
  return next;
}

const locations = { market: 'Lantern District', clinic: 'Mira’s clinic', reactor: 'Reactor intake', reactor_gallery: 'Maintenance galleries', reactor_heart: 'Heart chamber' };
export function checkpointSummary(snapshot) {
  if (snapshot === null) return 'A new journey';
  if (!contract.validState(snapshot)) return 'Unrecognized save · preserved for a compatible version';
  const profile = readCheckpoint(snapshot), chapter = contract.journey.chapter(profile);
  const lead = chapter === 2&&!profile.journey.events.length ? ' · Next: trace the signal to Switchyard' : '';
  const level = Math.min(20, 1 + Math.floor(Math.sqrt(profile.xp / 80)));
  const ending=profile.journey.choices.memory_policy,preparation=profile.journey.preparation;
  const history=ending?` · ${ending==='archive'?'Living archive':'Network retired'}`:'';
  const help=preparation?preparation.legacy?' · Finale assistance not recorded':` · Finale help: ${preparation.help.length}`:'';
  return `Chapter ${chapter} · Level ${level} · ${locations[profile.area]??profile.area.replaceAll('_',' ')}${lead}${history}${help}`;
}
