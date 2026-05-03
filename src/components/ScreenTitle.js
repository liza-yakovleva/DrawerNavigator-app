import React from 'react';
import { StyleSheet, Text } from 'react-native';

import { theme } from '../theme/theme';

export default function ScreenTitle({ children }) {
  return <Text style={styles.title}>{children}</Text>;
}

const styles = StyleSheet.create({
  title: {
    ...theme.typography.title,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
});
