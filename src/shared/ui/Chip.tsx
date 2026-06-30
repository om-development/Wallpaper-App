import React from 'react';
import { Pressable, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../theme/useTheme';
import { AppText } from './AppText';

export interface ChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  disabled?: boolean;
  style?: ViewStyle;
}

export const Chip: React.FC<ChipProps> = ({
  label,
  selected,
  onPress,
  disabled = false,
  style,
}) => {
  const { theme } = useTheme();

  const height = 36;
  const borderRadius = theme.radius.sm; // 8 or 10 radius according to spec

  const backgroundColor = selected
    ? theme.colors.primary
    : theme.colors.card;

  const textColor = selected
    ? theme.colors.textInverse
    : theme.colors.textSecondary;

  const borderStyle: ViewStyle = selected
    ? {}
    : {
        borderWidth: 1,
        borderColor: theme.colors.border,
      };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected, disabled }}
      style={({ pressed }) => [
        styles.chip,
        {
          height,
          borderRadius,
          backgroundColor,
          paddingHorizontal: theme.spacing[3],
          opacity: pressed ? 0.8 : 1,
        },
        borderStyle,
        style,
      ]}
    >
      <AppText variant="caption" weight="medium" style={{ color: textColor }}>
        {label}
      </AppText>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Chip;
