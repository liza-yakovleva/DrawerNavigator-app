import React from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { DrawerContentScrollView, DrawerItem, DrawerItemList } from '@react-navigation/drawer';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import DrawerUserHeader from '../components/DrawerUserHeader';
import { useSession } from '../context/SessionContext';
import { theme } from '../theme/theme';

export default function CustomDrawerContent(props) {
  const insets = useSafeAreaInsets();
  const { user, isAuthenticated, logout } = useSession();
  const name = user?.name ?? 'Гість';
  const avatarUri = user?.avatarUri ?? null;
  const subtitle = isAuthenticated ? 'Активний профіль' : 'Гостьовий режим';

  const handleLogout = () => {
    if (!isAuthenticated) return;

    Alert.alert('Вихід', 'Ви справді хочете вийти з акаунту?', [
      { text: 'Скасувати', style: 'cancel' },
      {
        text: 'Вийти',
        style: 'destructive',
        onPress: () => {
          logout();
          props.navigation.closeDrawer();
          props.navigation.navigate('Settings');
        },
      },
    ]);
  };

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={[styles.container, { paddingTop: insets.top }]}>
      <DrawerUserHeader name={name} subtitle={subtitle} avatarUri={avatarUri} />

      <View style={styles.items}>
        <DrawerItemList {...props} />
      </View>

      <View style={styles.footer}>
        <DrawerItem
          label="Вийти"
          onPress={handleLogout}
          disabled={!isAuthenticated}
          inactiveTintColor={isAuthenticated ? theme.colors.surface : theme.colors.mutedText}
          labelStyle={[styles.logoutLabel, isAuthenticated && styles.logoutLabelEnabled]}
          style={[styles.logoutItem, isAuthenticated && styles.logoutItemEnabled]}
        />
      </View>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 0,
    flexGrow: 1,
  },
  items: {
    paddingTop: 10,
  },
  footer: {
    paddingTop: 8,
    marginTop: 'auto',
    paddingBottom: 8,
  },
  logoutItem: {
    marginHorizontal: theme.spacing.sm,
    borderRadius: theme.radius.sm,
  },
  logoutItemEnabled: {
    backgroundColor: theme.colors.danger,
  },
  logoutLabel: {
    fontWeight: '700',
  },
  logoutLabelEnabled: {
    color: theme.colors.surface,
  },
});
