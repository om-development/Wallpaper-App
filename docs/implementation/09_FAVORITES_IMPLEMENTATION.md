# Favorites Implementation Plan

## Objective

Implement persistent local favorites so users can save wallpapers without accounts, revisit them instantly, and see favorite state reflected consistently across the app.

## Scope

Build the favorites store, persistence layer, toggle hooks, favorite button, favorites screen, and cross-screen synchronization for favorite state.

## Files To Create

| File | Purpose |
| --- | --- |
| `src/features/favorites/store/favoritesStore.ts` | Zustand store or equivalent selector-based state |
| `src/features/favorites/storage/favoritesStorage.ts` | MMKV persistence wrapper |
| `src/features/favorites/hooks/useFavorites.ts` | Full favorites state hook |
| `src/features/favorites/hooks/useIsFavorite.ts` | Single-item favorite selector |
| `src/features/favorites/hooks/useToggleFavorite.ts` | Favorite toggle action hook |
| `src/features/favorites/screens/FavoritesScreen.tsx` | Favorites list screen |
| `src/features/favorites/components/FavoriteButton.tsx` | Favorite toggle primitive |
| `src/features/favorites/components/FavoritesEmptyState.tsx` | Empty favorites screen |
| `src/features/favorites/utils/favoriteHydration.ts` | Convert wallpaper data into persisted favorites |

## Files To Modify

| File | Purpose |
| --- | --- |
| `src/features/wallpapers/components/WallpaperCard.tsx` | Expose favorite toggle on feed tiles |
| `src/features/wallpapers/screens/WallpaperDetailScreen.tsx` | Expose favorite toggle in detail |
| `src/navigation/MainTabs.tsx` | Add favorites tab destination |
| `src/navigation/FavoritesStack.tsx` | Register favorites and detail routes |
| `src/app/AppProviders.tsx` | Ensure persisted stores are available before screens mount |

## Folder Locations

- `src/features/favorites/store` for client-side favorite state.
- `src/features/favorites/storage` for MMKV persistence helpers.
- `src/features/favorites/hooks` for selectors and action hooks.
- `src/features/favorites/screens` for the favorites view.

## Dependencies

- MMKV for persistence.
- Zustand for fine-grained selectors and minimal rerenders.
- React Query or cached wallpaper data for hydration of stored favorites.
- Shared wallpaper card/grid components for rendering favorites.

## Component Relationships

- `FavoriteButton` is used inside wallpaper cards, detail screens, and any future list context.
- `useIsFavorite` powers card-level favorite state without forcing the entire feed to rerender.
- `FavoritesScreen` reuses the same wallpaper card and grid so saved items feel like part of the main app, not a separate archive.
- `favoriteHydration` ensures persisted favorites can still render useful metadata when the app is offline.

## State Management

- Favorited wallpaper IDs and minimal metadata should persist in MMKV.
- Zustand should expose selector-friendly state to minimize rerenders.
- Keep the favorite list bounded to the fields needed for offline display and UI hydration.
- Do not store full feed payloads or duplicates of provider pages.

## API Interactions

- Favorites do not require direct API calls.
- When a wallpaper is favorited from a live feed, preserve the normalized wallpaper metadata locally.
- If a favorite entry lacks some metadata later, hydrate from cache or the wallpaper service when the user opens detail.

## Error Handling

- Corrupted favorite storage should reset safely to an empty state rather than break the app.
- Remove actions should be idempotent.
- Missing wallpaper metadata in favorites should display gracefully rather than crash the list.

## Loading States

- The favorites screen should have a calm loading state only if initial hydration needs time.
- Favorite toggles should be immediate and optimistic.

## Empty States

- Empty favorites should include a clear hint to tap the heart icon while browsing.
- The empty state should still feel premium and aligned with the rest of the app.

## Accessibility Requirements

- Favorite buttons need labels that change between add and remove semantics.
- Favorite state should not rely on color alone; use icon fill or shape change too.
- The favorites list should be readable with screen readers and keyboard navigation.

## Performance Considerations

- Use item-level selectors so toggling one favorite does not rerender the entire list.
- Keep stored favorite objects minimal.
- Reuse the same wallpaper grid and card components used by home and search.
- Favorited items should remain performant even with many saved entries.

## Acceptance Criteria

- Users can favorite and unfavorite wallpapers from feed and detail views.
- Favorite state persists across app restarts.
- The favorites screen shows saved items using the same wallpaper presentation as the rest of the app.
- Offline favorites remain usable with persisted metadata.
- Favorite toggles feel instantaneous and consistent.

## Testing Checklist

- [ ] Favoriting persists after restart.
- [ ] Unfavoriting updates all visible screens.
- [ ] Selector-based state prevents broad rerenders.
- [ ] Empty favorites state is informative and accessible.
- [ ] Corrupted storage falls back safely.
- [ ] Favorite buttons announce the correct action.
- [ ] Favorites screen reuses the same grid/card behavior as other feeds.
