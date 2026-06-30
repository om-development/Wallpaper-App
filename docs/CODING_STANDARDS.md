# Coding Standards

## Purpose

These standards keep the app maintainable, performant, and production-ready as it grows. They apply to human contributors and AI coding assistants.

The project should feel carefully engineered, not quickly assembled.

## Core Engineering Values

1. Readability over cleverness.
2. Type safety over guesswork.
3. Composition over duplication.
4. Feature ownership over global dumping grounds.
5. Design tokens over hardcoded styling.
6. User-friendly errors over technical leaks.
7. Performance awareness in every image-heavy screen.
8. Legal provider usage over convenience.
9. Minimal dependencies over dependency sprawl.
10. Production readiness over prototype shortcuts.

## TypeScript Rules

### General

- Use TypeScript for all source files.
- Avoid `any` unless there is a documented reason.
- Prefer `unknown` for untrusted external data.
- Define explicit interfaces for domain models.
- Use discriminated unions for state and error variants.
- Keep public function return types explicit when useful.
- Do not rely on implicit raw provider response shapes outside provider modules.

### Good

```ts
export interface Wallpaper {
  id: string;
  provider: WallpaperProviderId;
  title: string;
  urls: WallpaperImageUrls;
}

export async function getWallpaper(id: string): Promise<Wallpaper | null> {
  return wallpaperService.getWallpaper(id);
}
```

### Avoid

```ts
export async function getWallpaper(id) {
  const res = await fetch(url);
  return res.json();
}
```

## Naming Conventions

| Item | Rule | Example |
| --- | --- | --- |
| Components | PascalCase | `WallpaperCard` |
| Hooks | `use` prefix | `useFavorites` |
| Types/interfaces | PascalCase | `WallpaperPage` |
| Files for components | PascalCase | `WallpaperGrid.tsx` |
| Utility files | camelCase | `formatResolution.ts` |
| Constants | descriptive camelCase | `defaultPerPage` |
| True global constants | uppercase | `MAX_INTERSTITIALS_PER_DAY` |
| Stores | `Store` suffix | `favoritesStore` |
| Services | `Service` suffix | `downloadService` |
| Provider adapters | provider name prefix | `pexelsProvider` |

Use names that describe product meaning, not implementation mechanics.

## Folder Organization Rules

- Feature-specific files belong in the owning feature folder.
- Provider integrations belong in `src/providers`.
- Shared UI primitives belong in `src/shared/ui`.
- App bootstrap code belongs in `src/app`.
- Navigation setup belongs in `src/navigation`.
- Tests should live close to the code they verify.

Do not create vague folders such as:

- `misc`
- `common2`
- `helpers`
- `newComponents`
- `temp`

## Component Rules

### Component Shape

Use small focused components.

```tsx
export interface WallpaperCardProps {
  wallpaper: Wallpaper;
  isFavorite: boolean;
  onPress: (wallpaper: Wallpaper) => void;
  onToggleFavorite: (wallpaper: Wallpaper) => void;
}

export function WallpaperCard({
  wallpaper,
  isFavorite,
  onPress,
  onToggleFavorite,
}: WallpaperCardProps) {
  return null;
}
```

Rules:

- Components should have explicit props interfaces.
- Components should not fetch data unless they are feature container components or hooks.
- Prefer passing intent callbacks instead of exposing internal navigation or store details.
- Keep list item components memo-friendly.
- Avoid anonymous inline functions inside large lists when they cause avoidable re-renders.

### Presentational vs Container Components

Presentational components:

- Receive data through props.
- Do not call APIs.
- Do not know about providers.
- Are easy to preview and test.

Container components or screens:

- Use hooks.
- Connect to navigation.
- Coordinate feature state.
- Handle screen-level loading and errors.

## Hooks Rules

- Hooks must start with `use`.
- Hooks should return stable, named values.
- Keep hooks focused on one concern.
- Use hooks to hide React Query, Zustand, or storage details from screens.
- Avoid hooks that become giant feature controllers.

Good:

```ts
export function useIsFavorite(wallpaperId: string) {
  return useFavoritesStore((state) => state.favoriteIds.has(wallpaperId));
}
```

Avoid:

```ts
export function useEverythingForWallpaperScreen() {
  // navigation, download, ads, favorites, search, settings, and random helpers
}
```

## State Management Rules

### React Query

Use for server state:

- Feeds
- Search results
- Category results
- Provider lookups

Rules:

- Query keys must be centralized.
- Use infinite queries for paginated feeds.
- Do not duplicate server data in Zustand.
- Map errors before showing them.
- Keep stale times intentional.

### Zustand

Use for client UI state:

- Theme preference
- Favorites state mirror
- Settings
- Local UI preferences

Rules:

- Stores should be small.
- Use selectors to prevent unnecessary re-renders.
- Persist only what must survive restart.
- Do not put API response pages in Zustand.

### MMKV

Use for persisted values:

- Favorites
- Theme preference
- Ad timestamps
- Recent searches
- Lightweight settings

Rules:

- Wrap raw MMKV access.
- Use typed storage functions.
- Handle invalid JSON gracefully.
- Version persisted schemas if they may change.

## Styling Rules

- Use design tokens for all colors, spacing, radius, typography, shadows, and motion.
- Never hardcode hex colors in components.
- Never use random spacing values.
- Light and dark themes must use the same component structure.
- Do not create separate light and dark components.
- Keep card radius and spacing consistent with `DESIGN_SYSTEM.md`.

Good:

```tsx
const { colors, spacing, radius } = useTheme();

<View
  style={{
    backgroundColor: colors.card,
    padding: spacing[4],
    borderRadius: radius.lg,
  }}
/>
```

