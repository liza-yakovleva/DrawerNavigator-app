import React from 'react';
import { StyleSheet, View } from 'react-native';

import Paragraph from '../components/Paragraph';
import ScreenLayout from '../components/ScreenLayout';
import ScreenTitle from '../components/ScreenTitle';
import Section from '../components/Section';

export default function SettingsScreen() {
  return (
    <ScreenLayout>
      <ScreenTitle>Налаштування</ScreenTitle>

      <Section title="General">
        <Paragraph>Тут можна буде налаштовувати мову, сповіщення та вигляд додатку.</Paragraph>
      </Section>

      <Section title="Account">
        <Paragraph>Демонстраційний проєкт без реальної авторизації. Вихід доступний у бічному меню.</Paragraph>
      </Section>

      <View style={styles.note}>
        <Paragraph>
          Примітка: екран містить базовий контент для демонстрації структури компонентів.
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
