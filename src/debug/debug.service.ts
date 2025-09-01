import { Injectable } from '@nestjs/common';

@Injectable()
export class DebugService {
  log(...args: unknown[]): void {
    // use unknown instead of any
    if (process.env.NODE_ENV === 'development') {
      console.log('[DEBUG]', ...args);
    }
  }

  warn(...args: unknown[]): void {
    if (process.env.NODE_ENV === 'development') {
      console.warn('[DEBUG][WARN]', ...args);
    }
  }

  error(message: string, ...args: unknown[]): void {
    if (process.env.NODE_ENV === 'development') {
      console.error('[DEBUG][ERROR]', message, ...args);
    }
  }
}
