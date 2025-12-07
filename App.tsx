import React from 'react';
import { NavigationContainer } from '@react-navigation/native'; // Navigation container
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'; // Bottom tab navigator
// Import your screens
import NotesScreen from './screens/NotesScreen'; // Notes screen
import FavoritesScreen from './screens/FavoritesScreen'; // Favorites screen
import UserSettings from './screens/UserSettings'; // User settings screen
const Tab = createBottomTabNavigator();
const App = () => { // Main App component
 return (
 <NavigationContainer>
 <Tab.Navigator>
 <Tab.Screen
 name="Notes"
 component={NotesScreen}
 options={{ title: 'My Notes' }}
 />
 <Tab.Screen
 name="Favorites"
 component={FavoritesScreen}
 options={{ title: 'Favorites' }}
 />
 <Tab.Screen
 name="Settings"
 component={UserSettings}
 options={{ title: 'Settings' }}
 />
 </Tab.Navigator>
 </NavigationContainer>
 );
};
export default App; 