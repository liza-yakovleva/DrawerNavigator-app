import React from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { DrawerContentScrollView, DrawerItem, DrawerItemList } from '@react-navigation/drawer';

import DrawerUserHeader from '../components/DrawerUserHeader';
import { useSession } from '../context/SessionContext';

export default function CustomDrawerContent(props) {
  const { user, isAuthenticated, logout } = useSession();
  const name = user?.name ?? 'Guest';

  const handleLogout = () => {
    if (!isAuthenticated) return;

    Alert.alert('Logout', 'Do you want to log out of the account?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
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
    <DrawerContentScrollView {...props} contentContainerStyle={styles.container}>
      <DrawerUserHeader name={name} />
      <View style={styles.items}>
        <DrawerItemList {...props} />
      </View>

      <View style={styles.footer}>
        <DrawerItem label="Logout" onPress={handleLogout} disabled={!isAuthenticated} />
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
    paddingTop: 8,
  },
  footer: {
    paddingTop: 8,
    marginTop: 'auto',
    paddingBottom: 8,
  },
});
