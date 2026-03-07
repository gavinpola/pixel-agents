import * as fs from 'fs';
import * as path from 'path';
import { Session } from './sessionScanner';

// Constants
const JSONL_POLL_INTERVAL_MS = 1000;
const TOOL_DONE_DELAY_MS = 300;
const PERMISSION_TIMER_DELAY_MS = 7000;
const TEXT_IDLE_DELAY_MS = 5000;
const BASH_COMMAND_DISPLAY_MAX_LENGTH = 30;
const TASK_DESCRIPTION_DISPLAY_MAX_LENGTH = 40;

const PERMISSION_EXEMPT_TOOLS = new Set(['Task', 'AskUserQuestion']);

export interface TranscriptWatcherOptions {
  onStatusChange: (sessionId: string, status: 'active' | 'waiting') => void;
  onToolStart: (sessionId: string, toolId: string, toolName: string, toolStatus: string) => void;
  onToolDone: (sessionId: string, toolId: string) => void;
  onToolPermission: (sessionId: string) => void;
}

interface AgentState {
  sessionId: string;
  jsonlPath: string;
  fileOffset: number;
  lineBuffer: string;
  activeToolIds: Set<string>;
  activeToolStatuses: Map<string, string>;
  activeToolNames: Map<string, string>;
  activeSubagentToolIds: Map<string, Set<string>>;
  activeSubagentToolNames: Map<string, Map<string, string>>;
  isWaiting: boolean;
  permissionSent: boolean;
  hadToolsInTurn: boolean;
}

export class TranscriptWatcher {
  private session: Session;
  private options: TranscriptWatcherOptions;
  private state: AgentState;
  private pollInterval: NodeJS.Timeout | null = null;
  private watcher: fs.FSWatcher | null = null;
  private waitingTimer: NodeJS.Timeout | null = null;
  private permissionTimer: NodeJS.Timeout | null = null;

  constructor(session: Session, options: TranscriptWatcherOptions) {
    this.session = session;
    this.options = options;
    this.state = {
      sessionId: session.id,
      jsonlPath: session.jsonlPath,
      fileOffset: 0,
      lineBuffer: '',
      activeToolIds: new Set(),
      activeToolStatuses: new Map(),
      activeToolNames: new Map(),
      activeSubagentToolIds: new Map(),
      activeSubagentToolNames: new Map(),
      isWaiting: false,
      permissionSent: false,
      hadToolsInTurn: false,
    };
  }

  start() {
    // Start from current position (don't replay history)
    if (fs.existsSync(this.session.jsonlPath)) {
      const stats = fs.statSync(this.session.jsonlPath);
      this.state.fileOffset = stats.size;
    }

    // Watch for changes
    this.watchFile();

    // Also poll as backup (fs.watch can be unreliable)
    this.pollInterval = setInterval(() => this.readNewLines(), JSONL_POLL_INTERVAL_MS);
  }

  stop() {
    if (this.pollInterval) {
      clearInterval(this.pollInterval);
      this.pollInterval = null;
    }
    if (this.watcher) {
      this.watcher.close();
      this.watcher = null;
    }
    if (this.waitingTimer) {
      clearTimeout(this.waitingTimer);
      this.waitingTimer = null;
    }
    if (this.permissionTimer) {
      clearTimeout(this.permissionTimer);
      this.permissionTimer = null;
    }
  }

  private watchFile() {
    try {
      this.watcher = fs.watch(this.session.jsonlPath, () => {
        this.readNewLines();
      });
    } catch (err) {
      // File might not exist yet
    }
  }

  private readNewLines() {
    if (!fs.existsSync(this.session.jsonlPath)) return;

    try {
      const stats = fs.statSync(this.session.jsonlPath);
      if (stats.size <= this.state.fileOffset) return;

      const fd = fs.openSync(this.session.jsonlPath, 'r');
      const buffer = Buffer.alloc(stats.size - this.state.fileOffset);
      fs.readSync(fd, buffer, 0, buffer.length, this.state.fileOffset);
      fs.closeSync(fd);

      this.state.fileOffset = stats.size;

      const chunk = this.state.lineBuffer + buffer.toString('utf-8');
      const lines = chunk.split('\n');

      // Keep incomplete line in buffer
      this.state.lineBuffer = lines.pop() || '';

      for (const line of lines) {
        if (line.trim()) {
          this.processLine(line);
        }
      }
    } catch (err) {
      console.error(`[TranscriptWatcher] Error reading ${this.session.jsonlPath}:`, err);
    }
  }

