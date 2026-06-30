// src/app/AppProviders.tsx

import React from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '../shared/theme/ThemeProvider';
import { queryClient } from './queryClient';
import { bootstrap } from './bootstrap';
import ErrorBoundary from './ErrorBoundary';
import { NavigationContainer } from '@react-navigation/native';
import { RootNavigator } from '../navigation/RootNavigator';

/**
 * Top‑level providers for the application.
 * Wraps theme, react‑query, error handling, and navigation.
 */
export const AppProviders: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  // Perform any async bootstrap work once when the component mounts.
  React.useEffect(() => {
    bootstrap();
  }, []);

  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <ErrorBoundary>
          {/* If children are supplied, render them; otherwise render the root navigator */}
          {children ?? <RootNavigator />}
        </ErrorBoundary>
      </QueryClientProvider>
    </ThemeProvider>
  );
};

export default AppProviders;
