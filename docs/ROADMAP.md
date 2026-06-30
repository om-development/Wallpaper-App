# Roadmap

## Roadmap Philosophy

The roadmap prioritizes a high-quality commercial application, not the fastest possible prototype. Each phase should leave the app more polished, more stable, and more ready for long-term Play Store success.

Guiding priorities:

1. Build the core product loop extremely well.
2. Keep the app zero-server for MVP where provider terms allow it.
3. Use legal providers only.
4. Protect smooth performance.
5. Monetize respectfully.
6. Add growth features only after the foundation is strong.

## Phase Overview

| Phase | Name | Goal |
| --- | --- | --- |
| Phase 1 | MVP | Build the essential wallpaper app loop |
| Phase 2 | Premium UI | Raise polish, motion, and visual quality |
| Phase 3 | Growth Features | Improve retention and discovery |
| Phase 4 | Scale | Add provider flexibility, optional premium, and deeper resilience |
| Phase 5 | Play Store Optimization | Improve listing, reviews, conversion, and long-term revenue |

## Phase 1 - MVP

### Goal

Ship a clean, stable, legal, fast wallpaper app with the core browsing and download loop.

### Product Scope

- Home wallpaper feed
- Categories
- Search
- Wallpaper detail
- Download
- Set wallpaper where feasible
- Favorites
- Light and dark themes
- Settings
- About/legal screen
- Native ads in feed
- One daily post-download interstitial

### Technical Scope

- Expo React Native app setup
- TypeScript configuration
- NativeWind setup
- React Navigation setup
- React Query setup
- Zustand setup
- MMKV storage wrapper
- Expo Image integration
- FlashList grid
- Reanimated setup
- Provider abstraction
- Pexels provider adapter if terms allow
- Mock provider for development/testing
- Download service
- Ad policy service

### Compliance Gate

Before release, confirm provider terms allow the app use case.

If Pexels terms do not allow wallpaper-app usage:

- Do not ship with Pexels content.
- Use mock/local provider for UI development only.
- Select a provider whose terms support wallpaper app use.
- Keep the same `WallpaperService` abstraction.

### MVP Acceptance Criteria

- [ ] App opens to a usable wallpaper feed.
- [ ] Feed scrolls smoothly on a mid-range Android device.
- [ ] Search and categories use service abstraction.
- [ ] Detail screen shows preview and metadata.
- [ ] Download completes inside the app.
- [ ] Favorite state persists after restart.
- [ ] Light and dark themes are complete.
- [ ] Ads follow documented rules.
- [ ] Provider usage is legal and documented.
- [ ] Play Store basic release requirements are known.

### Suggested Implementation Order

1. Project setup and tooling
2. Design tokens and theme provider
3. Navigation shell
4. Shared UI primitives
5. Mock wallpaper provider
6. Wallpaper grid and card
7. Home feed with React Query
8. Wallpaper detail
9. Favorites with MMKV
10. Categories
11. Search
12. Download flow
13. Ads policy and test ad integration
14. Settings and about/legal
15. Performance and device QA

## Phase 2 - Premium UI

### Goal

Move from functional MVP to a polished app that feels premium next to established wallpaper apps.

### Product Enhancements

- Improved wallpaper card interactions
- Better image transitions
- Refined detail screen hero layout
- Better skeleton loading states
- Smooth favorite animation
- Download success animation
- Improved category artwork
- Recently downloaded section
- AMOLED category polish
- Better empty/error states

### Design Enhancements

- Full design token audit
- Refined typography hierarchy
- Improved spacing rhythm
- Better dark theme contrast
- Polished icon set
- More consistent press states
- Better settings screen grouping

### Technical Enhancements

- Stronger memoization around grid cards
- Better image dimension handling
- Ad card performance review
- Query cache tuning
- Theme transition improvement
- Initial test suite expansion

### Acceptance Criteria

- [ ] App feels visually intentional on every screen.
- [ ] No screen has obvious placeholder UI.
- [ ] Interactions have subtle feedback.
- [ ] Loading states match final layout.
- [ ] Accessibility touch targets are verified.
- [ ] Feed performance remains smooth with polish added.

## Phase 3 - Growth Features

### Goal

Increase retention and browsing depth without adding unnecessary complexity.

### Candidate Features

| Feature | Value | Notes |
| --- | --- | --- |
| Trending | Keeps content feeling fresh | Depends on provider support |
| Popular | Helps users find reliable picks | May use provider data or curated queries |
| Collections | Better browsing and organization | Start local or provider-backed |
| User collections | Personal organization | Local-first to avoid accounts |
| Recently downloaded | Return to previous wallpapers | Store metadata locally |
| Offline cache | More resilient experience | Needs storage limits |
| Seasonal collections | Timely discovery | Can be local query config |
| AMOLED section | Strong fit for Android users | Low complexity |

