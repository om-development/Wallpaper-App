import { spacing, radius, typography, motion } from './tokens';

export const lightTheme = {
  dark: false,
  colors: {
    background: '#FFFFFF',
    surface: '#F8FAFC',
    surfaceElevated: '#FFFFFF',
    card: '#F1F5F9',
    cardPressed: '#E2E8F0',
    border: '#E5E7EB',
    borderStrong: '#CBD5E1',
    textPrimary: '#0F172A',
    textSecondary: '#475569',
    textMuted: '#94A3B8',
    textInverse: '#FFFFFF',
    primary: '#6366F1',
    primaryPressed: '#4F46E5',
    secondary: '#06B6D4',
    accent: '#8B5CF6',
    success: '#16A34A',
    warning: '#D97706',
    destructive: '#DC2626',
    favorite: '#EC4899',
    overlay: 'rgba(15, 23, 42, 0.45)',
    skeletonBase: '#E2E8F0',
    skeletonHighlight: '#F8FAFC',
  },
  spacing,
  radius,
  typography,
  motion,
} as const;

export type ThemeType = typeof lightTheme;
export type ThemeColors = typeof lightTheme.colors;
export type ThemeColorKey = keyof ThemeColors;
