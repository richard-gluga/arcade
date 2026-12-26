var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// ../slop/functions/src/contracts/neon-requiem-campaign.js
var neon_requiem_campaign_exports = {};
__export(neon_requiem_campaign_exports, {
  OPENING_AREAS: () => OPENING_AREAS,
  OPENING_CHOICES: () => OPENING_CHOICES,
  OPENING_ENCOUNTERS: () => OPENING_ENCOUNTERS,
  OPENING_EVENTS: () => OPENING_EVENTS,
  POWER_STATES: () => POWER_STATES,
  campaignActionStatus: () => campaignActionStatus,
  campaignFromLegacy: () => campaignFromLegacy,
  chapterFor: () => chapterFor,
  freshCampaign: () => freshCampaign,
  miraStage: () => miraStage,
  openingObjective: () => openingObjective,
  reduceCampaign: () => reduceCampaign,
  validCampaign: () => validCampaign
});
var freeze = (value) => {
  if (value && typeof value === "object") {
    Object.values(value).forEach(freeze);
    Object.freeze(value);
  }
  return value;
};
var OPENING_EVENTS = freeze({
  clinic_blackout: { at: ["clinic"], requires: [] },
  clinic_supplies: { at: ["market"], requires: ["clinic_blackout"] },
  clinic_stable: { at: ["clinic"], requires: ["clinic_supplies"], grant: { potions: 2, ethers: 1 }, recover: "party" },
  lyra_joined: { at: ["market"], requires: ["clinic_stable"], recover: "lyra" },
  gate_opened: { at: ["market"], requires: ["lyra_joined"] },
  intake_chart: { at: ["reactor"], requires: ["gate_opened"] },
  service_latched: { at: ["reactor_gallery"], requires: ["intake_chart"], cleared: ["intake_drone"], power: "service" },
  containment_safe: { at: ["reactor_gallery"], requires: ["service_latched"], cleared: ["gallery_sentinel"] },
  shortcut_opened: { at: ["reactor_gallery"], requires: ["containment_safe"] },
  heart_installed: { at: ["clinic"], requires: ["shortcut_opened"], cleared: ["warden"], recover: "party" },
  heart_voice: { at: ["clinic"], requires: ["heart_installed"], choice: "heart_question" },
  mira_keepsakes: { at: ["clinic"], requires: ["clinic_stable"] },
  elin_spool: { at: ["market"], requires: ["mira_keepsakes"] },
  elin_music_box: { at: ["market"], requires: ["mira_keepsakes"] },
  mira_local: { at: ["clinic"], requires: ["elin_spool", "elin_music_box"], choice: "mira_approach", recover: "party" },
  reactor_cache: { at: ["reactor_gallery"], requires: ["service_latched"], grant: { potions: 2, ethers: 1, credits: 40 } },
  maintenance_log: { at: ["reactor_gallery"], requires: ["service_latched"] }
});
var OPENING_ENCOUNTERS = freeze({
  intake_drone: { at: ["reactor"], requires: ["intake_chart"], cleared: [] },
  gallery_sentinel: { at: ["reactor_gallery"], requires: ["service_latched"], cleared: ["intake_drone"] },
  warden: { at: ["reactor_heart"], requires: ["shortcut_opened", "containment_safe"], cleared: ["gallery_sentinel"], power: "lift" }
});
var OPENING_CHOICES = freeze({ heart_question: ["people", "place"], mira_approach: ["listen", "label"] });
var OPENING_AREAS = freeze(["market", "clinic", "reactor", "reactor_gallery", "reactor_heart"]);
var POWER_STATES = freeze(["off", "service", "lift"]);
var eventIds = Object.keys(OPENING_EVENTS);
var encounterIds = Object.keys(OPENING_ENCOUNTERS);
var exact = (v, keys2) => !!v && typeof v === "object" && !Array.isArray(v) && Object.keys(v).length === keys2.length && keys2.every((k) => Object.hasOwn(v, k));
var object = (v) => !!v && typeof v === "object" && !Array.isArray(v);
var int = (v, max) => Number.isSafeInteger(v) && v >= 0 && v <= max;
var subset = (values, allowed) => Array.isArray(values) && values.length <= allowed.length && new Set(values).size === values.length && values.every((v) => allowed.includes(v));
var owns = (values, id) => values.includes(id);
var prerequisites = (campaign, definition) => definition.requires.every((id) => owns(campaign.events, id)) && (definition.cleared ?? []).every((id) => owns(campaign.encounters, id));
var freshCampaign = () => ({ version: 1, legacy: null, events: [], encounters: [], choices: {}, power: "off" });
function validCampaign(campaign) {
  if (!exact(campaign, ["version", "legacy", "events", "encounters", "choices", "power"]) || campaign.version !== 1 || !(campaign.legacy === null || int(campaign.legacy, 3)) || !subset(campaign.events, eventIds) || !subset(campaign.encounters, encounterIds) || !object(campaign.choices) || !POWER_STATES.includes(campaign.power)) return false;
  if (Object.keys(campaign.choices).some((key) => !Object.hasOwn(OPENING_CHOICES, key) || !OPENING_CHOICES[key].includes(campaign.choices[key]))) return false;
  if (campaign.power !== "off" && !owns(campaign.events, "intake_chart")) return false;
  for (const id of campaign.events) {
    const definition = OPENING_EVENTS[id];
    if (!prerequisites(campaign, definition)) return false;
    if (definition.choice && !Object.hasOwn(campaign.choices, definition.choice) && !(id === "heart_voice" && campaign.legacy === 3)) return false;
  }
  for (const id of campaign.encounters) if (!prerequisites(campaign, OPENING_ENCOUNTERS[id])) return false;
  for (const key of Object.keys(campaign.choices)) if (!campaign.events.some((id) => OPENING_EVENTS[id].choice === key)) return false;
  if (campaign.legacy >= 1 && !owns(campaign.events, "gate_opened")) return false;
  if (campaign.legacy >= 2 && !owns(campaign.encounters, "warden")) return false;
  if (campaign.legacy === 3 && !owns(campaign.events, "heart_voice")) return false;
  return true;
}
function campaignFromLegacy(quest) {
  if (!int(quest, 3)) throw new TypeError("Unsupported prototype progress.");
  const campaign = freshCampaign();
  campaign.legacy = quest;
  const through = (last) => eventIds.slice(0, eventIds.indexOf(last) + 1);
  if (quest >= 1) campaign.events = through("gate_opened");
  if (quest >= 2) {
    campaign.events = through(quest === 3 ? "heart_voice" : "shortcut_opened");
    campaign.encounters = [...encounterIds];
    campaign.power = "lift";
  }
  return campaign;
}
var chapterFor = (campaign) => owns(campaign.events, "heart_voice") ? 2 : 1;
function openingObjective(campaign) {
  const done = (id) => owns(campaign.events, id), cleared2 = (id) => owns(campaign.encounters, id);
  if (!done("clinic_blackout")) return "clinic";
  if (!done("clinic_supplies")) return "parcel";
  if (!done("clinic_stable")) return "delivery";
  if (!done("lyra_joined")) return "recruit";
  if (!done("gate_opened")) return "gate";
  if (!done("intake_chart")) return "chart";
  if (!cleared2("intake_drone")) return "drone";
  if (!done("service_latched")) return "service";
  if (!cleared2("gallery_sentinel")) return "sentinel";
  if (!done("containment_safe")) return "containment";
  if (!done("shortcut_opened")) return "shortcut";
  if (!cleared2("warden")) return campaign.power === "lift" ? "warden" : "lift";
  if (!done("heart_installed")) return "return";
  if (!done("heart_voice")) return "voice";
  return "switchyard";
}
function miraStage(campaign) {
  const done = (id) => owns(campaign.events, id);
  return done("mira_local") ? "brinewake_later" : done("elin_spool") && done("elin_music_box") ? "return" : done("mira_keepsakes") ? "objects" : done("clinic_stable") ? "available" : "unavailable";
}
function request(campaign, command, area) {
  if (!object(command)) return { reason: "invalid_command" };
  if (command.type === "power") {
    if (!exact(command, ["type", "value"]) || !POWER_STATES.includes(command.value)) return { reason: "invalid_command" };
    if (area !== "reactor") return { reason: "wrong_location" };
    if (!owns(campaign.events, "intake_chart")) return { reason: "missing_prerequisite" };
    return { reason: campaign.power === command.value ? "unchanged" : null };
  }
  if (!["event", "encounter"].includes(command.type) || typeof command.id !== "string") return { reason: "invalid_command" };
  const definitions = command.type === "event" ? OPENING_EVENTS : OPENING_ENCOUNTERS;
  if (!Object.hasOwn(definitions, command.id)) return { reason: "unknown_content" };
  const definition = definitions[command.id];
  if (!exact(command, definition.choice ? ["type", "id", "choice"] : ["type", "id"])) return { reason: definition.choice && !Object.hasOwn(command, "choice") ? "choice_required" : "invalid_command" };
  if (owns(command.type === "event" ? campaign.events : campaign.encounters, command.id)) return { reason: "already_committed" };
  if (definition.choice && !OPENING_CHOICES[definition.choice].includes(command.choice)) return { reason: "invalid_choice" };
  if (!definition.at.includes(area)) return { reason: "wrong_location" };
  if (!prerequisites(campaign, definition)) return { reason: "missing_prerequisite" };
  if (definition.power && campaign.power !== definition.power) return { reason: "wrong_power" };
  return { definition, reason: null };
}
function campaignActionStatus(campaign, command, area) {
  if (!validCampaign(campaign)) return "invalid_campaign";
  return request(campaign, command, area).reason ?? "ready";
}
function reduceCampaign(profile, command) {
  if (!object(profile) || !validCampaign(profile.campaign) || !int(profile.xp, 99999) || !int(profile.potions, 99) || !int(profile.ethers, 99) || !int(profile.credits, 999999)) throw new TypeError("Invalid campaign profile.");
  const { definition, reason } = request(profile.campaign, command, profile.area);
  if (reason) return { changed: false, reason, profile };
  const next = structuredClone(profile), campaign = next.campaign;
  if (command.type === "power") campaign.power = command.value;
  else {
    campaign[command.type === "event" ? "events" : "encounters"].push(command.id);
    if (definition.choice) campaign.choices[definition.choice] = command.choice;
    const oldCache = command.id === "reactor_cache" && next.chest === true;
    if (!oldCache) for (const [resource, amount] of Object.entries(definition.grant ?? {})) next[resource] = Math.min(resource === "credits" ? 999999 : 99, next[resource] + amount);
    if (command.id === "reactor_cache") next.chest = true;
    if (definition.recover) {
      const bonus = Math.min(19, Math.floor(Math.sqrt(next.xp / 80)));
      if (!Array.isArray(next.hp) || next.hp.length !== 2 || !Array.isArray(next.mp) || next.mp.length !== 2) throw new TypeError("Invalid party.");
      for (const id of definition.recover === "lyra" ? [1] : [0, 1]) {
        next.hp[id] = [170, 138][id] + bonus * 18;
        next.mp[id] = [32, 48][id] + bonus * 4;
      }
    }
  }
  if (!validCampaign(campaign)) throw new Error("Campaign transition violated its contract.");
  return { changed: true, reason: "committed", profile: next };
}

