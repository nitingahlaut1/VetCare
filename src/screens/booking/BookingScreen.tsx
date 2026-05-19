import React, { useState } from 'react';
import { View, Text, ScrollView, SafeAreaView, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStackParamList } from '../../types';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';

type BookingNavigationProp = StackNavigationProp<HomeStackParamList, 'BookingScreen'>;
type BookingRouteProp = RouteProp<HomeStackParamList, 'BookingScreen'>;

const BookingScreen: React.FC = () => {
  const navigation = useNavigation<BookingNavigationProp>();
  const route = useRoute<BookingRouteProp>();
  const { doctorId, type } = route.params;
  const [loading, setLoading] = useState(false);
  const [problemDescription, setProblemDescription] = useState('');

  const handleBooking = async () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert('Booking confirmed!');
      navigation.goBack();
    }, 1500);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1">
        <View className="px-6 pt-6 pb-4 border-b border-gray-200 flex-row items-center">
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text className="text-primary-600 text-3xl mr-4">←</Text>
          </TouchableOpacity>
          <Text className="text-gray-900 text-xl font-bold">Book {type === 'home_visit' ? 'Home Visit' : 'Consultation'}</Text>
        </View>
        <ScrollView className="flex-1 px-6 pt-6">
          <Input label="Problem Description" placeholder="Describe the issue" multiline numberOfLines={4} value={problemDescription} onChangeText={setProblemDescription} />
          <Button title="Confirm Booking" onPress={handleBooking} loading={loading} size="lg" className="mt-4" />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default BookingScreen;