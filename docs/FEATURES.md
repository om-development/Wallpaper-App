# Features

## Feature Philosophy

Features should make the app feel faster, more beautiful, and more useful without adding clutter. The MVP should focus on the daily wallpaper browsing loop: discover, inspect, favorite, download, and set.

Every feature must support the project goals:

- Premium UI
- Smooth performance
- Legal image sourcing
- Zero-server MVP
- Respectful monetization
- Long-term maintainability

## Feature Priority Model

| Priority | Meaning | Examples |
| --- | --- | --- |
| P0 | Required for MVP release | Feed, detail, download, favorites, theme support |
| P1 | Strongly improves first release quality | Search, categories, settings, about/legal |
| P2 | Growth and retention | Trending, collections, recently downloaded |
| P3 | Scale and monetization expansion | Premium subscription, multi-provider ranking, analytics-driven personalization |

## MVP Feature Map

```mermaid
mindmap
  root((Wallpaper App MVP))
    Browse
      Home Feed
      Categories
      Search
    Wallpaper
      Detail
      Download
      Set Wallpaper
      Favorite
    User State
      Favorites
      Theme Preference
      Settings
    Trust
      About
      Provider Attribution
      Legal Sources
    Monetization
      Native Feed Ads
      Daily Post-Download Interstitial
```

## Home Wallpaper Feed

### Goal

Give users an instantly satisfying browsing experience with beautiful wallpapers and smooth scrolling.

### User Story

As a user, I want to open the app and immediately browse high-quality wallpapers so I can find something I like without friction.

### Requirements

- Display a paginated wallpaper feed from the wallpaper service.
- Use Pexels curated or curated-like content first.
- Render with FlashList.
- Use Expo Image for cards.
- Show skeleton cards while loading.
- Support pull-to-refresh.
- Support infinite scroll.
- Insert native ads after a respectful interval.
- Preserve scroll performance on mid-range Android devices.
- Handle offline, empty, and error states.

### Acceptance Criteria

- [ ] Initial feed loads without blocking the app shell.
- [ ] Feed cards have stable dimensions.
- [ ] Scrolling remains smooth during image loading.
- [ ] Refresh does not duplicate wallpapers.
- [ ] Pagination appends results in correct order.
- [ ] Tapping a card opens wallpaper detail.
- [ ] Native ads never appear as the first item.
- [ ] Error state includes retry.

## Categories

### Goal

Help users browse by visual mood or subject.

### Recommended MVP Categories

| Category | Search Query |
| --- | --- |
| Nature | nature wallpaper |
| Abstract | abstract wallpaper |
| Minimal | minimal wallpaper |
| AMOLED | dark black wallpaper |
| Space | space wallpaper |
| Architecture | architecture wallpaper |
| Cars | car wallpaper |
| Animals | animal wallpaper |
| Ocean | ocean wallpaper |
| Mountains | mountain wallpaper |
| City | city wallpaper |
| Flowers | flower wallpaper |

### Requirements

- Show a visually rich category grid.
- Each category opens a filtered feed.
- Category feeds use the same wallpaper grid component as home.
- Category data should be local config, not fetched from a backend.
- Category images can come from provider search results or curated static metadata.

### Acceptance Criteria

- [ ] Categories work without a backend.
- [ ] Each category routes to a typed category feed.
- [ ] Category screen supports light and dark mode.
- [ ] Empty/error states are handled per category.

## Search

### Goal

Allow users to find wallpapers by intent while respecting API quotas.

### User Story

As a user, I want to search for wallpapers like "forest", "black", or "cars" so I can quickly find a style I want.

### Requirements

- Provide a search input with clear button.
- Run search on submit.
- Debounce only if live suggestions are added later.
- Persist recent searches locally if implemented.
- Use wallpaper service abstraction.
- Show loading, empty, error, and results states.
- Support pagination for search results.

### Search Behavior

| State | Behavior |
| --- | --- |
| Empty query | Show recent searches or suggested categories |
| Query submitted | Show skeleton then results |
| No results | Show helpful empty state |
| API error | Show retry |
| Offline | Show offline message unless cached results exist |