### Technical Work

- Collection data model
- Recently downloaded MMKV store
- Optional image file existence tracking
- Improved offline states
- Provider capability routing
- Analytics plan if introduced

### Acceptance Criteria

- [ ] Growth features improve retention without clutter.
- [ ] No account system is introduced unless truly needed.
- [ ] Offline/cache features have storage limits.
- [ ] Feature additions preserve app performance.

## Phase 4 - Scale

### Goal

Make the product more resilient, provider-flexible, and commercially mature.

### Provider Scale

Add provider options only when legal terms and product fit are clear.

Potential providers:

- Unsplash
- Pixabay
- NASA for space category
- Local curated metadata
- Future backend-curated provider

### Technical Scale Options

| Option | Add When | Reason |
| --- | --- | --- |
| Multi-provider registry | Need content variety | Avoid dependence on one provider |
| Backend proxy | API key abuse, provider requirements, or ranking needs | Adds control but also maintenance |
| Remote config | Need safe tuning without releases | Useful for ad frequency or category config |
| Crash reporting | Before meaningful scale | Helps diagnose production issues |
| Analytics | After privacy plan | Helps improve retention and UX |

### Premium Monetization Option

A premium subscription can be considered only after the free app is trusted.

Possible benefits:

- Remove ads
- Premium curated collections
- Advanced offline collections
- Early access to new collections

Rules:

- Basic browsing and downloads should remain free.
- Subscription must not make free users feel punished.
- Do not introduce premium until ad-supported retention is understood.

### Acceptance Criteria

- [ ] App can survive provider changes.
- [ ] New infrastructure has a clear reason.
- [ ] Premium features add value without weakening free trust.
- [ ] Production diagnostics are improved.

## Phase 5 - Play Store Optimization

### Goal

Improve install conversion, reviews, retention, and long-term revenue.

### Store Listing

Optimize:

- App title
- Short description
- Full description
- Screenshots
- Feature graphic
- App icon
- Keywords through natural copy
- Category selection
- Content rating accuracy

### Review Strategy

- Ask for ratings only after positive moments.
- Never ask immediately after launch.
- Good rating prompt moments:
  - After several successful downloads
  - After multiple sessions
  - After adding favorites
- Avoid prompting after errors or ad displays.

### Product Optimization

Monitor:

- Feed engagement
- Search usage
- Download completion
- Favorite usage
- Crash rate
- Uninstall signals
- Ad complaints in reviews
- Store conversion rate

### ASO Themes

Potential positioning:

- Free HD wallpapers
- AMOLED wallpapers
- Minimal wallpapers
- Nature wallpapers
- 4K wallpapers when provider/source quality supports that wording
- Daily wallpaper inspiration

Be accurate. Do not promise categories, quality, or features the app cannot deliver.

### Acceptance Criteria

- [ ] Store assets look premium and truthful.
- [ ] Privacy and data safety declarations are accurate.
- [ ] Rating prompt is respectful.
- [ ] Reviews are monitored and product issues are triaged.
- [ ] Monetization is tuned based on retention and feedback.

## Release Milestones

### Internal Alpha

- Core navigation works.
- Mock provider feed works.
- Themes work.
- Basic grid performance is acceptable.

### Provider Alpha

- Legal provider integration works.
- Search/categories return normalized data.
- Attribution is preserved.
- API errors are handled.

### Monetization Alpha

- Test native ads render in feed.
- Test interstitial only appears after successful download.
- Frequency cap is verified.

### Beta

- Downloads work on target Android versions.
- Favorites persist.
- Settings/about/legal complete.
- App tested on real devices.
- Major visual polish complete.

### Production Release

- Provider compliance approved.
- Privacy policy complete.
- Store listing complete.
- Production builds tested.
- AdMob production IDs configured.
- Crash and performance risk reviewed.

## Risk Register

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Provider terms prohibit wallpaper apps | Cannot ship with provider | Compliance gate and provider abstraction |
| API quota is exhausted | Feed/search failures | Caching, submit search, rate-limit handling |
| Scroll performance is poor | Bad reviews | FlashList, Expo Image, stable cards, device testing |
| Ads annoy users | Uninstalls and low ratings | Native ads first, strict interstitial cap |
| Download permissions differ by Android version | Failed core flow | Test on target Android versions and handle fallback |
| App feels generic | Weak store performance | Strong design system and polished UI |
| Scope grows too early | Slow release | Phase roadmap and strict MVP scope |

## Roadmap Governance

Before moving work into a phase:

- [ ] It supports the project vision.
- [ ] It does not violate provider or platform terms.
- [ ] It has a clear user benefit.
- [ ] It has a manageable maintenance cost.
- [ ] It protects performance.
- [ ] It fits the current business stage.

Do not add scale-phase complexity to MVP unless it is required for legal compliance or core functionality.
