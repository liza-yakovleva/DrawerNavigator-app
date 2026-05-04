import React, { useMemo } from 'react';
import { Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import Paragraph from '../components/Paragraph';
import ScreenLayout from '../components/ScreenLayout';
import ScreenTitle from '../components/ScreenTitle';
import Section from '../components/Section';
import Card from '../components/ui/Card';
import Divider from '../components/ui/Divider';
import Row from '../components/ui/Row';
import { theme } from '../theme/theme';

function LinkRow({ title, url }) {
  return (
    <Pressable onPress={() => Linking.openURL(url)} style={({ pressed }) => [styles.linkRow, pressed && styles.pressed]}>
      <Text style={styles.linkTitle}>{title}</Text>
      <Text style={styles.linkUrl} numberOfLines={1}>
        {url}
      </Text>
    </Pressable>
  );
}

export default function AboutScreen() {
  const env = useMemo(() => {
    return {
      platform: Platform.OS,
      version: String(Platform.Version),
      now: new Date().toLocaleString(),
    };
  }, []);

  return (
    <ScreenLayout>
      <ScreenTitle>Про додаток</ScreenTitle>

      <Section title="Проєкт">
        <Card>
          <Paragraph>
            DrawerNavigator-app — навчальний мобільний застосунок на React Native (Expo). Мета проєкту — реалізувати Drawer Navigator з кастомним бічним меню, профілем користувача (імʼя/аватар) та узгодженим UI (theme + перевикористовувані компоненти).
          </Paragraph>
        </Card>
      </Section>

      <Section title="Що реалізовано">
        <Card>
          <Paragraph>• Drawer-навігація з трьома екранами: Налаштування / Допомога / Про додаток.</Paragraph>
          <Paragraph>• Кастомний drawer-хедер: аватар + імʼя, а також статус сесії (профіль/гість).</Paragraph>
          <Paragraph>• Зміна імені та аватара в налаштуваннях (джерело: медіатека пристрою).</Paragraph>
          <Paragraph>• Вихід із підтвердженням (Alert) та перехід у гостьовий режим.</Paragraph>
          <Paragraph>• Єдина тема оформлення (theme) та базові UI-компоненти (Card/Row/Button/TextField/Divider).</Paragraph>
        </Card>
      </Section>

      <Section title="Технічний стек">
        <Card>
          <Row title="Expo" subtitle="SDK 54" />
          <Divider style={styles.divider} />
          <Row title="React Navigation" subtitle="Drawer Navigator" />
          <Divider style={styles.divider} />
          <Row title="Gesture Handler / Screens" subtitle="Native навігаційна інфраструктура" />
          <Divider style={styles.divider} />
          <Row title="Reanimated + Worklets" subtitle="Для коректної роботи навігації та анімацій" />
        </Card>
      </Section>

      <Section title="Середовище (демо)">
        <Card>
          <Row title="Платформа" subtitle={`${env.platform} (${env.version})`} />
          <Divider style={styles.divider} />
          <Row title="Час на пристрої" subtitle={env.now} />
        </Card>
      </Section>

      <Section title="Корисні посилання">
        <Card>
          <LinkRow title="Expo Docs" url="https://docs.expo.dev/" />
          <Divider />
          <LinkRow title="React Navigation" url="https://reactnavigation.org/" />
          <Divider />
          <LinkRow title="Drawer Navigator" url="https://reactnavigation.org/docs/drawer-navigator" />
        </Card>
        <View style={styles.linksHint}>
          <Text style={styles.linksHintText}>Натисніть на рядок, щоб відкрити у браузері.</Text>
        </View>
      </Section>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  divider: {
    marginVertical: theme.spacing.md,
  },
  linkRow: {
    paddingVertical: theme.spacing.md,
  },
  pressed: {
    opacity: 0.85,
  },
  linkTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text,
  },
  linkUrl: {
    marginTop: 4,
    fontSize: 13,
    lineHeight: 18,
    color: theme.colors.primary,
  },
  linksHint: {
    marginTop: theme.spacing.sm,
    paddingHorizontal: theme.spacing.xs,
  },
  linksHintText: {
    fontSize: 13,
    lineHeight: 18,
    color: theme.colors.mutedText,
  },
});
