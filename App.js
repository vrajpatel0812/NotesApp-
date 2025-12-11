import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Import Screens
import NotesScreen from './screens/NotesScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import UserSettings from './screens/UserSettings';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Notes" component={NotesScreen} />
        <Tab.Screen name="Favorites" component={FavoritesScreen} />
        <Tab.Screen name="Settings" component={UserSettings} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