// ../slop/functions/src/contracts/neon-requiem-journey.js
var neon_requiem_journey_exports = {};
__export(neon_requiem_journey_exports, {
  AREA_GATES: () => AREA_GATES,
  ASSISTANCE: () => ASSISTANCE,
  CHOICES: () => CHOICES,
  ENCOUNTERS: () => ENCOUNTERS,
  EVENTS: () => EVENTS,
  PUZZLES: () => PUZZLES,
  actionStatus: () => actionStatus,
  chapter: () => chapter,
  freshJourney: () => freshJourney,
  has: () => has,
  migrateJourney: () => migrateJourney,
  preparationPlan: () => preparationPlan,
  reduceJourney: () => reduceJourney,
  validJourney: () => validJourney
});

// ../slop/functions/src/contracts/neon-requiem-progression.js
var neon_requiem_progression_exports = {};
__export(neon_requiem_progression_exports, {
  GEAR: () => GEAR,
  SKILLS: () => SKILLS,
  availableGear: () => availableGear,
  defaultEquipment: () => defaultEquipment,
  equipmentModifiers: () => equipmentModifiers,
  skillAvailable: () => skillAvailable,
  validEquipment: () => validEquipment
});
var freeze2 = (value) => {
  if (value && typeof value === "object") {
    Object.values(value).forEach(freeze2);
    Object.freeze(value);
  }
  return value;
};
var GEAR = freeze2({
  rescue_blade: { slot: "kai", name: "Rescue blade", requires: null, description: "A balanced rescue-service blade. No modifiers.", modifiers: {} },
  relay_blade: { slot: "kai", name: "Relay blade", requires: "tram_restored", description: "Interrupt deals 16 extra damage; ordinary physical damage falls by 4.", modifiers: { interrupt: 16, attack: -4 } },
  grounding_blade: { slot: "kai", name: "Grounding blade", requires: "floodworks_restored", description: "Kai takes 10% less damage; physical damage falls by 5.", modifiers: { damageScale: 0.9, attack: -5 } },
  field_focus: { slot: "lyra", name: "Field focus", requires: null, description: "A balanced engineer\u2019s focus. No modifiers.", modifiers: {} },
  tidal_lens: { slot: "lyra", name: "Tidal lens", requires: "floodworks_restored", description: "Mend restores 20 more HP; elemental damage loses 5 spell strength.", modifiers: { healing: 20, spell: -5 } },
  prism_focus: { slot: "lyra", name: "Prism focus", requires: "regulator_proven", description: "Elemental spells gain 7 strength; Guard restores 2 less MP.", modifiers: { spell: 7, guardMp: -2 } },
  none: { slot: "charm", name: "No shared charm", requires: null, description: "Keep the party\u2019s normal balance.", modifiers: {} },
  memorial_charm: { slot: "charm", name: "Passenger\u2019s charm", requires: "memorial_complete", description: "Begin each encounter with 20 extra Resonance; both heroes lose 2 physical damage.", modifiers: { burstStart: 20, attack: -2 } },
  seed_charm: { slot: "charm", name: "Hospice seed charm", requires: "garden_restored", description: "Guard restores 3 extra MP; elemental spell strength falls by 3.", modifiers: { guardMp: 3, spell: -3 } },
  dock_badge: { slot: "charm", name: "Dock crew badge", requires: "crew_rescued", description: "Med capsules restore 25 more HP; physical damage and spell strength fall by 1.", modifiers: { potionHealing: 25, attack: -1, spell: -1 } }
});
var SKILLS = freeze2({
  interrupt: { hero: 0, name: "Interrupt", requires: "station_access", cost: 6, target: "enemy", description: "Strike a queued command and break its announced sequence. Does not erase a boss phase." },
  anchor: { hero: 0, name: "Anchor", requires: "floodworks_restored", cost: 5, target: "ally", description: "Protect an ally until Kai\u2019s next action. Redirect part of their next hit to Kai." },
  ward: { hero: 1, name: "Ward", requires: "regulator_proven", cost: 12, target: "allies", description: "Reduce party damage for two enemy rounds. Recasting refreshes duration; it does not stack." },
  duet: { hero: 1, name: "Shared ward", requires: "lyra_repaired", cost: 0, resonance: 50, target: "allies", description: "Spend 50 Resonance to shield both heroes. Requires both heroes standing; trades away progress toward the offensive finisher." }
});
var defaultEquipment = () => ({ kai: "rescue_blade", lyra: "field_focus", charm: "none" });
var facts = (profile) => /* @__PURE__ */ new Set([...profile.campaign?.events ?? [], ...profile.journey?.events ?? []]);
function availableGear(profile, slot) {
  const earned = facts(profile);
  return Object.entries(GEAR).filter(([, gear]) => gear.slot === slot && (!gear.requires || earned.has(gear.requires))).map(([id]) => id);
}
function validEquipment(equipment, profile) {
  return !!equipment && typeof equipment === "object" && !Array.isArray(equipment) && Object.keys(equipment).length === 3 && ["kai", "lyra", "charm"].every((slot) => Object.hasOwn(equipment, slot) && typeof equipment[slot] === "string" && availableGear(profile, slot).includes(equipment[slot]));
}
function skillAvailable(profile, id, hero) {
  const skill = Object.hasOwn(SKILLS, id) ? SKILLS[id] : null;
  return !!skill && skill.hero === hero && facts(profile).has(skill.requires);
}
function equipmentModifiers(profile, hero) {
  if (hero !== 0 && hero !== 1) throw new TypeError("Unknown party member.");
  const equipment = profile.journey === void 0 ? defaultEquipment() : profile.journey.equipment;
  if (!validEquipment(equipment, profile)) throw new TypeError("Unsupported equipment selection.");
  const result = { attack: 0, spell: 0, healing: 0, interrupt: 0, damageScale: 1, guardMp: 7, potionHealing: 85, burstStart: 0 };
  for (const id of [equipment[hero === 0 ? "kai" : "lyra"], equipment.charm]) for (const [key, value] of Object.entries(GEAR[id].modifiers)) if (key === "damageScale") result[key] *= value;
  else result[key] += value;
  return result;
}

