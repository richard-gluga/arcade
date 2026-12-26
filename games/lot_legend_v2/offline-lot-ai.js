import { sceneFor } from './offline-lot-rules.js';
import { directTurn, PACING } from './offline-lot-continuity.js';
import { fallbackOutput } from './offline-lot-prompts.js';

let memory = { events: [], summary: [], pacing: null, recentChoices: [] };
let lastFrame = null;
let lastScene = null;
let lastConversation = null;

globalThis.__ARCADE_LOT_OFFLINE_AI__ = {
  clearMemory() {
    memory = { events: [], summary: [], pacing: null, recentChoices: [] };
    lastFrame = null;
    lastConversation = null;
  },
  async connect(client) {
    client.blocked = false;
    client.state = {
      kind: 'ready',
      quota: { personalRemaining: 999, globalLimitReached: false, reason: null },
    };
    client.opts.onStatus?.(client.state);
  },
  async send(client, snapshot, selection) {
    const quota = { personalRemaining: 999, globalLimitReached: false, reason: null };
    const scene = selection.scene || lastScene || { kind: 'customer', target: String(snapshot?.career?.dialog?.customer ?? 0) };
    lastScene = scene;
    const choiceId = selection.kind === 'open' ? undefined : (selection.choiceId || selection.candidateId);
    let rawFrame = sceneFor(structuredClone(snapshot), scene, choiceId);
    const selectedChoice = choiceId && lastConversation?.result?.choices
      ? lastConversation.result.choices.find((c) => c.id === choiceId || c.candidateId === choiceId) || null
      : null;
    const frame = directTurn(rawFrame, {
      memory,
      conversation: lastConversation,
      selected: selectedChoice,
      conversationId: `local-${scene.kind}-${scene.target || '0'}`,
    });
    lastFrame = frame;
    const out = fallbackOutput(frame);
    const choices = (out.choices || []).map((c, idx) => ({
      id: c.candidateId || c.id || `c${idx}`,
      candidateId: c.candidateId || c.id || `c${idx}`,
      text: c.text,
    }));
    const dialogue = { lines: out.lines || [], choices, stage: frame.transition?.stage, terminal: !!frame.terminal };
    const event = {
      operationId: String(Date.now()),
      encounter: frame.pacing?.key || 'local',
      action: choiceId || null,
      npcLine: (out.lines || []).map((l) => l.text).join(' '),
    };
    memory = {
      ...memory,
      events: [...memory.events, event].slice(-16),
      pacing: frame.pacing,
      recentChoices: [...(frame.recentChoices || []), ...choices].slice(-PACING.recentChoices),
    };
    lastConversation = { result: dialogue, pacing: frame.pacing, recentChoices: memory.recentChoices };
    if (frame.state && !frame.practice && client.opts.saves) {
      await client.opts.saves.stage(frame.state);
    }
    const result = {
      status: 'completed',
      quota,
      dialogue,
      lines: dialogue.lines,
      choices: dialogue.choices,
      terminal: dialogue.terminal,
      state: frame.state,
      practiceState: frame.practice ? frame.state : undefined,
    };
    client.opts.onResult?.(result, { restored: false });
    client.opts.onStatus?.({ kind: 'ready', quota });
    return result;
  },
};
