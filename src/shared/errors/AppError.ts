export type AppErrorCode =
  | 'NETWORK_ERROR'
  | 'RATE_LIMITED'
  | 'PROVIDER_UNAVAILABLE'
  | 'NOT_FOUND'
  | 'DOWNLOAD_FAILED'
  | 'PERMISSION_DENIED'
  | 'UNKNOWN';

export class AppError extends Error {
  constructor(
    public code: AppErrorCode,
    message: string,
    public recoverable = true,
    public cause?: unknown
  ) {
    super(message);
    this.name = 'AppError';
    
    // Ensure proper prototype chain for ES5 / TS environments
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

/**
 * Type guard to check if an error is an instance of AppError.
 */
export function isAppError(error: unknown): error is AppError {
  return error instanceof AppError;
}

/**
 * Standard utility to parse rate limit headers and check if a status corresponds to a rate limit.
 */
export function isRateLimitedError(error: unknown): boolean {
  return isAppError(error) && error.code === 'RATE_LIMITED';
}
