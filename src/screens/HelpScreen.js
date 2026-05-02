import React from 'react';
import { StyleSheet, Text } from 'react-native';

import Paragraph from '../components/Paragraph';
import ScreenLayout from '../components/ScreenLayout';
import Section from '../components/Section';

export default function HelpScreen() {
  return (
    <ScreenLayout>
      <Text style={styles.title}>Help</Text>

      <Section title="Navigation">
        <Paragraph>Open the drawer menu using the swipe gesture from the left edge, or by using the header menu button (if enabled).</Paragraph>
        <Paragraph>Select a section to navigate to the corresponding screen.</Paragraph>
      </Section>

      <Section title="Troubleshooting">
        <Paragraph>If the app does not start, make sure dependencies are installed and Expo is running.</Paragraph>
        <Paragraph>For Android emulator, ensure a device is available before running the app.</Paragraph>
      </Section>

      <Section title="Contact">
        <Paragraph>This educational project does not include a support channel. Contact the author in the report if needed.</Paragraph>
      </Section>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 8,
  },
});
