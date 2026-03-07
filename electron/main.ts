import { app, BrowserWindow, ipcMain, shell } from 'electron';
import * as path from 'path';
import * as os from 'os';
import { SessionScanner, Session } from './sessionScanner';
import { TranscriptWatcher } from './transcriptWatcher';

let mainWindow: BrowserWindow | null = null;
let sessionScanner: SessionScanner | null = null;
let transcriptWatchers: Map<string, TranscriptWatcher> = new Map();

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 700,
    minWidth: 600,
    minHeight: 400,
    title: 'Pixel Agents',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
    backgroundColor: '#1e1e1e',
  });

  // Load the renderer
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    // __dirname is dist/electron, renderer is at project root/renderer
    mainWindow.loadFile(path.join(__dirname, '../../renderer/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function startSessionScanning() {
  const projectsDir = path.join(os.homedir(), '.claude', 'projects');

  sessionScanner = new SessionScanner(projectsDir, {
    onSessionDiscovered: (session: Session) => {
      console.log(`[Main] Session discovered: ${session.id} in ${session.projectName}`);
      mainWindow?.webContents.send('session-discovered', session);

      // Start watching this session's transcript
      if (!transcriptWatchers.has(session.id)) {
        const watcher = new TranscriptWatcher(session, {
          onStatusChange: (sessionId, status) => {
            mainWindow?.webContents.send('agent-status', { sessionId, status });
          },
          onToolStart: (sessionId, toolId, toolName, toolStatus) => {
            mainWindow?.webContents.send('tool-start', { sessionId, toolId, toolName, toolStatus });
          },
          onToolDone: (sessionId, toolId) => {
            mainWindow?.webContents.send('tool-done', { sessionId, toolId });
          },
          onToolPermission: (sessionId) => {
            mainWindow?.webContents.send('tool-permission', { sessionId });
          },
        });
        transcriptWatchers.set(session.id, watcher);
        watcher.start();
      }
    },
    onSessionRemoved: (sessionId: string) => {
      console.log(`[Main] Session removed: ${sessionId}`);
      mainWindow?.webContents.send('session-removed', sessionId);

      // Stop watching this session
      const watcher = transcriptWatchers.get(sessionId);
      if (watcher) {
        watcher.stop();
        transcriptWatchers.delete(sessionId);
      }
    },
  });

  sessionScanner.start();
}

// IPC Handlers
ipcMain.handle('get-sessions', () => {
  return sessionScanner?.getSessions() || [];
});

ipcMain.handle('refresh-sessions', () => {
  sessionScanner?.refresh();
  return sessionScanner?.getSessions() || [];
});

ipcMain.handle('open-session-terminal', async (_event, sessionId: string) => {
  const session = sessionScanner?.getSession(sessionId);
  if (session) {
    // Open terminal with claude --resume
    const command = `cd "${session.projectPath}" && claude --resume ${sessionId}`;

    if (process.platform === 'darwin') {
      // macOS: Open Terminal.app with the command
      const script = `
        tell application "Terminal"
          activate
          do script "${command.replace(/"/g, '\\"')}"
        end tell
      `;
      const { exec } = await import('child_process');
      exec(`osascript -e '${script}'`);
    } else if (process.platform === 'win32') {
      // Windows: Open cmd
      shell.openExternal(`cmd.exe /c start cmd /k "${command}"`);
    } else {
      // Linux: Try common terminals
      const { exec } = await import('child_process');
      exec(`x-terminal-emulator -e "${command}" || gnome-terminal -- ${command} || xterm -e "${command}"`);
    }
  }
});

ipcMain.handle('get-app-path', () => {
  return app.getPath('userData');
});

// App lifecycle
app.whenReady().then(() => {
  createWindow();
  startSessionScanning();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  // Stop all watchers
  transcriptWatchers.forEach(watcher => watcher.stop());
  sessionScanner?.stop();

  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  transcriptWatchers.forEach(watcher => watcher.stop());
  sessionScanner?.stop();
});
