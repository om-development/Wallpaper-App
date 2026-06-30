# Architecture

## Architecture Goals

The application architecture must support a premium wallpaper experience while staying inexpensive to operate. The MVP should require no custom backend, no hosted image storage, and no paid infrastructure beyond the Google Play Developer Account.

Primary goals:

- Keep the UI independent from wallpaper providers.
- Keep images hosted by legal providers and their CDNs.
- Preserve 60 FPS grid scrolling on mid-range Android devices.
- Make feature growth possible without large rewrites.
- Keep state predictable, typed, and locally resilient.
- Avoid unnecessary complexity that would slow future development.

## Technology Stack

| Area | Technology | Role |
| --- | --- | --- |
| App runtime | Expo | Cross-platform React Native foundation and build workflow |
| Language | TypeScript | Type safety and maintainable contracts |
| Styling | NativeWind | Token-driven styling with utility ergonomics |
| Navigation | React Navigation | Stack, tabs, modal flows, and deep linking support |
| Server state | React Query | API fetching, caching, retries, pagination, and stale state |
| Client state | Zustand | Lightweight app state such as theme, filters, and UI preferences |
| Local persistence | MMKV | Fast persisted storage for favorites, settings, ad timestamps, and small metadata |
| Images | Expo Image | Efficient image rendering, caching, placeholders, and transitions |
| Lists | FlashList | High-performance virtualized image grids |
| Animation | Reanimated | Smooth UI animations on the native thread |
| Gestures | React Native Gesture Handler | Reliable touch and gesture handling |
| Monetization | Google AdMob | Native ads, limited interstitials, optional banners |
| First provider | Pexels API | Legal wallpaper metadata and image URLs |

## High-Level System

```mermaid
flowchart TD
  UI[Screens and Components] --> Hooks[Feature Hooks]
  Hooks --> Query[React Query]
  Query --> Service[WallpaperService]
  Service --> Provider[PexelsProvider]
  Provider --> Pexels[Pexels API]
  Pexels --> CDN[Pexels CDN]
  UI --> Image[Expo Image]
  Image --> CDN
  UI --> Store[Zustand UI Store]
  UI --> Persist[MMKV]
  Ads[Ad Components and Ad Policy] --> MMKVAd[MMKV Ad Frequency State]
```

Important rule: screens and UI components must never call Pexels directly. They consume feature hooks, and feature hooks call service abstractions.

## Architectural Style

Use feature-based architecture with a small shared core.

Feature-based architecture is recommended because the app will grow by product areas: wallpapers, categories, search, favorites, downloads, settings, ads, and theming. Keeping related screens, hooks, components, and feature logic together reduces cross-folder hunting and makes long-term maintenance easier.

The architecture should avoid two extremes:

- A flat project where every component and hook lives in global folders.
- A heavy enterprise architecture with too many abstractions for a mobile MVP.

The right balance is a clear feature boundary with shared primitives for UI, API, storage, and design tokens.

## Application Layers

### 1. App Shell

Responsible for bootstrapping providers and global concerns.

Includes:

- Navigation container
- Query client provider
- Theme provider
- Gesture handler root
- Safe area provider
- AdMob initialization
- Error boundary
- Splash/loading coordination

The app shell should not contain feature business logic.

### 2. Navigation Layer

Responsible for user movement across screens.

Recommended navigation:

- Root stack
- Bottom tabs for main areas
- Modal or pushed stack for wallpaper detail
- Settings stack

Suggested structure:

```text
RootStack
  MainTabs
    HomeStack
      HomeScreen
      WallpaperDetailScreen
    CategoriesStack
      CategoriesScreen
      CategoryFeedScreen
      WallpaperDetailScreen
    SearchStack
      SearchScreen
      SearchResultsScreen
      WallpaperDetailScreen
    FavoritesStack
      FavoritesScreen
      WallpaperDetailScreen
    SettingsStack
      SettingsScreen
      AboutScreen
  OnboardingModal future
```

Avoid duplicating detail screen logic. If the same screen appears in multiple stacks, use a shared screen component and typed navigation params.

### 3. Feature Layer

Each feature owns its domain logic.

Examples:

- `features/wallpapers`
- `features/search`
- `features/categories`
- `features/favorites`
- `features/downloads`
- `features/settings`
- `features/ads`

A feature may contain:

- Screens
- Feature-specific components
- Hooks
- Types
- Query keys
- Local helpers
- Tests

Features may depend on shared modules, but shared modules should not depend on features.

### 4. Shared Layer

Shared modules provide reusable building blocks.

Examples:

- Design tokens
- Base UI components
- API client helpers
- Provider interfaces
- Storage wrappers
- Error types
- Utility functions
- Accessibility helpers

Shared modules should stay generic and stable. Do not move feature-specific code into shared just because it is used twice.

