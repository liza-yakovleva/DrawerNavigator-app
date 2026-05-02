import React from 'react';
import { StyleSheet, Text } from 'react-native';

export default function ScreenTitle({ children }) {
  return <Text style={styles.title}>{children}</Text>;
}

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 8,
  },
});
