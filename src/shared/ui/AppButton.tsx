import React from 'react';
import { Pressable, StyleSheet, ViewStyle, TextStyle, ActivityIndicator } from 'react-native';
import { useTheme } from '../theme/useTheme';
import { AppText } from './AppText';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive';
export type ButtonSize = 'default' | 'secondary' | 'compact';

export interface AppButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  textStyle?: TextStyle;
}

export const AppButton: React.FC<AppButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'default',
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  style,
  textStyle,
}) => {
  const { theme } = useTheme();

  // Compute dimensions
  let height = 48;
  let borderRadius = theme.radius.md;
  let horizontalPadding = theme.spacing[4];

  if (size === 'secondary') {
    height = 44;
    borderRadius = theme.radius.md;
    horizontalPadding = theme.spacing[4];
  } else if (size === 'compact') {
    height = 36;
    borderRadius = theme.radius.sm;
    horizontalPadding = theme.spacing[3];
  }

  // Compute colors
  let backgroundColor = theme.colors.primary;
  let textColor = theme.colors.textInverse;
  let borderStyle: ViewStyle = {};

  if (variant === 'primary') {
    backgroundColor = disabled ? theme.colors.border : theme.colors.primary;
    textColor = theme.colors.textInverse;
  } else if (variant === 'secondary') {
    backgroundColor = theme.colors.card;
    textColor = theme.colors.textPrimary;
    borderStyle = {
      borderWidth: 1,
      borderColor: theme.colors.border,
    };
  } else if (variant === 'ghost') {
    backgroundColor = 'transparent';
    textColor = theme.colors.textSecondary;
  } else if (variant === 'destructive') {
    backgroundColor = disabled ? theme.colors.border : theme.colors.destructive;
    textColor = theme.colors.textInverse;
  }

  const handlePress = () => {
    if (!disabled && !loading) {
      onPress();
    }
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading }}
      style={({ pressed }) => [
        styles.button,
        {
          height,
          borderRadius,
          backgroundColor,
          paddingHorizontal: horizontalPadding,
          opacity: pressed ? 0.8 : 1,
        },
        borderStyle,
        style as ViewStyle,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} size="small" />
      ) : (
        <>
          {leftIcon && <React.Fragment>{leftIcon}</React.Fragment>}
          <AppText
            variant={size === 'compact' ? 'caption' : 'bodyMedium'}
            weight="medium"
            style={[
              {
                color: textColor,
                textAlign: 'center',
                marginLeft: leftIcon ? theme.spacing[2] : 0,
                marginRight: rightIcon ? theme.spacing[2] : 0,
              },
              textStyle,
            ]}
          >
            {title}
          </AppText>
          {rightIcon && <React.Fragment>{rightIcon}</React.Fragment>}
        </>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default AppButton;
