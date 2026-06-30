# Folder Structure

## Purpose

This document defines the recommended repository structure for a production-quality Expo React Native wallpaper app. The project should use feature-based architecture with a small shared foundation.

The goals are:

- Keep product features easy to find.
- Keep shared primitives stable and reusable.
- Prevent UI from depending directly on providers.
- Support future providers and monetization without large rewrites.
- Make testing and documentation straightforward.

## Recommended Root Structure

```text
Wallpaper App/
  app.config.ts
  App.tsx
  babel.config.js
  eas.json
  metro.config.js
  package.json
  tsconfig.json
  tailwind.config.ts
  PROJECT_CONTEXT.md
  docs/
    PROJECT_GUIDE.md
    ARCHITECTURE.md
    DESIGN_SYSTEM.md
    FEATURES.md
    API.md
    FOLDER_STRUCTURE.md
    CODING_STANDARDS.md
    PERFORMANCE.md
    MONETIZATION.md
    ROADMAP.md
    GEMINI_RULES.md
  assets/
    fonts/
    icons/
    images/
    splash/
  src/
    app/
    features/
    shared/
    navigation/
    providers/
    types/
```

## Source Structure

```text
src/
  app/
    AppProviders.tsx
    ErrorBoundary.tsx
    queryClient.ts
    bootstrap.ts
  navigation/
    RootNavigator.tsx
    MainTabs.tsx
    routes.ts
    navigationTypes.ts
    linking.ts
  features/
    wallpapers/
    categories/
    search/
    favorites/
    downloads/
    settings/
    ads/
  shared/
    api/
    config/
    constants/
    errors/
    hooks/
    storage/
    theme/
    ui/
    utils/
  providers/
    wallpapers/
      WallpaperService.ts
      providerRegistry.ts
      types.ts
      pexels/
      mock/
  types/
    global.ts
```

## App Folder

`src/app` owns application bootstrapping only.

```text
src/app/
  AppProviders.tsx
  ErrorBoundary.tsx
  queryClient.ts
  bootstrap.ts
```

### Responsibilities

- Compose global providers.
- Create React Query client.
- Initialize theme and storage.
- Initialize ads when enabled.
- Handle top-level errors.
- Coordinate splash screen readiness.

### Rules

- Do not place feature logic here.
- Do not call provider APIs here.
- Keep initialization small and explicit.

## Navigation Folder

```text
src/navigation/
  RootNavigator.tsx
  MainTabs.tsx
  routes.ts
  navigationTypes.ts
  linking.ts
```

### Responsibilities

- Route names
- Typed navigation params
- Stack and tab navigators
- Deep linking support when needed
- Navigation theme mapping

### Rules

- Keep route names centralized.
- Pass minimal params such as IDs.
- Do not pass large arrays through navigation.
- Avoid business logic in navigator files.

## Features Folder

Each feature owns its screens, components, hooks, state, and tests.

### Wallpapers Feature

```text
src/features/wallpapers/
  screens/
    HomeScreen.tsx
    WallpaperDetailScreen.tsx
  components/
    WallpaperCard.tsx
    WallpaperGrid.tsx
    WallpaperDetailHero.tsx
    WallpaperMetadata.tsx
  hooks/
    useHomeFeed.ts
    useWallpaperDetail.ts
  utils/
    imageSizing.ts
  types.ts
  __tests__/
    imageSizing.test.ts
```

Responsibilities:

- Home feed UI
- Wallpaper detail UI
- Wallpaper card rendering
- Feed and detail hooks
- Presentation-specific wallpaper utilities

### Categories Feature

```text
src/features/categories/
  screens/
    CategoriesScreen.tsx
    CategoryFeedScreen.tsx
  components/
    CategoryCard.tsx
    CategoryGrid.tsx
  data/
    categories.ts
  hooks/
    useCategoryFeed.ts
  types.ts
```

Responsibilities:

- Local category definitions
- Category grid
- Category feed routing

### Search Feature

```text
src/features/search/
  screens/
    SearchScreen.tsx
    SearchResultsScreen.tsx
  components/
    SearchInput.tsx
    RecentSearches.tsx
  hooks/
    useWallpaperSearch.ts
    useRecentSearches.ts
  store/
    recentSearchesStore.ts
  types.ts
```

Responsibilities:

- Search input and result flow
- Recent searches if implemented
- Submit-based search behavior

### Favorites Feature

```text
src/features/favorites/
  screens/
    FavoritesScreen.tsx
  components/
    FavoriteButton.tsx
  hooks/
    useFavorites.ts
    useIsFavorite.ts
  store/
    favoritesStore.ts
  storage/
    favoritesStorage.ts
  types.ts
  __tests__/
    favoritesStorage.test.ts
```

Responsibilities:

- Favorite state
- Favorite persistence
- Favorite button behavior
- Favorites list

### Downloads Feature

```text
src/features/downloads/
  components/
    DownloadButton.tsx
  services/
    downloadService.ts
    mediaLibraryService.ts
  hooks/
    useDownloadWallpaper.ts
  types.ts
  __tests__/
    downloadService.test.ts
```

Responsibilities:

- In-app image downloads
- Permission handling
- Save-to-gallery behavior
- Download state and success feedback

### Settings Feature

```text
src/features/settings/
  screens/
    SettingsScreen.tsx
    AboutScreen.tsx
    PrivacyScreen.tsx
  components/
    SettingsSection.tsx
    SettingsRow.tsx
    ThemeToggle.tsx
  hooks/
    useThemePreference.ts
```

Responsibilities:

- Theme preference UI
- About/legal information
- App settings

