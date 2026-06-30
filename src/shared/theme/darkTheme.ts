import { spacing, radius, typography, motion } from './tokens';
import { ThemeType } from './lightTheme';

export const darkTheme: ThemeType = {
  dark: true,
  colors: {
    background: '#050505',
    surface: '#0B0D10',
    surfaceElevated: '#15181D',
    card: '#111418',
    cardPressed: '#1B2027',
    border: '#242A33',
    borderStrong: '#374151',
    textPrimary: '#F8FAFC',
    textSecondary: '#CBD5E1',
    textMuted: '#64748B',
    textInverse: '#020617',
    primary: '#818CF8',
    primaryPressed: '#6366F1',
    secondary: '#22D3EE',
    accent: '#A78BFA',
    success: '#22C55E',
    warning: '#F59E0B',
    destructive: '#F43F5E',
    favorite: '#F472B6',
    overlay: 'rgba(0, 0, 0, 0.48)',
    skeletonBase: '#1F2937',
    skeletonHighlight: '#374151',
  },
  spacing,
  radius,
  typography,
  motion,
} as const;
