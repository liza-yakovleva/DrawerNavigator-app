import React from 'react';

import Paragraph from '../components/Paragraph';
import ScreenLayout from '../components/ScreenLayout';
import ScreenTitle from '../components/ScreenTitle';
import Section from '../components/Section';

export default function HelpScreen() {
  return (
    <ScreenLayout>
      <ScreenTitle>Допомога</ScreenTitle>

      <Section title="Навігація">
        <Paragraph>Відкрийте бічне меню свайпом з лівого краю екрана.</Paragraph>
        <Paragraph>Оберіть пункт меню для переходу на відповідний екран.</Paragraph>
      </Section>

      <Section title="Проблеми та рішення">
        <Paragraph>Якщо додаток не запускається, перевірте встановлення залежностей та запуск Expo.</Paragraph>
        <Paragraph>Для Android-емулятора переконайтесь, що доступний пристрій перед стартом.</Paragraph>
      </Section>

      <Section title="Контакти">
        <Paragraph>Це навчальний проєкт і він не має служби підтримки. За потреби звертайтесь до автора через звіт.</Paragraph>
      </Section>
    </ScreenLayout>
  );
}
