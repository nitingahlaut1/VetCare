import React from 'react';
import { View, Text, SafeAreaView, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStackParamList } from '../../types';

type LiveTrackingNavigationProp = StackNavigationProp<HomeStackParamList, 'LiveTracking'>;
type LiveTrackingRouteProp = RouteProp<HomeStackParamList, 'LiveTracking'>;

const LiveTrackingScreen: React.FC = () => {
  const navigation = useNavigation<LiveTrackingNavigationProp>();
  const route = useRoute<LiveTrackingRouteProp>();
  const { bookingId } = route.params;

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-6 py-4 border-b border-gray-200 flex-row items-center justify-between">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text className="text-primary-600 text-3xl">←</Text>
        </TouchableOpacity>
        <Text className="text-gray-900 text-xl font-bold">Live Tracking</Text>
        <View className="w-8" />
      </View>

      <View className="flex-1 items-center justify-center bg-gray-100 p-6">
        <Text className="text-gray-500 text-center text-lg mb-4">
          Interactive map is not supported on the web version yet.
        </Text>
        <Text className="text-gray-500 text-center">
          Tracking Booking ID: {bookingId}
        </Text>
      </View>

      <View className="absolute bottom-0 left-0 right-0 bg-white px-6 py-6 rounded-t-3xl shadow-lg">
        <Text className="text-gray-900 text-xl font-bold mb-2">Dr. Sarah Johnson</Text>
        <Text className="text-gray-600 mb-4">Arriving in approximately 10 minutes</Text>
        <View className="bg-green-50 px-4 py-3 rounded-xl">
          <Text className="text-green-700 text-center font-medium">Doctor is on the way! 🚗</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LiveTrackingScreen;
