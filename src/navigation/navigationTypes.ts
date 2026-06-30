// src/navigation/navigationTypes.ts

/**
 * Navigation type definitions for React Navigation.
 * Adjust as needed for additional screens and parameters.
 */
export type RootStackParamList = {
  MainTabs: undefined;
  // Add modal or detail screens here, e.g.,
  // WallpaperDetail: { id: string };
};

export type MainTabParamList = {
  Home: undefined;
  Explore: undefined;
  Settings: undefined;
};
