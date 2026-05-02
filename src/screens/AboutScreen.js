import React from 'react';

import Paragraph from '../components/Paragraph';
import ScreenLayout from '../components/ScreenLayout';
import ScreenTitle from '../components/ScreenTitle';
import Section from '../components/Section';

export default function AboutScreen() {
  return (
    <ScreenLayout>
      <ScreenTitle>Про додаток</ScreenTitle>

      <Section title="Проєкт">
        <Paragraph>
          DrawerNavigator-app — мобільний додаток на React Native (Expo), створений як залікова робота з дисципліни "Розробка інтерфейсів користувача".
        </Paragraph>
      </Section>

      <Section title="Функціонал">
        <Paragraph>Бічне меню (Drawer Navigator) з окремими екранами Налаштування, Допомога, Про додаток.</Paragraph>
        <Paragraph>Модульна структура з перевикористовуваними компонентами.</Paragraph>
      </Section>

      <Section title="Примітки">
        <Paragraph>Додаток використовує базовий демонстраційний контент там, де завдання не вимагає бекенду або збереження даних.</Paragraph>
      </Section>
    </ScreenLayout>
  );
}
