# Project Guide

## Purpose

This guide is the practical operating manual for the Wallpaper App project. It expands `PROJECT_CONTEXT.md` into production-ready project guidance without changing the original vision.

`PROJECT_CONTEXT.md` remains the source of truth. If this guide or any future document conflicts with it, the context document wins.

## Product Vision

The app should become one of the highest-quality free wallpaper applications on the Google Play Store. It is not a quick image browser, a thin wrapper around external websites, or an ad-heavy download utility. It is a premium mobile experience focused on beautiful wallpapers, smooth browsing, trustworthy sourcing, and respectful monetization.

The product promise is simple:

> Beautiful legal wallpapers, delivered through a fast and elegant Android app that feels premium while remaining free.

## Business Vision

The long-term business goal is passive income through a user-first app. The project should earn trust before it asks for attention through ads. Retention, positive reviews, and organic growth matter more than short-term ad impressions.

Business priorities:

| Priority | Meaning | Product Impact |
| --- | --- | --- |
| Build an amazing app | Premium UX comes first | Polish feed, detail, download, and favorites before growth experiments |
| Gain excellent reviews | App should feel generous and reliable | Avoid intrusive ads and broken downloads |
| Build user trust | Users should understand images are legal and app behavior is respectful | Use official APIs, clear attribution, transparent settings |
| Monetize carefully | Ads support the free app | Prefer native ads and rare post-download interstitials |
| Expand over time | Architecture should accept more providers and features | Use provider abstractions, feature-based modules, and stable tokens |

## Core Principles

1. Wallpaper is the hero.
2. The app should feel native, not like a website in a shell.
3. Users should never leave the app to download a wallpaper.
4. Every wallpaper must come from a legal provider.
5. No backend should be required for MVP.
6. Ads must never interrupt browsing.
7. Performance is a product feature.
8. Design values must come from tokens, never hardcoded styles.
9. Architecture should be simple, typed, and extensible.
10. Long-term maintainability is more important than fast hacks.

## Target Users

### Primary Users

People who customize Android phones and want a steady source of clean, beautiful wallpapers.

They care about:

- Visual quality
- Fast browsing
- Easy download and set-wallpaper actions
- AMOLED and dark theme support
- A modern app that does not feel cheap

### Secondary Users

Users who occasionally need a wallpaper for a mood, season, event, or device refresh.

They care about:

- Search
- Categories
- Simple navigation
- No account requirement
- Clear download success feedback

### Future Users

Power users who collect, favorite, and organize wallpapers.

They may eventually care about:

- Collections
- Recently downloaded items
- Offline access
- Premium no-ad mode
- Curated editorial sections

## Product Positioning

The app should visually compete with premium wallpaper apps such as Backdrops, Walli, Panels, and Wallcraft, while using a low-maintenance zero-server model.

The differentiators should be:

- Clean premium interface
- Fast scrolling and image loading
- Respectful ad frequency
- Legal providers
- Strong theme system
- A reliable no-browser download flow

## Non-Goals

The following are intentionally outside the initial product direction:

| Non-Goal | Reason |
| --- | --- |
| Hosting wallpaper images | Creates storage, bandwidth, copyright, and moderation responsibilities |
| Scraping websites | Violates project philosophy and may violate terms or copyright |
| Building a paid backend for MVP | Conflicts with zero-budget strategy |
| User uploads in early phases | Requires moderation, abuse handling, storage, and legal review |
| Social network features in MVP | High complexity with limited value for first release |
| Aggressive ads | Damages trust, reviews, and retention |
| Large dependency sprawl | Increases maintenance burden and app size |

## Experience Summary

The ideal user journey is direct and polished:

```mermaid
flowchart TD
  A[Open app] --> B[See cached or fresh wallpaper feed]
  B --> C[Browse smooth image grid]
  C --> D[Open wallpaper detail]
  D --> E{User action}
  E --> F[Download]
  E --> G[Favorite]
  E --> H[Set as wallpaper]
  F --> I[Save locally]
  I --> J[Success animation]
  J --> K{Daily interstitial already shown?}
  K -->|No| L[Optional one-per-day interstitial]
  K -->|Yes| M[Return to browsing]
  L --> M
```

The app must never send the user to a browser for normal download behavior.

## MVP Scope

The MVP should include:

