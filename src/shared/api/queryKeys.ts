export const wallpaperQueryKeys = {
  all: ['wallpapers'] as const,
  home: (params: Record<string, any>) =>
    [...wallpaperQueryKeys.all, 'home', params] as const,
  category: (params: Record<string, any>) =>
    [...wallpaperQueryKeys.all, 'category', params] as const,
  search: (params: Record<string, any>) =>
    [...wallpaperQueryKeys.all, 'search', params] as const,
  detail: (id: string) =>
    [...wallpaperQueryKeys.all, 'detail', id] as const,
};
