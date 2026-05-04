import React from 'react';

import AppNavigator from './src/navigation/AppNavigator';
import { SessionProvider } from './src/context/SessionContext';
import { UiPreferencesProvider } from './src/context/UiPreferencesContext';

export default function App() {
  return (
    <SessionProvider>
      <UiPreferencesProvider>
        <AppNavigator />
      </UiPreferencesProvider>
    </SessionProvider>
  );
}
