// src/providers/wallpapers/WallpaperService.ts

import { getWallpaperProvider } from './providerRegistry';
import { Wallpaper, GetWallpapersParams } from './types';

/**
 * Facade service exposing a simple API for the rest of the app.
 * It delegates to the concrete provider selected by `getWallpaperProvider`.
 */
export const WallpaperService = {
  async getWallpapers(params: GetWallpapersParams): Promise<Wallpaper[]> {
    const provider = getWallpaperProvider();
    return provider.getWallpapers(params);
  },
};
