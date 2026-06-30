# Download Implementation Plan

## Objective

Deliver the native in-app wallpaper download experience so users can save images without leaving the app, while respecting permissions, file handling, and the post-download ad policy.

## Scope

Implement the download service, download button, permission flow, save-to-device flow, success feedback, retry behavior, and the interface between downloads and the ad policy.

## Files To Create

| File | Purpose |
| --- | --- |
| `src/features/downloads/services/downloadService.ts` | Orchestrate file download and save |
| `src/features/downloads/services/mediaLibraryService.ts` | Save images to device media storage |
| `src/features/downloads/hooks/useDownloadWallpaper.ts` | Download action hook |
| `src/features/downloads/hooks/useDownloadState.ts` | Local in-flight/error state helper |
| `src/features/downloads/components/DownloadButton.tsx` | Primary download control |
| `src/features/downloads/components/DownloadSuccessToast.tsx` | Success confirmation presentation |
| `src/features/downloads/components/DownloadErrorState.tsx` | Download failure presentation |
| `src/features/downloads/utils/downloadFilename.ts` | Stable filename generation |
| `src/features/downloads/utils/permissionHelpers.ts` | Permission checking and messaging |

## Files To Modify

| File | Purpose |
| --- | --- |
| `src/features/wallpapers/screens/WallpaperDetailScreen.tsx` | Wire the download action into the detail view |
| `src/providers/wallpapers/WallpaperService.ts` | Expose normalized download candidate URLs |
| `src/features/ads/services/adPolicy.ts` | Gate the post-download interstitial |
| `src/features/ads/services/adMobService.ts` | Trigger the interstitial only after success |
| `app.config.ts` or `app.json` | Configure media-library permissions and Android storage behavior |

## Folder Locations

- `src/features/downloads/services` for file and media-library behavior.
- `src/features/downloads/hooks` for local async state.
- `src/features/downloads/components` for the button and feedback UI.

## Dependencies

- Expo File System or the approved Expo-compatible download mechanism.
- Expo Media Library for saving into the user’s device library.
- The wallpaper service for download candidate resolution.
- Ad policy and AdMob services for the post-download gate.

## Component Relationships

- `DownloadButton` lives on the detail screen and uses the download hook.
- `useDownloadWallpaper` resolves permissions, calls the service, and reports success or failure.
- `downloadService` handles the network/file portion.
- `mediaLibraryService` handles the device-save portion.
- On success, the detail screen consults the ad policy and then optionally triggers the interstitial.

## State Management

- Keep download progress and in-flight status local to the detail/download hook.
- Persist only the minimum timestamp or frequency data needed for the daily interstitial cap.
- Do not store downloaded binaries in Zustand or MMKV.

## API Interactions

- The download service uses the normalized wallpaper download candidate from the wallpaper service.
- Download should prefer the highest suitable image URL allowed by the provider policy.
- The flow must never open a browser or external website.

## Error Handling

- Permission denial must show a clear recovery message.
- Network failure should allow retry without losing the current wallpaper context.
- Save failures should distinguish permission, storage, and network causes when possible.
- Failed downloads must not trigger the interstitial ad.

## Loading States

- The download button should show a loading state immediately on tap.
- Duplicate taps must be blocked while the request is in flight.
- Optional progress feedback can be shown if the underlying API supports it, but the first implementation can remain simple and reliable.

## Empty States

- Download itself does not need an empty state.
- If the user lacks permission or the wallpaper source is unavailable, use a clear error state with retry or settings guidance.

## Accessibility Requirements

- The button must expose a clear label such as “Download wallpaper.”
- Loading and disabled states must be announced when possible.
- Success feedback should be visible and not rely only on color or motion.
- Permission prompts should be explained in user-facing language before the system dialog appears.

## Performance Considerations

- Download work should not block scrolling or freeze the detail view.
- Use a stable filename strategy to avoid duplicate or confusing saved items.
- Keep file and save operations as small and direct as possible.
- The post-download ad check should be fast and local.

## Acceptance Criteria

- Users can save wallpapers without leaving the app.
- Permissions are handled clearly and respectfully.
- Success and failure states are obvious.
- Duplicate taps do not create duplicate work.
- A successful download is the only trigger for the optional daily interstitial.

## Testing Checklist

- [ ] Download button enters a loading state immediately.
- [ ] Permission denial shows the correct recovery path.
- [ ] File download and library save both succeed in the happy path.
- [ ] Failures do not trigger the interstitial.
- [ ] Duplicate taps are blocked while in flight.
- [ ] Success feedback appears after the file is saved.
- [ ] The detail screen remains usable while the download is running.
