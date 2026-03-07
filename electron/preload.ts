import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods to the renderer process
contextBridge.exposeInMainWorld('pixelAgents', {
  // Session management
  getSessions: () => ipcRenderer.invoke('get-sessions'),
  refreshSessions: () => ipcRenderer.invoke('refresh-sessions'),
  openSessionTerminal: (sessionId: string) => ipcRenderer.invoke('open-session-terminal', sessionId),
  getAppPath: () => ipcRenderer.invoke('get-app-path'),

  // Event listeners
  onSessionDiscovered: (callback: (session: any) => void) => {
    ipcRenderer.on('session-discovered', (_event, session) => callback(session));
  },
  onSessionRemoved: (callback: (sessionId: string) => void) => {
    ipcRenderer.on('session-removed', (_event, sessionId) => callback(sessionId));
  },
  onAgentStatus: (callback: (data: { sessionId: string; status: string }) => void) => {
    ipcRenderer.on('agent-status', (_event, data) => callback(data));
  },
  onToolStart: (callback: (data: { sessionId: string; toolId: string; toolName: string; toolStatus: string }) => void) => {
    ipcRenderer.on('tool-start', (_event, data) => callback(data));
  },
  onToolDone: (callback: (data: { sessionId: string; toolId: string }) => void) => {
    ipcRenderer.on('tool-done', (_event, data) => callback(data));
  },
  onToolPermission: (callback: (data: { sessionId: string }) => void) => {
    ipcRenderer.on('tool-permission', (_event, data) => callback(data));
  },

  // Cleanup
  removeAllListeners: () => {
    ipcRenderer.removeAllListeners('session-discovered');
    ipcRenderer.removeAllListeners('session-removed');
    ipcRenderer.removeAllListeners('agent-status');
    ipcRenderer.removeAllListeners('tool-start');
    ipcRenderer.removeAllListeners('tool-done');
    ipcRenderer.removeAllListeners('tool-permission');
  },
});

// Type declaration for the renderer
declare global {
  interface Window {
    pixelAgents: {
      getSessions: () => Promise<any[]>;
      refreshSessions: () => Promise<any[]>;
      openSessionTerminal: (sessionId: string) => Promise<void>;
      getAppPath: () => Promise<string>;
      onSessionDiscovered: (callback: (session: any) => void) => void;
      onSessionRemoved: (callback: (sessionId: string) => void) => void;
      onAgentStatus: (callback: (data: { sessionId: string; status: string }) => void) => void;
      onToolStart: (callback: (data: { sessionId: string; toolId: string; toolName: string; toolStatus: string }) => void) => void;
      onToolDone: (callback: (data: { sessionId: string; toolId: string }) => void) => void;
      onToolPermission: (callback: (data: { sessionId: string }) => void) => void;
      removeAllListeners: () => void;
    };
  }
}
