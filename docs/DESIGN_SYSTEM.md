# Design System

## Design Direction

The Wallpaper App design system exists to make the app feel premium, calm, fast, and visually focused. Wallpapers are the product, so the interface should frame images beautifully without competing with them.

The design language should feel:

- Modern
- Elegant
- Spacious
- Cinematic in dark mode
- Clean and airy in light mode
- Responsive and tactile
- Minimal without feeling empty

Avoid:

- Heavy gradients
- Decorative clutter
- Skeuomorphic effects
- Random spacing values
- Hardcoded colors
- Overly loud ad styling
- Dense material-design overload

## Design Principles

1. Images first: UI should support wallpapers, not overpower them.
2. Calm hierarchy: use typography, spacing, and surfaces instead of visual noise.
3. Consistent rhythm: follow an 8px spacing system with defined exceptions.
4. Token-based styling: every color, radius, shadow, and size comes from tokens.
5. Premium motion: animation should clarify state and feel smooth.
6. Touch confidence: every interactive element must be easy to tap.
7. Theme parity: light and dark modes must be equally complete.
8. Accessibility by default: contrast, labels, focus, and motion must be considered.

## Token Philosophy

Never hardcode raw visual values inside components.

Use semantic tokens:

```ts
colors.background
colors.surface
colors.card
colors.textPrimary
spacing[4]
radius.lg
shadow.card
```

Do not use raw values:

```ts
// Avoid
backgroundColor: '#111827'
marginTop: 17
borderRadius: 19
```

Design tokens make themes consistent, reduce visual drift, and allow future redesigns without rewriting every component.

## Spacing Scale

Use an 8px base spacing system with a small 4px value for tight internal spacing.

| Token | Value | Use |
| --- | ---: | --- |
| `space.0` | 0 | Reset and flush layouts |
| `space.0_5` | 2 | Hairline optical adjustments only |
| `space.1` | 4 | Icon/text gaps, compact metadata gaps |
| `space.2` | 8 | Small component padding, grid gaps |
| `space.3` | 12 | Button horizontal gaps, compact card padding |
| `space.4` | 16 | Default screen padding and section gaps |
| `space.5` | 20 | Medium internal padding when 16 feels tight |
| `space.6` | 24 | Major vertical rhythm, detail screen content gap |
| `space.8` | 32 | Section separation |
| `space.10` | 40 | Large screen spacing |
| `space.12` | 48 | Hero/detail spacing and empty states |
| `space.16` | 64 | Rare large layout separation |

Rules:

- Screen horizontal padding should usually be `16`.
- Grid gaps should usually be `8` or `12`.
- Use `4` only for tight label/icon relationships.
- Avoid one-off values such as 13, 17, 21, or 29.
- Use safe area insets for top and bottom spacing.

## Layout Grid

### Feed Grid

The wallpaper feed should use a masonry-style or balanced two-column grid. If masonry is not implemented in MVP, use a two-column FlashList grid with varied image aspect ratios inside stable card containers.

Recommended mobile grid:

| Property | Value |
| --- | --- |
| Columns | 2 |
| Horizontal screen padding | 16 |
| Column gap | 12 |
| Row gap | 12 |
| Card radius | 16 or 20 |
| Image aspect ratio | Provider ratio, clamped for visual stability |

Card width formula:

```ts
const contentWidth = screenWidth - spacing[4] * 2;
const cardWidth = (contentWidth - spacing[3]) / 2;
```

### Detail Layout

The detail screen should emphasize the wallpaper preview.

Recommended layout:

- Full-width image preview at top.
- Minimal overlay controls for back/favorite/share when needed.
- Metadata below image.
- Primary actions near bottom or in a sticky action bar.
- Download action should be the clearest call to action.

### Settings Layout

Settings should be calm and practical:

- Group related rows into sections.
- Use compact rows with clear labels.
- Avoid card-inside-card designs.
- Show only necessary descriptions.

## Typography

Use a modern readable sans-serif. System fonts are acceptable for MVP because they are performant and native. If a custom font is introduced later, it must be tested for startup cost and Android rendering quality.

Recommended font strategy:

| Platform | Font |
| --- | --- |
| Android | System default or Inter if bundled intentionally |
| iOS future | System default or Inter |

### Type Scale

