import React from 'react';
import { View, StyleSheet, ViewStyle, ViewProps } from 'react-native';
import { useTheme } from '../theme/useTheme';
import { ThemeColors } from '../theme/lightTheme';

export interface SurfaceProps extends ViewProps {
  variant?: 'background' | 'surface' | 'surfaceElevated' | 'card';
  borderRadius?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'none';
  border?: boolean;
  padding?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8;
  style?: ViewStyle | ViewStyle[];
}

export const Surface: React.FC<SurfaceProps> = ({
  children,
  variant = 'surface',
  borderRadius = 'none',
  border = false,
  padding = 0,
  style,
  ...props
}) => {
  const { theme } = useTheme();

  const backgroundColor = theme.colors[variant];
  const borderRad = borderRadius !== 'none' ? theme.radius[borderRadius] : 0;
  const paddingVal = theme.spacing[padding];

  return (
    <View
      style={[
        {
          backgroundColor,
          borderRadius: borderRad,
          padding: paddingVal,
        },
        border && {
          borderWidth: 1,
          borderColor: theme.colors.border,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
};

export default Surface;
