import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../types';
import { Card } from '../../components/common/Card';

type RoleSelectionNavigationProp = StackNavigationProp<
  RootStackParamList,
  'RoleSelection'
>;

const RoleSelectionScreen: React.FC = () => {
  const navigation = useNavigation<RoleSelectionNavigationProp>();

  const handleRoleSelect = (role: 'customer' | 'doctor') => {
    navigation.navigate('Login', { role });
  };

  return (
    <View className="flex-1 bg-white">
      <View className="flex-1 justify-center px-6">
        <View className="items-center mb-12">
          <Text className="text-5xl mb-4">🐾</Text>
          <Text className="text-gray-900 text-3xl font-bold mb-2">
            Welcome to VetCare
          </Text>
          <Text className="text-gray-600 text-base text-center">
            Choose how you want to continue
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => handleRoleSelect('customer')}
          activeOpacity={0.8}
        >
          <Card className="mb-6 bg-gradient-to-br from-primary-50 to-primary-100">
            <View className="items-center py-6">
              <Text className="text-6xl mb-4">👤</Text>
              <Text className="text-gray-900 text-2xl font-bold mb-2">
                I'm a Pet Owner
              </Text>
              <Text className="text-gray-600 text-center">
                Find veterinarians and book appointments for your pets
              </Text>
            </View>
          </Card>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => handleRoleSelect('doctor')}
          activeOpacity={0.8}
        >
          <Card className="bg-gradient-to-br from-secondary-50 to-secondary-100">
            <View className="items-center py-6">
              <Text className="text-6xl mb-4">👨‍⚕️</Text>
              <Text className="text-gray-900 text-2xl font-bold mb-2">
                I'm a Veterinarian
              </Text>
              <Text className="text-gray-600 text-center">
                Connect with pet owners and provide veterinary services
              </Text>
            </View>
          </Card>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default RoleSelectionScreen;