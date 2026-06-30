# Testing Implementation Plan

## Objective

Establish the testing architecture that future AI agents and contributors will use to verify the app’s behavior, UI, provider logic, monetization rules, and release readiness.

## Scope

Implement test setup, shared test utilities, provider mocks, store reset helpers, feature-level tests, and the minimum recommended test coverage for the project.

## Files To Create

| File | Purpose |
| --- | --- |
| `jest.config.js` | Jest configuration |
| `jest.setup.ts` | Test setup and matcher registration |
| `src/test/renderWithProviders.tsx` | Render helper with app providers |
| `src/test/mockProviders.ts` | Shared mock provider setup |
| `src/test/resetStores.ts` | Store reset helpers for Zustand/MMKV |
| `src/test/fakeTheme.ts` | Deterministic test theme values |
| `src/test/fakeWallpapers.ts` | Canonical wallpaper fixtures |
| `src/providers/wallpapers/pexels/__tests__/pexelsMapper.test.ts` | Provider normalization tests |
| `src/features/ads/__tests__/adPolicy.test.ts` | Ad-frequency policy tests |
| `src/features/favorites/__tests__/favoritesStorage.test.ts` | Favorites persistence tests |
| `src/features/downloads/__tests__/downloadService.test.ts` | Download flow tests |
| `src/features/wallpapers/__tests__/imageSizing.test.ts` | Image sizing and layout tests |

## Files To Modify

| File | Purpose |
| --- | --- |
| `package.json` | Add and maintain test scripts |
| `tsconfig.json` | Include test types and helpers if needed |
| `src/app/AppProviders.tsx` | Keep provider composition testable |
| `src/providers/wallpapers/queryKeys.ts` | Expose testable query key helpers |
| `src/shared/theme/*` | Ensure tokens are easy to verify in tests |
| `src/features/*` | Add feature tests beside risky logic |

## Folder Locations

- `src/test` for shared test utilities.
- Feature-level `__tests__` folders next to the code they verify.
- Provider tests next to provider adapters and mappers.

## Dependencies

- Jest and Expo-compatible test tooling.
- React Native Testing Library for component behavior.
- Mock providers for offline and deterministic tests.
- Theme, store, and persistence helpers designed to reset cleanly.

## Component Relationships

- Test utilities should wrap the same providers used in the app, but with mocked dependencies.
- Shared UI components should be testable in isolation.
- Provider adapters should be unit-tested before feature screens depend on them.
- Ad policy and download services should be tested before release because they affect user trust and monetization rules.

## State Management

- Reset Zustand and MMKV state between tests.
- Avoid leaking store state across test files.
- Keep fixtures deterministic and small.
- If a test requires provider data, use mock fixtures instead of real network calls.

## API Interactions

- Never use live provider APIs in tests.
- Mock provider clients, wallpaper services, and ad SDK hooks.
- Search, feed, and category hooks should be verified against predictable mock data.

## Error Handling

- Tests should assert calm fallback behavior for missing data, permission denial, network failure, and corrupted persisted values.
- Provider errors should be mapped to app-level errors and verified in tests.

## Loading States

- Loading and skeleton states should be snapshot- or behavior-tested where useful.
- Async tests should verify that loading indicators clear and that the final state is accessible.

## Empty States

- Empty states for favorites, search, and feed failures should be explicitly exercised.
- Empty states must not be treated as incidental UI.

## Accessibility Requirements

- Test accessible labels on icon buttons, ad labels, and key action controls.
- Verify that key screens expose meaningful roles and labels.
- Where practical, assert that empty/error states remain readable with screen-reader queries.

## Performance Considerations

- Test helper components should remain lightweight.
- Avoid over-testing implementation details that would slow the suite without adding confidence.
- Reserve expensive integration tests for the highest-risk behavior: provider mapping, favorites persistence, ad policy, and download flow.

## Acceptance Criteria

- The repo has a repeatable test setup and shared helpers.
- The critical behaviors around provider mapping, favorites, ad policy, downloads, and theme tokens are test-covered.
- Feature tests live close to the code they verify.
- The suite uses mock providers and does not depend on the network.

## Testing Checklist

- [ ] Jest setup runs in the project environment.
- [ ] Provider mapper tests cover raw-to-normalized data.
- [ ] Favorites persistence tests cover add/remove/restore flows.
- [ ] Ad policy tests cover the one-per-day interstitial rule.
- [ ] Download tests cover success, failure, and permission denial.
- [ ] Theme token tests verify light and dark availability.
- [ ] Test utilities reset stores and storage between runs.
- [ ] Shared UI components have behavior tests for labels and states.
