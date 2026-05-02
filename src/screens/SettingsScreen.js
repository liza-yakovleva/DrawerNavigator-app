import React from 'react';
import { StyleSheet, View } from 'react-native';

import Paragraph from '../components/Paragraph';
import ScreenLayout from '../components/ScreenLayout';
import ScreenTitle from '../components/ScreenTitle';
import Section from '../components/Section';

export default function SettingsScreen() {
  return (
    <ScreenLayout>
      <ScreenTitle>Settings</ScreenTitle>

      <Section title="General">
        <Paragraph>Language, notifications and appearance settings can be configured here.</Paragraph>
      </Section>

      <Section title="Account">
        <Paragraph>This demo does not use real authentication. Logout is available from the drawer menu.</Paragraph>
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
  note: {
    marginTop: 8,
  },
});
