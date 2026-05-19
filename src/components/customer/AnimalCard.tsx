import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Animal } from '../../types';
import { Card } from '../common/Card';

interface AnimalCardProps {
  animal: Animal;
  onPress?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

export const AnimalCard: React.FC<AnimalCardProps> = ({
  animal,
  onPress,
  onEdit,
  onDelete,
}) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card className="mb-4">
        <View className="flex-row items-center">
          <Image
            source={{
              uri: animal.image || 'https://via.placeholder.com/80',
            }}
            className="w-20 h-20 rounded-2xl"
          />
          
          <View className="flex-1 ml-4">
            <Text className="text-gray-900 text-lg font-bold mb-1">
              {animal.name}
            </Text>
            
            <View className="flex-row items-center mb-2">
              <View className="bg-primary-50 px-2 py-1 rounded mr-2">
                <Text className="text-primary-700 text-xs font-medium">
                  {animal.category}
                </Text>
              </View>
              <View className="bg-gray-100 px-2 py-1 rounded">
                <Text className="text-gray-700 text-xs font-medium">
                  {animal.breed}
                </Text>
              </View>
            </View>
            
            <View className="flex-row items-center">
              <Text className="text-gray-600 text-sm mr-4">
                Age: {animal.age} {animal.age === 1 ? 'year' : 'years'}
              </Text>
              <Text className="text-gray-600 text-sm mr-4">
                {animal.weight} kg
              </Text>
              <Text className="text-gray-600 text-sm capitalize">
                {animal.gender}
              </Text>
            </View>
          </View>

          {(onEdit || onDelete) && (
            <View className="ml-2">
              {onEdit && (
                <TouchableOpacity
                  onPress={onEdit}
                  className="p-2 mb-2"
                >
                  <Text className="text-primary-600 text-2xl">✏️</Text>
                </TouchableOpacity>
              )}
              {onDelete && (
                <TouchableOpacity
                  onPress={onDelete}
                  className="p-2"
                >
                  <Text className="text-error text-2xl">🗑️</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>
      </Card>
    </TouchableOpacity>
  );
};