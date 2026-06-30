import React from 'react';
import { Pressable, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../theme/useTheme';

export interface IconButtonProps {
  icon: React.ReactNode;
  onPress: () => void;
  accessibilityLabel: string;
  disabled?: boolean;
  style?: ViewStyle | ViewStyle[];
  size?: number; // Visual size of background container
  variant?: 'flat' | 'elevated' | 'ghost' | 'overlay';
}

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  onPress,
  accessibilityLabel,
  disabled = false,
  style,
  size = 44,
  variant = 'ghost',
}) => {
  const { theme } = useTheme();

  let backgroundColor = 'transparent';
  let borderStyle: ViewStyle = {};

  if (variant === 'flat') {
    backgroundColor = theme.colors.card;
  } else if (variant === 'elevated') {
    backgroundColor = theme.colors.surfaceElevated;
    borderStyle = {
      borderWidth: 1,
      borderColor: theme.colors.border,
    };
  } else if (variant === 'overlay') {
    backgroundColor = theme.colors.overlay;
  }

  const handlePress = () => {
    if (!disabled) {
      onPress();
    }
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.container,
        {
          width: Math.max(size, 44), // Ensure minimum 44x44 touch target
          height: Math.max(size, 44),
          borderRadius: Math.max(size, 44) / 2,
          backgroundColor: variant === 'ghost' ? 'transparent' : backgroundColor,
          opacity: pressed ? 0.7 : 1,
        },
        borderStyle,
        style as ViewStyle,
      ]}
    >
      {icon}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default IconButton;
