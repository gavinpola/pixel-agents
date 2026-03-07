// Unified API that works in both VS Code and Electron environments
/// <reference path="./electron.d.ts" />
const isElectron = typeof window !== 'undefined' && 'pixelAgents' in window;

interface VsCodeApi {
  postMessage(msg: unknown): void;
}

let vscodeInstance: VsCodeApi;

if (isElectron) {
  // Electron environment - dynamic import to avoid loading in VS Code
  let electronState: typeof import('./electronState.js') | null = null;

  // Lazy load the electron state module
  const getElectronState = async () => {
    if (!electronState) {
      electronState = await import('./electronState.js');
    }
    return electronState;
  };

  vscodeInstance = {
    postMessage(msg: { type: string; [key: string]: unknown }): void {
      if (!window.pixelAgents) {
        console.warn('[vscodeApi] pixelAgents not available');
        return;
      }

      switch (msg.type) {
        case 'webviewReady':
          // Handled by electronApi initialization
          break;

        case 'focusAgent':
          // Find session ID from agent ID and open terminal
          getElectronState().then(state => {
            const sessionId = state.getSessionId(msg.id as number);
            if (sessionId) {
              window.pixelAgents.openSessionTerminal(sessionId);
            }
          });
          break;

        case 'closeAgent':
          console.log('[vscodeApi] closeAgent not supported in Electron');
          break;

        case 'saveAgentSeats':
        case 'saveLayout':
          try {
            localStorage.setItem(`pixel-agents-${msg.type}`, JSON.stringify(msg));
          } catch (e) {
            console.warn('[vscodeApi] Error saving to localStorage:', e);
          }
          break;

        case 'openClaude':
          console.log('[vscodeApi] openClaude - not yet implemented');
          break;

        default:
          console.log('[vscodeApi] Unhandled message:', msg.type);
      }
    },
  };
} else {
  // VS Code environment
  // @ts-expect-error - acquireVsCodeApi is provided by VS Code webview
  vscodeInstance = acquireVsCodeApi();
}

export const vscode: VsCodeApi = vscodeInstance;
