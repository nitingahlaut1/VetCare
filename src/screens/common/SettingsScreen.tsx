import React, { useState } from 'react';
import { View, Text, ScrollView, SafeAreaView, TouchableOpacity, Switch } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Card } from '../../components/common/Card';

const SettingsScreen: React.FC = () => {
  const navigation = useNavigation();
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [locationServices, setLocationServices] = useState(true);

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="px-6 pt-6 pb-4 border-b border-gray-200 flex-row items-center">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text className="text-primary-600 text-3xl mr-4">←</Text>
        </TouchableOpacity>
        <Text className="text-gray-900 text-xl font-bold">Settings</Text>
      </View>

      <ScrollView className="flex-1 px-6 pt-6">
        <Text className="text-gray-700 font-bold text-lg mb-3">Notifications</Text>
        <Card className="mb-6">
          <View className="flex-row items-center justify-between py-3 border-b border-gray-100">
            <Text className="text-gray-900">Push Notifications</Text>
            <Switch value={pushNotifications} onValueChange={setPushNotifications} />
          </View>
          <View className="flex-row items-center justify-between py-3">
            <Text className="text-gray-900">Email Notifications</Text>
            <Switch value={emailNotifications} onValueChange={setEmailNotifications} />
          </View>
        </Card>

        <Text className="text-gray-700 font-bold text-lg mb-3">Privacy</Text>
        <Card className="mb-6">
          <View className="flex-row items-center justify-between py-3">
            <Text className="text-gray-900">Location Services</Text>
            <Switch value={locationServices} onValueChange={setLocationServices} />
          </View>
        </Card>

        <Text className="text-gray-700 font-bold text-lg mb-3">About</Text>
        <Card>
          <TouchableOpacity className="py-3 border-b border-gray-100">
            <Text className="text-gray-900">Terms & Conditions</Text>
          </TouchableOpacity>
          <TouchableOpacity className="py-3 border-b border-gray-100">
            <Text className="text-gray-900">Privacy Policy</Text>
          </TouchableOpacity>
          <TouchableOpacity className="py-3">
            <Text className="text-gray-900">Help & Support</Text>
          </TouchableOpacity>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SettingsScreen;