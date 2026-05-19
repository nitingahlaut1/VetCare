import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ProfileStackParamList } from '../../types';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import * as ImagePicker from 'expo-image-picker';

type AddAnimalNavigationProp = StackNavigationProp<ProfileStackParamList, 'AddAnimal'>;
type AddAnimalRouteProp = RouteProp<ProfileStackParamList, 'AddAnimal'>;

const AddAnimalScreen: React.FC = () => {
  const navigation = useNavigation<AddAnimalNavigationProp>();
  const route = useRoute<AddAnimalRouteProp>();
  const { animalId } = route.params;
  
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    breed: '',
    age: '',
    weight: '',
    gender: 'male',
    medicalHistory: '',
  });

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      navigation.goBack();
    }, 1500);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <View className="px-6 pt-6 pb-4 border-b border-gray-200 flex-row items-center">
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text className="text-primary-600 text-3xl mr-4">←</Text>
          </TouchableOpacity>
          <Text className="text-gray-900 text-xl font-bold">
            {animalId ? 'Edit Animal' : 'Add Animal'}
          </Text>
        </View>

        <ScrollView className="flex-1 px-6 pt-6">
          {/* Image Picker */}
          <TouchableOpacity
            onPress={pickImage}
            className="items-center mb-6"
          >
            {image ? (
              <Image source={{ uri: image }} className="w-32 h-32 rounded-2xl" />
            ) : (
              <View className="w-32 h-32 bg-gray-200 rounded-2xl items-center justify-center">
                <Text className="text-4xl mb-2">📷</Text>
                <Text className="text-gray-600 text-sm">Add Photo</Text>
              </View>
            )}
          </TouchableOpacity>

          <Input
            label="Animal Name"
            placeholder="Enter name"
            value={formData.name}
            onChangeText={(text) => setFormData({ ...formData, name: text })}
          />

          <Input
            label="Category"
            placeholder="e.g., Dog, Cat, Bird"
            value={formData.category}
            onChangeText={(text) => setFormData({ ...formData, category: text })}
          />

          <Input
            label="Breed"
            placeholder="Enter breed"
            value={formData.breed}
            onChangeText={(text) => setFormData({ ...formData, breed: text })}
          />

          <Input
            label="Age (years)"
            placeholder="Enter age"
            keyboardType="number-pad"
            value={formData.age}
            onChangeText={(text) => setFormData({ ...formData, age: text })}
          />

          <Input
            label="Weight (kg)"
            placeholder="Enter weight"
            keyboardType="decimal-pad"
            value={formData.weight}
            onChangeText={(text) => setFormData({ ...formData, weight: text })}
          />

          {/* Gender Selection */}
          <Text className="text-gray-700 font-medium mb-2 text-base">Gender</Text>
          <View className="flex-row mb-4">
            <TouchableOpacity
              onPress={() => setFormData({ ...formData, gender: 'male' })}
              className={`flex-1 py-3 rounded-xl mr-2 ${
                formData.gender === 'male'
                  ? 'bg-primary-600'
                  : 'bg-gray-100 border border-gray-200'
              }`}
            >
              <Text
                className={`text-center font-semibold ${
                  formData.gender === 'male' ? 'text-white' : 'text-gray-600'
                }`}
              >
                Male
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setFormData({ ...formData, gender: 'female' })}
              className={`flex-1 py-3 rounded-xl ml-2 ${
                formData.gender === 'female'
                  ? 'bg-primary-600'
                  : 'bg-gray-100 border border-gray-200'
              }`}
            >
              <Text
                className={`text-center font-semibold ${
                  formData.gender === 'female' ? 'text-white' : 'text-gray-600'
                }`}
              >
                Female
              </Text>
            </TouchableOpacity>
          </View>

          <Input
            label="Medical History (Optional)"
            placeholder="Enter any medical history"
            multiline
            numberOfLines={4}
            value={formData.medicalHistory}
            onChangeText={(text) =>
              setFormData({ ...formData, medicalHistory: text })
            }
            containerClassName="mb-6"
          />

          <Button
            title={animalId ? 'Update Animal' : 'Add Animal'}
            onPress={handleSubmit}
            loading={loading}
            size="lg"
            className="mb-8"
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default AddAnimalScreen;