import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useTheme } from '../theme/useTheme';
import { AppText } from './AppText';
import { AppButton } from './AppButton';

export interface EmptyStateProps {
  title: string;
  description?: string;
  iconName?: keyof typeof Feather.glyphMap;
  actionTitle?: string;
  onActionPress?: () => void;
  style?: ViewStyle;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  iconName = 'image',
  actionTitle,
  onActionPress,
  style,
}) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, style]}>
      <Feather
        name={iconName}
        size={48}
        color={theme.colors.textMuted}
        style={{ marginBottom: theme.spacing[3] }}
      />
      <AppText variant="h3" weight="semibold" color="textPrimary" style={styles.text}>
        {title}
      </AppText>
      {description && (
        <AppText variant="bodyMedium" color="textSecondary" style={[styles.text, { marginTop: theme.spacing[1] }]}>
          {description}
        </AppText>
      )}
      {actionTitle && onActionPress && (
        <AppButton
          title={actionTitle}
          onPress={onActionPress}
          variant="secondary"
          size="compact"
          style={{ marginTop: theme.spacing[4] }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  text: {
    textAlign: 'center',
  },
});

export default EmptyState;