### Acceptance Criteria

- [ ] Search never calls provider directly from UI.
- [ ] Submitting the same query reuses cache when valid.
- [ ] Results paginate smoothly.
- [ ] Empty state is clear and calm.

## Wallpaper Detail

### Goal

Let users inspect a wallpaper beautifully and perform primary actions without friction.

### Requirements

- Display large wallpaper preview.
- Show photographer/provider attribution when available.
- Show dimensions or resolution if useful.
- Provide actions: download, favorite, set wallpaper, share optional.
- Support image loading placeholder.
- Use transition or fade-in for image.
- Keep controls accessible over images.
- Preserve detail if opened from cached feed.

### Suggested Detail Layout

```text
Top image area
  Back button
  Favorite button
  Wallpaper preview
Metadata area
  Title or generated label
  Photographer/provider attribution
  Resolution
Actions
  Download primary button
  Set wallpaper secondary button
  Share optional
```

### Acceptance Criteria

- [ ] Detail opens quickly from feed tap.
- [ ] Image is not distorted.
- [ ] Primary action is obvious.
- [ ] Favorite state is accurate.
- [ ] Attribution is available where provider terms require it.
- [ ] Screen handles missing metadata gracefully.

## Download

### Goal

Provide a completely native download flow. Users should never leave the app.

### User Story

As a user, I want to tap download and save the wallpaper to my device without opening a browser.

### Requirements

- Resolve the best available image URL for device use.
- Download in app using Expo FileSystem or an equivalent approved approach.
- Save image to device gallery or selected app-accessible location based on Android permissions.
- Show progress or loading state.
- Prevent duplicate downloads from repeated taps.
- Show success animation or toast.
- Trigger optional daily interstitial only after successful save.
- Handle permission denial.
- Handle network failure.

### Download Flow

```mermaid
flowchart TD
  A[User taps download] --> B[Disable button and show loading]
  B --> C[Resolve image URL]
  C --> D[Download image]
  D --> E{Download success?}
  E -->|No| F[Show error and retry]
  E -->|Yes| G[Save to gallery or local destination]
  G --> H{Save success?}
  H -->|No| I[Show permission/storage error]
  H -->|Yes| J[Show success feedback]
  J --> K[Check ad frequency]
  K --> L[Maybe show one daily interstitial]
  L --> M[Return control to user]
```

### Acceptance Criteria

- [ ] Download does not open a browser.
- [ ] Download button cannot be spammed.
- [ ] Failure does not show an interstitial.
- [ ] Success feedback appears after file save.
- [ ] Permission denial is explained clearly.

## Set Wallpaper

### Goal

Let users apply wallpapers directly when technically feasible.

### Requirements

- Investigate Expo-compatible Android set-wallpaper options.
- If a custom native module or config plugin is needed, document the tradeoff before implementing.
- Provide fallback instructions only if direct set-wallpaper support is not feasible in managed Expo.
- Avoid misleading users if the platform cannot perform the action.

### Acceptance Criteria

- [ ] Set wallpaper action is native or clearly handled.
- [ ] Unsupported states are hidden or explained.
- [ ] Download remains available even if set-wallpaper is unavailable.

## Favorites

### Goal

Allow users to save wallpapers for quick access without an account.

### Requirements

- Store favorites locally in MMKV.
- Store enough metadata to show the card offline when possible.
- Toggle favorite from feed and detail.
- Use optimistic UI updates.
- Keep favorite state consistent across screens.
- Support remove from Favorites screen.

### Favorite Model

```ts
export interface FavoriteWallpaper {
  id: string;
  provider: WallpaperProviderId;
  providerWallpaperId: string;
  title: string;
  thumbnailUrl: string;
  previewUrl: string;
  width: number;
  height: number;
  photographerName?: string;
  sourceUrl?: string;
  savedAt: string;
}
```

### Acceptance Criteria

- [ ] Favorites persist after app restart.
- [ ] Favorite toggles feel instant.
- [ ] Favorites work without network for stored metadata.
- [ ] Removing a favorite updates all visible screens.

