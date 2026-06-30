# Release Implementation Plan

## Objective

Prepare the app for production release on Google Play by defining the final build, signing, environment, store, compliance, and verification steps that must be complete before shipping.

## Scope

Implement release environment configuration, production build profiles, app identifiers, store asset readiness, privacy and data-safety readiness, ad production configuration, and final QA gates.

## Files To Create

| File | Purpose |
| --- | --- |
| `eas.json` | Development, preview, and production build profiles |
| `app.config.ts` or `app.json` | Final app metadata and environment exposure |
| `.env.example` | Documented environment variables for the team |
| `src/shared/config/env.ts` | Runtime environment parsing helpers |
| `docs/release/STORE_CHECKLIST.md` | Optional store submission checklist |
| `docs/release/PRIVACY_CHECKLIST.md` | Optional privacy and data-safety checklist |
| `docs/release/QA_CHECKLIST.md` | Optional release QA checklist |

## Files To Modify

| File | Purpose |
| --- | --- |
| `package.json` | Release scripts and versioning commands |
| `app.config.ts` or `app.json` | Final package name, icons, splash, permissions, and ad app IDs |
| `src/app/AppProviders.tsx` | Ensure production providers and SDK initialization behave correctly |
| `src/features/ads/config/adUnits.ts` | Production ad unit resolution |
| `src/features/settings/screens/AboutScreen.tsx` | Final product and provider descriptions |
| `README.md` or release notes files | Final release language if the repo keeps one |

## Folder Locations

- Root project config for app identity and build setup.
- `src/shared/config` for environment handling.
- `docs/release` if team-level release checklists are maintained.

## Dependencies

- Expo Application Services for build pipelines.
- Google Play Console for signing and store submission.
- AdMob production configuration.
- The frozen docs for legal, theme, architecture, and monetization requirements.

## Component Relationships

- Release readiness sits above all feature work and depends on the correctness of theme, navigation, API, download, and ad implementations.
- The app shell must initialize providers without development-only shortcuts in production.
- Settings and About screens should reflect the final product identity and legal messaging.

## State Management

- Production release should not introduce new runtime state systems.
- Any remote config or analytics added later must be explicitly approved and documented.
- Keep release-critical configuration in app config and environment parsing, not in UI state.

## API Interactions

- Provider keys, ad units, and any other public environment values must be resolved safely for production builds.
- The app must never assume a backend exists.
- Pexels or other provider usage must remain compliant with the legal review gate already documented.

## Error Handling

- Release builds must fail closed if a required environment variable is missing, but the UI should still present a safe fallback where appropriate during development.
- Build and signing failures should be caught in CI or the release checklist before store submission.
- Production crashes or launch failures should be treated as release blockers.

## Loading States

- Release-specific startup should remain fast and should not wait on unnecessary services.
- If a production-only SDK delays launch, defer it until after the first usable screen whenever possible.

## Empty States

- Missing release assets, such as icons or screenshots, are blocked by the checklist rather than treated as runtime empty states.
- The release checklist should keep all deliverables explicit and non-optional.

## Accessibility Requirements

- Store screenshots and listing copy should accurately reflect the accessible, premium, wallpaper-first experience.
- Privacy explanations should be readable and honest about data usage.
- Production screens must still honor all accessibility requirements from the UI foundation.

## Performance Considerations

- Verify cold start, feed scroll, detail open, and download performance on real devices before store submission.
- Make sure production ad integration does not hurt the feed experience.
- Confirm that the release build uses production identifiers without adding startup bloat.

## Acceptance Criteria

- Build and signing profiles are ready for development, preview, and production.
- Production app identifiers, icons, splash settings, and ad IDs are finalized.
- Store listing assets, privacy information, and data safety declarations are prepared.
- The app passes the final QA checklist on real devices.
- The release process is documented well enough for future AI agents to follow without guessing.

## Testing Checklist

- [ ] Production build profile produces a working release artifact.
- [ ] App icons and splash assets are correct.
- [ ] Production ad units are wired only for production builds.
- [ ] Privacy and data-safety content matches the actual app behavior.
- [ ] Final release QA covers feed, search, categories, detail, download, favorites, settings, and ads.
- [ ] Real-device checks confirm smooth scrolling and stable startup.
- [ ] Store-facing language remains truthful and aligned with the frozen docs.
