import create from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Global Zustand store for app-wide state.
 * Extend as needed – currently includes a simple `hasSeenOnboarding` flag.
 */
export interface AppState {
  hasSeenOnboarding: boolean;
  setHasSeenOnboarding: (value: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      hasSeenOnboarding: false,
      setHasSeenOnboarding: (value: boolean) => set({ hasSeenOnboarding: value }),
    }),
    { name: 'app-store' }
  )
);
