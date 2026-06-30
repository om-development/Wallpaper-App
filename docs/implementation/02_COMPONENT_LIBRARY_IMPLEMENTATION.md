# Component Library Implementation Plan

## Objective

Create the reusable UI layer that every future screen will compose from. These primitives must be theme-driven, accessible, and stable enough to support all wallpaper browsing, detail, search, favorite, settings, modal, and feedback flows.

## Scope

Implement the core shared UI components, the wallpaper card/grid system, feedback primitives, empty/error/loading states, and overlay surfaces. This plan defines component ownership, relationships, and the exact responsibilities of each primitive.

## Files To Create

| File | Purpose |
| --- | --- |
| `src/shared/ui/Screen.tsx` | Safe-area-aware screen wrapper |
| `src/shared/ui/Container.tsx` | Padding and width constraint wrapper |
| `src/shared/ui/Header.tsx` | Screen header with title/actions |
| `src/shared/ui/Button.tsx` | Text and icon buttons |
| `src/shared/ui/IconButton.tsx` | Icon-only actions |
| `src/shared/ui/SearchBar.tsx` | Search input primitive |
| `src/shared/ui/Chip.tsx` | Compact selectable chips |
| `src/shared/ui/Badge.tsx` | Small status labels |
| `src/shared/ui/EmptyState.tsx` | Empty content state |
| `src/shared/ui/ErrorState.tsx` | Error and retry state |
| `src/shared/ui/LoadingState.tsx` | Screen-level loading state |
| `src/shared/ui/Skeleton.tsx` | Placeholder surfaces |
| `src/shared/ui/Toast.tsx` | Non-blocking feedback |
| `src/shared/ui/Snackbar.tsx` | Actionable transient feedback |
| `src/shared/ui/Modal.tsx` | Blocking dialog container |
| `src/shared/ui/BottomSheet.tsx` | Contextual action sheet |
| `src/shared/ui/Surface.tsx` | Reusable themed surface |
| `src/shared/ui/AppText.tsx` | Typography primitive |
| `src/features/wallpapers/components/WallpaperCard.tsx` | Main wallpaper tile |
| `src/features/wallpapers/components/WallpaperGrid.tsx` | FlashList-backed wallpaper grid |
| `src/features/wallpapers/components/WallpaperMetadata.tsx` | Title and attribution block |
| `src/features/wallpapers/components/WallpaperDetailHero.tsx` | Hero image region |
| `src/features/categories/components/CategoryCard.tsx` | Category entry tile |
| `src/features/ads/components/NativeAdCard.tsx` | Native ad tile |

## Files To Modify

| File | Purpose |
| --- | --- |
| `src/app/AppProviders.tsx` | Ensure shared UI can access theme, query, safe area, and gesture providers |
| `src/features/wallpapers/screens/HomeScreen.tsx` | Consume the shared wallpaper grid and card |
| `src/features/wallpapers/screens/WallpaperDetailScreen.tsx` | Consume detail and overlay primitives |
| `src/features/categories/screens/CategoriesScreen.tsx` | Consume category card components |
| `src/features/favorites/screens/FavoritesScreen.tsx` | Reuse wallpaper card/grid and empty states |
| `src/features/settings/screens/SettingsScreen.tsx` | Use rows, headers, buttons, and helper states |
| `src/features/ads/components/*` | Integrate ad surfaces into shared card layouts |

## Folder Locations

- `src/shared/ui` for all reusable primitives that do not belong to a single feature.
- `src/features/wallpapers/components` for wallpaper-specific reusable views.
- `src/features/categories/components` for category-specific cards.
- `src/features/ads/components` for ad presentation.

## Dependencies

- Theme tokens from `src/shared/theme`.
- Expo Image for all remote image surfaces.
- FlashList for grid virtualization.
- Reanimated for subtle press, fade, and loading transitions.
- Gesture Handler and safe-area utilities for overlays and sheets.

## Component Relationships

- `Screen` wraps every screen and provides the background/safe-area baseline.
- `Container` is used inside most screens to normalize horizontal rhythm.
- `Header` sits above content and is reused across settings, search, categories, and detail.
- `Button` and `IconButton` are used by all feature screens and overlay actions.
- `WallpaperGrid` consumes normalized data and renders `WallpaperCard` items plus `NativeAdCard` placements.
- `EmptyState`, `ErrorState`, `LoadingState`, `Skeleton`, `Toast`, and `Snackbar` are cross-feature feedback primitives.

## State Management

- Shared UI components should stay stateless wherever possible.
- Stateful behavior should live in feature hooks or parent screens.
- `Toast`/`Snackbar` may read from a small global presentation store if needed, but the actual business state should remain in feature state or React Query.
- Pressed, selected, loading, and disabled state should be prop-driven rather than locally invented in each component.

## API Interactions

- Shared UI components do not call external APIs directly.
- `WallpaperCard` and `WallpaperDetailHero` receive normalized wallpaper data from feature hooks.
- `NativeAdCard` receives ad-placement instructions from the ads feature only.
- All image URLs must already be resolved to the correct size by the calling feature.

## Error Handling

- `ErrorState` must show calm, user-facing copy and a retry action when applicable.
- `Button` and `IconButton` need disabled and loading states for async actions.
- `Modal` and `BottomSheet` must never trap the user without a visible close path.
- Wallpaper components should gracefully handle missing metadata, missing thumbnails, or empty attribution fields.

## Loading States

- Feed and search screens should prefer `Skeleton` over a spinner.
- Detail screens should show an image placeholder with matching aspect ratio.
- Buttons should show inline loading indicators instead of blocking the whole screen.
- Sheets and modals should show transitional loading only when the action itself requires it.

## Empty States

- Provide empty states for favorites, search results, and offline feed states.
- Empty states should be concise, useful, and actionable.
- Do not over-illustrate; the wallpaper image should remain the center of attention even in no-content states.

## Accessibility Requirements

- Every icon-only button requires an accessibility label.
- Minimum touch target size is `44 x 44` for interactive controls.
- Wallpaper cards need separate labels for the card and the favorite action when both are interactive.
- Modal and sheet components must trap focus and restore it on close.
- `Skeleton` should be hidden from screen readers when purely decorative.
- `Toast` and `Snackbar` should not be the only channel for critical information.
- Text components must respect dynamic font sizes and avoid clipping.

## Performance Considerations

- `WallpaperGrid` must be FlashList-based and use stable keys.
- `WallpaperCard` should be memo-friendly and avoid expensive calculations in render.
- Use stable layout dimensions so image loading does not cause layout shift.
- Keep overlays light so they do not compromise scroll performance.
- Avoid nested cards and deep visual wrappers inside the feed.
- Keep shadow usage minimal, especially in dark mode.

## Acceptance Criteria

- Every required shared component exists as a reusable primitive.
- `Screen`, `Container`, `Header`, buttons, input, feedback, and overlay primitives can support all documented flows.
- Wallpaper and category card implementations follow the design system and UI foundation.
- Grid rendering remains stable and performant.
- All shared UI primitives are theme-aware and accessible.

## Testing Checklist

- [ ] Shared primitives render correctly in both themes.
- [ ] `WallpaperCard` preserves aspect ratio and stable spacing.
- [ ] `WallpaperGrid` uses stable keys and virtualization.
- [ ] `Button` and `IconButton` expose correct accessibility labels.
- [ ] Empty, error, loading, toast, and snackbar states render as expected.
- [ ] Modal and bottom-sheet focus behavior is correct.
- [ ] Dense feeds do not trigger avoidable rerenders.
- [ ] Ad tiles remain clearly labeled and visually distinct.
