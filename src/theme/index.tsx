import React, { PropsWithChildren } from 'react';
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import { ActivityIndicator, View } from 'react-native';
import { colors, radii, space, fontSizes } from './tokens';

export const Theme = {
  colors,
  radii,
  space,
  fontSizes,
  fonts: {
    body: 'Inter_400Regular',
    medium: 'Inter_500Medium',
    heading: 'Inter_700Bold',
  },
};

export const ThemeProvider = ({ children }: PropsWithChildren) => {
  const [loaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_700Bold,
  });

  if (!loaded) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator />
      </View>
    );
  }

  return <>{children}</>;
};
