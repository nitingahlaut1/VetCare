import React, { useEffect } from 'react';
import { View, Text, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../types';

type SplashScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Splash'>;

const SplashScreen: React.FC = () => {
  const navigation = useNavigation<SplashScreenNavigationProp>();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 bg-primary-600 items-center justify-center">
      <Text className="text-6xl mb-4">🐾</Text>
      <Text className="text-white text-4xl font-bold mb-2">VetCare</Text>
      <Text className="text-white/80 text-lg">Your Pet's Health Partner</Text>
    </View>
  );
};

export default SplashScreen;