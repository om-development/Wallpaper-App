// src/navigation/MainTabs.tsx

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { MainTabParamList } from './navigationTypes';
import { routes } from './routes';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../shared/theme/useTheme';

const Tab = createBottomTabNavigator<MainTabParamList>();

export const MainTabs: React.FC = () => {
  const { theme } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof MaterialIcons.glyphMap = 'home';
          if (route.name === 'Home') iconName = 'home';
          else if (route.name === 'Explore') iconName = 'search';
          else if (route.name === 'Settings') iconName = 'settings';
          return <MaterialIcons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: { backgroundColor: theme.colors.surface },
      })}
    >
      <Tab.Screen name="Home" component={routes.Home} />
      <Tab.Screen name="Explore" component={routes.Explore} />
      <Tab.Screen name="Settings" component={routes.Settings} />
    </Tab.Navigator>
  );
};

export default MainTabs;
