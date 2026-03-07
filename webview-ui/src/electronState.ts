// Shared state for Electron session management
// Maps Claude session IDs to numeric agent IDs expected by the webview

const sessionToAgentId = new Map<string, number>();
const agentIdToSession = new Map<number, string>();
let nextAgentId = 1;

export function getAgentId(sessionId: string): number {
  if (!sessionToAgentId.has(sessionId)) {
    const agentId = nextAgentId++;
    sessionToAgentId.set(sessionId, agentId);
    agentIdToSession.set(agentId, sessionId);
  }
  return sessionToAgentId.get(sessionId)!;
}

export function getSessionId(agentId: number): string | undefined {
  return agentIdToSession.get(agentId);
}

export function removeSession(sessionId: string): void {
  const agentId = sessionToAgentId.get(sessionId);
  if (agentId !== undefined) {
    sessionToAgentId.delete(sessionId);
    agentIdToSession.delete(agentId);
  }
}

export function getAllSessions(): Map<string, number> {
  return sessionToAgentId;
}