// ../slop/functions/src/contracts/neon-requiem-journey.js
var freeze3 = (v) => {
  if (v && typeof v === "object") {
    Object.values(v).forEach(freeze3);
    Object.freeze(v);
  }
  return v;
};
var event = (at, requires = [], extra = {}) => ({ at: Array.isArray(at) ? at : [at], requires, ...extra });
var EVENTS = freeze3({
  tamsin_request: event("switchyard", ["heart_voice"]),
  pell_account: event("switchyard", ["heart_voice"]),
  timetable_read: event("switchyard", ["tamsin_request"]),
  station_access: event("switchyard", ["tamsin_request", "pell_account", "timetable_read"], { grant: { potions: 3, ethers: 2 }, recover: true }),
  route_reconstructed: event("station_signals", ["station_access"], { puzzle: { signals: [1, 2, 0] } }),
  tracks_aligned: event("station_platform", ["route_reconstructed"], { cleared: ["platform_sentry"], puzzle: { tracks: "nine" } }),
  carriage_evidence: event("station_carriage", ["tracks_aligned"]),
  tram_restored: event("switchyard", ["carriage_evidence"], { cleared: ["conductor"], grant: { potions: 3, ethers: 2 }, recover: true }),
  sela_request: event("brinewake", ["tram_restored"]),
  register_reviewed: event("brinewake", ["tram_restored"]),
  floodworks_access: event("brinewake", ["sela_request", "register_reviewed"]),
  flood_lowered: event("flood_pumps", ["floodworks_access"], { puzzle: { water: 1 }, cleared: ["pump_sentry"] }),
  flood_isolated: event("flood_passage", ["flood_lowered"], { puzzle: { water: 2, grounding: true }, cleared: ["passage_sentry"] }),
  emergency_orders: event("flood_vault", ["flood_isolated"]),
  floodworks_restored: event("brinewake", ["emergency_orders"], { cleared: ["dredger"], grant: { potions: 4, ethers: 3 }, recover: true }),
  iona_account: event("glassroot", ["floodworks_restored"]),
  observatory_access: event("glassroot", ["iona_account"]),
  root_conduit: event("observatory_greenhouse", ["observatory_access"], { puzzle: { roots: "regulator" }, cleared: ["root_sentry"] }),
  lenses_aligned: event("observatory_lens", ["root_conduit"], { puzzle: { lenses: [2, 1, 0] }, cleared: ["lens_sentry"] }),
  regulator_proven: event("glassroot", ["lenses_aligned"], { cleared: ["glasshart"], grant: { potions: 4, ethers: 3 }, recover: true }),
  lyra_admission: event("glassroot", ["regulator_proven"], { choice: "lyra_response" }),
  sen_request: event("crownward", ["lyra_admission"]),
  archive_access: event("crownward", ["sen_request"], { choice: "archive_approach" }),
  archive_discrepancy: event("archive_exhibits", ["archive_access"], { puzzle: { archive: 7 } }),
  reset_location: event("archive_records", ["archive_discrepancy"]),
  voss_offer: event("archive_records", ["reset_location"], { choice: "voss_bargain" }),
  broadcast_sent: event("crownward", ["voss_offer"], { cleared: ["adjudicator"], choice: "broadcast_appeal", grant: { potions: 4, ethers: 3 }, recover: true }),
  districts_prepared: event("market", ["broadcast_sent"], { grant: { potions: 6, ethers: 4 }, recover: true }),
  distribution_balanced: event("spire_distribution", ["districts_prepared"], { puzzle: { distribution: [1, 1, 1] }, cleared: ["distribution_sentry"] }),
  choir_passage_open: event("spire_echoes", ["distribution_balanced"], { cleared: ["echo_sentry"] }),
  voss_admission: event("spire_echoes", ["choir_passage_open", "emergency_orders"]),
  voss_resolution: event("spire_echoes", ["choir_passage_open"], { choice: "voss_fate", choiceRequires: { supervised: ["voss_admission"] } }),
  ending_settled: event("spire_crown", ["voss_resolution"], { cleared: ["requiem_engine"], choice: "memory_policy", recover: true }),
  epilogue_seen: event("market", ["ending_settled"]),
  mira_records: event("brinewake", ["mira_local", "register_reviewed"]),
  mira_resolution: event("clinic", ["mira_records"], { choice: "mira_consent" }),
  ren_route: event("market", ["tram_restored"]),
  ren_manifest: event("brinewake", ["ren_route", "register_reviewed"]),
  ren_resolution: event("market", ["ren_manifest"], { choice: "ren_approach", grant: { potions: 3, ethers: 1 } }),
  orin_orders: event("station_platform", ["tram_restored"]),
  orin_colleague: event("brinewake", ["orin_orders", "floodworks_restored"]),
  orin_resolution: event("market", ["orin_colleague"], { choice: "orin_approach" }),
  tamsin_keepsake: event("station_carriage", ["carriage_evidence"]),
  tomas_wish: event("station_carriage", ["tamsin_keepsake"]),
  tamsin_resolution: event("switchyard", ["tomas_wish", "tram_restored"], { choice: "tomas_policy" }),
  edda_testimony: event("brinewake", ["register_reviewed", "floodworks_restored"]),
  edda_resolution: event("brinewake", ["edda_testimony"], { choice: "edda_record" }),
  seeds_collected: event("observatory_greenhouse", ["observatory_access"]),
  garden_restored: event("glassroot", ["seeds_collected", "regulator_proven"], { choice: "garden_use" }),
  kai_platform: event("station_platform", ["tram_restored"]),
  kai_ledger: event("flood_vault", ["emergency_orders", "kai_platform"]),
  kai_authorization: event("archive_records", ["reset_location", "kai_ledger"]),
  kai_resolution: event(["clinic", "crownward"], ["kai_authorization"], { choice: "kai_memory" }),
  lyra_switchyard: event("switchyard", ["tram_restored"]),
  lyra_brinewake: event("brinewake", ["lyra_switchyard", "floodworks_restored"]),
  lyra_glassroot: event("glassroot", ["lyra_brinewake", "regulator_proven"]),
  lyra_repaired: event("glassroot", ["lyra_glassroot", "lyra_admission"]),
  crew_rescued: event("flood_passage", ["flood_lowered"], { cleared: ["crew_sentry"], grant: { potions: 2 } }),
  memorial_signal: event("memorial_tunnel", ["tram_restored"]),
  memorial_complete: event("memorial_platform", ["memorial_signal"], { cleared: ["memorial_keeper"], grant: { ethers: 2 } }),
  rest_lantern: event("clinic", ["heart_voice"]),
  rest_switchyard: event("switchyard", ["tram_restored"]),
  rest_brinewake: event("brinewake", ["floodworks_restored"]),
  rest_glassroot: event("glassroot", ["lyra_admission"]),
  rest_crownward: event("crownward", ["broadcast_sent"])
});
var ENCOUNTERS = freeze3({
  signal_sentry: event("station_signals", ["station_access"]),
  platform_sentry: event("station_platform", ["route_reconstructed"]),
  conductor: event("station_carriage", ["carriage_evidence"], { cleared: ["signal_sentry", "platform_sentry"] }),
  pump_sentry: event("flood_pumps", ["floodworks_access"]),
  passage_sentry: event("flood_passage", ["flood_lowered"]),
  dredger: event("flood_vault", ["emergency_orders"], { cleared: ["pump_sentry", "passage_sentry"] }),
  crew_sentry: event("flood_passage", ["flood_lowered"]),
  root_sentry: event("observatory_greenhouse", ["observatory_access"]),
  lens_sentry: event("observatory_lens", ["root_conduit"]),
  glasshart: event("observatory_regulator", ["lenses_aligned"], { cleared: ["root_sentry", "lens_sentry"] }),
  archive_sentry: event("archive_exhibits", ["archive_access"]),
  records_sentry: event("archive_records", ["archive_discrepancy"]),
  adjudicator: event("archive_enforcement", ["voss_offer"]),
  distribution_sentry: event("spire_distribution", ["districts_prepared"]),
  echo_sentry: event("spire_echoes", ["distribution_balanced"]),
  requiem_engine: event("spire_crown", ["voss_resolution"], { cleared: ["distribution_sentry", "echo_sentry"] }),
  memorial_keeper: event("memorial_platform", ["memorial_signal"])
});
var CHOICES = freeze3({
  lyra_response: ["listen", "challenge"],
  archive_approach: ["official", "workers", "maintenance"],
  voss_bargain: ["reject", "question", "feign"],
  broadcast_appeal: ["neighbors", "evidence", "repairs"],
  voss_fate: ["trial", "supervised"],
  memory_policy: ["archive", "retire"],
  mira_consent: ["public", "private"],
  ren_approach: ["expose", "relief"],
  orin_approach: ["testimony", "discreet"],
  tomas_policy: ["farewell", "preserve"],
  edda_record: ["full", "context"],
  garden_use: ["food", "rehab"],
  kai_memory: ["recover", "seal"]
});
var PUZZLES = freeze3({
  signals: { at: "station_signals", requires: "station_access", default: [0, 0, 0], values: [0, 1, 2], length: 3 },
  tracks: { at: "station_platform", requires: "route_reconstructed", default: "local", values: ["local", "depot", "nine"] },
  water: { at: "flood_pumps", requires: "floodworks_access", default: 0, values: [0, 1, 2] },
  grounding: { at: "flood_passage", requires: "flood_lowered", default: false, values: [false, true] },
  roots: { at: "observatory_greenhouse", requires: "observatory_access", default: "garden", values: ["garden", "regulator"] },
  lenses: { at: "observatory_lens", requires: "root_conduit", default: [0, 0, 0], values: [0, 1, 2], length: 3 },
  archive: { at: "archive_exhibits", requires: "archive_access", default: 0, values: [0, 1, 2, 3, 4, 5, 6, 7] },
  distribution: { at: "spire_distribution", requires: "districts_prepared", default: [0, 0, 0], values: [0, 1, 2], length: 3 }
});
var AREA_GATES = freeze3({ switchyard: "heart_voice", station_signals: "station_access", station_platform: "route_reconstructed", station_carriage: "tracks_aligned", brinewake: "tram_restored", flood_pumps: "floodworks_access", flood_passage: "flood_lowered", flood_vault: "flood_isolated", glassroot: "floodworks_restored", observatory_greenhouse: "observatory_access", observatory_lens: "root_conduit", observatory_regulator: "lenses_aligned", crownward: "regulator_proven", archive_exhibits: "archive_access", archive_records: "archive_discrepancy", archive_enforcement: "reset_location", spire_distribution: "districts_prepared", spire_echoes: "distribution_balanced", spire_crown: "choir_passage_open", memorial_tunnel: "tram_restored", memorial_platform: "memorial_signal" });
var ASSISTANCE = freeze3({
  clinic_crew: { source: "mira_resolution", grant: { potions: 2 } },
  relief_route: { source: "ren_resolution", grant: { ethers: 1 } },
  checkpoint_escort: { source: "orin_resolution" },
  passenger_annotation: { source: "tamsin_resolution" },
  register_annotation: { source: "edda_resolution" },
  garden_supplies: { source: "garden_restored", grant: { potions: 2 } },
  kai_account: { source: "kai_resolution" },
  repair_team: { source: "lyra_repaired" },
  dock_boats: { source: "crew_rescued" }
});
var freshJourney = () => ({ version: 2, preparation: null, events: [], encounters: [], choices: {}, puzzles: Object.fromEntries(Object.entries(PUZZLES).map(([id, p]) => [id, structuredClone(p.default)])), equipment: defaultEquipment() });
var exact2 = (v, keys2) => !!v && typeof v === "object" && !Array.isArray(v) && Object.keys(v).length === keys2.length && keys2.every((k) => Object.hasOwn(v, k));
var subset2 = (v, allowed) => Array.isArray(v) && new Set(v).size === v.length && v.length <= allowed.length && v.every((id) => allowed.includes(id));
var equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
var has = (profile, id) => profile.campaign.events.includes(id) || profile.journey.events.includes(id);
var cleared = (profile, id) => profile.campaign.encounters.includes(id) || profile.journey.encounters.includes(id);
var prerequisites2 = (p, d) => (d.requires ?? []).every((id) => has(p, id)) && (d.cleared ?? []).every((id) => cleared(p, id));
function puzzleValue(id, value) {
  const d = PUZZLES[id];
  return d.length ? Array.isArray(value) && value.length === d.length && value.every((v) => d.values.includes(v)) : d.values.includes(value);
}
function validJourney(journey, profile) {
  if (!journey || ![1, 2].includes(journey.version) || !exact2(journey, journey.version === 2 ? ["version", "events", "encounters", "choices", "puzzles", "equipment", "preparation"] : ["version", "events", "encounters", "choices", "puzzles", "equipment"]) || !subset2(journey.events, Object.keys(EVENTS)) || !subset2(journey.encounters, Object.keys(ENCOUNTERS)) || !journey.choices || typeof journey.choices !== "object" || Array.isArray(journey.choices) || !exact2(journey.puzzles, Object.keys(PUZZLES))) return false;
  const p = { ...profile, journey };
  if ((journey.events.length || journey.encounters.length) && !profile.campaign.events.includes("heart_voice")) return false;
  for (const [id, value] of Object.entries(journey.puzzles)) if (!puzzleValue(id, value) || !equal(value, PUZZLES[id].default) && !has(p, PUZZLES[id].requires)) return false;
  for (const [key, value] of Object.entries(journey.choices)) if (!Object.hasOwn(CHOICES, key) || !CHOICES[key].includes(value) || !journey.events.some((id) => EVENTS[id].choice === key)) return false;
  for (const id of journey.events) {
    const d = EVENTS[id];
    if (!prerequisites2(p, d) || d.choice && !Object.hasOwn(journey.choices, d.choice) || (d.choiceRequires?.[journey.choices[d.choice]] ?? []).some((fact) => !has(p, fact))) return false;
  }
  for (const id of journey.encounters) if (!prerequisites2(p, ENCOUNTERS[id])) return false;
  if (journey.version === 2) {
    const at = journey.events.indexOf("districts_prepared"), snapshot = journey.preparation;
    if (at < 0) {
      if (snapshot !== null) return false;
    } else {
      if (!exact2(snapshot, ["version", "legacy", "help"]) || snapshot.version !== 1 || typeof snapshot.legacy !== "boolean" || !subset2(snapshot.help, Object.keys(ASSISTANCE))) return false;
      const expected = snapshot.legacy ? [] : eligibleHelp(journey.events.slice(0, at));
      if (!equal(snapshot.help, expected)) return false;
    }
  }
  return validEquipment(journey.equipment, p);
}
var eligibleHelp = (events) => Object.entries(ASSISTANCE).filter(([, d]) => events.includes(d.source)).map(([id]) => id);
function preparationPlan(profile) {
  if (!validJourney(profile.journey, profile) || profile.journey.version !== 2) throw Error("Unsupported preparation checkpoint.");
  const saved = profile.journey.preparation;
  const help = saved ? [...saved.help] : eligibleHelp(profile.journey.events);
  const supplies = saved?.legacy ? null : { ...EVENTS.districts_prepared.grant };
  if (supplies) for (const id of help) for (const [resource, amount] of Object.entries(ASSISTANCE[id].grant ?? {})) supplies[resource] = (supplies[resource] ?? 0) + amount;
  return { committed: !!saved, legacy: saved?.legacy ?? false, help, supplies };
}
function migrateJourney(journey) {
  if (!journey || ![1, 2].includes(journey.version)) throw Error("Unsupported journey version.");
  if (journey.version === 2) return structuredClone(journey);
  return { ...structuredClone(journey), version: 2, preparation: journey.events.includes("districts_prepared") ? { version: 1, legacy: true, help: [] } : null };
}
function chapter(profile) {
  const p = profile;
  return has(p, "ending_settled") ? 7 : has(p, "broadcast_sent") ? 6 : has(p, "regulator_proven") ? 5 : has(p, "floodworks_restored") ? 4 : has(p, "tram_restored") ? 3 : has(p, "heart_voice") ? 2 : 1;
}
function actionStatus(profile, command) {
  if (!validJourney(profile.journey, profile)) return "invalid_journey";
  if (profile.journey.version !== 2) return "migration_required";
  if (!command || typeof command !== "object") return "invalid_command";
  if (command.type === "equipment") {
    if (!exact2(command, ["type", "slot", "item"]) || !["kai", "lyra", "charm"].includes(command.slot) || !validEquipment({ ...profile.journey.equipment, [command.slot]: command.item }, profile)) return "invalid_equipment";
    return profile.journey.equipment[command.slot] === command.item ? "unchanged" : "ready";
  }
  if (command.type === "puzzle") {
    if (!exact2(command, ["type", "id", "value"]) || !Object.hasOwn(PUZZLES, command.id) || !puzzleValue(command.id, command.value)) return "invalid_puzzle";
    const d2 = PUZZLES[command.id];
    if (profile.area !== d2.at) return "wrong_location";
    if (!has(profile, d2.requires)) return "missing_prerequisite";
    return equal(profile.journey.puzzles[command.id], command.value) ? "unchanged" : "ready";
  }
  const definitions = command.type === "event" ? EVENTS : command.type === "encounter" ? ENCOUNTERS : null;
  if (!definitions || !Object.hasOwn(definitions, command.id)) return "unknown_content";
  const d = definitions[command.id];
  if (!exact2(command, d.choice ? ["type", "id", "choice"] : ["type", "id"])) return "invalid_command";
  if (profile.journey[command.type === "event" ? "events" : "encounters"].includes(command.id)) return "already_committed";
  if (d.choice && !CHOICES[d.choice].includes(command.choice)) return "invalid_choice";
  if (!d.at.includes(profile.area)) return "wrong_location";
  if (!prerequisites2(profile, d) || (d.choiceRequires?.[command.choice] ?? []).some((id) => !has(profile, id))) return "missing_prerequisite";
  if (Object.entries(d.puzzle ?? {}).some(([id, value]) => !equal(profile.journey.puzzles[id], value))) return "wrong_puzzle";
  return "ready";
}
function reduceJourney(profile, command) {
  const reason = actionStatus(profile, command);
  if (reason !== "ready") return { profile, changed: false, reason };
  const next = structuredClone(profile), j = next.journey;
  if (command.type === "equipment") j.equipment[command.slot] = command.item;
  else if (command.type === "puzzle") j.puzzles[command.id] = structuredClone(command.value);
  else {
    const definition = (command.type === "event" ? EVENTS : ENCOUNTERS)[command.id];
    j[command.type === "event" ? "events" : "encounters"].push(command.id);
    if (definition.choice) j.choices[definition.choice] = command.choice;
    let grant = definition.grant ?? {};
    if (command.type === "event" && command.id === "districts_prepared") {
      const plan = preparationPlan(profile);
      j.preparation = { version: 1, legacy: false, help: plan.help };
      grant = plan.supplies;
    }
    for (const [resource, amount] of Object.entries(grant)) next[resource] = Math.min(resource === "credits" ? 999999 : 99, next[resource] + amount);
    if (definition.recover) {
      const bonus = Math.min(19, Math.floor(Math.sqrt(next.xp / 80)));
      next.hp = [170 + bonus * 18, 138 + bonus * 18];
      next.mp = [32 + bonus * 4, 48 + bonus * 4];
    }
  }
  if (!validJourney(j, next)) throw Error("Journey transition violated its contract.");
  return { profile: next, changed: true, reason: "committed" };
}

