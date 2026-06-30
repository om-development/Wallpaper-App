# Wallpaper Detail Implementation Plan

## Objective

Create the immersive wallpaper detail experience that lets users inspect an image, understand its provenance, and perform the primary actions without leaving the app.

## Scope

Implement the detail screen, hero image area, metadata block, action rail, favorite control, share entry point, set-wallpaper entry point, and download trigger with its loading and error behavior.

## Files To Create

| File | Purpose |
| --- | --- |
| `src/features/wallpapers/screens/WallpaperDetailScreen.tsx` | Main wallpaper detail screen |
| `src/features/wallpapers/hooks/useWallpaperDetail.ts` | Resolve wallpaper detail data |
| `src/features/wallpapers/components/WallpaperDetailHero.tsx` | Large hero image container |
| `src/features/wallpapers/components/WallpaperMetadata.tsx` | Title, attribution, and metadata block |
| `src/features/wallpapers/components/WallpaperDetailActions.tsx` | Primary action row |
| `src/features/wallpapers/components/WallpaperDetailOverlay.tsx` | Back/favorite/share overlay controls |
| `src/features/downloads/components/DownloadButton.tsx` | Primary download action |
| `src/features/favorites/components/FavoriteButton.tsx` | Favorite toggle action |
| `src/features/downloads/hooks/useDownloadWallpaper.ts` | Download flow hook |
| `src/features/wallpapers/utils/detailHydration.ts` | Hydrate detail data from cached or partial sources |

## Files To Modify

| File | Purpose |
| --- | --- |
| `src/navigation/HomeStack.tsx` | Register wallpaper detail route |
| `src/navigation/CategoriesStack.tsx` | Reuse wallpaper detail route from category feeds |
| `src/navigation/SearchStack.tsx` | Reuse wallpaper detail route from search results |
| `src/navigation/FavoritesStack.tsx` | Reuse wallpaper detail route from favorites |
| `src/providers/wallpapers/WallpaperService.ts` | Ensure detail lookup and download candidate resolution exist |
| `src/features/ads/services/adPolicy.ts` | Post-download interstitial gate |
| `src/features/favorites/hooks/*` | Keep favorite state in sync with detail actions |

## Folder Locations

- `src/features/wallpapers/screens` for the screen entry point.
- `src/features/wallpapers/components` for hero, metadata, and overlay blocks.
- `src/features/downloads` and `src/features/favorites` for action-specific controls.

## Dependencies

- Expo Image for the detail hero.
- Reanimated for subtle hero and overlay transitions.
- React Query for cached wallpaper hydration.
- Downloads and favorites features for actions.
- AdMob policy for the post-download gate.

## Component Relationships

- `WallpaperDetailScreen` is shared across all entry points and receives a wallpaper ID plus minimal context.
- `useWallpaperDetail` resolves the best available wallpaper data from cache or the service.
- `WallpaperDetailHero` renders the wallpaper at the correct aspect ratio.
- `WallpaperMetadata` exposes title, attribution, source, and resolution.
- `WallpaperDetailActions` coordinates download, favorite, set-wallpaper, and share actions.
- `DownloadButton` should not know about ad unit details; it only reports success back to the screen or hook.

## State Management

- React Query should hydrate the detail view from cached feed/search/category data when available.
- Local favorite state should update immediately on toggle.
- Download state should be local and transient to the detail screen or hook.
- If the detail screen needs to preserve overlay visibility or sheet state, keep that state local rather than in global stores.

## API Interactions

- The detail screen may call `WallpaperService.getWallpaper(id)` when the item is not already in cache.
- The download flow should use `WallpaperService.getDownloadCandidate(wallpaper)`.
- Share and set-wallpaper actions should only use data already normalized in the wallpaper model.

## Error Handling

- If the wallpaper cannot be resolved, show a not-found or fallback error state with back navigation.
- If download fails, keep the detail view visible and allow retry.
- If attribution or photographer data is missing, show a graceful fallback rather than a broken metadata row.
- If the set-wallpaper capability is unavailable, hide or clearly disable that action instead of failing silently.

## Loading States

- Show an image skeleton while the detail wallpaper resolves or the hero image loads.
- Keep overlay controls mounted so layout does not shift.
- If the detail page is opened from a cached card, use the cached preview immediately and refine the data afterward.

## Empty States

- The detail screen itself should not have an empty state, but missing wallpaper data should render a fallback state with a back action.
- If no attribution exists, the metadata block should intentionally omit the field rather than leave a visual hole.

## Accessibility Requirements

- Back, favorite, share, and download controls must each have labels.
- The image hero should have a meaningful content description when useful, without being overly verbose.
- Overlay controls must remain legible over bright and dark wallpapers.
- The action rail should be reachable via screen readers in a logical order.

## Performance Considerations

- Use the most appropriate image size for preview, not original-only data unless the provider requires it for download.
- Preserve aspect ratio and avoid layout thrash while images load.
- Keep animation light so the detail screen opens immediately and feels responsive.
- Avoid repeated image fetches when returning from background or tab switches.

## Acceptance Criteria

- Wallpaper detail opens from home, search, categories, and favorites.
- Hero image, metadata, and actions are all visible without clutter.
- Favorite state updates instantly.
- Download runs in-app and reports success/failure clearly.
- Missing or partial data is handled gracefully.
- The screen feels premium and wallpaper-first rather than control-heavy.

## Testing Checklist

- [ ] Detail opens from every primary entry point.
- [ ] Cached data hydrates the screen immediately.
- [ ] Download, favorite, share, and set-wallpaper actions are wired correctly.
- [ ] Missing metadata does not break the layout.
- [ ] Hero image maintains aspect ratio and loads without layout shift.
- [ ] Accessibility labels are present on overlay and action controls.
- [ ] Failure states allow a safe return path.
