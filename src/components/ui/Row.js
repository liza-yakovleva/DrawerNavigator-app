import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useUiPreferences } from '../../context/UiPreferencesContext';
import { theme } from '../../theme/theme';

export default function Row({ title, subtitle, right, style }) {
  const { density } = useUiPreferences();
  const paddingVertical = density === 'compact' ? theme.spacing.xs : theme.spacing.sm;

  return (
    <View style={[styles.container, { paddingVertical }, style]}>
      <View style={styles.left}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {right ? <View style={styles.right}>{right}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  left: {
    flex: 1,
  },
  right: {
    alignItems: 'flex-end',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
  },
  subtitle: {
    marginTop: 2,
    fontSize: 13,
    lineHeight: 18,
    color: theme.colors.mutedText,
  },
});
