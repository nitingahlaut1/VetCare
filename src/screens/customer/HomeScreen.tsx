import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStackParamList } from '../../types';
import { DoctorCard } from '../../components/doctor/DoctorCard';
import { Loading, SkeletonCard } from '../../components/common/Loading';
import { useLocation } from '../../hooks/useLocation';

type HomeScreenNavigationProp = StackNavigationProp<HomeStackParamList, 'HomeScreen'>;

// Mock doctor data
const mockDoctors = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'doctor' as const,
    email: 'sarah@vet.com',
    mobile: '9876543210',
    profileImage: 'https://via.placeholder.com/80',
    experience: 8,
    specialization: 'General Veterinarian',
    clinicName: 'Happy Paws Clinic',
    licenseNumber: 'VET12345',
    consultationFees: 500,
    visitingFees: 800,
    address: '123 Main St, City',
    documents: {},
    rating: 4.8,
    reviewCount: 124,
    isVerified: true,
    isBlocked: false,
    availability: true,
    createdAt: '2024-01-01',
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'doctor' as const,
    email: 'michael@vet.com',
    mobile: '9876543211',
    profileImage: 'https://via.placeholder.com/80',
    experience: 12,
    specialization: 'Surgery',
    clinicName: 'Pet Care Center',
    licenseNumber: 'VET12346',
    consultationFees: 700,
    visitingFees: 1000,
    address: '456 Park Ave, City',
    documents: {},
    rating: 4.9,
    reviewCount: 203,
    isVerified: true,
    isBlocked: false,
    availability: false,
    createdAt: '2024-01-01',
  },
];

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { location, loading: locationLoading } = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [doctors, setDoctors] = useState(mockDoctors);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  }, []);

  const filteredDoctors = doctors.filter((doctor) =>
    doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doctor.specialization.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="bg-primary-600 px-6 pt-6 pb-8 rounded-b-3xl">
        <Text className="text-white text-3xl font-bold mb-2">Find a Vet</Text>
        <Text className="text-white/80 text-base mb-4">
          Discover qualified veterinarians near you
        </Text>

        {/* Search Bar */}
        <View className="bg-white rounded-xl flex-row items-center px-4 py-3">
          <Text className="text-xl mr-3">🔍</Text>
          <TextInput
            className="flex-1 text-gray-900 text-base"
            placeholder="Search by name or specialization"
            placeholderTextColor="#9ca3af"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <ScrollView className="flex-1 px-6 pt-6">
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-gray-900 text-lg font-bold">
            Nearby Veterinarians
          </Text>
          <TouchableOpacity>
            <Text className="text-primary-600 font-medium">Filters</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : filteredDoctors.length > 0 ? (
          filteredDoctors.map((doctor) => (
            <DoctorCard
              key={doctor.id}
              doctor={doctor}
              onPress={() =>
                navigation.navigate('DoctorDetails', { doctorId: doctor.id })
              }
              showDistance
              distance={2.5}
            />
          ))
        ) : (
          <View className="items-center justify-center py-12">
            <Text className="text-6xl mb-4">🔍</Text>
            <Text className="text-gray-900 text-xl font-bold mb-2">
              No doctors found
            </Text>
            <Text className="text-gray-600 text-center">
              Try adjusting your search or filters
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;