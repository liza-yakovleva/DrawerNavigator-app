import React from 'react';
import { StyleSheet, View } from 'react-native';

import { theme } from '../../theme/theme';

export default function Divider({ style }) {
  return <View style={[styles.divider, style]} />;
}

const styles = StyleSheet.create({
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: theme.colors.border,
  },
});
