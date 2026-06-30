# Monetization

## Monetization Philosophy

The app should never feel like an advertisement platform. Ads exist because the app is free, not because the product is trying to extract attention from users.

The long-term revenue strategy is:

```text
Happy users
  -> positive reviews
  -> organic growth
  -> more installs
  -> better lifetime revenue
```

Avoid:

```text
Aggressive ads
  -> frustration
  -> bad reviews
  -> uninstalls
  -> weaker long-term revenue
```

## Revenue Principles

1. User value comes before monetization.
2. Browsing should never be interrupted.
3. Downloads should complete before any full-screen ad appears.
4. Interstitials must be rare and predictable.
5. Native ads should blend into the feed layout while remaining clearly labeled.
6. Banner ads are optional and should be tested carefully.
7. Ad behavior must comply with AdMob policy and Google Play requirements.
8. Development builds must use test ads.

Official references:

- [Google AdMob native ads](https://developers.google.com/admob/android/native)
- [Google AdMob interstitial ads](https://developers.google.com/admob/android/interstitial)
- [Disallowed interstitial implementations](https://support.google.com/admob/answer/6201362)

## Recommended Ad Stack

Use AdMob as the first monetization platform.

Recommended ad formats:

| Format | MVP Status | Role |
| --- | --- | --- |
| Native ads | Recommended | Primary respectful revenue inside feed |
| Interstitial ads | Recommended with strict cap | One per day after successful download |
| Banner ads | Optional | Only if metrics prove they do not hurt UX |
| Rewarded ads | Not MVP | Possible future feature for optional rewards |
| App open ads | Not recommended initially | Risky for premium feel |

## Native Ads Strategy

Native ads are the best fit for the wallpaper feed because they can follow the app's visual rhythm without suddenly blocking the user.

### Placement

- Insert after every 12 to 20 wallpapers.
- Never insert as the first item.
- Avoid placing two ads close together after pagination merges.
- Keep placement stable during a session to avoid visual jumping.

Recommended MVP placement:

```ts
const nativeAdInterval = 16;
const firstNativeAdIndex = 12;
```

### Native Ad Card Design

Native ad cards should:

- Match grid card radius.
- Use theme tokens.
- Clearly display an `Ad` label.
- Use stable dimensions.
- Avoid mimicking wallpaper download or favorite controls.
- Not use deceptive visual hierarchy.

### Feed Insertion Model

Represent feed items as a typed union:

```ts
export type WallpaperFeedItem =
  | { type: 'wallpaper'; id: string; wallpaper: Wallpaper }
  | { type: 'native-ad'; id: string; placementIndex: number };
```

This keeps ad rendering explicit and prevents ad objects from being confused with wallpapers.

### Native Ad Performance Rules

Google notes that native ads can have meaningful memory cost and should be destroyed when no longer needed. The app should:

- Cache only the ads needed soon.
- Avoid loading too many ads at once.
- Destroy unused native ad references.
- Reload stale cached ads after the recommended lifetime.
- Keep ad card dimensions stable in FlashList.

## Interstitial Ads Strategy

Interstitial ads are full-screen ads, so they must be treated carefully.

### Rule

Show at most one interstitial ad per user per calendar day, and only after a successful wallpaper download.

### Why Post-Download Works

A successful download is a natural completion point:

- The user has already received value.
- The app is not interrupting browsing.
- The download is not held hostage by an ad.
- The user can close the ad and return to the app.

### Forbidden Interstitial Moments

Never show interstitial ads:

- On app launch.
- On app exit.
- During feed scrolling.
- Before a download starts.
- While a download is in progress.
- After a failed download.
- On every navigation action.
- Immediately after another interstitial.
- Over critical permission prompts.

### Frequency Policy

```ts
export const MAX_INTERSTITIALS_PER_DAY = 1;
```

Store the last shown date in MMKV:

```ts
export interface InterstitialAdState {
  lastShownDate?: string;
}
```

Example policy:

```ts
export function canShowPostDownloadInterstitial(
  lastShownDate: string | undefined,
  today: string
): boolean {
  return lastShownDate !== today;
}
```

After showing:

```ts
adStorage.setLastInterstitialShownDate(today);
```

### Loading Strategy

- Preload the interstitial before it might be needed.
- If it is not loaded after download success, skip it rather than making the user wait.
- Reload after display or failure.
- Use test ad units in development.
- Use production ad units only in production builds.

## Optional Banner Ads

Banner ads are not recommended for the initial premium experience unless revenue testing proves they are worth the tradeoff.

Potential placements:

| Placement | Recommendation | Notes |
| --- | --- | --- |
| Bottom of Settings | Acceptable | Low impact, low revenue |
| Category feed bottom | Test only | Must not cover content |
| Home feed sticky bottom | Avoid initially | Can make the app feel cheap |
| Detail screen | Avoid | Competes with wallpaper preview |
| Download flow | Avoid | Damages trust |

If banners are implemented:

- Use adaptive banners.
- Reserve layout space so content does not jump.
- Do not cover navigation or action buttons.
- Disable if retention or reviews suffer.

## Ad Configuration

Recommended files:

```text
src/features/ads/
  config/
    adUnits.ts
  services/
    adMobService.ts
    adPolicy.ts
  storage/
    adStorage.ts
  components/
    NativeAdCard.tsx
    BannerAdSlot.tsx
```

### Environment-Based Units

```ts
export const adUnits = {
  nativeFeed: __DEV__
    ? 'ca-app-pub-3940256099942544/2247696110'
    : env.admobNativeFeedUnitId,
  postDownloadInterstitial: __DEV__
    ? 'ca-app-pub-3940256099942544/1033173712'
    : env.admobInterstitialUnitId,
};
```

Use official Google test ad units during development. Never test development builds with live production ads.

## Ad Policy Service

Centralize all ad rules.

```ts
export interface AdPolicy {
  shouldInsertNativeAd(index: number): boolean;
  canShowPostDownloadInterstitial(now: Date): boolean;
  markPostDownloadInterstitialShown(now: Date): void;
}
```

Benefits:

- Ad rules are testable.
- Download feature does not know AdMob details.
- Monetization changes do not spread across screens.
- Frequency caps are enforced consistently.

## UX Safeguards

Ad behavior should be evaluated through user experience, not only revenue.

Track manually or analytically in later phases:

- Does scroll feel smooth with native ads?
- Do users abandon after downloads?
- Are reviews mentioning ads negatively?
- Do interstitials increase uninstall rate?
- Do banners reduce session length?
- Does ad loading affect startup time?

If monetization hurts core UX, reduce it.

## Long-Term Revenue Strategy

### Phase 1: MVP

- Native ads in feed at low frequency.
- One daily post-download interstitial.
- No banners initially unless needed.
- No premium subscription.

### Phase 2: Premium UI

- Improve ad card design.
- Tune native ad frequency.
- Add analytics to understand retention and ad impact.
- Consider banner A/B test only if retention is healthy.

### Phase 3: Growth

- Add more content discovery features.
- Improve session length through collections and recently downloaded.
- Keep interstitial frequency unchanged.

### Phase 4: Scale

- Consider optional premium subscription.
- Possible benefits:
  - Remove ads
  - Premium curated collections
  - Advanced offline collections
- Do not lock basic downloads behind payment.

### Phase 5: Optimization

- Tune AdMob mediation only if scale justifies complexity.
- Optimize Play Store conversion.
- Use user feedback to adjust ad frequency.

## Policy And Release Checklist

Before release:

- [ ] App uses test ads in development builds.
- [ ] Production ad unit IDs are configured only for production.
- [ ] Privacy policy discloses ads and any ad-related data use.
- [ ] Google Play Data Safety form matches actual behavior.
- [ ] Native ads are clearly labeled.
- [ ] Native ads do not mimic wallpaper controls deceptively.
- [ ] Interstitial appears only after successful download.
- [ ] Interstitial frequency cap is tested after app restart.
- [ ] No interstitial appears on app load or exit.
- [ ] Ads do not block core navigation.
- [ ] Feed remains smooth with ads enabled.

## Monetization Checklist

- [ ] Ads support the free app without defining the app.
- [ ] Native ad interval is between 12 and 20 wallpapers.
- [ ] First feed item is never an ad.
- [ ] Interstitial is at most once per day.
- [ ] Failed download never triggers ad.
- [ ] Banner ads are disabled unless deliberately tested.
- [ ] Ad logic is centralized in `features/ads`.
- [ ] Ad policy has unit tests.
- [ ] User trust remains the main revenue strategy.
