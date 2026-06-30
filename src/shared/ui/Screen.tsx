import React from 'react';
import { View, StyleSheet, ViewStyle, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../theme/useTheme';

export interface ScreenProps {
  children: React.ReactNode;
  style?: ViewStyle;
  safeAreaTop?: boolean;
  safeAreaBottom?: boolean;
}

export const Screen: React.FC<ScreenProps> = ({
  children,
  style,
  safeAreaTop = true,
  safeAreaBottom = true,
}) => {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.background,
          paddingTop: safeAreaTop ? insets.top : 0,
          paddingBottom: safeAreaBottom ? insets.bottom : 0,
        },
        style,
      ]}
    >
      <StatusBar
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
export default Screen;
