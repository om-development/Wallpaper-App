# Performance Implementation Plan

## Objective

Ensure the app meets its core performance promise: smooth scrolling, fast image loading, low memory pressure, and stable layouts even on mid-range Android devices.

## Scope

Implement performance-sensitive list rendering, image size strategy, cache defaults, prefetch rules, memoization boundaries, startup sequencing, and the measurement checklist used before release.

## Files To Create

| File | Purpose |
| --- | --- |
| `src/shared/utils/imageSizing.ts` | Calculate stable feed and detail image dimensions |
| `src/shared/hooks/useReducedMotion.ts` | Respect reduced-motion preference |
| `src/shared/hooks/useStableFlashListProps.ts` | Standardized FlashList config |
| `src/shared/hooks/useAppStartup.ts` | Lightweight startup sequencing |
| `src/features/wallpapers/utils/imagePrefetch.ts` | Controlled prefetch helpers |
| `src/features/wallpapers/utils/cardMemo.ts` | Wallpaper card memoization helpers |
| `src/features/performance/performanceChecklist.ts` | Pre-release measurement checklist |

## Files To Modify

| File | Purpose |
| --- | --- |
| `src/features/wallpapers/components/WallpaperGrid.tsx` | Apply FlashList best practices |
| `src/features/wallpapers/components/WallpaperCard.tsx` | Keep render work minimal |
| `src/features/wallpapers/components/WallpaperDetailHero.tsx` | Use the correct image size and transition |
| `src/app/queryClient.ts` | Configure cache and retry defaults |
| `src/app/AppProviders.tsx` | Defer non-critical startup work |
| `src/features/search/hooks/useWallpaperSearch.ts` | Keep query churn low |
| `src/features/downloads/services/downloadService.ts` | Keep file work isolated from UI blocking |
| `src/features/ads/services/adMobService.ts` | Prevent ads from harming feed performance |

## Folder Locations

- `src/shared/utils` and `src/shared/hooks` for reusable performance helpers.
- `src/features/wallpapers/utils` for grid- and image-specific optimizations.
- `src/features/performance` if a dedicated checklist module is added later.

## Dependencies

- FlashList for virtualized image grids.
- Expo Image for caching and transitions.
- React Query for cache freshness and request deduplication.
- Reanimated for lightweight interaction feedback.
- MMKV only for small persisted metadata, not large content.

## Component Relationships

- `WallpaperGrid` must use stable keys, item sizes, and a minimal item renderer.
- `WallpaperCard` should stay memo-friendly and receive already-normalized props.
- `WallpaperDetailHero` should use the best available preview size rather than original unnecessarily.
- Prefetch helpers should be called by screens or hooks, not embedded inside render functions.

## State Management

- Keep performance-critical state local or derived where possible.
- Use React Query for cached server state, not a secondary global store.
- Use Zustand only when a tiny preference needs to cross screens.
- Do not store large page data or image content in persistent state.

## API Interactions

- API requests should be paginated and cache-friendly.
- Search should stay submit-based to avoid query storms.
- Provider responses should be normalized and reduced to only the fields the UI needs.

## Error Handling

- Performance helpers should fail safely and never block the app.
- If prefetch or cache setup fails, continue with the normal UI flow.
- If a device is under memory pressure, prefer smaller images and lower load volume rather than crashing.

## Loading States

- Use skeletons rather than spinners for feed-heavy screens.
- Keep the app shell usable while data loads.
- Do not block startup on non-critical work like ad loading or prefetching.

## Empty States

- Empty states should be lightweight and not incur heavy asset costs.
- Avoid large decorative illustrations in performance-sensitive paths.

## Accessibility Requirements

- Respect reduced motion and reduce animation cost accordingly.
- Keep text readable in all theme states without relying on performance-heavy effects.
- Maintain touch target sizes even when simplifying layouts.

## Performance Considerations

- Use FlashList everywhere a wallpaper grid appears.
- Use thumbnail or medium images in grids and large/portrait only in detail.
- Avoid using original images in feed cards or search results.
- Keep shadow, blur, and overlay use minimal.
- Memoize only where it materially reduces rerenders in hot paths.
- Prefetch sparingly and only for near-future interactions.
- Measure on real devices, not only emulators.

## Acceptance Criteria

- Home, search, categories, and favorites all scroll smoothly on mid-range Android hardware.
- Image loading feels fast and does not cause visible layout shifts.
- Feed rendering remains efficient even with native ads mixed in.
- Startup remains lightweight and does not wait on non-essential work.
- The app has a documented pre-release performance measurement process.

## Testing Checklist

- [ ] FlashList configuration is stable and reused consistently.
- [ ] Wallpaper cards avoid unnecessary rerenders.
- [ ] Image sizes are appropriate for each context.
- [ ] Prefetch is bounded and does not overload the app.
- [ ] Reduced motion is respected.
- [ ] Cache defaults are configured for smooth revisit behavior.
- [ ] Real-device performance checks are documented and repeatable.
