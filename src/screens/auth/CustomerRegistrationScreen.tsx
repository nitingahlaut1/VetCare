import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../types';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';

type CustomerRegNavigationProp = StackNavigationProp<RootStackParamList, 'CustomerRegistration'>;

const CustomerRegistrationScreen: React.FC = () => {
  const navigation = useNavigation<CustomerRegNavigationProp>();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', mobile: '', address: '' });

  const handleSubmit = async () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.replace('MainTabs');
    }, 1500);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1 bg-white">
      <ScrollView className="flex-1">
        <View className="px-6 pt-16 pb-8">
          <TouchableOpacity onPress={() => navigation.goBack()} className="mb-8">
            <Text className="text-primary-600 text-4xl">←</Text>
          </TouchableOpacity>
          <Text className="text-gray-900 text-3xl font-bold mb-2">Customer Registration</Text>
          <Text className="text-gray-600 text-base mb-8">Create your account</Text>
          <Input label="Full Name" placeholder="Enter your name" value={formData.name} onChangeText={(text) => setFormData({ ...formData, name: text })} />
          <Input label="Email" placeholder="Enter your email" keyboardType="email-address" value={formData.email} onChangeText={(text) => setFormData({ ...formData, email: text })} />
          <Input label="Mobile Number" placeholder="Enter mobile number" keyboardType="phone-pad" maxLength={10} value={formData.mobile} onChangeText={(text) => setFormData({ ...formData, mobile: text })} />
          <Input label="Address" placeholder="Enter your address" multiline numberOfLines={3} value={formData.address} onChangeText={(text) => setFormData({ ...formData, address: text })} />
          <Button title="Register" onPress={handleSubmit} loading={loading} size="lg" className="mt-4" />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default CustomerRegistrationScreen;