| Token | Size | Line Height | Weight | Use |
| --- | ---: | ---: | --- | --- |
| `text.display` | 32 | 40 | 700 | Rare hero or empty-state headline |
| `text.h1` | 28 | 36 | 700 | Screen-level title when needed |
| `text.h2` | 24 | 32 | 700 | Section title or detail title |
| `text.h3` | 20 | 28 | 600 | Settings section, modal title |
| `text.bodyLarge` | 18 | 28 | 400 | Detail descriptions, readable content |
| `text.body` | 16 | 24 | 400 | Default text |
| `text.bodyMedium` | 15 | 22 | 400 | Compact labels and row text |
| `text.caption` | 13 | 18 | 400 | Metadata, attribution, helper text |
| `text.micro` | 11 | 14 | 500 | Badges and compact labels |

Rules:

- Do not scale font size based on viewport width.
- Letter spacing should be `0` unless a specific small uppercase label needs slight positive spacing.
- Wallpaper titles may use `h2` or `h3`, depending on image prominence.
- Metadata should use caption sizes and muted color.
- Buttons should use 15 or 16 with medium weight.

## Font Weights

| Token | Weight | Use |
| --- | ---: | --- |
| `regular` | 400 | Body copy and metadata |
| `medium` | 500 | Buttons, tabs, input labels |
| `semibold` | 600 | Card labels, section titles |
| `bold` | 700 | Screen titles and strong hierarchy |

Avoid using too many weights on a single screen.

## Border Radius

| Token | Value | Use |
| --- | ---: | --- |
| `radius.xs` | 4 | Tiny badges, image skeleton inner details |
| `radius.sm` | 8 | Chips, small controls |
| `radius.md` | 12 | Buttons, inputs, setting rows |
| `radius.lg` | 16 | Wallpaper cards, medium panels |
| `radius.xl` | 24 | Large image containers, bottom sheets |
| `radius.full` | 999 | Circular buttons and pills |

Wallpaper cards should usually use `16` or `20`. Buttons should generally use `12` or full radius depending on style.

## Elevation And Shadows

Use shadows sparingly. Wallpapers already contain visual complexity, so heavy shadows can make the app feel noisy.

### Elevation Tokens

| Token | Android Elevation | Use |
| --- | ---: | --- |
| `elevation.none` | 0 | Default surfaces |
| `elevation.low` | 1 | Subtle toolbar or sticky action bar |
| `elevation.card` | 2 | Cards on light theme only if needed |
| `elevation.modal` | 8 | Bottom sheets and dialogs |

### Shadow Tokens

| Token | Light Theme | Dark Theme | Use |
| --- | --- | --- | --- |
| `shadow.none` | none | none | Most components |
| `shadow.soft` | low opacity black | none or very subtle | Floating buttons, light theme cards |
| `shadow.overlay` | medium opacity black | black overlay | Detail controls over images |

Dark theme should rely more on surface contrast than shadows.

## Icon System

Use a consistent icon family. Expo vector icons or Lucide React Native are both acceptable, but choose one and use it consistently.

Recommended icon sizing:

| Token | Size | Use |
| --- | ---: | --- |
| `icon.xs` | 14 | Metadata and tiny badges |
| `icon.sm` | 18 | Compact row icons |
| `icon.md` | 22 | Default action icons |
| `icon.lg` | 26 | Primary circular controls |
| `icon.xl` | 32 | Empty states and larger feature icons |

Rules:

- Icon-only buttons need accessible labels.
- Icons should use semantic colors.
- Avoid mixing filled and outline icons randomly.
- Favorite may use a filled heart when active and outline when inactive.

## Component Sizing

### Touch Targets

Minimum touch target size:

| Component | Minimum |
| --- | ---: |
| Icon button | 44 x 44 |
| Text button | 44 height |
| Tab item | 48 height |
| Setting row | 52 height |
| Chip | 36 height |
| Primary button | 48 height |

Use visual size and touch area separately when necessary.

### Buttons

| Variant | Height | Radius | Use |
| --- | ---: | ---: | --- |
| Primary | 48 | 14 or full | Download, set wallpaper |
| Secondary | 44 | 12 | Less prominent actions |
| Ghost | 44 | full | Overlay icon controls |
| Destructive | 48 | 14 | Remove, clear, delete actions |
| Compact | 36 | 10 | Small filters or chips |

Button rules:

- Primary button should be visually stable and easy to tap.
- Use loading state for async actions.
- Disable repeated taps during download.
- Do not place two equally strong primary actions next to each other.
- Use icons for common actions such as download, heart, search, settings, back, and share.

## Color System

The color system uses semantic tokens. Brand colors stay consistent across themes, while surfaces and text adapt.

### Brand Palette

