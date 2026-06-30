import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useTheme } from '../theme/useTheme';
import { AppText } from './AppText';
import { AppButton } from './AppButton';

export interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  loadingRetry?: boolean;
  style?: ViewStyle;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Something went wrong',
  message = 'Could not load content. Please check your network and try again.',
  onRetry,
  loadingRetry = false,
  style,
}) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, style]}>
      <Feather
        name="alert-circle"
        size={48}
        color={theme.colors.destructive}
        style={{ marginBottom: theme.spacing[3] }}
      />
      <AppText variant="h3" weight="semibold" color="textPrimary" style={styles.text}>
        {title}
      </AppText>
      <AppText variant="bodyMedium" color="textSecondary" style={[styles.text, { marginTop: theme.spacing[1] }]}>
        {message}
      </AppText>
      {onRetry && (
        <AppButton
          title="Try Again"
          onPress={onRetry}
          variant="primary"
          size="compact"
          loading={loadingRetry}
          style={{ marginTop: theme.spacing[4], minWidth: 120 }}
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

export default ErrorState;