Avoid:

```tsx
<View style={{ backgroundColor: '#111827', padding: 17, borderRadius: 19 }} />
```

## API Rules

- Screens must never call Pexels directly.
- UI must depend on `WallpaperService`, feature hooks, or normalized models.
- Provider clients must normalize raw responses.
- Provider-specific types must stay inside provider folders unless needed for tests.
- API errors must be mapped to app-level errors.
- Respect provider terms before implementation and release.
- Do not scrape websites.
- Do not introduce unofficial wallpaper sources.

## Error Handling Rules

Every async feature must define:

- Loading state
- Success state
- Empty state when applicable
- Error state
- Retry behavior when applicable

User-facing errors should be calm and actionable.

Good:

```text
Could not load wallpapers. Try again.
```

Avoid:

```text
AxiosError: Request failed with status code 500
```

Use typed app errors:

```ts
export type AppErrorCode =
  | 'NETWORK_ERROR'
  | 'RATE_LIMITED'
  | 'PROVIDER_UNAVAILABLE'
  | 'DOWNLOAD_FAILED'
  | 'PERMISSION_DENIED'
  | 'UNKNOWN';
```

## Accessibility Rules

- Icon-only buttons require `accessibilityLabel`.
- Interactive elements must meet minimum 44 x 44 touch target.
- Use `accessibilityRole` for buttons, tabs, switches, links, and images where helpful.
- Do not rely on color alone for state.
- Respect reduced motion when possible.
- Text must not clip on small screens.
- Search inputs need clear labels/placeholders.
- Toasts should not be the only way to communicate critical failures.

Example:

```tsx
<Pressable
  accessibilityRole="button"
  accessibilityLabel={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
  onPress={onPress}
>
  <HeartIcon filled={isFavorite} />
</Pressable>
```

## Performance Rules

- Use FlashList for large wallpaper grids.
- Use Expo Image for remote images.
- Provide stable item sizes or estimates.
- Memoize expensive list items.
- Avoid heavy work during render.
- Avoid large inline objects in hot list paths when they trigger re-renders.
- Use `useCallback` and `useMemo` where they solve a measured or obvious list-render problem.
- Do not over-memoize simple static components.
- Keep image URLs appropriate for context.
- Avoid downloading original images for feed thumbnails.

## Animation Rules

- Use Reanimated for interaction-sensitive animations.
- Keep durations under 500ms.
- Use animation to clarify feedback, not decorate randomly.
- Avoid animating many grid items at once while scrolling.
- Respect reduced motion preferences when available.

## Comments Rules

Comments should explain why, not restate what.

Good:

```ts
// Keep this check before showing ads so failed downloads never trigger monetization.
if (downloadResult.ok && adPolicy.canShowPostDownloadInterstitial()) {
  await interstitialAds.show();
}
```

Avoid:

```ts
// Increment i by one.
i++;
```

Use comments when:

- Provider terms require unusual behavior.
- A performance optimization is non-obvious.
- Native platform behavior needs explanation.
- A workaround has an issue link or clear reason.

## Testing Standards

### Required Test Areas

| Area | Test What |
| --- | --- |
| Provider mappers | Raw provider response to normalized wallpaper |
| Favorites | Add, remove, persist, restore |
| Ad policy | One interstitial per day, post-download only |
| Download service | Success, failure, permission denied |
| Query keys | Stable keys for feed/search/category |
| Theme tokens | Required tokens exist in both themes |

### Test Style

- Prefer behavior-focused tests.
- Avoid testing implementation details.
- Mock provider clients instead of calling real APIs.
- Do not make tests depend on real network.
- Keep tests close to the relevant feature.

Example:

```ts
it('does not allow a second interstitial on the same day', () => {
  const policy = createAdPolicy({ lastShownDate: '2026-06-29' });

  expect(policy.canShowPostDownloadInterstitial('2026-06-29')).toBe(false);
});
```

## Dependency Rules

Before adding a dependency, answer:

- Does it clearly improve quality, performance, or maintainability?
- Is it actively maintained?
- Does it work well with Expo?
- Does it increase app size significantly?
- Can the same result be achieved with existing stack?

Allowed core dependencies are already defined in `PROJECT_CONTEXT.md`:

- Expo
- React Native
- TypeScript
- NativeWind
- Expo Image
- FlashList
- React Navigation
- Zustand
- MMKV
- React Query
- Reanimated
- Gesture Handler
- AdMob

Do not add new dependencies casually.

## Security And Privacy Rules

- Do not commit real secrets.
- Treat client-side API keys as public.
- Do not collect personal data unless there is a clear need.
- Keep privacy policy aligned with actual behavior.
- Use test ad units in development.
- Avoid logging sensitive device or user data.
- Do not upload user files.

## Documentation Rules

Update docs when changing:

- Architecture
- Provider strategy
- Theme tokens
- Ad strategy
- Folder structure
- Feature scope
- Release roadmap

Code comments do not replace repository documentation.

## Pull Request Checklist

Every meaningful change should satisfy:

- [ ] Aligns with `PROJECT_CONTEXT.md`.
- [ ] Uses feature-based organization.
- [ ] Uses TypeScript without avoidable `any`.
- [ ] Uses design tokens and supports both themes.
- [ ] Handles loading/error/empty states.
- [ ] Avoids direct provider calls from UI.
- [ ] Preserves attribution/legal metadata.
- [ ] Avoids unnecessary re-renders in image-heavy paths.
- [ ] Adds or updates tests for risky logic.
- [ ] Does not introduce intrusive ads.
- [ ] Updates docs when behavior or architecture changes.
