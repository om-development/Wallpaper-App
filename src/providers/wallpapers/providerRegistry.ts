// src/providers/wallpapers/providerRegistry.ts

import { WallpaperProvider } from './types';
import { mockWallpaperProvider } from './mock/mockWallpaperProvider';
// Import the Pexels provider lazily to avoid bundling in dev if not needed.
let pexelsProvider: WallpaperProvider | null = null;

/**
 * Returns the appropriate WallpaperProvider based on environment.
 * In development, we use the mock provider. In production, the Pexels provider is used.
 */
export const getWallpaperProvider = (): WallpaperProvider => {
  if (__DEV__) {
    return mockWallpaperProvider;
  }
  // Lazy load the Pexels provider on first call.
  if (!pexelsProvider) {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { pexelsProvider: prodProvider } = require('./pexels/pexelsProvider');
    pexelsProvider = prodProvider;
  }
  return pexelsProvider!;
};
