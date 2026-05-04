import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import Paragraph from '../components/Paragraph';
import ScreenLayout from '../components/ScreenLayout';
import ScreenTitle from '../components/ScreenTitle';
import Section from '../components/Section';
import Card from '../components/ui/Card';
import Divider from '../components/ui/Divider';
import { theme } from '../theme/theme';

function FaqItem({ title, body, open, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.faqItem, pressed && styles.pressed]}>
      <View style={styles.faqHeader}>
        <Text style={styles.faqTitle}>{title}</Text>
        <Text style={styles.faqIcon}>{open ? '−' : '+'}</Text>
      </View>
      {open ? (
        <View style={styles.faqBody}>
          <Paragraph>{body}</Paragraph>
        </View>
      ) : null}
    </Pressable>
  );
}

export default function HelpScreen() {
  const items = useMemo(
    () => [
      {
        id: 'drawer',
        title: 'Як відкрити бічне меню?',
        body: 'Зробіть свайп з лівого краю екрана або натисніть кнопку меню у верхньому хедері. Далі оберіть потрібний екран у списку.',
      },
      {
        id: 'logout',
        title: 'Що робить кнопка “Вийти”?',
        body: 'Вона завершує локальну сесію: у меню буде показано “Гість”, а кнопка виходу стане неактивною. У цьому проєкті немає бекенду та реальної авторизації — стан зберігається локально.',
      },
      {
        id: 'avatar',
        title: 'Як змінити аватар?',
        body: 'Перейдіть у “Налаштування” → “Профіль” і натисніть “Вибрати фото”. Потім натисніть “Зберегти” — аватар зʼявиться у бічному меню.',
      },
      {
        id: 'name',
        title: 'Як змінити імʼя у меню?',
        body: 'У “Налаштуваннях” у полі “Імʼя у меню” введіть потрібний варіант і натисніть “Зберегти”.',
      },
    ],
    []
  );

  const [openId, setOpenId] = useState('drawer');

  return (
    <ScreenLayout>
      <ScreenTitle>Допомога</ScreenTitle>

      <Section title="Швидкий старт">
        <Card>
          <Paragraph>1) Встановіть залежності: npm i</Paragraph>
          <Paragraph>2) Запустіть Metro/Expo: npx expo start</Paragraph>
          <Paragraph>3) Відкрийте в Expo Go (QR) або запустіть на емуляторі.</Paragraph>
          <View style={styles.note}>
            <Text style={styles.noteText}>
              Якщо після встановлення/оновлення залежностей зʼявляються помилки або старий бандл — зробіть чистий старт: npx expo start -c
            </Text>
          </View>
        </Card>
      </Section>

      <Section title="FAQ">
        <Card>
          {items.map((it, idx) => (
            <View key={it.id}>
              <FaqItem
                title={it.title}
                body={it.body}
                open={openId === it.id}
                onPress={() => setOpenId((prev) => (prev === it.id ? null : it.id))}
              />
              {idx !== items.length - 1 ? <Divider /> : null}
            </View>
          ))}
        </Card>
      </Section>

      <Section title="Нотатки для перевірки">
        <Card>
          <Paragraph>• Навігація: Drawer Navigator з трьома екранами.</Paragraph>
          <Paragraph>• Меню: кастомний drawer-хедер (імʼя + аватар) та статус сесії (профіль/гість).</Paragraph>
          <Paragraph>• Вихід: Alert-підтвердження та перехід у гостьовий режим.</Paragraph>
          <Paragraph>• Аватар: вибір з медіатеки через expo-image-picker (iOS: NSPhotoLibraryUsageDescription).</Paragraph>
        </Card>
      </Section>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  faqItem: {
    paddingVertical: theme.spacing.md,
  },
  pressed: {
    opacity: 0.85,
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  faqTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text,
  },
  faqIcon: {
    width: 20,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '800',
    color: theme.colors.mutedText,
  },
  faqBody: {
    marginTop: theme.spacing.sm,
  },
  note: {
    marginTop: theme.spacing.md,
    paddingTop: theme.spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.border,
  },
  noteText: {
    fontSize: 13,
    lineHeight: 18,
    color: theme.colors.mutedText,
  },
});
