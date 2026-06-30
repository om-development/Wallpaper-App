import React, { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme as RNUseColorScheme } from 'react-native';
import { getJson, setJson } from '../storage/mmkv';
import { lightTheme, ThemeType } from './lightTheme';
import { darkTheme } from './darkTheme';

export type ThemePreference = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: ThemeType;
  themePreference: ThemePreference;
  setThemePreference: (preference: ThemePreference) => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_PREF_KEY = 'theme-preference';

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemColorScheme = RNUseColorScheme();
  const [themePreference, setThemePreferenceState] = useState<ThemePreference>(() => {
    return getJson<ThemePreference>(THEME_PREF_KEY, 'system');
  });

  const [activeTheme, setActiveTheme] = useState<ThemeType>(() => {
    const isSystemDark = systemColorScheme === 'dark';
    if (themePreference === 'system') {
      return isSystemDark ? darkTheme : lightTheme;
    }
    return themePreference === 'dark' ? darkTheme : lightTheme;
  });

  useEffect(() => {
    const isSystemDark = systemColorScheme === 'dark';
    let resolvedTheme: ThemeType;

    if (themePreference === 'system') {
      resolvedTheme = isSystemDark ? darkTheme : lightTheme;
    } else {
      resolvedTheme = themePreference === 'dark' ? darkTheme : lightTheme;
    }

    setActiveTheme(resolvedTheme);
  }, [themePreference, systemColorScheme]);

  const setThemePreference = (preference: ThemePreference) => {
    setThemePreferenceState(preference);
    setJson(THEME_PREF_KEY, preference);
  };

  const isDark = activeTheme.dark;

  return (
    <ThemeContext.Provider value={{ theme: activeTheme, themePreference, setThemePreference, isDark }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
