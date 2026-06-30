// src/navigation/routes.ts

/**
 * Centralized route-to-component mapping.
 * For now components are placeholders that will be created later.
 */
export const routes = {
  Home: () => import('../features/home/HomeScreen'),
  Explore: () => import('../features/explore/ExploreScreen'),
  Settings: () => import('../features/settings/SettingsScreen'),
};
