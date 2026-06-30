// src/providers/wallpapers/pexels/pexelsProvider.ts

import { Wallpaper, WallpaperProvider, GetWallpapersParams } from '../types';
import { httpClient } from '../../shared/api/httpClient';

/**
 * Pexels API provider implementation.
 * Requires a PEXELS_API_KEY environment variable.
 */
export const pexelsProvider: WallpaperProvider = {
  async getWallpapers(params: GetWallpapersParams): Promise<Wallpaper[]> {
    const apiKey = process.env.PEXELS_API_KEY;
    if (!apiKey) {
      throw new Error('PEXELS_API_KEY is not set');
    }
    const { offset = 0, limit = 15, query } = params;
    const baseUrl = query
      ? `https://api.pexels.com/v1/search`
      : `https://api.pexels.com/v1/curated`;
    const url = `${baseUrl}?per_page=${limit}&page=${Math.floor(offset / limit) + 1}` + (query ? `&query=${encodeURIComponent(query)}` : '');
    const response = await httpClient.get<any>(url, {
      headers: { Authorization: apiKey },
    });
    const photos = response.data.photos as any[];
    return photos.map((p) => ({
      id: String(p.id),
      url: p.src.original,
      thumbnailUrl: p.src.medium,
      photographer: p.photographer,
      source: 'pexels',
    }));
  },
};
