import React from 'react';

import Paragraph from '../components/Paragraph';
import ScreenLayout from '../components/ScreenLayout';
import ScreenTitle from '../components/ScreenTitle';
import Section from '../components/Section';

export default function AboutScreen() {
  return (
    <ScreenLayout>
      <ScreenTitle>About</ScreenTitle>

      <Section title="Project">
        <Paragraph>
          DrawerNavigator-app is a React Native (Expo) application created as an academic project for the course "User Interface Development".
        </Paragraph>
      </Section>

      <Section title="Features">
        <Paragraph>Drawer navigation with separate screens for Settings, Help and About.</Paragraph>
        <Paragraph>Modular structure with reusable UI components.</Paragraph>
      </Section>

      <Section title="Notes">
        <Paragraph>The application uses placeholder content where a backend or persistent storage is not required by the assignment.</Paragraph>
      </Section>
    </ScreenLayout>
  );
}
