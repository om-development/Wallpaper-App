# Theme Implementation Plan

## Objective

Build the single source of truth for all visual tokens and theme behavior so every screen and component can consume light and dark mode without duplication. This layer must match `PROJECT_CONTEXT.md`, `DESIGN_SYSTEM.md`, `ARCHITECTURE.md`, and `UI_FOUNDATION.md` exactly.

## Scope

Implement the theme primitives, semantic token maps, runtime theme selection, and NativeWind integration. This plan covers color tokens, typography, spacing, radius, opacity, elevation, motion, z-index, icon sizing, and component sizing. It also covers persistence of theme preference and system-theme detection.

## Files To Create

| File | Purpose |
| --- | --- |
| `src/shared/theme/tokens.ts` | Primitive token definitions and semantic token contracts |
| `src/shared/theme/lightTheme.ts` | Light semantic token map |
| `src/shared/theme/darkTheme.ts` | Dark semantic token map |
| `src/shared/theme/themeTypes.ts` | Shared theme types and token interfaces |
| `src/shared/theme/ThemeProvider.tsx` | Runtime theme provider and context bridge |
| `src/shared/theme/useTheme.ts` | Hook for consuming semantic theme values |
| `src/shared/theme/nativeWindTheme.ts` | NativeWind token bridge and mapping helpers |
| `src/shared/theme/themeStorage.ts` | MMKV-backed theme persistence helper |
| `src/shared/theme/themeUtils.ts` | Small helpers such as contrast-safe lookup and theme selection |
| `src/shared/constants/layout.ts` | Shared spacing, radius, and size constants used across the UI |

## Files To Modify

| File | Purpose |
| --- | --- |
| `App.tsx` | Wrap the app in the theme provider |
| `src/app/AppProviders.tsx` | Compose theme, query, safe area, and navigation providers |
| `tailwind.config.ts` | Map semantic tokens into NativeWind theme variables |
| `global.css` | Keep class-based styling aligned with token variables |
| `app.config.ts` or `app.json` | Ensure runtime theme settings and splash colors match the token system |
| `src/navigation/*` | Apply navigation colors through the theme bridge |

## Folder Locations

- `src/shared/theme` for all theme primitives and runtime behavior.
- `src/shared/constants` for shared layout values that need to be imported outside theme context.
- `src/app` for provider composition only.
- `tailwind.config.ts` for NativeWind token mapping.

## Dependencies

- NativeWind for class-based styling backed by tokens.
- MMKV for persisted theme preference.
- Zustand for in-memory theme mode selection.
- React Navigation for navigation-theme integration.
- Expo system UI and splash coordination for first-frame color consistency.

## Component Relationships

- `ThemeProvider` owns the current theme mode and exposes semantic tokens.
- `useTheme` is the only read path for theme values in components.
- `Screen`, `Header`, `Button`, `IconButton`, `Skeleton`, `Toast`, `WallpaperCard`, and all future shared UI components consume the same semantic token contract.
- Navigation containers and modal surfaces read the same theme values so headers, tabs, and overlays remain consistent.

## State Management

- Use a small Zustand store for the selected mode: `system`, `light`, or `dark`.
- Persist the selected mode in MMKV so app restarts preserve the choice.
- Derive the active runtime theme from the selected mode plus device appearance when `system` is chosen.
- Keep the token object stable so theme changes do not cause avoidable rerenders across the app tree.

## API Interactions

- No external API calls are required.
- Theme data is local and deterministic.
- The only external inputs are the device color scheme and the user’s persisted preference.

## Error Handling

- If stored theme data is missing or corrupted, fall back to `system` and then the device appearance.
- If a token map is incomplete, fail closed by using the default theme object rather than partially rendering with undefined values.
- If a theme-dependent value is unavailable at runtime, log the issue and continue with safe defaults.

## Loading States

- Theme boot should use the app splash screen or a minimal bootstrap state until the theme preference is loaded.
- Theme switching should be immediate once the stored preference is resolved.
- Avoid visible flashes of the wrong theme during startup.

## Empty States

- Theme has no user-facing empty state, but missing preference should be treated as `system`.
- The theme provider should always produce a valid fallback.

## Accessibility Requirements

- Light and dark tokens must meet contrast goals for primary text and actionable surfaces.
- Focus rings and pressed states must remain visible in both themes.
- Dark mode should remain AMOLED-friendly without sacrificing legibility.
- Respect reduced motion when theme changes animate.
- Support system font scaling through downstream typography primitives.

## Performance Considerations

- Keep theme objects memoized and stable.
- Avoid recalculating token maps on every render.
- Do not store derived colors in many component-level states.
- Use semantic tokens so components do not need theme-specific branches.
- Theme transitions should be lightweight and not re-layout large trees unnecessarily.

## Acceptance Criteria

- Light and dark semantic token maps exist and match the frozen design docs.
- All required tokens are exposed through one theme contract.
- Theme preference persists across restarts.
- System theme selection works as expected.
- NativeWind resolves semantic tokens correctly.
- Navigation and shared UI components can consume theme values without duplication.

## Testing Checklist

- [ ] Token contracts compile with TypeScript.
- [ ] Light theme exposes every required semantic token.
- [ ] Dark theme exposes every required semantic token.
- [ ] Theme preference persists in MMKV.
- [ ] System theme fallback behaves correctly.
- [ ] Invalid persisted values fall back safely.
- [ ] Token mapping is stable across app restarts.
- [ ] Contrast-sensitive colors satisfy the documented design rules.