### Ads Feature

```text
src/features/ads/
  components/
    NativeAdCard.tsx
    BannerAdSlot.tsx
  services/
    adMobService.ts
    adPolicy.ts
  hooks/
    useNativeAdPlacement.ts
    usePostDownloadInterstitial.ts
  storage/
    adStorage.ts
  config/
    adUnits.ts
  types.ts
  __tests__/
    adPolicy.test.ts
```

Responsibilities:

- Ad unit configuration
- Native ad placement
- Daily interstitial frequency
- Optional banner handling
- Test vs production ad behavior

## Shared Folder

The shared folder contains code that is not owned by a single feature.

```text
src/shared/
  api/
    httpClient.ts
    queryKeys.ts
  config/
    env.ts
    appConfig.ts
  constants/
    layout.ts
    platform.ts
  errors/
    AppError.ts
    errorMessages.ts
  hooks/
    useAppState.ts
    useDebouncedValue.ts
    useReducedMotion.ts
  storage/
    mmkv.ts
    jsonStorage.ts
  theme/
    tokens.ts
    lightTheme.ts
    darkTheme.ts
    ThemeProvider.tsx
    useTheme.ts
  ui/
    AppText.tsx
    AppButton.tsx
    IconButton.tsx
    Screen.tsx
    Surface.tsx
    Skeleton.tsx
    EmptyState.tsx
    ErrorState.tsx
    Toast.tsx
    Chip.tsx
  utils/
    assertNever.ts
    clamp.ts
    date.ts
    format.ts
```

### Shared Rules

- Shared code must be generic.
- Shared code must not import feature code.
- Shared UI components must be theme-aware.
- Shared utilities must be small and tested when behavior matters.
- Avoid turning shared into a dumping ground.

## Providers Folder

Provider-specific data code belongs under `src/providers`.

```text
src/providers/
  wallpapers/
    WallpaperService.ts
    providerRegistry.ts
    types.ts
    queryKeys.ts
    pexels/
      pexelsClient.ts
      pexelsMapper.ts
      pexelsTypes.ts
      pexelsProvider.ts
      __tests__/
        pexelsMapper.test.ts
    mock/
      mockWallpaperProvider.ts
      mockWallpapers.ts
```

### Provider Rules

- Providers return normalized app models.
- Providers preserve attribution and source metadata.
- Providers map raw errors to app errors.
- Providers do not know about UI components.
- Provider clients should be easy to mock in tests.

## Assets Folder

```text
assets/
  fonts/
  icons/
  images/
    placeholders/
    category-covers/
  splash/
```

Rules:

- Do not bundle wallpaper libraries in the app.
- Bundled images should be limited to branding, placeholders, icons, and optional category covers.
- Large visual assets should be optimized.
- Keep licensing information for bundled assets.

## Naming Conventions

| Item | Convention | Example |
| --- | --- | --- |
| React components | PascalCase | `WallpaperCard.tsx` |
| Hooks | camelCase with `use` | `useHomeFeed.ts` |
| Stores | camelCase plus `Store` | `favoritesStore.ts` |
| Types | PascalCase | `Wallpaper` |
| Utility files | camelCase | `imageSizing.ts` |
| Test files | matching file plus `.test` | `pexelsMapper.test.ts` |
| Constants | camelCase or UPPER_CASE for true constants | `defaultPerPage` |

## Import Rules

Use path aliases to avoid fragile relative imports.

Recommended aliases:

```json
{
  "paths": {
    "@app/*": ["src/app/*"],
    "@navigation/*": ["src/navigation/*"],
    "@features/*": ["src/features/*"],
    "@providers/*": ["src/providers/*"],
    "@shared/*": ["src/shared/*"],
    "@assets/*": ["assets/*"]
  }
}
```

Rules:

- Use aliases for cross-feature and shared imports.
- Relative imports are fine within the same small folder.
- Do not create circular imports.
- Do not import from a feature's private internals unless explicitly exported.

## Public Feature Exports

Each feature may expose a small public API through an index file when needed.

```text
src/features/favorites/index.ts
```

Example:

```ts
export { FavoriteButton } from './components/FavoriteButton';
export { useFavorites } from './hooks/useFavorites';
export type { FavoriteWallpaper } from './types';
```

Avoid exporting every file automatically. Export only what other features need.

## Test Placement

Tests should live near the code they verify.

```text
src/features/favorites/__tests__/favoritesStorage.test.ts
src/providers/wallpapers/pexels/__tests__/pexelsMapper.test.ts
```

Benefits:

- Easier maintenance
- Clear ownership
- Less global test-folder clutter

## Documentation Placement

Repository-level docs belong in `docs/`.

Feature-specific implementation notes can live near the feature only if they are likely to be maintained with that feature.

Example:

```text
src/features/downloads/README.md
```

Use local README files sparingly.

## Anti-Patterns

Avoid these structures:

```text
src/components/everything.tsx
src/hooks/everyHook.ts
src/utils/randomHelpers.ts
src/api/pexelsUsedByScreens.ts
```

Why:

- They hide ownership.
- They encourage unrelated coupling.
- They make future features harder to change.

## Structure Checklist

- [ ] Feature code lives in `src/features`.
- [ ] Provider code lives in `src/providers`.
- [ ] Reusable primitives live in `src/shared`.
- [ ] App bootstrapping lives in `src/app`.
- [ ] Navigation is typed and centralized.
- [ ] Shared modules do not import features.
- [ ] UI does not import raw provider clients.
- [ ] Tests live near relevant code.
- [ ] Assets are limited and legally safe.
