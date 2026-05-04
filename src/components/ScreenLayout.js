import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { useUiPreferences } from '../context/UiPreferencesContext';
import { theme } from '../theme/theme';

export default function ScreenLayout({ children, scroll = true }) {
  const { density } = useUiPreferences();
  const padding = density === 'compact' ? theme.spacing.sm : theme.spacing.md;

  if (!scroll) {
    return <View style={[styles.container, { padding }]}>{children}</View>;
  }

  return (
    <ScrollView contentContainerStyle={[styles.container, { padding }]}>
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: theme.colors.background,
  },
});
