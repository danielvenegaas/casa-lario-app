import React from 'react';
import { Pressable, Text, ViewStyle } from 'react-native';
import { Theme } from '../../theme';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'solid' | 'outline';
  style?: ViewStyle;
};

export default function Button({ title, onPress, variant = 'solid', style }: Props) {
  const base = {
    paddingVertical: 14,
    borderRadius: Theme.radii.md,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    borderWidth: 1,
  };
  const solid = {
    backgroundColor: Theme.colors.primary,
    borderColor: Theme.colors.primary,
  };
  const outline = {
    backgroundColor: 'transparent',
    borderColor: Theme.colors.primary,
  };

  const s = [base, variant === 'solid' ? solid : outline, style];

  return (
    <Pressable onPress={onPress} style={s}>
      <Text
        style={{
          color: variant === 'solid' ? '#fff' : Theme.colors.primary,
          fontFamily: Theme.fonts.medium,
        }}
      >
        {title}
      </Text>
    </Pressable>
  );
}
