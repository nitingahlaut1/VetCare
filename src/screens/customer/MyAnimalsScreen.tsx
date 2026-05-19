import React, { useState } from 'react';
import { View, Text, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ProfileStackParamList } from '../../types';
import { AnimalCard } from '../../components/customer/AnimalCard';
import { EmptyState } from '../../components/common/EmptyState';
import { Button } from '../../components/common/Button';

type MyAnimalsNavigationProp = StackNavigationProp<ProfileStackParamList, 'MyAnimals'>;

// Mock animals data
const mockAnimals = [
  {
    id: '1',
    userId: 'u1',
    name: 'Max',
    image: 'https://via.placeholder.com/80',
    category: 'Dog',
    breed: 'Golden Retriever',
    age: 3,
    weight: 30,
    gender: 'male' as const,
    medicalHistory: 'Vaccinated, no major health issues',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    userId: 'u1',
    name: 'Whiskers',
    image: 'https://via.placeholder.com/80',
    category: 'Cat',
    breed: 'Persian',
    age: 2,
    weight: 4,
    gender: 'female' as const,
    medicalHistory: 'Regular checkups, healthy',
    createdAt: new Date().toISOString(),
  },
];

const MyAnimalsScreen: React.FC = () => {
  const navigation = useNavigation<MyAnimalsNavigationProp>();
  const [animals] = useState(mockAnimals);

  const handleEdit = (animalId: string) => {
    navigation.navigate('AddAnimal', { animalId });
  };

  const handleDelete = (animalId: string) => {
    // Show confirmation dialog
    alert('Delete functionality will be implemented');
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-6 pt-6 pb-4 border-b border-gray-200 flex-row items-center justify-between">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text className="text-primary-600 text-3xl">←</Text>
        </TouchableOpacity>
        <Text className="text-gray-900 text-xl font-bold">My Animals</Text>
        <TouchableOpacity onPress={() => navigation.navigate('AddAnimal', {})}>
          <Text className="text-primary-600 text-3xl">+</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 px-6 pt-6">
        {animals.length > 0 ? (
          animals.map((animal) => (
            <AnimalCard
              key={animal.id}
              animal={animal}
              onEdit={() => handleEdit(animal.id)}
              onDelete={() => handleDelete(animal.id)}
            />
          ))
        ) : (
          <EmptyState
            icon={<Text className="text-6xl">🐾</Text>}
            title="No animals added"
            message="Add your first pet to get started"
            actionLabel="Add Animal"
            onAction={() => navigation.navigate('AddAnimal', {})}
          />
        )}
      </ScrollView>

      {animals.length > 0 && (
        <View className="px-6 py-4 border-t border-gray-200">
          <Button
            title="Add New Animal"
            onPress={() => navigation.navigate('AddAnimal', {})}
            icon={<Text className="text-white text-xl mr-2">+</Text>}
          />
        </View>
      )}
    </SafeAreaView>
  );
};

export default MyAnimalsScreen;