  private processLine(line: string) {
    try {
      const record = JSON.parse(line);

      if (record.type === 'assistant' && Array.isArray(record.message?.content)) {
        const blocks = record.message.content as Array<{
          type: string;
          id?: string;
          name?: string;
          input?: Record<string, unknown>;
        }>;
        const hasToolUse = blocks.some((b) => b.type === 'tool_use');

        if (hasToolUse) {
          this.cancelWaitingTimer();
          this.state.isWaiting = false;
          this.state.hadToolsInTurn = true;
          this.options.onStatusChange(this.session.id, 'active');

          let hasNonExemptTool = false;
          for (const block of blocks) {
            if (block.type === 'tool_use' && block.id) {
              const toolName = block.name || '';
              const status = this.formatToolStatus(toolName, block.input || {});

              this.state.activeToolIds.add(block.id);
              this.state.activeToolStatuses.set(block.id, status);
              this.state.activeToolNames.set(block.id, toolName);

              if (!PERMISSION_EXEMPT_TOOLS.has(toolName)) {
                hasNonExemptTool = true;
              }

              this.options.onToolStart(this.session.id, block.id, toolName, status);
            }
          }

          if (hasNonExemptTool) {
            this.startPermissionTimer();
          }
        } else if (blocks.some((b) => b.type === 'text') && !this.state.hadToolsInTurn) {
          this.startWaitingTimer();
        }
      } else if (record.type === 'user') {
        const content = record.message?.content;
        if (Array.isArray(content)) {
          const blocks = content as Array<{ type: string; tool_use_id?: string }>;
          const hasToolResult = blocks.some((b) => b.type === 'tool_result');

          if (hasToolResult) {
            for (const block of blocks) {
              if (block.type === 'tool_result' && block.tool_use_id) {
                const toolId = block.tool_use_id;

                this.state.activeToolIds.delete(toolId);
                this.state.activeToolStatuses.delete(toolId);
                this.state.activeToolNames.delete(toolId);

                setTimeout(() => {
                  this.options.onToolDone(this.session.id, toolId);
                }, TOOL_DONE_DELAY_MS);
              }
            }

            if (this.state.activeToolIds.size === 0) {
              this.state.hadToolsInTurn = false;
            }
          } else {
            // New user prompt - new turn
            this.cancelWaitingTimer();
            this.clearActivity();
            this.state.hadToolsInTurn = false;
          }
        }
      } else if (record.type === 'system' && record.subtype === 'turn_duration') {
        this.cancelWaitingTimer();
        this.cancelPermissionTimer();

        this.state.activeToolIds.clear();
        this.state.activeToolStatuses.clear();
        this.state.activeToolNames.clear();
        this.state.activeSubagentToolIds.clear();
        this.state.activeSubagentToolNames.clear();
        this.state.isWaiting = true;
        this.state.permissionSent = false;
        this.state.hadToolsInTurn = false;

        this.options.onStatusChange(this.session.id, 'waiting');
      }
    } catch {
      // Ignore malformed lines
    }
  }

  private formatToolStatus(toolName: string, input: Record<string, unknown>): string {
    const base = (p: unknown) => (typeof p === 'string' ? path.basename(p) : '');
    switch (toolName) {
      case 'Read':
        return `Reading ${base(input.file_path)}`;
      case 'Edit':
        return `Editing ${base(input.file_path)}`;
      case 'Write':
        return `Writing ${base(input.file_path)}`;
      case 'Bash': {
        const cmd = (input.command as string) || '';
        return `Running: ${cmd.length > BASH_COMMAND_DISPLAY_MAX_LENGTH ? cmd.slice(0, BASH_COMMAND_DISPLAY_MAX_LENGTH) + '...' : cmd}`;
      }
      case 'Glob':
        return 'Searching files';
      case 'Grep':
        return 'Searching code';
      case 'WebFetch':
        return 'Fetching web content';
      case 'WebSearch':
        return 'Searching the web';
      case 'Task': {
        const desc = typeof input.description === 'string' ? input.description : '';
        return desc
          ? `Subtask: ${desc.length > TASK_DESCRIPTION_DISPLAY_MAX_LENGTH ? desc.slice(0, TASK_DESCRIPTION_DISPLAY_MAX_LENGTH) + '...' : desc}`
          : 'Running subtask';
      }
      case 'AskUserQuestion':
        return 'Waiting for your answer';
      default:
        return `Using ${toolName}`;
    }
  }

  private clearActivity() {
    this.state.activeToolIds.clear();
    this.state.activeToolStatuses.clear();
    this.state.activeToolNames.clear();
    this.state.activeSubagentToolIds.clear();
    this.state.activeSubagentToolNames.clear();
    this.state.isWaiting = false;
    this.state.permissionSent = false;
    this.cancelPermissionTimer();
    this.options.onStatusChange(this.session.id, 'active');
  }

  private cancelWaitingTimer() {
    if (this.waitingTimer) {
      clearTimeout(this.waitingTimer);
      this.waitingTimer = null;
    }
  }

  private startWaitingTimer() {
    this.cancelWaitingTimer();
    this.waitingTimer = setTimeout(() => {
      this.waitingTimer = null;
      this.state.isWaiting = true;
      this.options.onStatusChange(this.session.id, 'waiting');
    }, TEXT_IDLE_DELAY_MS);
  }

  private cancelPermissionTimer() {
    if (this.permissionTimer) {
      clearTimeout(this.permissionTimer);
      this.permissionTimer = null;
    }
  }

  private startPermissionTimer() {
    this.cancelPermissionTimer();
    this.permissionTimer = setTimeout(() => {
      this.permissionTimer = null;

      let hasNonExempt = false;
      for (const toolId of this.state.activeToolIds) {
        const toolName = this.state.activeToolNames.get(toolId);
        if (!PERMISSION_EXEMPT_TOOLS.has(toolName || '')) {
          hasNonExempt = true;
          break;
        }
      }

      if (hasNonExempt) {
        this.state.permissionSent = true;
        this.options.onToolPermission(this.session.id);
      }
    }, PERMISSION_TIMER_DELAY_MS);
  }
}