## Themes

### Goal

Support complete light and dark modes with semantic tokens.

### Requirements

- Provide system, light, and dark preference modes.
- Persist selected theme in MMKV.
- Apply theme to navigation, screens, components, and ads where possible.
- Do not duplicate components by theme.
- Never hardcode colors in components.

### Acceptance Criteria

- [ ] Every screen works in both themes.
- [ ] Theme changes immediately.
- [ ] Theme preference persists.
- [ ] Design tokens are used consistently.

## Settings

### Goal

Give users control over basic app behavior without overwhelming them.

### MVP Settings

| Setting | Type | Notes |
| --- | --- | --- |
| Theme | segmented control or system option | System, Light, Dark |
| Image quality | optional segmented control | Balanced default recommended |
| Clear cache | button | Only if cache management is implemented |
| About | navigation row | App info and provider credits |
| Privacy policy | link or screen | Required before release |
| Rate app | link future | Add after Play Store release |

### Acceptance Criteria

- [ ] Settings are grouped clearly.
- [ ] Theme setting persists.
- [ ] Legal/about information is accessible.
- [ ] Destructive actions require confirmation.

## About And Legal

### Goal

Build trust and satisfy provider/platform requirements.

### Requirements

- Show app name and version.
- Mention legal providers used.
- Provide provider attribution or links as required.
- Link privacy policy.
- Link terms or licenses if needed.
- Explain that wallpapers come from third-party legal providers.

### Acceptance Criteria

- [ ] About screen is accessible from Settings.
- [ ] Provider information is accurate.
- [ ] No ownership claims are made over provider images.

## Native Ads

### Goal

Monetize without interrupting browsing.

### Requirements

- Insert native ads into feed after every 12 to 20 wallpapers.
- Do not show native ad as first item.
- Clearly label ads.
- Match the grid rhythm without deception.
- Use test ad units in development.

### Acceptance Criteria

- [ ] Feed remains smooth with ads enabled.
- [ ] Ads are clearly identifiable.
- [ ] Ad placement respects frequency rules.
- [ ] Ads do not cover wallpaper actions.

## Daily Interstitial

### Goal

Add revenue after successful user value has been delivered.

### Requirements

- At most one interstitial per user per calendar day.
- Show only after successful wallpaper download.
- Never show before or during download.
- Persist last shown date in MMKV.
- Disable in development except with test units.

### Acceptance Criteria

- [ ] Interstitial never interrupts browsing.
- [ ] Failed download never triggers ad.
- [ ] Frequency cap works after app restart.
- [ ] User can continue normally after ad closes.

## Future Features

| Feature | Phase | Notes |
| --- | --- | --- |
| Trending | Growth | May use provider popular endpoints or curated queries |
| Popular | Growth | Requires provider support or client-side heuristics |
| Collections | Growth | Local first, backend optional later |
| User collections | Growth | Local only first to avoid account system |
| Recently downloaded | Premium UI | MMKV metadata plus file references |
| Offline cache | Growth | Requires storage limits and cache management |
| AMOLED category | MVP or Premium UI | Strong fit for target users |
| AI wallpapers | Scale | Requires legal generation and cost model |
| Premium subscription | Scale | Optional no-ad or premium collections |

## Feature Definition Template

Use this template for future feature proposals:

```md
## Feature Name

### Goal

### User Story

### Requirements

### Data Needs

### UI States

### Performance Notes

### Accessibility Notes

### Monetization Impact

### Acceptance Criteria
```

## Feature QA Checklist

- [ ] Aligns with `PROJECT_CONTEXT.md`.
- [ ] Uses legal provider data.
- [ ] Does not require a backend unless explicitly approved.
- [ ] Has loading, empty, error, and success states.
- [ ] Works in light and dark mode.
- [ ] Uses design tokens.
- [ ] Keeps scrolling and touch interactions smooth.
- [ ] Has typed data contracts.
- [ ] Avoids intrusive ads.
- [ ] Is documented before release.
