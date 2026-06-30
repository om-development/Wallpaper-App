# Search Implementation Plan

## Objective

Deliver a fast, intent-driven wallpaper search experience that respects API quota, supports pagination, and keeps the user inside the app at every step.

## Scope

Implement the search bar, search results screen, query hook, recent search persistence if needed, empty/error states, and result-grid reuse with wallpaper cards and native ads where appropriate.

## Files To Create

| File | Purpose |
| --- | --- |
| `src/features/search/screens/SearchScreen.tsx` | Search entry and results entry screen |
| `src/features/search/screens/SearchResultsScreen.tsx` | Dedicated query results view |
| `src/features/search/hooks/useWallpaperSearch.ts` | Search query and pagination hook |
| `src/features/search/hooks/useRecentSearches.ts` | Recent search persistence helper |
| `src/features/search/components/SearchInput.tsx` | Search input specialization |
| `src/features/search/components/RecentSearches.tsx` | Optional recent query list |
| `src/features/search/components/SearchResultsEmptyState.tsx` | No results state |
| `src/features/search/components/SearchResultsErrorState.tsx` | Search error state |
| `src/features/search/utils/searchHydration.ts` | Map cached and live results to view models |

## Files To Modify

| File | Purpose |
| --- | --- |
| `src/navigation/MainTabs.tsx` | Add search tab destination |
| `src/navigation/SearchStack.tsx` | Register search screen and detail reuse |
| `src/providers/wallpapers/queryKeys.ts` | Add search key helpers |
| `src/providers/wallpapers/WallpaperService.ts` | Ensure search routes through the provider abstraction |
| `src/features/wallpapers/components/WallpaperGrid.tsx` | Reuse grid for search results |
| `src/features/wallpapers/components/WallpaperCard.tsx` | Support search-entry context |

## Folder Locations

- `src/features/search/screens` for user-facing search pages.
- `src/features/search/hooks` for query and persistence logic.
- `src/features/search/components` for input and recent-search presentation.

## Dependencies

- React Query for query state and pagination.
- Provider search endpoints through the wallpaper service.
- MMKV if recent searches are persisted.
- FlashList and shared wallpaper components for result presentation.

## Component Relationships

- `SearchScreen` owns the search entry experience and decides whether to show recent searches or results.
- `SearchInput` is a focused specialization of the shared search bar.
- `useWallpaperSearch` owns query submission, paging, and cache lookup.
- `WallpaperGrid` reuses the same render path as home so search results feel consistent with the rest of the app.
- `SearchResultsEmptyState` and `SearchResultsErrorState` should be screen-local but visually consistent with shared empty/error states.

## State Management

- Keep the current search string in local screen state or a small search store if multiple subviews need it.
- React Query owns the search result pages and cache keys.
- If recent searches are enabled, persist them in MMKV with a bounded list.
- Avoid storing full result sets in Zustand.

## API Interactions

- Search must call the wallpaper service, not provider clients directly.
- Submit-based search is the MVP default to protect quota and performance.
- Use provider-side pagination and normalize page state into React Query’s infinite query flow.
- Search should support the same normalized wallpaper model as the home feed.

## Error Handling

- If the search request fails, keep the query visible and show a retry state.
- If a query returns no results, show a helpful empty state with suggested alternative queries or categories.
- If the network is unavailable, preserve cached results when possible and show an offline hint.
- Corrupted recent-search storage should fall back to an empty list.

## Loading States

- Show a search skeleton or inline loading state immediately after submit.
- Keep the user’s query visible while loading.
- If cached results exist, render them while the next page or refetch resolves.

## Empty States

- Empty search results should point users toward categories or a modified query.
- A blank query should not feel broken; show recent searches or suggested categories instead.

## Accessibility Requirements

- The search field needs a clear accessible label and submit action.
- Clear and back buttons must have labels.
- Search results should keep wallpaper cards accessible and avoid double-announcing decorative metadata.
- Recent search items should be keyboard and screen-reader friendly.

## Performance Considerations

- Keep search submit-based to reduce request churn.
- Use React Query caching so repeated queries return quickly.
- Reuse wallpaper grid and card rendering instead of building a separate search layout.
- Keep recent-search state small and bounded.
- Use image sizes appropriate for grid browsing, not download-sized images.

## Acceptance Criteria

- Users can search wallpapers without leaving the app.
- Queries submit quickly and show paginated results.
- Cached search results reappear quickly on repeat queries.
- No-result, offline, and API-error states are handled cleanly.
- Search uses the same visual language as the rest of the app.

## Testing Checklist

- [ ] Search submits and loads results through the service layer.
- [ ] Infinite pagination works for search results.
- [ ] Empty and error states are accessible and actionable.
- [ ] Repeated queries reuse cache when valid.
- [ ] Recent searches persist only if enabled and remain bounded.
- [ ] Search results reuse the same grid/card behavior as home.
- [ ] Offline fallback behaves correctly with cached data.
