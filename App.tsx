import React from 'react';
import { ApolloProvider } from '@apollo/client/react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { client } from './src/lib/apollo';
import RootNavigator from './src/navigation';
import { ThemeProvider } from './src/theme';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  return (
    <ApolloProvider client={client}>
      <SafeAreaProvider>
        <ThemeProvider>
          <StatusBar style="light" translucent />
          <RootNavigator />
        </ThemeProvider>
      </SafeAreaProvider>
    </ApolloProvider>
  );
}
