import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useUiPreferences } from '../context/UiPreferencesContext';
import { theme } from '../theme/theme';

export default function Section({ title, children }) {
  const { density } = useUiPreferences();
  const marginBottom = density === 'compact' ? theme.spacing.sm : theme.spacing.md;
  const titleMarginBottom = density === 'compact' ? theme.spacing.xs : theme.spacing.sm;
  const bodyGap = density === 'compact' ? theme.spacing.xs : theme.spacing.sm;

  return (
    <View style={[styles.container, { marginBottom }]}>
      <Text style={[styles.title, { marginBottom: titleMarginBottom }]}>{title}</Text>
      <View style={[styles.body, { gap: bodyGap }]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
  },
  title: {
    ...theme.typography.sectionTitle,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  body: {
    gap: theme.spacing.sm,
  },
});
