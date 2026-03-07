// Electron API adapter - bridges window.pixelAgents IPC to the message-based API
/// <reference path="./electron.d.ts" />
import { getAgentId, removeSession } from './electronState.js';

let initialized = false;

// Initialize Electron IPC listeners
export function initElectronBridge(): void {
  if (initialized) return;
  if (typeof window === 'undefined' || !window.pixelAgents) {
    console.warn('[ElectronApi] window.pixelAgents not available');
    return;
  }

  initialized = true;
  const api = window.pixelAgents;

  console.log('[ElectronApi] Initializing Electron bridge...');

  // Session discovered → agentCreated
  api.onSessionDiscovered((session) => {
    const agentId = getAgentId(session.id);
    console.log(`[ElectronApi] Session discovered: ${session.projectName} (agent ${agentId})`);
    window.postMessage({
      type: 'agentCreated',
      id: agentId,
      folderName: session.projectName,
    }, '*');
  });

  // Session removed → agentClosed
  api.onSessionRemoved((sessionId: string) => {
    const agentId = getAgentId(sessionId);
    console.log(`[ElectronApi] Session removed: ${sessionId} (agent ${agentId})`);
    window.postMessage({
      type: 'agentClosed',
      id: agentId,
    }, '*');
    removeSession(sessionId);
  });

  // Agent status change → agentStatus
  api.onAgentStatus(({ sessionId, status }) => {
    const agentId = getAgentId(sessionId);
    window.postMessage({
      type: 'agentStatus',
      id: agentId,
      status: status,
    }, '*');
  });

  // Tool start → agentToolStart
  api.onToolStart(({ sessionId, toolId, toolStatus }) => {
    const agentId = getAgentId(sessionId);
    window.postMessage({
      type: 'agentToolStart',
      id: agentId,
      toolId: toolId,
      status: toolStatus,
    }, '*');
  });

  // Tool done → agentToolDone
  api.onToolDone(({ sessionId, toolId }) => {
    const agentId = getAgentId(sessionId);
    window.postMessage({
      type: 'agentToolDone',
      id: agentId,
      toolId: toolId,
    }, '*');
  });

  // Tool permission → agentToolPermission
  api.onToolPermission(({ sessionId }) => {
    const agentId = getAgentId(sessionId);
    window.postMessage({
      type: 'agentToolPermission',
      id: agentId,
    }, '*');
  });

  // Load existing sessions and send initial data
  loadExistingSessions().then(() => {
    sendInitialData();
  });
}

async function loadExistingSessions(): Promise<void> {
  try {
    const sessions = await window.pixelAgents.getSessions();
    const agentIds: number[] = [];
    const folderNames: Record<number, string> = {};

    console.log(`[ElectronApi] Found ${sessions.length} existing sessions`);

    for (const session of sessions) {
      const agentId = getAgentId(session.id);
      agentIds.push(agentId);
      folderNames[agentId] = session.projectName;
    }

    if (agentIds.length > 0) {
      window.postMessage({
        type: 'existingAgents',
        agents: agentIds,
        agentMeta: {},
        folderNames: folderNames,
      }, '*');
    }
  } catch (err) {
    console.error('[ElectronApi] Error loading sessions:', err);
  }
}

function sendInitialData(): void {
  // Send layoutLoaded with null (use default layout)
  // Small delay to ensure React has mounted
  setTimeout(() => {
    console.log('[ElectronApi] Sending layoutLoaded');
    window.postMessage({
      type: 'layoutLoaded',
      layout: null,
    }, '*');
  }, 200);
}
