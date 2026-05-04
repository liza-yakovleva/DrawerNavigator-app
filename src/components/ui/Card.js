import React from 'react';
import { StyleSheet, View } from 'react-native';

import { useUiPreferences } from '../../context/UiPreferencesContext';
import { theme } from '../../theme/theme';

export default function Card({ children, style }) {
  const { density } = useUiPreferences();
  const padding = density === 'compact' ? theme.spacing.sm : theme.spacing.md;
  return <View style={[styles.card, { padding }, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
    shadowColor: theme.colors.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
    elevation: 3,
  },
});
