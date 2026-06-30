// src/providers/wallpapers/types.ts

/**
 * Domain model for a wallpaper.
 */
export interface Wallpaper {
  id: string;
  url: string; // URL of the image (full resolution)
  thumbnailUrl: string; // URL of a thumbnail version
  photographer?: string;
  source: 'mock' | 'pexels';
}

/** Request parameters for fetching wallpapers */
export interface GetWallpapersParams {
  /** Number of items to fetch */
  limit?: number;
  /** Pagination offset */
  offset?: number;
  /** Optional search query */
  query?: string;
}

/** Service contract that all wallpaper providers must fulfil */
export interface WallpaperProvider {
  /** Fetch a list of wallpapers according to the supplied params */
  getWallpapers(params: GetWallpapersParams): Promise<Wallpaper[]>;
}
