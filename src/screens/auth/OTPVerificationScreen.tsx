import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../types';
import { Button } from '../../components/common/Button';
import { authService } from '../../services/authService';
import { useAuth } from '../../hooks/useAuth';

type OTPNavigationProp = StackNavigationProp<RootStackParamList, 'OTPVerification'>;
type OTPRouteProp = RouteProp<RootStackParamList, 'OTPVerification'>;

const OTPVerificationScreen: React.FC = () => {
  const navigation = useNavigation<OTPNavigationProp>();
  const route = useRoute<OTPRouteProp>();
  const { mobile, role } = route.params;
  const { login } = useAuth();

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const inputRefs = useRef<TextInput[]>([]);

  const handleOtpChange = (value: string, index: number) => {
    if (value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOTP = async () => {
    const otpCode = otp.join('');
    if (otpCode.length !== 6) {
      setError('Please enter complete OTP');
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      // In real app, this would call the API
      // const response = await authService.verifyOTP(mobile, otpCode, role);
      // await login({ mobile, otp: otpCode, role });
      
      // For demo, directly navigate
      navigation.replace('MainTabs');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    try {
      await authService.sendOTP(mobile);
      setOtp(['', '', '', '', '', '']);
      setError('');
    } catch (err: any) {
      setError('Failed to resend OTP');
    }
  };

  return (
    <View className="flex-1 bg-white px-6">
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        className="mt-16 mb-8"
      >
        <Text className="text-primary-600 text-4xl">←</Text>
      </TouchableOpacity>

      <Text className="text-gray-900 text-3xl font-bold mb-2">
        Verify OTP
      </Text>
      <Text className="text-gray-600 text-base mb-8">
        Enter the 6-digit code sent to {mobile}
      </Text>

      {/* Error Message */}
      {error && (
        <View className="bg-red-50 border border-red-200 rounded-xl p-3 mb-6">
          <Text className="text-red-700 text-sm">{error}</Text>
        </View>
      )}

      {/* OTP Input Boxes */}
      <View className="flex-row justify-between mb-8">
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={(ref) => {
              if (ref) inputRefs.current[index] = ref;
            }}
            className="w-14 h-16 border-2 border-gray-300 rounded-xl text-center text-2xl font-bold text-gray-900"
            keyboardType="number-pad"
            maxLength={1}
            value={digit}
            onChangeText={(value) => handleOtpChange(value, index)}
            onKeyPress={(e) => handleKeyPress(e, index)}
          />
        ))}
      </View>

      <Button
        title="Verify & Continue"
        onPress={handleVerifyOTP}
        loading={loading}
        size="lg"
        className="mb-6"
      />

      {/* Resend OTP */}
      <View className="flex-row justify-center">
        <Text className="text-gray-600">Didn't receive code? </Text>
        <TouchableOpacity onPress={handleResendOTP}>
          <Text className="text-primary-600 font-semibold">Resend OTP</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OTPVerificationScreen;