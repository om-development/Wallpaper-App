# Categories Implementation Plan

## Objective

Create a category browsing system that gives users fast access to visual moods and theme-based collections without requiring a backend or complex taxonomy.

## Scope

Implement the category grid, static category data, category feed screen, and routing into the shared wallpaper grid and detail flow.

## Files To Create

| File | Purpose |
| --- | --- |
| `src/features/categories/data/categories.ts` | Canonical category definitions |
| `src/features/categories/screens/CategoriesScreen.tsx` | Category home screen |
| `src/features/categories/screens/CategoryFeedScreen.tsx` | Category-specific wallpaper feed |
| `src/features/categories/hooks/useCategoryFeed.ts` | Category feed query hook |
| `src/features/categories/components/CategoryCard.tsx` | Category entry tile |
| `src/features/categories/components/CategoryGrid.tsx` | Category grid wrapper |
| `src/features/categories/components/CategoryHero.tsx` | Optional category banner visual |
| `src/features/categories/utils/categoryQueries.ts` | Query mapping helpers |

## Files To Modify

| File | Purpose |
| --- | --- |
| `src/navigation/MainTabs.tsx` | Add categories tab destination |
| `src/navigation/CategoriesStack.tsx` | Register category screens and shared detail route |
| `src/providers/wallpapers/queryKeys.ts` | Add category feed key helpers |
| `src/providers/wallpapers/WallpaperService.ts` | Support category feed lookups via the provider abstraction |
| `src/features/wallpapers/components/WallpaperGrid.tsx` | Reuse the same grid for category feeds |

## Folder Locations

- `src/features/categories/data` for static category metadata.
- `src/features/categories/screens` for category browsing pages.
- `src/features/categories/components` for category tile presentation.
- `src/features/categories/hooks` for category feed data access.

## Dependencies

- React Query for category-specific cached feeds.
- FlashList for the category grid and wallpaper grid reuse.
- Wallpaper service abstraction for query execution.
- Shared wallpaper card and detail flow for continuity.

## Component Relationships

- `CategoriesScreen` displays the category overview grid.
- `CategoryCard` is a local entry tile that opens a category feed.
- `CategoryFeedScreen` reuses the wallpaper grid so category browsing feels identical to home browsing.
- `useCategoryFeed` maps a category definition to the right provider query.

## State Management

- Category definitions should be static and local, not remote.
- React Query owns the result pages for each category feed.
- If a selected category needs to be remembered, keep that in navigation params or a small UI preference store.
- Do not store the full category list in global state; it is static config.

## API Interactions

- Category feeds should route through the wallpaper service using provider-supported search or curated endpoints.
- The category definition should map to a specific query string and optional filter metadata.
- The provider-neutral service should keep categories decoupled from provider names.

## Error Handling

- If a category query fails, show a clear error state with retry.
- If a category returns no results, show a friendly empty state and suggest a neighboring category.
- Invalid category IDs should fall back to the category overview rather than crashing.

## Loading States

- Show skeleton tiles while categories load if category art or metadata is fetched at runtime.
- Category feeds should show the same wallpaper skeleton grid used elsewhere.

## Empty States

- Empty category feeds should remain visually calm and suggest a retry or adjacent category.
- The category overview itself should always show at least the static configuration set.

## Accessibility Requirements

- Category tiles need labels that describe the category name and intent.
- The category grid should keep tap targets large enough for confident selection.
- Avoid overloading a tile with decorative text that could clutter screen-reader output.

## Performance Considerations

- Category data should be static and cheap to render.
- Reuse the wallpaper grid and card components for the feed view.
- Keep category hero art lightweight; do not bundle wallpaper libraries into the app.
- Cache category feeds with React Query so revisiting a category feels instant.

## Acceptance Criteria

- Users can enter categories from the tab bar and browse a grid of category entries.
- Each category opens a wallpaper feed backed by the service abstraction.
- Category feeds use the same wallpaper cards, loading states, and detail flow as home.
- Empty and error states are handled cleanly.
- The category system remains local, simple, and scalable.

## Testing Checklist

- [ ] Category definitions are static and valid.
- [ ] Each category routes to the correct feed query.
- [ ] Category feeds reuse the wallpaper grid.
- [ ] Invalid category IDs fall back safely.
- [ ] Empty and error states are accessible.
- [ ] Category tiles are easy to tap on a phone screen.
- [ ] Query caching works when revisiting a category.
