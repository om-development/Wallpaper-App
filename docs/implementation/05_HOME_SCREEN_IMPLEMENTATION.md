# Home Screen Implementation Plan

## Objective

Build the first screen of the app as a premium wallpaper browsing experience with a fast, dense, and stable feed that immediately feels useful and visually polished.

## Scope

Implement the home screen, wallpaper feed query, FlashList grid, wallpaper card composition, pull-to-refresh, infinite pagination, native ad insertion, and home-specific loading, empty, and error states.

## Files To Create

| File | Purpose |
| --- | --- |
| `src/features/wallpapers/screens/HomeScreen.tsx` | Main feed screen |
| `src/features/wallpapers/hooks/useHomeFeed.ts` | Feed data hook |
| `src/features/wallpapers/hooks/useWallpaperFeedViewModel.ts` | Map query data into feed items |
| `src/features/wallpapers/components/WallpaperCard.tsx` | Feed item card |
| `src/features/wallpapers/components/WallpaperGrid.tsx` | FlashList-based grid |
| `src/features/wallpapers/components/WallpaperGridSkeleton.tsx` | Grid loading skeleton |
| `src/features/wallpapers/components/WallpaperFeedEmptyState.tsx` | Empty feed state |
| `src/features/wallpapers/components/WallpaperFeedErrorState.tsx` | Feed error state |
| `src/features/ads/components/NativeAdCard.tsx` | Native ad insertion card |
| `src/features/ads/hooks/useNativeAdPlacement.ts` | Feed ad placement helper |
| `src/features/wallpapers/utils/feedInsertion.ts` | Merge wallpapers and ads into a view model |

## Files To Modify

| File | Purpose |
| --- | --- |
| `src/navigation/MainTabs.tsx` | Expose the home screen as the default tab |
| `src/navigation/HomeStack.tsx` | Wire home feed and wallpaper detail routes |
| `src/providers/wallpapers/queryKeys.ts` | Add home feed key helpers if needed |
| `src/app/queryClient.ts` | Ensure home feed caching aligns with performance goals |
| `src/features/wallpapers/components/WallpaperCard.tsx` | Ensure card behavior supports home feed interactions |
| `src/features/favorites/hooks/*` | Power favorite state on each card |
| `src/features/ads/services/adPolicy.ts` | Provide ad placement rules |

## Folder Locations

- `src/features/wallpapers/screens` for the page entry point.
- `src/features/wallpapers/hooks` for home feed query and view-model logic.
- `src/features/wallpapers/components` for card, grid, and state components.
- `src/features/ads` for ad insertion and policy.

## Dependencies

- FlashList for virtualization.
- Expo Image for feed image loading.
- React Query for cached infinite feed data.
- Zustand for small UI preferences such as grid density if needed.
- Favorites and ads features for overlay actions and placement.

## Component Relationships

- `HomeScreen` owns page-level layout and screen state.
- `useHomeFeed` fetches and caches the wallpaper page data.
- `useWallpaperFeedViewModel` merges wallpapers, favorite state, and ad placements into a single renderable list.
- `WallpaperGrid` renders `WallpaperCard` and `NativeAdCard` items.
- `WallpaperCard` navigates to wallpaper detail and exposes favorite actions.

## State Management

- React Query owns the home feed data and pagination cursor.
- Local favorite state comes from the favorites store or selector hook.
- Optional grid preferences such as item density can come from a small Zustand store if the design later needs it.
- Do not store feed pages in Zustand or MMKV.

## API Interactions

- The home feed should call the wallpaper service via the query hook.
- The initial source should be curated wallpaper data from the active provider.
- Page size should match the performance guidance and provider quota constraints.
- Refetch behavior should respect stale-time defaults rather than hammering the API.

## Error Handling

- Show a calm, retryable error state if the first feed page fails.
- If pagination fails after the first page, keep visible content and allow retry on the next page.
- If provider data is empty, show a helpful empty state rather than a blank screen.
- Failed native ad loads must not break the feed.

## Loading States

- Use a grid skeleton that matches the final card rhythm and aspect ratio.
- Keep cached feed content visible during background refreshes when possible.
- Avoid full-screen spinners after the app shell has already loaded.

## Empty States

- If there are no wallpapers, show a clear empty state with a retry or browse action.
- If the provider returns no curated items, the state should encourage search or categories rather than feeling broken.

## Accessibility Requirements

- Each wallpaper card must expose accessible labels for the card and favorite action.
- Native ads must be clearly labeled and not read as wallpaper content.
- Pull-to-refresh must remain reachable and compatible with screen readers.
- Loading skeletons should not be announced as content.

## Performance Considerations

- Use FlashList with stable keys and an accurate estimated item size.
- Keep wallpaper card rendering memo-friendly.
- Use thumbnail or medium images in the feed only.
- Keep card sizes stable so the grid does not shift while images load.
- Native ads should appear at a fixed interval and should not be inserted in a way that causes visual jitter during pagination.

## Acceptance Criteria

- Home loads into a usable wallpaper feed without blocking the app shell.
- Scrolling remains smooth on a mid-range Android device.
- Cards open detail screens and favorite actions work from the feed.
- Pull-to-refresh and infinite pagination both work.
- Native ads are clearly labeled and inserted at the documented frequency.
- Loading, empty, and error states exist and match the UI foundation.

## Testing Checklist

- [ ] Feed renders with mock and live providers.
- [ ] FlashList keys remain stable across pagination.
- [ ] Home feed opens wallpaper detail correctly.
- [ ] Favorite overlays update instantly.
- [ ] Native ad insertion respects the configured interval.
- [ ] Loading skeleton matches the final card layout.
- [ ] Empty and error states are reachable and accessible.
- [ ] Scroll performance remains smooth during image loading.
