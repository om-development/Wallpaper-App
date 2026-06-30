import { AppErrorCode } from './AppError';

export const errorMessages: Record<AppErrorCode, string> = {
  NETWORK_ERROR: 'Could not load wallpapers. Please check your internet connection and try again.',
  RATE_LIMITED: 'You have made too many requests. Please wait a moment and try again.',
  PROVIDER_UNAVAILABLE: 'The wallpaper service is currently unavailable. Please try again later.',
  NOT_FOUND: 'The requested wallpaper or collection could not be found.',
  DOWNLOAD_FAILED: 'Failed to download the wallpaper. Check your connection and retry.',
  PERMISSION_DENIED: 'Storage permission is required to download and save wallpapers.',
  UNKNOWN: 'An unexpected error occurred. Please try again.',
};

/**
 * Returns a user-friendly error message for a given error code.
 */
export function getErrorMessage(code: AppErrorCode): string {
  return errorMessages[code] || errorMessages.UNKNOWN;
}