// ../slop/functions/src/contracts/neon-requiem.js
var exact3 = (v, keys2) => !!v && typeof v === "object" && !Array.isArray(v) && Object.keys(v).length === keys2.length && keys2.every((k) => Object.hasOwn(v, k));
var int2 = (v, max) => Number.isSafeInteger(v) && v >= 0 && v <= max;
var level = (xp) => Math.min(20, 1 + Math.floor(Math.sqrt(xp / 80)));
var legacyEmptyState = () => ({ version: 1, started: false, quest: 0, area: "market", x: 785, y: 740, hp: [170, 138], mp: [32, 48], xp: 0, credits: 60, potions: 3, ethers: 2, chest: false, battles: 0, score: 0, burst: 0, records: { resonance: 0 } });
var openingEmptyState = () => ({ ...legacyEmptyState(), version: 2, campaign: freshCampaign() });
var emptyState = () => ({ ...openingEmptyState(), version: 4, journey: freshJourney() });
var keys = Object.keys(legacyEmptyState());
var validRecords = (r) => exact3(r, ["resonance"]) && int2(r.resonance, 1e7);
var questForCampaign = (c) => c.events.includes("heart_voice") ? 3 : c.encounters.includes("warden") ? 2 : c.events.includes("lyra_joined") ? 1 : 0;
function validState(s) {
  if (!s || ![1, 2, 3, 4].includes(s.version) || !exact3(s, s.version >= 3 ? [...keys, "campaign", "journey"] : s.version === 2 ? [...keys, "campaign"] : keys) || typeof s.started !== "boolean" || !int2(s.quest, 3) || !(s.version === 1 ? ["market", "reactor"] : s.version === 2 ? OPENING_AREAS : [...OPENING_AREAS, ...Object.keys(AREA_GATES)]).includes(s.area) || !int2(s.x, 1536) || !int2(s.y, 1024) || !int2(s.xp, 99999) || !int2(s.credits, 999999) || !int2(s.potions, 99) || !int2(s.ethers, 99) || typeof s.chest !== "boolean" || !int2(s.battles, 99999) || !int2(s.score, 1e7) || !int2(s.burst, 100) || !validRecords(s.records) || s.records.resonance < s.score) return false;
  const l = level(s.xp) - 1;
  if (!Array.isArray(s.hp) || s.hp.length !== 2 || !s.hp.every((n, i) => int2(n, [170, 138][i] + 18 * l) && n >= 1) || !Array.isArray(s.mp) || s.mp.length !== 2 || !s.mp.every((n, i) => int2(n, [32, 48][i] + 4 * l))) return false;
  if (s.version === 1) return s.area !== "reactor" || s.quest >= 1;
  if (!validCampaign(s.campaign) || s.quest !== questForCampaign(s.campaign)) return false;
  const done = (id) => s.campaign.events.includes(id), cleared2 = (id) => s.campaign.encounters.includes(id);
  if (done("reactor_cache") && !s.chest || s.chest && !done("reactor_cache") && s.campaign.legacy === null) return false;
  if (s.area === "reactor" && !done("gate_opened")) return false;
  if (s.area === "reactor_gallery" && !cleared2("intake_drone")) return false;
  if (s.area === "reactor_heart" && !done("shortcut_opened")) return false;
  if (s.version >= 3 && (!validJourney(s.journey, s) || s.journey.version !== (s.version === 3 ? 1 : 2) || Object.hasOwn(AREA_GATES, s.area) && !has(s, AREA_GATES[s.area]))) return false;
  return true;
}
function normalize(s) {
  if (!validState(s)) throw Error("Unsupported Neon Requiem checkpoint.");
  if (s.version === 4) return structuredClone(s);
  if (s.version === 3) return { ...structuredClone(s), version: 4, journey: migrateJourney(s.journey) };
  return { ...structuredClone(s), version: 4, campaign: s.version === 1 ? campaignFromLegacy(s.quest) : structuredClone(s.campaign), journey: freshJourney() };
}
var canReplace = (previous, next) => validState(next) && (!previous || previous.version <= next.version);
var recordsFromState = (s) => ({ ...s.records });
var mergeAllTime = (a = {}, b = {}) => ({ resonance: Math.max(a.resonance ?? 0, b.resonance ?? 0) });
function mergeRecords(chosen, other) {
  if (!validState(chosen) || !validState(other)) throw Error("Unsupported Neon Requiem checkpoint.");
  return { ...normalize(chosen), records: mergeAllTime(chosen.records, other.records) };
}
export {
  neon_requiem_campaign_exports as campaign,
  canReplace,
  emptyState,
  neon_requiem_journey_exports as journey,
  legacyEmptyState,
  mergeAllTime,
  mergeRecords,
  normalize,
  openingEmptyState,
  neon_requiem_progression_exports as progression,
  questForCampaign,
  recordsFromState,
  validRecords,
  validState
};
