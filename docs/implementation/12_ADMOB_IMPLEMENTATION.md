# AdMob Implementation Plan

## Objective

Add respectful monetization that supports the free app without damaging browsing quality, with native ads inside the feed and a strictly gated one-per-day interstitial after successful downloads.

## Scope

Implement ad configuration, development vs production unit selection, native ad rendering, interstitial loading and display, ad frequency policy, and optional banner slots that remain disabled unless proven useful.

## Files To Create

| File | Purpose |
| --- | --- |
| `src/features/ads/config/adUnits.ts` | Development and production ad unit IDs |
| `src/features/ads/services/adMobService.ts` | AdMob initialization and display helpers |
| `src/features/ads/services/adPolicy.ts` | Frequency cap and placement rules |
| `src/features/ads/storage/adStorage.ts` | Persist last interstitial date and related state |
| `src/features/ads/hooks/useNativeAdPlacement.ts` | Feed insertion helper |
| `src/features/ads/hooks/usePostDownloadInterstitial.ts` | Post-download ad gate hook |
| `src/features/ads/components/NativeAdCard.tsx` | Native ad tile |
| `src/features/ads/components/BannerAdSlot.tsx` | Optional banner slot |
| `src/features/ads/utils/adFormatters.ts` | Label and presentation helpers |

## Files To Modify

| File | Purpose |
| --- | --- |
| `src/features/wallpapers/screens/HomeScreen.tsx` | Insert native ad placements into the feed |
| `src/features/wallpapers/components/WallpaperGrid.tsx` | Support mixed wallpaper and ad item types |
| `src/features/downloads/hooks/useDownloadWallpaper.ts` | Trigger ad policy checks after success |
| `src/features/downloads/components/DownloadButton.tsx` | Surface post-download completion state |
| `src/app/AppProviders.tsx` | Initialize AdMob in the app shell when appropriate |
| `app.config.ts` or `app.json` | Store production app IDs and permission text where required |
| `src/features/settings/screens/AboutScreen.tsx` | Optionally reference ad-supported free access in product language if needed |

## Folder Locations

- `src/features/ads/config` for unit IDs and environment mapping.
- `src/features/ads/services` for policy and SDK orchestration.
- `src/features/ads/components` for ad presentation surfaces.
- `src/features/ads/hooks` for feed placement and post-download gating.
- `src/features/ads/storage` for date-based persistence.

## Dependencies

- `react-native-google-mobile-ads` for the AdMob SDK.
- MMKV for persistence of the daily interstitial cap.
- The wallpaper feed and download flow for placement and gating.
- The theme system for ad card surfaces and labels.

## Component Relationships

- `NativeAdCard` should visually align with wallpaper cards but remain clearly labeled.
- `useNativeAdPlacement` merges ad slots into the feed view model at a documented interval.
- `usePostDownloadInterstitial` consults the policy and only fires after a successful save.
- `adPolicy` owns the one-per-day rule so the download flow stays simple.

## State Management

- Persist the last shown interstitial date in MMKV.
- Keep ad loading and display state local to the ads service or hook.
- Do not store ad SDK objects in global app state.
- Keep feed insertion state derived from the wallpaper list and placement rules rather than separately stored.

## API Interactions

- AdMob is the only external ad provider in scope for this phase.
- Use test ad units in development and preview builds.
- Production unit IDs should only be consumed in production builds.
- Native ad loading should be asynchronous and isolated from wallpaper data requests.

## Error Handling

- If a native ad fails to load, skip the slot or show a minimal fallback that preserves layout.
- If an interstitial fails or is not ready after download, continue the user flow without delay.
- If ad initialization fails, the app must continue functioning as a free wallpaper app.
- Invalid ad unit configuration should fail closed, not block core content.

## Loading States

- Native ad slots may show a lightweight placeholder while the ad loads.
- Interstitials should not freeze the UI; the user should continue naturally after dismissal or load failure.
- Ad loading must never replace or block the feed skeleton state.

## Empty States

- If an ad slot is not available, collapse or replace it without introducing a confusing empty card.
- Empty ad inventory must not change the feed’s overall layout rhythm.

## Accessibility Requirements

- Native ads must be clearly labeled as ads.
- Ad cards must not mimic wallpaper actions or hide their commercial nature.
- Banner slots must not cover content or controls.
- Interstitials should appear only at natural completion points and never during browsing or before downloads.

## Performance Considerations

- Limit how many ads are loaded at once.
- Keep native ad cards size-stable so FlashList does not jump.
- Never let ad loading slow the first usable feed render.
- Avoid showing interstitials in a way that stalls the UI thread.
- Use the daily cap to prevent repeated user interruption.

## Acceptance Criteria

- Native ads appear in the feed at the documented interval and are clearly labeled.
- Interstitial ads appear only after a successful download and no more than once per day.
- The app continues to function if ad loading fails.
- Banners remain optional and disabled by default.
- Ad behavior matches the frozen monetization documentation.

## Testing Checklist

- [ ] Native ad placement follows the documented frequency.
- [ ] Native ad cards remain clearly labeled.
- [ ] Interstitials only fire after a successful download.
- [ ] The one-per-day cap persists across restarts.
- [ ] Failed downloads never trigger an interstitial.
- [ ] Ad initialization failure does not block app startup.
- [ ] Banner slots remain non-intrusive and optional.
