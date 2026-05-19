import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { ProfileStackParamList } from '../types';

import ProfileScreen from '../screens/customer/ProfileScreen';
import MyAnimalsScreen from '../screens/customer/MyAnimalsScreen';
import AddAnimalScreen from '../screens/customer/AddAnimalScreen';
import SettingsScreen from '../screens/common/SettingsScreen';
import NotificationsScreen from '../screens/common/NotificationsScreen';

const Stack = createStackNavigator<ProfileStackParamList>();

const ProfileStackNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
      <Stack.Screen name="MyAnimals" component={MyAnimalsScreen} />
      <Stack.Screen name="AddAnimal" component={AddAnimalScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
    </Stack.Navigator>
  );
};

export default ProfileStackNavigator;