### 5. Data Layer

Responsible for external provider communication and local persistence.

External data:

- Provider API clients
- Provider adapters
- Normalization
- Pagination
- Error mapping

Local data:

- MMKV favorites
- MMKV settings
- MMKV ad frequency timestamps
- Optional lightweight metadata cache

React Query should own remote cache state. Zustand should not duplicate server data unless there is a clear reason.

## Data Flow

### Feed Flow

```mermaid
sequenceDiagram
  participant Screen as HomeScreen
  participant Hook as useWallpaperFeed
  participant Query as React Query
  participant Service as WallpaperService
  participant Provider as PexelsProvider
  participant API as Pexels API

  Screen->>Hook: render feed
  Hook->>Query: useInfiniteQuery(feed key)
  Query->>Service: getCuratedWallpapers(params)
  Service->>Provider: search/curated request
  Provider->>API: HTTP request
  API-->>Provider: provider response
  Provider-->>Service: normalized wallpapers
  Service-->>Query: WallpaperPage
  Query-->>Hook: data/loading/error
  Hook-->>Screen: view model
```

### Download Flow

```mermaid
sequenceDiagram
  participant User
  participant Detail as WallpaperDetailScreen
  participant Download as DownloadService
  participant Provider as WallpaperService
  participant File as Device Storage
  participant Ads as AdPolicy

  User->>Detail: taps download
  Detail->>Provider: resolve best download URL
  Provider-->>Detail: direct image URL and metadata
  Detail->>Download: download to local file
  Download->>File: save image
  File-->>Download: saved result
  Download-->>Detail: success
  Detail->>Ads: maybe show daily interstitial
  Ads-->>Detail: allowed or skipped
  Detail-->>User: success feedback
```

The ad check happens after the file is saved, never before.

## State Management Strategy

### React Query

Use React Query for server state:

- Wallpaper feeds
- Category feeds
- Search results
- Provider metadata
- Paginated API responses

React Query should manage:

- Loading states
- Error states
- Retries
- Pagination
- Cache freshness
- Request deduplication
- Refetch behavior

Recommended defaults:

```ts
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 30,
      retry: 2,
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
    },
  },
});
```

### Zustand

Use Zustand for small client state:

- Theme preference
- Safe search preference if implemented
- Active grid density
- Last selected category
- Temporary UI filters
- Maybe onboarding completion

Do not store complete feed pages in Zustand. That duplicates React Query and increases memory usage.

### MMKV

Use MMKV for persisted local values:

- Favorites
- Theme preference
- Ad frequency timestamps
- Recently downloaded metadata
- Settings
- Lightweight feature flags

MMKV access should be wrapped. Components should not manually call raw storage methods.

Example wrapper pattern:

```ts
export const storage = new MMKV({ id: 'wallpaper-app' });

export function getJson<T>(key: string, fallback: T): T {
  const raw = storage.getString(key);
  if (!raw) return fallback;

  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function setJson<T>(key: string, value: T): void {
  storage.set(key, JSON.stringify(value));
}
```

## Provider Abstraction

All provider integrations must implement a shared interface. The UI consumes normalized `Wallpaper` models, never raw Pexels objects.

```ts
export interface WallpaperProvider {
  id: WallpaperProviderId;
  getCuratedWallpapers(params: CuratedWallpaperParams): Promise<WallpaperPage>;
  searchWallpapers(params: SearchWallpaperParams): Promise<WallpaperPage>;
  getWallpaperById(id: string): Promise<Wallpaper | null>;
}
```

The first provider is `PexelsProvider`. Future providers may include Unsplash, Pixabay, and NASA.

Why this is the right approach:

- Keeps UI stable as providers change.
- Allows multiple providers later without rewriting screens.
- Centralizes legal metadata and attribution handling.
- Makes testing easier with mock providers.
- Supports provider-specific quirks behind one contract.

## Normalized Domain Model

The app should define a provider-neutral wallpaper model.

```ts
export interface Wallpaper {
  id: string;
  provider: WallpaperProviderId;
  providerWallpaperId: string;
  title: string;
  description?: string;
  photographerName?: string;
  photographerUrl?: string;
  attributionText?: string;
  width: number;
  height: number;
  averageColor?: string;
  blurHash?: string;
  urls: WallpaperImageUrls;
  sourceUrl?: string;
  tags?: string[];
}

export interface WallpaperImageUrls {
  thumbnail: string;
  small: string;
  medium: string;
  large: string;
  original?: string;
}
```

Use provider-prefixed IDs internally when combining multiple providers:

```ts
const wallpaperId = `${providerId}:${providerWallpaperId}`;
```

## API Key Strategy

API keys must not be hardcoded directly into source files.

Recommended Expo approach:

