import React, { useEffect } from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withDelay,
  runOnJS,
} from 'react-native-reanimated';
import { useTheme } from '../theme/useTheme';
import { AppText } from './AppText';

export interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  visible: boolean;
  onDismiss?: () => void;
  durationMs?: number;
  style?: ViewStyle;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  type = 'info',
  visible,
  onDismiss,
  durationMs = 3000,
  style,
}) => {
  const { theme } = useTheme();
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);

  useEffect(() => {
    if (visible) {
      opacity.value = withTiming(1, { duration: theme.motion.fast });
      translateY.value = withTiming(0, { duration: theme.motion.fast });

      if (durationMs > 0 && onDismiss) {
        opacity.value = withSequence(
          withDelay(durationMs, withTiming(0, { duration: theme.motion.normal }, (finished) => {
            if (finished) {
              runOnJS(onDismiss)();
            }
          }))
        );
        translateY.value = withSequence(
          withDelay(durationMs, withTiming(20, { duration: theme.motion.normal }))
        );
      }
    } else {
      opacity.value = withTiming(0, { duration: theme.motion.fast });
      translateY.value = withTiming(20, { duration: theme.motion.fast });
    }
  }, [visible, durationMs, onDismiss, opacity, translateY, theme.motion]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{ translateY: translateY.value }],
    };
  });

  let backgroundColor = theme.colors.surfaceElevated;
  let textColor = theme.colors.textPrimary;

  if (type === 'success') {
    backgroundColor = theme.colors.success;
    textColor = theme.colors.textInverse;
  } else if (type === 'error') {
    backgroundColor = theme.colors.destructive;
    textColor = theme.colors.textInverse;
  }

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor,
          borderRadius: theme.radius.full,
          paddingHorizontal: theme.spacing[4],
          paddingVertical: theme.spacing[3],
        },
        animatedStyle,
        style,
      ]}
      pointerEvents="none"
    >
      <AppText variant="bodyMedium" weight="medium" style={{ color: textColor }}>
        {message}
      </AppText>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
    zIndex: 1000,
  },
});

export default Toast;
