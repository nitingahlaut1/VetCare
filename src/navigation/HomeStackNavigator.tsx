import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { HomeStackParamList } from '../types';

import HomeScreen from '../screens/customer/HomeScreen';
import DoctorDetailsScreen from '../screens/doctor/DoctorDetailsScreen';
import ChatScreen from '../screens/chat/ChatScreen';
import LiveTrackingScreen from '../screens/booking/LiveTrackingScreen';
import FeedbackScreen from '../screens/customer/FeedbackScreen';
import BookingScreen from '../screens/booking/BookingScreen';

const Stack = createStackNavigator<HomeStackParamList>();

const HomeStackNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen name="DoctorDetails" component={DoctorDetailsScreen} />
      <Stack.Screen name="ChatScreen" component={ChatScreen} />
      <Stack.Screen name="BookingScreen" component={BookingScreen} />
      <Stack.Screen name="LiveTracking" component={LiveTrackingScreen} />
      <Stack.Screen name="FeedbackScreen" component={FeedbackScreen} />
    </Stack.Navigator>
  );
};

export default HomeStackNavigator;