import React from 'react';
import { Text as RNText, TextStyle, TextProps as RNTextProps } from 'react-native';
import { useTheme } from '../theme/useTheme';
import { TypographySizeToken, TypographyWeightToken } from '../theme/tokens';
import { ThemeColors } from '../theme/lightTheme';

export interface AppTextProps extends RNTextProps {
  variant?: TypographySizeToken;
  weight?: TypographyWeightToken;
  color?: keyof ThemeColors;
  style?: TextStyle | TextStyle[];
}

export const AppText: React.FC<AppTextProps> = ({
  children,
  variant = 'body',
  weight = 'regular',
  color = 'textPrimary',
  style,
  ...props
}) => {
  const { theme } = useTheme();

  const fontSize = theme.typography.fontSize[variant];
  const lineHeight = theme.typography.lineHeight[variant];
  const fontWeight = theme.typography.fontWeight[weight] as TextStyle['fontWeight'];
  const textColor = theme.colors[color] ?? theme.colors.textPrimary;

  return (
    <RNText
      style={[
        {
          fontSize,
          lineHeight,
          fontWeight,
          color: textColor,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
};

export default AppText;