| Token | Suggested Value | Role |
| --- | --- | --- |
| `brand.indigo` | `#6366F1` | Primary brand and active states |
| `brand.cyan` | `#06B6D4` | Secondary accent and highlights |
| `brand.pink` | `#EC4899` | Favorite and expressive accent |
| `brand.green` | `#22C55E` | Success |
| `brand.amber` | `#F59E0B` | Warning |
| `brand.red` | `#EF4444` | Destructive |

These values should live in token files only. Components should use semantic aliases, not brand palette names directly unless building the theme itself.

## Light Theme

The light theme should feel clean, premium, and spacious.

### Light Semantic Tokens

| Token | Suggested Value | Use |
| --- | --- | --- |
| `background` | `#FFFFFF` | Main app background |
| `surface` | `#F8FAFC` | Secondary screen sections |
| `surfaceElevated` | `#FFFFFF` | Toolbars, sheets, floating panels |
| `card` | `#F1F5F9` | Neutral cards and setting rows |
| `cardPressed` | `#E2E8F0` | Pressed card state |
| `border` | `#E5E7EB` | Default borders and dividers |
| `borderStrong` | `#CBD5E1` | Inputs, selected boundaries |
| `textPrimary` | `#0F172A` | Primary readable text |
| `textSecondary` | `#475569` | Secondary labels and metadata |
| `textMuted` | `#94A3B8` | Disabled text and subtle metadata |
| `textInverse` | `#FFFFFF` | Text over dark overlays |
| `primary` | `#6366F1` | Main action and selected nav |
| `primaryPressed` | `#4F46E5` | Pressed primary action |
| `secondary` | `#06B6D4` | Secondary accent |
| `accent` | `#8B5CF6` | Rare accent highlight |
| `success` | `#16A34A` | Success states |
| `warning` | `#D97706` | Warning states |
| `destructive` | `#DC2626` | Destructive actions |
| `favorite` | `#EC4899` | Favorite state |
| `overlay` | `rgba(15, 23, 42, 0.45)` | Image overlay controls |
| `skeletonBase` | `#E2E8F0` | Skeleton loading base |
| `skeletonHighlight` | `#F8FAFC` | Skeleton shimmer highlight |

## Dark Theme

The dark theme should feel premium, cinematic, and AMOLED friendly.

### Dark Semantic Tokens

| Token | Suggested Value | Use |
| --- | --- | --- |
| `background` | `#050505` | Main AMOLED-friendly background |
| `surface` | `#0B0D10` | Secondary screen sections |
| `surfaceElevated` | `#15181D` | Toolbars, sheets, floating panels |
| `card` | `#111418` | Cards and setting rows |
| `cardPressed` | `#1B2027` | Pressed card state |
| `border` | `#242A33` | Default borders and dividers |
| `borderStrong` | `#374151` | Inputs, selected boundaries |
| `textPrimary` | `#F8FAFC` | Primary readable text |
| `textSecondary` | `#CBD5E1` | Secondary labels and metadata |
| `textMuted` | `#64748B` | Disabled text and subtle metadata |
| `textInverse` | `#020617` | Text over light surfaces if needed |
| `primary` | `#818CF8` | Main action and selected nav |
| `primaryPressed` | `#6366F1` | Pressed primary action |
| `secondary` | `#22D3EE` | Secondary accent |
| `accent` | `#A78BFA` | Rare accent highlight |
| `success` | `#22C55E` | Success states |
| `warning` | `#F59E0B` | Warning states |
| `destructive` | `#F43F5E` | Destructive actions |
| `favorite` | `#F472B6` | Favorite state |
| `overlay` | `rgba(0, 0, 0, 0.48)` | Image overlay controls |
| `skeletonBase` | `#1F2937` | Skeleton loading base |
| `skeletonHighlight` | `#374151` | Skeleton shimmer highlight |

## Token Usage Rules

| Token | Use When |
| --- | --- |
| `background` | Full screen root background |
| `surface` | Large secondary background areas |
| `surfaceElevated` | Navigation bars, sheets, overlays, sticky areas |
| `card` | Settings rows, category tiles, neutral cards |
| `border` | Subtle separation |
| `textPrimary` | Main readable text |
| `textSecondary` | Labels, metadata, secondary hierarchy |
| `textMuted` | Disabled, timestamps, less important metadata |
| `primary` | Main action, selected navigation, focus ring |
| `secondary` | Supporting accent, not default CTA |
| `favorite` | Favorite state only |
| `success` | Completed download, saved state |
| `warning` | Recoverable warnings |
| `destructive` | Delete, clear, remove, failure states |
| `overlay` | Controls over wallpaper images |

Never use `destructive` for generic errors that are not user-destructive. Use it for failed states and destructive actions.

## NativeWind Theme Mapping

