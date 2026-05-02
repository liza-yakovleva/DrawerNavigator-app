import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import Paragraph from '../components/Paragraph';
import ScreenLayout from '../components/ScreenLayout';
import Section from '../components/Section';

export default function SettingsScreen() {
  return (
    <ScreenLayout>
      <Text style={styles.title}>Settings</Text>

      <Section title="General">
        <Paragraph>Language, notifications and appearance settings can be configured here.</Paragraph>
      </Section>

      <Section title="Account">
        <Paragraph>This demo does not use real authentication yet. The logout button will be implemented as a separate step.</Paragraph>
      </Section>

      <View style={styles.note}>
        <Paragraph>
          Note: This screen contains placeholder content that demonstrates layout and component structure.
        </Paragraph>
      </View>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 8,
  },
  note: {
    marginTop: 8,
  },
});
