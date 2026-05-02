import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

import SettingsScreen from '../screens/SettingsScreen';
import HelpScreen from '../screens/HelpScreen';
import AboutScreen from '../screens/AboutScreen';
import CustomDrawerContent from './CustomDrawerContent';

const Drawer = createDrawerNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        initialRouteName="Settings"
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{
          headerTitleAlign: 'center',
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
