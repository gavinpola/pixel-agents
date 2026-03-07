import * as fs from 'fs';
import * as path from 'path';

export interface Session {
  id: string;
  projectName: string;
  projectPath: string;
  jsonlPath: string;
  lastModified: number;
  createdAt: number;
}

export interface SessionScannerOptions {
  onSessionDiscovered: (session: Session) => void;
  onSessionRemoved: (sessionId: string) => void;
}

export class SessionScanner {
  private projectsDir: string;
  private options: SessionScannerOptions;
  private sessions: Map<string, Session> = new Map();
  private scanInterval: NodeJS.Timeout | null = null;
  private watchers: Map<string, fs.FSWatcher> = new Map();

  constructor(projectsDir: string, options: SessionScannerOptions) {
    this.projectsDir = projectsDir;
    this.options = options;
  }

  start() {
    // Initial scan
    this.scan();

    // Watch for new project directories
    this.watchProjectsDir();

    // Periodic rescan to catch any missed changes
    this.scanInterval = setInterval(() => this.scan(), 5000);
  }

  stop() {
    if (this.scanInterval) {
      clearInterval(this.scanInterval);
      this.scanInterval = null;
    }

    this.watchers.forEach(watcher => watcher.close());
    this.watchers.clear();
  }

  refresh() {
    this.scan();
  }

  getSessions(): Session[] {
    return Array.from(this.sessions.values())
      .sort((a, b) => b.lastModified - a.lastModified);
  }

  getSession(id: string): Session | undefined {
    return this.sessions.get(id);
  }

  private watchProjectsDir() {
    if (!fs.existsSync(this.projectsDir)) {
      console.log(`[SessionScanner] Projects directory doesn't exist yet: ${this.projectsDir}`);
      return;
    }

    try {
      const watcher = fs.watch(this.projectsDir, (eventType, filename) => {
        if (filename) {
          // New project directory appeared, scan it
          const projectDir = path.join(this.projectsDir, filename);
          if (fs.existsSync(projectDir) && fs.statSync(projectDir).isDirectory()) {
            this.scanProjectDir(projectDir);
          }
        }
      });

      this.watchers.set(this.projectsDir, watcher);
    } catch (err) {
      console.error(`[SessionScanner] Error watching projects dir:`, err);
    }
  }

  private scan() {
    if (!fs.existsSync(this.projectsDir)) {
      return;
    }

    try {
      const projectDirs = fs.readdirSync(this.projectsDir, { withFileTypes: true })
        .filter(dirent => dirent.isDirectory())
        .map(dirent => path.join(this.projectsDir, dirent.name));

      // Track which sessions we've seen this scan
      const seenSessionIds = new Set<string>();

      for (const projectDir of projectDirs) {
        const sessions = this.scanProjectDir(projectDir);
        sessions.forEach(s => seenSessionIds.add(s.id));
      }

      // Remove sessions that no longer exist
      for (const [sessionId, session] of this.sessions) {
        if (!seenSessionIds.has(sessionId)) {
          // Check if file still exists (might just be renamed)
          if (!fs.existsSync(session.jsonlPath)) {
            this.sessions.delete(sessionId);
            this.options.onSessionRemoved(sessionId);
          }
        }
      }
    } catch (err) {
      console.error(`[SessionScanner] Error scanning projects:`, err);
    }
  }

  private scanProjectDir(projectDir: string): Session[] {
    const sessions: Session[] = [];

    try {
      const files = fs.readdirSync(projectDir);
      const jsonlFiles = files.filter(f => f.endsWith('.jsonl'));

      for (const jsonlFile of jsonlFiles) {
        const jsonlPath = path.join(projectDir, jsonlFile);
        const sessionId = path.basename(jsonlFile, '.jsonl');

        // Skip non-UUID filenames (like 'CLAUDE.md.jsonl' or similar)
        if (!this.isValidSessionId(sessionId)) {
          continue;
        }

        try {
          const stats = fs.statSync(jsonlPath);

          // Extract project name from directory
          const projectName = this.extractProjectName(projectDir);

          const session: Session = {
            id: sessionId,
            projectName,
            projectPath: projectDir,
            jsonlPath,
            lastModified: stats.mtimeMs,
            createdAt: stats.birthtimeMs,
          };

          // Check if this is a new session or updated
          const existing = this.sessions.get(sessionId);
          if (!existing) {
            this.sessions.set(sessionId, session);
            this.options.onSessionDiscovered(session);
          } else if (existing.lastModified !== session.lastModified) {
            // Session was updated
            this.sessions.set(sessionId, session);
          }

          sessions.push(session);
        } catch (err) {
          // File might have been deleted while we were reading
          console.warn(`[SessionScanner] Error reading ${jsonlPath}:`, err);
        }
      }

      // Watch this project directory for new sessions
      if (!this.watchers.has(projectDir)) {
        this.watchProjectDirForSessions(projectDir);
      }
    } catch (err) {
      console.error(`[SessionScanner] Error scanning project dir ${projectDir}:`, err);
    }

    return sessions;
  }

  private watchProjectDirForSessions(projectDir: string) {
    try {
      const watcher = fs.watch(projectDir, (eventType, filename) => {
        if (filename && filename.endsWith('.jsonl')) {
          // New or modified session file
          setTimeout(() => this.scanProjectDir(projectDir), 100);
        }
      });

      this.watchers.set(projectDir, watcher);
    } catch (err) {
      console.error(`[SessionScanner] Error watching ${projectDir}:`, err);
    }
  }

  private extractProjectName(projectDir: string): string {
    // Project dirs are named like: -Users-Gorp-Documents-repos-MyProject
    const dirName = path.basename(projectDir);

    // Convert path-style name back to readable form
    // -Users-Gorp-Documents-repos-MyProject -> MyProject
    const parts = dirName.split('-').filter(p => p.length > 0);

    if (parts.length > 0) {
      // Return the last meaningful part (usually the project name)
      return parts[parts.length - 1];
    }

    return dirName;
  }

  private isValidSessionId(id: string): boolean {
    // Claude session IDs are UUIDs
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    return uuidRegex.test(id);
  }
}
