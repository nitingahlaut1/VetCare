import React from 'react';
import { View, Text, ScrollView, SafeAreaView, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ProfileStackParamList } from '../../types';
import { Card } from '../../components/common/Card';
import { useAuth } from '../../hooks/useAuth';

type ProfileNavigationProp = StackNavigationProp<ProfileStackParamList, 'ProfileScreen'>;

const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<ProfileNavigationProp>();
  const { user, logout } = useAuth();

  const menuItems = [
    { icon: '🐾', label: 'My Animals', onPress: () => navigation.navigate('MyAnimals') },
    { icon: '📱', label: 'Contact Support', onPress: () => {} },
    { icon: '⭐', label: 'Rate App', onPress: () => {} },
    { icon: '📄', label: 'Terms & Conditions', onPress: () => {} },
    { icon: '🔔', label: 'Notifications', onPress: () => navigation.navigate('Notifications') },
    { icon: '⚙️', label: 'Settings', onPress: () => navigation.navigate('Settings') },
  ];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1">
        <View className="px-6 pt-6 pb-8">
          <Text className="text-gray-900 text-2xl font-bold mb-6">Profile</Text>

          {/* Profile Card */}
          <Card className="mb-6">
            <View className="items-center py-6">
              <Image
                source={{ uri: user?.profileImage || 'https://via.placeholder.com/100' }}
                className="w-24 h-24 rounded-full mb-4"
              />
              <Text className="text-gray-900 text-xl font-bold mb-1">
                {user?.name || 'User Name'}
              </Text>
              <Text className="text-gray-600 text-base mb-4">
                {user?.email || 'user@example.com'}
              </Text>
              <TouchableOpacity className="bg-primary-50 px-6 py-2 rounded-full">
                <Text className="text-primary-600 font-semibold">Edit Profile</Text>
              </TouchableOpacity>
            </View>
          </Card>

          {/* Menu Items */}
          <Card>
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={item.onPress}
                className={`flex-row items-center justify-between py-4 ${
                  index !== menuItems.length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                <View className="flex-row items-center">
                  <Text className="text-2xl mr-4">{item.icon}</Text>
                  <Text className="text-gray-900 text-base font-medium">
                    {item.label}
                  </Text>
                </View>
                <Text className="text-gray-400 text-xl">›</Text>
              </TouchableOpacity>
            ))}
          </Card>

          {/* Logout Button */}
          <TouchableOpacity
            onPress={logout}
            className="bg-red-50 rounded-xl py-4 mt-6"
          >
            <Text className="text-error text-center font-semibold text-base">
              Logout
            </Text>
          </TouchableOpacity>

          {/* App Version */}
          <Text className="text-gray-500 text-center mt-8">
            Version 1.0.0
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;