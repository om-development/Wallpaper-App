# UI Foundation Specification

## Table Of Contents

- [Purpose](#purpose)
- [Source Of Truth](#source-of-truth)
- [Design Principles](#design-principles)
- [Theme System](#theme-system)
- [Component Library](#component-library)
- [Layout System](#layout-system)
- [Interaction System](#interaction-system)
- [Accessibility](#accessibility)
- [Extension Rules](#extension-rules)
- [Implementation Plan](#implementation-plan)
- [Quality Checklist](#quality-checklist)

## Purpose

This document defines the official UI foundation for the Wallpaper App. It is the reference for all future screens, shared components, feature components, and visual decisions.

The UI system must keep the app:

- Premium and modern
- Smooth on mid-range Android devices
- Theme-safe across light and dark mode
- Accessible by default
- Consistent across all features
- Focused on wallpapers as the primary visual content

This is a specification document only. It does not implement React Native code.

## Source Of Truth

`PROJECT_CONTEXT.md` remains the project source of truth. This document expands the existing design direction without changing the architecture or product vision.

Core requirements preserved:

- Never hardcode colors or design values in components.
- Use semantic design tokens.
- Support light and dark mode without duplicated components.
- Keep wallpaper imagery as the visual focus.
- Prioritize smooth performance and minimal UI clutter.
- Keep ads respectful and visually integrated.
- Maintain feature-based architecture.

## Design Principles

### 1. Wallpaper First

The wallpaper image is the product. UI should frame the image, support discovery, and make actions obvious without visually competing with the content.

### 2. Premium Restraint

The app should feel high quality through spacing, typography, surface contrast, motion, and consistency. Avoid loud gradients, decorative clutter, heavy shadows, and unnecessary explanatory text.

### 3. Token-Driven Consistency

All visual decisions must come from tokens. Colors, spacing, typography, radius, shadows, opacity, motion, and component sizes should be centralized.

### 4. One Component, Multiple Themes

Light and dark themes must use the same component implementations. Components adapt through semantic tokens, not conditional duplicated UI.

### 5. Smooth By Default

Every component used in feeds, grids, image previews, or navigation must be designed with performance in mind.

### 6. Accessible By Default

Touch targets, screen-reader labels, contrast, dynamic text, focus behavior, and reduced motion are foundational requirements, not polish items.

## Theme System

The theme system has four layers.

| Layer | Purpose |
| --- | --- |
| Primitive tokens | Raw palette, spacing, radius, type, motion, opacity, z-index |
| Semantic tokens | App meaning such as `background`, `card`, `textPrimary`, `favorite` |
| Component tokens | Shared dimensions and component-specific defaults |
| Runtime theme | Light, dark, and system theme preference |

### Color Tokens

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `background` | `#FFFFFF` | `#050505` | App root background |
| `surface` | `#F8FAFC` | `#0B0D10` | Secondary screen areas |
| `surfaceElevated` | `#FFFFFF` | `#15181D` | Headers, sheets, sticky bars |
| `card` | `#F1F5F9` | `#111418` | Cards, rows, neutral panels |
| `cardPressed` | `#E2E8F0` | `#1B2027` | Pressed card state |
| `border` | `#E5E7EB` | `#242A33` | Subtle dividers |
| `borderStrong` | `#CBD5E1` | `#374151` | Inputs and selected boundaries |
| `textPrimary` | `#0F172A` | `#F8FAFC` | Main readable text |
| `textSecondary` | `#475569` | `#CBD5E1` | Labels and metadata |
| `textMuted` | `#94A3B8` | `#64748B` | Disabled and low-priority text |
| `textInverse` | `#FFFFFF` | `#020617` | Text over inverse surfaces |
| `primary` | `#6366F1` | `#818CF8` | Main action and active navigation |
| `primaryPressed` | `#4F46E5` | `#6366F1` | Pressed primary action |
| `secondary` | `#06B6D4` | `#22D3EE` | Supporting accent |
| `accent` | `#8B5CF6` | `#A78BFA` | Rare accent highlight |
| `success` | `#16A34A` | `#22C55E` | Success states |
| `warning` | `#D97706` | `#F59E0B` | Warning states |
| `destructive` | `#DC2626` | `#F43F5E` | Delete, remove, failed states |
| `favorite` | `#EC4899` | `#F472B6` | Favorite state |
| `overlay` | `rgba(15, 23, 42, 0.45)` | `rgba(0, 0, 0, 0.48)` | Image overlay controls |
| `skeletonBase` | `#E2E8F0` | `#1F2937` | Skeleton loading base |
| `skeletonHighlight` | `#F8FAFC` | `#374151` | Skeleton shimmer highlight |

### Semantic Token Usage

| Token | Use When |
| --- | --- |
| `background` | Full screen root background |
| `surface` | Large secondary background areas |
| `surfaceElevated` | Navigation bars, sheets, sticky areas |
| `card` | Setting rows, category tiles, neutral cards |
| `border` | Subtle separation |
| `textPrimary` | Primary readable text |
| `textSecondary` | Labels, metadata, secondary hierarchy |
| `textMuted` | Disabled text and less important metadata |
| `primary` | Main action, selected navigation, focus ring |
| `secondary` | Supporting accent, not default call to action |
| `favorite` | Favorite state only |
| `success` | Completed download or saved state |
| `warning` | Recoverable warnings |
| `destructive` | Delete, clear, remove, failure states |
| `overlay` | Controls over wallpaper images |

### Typography Scale

| Token | Size | Line Height | Weight | Use |
| --- | ---: | ---: | ---: | --- |
| `display` | 32 | 40 | 700 | Rare hero or empty-state headline |
| `h1` | 28 | 36 | 700 | Screen title when needed |
| `h2` | 24 | 32 | 700 | Section title or detail title |
| `h3` | 20 | 28 | 600 | Settings section, modal title |
| `bodyLarge` | 18 | 28 | 400 | Detail descriptions |
| `body` | 16 | 24 | 400 | Default text |
| `bodyMedium` | 15 | 22 | 400 | Compact labels and rows |
| `caption` | 13 | 18 | 400 | Metadata and helper text |
| `micro` | 11 | 14 | 500 | Badges and compact labels |

Typography rules:

- Do not scale font size with viewport width.
- Use system fonts for MVP unless a custom font is intentionally introduced.
- Keep letter spacing at `0` except for rare small uppercase labels.
- Prevent text clipping on small Android screens.

### Spacing Scale

| Token | Value | Use |
| --- | ---: | --- |
| `space.0` | 0 | Reset and flush layouts |
| `space.0_5` | 2 | Hairline optical adjustment |
| `space.1` | 4 | Tight icon/text gaps |
| `space.2` | 8 | Small padding and grid internals |
| `space.3` | 12 | Grid gaps and compact card padding |
| `space.4` | 16 | Default screen padding |
| `space.5` | 20 | Medium internal padding |
| `space.6` | 24 | Major vertical rhythm |
| `space.8` | 32 | Section separation |
| `space.10` | 40 | Large screen spacing |
| `space.12` | 48 | Empty states and hero spacing |
| `space.16` | 64 | Rare large separation |

### Border Radius

| Token | Value | Use |
| --- | ---: | --- |
| `radius.xs` | 4 | Tiny badges |
| `radius.sm` | 8 | Chips and compact controls |
| `radius.md` | 12 | Buttons, inputs, setting rows |
| `radius.lg` | 16 | Wallpaper cards and medium panels |
| `radius.xl` | 24 | Large previews and bottom sheets |
| `radius.full` | 999 | Circular buttons and pills |

### Shadows And Elevation

| Token | Android Elevation | Use |
| --- | ---: | --- |
| `elevation.none` | 0 | Default surfaces |
| `elevation.low` | 1 | Subtle toolbar or sticky action bar |
| `elevation.card` | 2 | Light-theme cards only when needed |
| `elevation.modal` | 8 | Bottom sheets and dialogs |

Dark mode should rely on surface contrast instead of heavy shadows.

### Opacity Tokens

| Token | Value | Use |
| --- | ---: | --- |
| `opacity.disabled` | 0.4 | Disabled controls |
| `opacity.pressed` | 0.72 | Pressed visual state |
| `opacity.overlayLight` | 0.45 | Light theme image overlays |
| `opacity.overlayDark` | 0.48 | Dark theme image overlays |
| `opacity.scrim` | 0.6 | Modal and sheet backdrop |
| `opacity.skeleton` | 0.7 | Skeleton surfaces |

### Motion Tokens

| Token | Duration | Use |
| --- | ---: | --- |
| `motion.instant` | 80ms | Icon color and tiny feedback |
| `motion.fast` | 150ms | Press feedback and opacity |
| `motion.normal` | 200ms | Image fade-in and chip selection |
| `motion.slow` | 300ms | Sheet entrance and screen elements |
| `motion.max` | 500ms | Rare hero or celebratory transition |

Motion should clarify state. It should never distract from browsing.

### Z-Index Layers

| Token | Value | Use |
| --- | ---: | --- |
| `z.base` | 0 | Normal content |
| `z.sticky` | 10 | Sticky headers and action bars |
| `z.floating` | 20 | Floating buttons |
| `z.feedback` | 30 | Toasts and snackbars |
| `z.modal` | 40 | Modals and bottom sheets |
| `z.overlay` | 50 | Full-screen overlays |

### Icon Sizes

| Token | Size | Use |
| --- | ---: | --- |
| `icon.xs` | 14 | Metadata and badges |
| `icon.sm` | 18 | Compact row icons |
| `icon.md` | 22 | Default action icons |
| `icon.lg` | 26 | Primary circular controls |
| `icon.xl` | 32 | Empty states and large icons |

### Breakpoints

The primary target is Android phones. Larger layouts should enhance the phone-first experience.

| Token | Width | Behavior |
| --- | ---: | --- |
| `compact` | `<600` | Default phone layout |
| `medium` | `600-839` | Larger cards, optional wider content |
| `expanded` | `840+` | Tablet/foldable enhancements |

### Component Sizing

| Component | Default Size |
| --- | ---: |
| Primary button | 48 height |
| Secondary button | 44 height |
| Icon button touch target | 44 x 44 |
| Search bar | 48 height |
| Chip | 36 height |
| Tab item | 48 height |
| Setting row | 52 height |
| Header | 56 height plus safe area |

## Component Library

All reusable components must be theme-aware, accessible, and token-driven.

### Component Overview

| Component | Purpose | Variants |
| --- | --- | --- |
| `Screen` | Root screen wrapper | fixed, scroll, edge-to-edge |
| `Container` | Width and padding constraint | default, compact, full-bleed |
| `Header` | Screen title and actions | standard, large, overlay |
| `Button` | Text/icon action | primary, secondary, ghost, destructive |
| `IconButton` | Icon-only action | plain, filled, overlay, destructive |
| `SearchBar` | Search input | standard, elevated, compact |
| `WallpaperCard` | Wallpaper feed item | standard, compact, featured |
| `WallpaperGrid` | Virtualized wallpaper layout | feed, search, favorites |
| `CategoryCard` | Category entry | image, tonal, compact |
| `Chip` | Filter/category selection | default, selected, subtle |
| `Badge` | Small status label | neutral, ad, success, warning, favorite |
| `Modal` | Blocking decision/content | alert, confirmation, content |
| `BottomSheet` | Contextual actions | action list, detail, filter |
| `EmptyState` | No-content state | standard, compact |
| `ErrorState` | Recoverable error state | network, permission, generic |
| `LoadingState` | Section or screen loading | full, inline, grid |
| `Skeleton` | Placeholder surfaces | card, text, avatar, grid |
| `Toast` | Temporary feedback | success, info, warning, error |
| `Snackbar` | Actionable feedback | info, undo, retry |

### Component Detail Requirements

| Component | Required Props | Accessibility | Motion And Feedback |
| --- | --- | --- | --- |
| `Screen` | `children`, `scroll`, `safeArea`, `padding`, `background` | Supports screen title through navigation/header | None by default |
| `Container` | `children`, `padding`, `gap`, `maxWidth`, `fullBleed` | Must preserve readable layout | None |
| `Header` | `title`, `subtitle`, `leftAction`, `rightActions`, `transparent` | Action buttons require labels | Optional elevation on scroll |
| `Button` | `label`, `icon`, `variant`, `loading`, `disabled`, `onPress` | Minimum 44 height; announce loading where possible | Press opacity or subtle scale |
| `IconButton` | `icon`, `accessibilityLabel`, `selected`, `variant`, `onPress` | Label required | Pressed surface or opacity |
| `SearchBar` | `value`, `placeholder`, `onChangeText`, `onSubmit`, `onClear` | Clear input label; submit action label | Focus and clear feedback |
| `WallpaperCard` | `wallpaper`, `width`, `height`, `isFavorite`, `onPress` | Card label plus separate favorite label | Scale to 0.98; image fade-in |
| `WallpaperGrid` | `data`, `renderItem`, `keyExtractor`, `refreshing`, `onEndReached` | Avoid noisy grid announcements | Pull-to-refresh only where useful |
| `CategoryCard` | `title`, `coverImage`, `query`, `onPress` | Category name as label | Press feedback |
| `Chip` | `label`, `selected`, `icon`, `onPress` | Selected state not color-only | Immediate selected state |
| `Badge` | `label`, `tone`, `icon` | Read as label only | None |
| `Modal` | `visible`, `title`, `message`, `actions` | Trap focus, restore focus | Fade/scrim under 300ms |
| `BottomSheet` | `visible`, `title`, `snapPoints`, `actions` | Trap focus while open | Slide under 300ms |
| `EmptyState` | `title`, `message`, `icon`, `actionLabel` | Clear action target | Optional subtle entrance |
| `ErrorState` | `title`, `message`, `retryLabel`, `onRetry` | Retry reachable and labeled | Retry loading feedback |
| `LoadingState` | `label`, `layout`, `visible` | Announce loading when appropriate | Skeleton preferred |
| `Skeleton` | `width`, `height`, `radius`, `variant` | Hidden from screen readers when decorative | Shimmer unless reduced motion |
| `Toast` | `message`, `tone`, `duration` | Not sole critical feedback | Slide/fade 2-3 seconds |
| `Snackbar` | `message`, `actionLabel`, `onAction`, `tone` | Action reachable | Slide/fade |

## Layout System

### Page Layouts

| Layout | Use |
| --- | --- |
| Feed layout | Home, category, search results |
| Detail layout | Wallpaper preview and actions |
| Settings layout | Grouped rows and sections |
| Empty layout | Favorites, search empty, offline states |
| Modal layout | Confirmations and blocking messages |

### Safe Area Strategy

- `Screen` applies safe areas by default.
- Detail screens may use edge-to-edge imagery.
- Overlay controls must respect safe area insets.
- Bottom action bars must avoid system navigation areas.

### Navigation Spacing

- Bottom tabs use at least 48 height plus device inset.
- Header content height is 56 plus top inset.
- Header titles should not crowd actions.

### Wallpaper Grid Behavior

| Property | Value |
| --- | --- |
| Columns on phones | 2 |
| Horizontal padding | 16 |
| Column gap | 12 |
| Row gap | 12 |
| Card radius | 16-20 |
| Feed image URL | thumbnail or medium |
| Detail image URL | large or portrait |
| Download image URL | original only when allowed and appropriate |

### Responsive Rules

- Compact screens use the default two-column grid.
- Medium screens may increase card width and content max width.
- Expanded screens may use wider grids only if performance remains smooth.
- Do not scale typography with viewport width.

## Interaction System

### Tap Animations

| Element | Feedback |
| --- | --- |
| Wallpaper card | Scale to `0.98` or opacity change |
| Button | Press opacity or subtle scale |
| Icon button | Pressed surface or opacity |
| Favorite | Color fill plus tiny scale pulse |
| Chip | Immediate selected state |

### Loading Animations

- Feeds use skeleton card grids.
- Detail uses image and metadata skeletons.
- Search keeps the query visible while results load.
- Avoid full-screen spinners when cached data exists.

### Page And Hero Transitions

- Use native stack transitions by default.
- Detail screens should open immediately after tap.
- Hero transitions are allowed later only if they preserve aspect ratio and do not hurt performance.
- Reduced motion should simplify or disable decorative transitions.

### Ripple Behavior

- Android ripple may be used for rows and buttons.
- Image cards should prefer subtle scale or opacity.
- Ripple should not obscure wallpaper imagery.

### Pull-To-Refresh

- Supported on home feed, category feed, and search results.
- Keep cached content visible during refresh.
- Refresh must not duplicate wallpapers.

### Image Loading Animations

| Context | Duration |
| --- | ---: |
| Feed card image | 150-180ms |
| Detail image | 200-220ms |
| Category cover | 150-200ms |

## Accessibility

### Color Contrast

- Primary text must meet WCAG AA where practical.
- Muted text is for secondary information only.
- Error and selected states must not rely on color alone.

### Screen Readers

- Icon-only buttons require meaningful labels.
- Wallpaper actions should be explicit: “Download wallpaper,” “Add to favorites,” and “Remove from favorites.”
- Dense grids should avoid excessive metadata announcements.

### Touch Targets

| Element | Minimum |
| --- | ---: |
| Icon button | 44 x 44 |
| Button | 44 height |
| Chip | 36 visual height, 44 touch area where possible |
| Tab item | 48 height |
| Setting row | 52 height |

### Dynamic Font Sizes

- Text must wrap instead of clipping.
- Buttons must support longer labels.
- Metadata can truncate only when the full value is not critical.

### Reduced Motion

When reduced motion is enabled:

- Disable decorative pulses.
- Simplify hero transitions.
- Reduce shimmer intensity or use static skeletons.
- Keep essential state changes immediate.

### Focus Management

- Modals and sheets trap focus while open.
- Focus returns to the invoking control after dismissal.
- Error retry buttons should be reachable and clearly labeled.

## Extension Rules

Future developers should extend this system by:

- Adding semantic tokens only when a repeated design need exists.
- Adding component variants instead of one-off styles.
- Keeping raw values inside token files only.
- Maintaining light/dark parity.
- Testing new components in loading, empty, error, disabled, and pressed states.
- Checking feed performance before adding visual complexity.

Do not:

- Create duplicate components for light and dark mode.
- Hardcode hex colors in components.
- Add arbitrary spacing values.
- Put feature-specific behavior into shared UI primitives.
- Add animation that distracts from wallpapers or hurts scrolling.

## Implementation Plan

1. Theme tokens
2. Theme provider
3. Typography primitive
4. `Screen`, `Container`, and `Header`
5. `Button` and `IconButton`
6. Empty, error, loading, and skeleton states
7. Toast and snackbar layer
8. Modal and bottom sheet primitives
9. Wallpaper card and grid primitives
10. Category, chip, and badge components
11. Accessibility and reduced-motion audit
12. Performance review on a mid-range Android device

## Quality Checklist

- [ ] Uses semantic tokens only.
- [ ] Supports light and dark mode.
- [ ] Avoids duplicated theme components.
- [ ] Keeps wallpapers visually dominant.
- [ ] Uses stable dimensions for grids and cards.
- [ ] Provides loading, empty, error, and retry states.
- [ ] Meets minimum touch target requirements.
- [ ] Provides labels for icon-only controls.
- [ ] Respects reduced motion.
- [ ] Avoids intrusive ad presentation.
- [ ] Preserves 60 FPS scrolling goals.
- [ ] Does not alter architecture or provider boundaries.
