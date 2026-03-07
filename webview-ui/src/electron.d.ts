// Type declarations for Electron preload API

interface PixelAgentsSession {
  id: string;
  projectName: string;
  projectPath: string;
  jsonlPath: string;
  lastModified: number;
  createdAt: number;
}

interface PixelAgentsAPI {
  getSessions: () => Promise<PixelAgentsSession[]>;
  refreshSessions: () => Promise<PixelAgentsSession[]>;
  openSessionTerminal: (sessionId: string) => Promise<void>;
  getAppPath: () => Promise<string>;
  onSessionDiscovered: (callback: (session: PixelAgentsSession) => void) => void;
  onSessionRemoved: (callback: (sessionId: string) => void) => void;
  onAgentStatus: (callback: (data: { sessionId: string; status: string }) => void) => void;
  onToolStart: (callback: (data: { sessionId: string; toolId: string; toolName: string; toolStatus: string }) => void) => void;
  onToolDone: (callback: (data: { sessionId: string; toolId: string }) => void) => void;
  onToolPermission: (callback: (data: { sessionId: string }) => void) => void;
  removeAllListeners: () => void;
}

declare global {
  interface Window {
    pixelAgents: PixelAgentsAPI;
  }
}

export {};
