import React, { useRef, useState } from 'react';
import { View, Text, FlatList, Dimensions, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../types';
import { Button } from '../../components/common/Button';

type OnboardingNavigationProp = StackNavigationProp<RootStackParamList, 'Onboarding'>;

const { width } = Dimensions.get('window');

const onboardingData = [
  {
    id: '1',
    icon: '🏥',
    title: 'Find Veterinarians',
    description: 'Discover qualified veterinarians near you for your pet\'s care',
  },
  {
    id: '2',
    icon: '🏠',
    title: 'Home Visits',
    description: 'Book home visits for your pet\'s convenience and comfort',
  },
  {
    id: '3',
    icon: '💬',
    title: 'Chat & Consult',
    description: 'Get instant advice through chat consultation with vets',
  },
  {
    id: '4',
    icon: '📍',
    title: 'Track Visits',
    description: 'Real-time tracking of veterinarian arrivals for home visits',
  },
];

const OnboardingScreen: React.FC = () => {
  const navigation = useNavigation<OnboardingNavigationProp>();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      const nextIndex = currentIndex + 1;
      flatListRef.current?.scrollToIndex({ index: nextIndex });
      setCurrentIndex(nextIndex);
    } else {
      navigation.replace('RoleSelection');
    }
  };

  const handleSkip = () => {
    navigation.replace('RoleSelection');
  };

  const renderItem = ({ item }: { item: typeof onboardingData[0] }) => (
    <View style={{ width }} className="flex-1 items-center justify-center px-8">
      <Text className="text-8xl mb-8">{item.icon}</Text>
      <Text className="text-gray-900 text-3xl font-bold text-center mb-4">
        {item.title}
      </Text>
      <Text className="text-gray-600 text-lg text-center leading-7">
        {item.description}
      </Text>
    </View>
  );

  return (
    <View className="flex-1 bg-white">
      <TouchableOpacity
        onPress={handleSkip}
        className="absolute top-12 right-6 z-10 px-4 py-2"
      >
        <Text className="text-primary-600 text-base font-semibold">Skip</Text>
      </TouchableOpacity>

      <FlatList
        ref={flatListRef}
        data={onboardingData}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onMomentumScrollEnd={(event) => {
          const index = Math.round(event.nativeEvent.contentOffset.x / width);
          setCurrentIndex(index);
        }}
      />

      <View className="pb-12 px-8">
        {/* Pagination Dots */}
        <View className="flex-row justify-center mb-8">
          {onboardingData.map((_, index) => (
            <View
              key={index}
              className={`h-2 rounded-full mx-1 ${
                index === currentIndex
                  ? 'bg-primary-600 w-8'
                  : 'bg-gray-300 w-2'
              }`}
            />
          ))}
        </View>

        <Button
          title={currentIndex === onboardingData.length - 1 ? 'Get Started' : 'Next'}
          onPress={handleNext}
          size="lg"
        />
      </View>
    </View>
  );
};

export default OnboardingScreen;