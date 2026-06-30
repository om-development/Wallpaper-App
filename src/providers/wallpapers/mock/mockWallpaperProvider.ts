// src/providers/wallpapers/mock/mockWallpaperProvider.ts

import { Wallpaper, WallpaperProvider, GetWallpapersParams } from '../types';

/**
 * Simple mock provider returning a static list of wallpapers.
 * This is used during development and testing.
 */
export const mockWallpaperProvider: WallpaperProvider = {
  async getWallpapers(params: GetWallpapersParams): Promise<Wallpaper[]> {
    // A fixed set of sample wallpapers. In a real app, replace with realistic data.
    const sampleWallpapers: Wallpaper[] = [
      {
        id: '1',
        url: 'https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg?auto=compress&cs=tinysrgb&h=200',
        photographer: 'John Doe',
        source: 'mock',
      },
      {
        id: '2',
        url: 'https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg',
        thumbnailUrl: 'https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg?auto=compress&cs=tinysrgb&h=200',
        photographer: 'Jane Smith',
        source: 'mock',
      },
    ];
    // Apply simple pagination logic if requested.
    const { offset = 0, limit = sampleWallpapers.length, query } = params;
    let filtered = sampleWallpapers;
    if (query) {
      const q = query.toLowerCase();
      filtered = filtered.filter((w) => w.photographer?.toLowerCase().includes(q) ?? false);
    }
    return filtered.slice(offset, offset + limit);
  },
};
