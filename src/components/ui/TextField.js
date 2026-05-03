import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { theme } from '../../theme/theme';

export default function TextField({ label, value, onChangeText, placeholder, helperText, autoCapitalize = 'sentences' }) {
  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.mutedText}
        style={styles.input}
        autoCorrect={false}
        autoCapitalize={autoCapitalize}
      />
      {helperText ? <Text style={styles.helper}>{helperText}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.colors.mutedText,
  },
  input: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    paddingVertical: 10,
    paddingHorizontal: 12,
    fontSize: 16,
    color: theme.colors.text,
    backgroundColor: theme.colors.surface,
  },
  helper: {
    fontSize: 13,
    lineHeight: 18,
    color: theme.colors.mutedText,
  },
});
