# API Implementation Plan

## Objective

Build the provider-neutral wallpaper data layer so the UI never talks to Pexels or any future provider directly. The API layer must normalize all responses into one app model and remain legal, testable, and replaceable.

## Scope

Implement the wallpaper service contract, provider registry, provider adapters, normalization, request wrapper, query keys, and mock provider used for development and testing.

## Files To Create

| File | Purpose |
| --- | --- |
| `src/providers/wallpapers/types.ts` | Shared wallpaper provider and domain types |
| `src/providers/wallpapers/WallpaperService.ts` | Provider-neutral service API |
| `src/providers/wallpapers/providerRegistry.ts` | Provider lookup and primary-provider selection |
| `src/providers/wallpapers/queryKeys.ts` | Central React Query key helpers |
| `src/providers/wallpapers/httpClient.ts` | Typed HTTP wrapper |
| `src/providers/wallpapers/errorMapping.ts` | Convert provider errors to app errors |
| `src/providers/wallpapers/pagination.ts` | Normalize provider paging into app paging |
| `src/providers/wallpapers/downloadCandidate.ts` | Choose the best URL for download |
| `src/providers/wallpapers/pexels/pexelsClient.ts` | Pexels HTTP client |
| `src/providers/wallpapers/pexels/pexelsMapper.ts` | Normalize Pexels responses |
| `src/providers/wallpapers/pexels/pexelsProvider.ts` | Pexels provider adapter |
| `src/providers/wallpapers/pexels/pexelsTypes.ts` | Raw Pexels response types |
| `src/providers/wallpapers/mock/mockWallpaperProvider.ts` | Local development provider |
| `src/providers/wallpapers/mock/mockWallpapers.ts` | Local wallpaper fixtures |

## Files To Modify

| File | Purpose |
| --- | --- |
| `src/shared/config/env.ts` | Expose provider keys and active provider selection |
| `app.config.ts` or `app.json` | Surface public environment values safely |
| `src/app/queryClient.ts` | Bind React Query to the wallpaper service defaults |
| `src/features/wallpapers/hooks/*` | Route all wallpaper requests through the service |
| `src/features/search/hooks/*` | Route search through the service |
| `src/features/categories/hooks/*` | Route category browsing through the service |
| `src/features/downloads/services/*` | Consume normalized wallpaper download candidates |

## Folder Locations

- `src/providers/wallpapers` is the canonical provider layer.
- Provider-specific adapters live inside their own provider folder.
- Shared API utilities live outside any feature folder but inside provider scope.

## Dependencies

- React Query for request caching and pagination.
- Expo or fetch-compatible HTTP access.
- Environment configuration for API keys.
- MMKV only if lightweight diagnostics or rate-limit counters are persisted.

## Component Relationships

- Screens never call provider clients directly.
- Feature hooks call React Query.
- React Query calls `WallpaperService`.
- `WallpaperService` resolves the primary provider through the registry.
- Provider adapters map raw provider data into normalized wallpaper models.
- Download flows consume the normalized download candidate instead of raw provider URLs.

## State Management

- React Query owns feed, search, category, and wallpaper-detail cache state.
- Zustand should not store provider payloads.
- MMKV can hold lightweight feature flags or rate-limit timestamps only if needed.
- Provider-specific pagination should be normalized into app-level page numbers.

## API Interactions

- Pexels is the initial provider target only if legal review confirms the current terms allow the use case.
- The service should support search, curated feed, category-style search, and wallpaper lookup.
- All provider responses must be normalized into a provider-neutral `Wallpaper` model.
- Download URLs should be selected centrally so future providers can participate without rewriting UI.

## Error Handling

- Network, timeout, 401/403, 404, 429, 500+, and malformed-response cases must map into typed app errors.
- The UI should see calm messages and retry affordances, not provider-specific stack traces.
- If provider terms or quotas become a blocker, the mock provider should keep UI work moving.
- Empty results must map to a valid empty page rather than an exception.

## Loading States

- React Query loading states should power skeleton grids and detail placeholders.
- First-load states should never block the app shell.
- Cached data should stay visible during refetches when possible.

## Empty States

- Zero-result search/category responses should produce an explicit empty state.
- Missing wallpaper detail should show a safe not-found state with back navigation.
- The mock provider should supply non-empty fixtures so UI flows can be exercised during development.

## Accessibility Requirements

- Provider data should preserve attribution, photographer names, and source URLs where available.
- The API layer should expose clear alt/title metadata so shared UI can generate accessible labels.
- Do not drop meaningful content that downstream components need for screen reader descriptions.

## Performance Considerations

- Prefer submit-based search over keystroke-driven search.
- Normalize only the fields the app actually uses.
- Use provider paging and cache results in React Query.
- Feed and detail images should reference size-appropriate URLs so the UI never uses originals in grid contexts.
- Keep adapters lightweight and synchronous where possible; avoid per-item expensive transforms.

## Acceptance Criteria

- All wallpaper requests flow through the provider-neutral service layer.
- The UI never imports or calls provider clients directly.
- Pexels normalization produces a stable app model.
- The mock provider can run the app UI without network access.
- Errors, pagination, and download URL selection are centralized and testable.
- The API layer respects the legal provider gate in the frozen documentation.

## Testing Checklist

- [ ] Provider interfaces are type-safe and compile.
- [ ] Pexels normalization maps raw responses correctly.
- [ ] Provider errors map into app errors.
- [ ] Pagination is normalized consistently.
- [ ] Query keys are stable and collision-free.
- [ ] Mock provider returns realistic wallpaper pages.
- [ ] Download candidate selection prefers the correct image URL.
- [ ] UI code does not import provider clients directly.
