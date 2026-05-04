import React, { useEffect, useMemo, useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, Switch, Text, View } from 'react-native';

import * as ImagePicker from 'expo-image-picker';

import Paragraph from '../components/Paragraph';
import ScreenLayout from '../components/ScreenLayout';
import ScreenTitle from '../components/ScreenTitle';
import Section from '../components/Section';
import Card from '../components/ui/Card';
import Divider from '../components/ui/Divider';
import PrimaryButton from '../components/ui/PrimaryButton';
import Row from '../components/ui/Row';
import TextField from '../components/ui/TextField';
import { useSession } from '../context/SessionContext';
import { useUiPreferences } from '../context/UiPreferencesContext';
import { theme } from '../theme/theme';

export default function SettingsScreen() {
  const { user, isAuthenticated, login, logout, setAvatarUri, resetAvatar, setDisplayName } = useSession();
  const { compactLayout, setCompactLayout } = useUiPreferences();

  const currentName = useMemo(() => String(user?.name ?? 'Студент').trim(), [user]);
  const currentAvatarUri = user?.avatarUri ?? null;
  const [nameDraft, setNameDraft] = useState(currentName);
  const [avatarDraftUri, setAvatarDraftUri] = useState(currentAvatarUri);
  const [savedHint, setSavedHint] = useState(false);

  const [enableTips, setEnableTips] = useState(true);
  const [enableHaptics, setEnableHaptics] = useState(true);

  useEffect(() => {
    setNameDraft(currentName);
    setAvatarDraftUri(currentAvatarUri);
  }, [currentName, currentAvatarUri]);

  const showSaved = () => {
    setSavedHint(true);
    setTimeout(() => setSavedHint(false), 1300);
  };

  const draftName = String(nameDraft ?? '').trim();
  const canSave = Boolean(draftName);
  const isDirty = draftName !== currentName || avatarDraftUri !== currentAvatarUri;

  const saveProfile = () => {
    if (!draftName) return;

    if (!isAuthenticated) {
      login(draftName, avatarDraftUri ?? null);
      showSaved();
      return;
    }

    if (!isDirty) return;

    if (draftName !== currentName) {
      setDisplayName(draftName);
    }

    if (avatarDraftUri !== currentAvatarUri) {
      if (avatarDraftUri) {
        setAvatarUri(avatarDraftUri);
      } else {
        resetAvatar();
      }
    }

    showSaved();
  };

  const pickAvatar = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Доступ до фото', 'Дозвольте доступ до медіатеки, щоб вибрати аватар.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.85,
    });

    if (result.canceled) return;
    const uri = result.assets?.[0]?.uri;
    if (!uri) return;

    setAvatarDraftUri(uri);
  };

  const confirmLogout = () => {
    if (!isAuthenticated) return;
    Alert.alert('Вихід', 'Вийти з профілю?', [
      { text: 'Скасувати', style: 'cancel' },
      { text: 'Вийти', style: 'destructive', onPress: logout },
    ]);
  };

  return (
    <ScreenLayout>
      <ScreenTitle>Налаштування</ScreenTitle>

      <Section title="Профіль">
        <Card>
          <View style={styles.avatarRow}>
            <View style={styles.avatarWrap}>
              <Image
                source={avatarDraftUri ? { uri: avatarDraftUri } : require('../../assets/icon.png')}
                style={styles.avatar}
              />
            </View>

            <View style={styles.avatarMeta}>
              <Text style={styles.avatarTitle}>Аватар у меню</Text>
              <Text style={styles.avatarSubtitle} numberOfLines={2}>
                Можна вибрати фото з галереї. Зміни застосуються після натискання “Зберегти”.
              </Text>

              <View style={styles.avatarActions}>
                <PrimaryButton title="Вибрати фото" onPress={pickAvatar} />
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    setAvatarDraftUri(null);
                  }}
                  style={({ pressed }) => [styles.resetLink, pressed && styles.resetLinkPressed]}>
                  <Text style={styles.resetLinkText}>Скинути на стандартний</Text>
                </Pressable>
              </View>
            </View>
          </View>

          <TextField
            label="Ім'я у меню"
            value={nameDraft}
            onChangeText={setNameDraft}
            placeholder="Наприклад: Ліза"
            helperText={
              isAuthenticated
                ? 'Зміни застосуються після натискання “Зберегти”.'
                : 'Зараз ви в гостьовому режимі — “Зберегти” створить локальний профіль.'
            }
          />

          <View style={styles.actionsRow}>
            <PrimaryButton
              title="Зберегти"
              onPress={saveProfile}
              disabled={!canSave || !isDirty}
            />

            {isAuthenticated ? (
              <View style={styles.secondaryAction}>
                <PrimaryButton title="Вийти" variant="danger" onPress={confirmLogout} />
              </View>
            ) : null}
          </View>

          {savedHint ? (
            <View style={styles.savedHint}>
              <Text style={styles.savedHintText}>Зміни збережено</Text>
            </View>
          ) : null}
        </Card>
      </Section>

      <Section title="Персоналізація">
        <Card>
          <Row
            title="Підказки на екранах"
            subtitle="Короткі пояснення для користувача"
            right={<Switch value={enableTips} onValueChange={setEnableTips} />}
          />
          <Divider style={styles.divider} />
          <Row
            title="Вібровідгук"
            subtitle="Опція для прикладу (збереження не реалізовано)"
            right={<Switch value={enableHaptics} onValueChange={setEnableHaptics} />}
          />
          <Divider style={styles.divider} />
          <Row
            title="Компактний вигляд"
            subtitle="Менші відступи на екранах"
            right={<Switch value={compactLayout} onValueChange={setCompactLayout} />}
          />

          {enableTips ? (
            <View style={styles.tipBox}>
              <Paragraph>
                Порада: меню відкривається свайпом зліва або кнопкою у верхньому хедері.
              </Paragraph>
            </View>
          ) : null}
        </Card>
      </Section>

      <Section title="Про цей екран">
        <Card>
          <Paragraph>
            Це навчальний проєкт без бекенду. На цьому екрані — приклади налаштувань і робота з локальним станом.
          </Paragraph>
        </Card>
      </Section>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  avatarRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.md,
    alignItems: 'flex-start',
  },
  avatarWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
  },
  avatarMeta: {
    flex: 1,
  },
  avatarTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text,
  },
  avatarSubtitle: {
    marginTop: 4,
    fontSize: 13,
    lineHeight: 18,
    color: theme.colors.mutedText,
  },
  avatarActions: {
    marginTop: theme.spacing.sm,
    gap: theme.spacing.xs,
  },
  resetLink: {
    paddingVertical: 8,
  },
  resetLinkPressed: {
    opacity: 0.85,
  },
  resetLinkText: {
    fontSize: 13,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  actionsRow: {
    marginTop: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  secondaryAction: {
    marginTop: theme.spacing.xs,
  },
  divider: {
    marginVertical: theme.spacing.md,
  },
  tipBox: {
    marginTop: theme.spacing.md,
    paddingTop: theme.spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.border,
  },
  savedHint: {
    marginTop: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.background,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  savedHintText: {
    fontSize: 13,
    lineHeight: 18,
    color: theme.colors.mutedText,
    fontWeight: '600',
  },
});
