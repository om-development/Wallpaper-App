# Gemini Rules

## Purpose

This document gives future AI coding assistants clear instructions for working on the Wallpaper App. It applies to Gemini, Codex, Claude, Cursor, ChatGPT, and any other AI assistant used on the project.

Every AI assistant must read `PROJECT_CONTEXT.md` before making code, architecture, design, or product decisions.

## Prime Directive

`PROJECT_CONTEXT.md` is the source of truth.

If any generated code, suggestion, or documentation conflicts with `PROJECT_CONTEXT.md`, the context document wins.

If provider terms or platform policies conflict with a planned implementation, stop and flag the issue instead of silently implementing a risky feature.

## Project Philosophy

The app is a premium free wallpaper app for Android, built with Expo React Native.

Always preserve these principles:

- Premium UI
- Smooth performance
- Legal wallpaper sources
- Zero-server MVP where provider terms allow it
- Respectful ads
- Maintainable architecture
- Long-term Play Store business potential
- Native in-app download flow

Do not turn the app into:

- A web scraper
- An ad farm
- A browser redirect app
- A generic image gallery
- A backend-heavy product without approval
- A prototype with hardcoded design values

## Required Tech Stack

Use the stack defined by the project unless the user explicitly approves a change:

- Expo
- React Native
- TypeScript
- NativeWind
- React Navigation
- Zustand
- React Query
- MMKV
- Expo Image
- FlashList
- Reanimated
- Gesture Handler
- AdMob
- Pexels API if legally allowed by current terms

Do not introduce new dependencies unless they provide clear value and fit Expo well.

## Architecture Rules

Follow feature-based architecture.

Expected dependency direction:

```text
app -> features -> shared
features -> shared
providers -> shared
shared -> no features
```

Rules:

- UI must never call Pexels or any provider directly.
- Use `WallpaperService` for wallpaper data.
- Use provider adapters for Pexels, Unsplash, Pixabay, NASA, or future providers.
- Normalize provider responses into app models.
- Preserve provider metadata and attribution fields.
- Use React Query for server state.
- Use Zustand for small client state.
- Use MMKV for persisted local settings and favorites.
- Keep ads inside the ads feature.
- Keep download behavior inside the downloads feature.

## Design Rules

Follow `DESIGN_SYSTEM.md`.

Never hardcode:

- Colors
- Spacing
- Border radius
- Font sizes
- Shadows
- Animation durations

Use semantic tokens:

```ts
colors.background
colors.surface
colors.card
colors.textPrimary
colors.primary
spacing[4]
radius.lg
motion.normal
```

Every screen must support light and dark themes.

The wallpaper should remain the visual focus. Avoid clutter, loud gradients, heavy shadows, and unnecessary text.

## Performance Rules

The app must feel smooth on mid-range Android devices.

Always:

- Use FlashList for large grids.
- Use Expo Image for remote images.
- Use thumbnail/medium images in feed cards.
- Use large/portrait images for detail preview.
- Use original images only for download when allowed and appropriate.
- Avoid unnecessary re-renders.
- Use stable list keys.
- Avoid base64 image handling.
- Keep ads from damaging scroll performance.

Do not implement a feature that obviously harms the main browsing loop without discussing the tradeoff.

## API And Legal Rules

Only use legal image sources.

Rules:

- Never scrape websites.
- Never use copyrighted wallpaper packs without rights.
- Never remove provider metadata that may be needed for attribution.
- Review provider terms before release.
- Treat Pexels as conditional on current terms or written permission.
- If terms are unclear, flag the issue and use a mock provider for UI work.

Do not claim that provider images belong to the app.

## Download Rules

Users should never leave the app for normal wallpaper downloads.

Correct flow:

```text
Wallpaper -> Download button -> In-app download -> Save locally -> Success feedback -> Return to browsing
```

Rules:

- Do not open a browser for downloads.
- Do not show an ad before download completes.
- Do not show an interstitial after failed download.
- Handle permissions and failures clearly.
- Disable repeated taps while download is in progress.

## Monetization Rules

Ads must be respectful.

Allowed MVP strategy:

- Native ads inside feed every 12 to 20 wallpapers.
- At most one interstitial ad per user per day.
- Interstitial only after successful download.
- Optional banners only if they do not harm UX.

Never:

- Interrupt scrolling with interstitials.
- Show interstitials on app launch.
- Show interstitials before downloads.
- Show repeated interstitials in a session.
- Hide content behind ads.
- Make ads look like wallpaper actions.

Use test ad units in development.

## Coding Style

Follow `CODING_STANDARDS.md`.

Rules:

- Write TypeScript.
- Avoid `any`.
- Keep functions small.
- Use explicit domain models.
- Keep components focused.
- Prefer composition over duplication.
- Use accessible labels on icon buttons.
- Add tests for risky logic.
- Explain non-obvious architectural decisions.
- Do not over-engineer simple MVP needs.

## File Placement Rules

Use `FOLDER_STRUCTURE.md`.

Examples:

| Work | Location |
| --- | --- |
| Wallpaper card | `src/features/wallpapers/components` |
| Home feed hook | `src/features/wallpapers/hooks` |
| Pexels client | `src/providers/wallpapers/pexels` |
| Theme tokens | `src/shared/theme` |
| Button primitive | `src/shared/ui` |
| Favorite store | `src/features/favorites/store` |
| Ad frequency policy | `src/features/ads/services` |
| Download service | `src/features/downloads/services` |

Do not place everything in global `components` or `utils` folders.

## Required UI States

For every screen or async feature, include relevant states:

- Loading
- Success
- Empty
- Error
- Retry
- Offline where relevant
- Disabled/loading action state for buttons

Do not ship screens that only work in the happy path.

## Accessibility Requirements

Every AI-generated UI must consider:

- Touch targets of at least 44 x 44.
- Accessibility labels for icon-only controls.
- Theme contrast.
- Text wrapping and no clipping.
- Meaningful roles for buttons, tabs, switches, and links.
- Reduced motion where feasible.

## Documentation Requirements

Update docs when changing:

- Architecture
- Provider strategy
- Theme tokens
- Ad strategy
- Folder structure
- Feature scope
- Roadmap assumptions

When adding a new pattern, explain why it exists.

## Decision Rules

When multiple options exist, choose the option that best supports:

1. Legal and platform compliance
2. Premium user experience
3. Performance
4. Maintainability
5. Scalability
6. Development speed

Fast implementation is not the top priority.

## Red Flags For AI Assistants

Stop and ask or flag the issue if you are about to:

- Add a backend.
- Add a paid service.
- Add a new provider.
- Add a new major dependency.
- Hardcode theme values.
- Scrape any website.
- Show more ads than documented.
- Change the app from zero-server MVP.
- Remove attribution metadata.
- Store original images in app state.
- Use original images in feed cards.
- Replace feature-based architecture with a flat structure.

## Implementation Checklist

Before finishing any AI-generated change:

- [ ] Read `PROJECT_CONTEXT.md`.
- [ ] Followed relevant docs in `docs/`.
- [ ] Preserved legal provider rules.
- [ ] Used feature-based folders.
- [ ] Avoided hardcoded design values.
- [ ] Supported light and dark themes.
- [ ] Protected feed performance.
- [ ] Added loading/error/empty states where relevant.
- [ ] Kept ads respectful.
- [ ] Added or updated tests when behavior is risky.
- [ ] Updated documentation if architecture or product behavior changed.

## Final Reminder

This project is not just a wallpaper downloader. It is a premium, fast, legal, respectful wallpaper application designed to become a long-term Play Store business.

Every AI contribution should make the app feel more trustworthy, more polished, and easier to maintain.
