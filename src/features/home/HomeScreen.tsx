// src/features/home/HomeScreen.tsx
import React from 'react';
import { Screen } from '../../shared/ui/Screen';
import { AppText } from '../../shared/ui/AppText';

export const HomeScreen: React.FC = () => (
  <Screen>
    <AppText variant="headlineMedium" weight="bold">
      Home
    </AppText>
    {/* TODO: Add home UI components */}
  </Screen>
);
