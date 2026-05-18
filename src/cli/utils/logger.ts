/**
 * CLI Logger Utility
 * Provides colored and formatted console output for the CLI.
 */

/** Log level type */
export type LogLevel = 'info' | 'warn' | 'error' | 'success' | 'debug';

/** ANSI color codes for terminal output */
const COLORS = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  gray: '\x1b[90m',
  bold: '\x1b[1m',
};

/**
 * Logger class for CLI output with colors and formatting.
 */
export class Logger {
  /** Whether debug messages should be shown */
  private debugMode: boolean;

  constructor(debugMode: boolean = false) {
    this.debugMode = debugMode;
  }

  /**
   * Log an informational message.
   * @param message - Message to log
   */
  info(message: string): void {
    console.log(`${COLORS.blue}${COLORS.bold}>${COLORS.reset} ${message}`);
  }

  /**
   * Log a success message.
   * @param message - Message to log
   */
  success(message: string): void {
    console.log(`${COLORS.green}${COLORS.bold}\u2713${COLORS.reset} ${message}`);
  }

  /**
   * Log a warning message.
   * @param message - Message to log
   */
  warn(message: string): void {
    console.log(`${COLORS.yellow}${COLORS.bold}!${COLORS.reset} ${message}`);
  }

  /**
   * Log an error message.
   * @param message - Message to log
   */
  error(message: string): void {
    console.error(`${COLORS.red}${COLORS.bold}\u2717${COLORS.reset} ${message}`);
  }

  /**
   * Log a debug message (only shown in debug mode).
   * @param message - Message to log
   */
  debug(message: string): void {
    if (this.debugMode) {
      console.log(`${COLORS.gray}[debug]${COLORS.reset} ${message}`);
    }
  }

  /**
   * Log a blank line.
   */
  blank(): void {
    console.log();
  }

  /**
   * Log a section header.
   * @param title - Section title
   */
  header(title: string): void {
    this.blank();
    console.log(`${COLORS.cyan}${COLORS.bold}${title}${COLORS.reset}`);
    console.log(`${COLORS.cyan}${'─'.repeat(title.length)}${COLORS.reset}`);
  }

  /**
   * Log a progress bar.
   * @param current - Current progress value
   * @param total - Total value
   * @param label - Optional label
   */
  progress(current: number, total: number, label?: string): void {
    const percent = Math.round((current / total) * 100);
    const barWidth = 30;
    const filled = Math.round((current / total) * barWidth);
    const empty = barWidth - filled;
    const bar = `${COLORS.green}${'█'.repeat(filled)}${COLORS.gray}${'░'.repeat(empty)}${COLORS.reset}`;

    const labelStr = label ? ` ${label}` : '';
    process.stdout.write(`\r  ${bar} ${percent}%${labelStr}`);

    if (current === total) {
      process.stdout.write('\n');
    }
  }

  /**
   * Log a table of key-value pairs.
   * @param data - Object with key-value pairs
   */
  table(data: Record<string, string>): void {
    const keys = Object.keys(data);
    const maxKeyLen = Math.max(...keys.map((k) => k.length));

    keys.forEach((key) => {
      const padding = ' '.repeat(maxKeyLen - key.length + 2);
      console.log(`  ${COLORS.cyan}${key}:${COLORS.reset}${padding}${data[key]}`);
    });
  }

  /**
   * Enable or disable debug mode.
   * @param enabled - Whether debug mode is enabled
   */
  setDebug(enabled: boolean): void {
    this.debugMode = enabled;
  }
}

/** Default logger instance */
export const logger = new Logger();
