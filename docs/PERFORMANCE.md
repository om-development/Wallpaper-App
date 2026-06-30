# Performance

## Performance Philosophy

Performance is a core product feature. A wallpaper app succeeds only if browsing feels immediate, scrolling stays smooth, and images appear quickly without exhausting memory.

The target experience:

- 60 FPS scrolling on mid-range Android devices.
- Fast app startup.
- Smooth image fade-in.
- Minimal layout shift.
- Efficient API usage.
- Offline resilience for cached content and local favorites.
- No ad behavior that damages perceived speed.

## Performance Priorities

| Priority | Goal | Why It Matters |
| --- | --- | --- |
| Smooth grid scrolling | Maintain 60 FPS | Browsing is the main product loop |
| Image caching | Avoid repeated downloads | Saves bandwidth and improves perceived speed |
| Lazy loading | Load what user needs | Reduces memory and network pressure |
| Stable layout | Avoid jumps | Makes app feel polished |
| Minimal re-renders | Keep JS thread free | Prevents scroll jank |
| Efficient API requests | Respect quotas | Supports zero-server model |
| Offline resilience | Keep app useful | Builds trust on unreliable networks |

## Key Performance Risks

Wallpaper apps are performance-sensitive because they combine:

- Large remote images
- Infinite scrolling
- Dense grids
- Frequent navigation to image detail
- Local saving and permissions
- Ads inside feeds
- Theme changes
- Low and mid-range Android devices

Design every image-heavy component with these risks in mind.

## List Rendering

Use FlashList for all large wallpaper grids.

### FlashList Rules

- Provide accurate `estimatedItemSize`.
- Use stable keys.
- Keep `renderItem` small.
- Memoize item components where useful.
- Avoid inline heavy calculations in `renderItem`.
- Avoid state updates from many child items during scroll.
- Use pagination threshold carefully.
- Do not nest large virtualized lists.

Example:

```tsx
<FlashList
  data={items}
  renderItem={renderItem}
  keyExtractor={keyExtractor}
  estimatedItemSize={260}
  numColumns={2}
  onEndReached={loadNextPage}
  onEndReachedThreshold={0.7}
/>
```

### Stable Keys

Use normalized wallpaper IDs:

```ts
const keyExtractor = (item: WallpaperFeedItem) => item.id;
```

For ads, use stable ad placement IDs:

```ts
const nativeAdId = `native-ad-${placementIndex}`;
```

Do not use array index as the only key for wallpaper items.

## Wallpaper Card Performance

`WallpaperCard` is a hot path component. Keep it focused.

Rules:

- Use `React.memo` if props are stable.
- Pass primitive values where possible.
- Use stable callbacks from parent list.
- Avoid expensive image size calculations on every render.
- Precompute card dimensions from screen width and grid config.
- Do not render hidden metadata unless needed.

Example:

```tsx
export const WallpaperCard = memo(function WallpaperCard({
  wallpaper,
  width,
  height,
  isFavorite,
  onPress,
  onToggleFavorite,
}: WallpaperCardProps) {
  return null;
});
```

## Image Loading

Use Expo Image instead of the base React Native Image for remote wallpapers.

Recommended feed image behavior:

```tsx
<Image
  source={{ uri: wallpaper.urls.thumbnail }}
  contentFit="cover"
  transition={180}
  cachePolicy="memory-disk"
/>
```

Recommended detail image behavior:

```tsx
<Image
  source={{ uri: wallpaper.urls.large }}
  contentFit="cover"
  transition={220}
  cachePolicy="memory-disk"
/>
```

## Image Size Strategy

Never use original images for feed cards.

| Context | Image Size |
| --- | --- |
| Feed card | thumbnail or medium |
| Search result card | thumbnail or medium |
| Category cover | medium |
| Detail preview | large or portrait |
| Download | original if allowed and suitable |
| Favorite preview | stored thumbnail or medium |

This reduces memory, improves load speed, and lowers provider bandwidth usage.

## Caching Strategy

### Expo Image Cache

Use Expo Image cache policies for rendered images.

Recommended:

- Feed and detail: `memory-disk`
- Non-critical decorative assets: default cache is fine
- Avoid manual image caching until there is a measured need

### React Query Cache

Use React Query for metadata and API response caching.

Recommended defaults:

```ts
queries: {
  staleTime: 1000 * 60 * 5,
  gcTime: 1000 * 60 * 30,
  retry: 2,
  refetchOnWindowFocus: false,
  refetchOnReconnect: true,
}
```

Why:

- Feeds do not need instant freshness.
- Cached metadata makes return navigation faster.
- Fewer requests protect API quotas.

### MMKV Cache

Use MMKV for lightweight persisted data only:

- Favorites
- Theme preference
- Recent searches
- Ad timestamps
- Recently downloaded metadata

Do not store large feed pages or image binaries in MMKV.

## Lazy Loading

Lazy loading rules:

- Load feed pages as users approach the end.
- Load detail high-resolution image only when detail opens.
- Load interstitial ads in advance but show only when allowed.
- Delay non-critical startup work until after first screen render.
- Avoid live search requests on every keystroke in MVP.

## Prefetching

