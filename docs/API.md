# API

## Purpose

This document defines the wallpaper data architecture. The UI must never communicate directly with Pexels or any future provider. All external image providers sit behind a provider-neutral service layer.

The goals are:

- Keep provider details out of screens.
- Normalize different provider responses into one app model.
- Preserve legal and attribution metadata.
- Support future providers without rewriting UI.
- Keep the MVP zero-server when provider terms allow it.
- Make API failures, pagination, and rate limits predictable.

## Source Of Truth And Compliance

`PROJECT_CONTEXT.md` says the app must use legal sources, prefer Pexels first, never scrape websites, and never violate API terms.

Important compliance rule:

> Pexels may be the first implemented provider only if the current Pexels API terms allow the planned wallpaper-app use case or written permission is obtained.

Why this matters: the official Pexels API documentation includes provider guidelines, attribution guidance, default rate limits, and restrictions on replicating core Pexels functionality. The official Pexels license also has redistribution restrictions. Before Play Store release, review the current Pexels API documentation and license:

- [Pexels API Documentation](https://www.pexels.com/api/documentation/)
- [Pexels License](https://www.pexels.com/license/)

If current terms prohibit the app's planned use, do not ship Pexels-backed wallpaper browsing until permission is granted or a compatible provider is selected. This does not change the architecture: the provider abstraction remains the correct design.

## API Architecture Overview

```mermaid
flowchart TD
  Screen[Screen] --> Hook[Feature Hook]
  Hook --> Query[React Query]
  Query --> Service[WallpaperService]
  Service --> Registry[Provider Registry]
  Registry --> Pexels[Pexels Provider]
  Registry --> Unsplash[Future Unsplash Provider]
  Registry --> Pixabay[Future Pixabay Provider]
  Registry --> NASA[Future NASA Provider]
  Pexels --> PexelsAPI[Pexels API]
```

Rules:

- Screens call hooks.
- Hooks call React Query.
- React Query calls `WallpaperService`.
- `WallpaperService` calls providers.
- Providers call external APIs.
- Providers return normalized domain models.

## Provider Strategy

Use a provider system from the beginning. This adds a small amount of structure but prevents painful rewrites when adding Unsplash, Pixabay, NASA, curated local lists, or a future backend proxy.

### Provider Types

```ts
export type WallpaperProviderId =
  | 'pexels'
  | 'unsplash'
  | 'pixabay'
  | 'nasa'
  | 'local-curated';
```

### Provider Interface

```ts
export interface WallpaperProvider {
  id: WallpaperProviderId;
  displayName: string;
  capabilities: WallpaperProviderCapabilities;

  getCuratedWallpapers(
    params: CuratedWallpaperParams
  ): Promise<WallpaperPage>;

  searchWallpapers(
    params: SearchWallpaperParams
  ): Promise<WallpaperPage>;

  getWallpaperById(id: string): Promise<Wallpaper | null>;
}

export interface WallpaperProviderCapabilities {
  curated: boolean;
  search: boolean;
  categories: boolean;
  colorFilter: boolean;
  orientationFilter: boolean;
  directDownloadUrls: boolean;
  requiresAttribution: boolean;
}
```

Provider capabilities allow the UI and service layer to make safe choices without checking provider names everywhere.

## Service Interface

The app-level service should be provider-neutral.

```ts
export interface WallpaperService {
  getHomeFeed(params: HomeFeedParams): Promise<WallpaperPage>;
  getCategoryFeed(params: CategoryFeedParams): Promise<WallpaperPage>;
  search(params: SearchWallpaperParams): Promise<WallpaperPage>;
  getWallpaper(id: string): Promise<Wallpaper | null>;
  getDownloadCandidate(wallpaper: Wallpaper): WallpaperDownloadCandidate;
}
```

Recommended implementation:

```ts
export function createWallpaperService(
  registry: WallpaperProviderRegistry
): WallpaperService {
  return {
    getHomeFeed(params) {
      return registry.primary().getCuratedWallpapers(params);
    },

    getCategoryFeed(params) {
      return registry.primary().searchWallpapers({
        query: params.query,
        page: params.page,
        perPage: params.perPage,
        orientation: 'portrait',
      });
    },

    search(params) {
      return registry.primary().searchWallpapers(params);
    },

    getWallpaper(id) {
      const { providerId, providerWallpaperId } = parseWallpaperId(id);
      return registry.get(providerId).getWallpaperById(providerWallpaperId);
    },

    getDownloadCandidate(wallpaper) {
      return chooseDownloadCandidate(wallpaper);
    },
  };
}
```

## Domain Models

### Wallpaper

```ts
export interface Wallpaper {
  id: string;
  provider: WallpaperProviderId;
  providerWallpaperId: string;
  title: string;
  description?: string;
  alt?: string;
  photographerName?: string;
  photographerUrl?: string;
  attributionText?: string;
  sourceUrl?: string;
  width: number;
  height: number;
  aspectRatio: number;
  averageColor?: string;
  urls: WallpaperImageUrls;
  tags: string[];
  createdAt?: string;
}
```

### Image URLs

```ts
export interface WallpaperImageUrls {
  tiny: string;
  thumbnail: string;
  small: string;
  medium: string;
  large: string;
  portrait?: string;
  landscape?: string;
  original?: string;
}
```

### Wallpaper Page

```ts
export interface WallpaperPage {
  items: Wallpaper[];
  page: number;
  perPage: number;
  totalResults?: number;
  nextPage?: number;
  previousPage?: number;
  provider: WallpaperProviderId;
  rateLimit?: ProviderRateLimit;
}

export interface ProviderRateLimit {
  limit?: number;
  remaining?: number;
  resetAt?: string;
}
```

### Params

```ts
export interface PaginationParams {
  page?: number;
  perPage?: number;
}

export interface HomeFeedParams extends PaginationParams {
  orientation?: WallpaperOrientation;
}

export interface CategoryFeedParams extends PaginationParams {
  categoryId: string;
  query: string;
  orientation?: WallpaperOrientation;
}

export interface SearchWallpaperParams extends PaginationParams {
  query: string;
  orientation?: WallpaperOrientation;
  color?: string;
  size?: 'small' | 'medium' | 'large';
}

export type WallpaperOrientation = 'portrait' | 'landscape' | 'square';
```

For an Android wallpaper app, default to `portrait` where the provider supports it.

## Pexels Provider

### Official API Basics

Pexels provides a REST JSON API. Requests require an API key through an `Authorization` header. The photo API includes search, curated photos, and photo lookup endpoints. Pexels paginated endpoints accept `page` and `per_page`, with documented maximum page sizes.

Relevant endpoints from official docs:

| Need | Endpoint |
| --- | --- |
| Search photos | `GET https://api.pexels.com/v1/search` |
| Curated photos | `GET https://api.pexels.com/v1/curated` |
| Get photo | `GET https://api.pexels.com/v1/photos/:id` |

Use the official documentation as the implementation authority, not this summary.

### Pexels Raw Types

```ts
export interface PexelsPhoto {
  id: number;
  width: number;
  height: number;
  url: string;
  photographer: string;
  photographer_url: string;
  photographer_id: number;
  avg_color?: string;
  src: PexelsPhotoSrc;
  liked?: boolean;
  alt?: string;
}

export interface PexelsPhotoSrc {
  original: string;
  large2x: string;
  large: string;
  medium: string;
  small: string;
  portrait: string;
  landscape: string;
  tiny: string;
}

export interface PexelsPageResponse {
  page: number;
  per_page: number;
  photos: PexelsPhoto[];
  total_results?: number;
  next_page?: string;
  prev_page?: string;
}
```

### Pexels Normalization

```ts
export function mapPexelsPhoto(photo: PexelsPhoto): Wallpaper {
  const provider: WallpaperProviderId = 'pexels';
  const providerWallpaperId = String(photo.id);

  return {
    id: `${provider}:${providerWallpaperId}`,
    provider,
    providerWallpaperId,
    title: photo.alt || `Wallpaper by ${photo.photographer}`,
    alt: photo.alt,
    photographerName: photo.photographer,
    photographerUrl: photo.photographer_url,
    attributionText: `Photo by ${photo.photographer} on Pexels`,
    sourceUrl: photo.url,
    width: photo.width,
    height: photo.height,
    aspectRatio: photo.width / photo.height,
    averageColor: photo.avg_color,
    urls: {
      tiny: photo.src.tiny,
      thumbnail: photo.src.medium,
      small: photo.src.small,
      medium: photo.src.medium,
      large: photo.src.large2x || photo.src.large,
      portrait: photo.src.portrait,
      landscape: photo.src.landscape,
      original: photo.src.original,
    },
    tags: [],
  };
}
```

Why store attribution even when not always legally required:

- It respects photographers.
- It supports provider API guidelines.
- It builds user trust.
- It prepares the app for providers that do require attribution.

## Provider Registry

```ts
export interface WallpaperProviderRegistry {
  primary(): WallpaperProvider;
  get(providerId: WallpaperProviderId): WallpaperProvider;
  list(): WallpaperProvider[];
}

export function createProviderRegistry(
  providers: WallpaperProvider[],
  primaryProviderId: WallpaperProviderId
): WallpaperProviderRegistry {
  const providerMap = new Map(providers.map((provider) => [provider.id, provider]));

  return {
    primary() {
      const provider = providerMap.get(primaryProviderId);
      if (!provider) throw new Error(`Missing primary provider: ${primaryProviderId}`);
      return provider;
    },

    get(providerId) {
      const provider = providerMap.get(providerId);
      if (!provider) throw new Error(`Missing provider: ${providerId}`);
      return provider;
    },

    list() {
      return providers;
    },
  };
}
```

## HTTP Client

Use a small typed HTTP wrapper. Avoid sprinkling fetch configuration across providers.

```ts
export interface HttpClient {
  get<T>(url: string, options?: HttpRequestOptions): Promise<HttpResponse<T>>;
}

export interface HttpRequestOptions {
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean | undefined>;
  timeoutMs?: number;
}

export interface HttpResponse<T> {
  data: T;
  status: number;
  headers: Record<string, string>;
}
```

Provider clients can then focus on provider logic, not low-level request details.

## Error Mapping

External errors should be mapped to app errors.

| HTTP/Provider Situation | App Error Code | UI Behavior |
| --- | --- | --- |
| No connection | `NETWORK_ERROR` | Show offline/retry state |
| Timeout | `NETWORK_ERROR` | Retry option |
| 401/403 | `PROVIDER_UNAVAILABLE` | Generic provider unavailable message |
| 404 | `NOT_FOUND` | Show not found state |
| 429 | `RATE_LIMITED` | Back off and show retry later |
| 500+ | `PROVIDER_UNAVAILABLE` | Retry with cached data if available |
| Invalid response shape | `PROVIDER_UNAVAILABLE` | Log and show safe error |

```ts
export class AppError extends Error {
  constructor(
    public code: AppErrorCode,
    message: string,
    public recoverable = true,
    public cause?: unknown
  ) {
    super(message);
  }
}
```

## Pagination

React Query should use infinite queries for feeds and search.

```ts
export const wallpaperQueryKeys = {
  all: ['wallpapers'] as const,
  home: (params: HomeFeedParams) =>
    [...wallpaperQueryKeys.all, 'home', params] as const,
  category: (params: Omit<CategoryFeedParams, 'page'>) =>
    [...wallpaperQueryKeys.all, 'category', params] as const,
  search: (params: Omit<SearchWallpaperParams, 'page'>) =>
    [...wallpaperQueryKeys.all, 'search', params] as const,
};
```

```ts
export function useWallpaperSearch(params: SearchWallpaperParams) {
  return useInfiniteQuery({
    queryKey: wallpaperQueryKeys.search({ ...params, page: undefined }),
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      wallpaperService.search({ ...params, page: pageParam }),
    getNextPageParam: (lastPage) => lastPage.nextPage,
    enabled: params.query.trim().length > 0,
  });
}
```

Rules:

- Do not use provider `next_page` URLs directly in UI.
- Convert provider pagination into numeric `nextPage` where possible.
- Clamp `perPage` to provider limits.
- Use a page size that balances perceived speed and quota.

Recommended `perPage` for MVP: `30`.

## Query Defaults

```ts
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 30,
      retry: (failureCount, error) => {
        if (isRateLimitedError(error)) return false;
        return failureCount < 2;
      },
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
    },
  },
});
```

Why:

- Wallpaper feeds do not need second-by-second freshness.
- Caching improves perceived speed and reduces API requests.
- Rate-limited requests should not be hammered with retries.

## Image URL Selection

Use different image sizes for different UI contexts.

| Context | Preferred URL |
| --- | --- |
| Feed card thumbnail | `thumbnail` or provider medium |
| Feed prefetch | `medium` |
| Detail preview | `large` or `portrait` |
| Download | `original` if allowed, otherwise highest suitable provider URL |
| Sharing preview | `medium` |

For Android wallpapers, portrait images are ideal. If a landscape image is shown, make cropping clear and avoid surprising downloads.

## Download Candidate

```ts
export interface WallpaperDownloadCandidate {
  url: string;
  width: number;
  height: number;
  filename: string;
  mimeType?: string;
  attributionText?: string;
  sourceUrl?: string;
}

export function chooseDownloadCandidate(wallpaper: Wallpaper): WallpaperDownloadCandidate {
  const url = wallpaper.urls.original || wallpaper.urls.portrait || wallpaper.urls.large;

  return {
    url,
    width: wallpaper.width,
    height: wallpaper.height,
    filename: `${wallpaper.provider}-${wallpaper.providerWallpaperId}.jpg`,
    attributionText: wallpaper.attributionText,
    sourceUrl: wallpaper.sourceUrl,
  };
}
```

## Rate Limit Handling

Pexels includes rate limit information in successful response headers. The app should capture this in provider responses when available.

Recommended behavior:

- Store current remaining quota in memory or lightweight diagnostics state.
- Do not show quota details to normal users.
- Reduce automatic requests when quota is low.
- Avoid live search on every keystroke.
- Prefer submit-based search for MVP.
- Cache feed pages through React Query.

## Environment Configuration

Do not hardcode API keys in source files.

Recommended files:

```text
.env.example
app.config.ts
src/shared/config/env.ts
```

Example `.env.example`:

```text
EXPO_PUBLIC_PEXELS_API_KEY=
EXPO_PUBLIC_PRIMARY_WALLPAPER_PROVIDER=pexels
```

Example config access:

```ts
export const env = {
  pexelsApiKey: process.env.EXPO_PUBLIC_PEXELS_API_KEY,
  primaryProvider: process.env.EXPO_PUBLIC_PRIMARY_WALLPAPER_PROVIDER || 'pexels',
};
```

Important: public Expo environment variables are not secret in a built mobile app. If provider terms require secret protection, use a backend proxy in a later phase.

## Mock Provider

Create a mock provider early for development and testing.

```ts
export const mockWallpaperProvider: WallpaperProvider = {
  id: 'local-curated',
  displayName: 'Local Curated',
  capabilities: {
    curated: true,
    search: true,
    categories: true,
    colorFilter: false,
    orientationFilter: false,
    directDownloadUrls: true,
    requiresAttribution: false,
  },
  async getCuratedWallpapers(params) {
    return createMockWallpaperPage(params.page || 1);
  },
  async searchWallpapers(params) {
    return createMockWallpaperPage(params.page || 1, params.query);
  },
  async getWallpaperById(id) {
    return mockWallpapers.find((item) => item.providerWallpaperId === id) || null;
  },
};
```

Benefits:

- UI can be built before final provider approval.
- Tests are deterministic.
- Demos do not consume API quota.
- Development can continue if provider API is unavailable.

## Future Multi-Provider Strategy

When multiple providers are enabled, the service can evolve from primary-provider routing to merged feeds.

Possible strategies:

| Strategy | Use When | Tradeoff |
| --- | --- | --- |
| Primary only | MVP | Simple, predictable |
| Category-specific provider | Some providers fit certain content better | More routing logic |
| Merged pages | More variety | Requires dedupe, ranking, and quota management |
| Backend-curated feed | Scale phase | Adds maintenance but improves control |

Do not implement merged provider ranking in MVP unless there is a clear need.

## API QA Checklist

- [ ] UI does not import provider clients.
- [ ] Provider responses are normalized.
- [ ] Provider terms have been reviewed before release.
- [ ] Attribution metadata is preserved.
- [ ] API keys are not hardcoded in source files.
- [ ] Search is submit-based or quota-safe.
- [ ] Pagination is handled with React Query infinite queries.
- [ ] Rate-limit responses are mapped safely.
- [ ] Errors are converted to app error codes.
- [ ] Mock provider exists for tests and development.
- [ ] Download URL selection is centralized.
