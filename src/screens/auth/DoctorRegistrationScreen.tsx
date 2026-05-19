import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../types';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import * as ImagePicker from 'expo-image-picker';

type DoctorRegNavigationProp = StackNavigationProp<
  RootStackParamList,
  'DoctorRegistration'
>;

const DoctorRegistrationScreen: React.FC = () => {
  const navigation = useNavigation<DoctorRegNavigationProp>();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    experience: '',
    specialization: '',
    clinicName: '',
    licenseNumber: '',
    consultationFees: '',
    visitingFees: '',
    address: '',
  });

  const handleSubmit = async () => {
    setLoading(true);
    // Simulating API call
    setTimeout(() => {
      setLoading(false);
      // Show verification pending screen
      alert('Registration submitted! Pending verification.');
      navigation.replace('Login', { role: 'doctor' });
    }, 2000);
  };

  const pickDocument = async (type: string) => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      alert(`${type} selected`);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-white"
    >
      <ScrollView className="flex-1">
        <View className="px-6 pt-16 pb-8">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="mb-8"
          >
            <Text className="text-primary-600 text-4xl">←</Text>
          </TouchableOpacity>

          <Text className="text-gray-900 text-3xl font-bold mb-2">
            Doctor Registration
          </Text>
          <Text className="text-gray-600 text-base mb-8">
            Fill in your professional details
          </Text>

          <Input
            label="Full Name"
            placeholder="Enter your full name"
            value={formData.name}
            onChangeText={(text) => setFormData({ ...formData, name: text })}
          />

          <Input
            label="Email"
            placeholder="Enter your email"
            keyboardType="email-address"
            value={formData.email}
            onChangeText={(text) => setFormData({ ...formData, email: text })}
          />

          <Input
            label="Mobile Number"
            placeholder="Enter mobile number"
            keyboardType="phone-pad"
            maxLength={10}
            value={formData.mobile}
            onChangeText={(text) => setFormData({ ...formData, mobile: text })}
          />

          <Input
            label="Experience (years)"
            placeholder="Years of experience"
            keyboardType="number-pad"
            value={formData.experience}
            onChangeText={(text) => setFormData({ ...formData, experience: text })}
          />

          <Input
            label="Specialization"
            placeholder="e.g., General Veterinarian"
            value={formData.specialization}
            onChangeText={(text) =>
              setFormData({ ...formData, specialization: text })
            }
          />

          <Input
            label="Clinic Name"
            placeholder="Enter clinic name"
            value={formData.clinicName}
            onChangeText={(text) =>
              setFormData({ ...formData, clinicName: text })
            }
          />

          <Input
            label="License Number"
            placeholder="Enter license number"
            value={formData.licenseNumber}
            onChangeText={(text) =>
              setFormData({ ...formData, licenseNumber: text })
            }
          />

          <Input
            label="Consultation Fees"
            placeholder="Enter consultation fees"
            keyboardType="number-pad"
            value={formData.consultationFees}
            onChangeText={(text) =>
              setFormData({ ...formData, consultationFees: text })
            }
          />

          <Input
            label="Home Visit Fees"
            placeholder="Enter visiting fees"
            keyboardType="number-pad"
            value={formData.visitingFees}
            onChangeText={(text) =>
              setFormData({ ...formData, visitingFees: text })
            }
          />

          <Input
            label="Address"
            placeholder="Enter clinic address"
            multiline
            numberOfLines={3}
            value={formData.address}
            onChangeText={(text) => setFormData({ ...formData, address: text })}
          />

          {/* Documents Upload */}
          <Text className="text-gray-700 font-medium mb-4 text-lg">
            Upload Documents
          </Text>

          <Button
            title="📄 Upload Degree Certificate"
            variant="outline"
            onPress={() => pickDocument('Degree')}
            className="mb-3"
          />

          <Button
            title="🆔 Upload Government ID"
            variant="outline"
            onPress={() => pickDocument('ID')}
            className="mb-3"
          />

          <Button
            title="📜 Upload License Document"
            variant="outline"
            onPress={() => pickDocument('License')}
            className="mb-8"
          />

          <Button
            title="Submit for Verification"
            onPress={handleSubmit}
            loading={loading}
            size="lg"
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default DoctorRegistrationScreen;