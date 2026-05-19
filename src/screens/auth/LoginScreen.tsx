import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../types';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { authService } from '../../services/authService';

type LoginScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Login'>;
type LoginScreenRouteProp = RouteProp<RootStackParamList, 'Login'>;

const LoginScreen: React.FC = () => {
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const route = useRoute<LoginScreenRouteProp>();
  const { role } = route.params;

  const [loginMethod, setLoginMethod] = useState<'mobile' | 'email'>('mobile');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleMobileLogin = async () => {
    if (mobile.length !== 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }

    try {
      setLoading(true);
      setError('');
      await authService.sendOTP(mobile);
      navigation.navigate('OTPVerification', { mobile, role });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleEmailLogin = async () => {
    if (!email || !password) {
      setError('Please enter email and password');
      return;
    }

    try {
      setLoading(true);
      setError('');
      // Email login logic will be handled by useAuth hook
      // For now, just navigate (in real app, this would call login API)
      navigation.replace('MainTabs');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = () => {
    if (role === 'doctor') {
      navigation.navigate('DoctorRegistration');
    } else {
      navigation.navigate('CustomerRegistration');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-white"
    >
      <ScrollView className="flex-1">
        <View className="px-6 pt-16 pb-8">
          {/* Header */}
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="mb-8"
          >
            <Text className="text-primary-600 text-4xl">←</Text>
          </TouchableOpacity>

          <Text className="text-gray-900 text-3xl font-bold mb-2">
            Welcome Back
          </Text>
          <Text className="text-gray-600 text-base mb-8">
            Login as {role === 'doctor' ? 'Veterinarian' : 'Pet Owner'}
          </Text>

          {/* Login Method Tabs */}
          <View className="flex-row mb-6 bg-gray-100 rounded-xl p-1">
            <TouchableOpacity
              onPress={() => setLoginMethod('mobile')}
              className={`flex-1 py-3 rounded-lg ${
                loginMethod === 'mobile' ? 'bg-white shadow' : ''
              }`}
            >
              <Text
                className={`text-center font-semibold ${
                  loginMethod === 'mobile' ? 'text-primary-600' : 'text-gray-600'
                }`}
              >
                Mobile
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setLoginMethod('email')}
              className={`flex-1 py-3 rounded-lg ${
                loginMethod === 'email' ? 'bg-white shadow' : ''
              }`}
            >
              <Text
                className={`text-center font-semibold ${
                  loginMethod === 'email' ? 'text-primary-600' : 'text-gray-600'
                }`}
              >
                Email
              </Text>
            </TouchableOpacity>
          </View>

          {/* Error Message */}
          {error && (
            <View className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4">
              <Text className="text-red-700 text-sm">{error}</Text>
            </View>
          )}

          {/* Mobile Login Form */}
          {loginMethod === 'mobile' ? (
            <>
              <Input
                label="Mobile Number"
                placeholder="Enter 10-digit mobile number"
                keyboardType="phone-pad"
                maxLength={10}
                value={mobile}
                onChangeText={setMobile}
                leftIcon={<Text className="text-xl">📱</Text>}
              />

              <Button
                title="Send OTP"
                onPress={handleMobileLogin}
                loading={loading}
                size="lg"
                className="mt-4"
              />
            </>
          ) : (
            <>
              <Input
                label="Email"
                placeholder="Enter your email"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
                leftIcon={<Text className="text-xl">📧</Text>}
              />

              <Input
                label="Password"
                placeholder="Enter your password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                leftIcon={<Text className="text-xl">🔒</Text>}
              />

              <TouchableOpacity className="self-end mb-4">
                <Text className="text-primary-600 font-medium">
                  Forgot Password?
                </Text>
              </TouchableOpacity>

              <Button
                title="Login"
                onPress={handleEmailLogin}
                loading={loading}
                size="lg"
              />
            </>
          )}

          {/* Divider */}
          <View className="flex-row items-center my-8">
            <View className="flex-1 h-px bg-gray-300" />
            <Text className="text-gray-500 mx-4">OR</Text>
            <View className="flex-1 h-px bg-gray-300" />
          </View>

          {/* Register Link */}
          <View className="flex-row justify-center">
            <Text className="text-gray-600">Don't have an account? </Text>
            <TouchableOpacity onPress={handleRegister}>
              <Text className="text-primary-600 font-semibold">Register</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;