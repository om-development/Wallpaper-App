# Settings Implementation Plan

## Objective

Create a compact and trustworthy settings surface that lets users control theme, understand the app, and access legal and privacy information without adding unnecessary complexity.

## Scope

Implement the settings screen, theme controls, about screen, privacy screen, optional cache controls, and support rows or sections used for app-level configuration.

## Files To Create

| File | Purpose |
| --- | --- |
| `src/features/settings/screens/SettingsScreen.tsx` | Main settings screen |
| `src/features/settings/screens/AboutScreen.tsx` | About and provider information |
| `src/features/settings/screens/PrivacyScreen.tsx` | Privacy policy and data explanation |
| `src/features/settings/components/SettingsSection.tsx` | Section wrapper |
| `src/features/settings/components/SettingsRow.tsx` | Row and action primitive |
| `src/features/settings/components/ThemeToggle.tsx` | Theme mode control |
| `src/features/settings/hooks/useThemePreference.ts` | Theme preference hook |
| `src/features/settings/hooks/useSettingsViewModel.ts` | Compose settings rows and actions |

## Files To Modify

| File | Purpose |
| --- | --- |
| `src/navigation/MainTabs.tsx` | Add settings tab destination |
| `src/navigation/SettingsStack.tsx` | Register settings, about, and privacy routes |
| `src/shared/theme/ThemeProvider.tsx` | Apply selected theme from settings |
| `src/shared/theme/themeStorage.ts` | Persist theme preference |
| `src/app/AppProviders.tsx` | Ensure settings state is available at startup |

## Folder Locations

- `src/features/settings/screens` for screen entry points.
- `src/features/settings/components` for row and section primitives.
- `src/features/settings/hooks` for view-model composition and preference state.

## Dependencies

- Theme system and persistence helpers.
- Linking support for privacy policy, app rating, and provider references.
- Shared rows, buttons, and text components.

## Component Relationships

- `SettingsScreen` composes the visible list of configuration sections.
- `ThemeToggle` updates the global theme store through the preference hook.
- `SettingsSection` and `SettingsRow` should be reusable enough for future feature settings but remain visually simple.
- `AboutScreen` and `PrivacyScreen` are navigation targets from settings rows.

## State Management

- Theme mode is the primary persistent setting.
- Additional lightweight settings can be persisted in MMKV if the product later adds image quality or cache preferences.
- Use local row-level state only for transient confirmations or inline toggles.

## API Interactions

- Settings do not require provider API calls.
- External links, such as privacy policy or store listing actions, should open through system linking only.
- About copy may reference provider names but should not call provider APIs.

## Error Handling

- Invalid external links should fail gracefully and not break the screen.
- If theme persistence fails, fall back to the current runtime preference and log the issue.
- Destructive actions such as cache clearing should require confirmation and a safe fallback if unsupported.

## Loading States

- Settings are mostly static and should not require loading states.
- If legal copy or privacy text is fetched remotely later, add a minimal loading state, but the current plan assumes local static content.

## Empty States

- Settings itself should never be empty.
- A missing optional feature, such as cache controls, should be omitted instead of showing a placeholder row.

## Accessibility Requirements

- Every row must be keyboard and screen-reader navigable.
- Theme controls must clearly communicate the selected state.
- External-link rows should announce that they open outside the app when useful.
- Toggle rows should expose both label and value, not only visual state.

## Performance Considerations

- Keep settings screens static and lightweight.
- Avoid building settings from oversized global state.
- Use plain rows and sections rather than complex cards.
- Theme switch should not require expensive remounts beyond the necessary theme update.

## Acceptance Criteria

- Users can switch light, dark, and system theme modes.
- About and privacy information is reachable from settings.
- The screen remains calm, clear, and minimal.
- Any optional destructive action is guarded by confirmation.
- Settings persist when they are intended to persist.

## Testing Checklist

- [ ] Theme selection updates and persists correctly.
- [ ] About and privacy routes open correctly.
- [ ] External links open safely or fail gracefully.
- [ ] Settings rows are accessible and well labeled.
- [ ] The screen renders correctly in both themes.
- [ ] Optional destructive actions require confirmation.