NativeWind can map tokens into class names through theme configuration. Keep semantic token names readable.

Example concept:

```ts
// tailwind.config.ts
export default {
  theme: {
    extend: {
      colors: {
        background: 'var(--color-background)',
        surface: 'var(--color-surface)',
        primary: 'var(--color-primary)',
      },
      spacing: {
        1: 4,
        2: 8,
        3: 12,
        4: 16,
      },
      borderRadius: {
        md: 12,
        lg: 16,
        xl: 24,
      },
    },
  },
};
```

If runtime theme values are easier with React Native styles, use a small `useTheme()` helper and keep class usage for layout.

## Wallpaper Cards

Wallpaper cards are the most important reusable component.

### Card Anatomy

```text
WallpaperCard
  Pressable container
  Expo Image
  Optional gradient/overlay only when text appears on image
  Favorite button overlay
  Optional provider/photographer metadata
  Skeleton state
```

### Card Rules

- Images should fill the card and use `contentFit="cover"`.
- Use Expo Image transitions around 150ms to 200ms.
- Use stable width and height to avoid layout shift.
- Do not show too much text on feed cards.
- Favorite button should be accessible and easy to tap.
- Pressed state should use subtle scale or opacity.
- Native ad cards should match card dimensions closely but remain identifiable as ads.

### Recommended Card Styling

| Property | Value |
| --- | --- |
| Radius | `radius.lg` |
| Overflow | hidden |
| Background | `colors.card` |
| Press scale | 0.98 |
| Image transition | 180ms |
| Skeleton radius | same as card |
| Favorite button | 36 to 40 visual, 44 touch target |

## Navigation Behavior

### Bottom Tabs

Tabs should be minimal and predictable.

Recommended tabs:

- Home
- Categories
- Search
- Favorites
- Settings

Rules:

- Use icons plus optional labels.
- Active tab uses `primary`.
- Inactive tab uses `textMuted`.
- Keep tab bar surface slightly elevated.
- Hide or reduce tab bar only where it improves wallpaper detail immersion.

### Headers

Headers should be quiet.

- Prefer transparent or background-matching headers.
- Use screen titles only when helpful.
- Use icon buttons for back/search/settings actions.
- Avoid large header blocks that compete with wallpapers.

### Detail Screen Controls

Detail controls over images should use overlay tokens:

- Circular icon buttons
- Back button top-left
- Favorite top-right
- Share optional
- Download primary action lower on screen or sticky bottom

## Animation System

Motion should improve usability and perceived performance.

### Duration Tokens

| Token | Duration | Use |
| --- | ---: | --- |
| `motion.instant` | 80ms | Tiny feedback, icon color change |
| `motion.fast` | 150ms | Press feedback, opacity changes |
| `motion.normal` | 200ms | Image fade-in, chip selection |
| `motion.slow` | 300ms | Screen element entrance, bottom sheet |
| `motion.max` | 500ms | Rare celebratory or hero transition maximum |

### Easing

Use natural easing:

| Token | Use |
| --- | --- |
| `ease.out` | Most entrances and fades |
| `ease.inOut` | Toggle and tab transitions |
| `ease.spring` | Small tactile press or favorite bounce |

### Motion Rules

- Use Reanimated for interaction-sensitive animations.
- Keep animation subtle and short.
- Avoid looping animation except skeleton loading.
- Respect reduced motion settings when possible.
- Do not animate large image grids in a way that hurts scrolling.

## Interaction Feedback

Every interactive element should visibly respond.

| Interaction | Feedback |
| --- | --- |
| Card press | Slight scale to 0.98 or opacity change |
| Favorite toggle | Icon color fill plus tiny scale pulse |
| Download tap | Loading state, disabled duplicate taps |
| Download success | Success toast or compact animation |
| Search submit | Loading state in results area |
| Category selection | Active chip/card state |
| Theme switch | Immediate theme change with persisted setting |
| Error retry | Button loading state and calm message |

## Loading States

Use skeletons instead of spinners for feeds.

Feed loading:

- Show skeleton cards matching grid shape.
- Use theme skeleton tokens.
- Avoid full-screen spinner after first load if cached data exists.

Detail loading:

- Show image skeleton and minimal metadata skeleton.

Search loading:

- Keep query visible.
- Show skeleton results.

## Empty States

Empty states should be useful but not verbose.

Examples:

| Area | Empty State |
| --- | --- |
| Favorites | "No favorites yet" plus subtle hint to tap heart icons |
| Search | "No wallpapers found" plus try another search |
| Category | "Nothing here right now" plus retry |
| Offline fresh load | "You are offline" plus retry |

