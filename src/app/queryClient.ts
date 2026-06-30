import { QueryClient } from '@tanstack/react-query';

// Default React Query client configuration
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Retry failed requests up to 2 times
      retry: 2,
      // Cache stale data for 5 minutes
      staleTime: 5 * 60 * 1000,
      // Refetch on window focus (web) disabled for RN
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 1,
    },
  },
});