- Use environment variables for local development.
- Use EAS secrets for build-time secrets.
- Expose only values required by the client through Expo config.
- Treat public mobile API keys as discoverable and design accordingly.

Important note: in a zero-server mobile app, provider API keys embedded in the client can be extracted. This is acceptable for MVP only when provider terms allow client-side usage and usage is monitored. If abuse, quota pressure, or provider terms require stricter protection, introduce a minimal backend proxy in a later scale phase.

## Error Handling Architecture

Use typed application errors instead of leaking provider-specific errors into UI.

```ts
export type AppErrorCode =
  | 'NETWORK_ERROR'
  | 'RATE_LIMITED'
  | 'PROVIDER_UNAVAILABLE'
  | 'NOT_FOUND'
  | 'DOWNLOAD_FAILED'
  | 'PERMISSION_DENIED'
  | 'UNKNOWN';

export interface AppError {
  code: AppErrorCode;
  message: string;
  recoverable: boolean;
  cause?: unknown;
}
```

UI should display calm, user-friendly messages:

- "Could not load wallpapers. Try again."
- "Download failed. Check your connection and retry."
- "Permission is needed to save this wallpaper."

Avoid exposing technical API messages to users.

## Offline Resilience

MVP offline support should be pragmatic:

- React Query should keep cached feed data visible when possible.
- Favorites should always work offline because they are local.
- Download requires network unless already cached at full quality.
- Show a clear offline state for fresh search/feed requests.
- Do not promise offline wallpapers until dedicated offline cache exists.

Future offline cache may store selected downloaded wallpapers and metadata.

## Theming Architecture

The app should use semantic theme tokens, not raw colors.

Architecture:

```text
shared/theme
  tokens.ts
  lightTheme.ts
  darkTheme.ts
  ThemeProvider.tsx
  useTheme.ts
```

Components should reference semantic values:

```ts
const { colors } = useTheme();

return <View style={{ backgroundColor: colors.surface }} />;
```

With NativeWind, map tokens to theme-aware class names or a utility function. Do not scatter raw hex values through components.

## Navigation Architecture

Use strongly typed routes.

```ts
export type RootStackParamList = {
  MainTabs: undefined;
  WallpaperDetail: { wallpaperId: string; initialWallpaper?: Wallpaper };
};
```

Rules:

- Pass IDs and minimal initial display data, not large feed arrays.
- Detail screens should fetch or hydrate from existing cache.
- Keep route names centralized.
- Avoid stringly typed navigation calls.

## Ads Architecture

Ads are a feature, not a global side effect.

`features/ads` should own:

- Ad unit config
- Ad frequency rules
- Native ad components
- Interstitial loading and display coordination
- MMKV persistence for last interstitial date
- Development vs production ad unit handling

The download feature can ask ads whether an interstitial is allowed after success, but download logic should not know AdMob details.

```ts
if (adPolicy.canShowPostDownloadInterstitial()) {
  await interstitialAds.showPostDownloadAd();
}
```

## Dependency Rules

Allowed dependencies direction:

```text
app -> features -> shared
features -> shared
shared -> no features
```

Forbidden:

- Shared modules importing feature modules.
- UI components directly importing provider clients.
- Screens directly reading raw MMKV keys.
- Components hardcoding API endpoints.
- Feature modules mutating another feature store directly.

## Testing Architecture

Recommended test levels:

| Level | Tools | Use For |
| --- | --- | --- |
| Unit | Jest, React Native Testing Library | Utility functions, stores, hooks, components |
| Integration | Jest with mocked providers | Feature hooks, service behavior, API normalization |
| Visual/manual QA | Expo dev builds and screenshots | Feed, detail, theme, ads, downloads |
| E2E future | Detox or Maestro | Core flows before scale phase |

MVP should prioritize tests around:

- Provider normalization
- Favorites persistence
- Ad frequency rules
- Query key generation
- Download success/failure handling
- Theme token availability

## Build And Release Architecture

Use Expo Application Services when ready for release builds.

Recommended environments:

| Environment | Purpose |
| --- | --- |
| Development | Local Expo development with test API keys and test ads |
| Preview | Internal APK/AAB testing builds |
| Production | Play Store build with production app identifiers and production ad units |

Configuration should be environment-aware through Expo config and EAS profiles.

## Architecture Checklist

Before implementing or approving a feature:

- [ ] Does it preserve zero-server MVP assumptions?
- [ ] Does UI avoid direct provider calls?
- [ ] Are raw provider responses normalized?
- [ ] Does server state live in React Query?
- [ ] Does persistent local state go through MMKV wrappers?
- [ ] Are styles token-based and theme-safe?
- [ ] Does it handle loading, empty, error, and offline states?
- [ ] Does it avoid unnecessary re-renders in lists?
- [ ] Does it respect ad placement and frequency rules?
- [ ] Does it keep dependencies moving from app to features to shared?
