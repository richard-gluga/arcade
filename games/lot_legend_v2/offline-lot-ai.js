import { sceneFor, practiceScene } from './offline-lot-rules.js';
import { directTurn, PACING } from './offline-lot-continuity.js';
import { fallbackOutput } from './offline-lot-prompts.js';

let memory = { events: [], summary: [], pacing: null, recentChoices: [] };
let lastScene = null;
let lastConversation = null;
let revisionCounter = 0;
let historyLog = [];

globalThis.__ARCADE_LOT_OFFLINE_AI__ = {
  clearMemory() {
    memory = { events: [], summary: [], pacing: null, recentChoices: [] };
    lastConversation = null;
    historyLog = [];
  },
  getHistory() {
    return historyLog;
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
    const scene =
      selection.scene ||
      lastScene || {
        kind: 'customer',
        target: String(snapshot?.career?.dialog?.customer ?? 0),
      };
    lastScene = scene;

    const rawChoiceId = selection.kind === 'open' ? undefined : selection.choiceId || selection.candidateId;
    const selectedChoice =
      rawChoiceId && lastConversation?.internalChoices
        ? lastConversation.internalChoices.find(
            (c) => c.choiceId === rawChoiceId || c.candidateId === rawChoiceId || c.id === rawChoiceId
          ) || null
        : null;

    const candidateId = selectedChoice ? selectedChoice.candidateId : rawChoiceId;
    const rawFrame =
      scene.kind === 'practice'
        ? practiceScene(
            scene,
            selection.kind === 'select' ? lastConversation?.practiceState || null : null,
            candidateId
          )
        : sceneFor(structuredClone(snapshot), scene, candidateId);
    const conversationId =
      selection.kind === 'select' && selection.conversationId
        ? selection.conversationId
        : `local-${scene.kind}-${scene.target || '0'}-${Date.now()}`;

    const frame = directTurn(rawFrame, {
      memory,
      conversation: lastConversation,
      selected: selectedChoice,
      conversationId,
    });

    const out = fallbackOutput(frame);
    const internalChoices = (out.choices || []).map((c, idx) => {
      const cid = c.candidateId || c.id || `c${idx}`;
      const candidate = (frame.candidates || []).find((a) => a.id === cid);
      const choiceId = `${conversationId}-ch-${revisionCounter + 1}-${idx}`;
      return {
        id: cid,
        candidateId: cid,
        choiceId,
        text: c.text,
        hint: candidate?.hint || c.hint || null,
      };
    });

    const publicChoices = internalChoices.map(({ choiceId, text, hint }) => ({
      choiceId,
      text,
      ...(hint ? { hint } : {}),
    }));

    revisionCounter += 1;
    const lines = out.lines || [];
    const dialogue = {
      lines,
      choices: publicChoices,
      stage: frame.transition?.stage,
      terminal: Boolean(frame.terminal),
    };

    const event = {
      operationId: `op-${Date.now()}-${revisionCounter}`,
      encounter: frame.pacing?.key || 'local',
      playerLine: selectedChoice?.text || null,
      action: candidateId || null,
      npcLine: lines.map((l) => l.text).join(' '),
      lines,
      choices: publicChoices,
      at: Date.now(),
    };

    memory = {
      ...memory,
      events: [...memory.events, event].slice(-16),
      pacing: frame.pacing,
      recentChoices: [...(frame.recentChoices || []), ...internalChoices].slice(-PACING.recentChoices),
    };

    lastConversation = {
      conversationId,
      revision: revisionCounter,
      scene,
      internalChoices,
      choices: internalChoices,
      result: dialogue,
      practiceState: frame.practice ? frame.state : null,
      pacing: frame.pacing,
      recentChoices: memory.recentChoices,
    };

    const existingConv = historyLog.find((c) => c.id === conversationId);
    if (existingConv) {
      existingConv.turns.push(event);
    } else {
      historyLog.push({ id: conversationId, scene, turns: [event] });
      if (historyLog.length > 20) historyLog = historyLog.slice(-20);
    }

    if (frame.state && !frame.practice && client.opts.saves) {
      await client.opts.saves.stage(frame.state);
    }

    const result = {
      status: 'completed',
      operationId: event.operationId,
      conversationId,
      revision: revisionCounter,
      scene,
      quota,
      dialogue,
      lines,
      choices: publicChoices,
      events: frame.events || [],
      terminal: dialogue.terminal,
      save: frame.state && !frame.practice ? { state: frame.state, revision: revisionCounter } : null,
      state: frame.state,
      practiceState: frame.practice ? frame.state : undefined,
    };

    client.result = result;
    client.opts.onResult?.(result, { restored: false });
    client.opts.onStatus?.({ kind: 'ready', quota });
    return result;
  },
};
