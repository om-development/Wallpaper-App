# Navigation Implementation Plan

## Objective

Create the navigation shell that routes users through home, categories, search, favorites, wallpaper detail, and settings while keeping route state minimal and typed.

## Scope

Implement the root stack, tab navigator, feature stacks, route typing, linking config, and screen-level presentation rules for shared navigation behavior.

## Files To Create

| File | Purpose |
| --- | --- |
| `src/navigation/routes.ts` | Central route name constants |
| `src/navigation/navigationTypes.ts` | Typed route params for all screens |
| `src/navigation/RootNavigator.tsx` | Root stack composition |
| `src/navigation/MainTabs.tsx` | Bottom tab composition |
| `src/navigation/HomeStack.tsx` | Home feed and detail stack |
| `src/navigation/CategoriesStack.tsx` | Category browsing stack |
| `src/navigation/SearchStack.tsx` | Search and results stack |
| `src/navigation/FavoritesStack.tsx` | Favorites stack |
| `src/navigation/SettingsStack.tsx` | Settings and legal stack |
| `src/navigation/linking.ts` | Deep-link mapping |
| `src/navigation/navigationTheme.ts` | Navigation colors mapped from the theme system |

## Files To Modify

| File | Purpose |
| --- | --- |
| `App.tsx` | Mount the root navigator inside app providers |
| `src/app/AppProviders.tsx` | Provide navigation container dependencies |
| `src/features/wallpapers/screens/HomeScreen.tsx` | Use typed route navigation to open detail |
| `src/features/wallpapers/screens/WallpaperDetailScreen.tsx` | Receive route params and hydrate cache |
| `src/features/categories/screens/CategoriesScreen.tsx` | Navigate into category feeds |
| `src/features/search/screens/SearchScreen.tsx` | Navigate into search results |
| `src/features/favorites/screens/FavoritesScreen.tsx` | Navigate to detail screens |
| `src/features/settings/screens/SettingsScreen.tsx` | Navigate to About and Privacy screens |

## Folder Locations

- `src/navigation` owns all route definitions and navigator composition.
- Screens stay in feature folders and are connected by typed route params.
- Deep linking helpers belong next to route definitions.

## Dependencies

- React Navigation stack and bottom-tabs packages.
- Safe-area support for headers and tab bars.
- Theme tokens for navigation colors.
- FlashList and feature screens for route targets.

## Component Relationships

- `RootNavigator` decides whether the user is inside tabs or a modal/detail flow.
- `MainTabs` exposes the primary navigation structure.
- Feature stacks own their own screen transitions so detail screens can be reused from multiple entry points.
- `Header` and overlay controls consume route context but should not directly own navigation state.

## State Management

- Navigation state should remain in React Navigation, not in Zustand.
- Route params should be minimal: IDs, category keys, and small context objects only.
- Wallpaper detail screens should hydrate from React Query cache or a focused lookup, not from full feed arrays.
- Any transient navigation choice such as selected tab should remain internal to the navigator.

## API Interactions

- Navigation itself does not call APIs.
- Detail screens may trigger a lightweight `WallpaperService.getWallpaper(id)` lookup if the route arrives without sufficient cached data.
- Search and category screens should rely on their own query hooks rather than route-side fetching.

## Error Handling

- Invalid route params should produce a safe not-found or fallback screen rather than a crash.
- If a detail screen cannot resolve the wallpaper, show the shared error state with retry or back navigation.
- Deep-link parsing should fail gracefully to the home tab if a link is invalid.
- Never allow navigation loops or dead-end routes without a back or close path.

## Loading States

- Navigation should not block on long-running data fetches.
- Detail screens may show a local skeleton while resolving cached or fetched wallpaper data.
- Lazy-loaded tabs should show their own loading/empty states as needed.

## Empty States

- Tabs with no meaningful content, such as favorites, should route to the feature’s empty-state screen rather than a generic blank navigator.
- Invalid or unsupported links should route to a safe fallback.

## Accessibility Requirements

- Tabs need readable labels and clear active/inactive states.
- Back, close, and menu actions require accessibility labels.
- Focus should return correctly after closing modals and sheets.
- Header titles should not be hidden from screen readers.
- Navigation order should remain logical even when screens are reused in multiple stacks.

## Performance Considerations

- Use lazy mounting for tabs where possible.
- Keep navigator trees shallow and typed.
- Avoid pushing large data objects through route params.
- Use stable screen components so React Navigation can preserve state efficiently.
- Keep route constants centralized to avoid string drift.

## Acceptance Criteria

- All primary app sections are reachable through typed navigation.
- Wallpaper detail can be opened from home, search, categories, and favorites.
- Navigation uses minimal, stable route params.
- Deep linking is supported for core destinations.
- Navigation styling matches the theme system in both light and dark mode.

## Testing Checklist

- [ ] All route names and param types compile.
- [ ] Tab navigation reaches every primary section.
- [ ] Detail screens open correctly from each entry point.
- [ ] Invalid routes fall back safely.
- [ ] Back navigation works from modals and detail flows.
- [ ] Headers and tab labels remain accessible.
- [ ] Lazy tab behavior does not break screen state.
