import React from 'react';
import { StyleSheet, Text } from 'react-native';

import { theme } from '../theme/theme';

export default function Paragraph({ children }) {
  return <Text style={styles.text}>{children}</Text>;
}

const styles = StyleSheet.create({
  text: {
    ...theme.typography.body,
    color: theme.colors.text,
  },
});