Use prefetching carefully.

Good candidates:

- Next feed page when close to end.
- Detail preview image after card press starts.
- Category cover images for visible categories.

Avoid:

- Prefetching original images.
- Prefetching many offscreen pages.
- Prefetching every search result at full size.

## Startup Performance

Startup should initialize only what is required for the first usable screen.

Startup tasks:

- Load theme preference.
- Initialize Query Client.
- Initialize navigation.
- Start home feed query.
- Prepare storage wrappers.

Defer when possible:

- Heavy analytics setup.
- Ad loading beyond initial native placement requirements.
- Cache cleanup.
- Large local data parsing.
- Future personalization logic.

## Memory Management

Image-heavy apps can trigger memory pressure.

Rules:

- Use appropriately sized image URLs.
- Avoid storing large image data in JS memory.
- Do not convert remote images to base64.
- Avoid keeping full provider responses if normalized models are enough.
- Let virtualized lists unmount offscreen items.
- Keep detail screen image size appropriate to display size.

## Avoiding Re-Renders

### Use Selectors With Zustand

Good:

```ts
const isFavorite = useFavoritesStore(
  (state) => state.favoriteIds.has(wallpaperId)
);
```

Avoid:

```ts
const favorites = useFavoritesStore((state) => state.favorites);
const isFavorite = favorites.some((item) => item.id === wallpaperId);
```

The second version can re-render more cards than needed.

### Stable List Callbacks

```ts
const handlePress = useCallback((wallpaper: Wallpaper) => {
  navigation.navigate(routes.wallpaperDetail, { wallpaperId: wallpaper.id });
}, [navigation]);
```

Use memoization where it protects hot paths. Do not memoize everything automatically.

## API Request Optimization

Rules:

- Use pagination.
- Use reasonable `perPage` values.
- Avoid duplicate requests with stable query keys.
- Avoid live search on every keystroke in MVP.
- Retry network errors but not rate-limit errors.
- Cache provider responses through React Query.
- Use orientation filters when available to improve result relevance.

Recommended MVP page size: `30`.

This balances API efficiency with list responsiveness.

## Offline Resilience

MVP behavior:

| Area | Offline Behavior |
| --- | --- |
| Home feed | Show cached React Query data if available |
| Search | Show cached results for same query if available, otherwise offline message |
| Favorites | Fully available from MMKV metadata |
| Detail | Show cached metadata and cached image if available |
| Download | Requires network unless image file already exists |
| Settings | Fully available |

Do not promise full offline wallpaper browsing until a dedicated offline cache feature is built.

## Ads And Performance

Ads can hurt performance if they are treated casually.

Rules:

- Native ad cards must have stable layout dimensions.
- Ads should be inserted predictably into feed data.
- Avoid loading too many ads at once.
- Do not show interstitials during scroll.
- Load interstitials in advance, but show only after successful download and frequency approval.
- Disable or simplify ad behavior in development when debugging UI performance.

## Animation Performance

Use Reanimated for smooth UI animations.

Rules:

- Avoid JS-thread-heavy animations during scroll.
- Keep feed item animations minimal.
- Do not animate all visible cards on every refresh.
- Use native-driven press feedback where possible.
- Keep durations short.

## Measuring Performance

Use real devices before release. Emulators are useful but do not represent all performance behavior.

Measure:

- Cold startup time
- Home feed first usable render
- Scroll smoothness
- Memory usage during long browsing
- Detail open time
- Download time and failure handling
- Theme switch responsiveness
- Ad impact on scrolling

Suggested checks:

- Test on at least one mid-range Android phone.
- Test with slow network simulation.
- Test after scrolling through hundreds of items.
- Test theme switching after feed load.
- Test with ads enabled in a preview build.

## Performance Budgets

| Area | Target |
| --- | --- |
| Feed scroll | 60 FPS target, no repeated visible stutter |
| Card image fade | 150ms to 220ms |
| First feed page | Usable as soon as metadata and thumbnails arrive |
| Search submit | Immediate loading feedback |
| Detail open | Navigation begins immediately after tap |
| Download action | Button enters loading state immediately |
| Interstitial frequency | At most once per day, post-download only |

## Common Anti-Patterns

Avoid:

- Original images in feed cards.
- Fetching directly inside list item components.
- Recomputing layout sizes for every item render.
- Using array indexes as keys.
- Storing feed pages in Zustand.
- Storing images as base64.
- Live search without debounce or quota strategy.
- Heavy drop shadows on every card.
- Animating many grid items while scrolling.
- Placing banner ads over content.

## Performance Checklist

Before release:

- [ ] Feed uses FlashList.
- [ ] Images use Expo Image.
- [ ] Feed uses thumbnail/medium URLs, not originals.
- [ ] Detail uses large/portrait URL, not unnecessary original.
- [ ] Download URL selection is centralized.
- [ ] React Query caching is configured.
- [ ] Zustand selectors avoid broad re-renders.
- [ ] MMKV stores only lightweight local data.
- [ ] Native ad cards have stable dimensions.
- [ ] Interstitials never interrupt scroll.
- [ ] Offline/cached states are handled.
- [ ] Tested on a real mid-range Android device.
