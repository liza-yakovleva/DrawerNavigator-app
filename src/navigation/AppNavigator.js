import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

import SettingsScreen from '../screens/SettingsScreen';
import HelpScreen from '../screens/HelpScreen';
import AboutScreen from '../screens/AboutScreen';
import CustomDrawerContent from './CustomDrawerContent';
import { theme } from '../theme/theme';

const Drawer = createDrawerNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        initialRouteName="Settings"
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{
          headerTitleAlign: 'center',
          headerStyle: { backgroundColor: theme.colors.surface },
          headerTitleStyle: { color: theme.colors.text, fontWeight: '700' },
          headerTintColor: theme.colors.primary,
          sceneContainerStyle: { backgroundColor: theme.colors.background },
          drawerStyle: { backgroundColor: theme.colors.surface },
          drawerActiveTintColor: theme.colors.primary,
          drawerInactiveTintColor: theme.colors.mutedText,
          drawerActiveBackgroundColor: theme.colors.background,
          drawerItemStyle: { borderRadius: theme.radius.sm, marginHorizontal: theme.spacing.sm },
          drawerLabelStyle: { fontSize: 15 },
        }}>
        <Drawer.Screen
          name="Settings"
          component={SettingsScreen}
          options={{
            title: 'Налаштування',
            drawerLabel: 'Налаштування',
          }}
        />
        <Drawer.Screen
          name="Help"
          component={HelpScreen}
          options={{
            title: 'Допомога',
            drawerLabel: 'Допомога',
          }}
        />
        <Drawer.Screen
          name="About"
          component={AboutScreen}
          options={{
            title: 'Про додаток',
            drawerLabel: 'Про додаток',
          }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
