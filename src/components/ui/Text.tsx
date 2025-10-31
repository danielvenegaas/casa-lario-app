import React from 'react';
import { Text as RNText, TextProps } from 'react-native';
import { Theme } from '../../theme';

type Props = TextProps & {
  weight?: 'regular' | 'medium' | 'bold';
  size?: keyof typeof Theme.fontSizes;
  color?: keyof typeof Theme.colors;
};

export default function Text({
  style,
  weight = 'regular',
  size = 'md',
  color = 'text',
  ...rest
}: Props) {
  const fontFamily =
    weight === 'bold'
      ? Theme.fonts.heading
      : weight === 'medium'
      ? Theme.fonts.medium
      : Theme.fonts.body;

  return (
    <RNText
      {...rest}
      style={[
        {
          fontFamily,
          fontSize: Theme.fontSizes[size],
          color: Theme.colors[color],
        },
        style,
      ]}
    />
  );
}
