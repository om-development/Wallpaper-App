export const spacing = {
  0: 0,
  0.5: 2,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
} as const;

export const radius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const motion = {
  instant: 80,
  fast: 150,
  normal: 200,
  slow: 300,
  max: 500,
} as const;

export const typography = {
  fontSize: {
    display: 32,
    h1: 28,
    h2: 24,
    h3: 20,
    bodyLarge: 18,
    body: 16,
    bodyMedium: 15,
    caption: 13,
    micro: 11,
  },
  lineHeight: {
    display: 40,
    h1: 36,
    h2: 32,
    h3: 28,
    bodyLarge: 28,
    body: 24,
    bodyMedium: 22,
    caption: 18,
    micro: 14,
  },
  fontWeight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
} as const;

export type SpacingToken = keyof typeof spacing;
export type RadiusToken = keyof typeof radius;
export type MotionToken = keyof typeof motion;
export type TypographySizeToken = keyof typeof typography.fontSize;
export type TypographyWeightToken = keyof typeof typography.fontWeight;