- Home wallpaper feed
- Category browsing
- Search
- Wallpaper detail screen
- In-app download
- Set wallpaper support where Expo/native capabilities allow
- Favorites
- Light and dark themes
- Settings
- About/legal information
- Pexels provider integration through a service abstraction
- Local persistence through MMKV
- Data fetching and caching through React Query
- Smooth grid rendering through FlashList
- Image loading and caching through Expo Image

## Quality Bar

A feature is not done until it satisfies all relevant criteria:

| Area | Done Means |
| --- | --- |
| UX | Main flow feels obvious without explanatory text |
| Visual design | Uses design tokens and matches light/dark themes |
| Performance | No avoidable jank during common interactions |
| Accessibility | Touch targets, labels, contrast, and motion behavior are handled |
| Reliability | Loading, empty, error, retry, and offline states exist |
| Type safety | Public data shapes are typed and normalized |
| Maintainability | Logic lives in the correct feature or shared layer |
| Monetization | Ads follow frequency and placement rules |
| Legal | Provider terms, attribution, and content rules are respected |

## Decision Framework

When multiple approaches exist, choose the option that best supports a high-quality commercial app.

Use this order of preference:

1. User experience
2. Legal and platform compliance
3. Performance
4. Maintainability
5. Scalability
6. Development speed

Examples:

| Decision | Recommended Choice | Reason |
| --- | --- | --- |
| Image source | Official Pexels API first | Legal, free, simple, CDN-backed |
| UI data access | Wallpaper service abstraction | Keeps UI independent from providers |
| List rendering | FlashList | Better performance for large image grids |
| Image component | Expo Image | Better caching, transitions, and performance than base Image |
| Persistence | MMKV | Fast local storage for theme, favorites, ad timestamps, and lightweight cache metadata |
| Server model | Zero-server | Lowest cost and maintenance burden for MVP |
| Ads | Native feed ads plus rare interstitials | Monetizes without damaging browsing |

## Legal And Content Policy

Only official legal providers may be used. The first provider target is Pexels, but production use must be confirmed against current Pexels terms or written permission before release.

Rules:

- Never scrape wallpaper websites.
- Never bundle copyrighted wallpaper packs without rights.
- Always respect provider API terms.
- Store provider metadata required for attribution or compliance.
- Keep provider identifiers with each wallpaper record.
- Do not remove attribution fields from normalized models.
- Do not claim ownership of provider images.
- If provider terms change, update API and UI rules before shipping related changes.

## App Store Readiness

Before Play Store release, confirm:

- App uses a production app icon, adaptive icon, and splash screen.
- Package name is final.
- Privacy policy exists and matches actual data behavior.
- AdMob disclosures are accurate.
- API keys are not committed directly.
- App handles offline, slow network, and API errors gracefully.
- Download behavior works on target Android versions.
- Content rating questionnaire is completed honestly.
- Screenshots show real app UI and do not mislead users.
- Store listing communicates free, legal wallpaper browsing.
- Crash reporting or basic diagnostics are considered before growth phases.

## Documentation Map

| Document | Purpose |
| --- | --- |
| `ARCHITECTURE.md` | Technical system design and reasoning |
| `DESIGN_SYSTEM.md` | Complete visual language, tokens, components, themes, and interaction rules |
| `FEATURES.md` | Feature definitions, flows, states, and acceptance criteria |
| `API.md` | Wallpaper provider abstraction and Pexels integration strategy |
| `FOLDER_STRUCTURE.md` | Repository layout and feature-based organization |
| `CODING_STANDARDS.md` | Engineering rules for code quality and consistency |
| `PERFORMANCE.md` | Performance strategy for 60 FPS browsing and image-heavy UI |
| `MONETIZATION.md` | Respectful AdMob plan and revenue principles |
| `ROADMAP.md` | Phased execution plan from MVP to Play Store optimization |
| `GEMINI_RULES.md` | Rules for future AI coding assistants |

## Working Agreement

Every contributor and AI assistant should follow this agreement:

- Read `PROJECT_CONTEXT.md` before making product or architecture decisions.
- Use these docs as implementation guidance.
- Keep features aligned with the premium, legal, zero-server vision.
- Ask before introducing paid services, new providers, or major dependencies.
- Prefer simple maintainable architecture over clever abstractions.
- Preserve performance and design quality as first-class requirements.

