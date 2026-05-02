import React from 'react';

import Paragraph from '../components/Paragraph';
import ScreenLayout from '../components/ScreenLayout';
import ScreenTitle from '../components/ScreenTitle';
import Section from '../components/Section';

export default function HelpScreen() {
  return (
    <ScreenLayout>
      <ScreenTitle>Help</ScreenTitle>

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
