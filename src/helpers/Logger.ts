/**
 * ========================================
 * Logger Utility
 * ========================================
 *
 * Provides structured logging for test execution.
 * Outputs timestamped messages with severity levels.
 *
 * Usage:
 *   Logger.info('Navigating to login page');
 *   Logger.error('Login failed', error);
 *   Logger.step('Fill email field');
 */

export enum LogLevel {
  DEBUG = 'DEBUG',
  INFO = 'INFO',
  STEP = 'STEP',
  WARN = 'WARN',
  ERROR = 'ERROR',
}

export class Logger {
  private static formatTimestamp(): string {
    return new Date().toISOString();
  }

  private static log(level: LogLevel, message: string, data?: unknown): void {
    const timestamp = this.formatTimestamp();
    const prefix = `[${timestamp}] [${level}]`;

    switch (level) {
      case LogLevel.ERROR:
        console.error(`${prefix} ❌ ${message}`, data || '');
        break;
      case LogLevel.WARN:
        console.warn(`${prefix} ⚠️  ${message}`, data || '');
        break;
      case LogLevel.STEP:
        console.log(`${prefix} 🔹 ${message}`, data || '');
        break;
      case LogLevel.DEBUG:
        if (process.env.DEBUG === 'true') {
          console.log(`${prefix} 🐛 ${message}`, data || '');
        }
        break;
      default:
        console.log(`${prefix} ℹ️  ${message}`, data || '');
    }
  }

  /** Log informational messages */
  static info(message: string, data?: unknown): void {
    this.log(LogLevel.INFO, message, data);
  }

  /** Log test step descriptions */
  static step(message: string, data?: unknown): void {
    this.log(LogLevel.STEP, message, data);
  }

  /** Log warnings */
  static warn(message: string, data?: unknown): void {
    this.log(LogLevel.WARN, message, data);
  }

  /** Log errors with optional error object */
  static error(message: string, error?: unknown): void {
    this.log(LogLevel.ERROR, message, error);
  }

  /** Log debug messages (only when DEBUG=true) */
  static debug(message: string, data?: unknown): void {
    this.log(LogLevel.DEBUG, message, data);
  }

  /** Log a divider line for visual separation in console */
  static divider(label?: string): void {
    const line = '─'.repeat(50);
    if (label) {
      console.log(`\n${line} ${label} ${line}\n`);
    } else {
      console.log(`\n${line}${line}\n`);
    }
  }
}