Empty states should use `textPrimary`, `textSecondary`, and one simple icon. Avoid large illustrations unless they are carefully designed.

## Accessibility Rules

Minimum requirements:

- All icon-only buttons must have accessibility labels.
- Touch targets must be at least 44 x 44.
- Text contrast must meet WCAG AA where practical.
- Do not rely on color alone to communicate errors or selection.
- Use semantic roles for buttons, tabs, switches, and links.
- Support dynamic text within reasonable layout constraints.
- Avoid text clipping in buttons and cards.
- Respect reduced motion when available.
- Provide meaningful labels for wallpaper actions: "Download wallpaper", "Add to favorites", "Remove from favorites".

Wallpaper images can have accessible labels based on title or photographer when useful, but avoid overly noisy labels in dense grids.

## Component Inventory

### Shared UI Components

| Component | Purpose |
| --- | --- |
| `AppText` | Theme-aware typography wrapper |
| `AppButton` | Primary, secondary, ghost, destructive buttons |
| `IconButton` | Accessible icon-only actions |
| `Screen` | Safe area and background wrapper |
| `Surface` | Theme-aware surface container |
| `Skeleton` | Loading placeholders |
| `Toast` | Temporary feedback |
| `EmptyState` | Consistent empty screens |
| `ErrorState` | Retryable error UI |
| `BottomSheet` | Future modal actions |
| `Chip` | Category and filter selection |
| `SearchInput` | Search entry field |

### Feature Components

| Component | Feature | Purpose |
| --- | --- | --- |
| `WallpaperCard` | wallpapers | Feed grid item |
| `WallpaperGrid` | wallpapers | FlashList wrapper |
| `WallpaperDetailHero` | wallpapers | Detail image preview |
| `DownloadButton` | downloads | Async download action |
| `FavoriteButton` | favorites | Toggle favorite state |
| `CategoryCard` | categories | Category entry |
| `NativeAdCard` | ads | Feed ad unit |
| `ThemeToggle` | settings | Theme preference |

## Form And Input Styling

Search is the main input experience.

Search input rules:

- Height: 48
- Radius: 16 or full
- Background: `surfaceElevated` or `card`
- Icon: search icon at left
- Text: `textPrimary`
- Placeholder: `textMuted`
- Clear button appears when text exists
- Submit from keyboard should run search
- Debounce suggestions only if provider quota allows it

## Toasts And Feedback

Toasts should be short and useful.

Examples:

- "Wallpaper saved"
- "Added to favorites"
- "Removed from favorites"
- "Download failed. Try again."

Toast rules:

- Keep visible around 2 to 3 seconds.
- Do not stack many toasts.
- Use success color only for successful completion.
- Avoid blocking the screen.

## Ad Visual Rules

Ads must integrate respectfully.

Native ad card rules:

- Match grid rhythm and radius.
- Clearly label as "Ad".
- Use theme surfaces and typography.
- Do not mimic wallpaper actions deceptively.
- Do not place ads as first feed item.
- Insert roughly every 12 to 20 wallpapers.

Interstitial rules:

- Only after successful download.
- At most once per user per day.
- Never before download.
- Never during scroll.

Banner rules:

- Optional only.
- Must not cover content or primary actions.
- Should be disabled if it harms UX metrics.

## Example Theme Object

```ts
export const lightTheme = {
  colors: {
    background: '#FFFFFF',
    surface: '#F8FAFC',
    surfaceElevated: '#FFFFFF',
    card: '#F1F5F9',
    cardPressed: '#E2E8F0',
    border: '#E5E7EB',
    textPrimary: '#0F172A',
    textSecondary: '#475569',
    textMuted: '#94A3B8',
    primary: '#6366F1',
    secondary: '#06B6D4',
    favorite: '#EC4899',
    success: '#16A34A',
    warning: '#D97706',
    destructive: '#DC2626',
  },
  spacing,
  radius,
  typography,
  motion,
};
```

Raw values should only appear in theme files and token definitions.

## Design QA Checklist

Before accepting a screen:

- [ ] Works in light and dark mode.
- [ ] Uses semantic tokens, not raw colors.
- [ ] Follows spacing scale.
- [ ] Text does not clip on small Android screens.
- [ ] Touch targets are at least 44 x 44.
- [ ] Loading, empty, and error states exist.
- [ ] Feed/card dimensions are stable.
- [ ] Wallpaper images remain the visual focus.
- [ ] Ads are clearly labeled and non-disruptive.
- [ ] Animations are subtle and below 500ms.
- [ ] Reduced motion has been considered.
- [ ] Screen feels premium rather than cluttered.
