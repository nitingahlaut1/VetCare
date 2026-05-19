import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStackParamList } from '../../types';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { ReviewCard } from '../../components/doctor/ReviewCard';

type DoctorDetailsNavigationProp = StackNavigationProp<
  HomeStackParamList,
  'DoctorDetails'
>;
type DoctorDetailsRouteProp = RouteProp<HomeStackParamList, 'DoctorDetails'>;

// Mock doctor and reviews data
const mockDoctor = {
  id: '1',
  name: 'Sarah Johnson',
  profileImage: 'https://via.placeholder.com/120',
  specialization: 'General Veterinarian',
  experience: 8,
  rating: 4.8,
  reviewCount: 124,
  consultationFees: 500,
  visitingFees: 800,
  clinicName: 'Happy Paws Clinic',
  address: '123 Main St, City',
  isVerified: true,
  availability: true,
};

const mockReviews = [
  {
    id: '1',
    doctorId: '1',
    customerId: 'c1',
    bookingId: 'b1',
    rating: 5,
    comment: 'Excellent service! Dr. Sarah is very caring and professional.',
    createdAt: new Date().toISOString(),
    customerName: 'John Doe',
    customerImage: 'https://via.placeholder.com/50',
  },
  {
    id: '2',
    doctorId: '1',
    customerId: 'c2',
    bookingId: 'b2',
    rating: 4,
    comment: 'Good experience overall. Very knowledgeable doctor.',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    customerName: 'Jane Smith',
    customerImage: 'https://via.placeholder.com/50',
  },
];

const DoctorDetailsScreen: React.FC = () => {
  const navigation = useNavigation<DoctorDetailsNavigationProp>();
  const route = useRoute<DoctorDetailsRouteProp>();
  const { doctorId } = route.params;
  
  const [activeTab, setActiveTab] = useState<'about' | 'reviews'>('about');

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="px-6 pt-6 pb-4 border-b border-gray-200 flex-row items-center justify-between">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text className="text-primary-600 text-3xl">←</Text>
        </TouchableOpacity>
        <Text className="text-gray-900 text-xl font-bold">Doctor Details</Text>
        <TouchableOpacity>
          <Text className="text-2xl">❤️</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1">
        {/* Doctor Info */}
        <View className="px-6 py-6 items-center">
          <Image
            source={{ uri: mockDoctor.profileImage }}
            className="w-28 h-28 rounded-full mb-4"
          />
          <View className="flex-row items-center mb-2">
            <Text className="text-gray-900 text-2xl font-bold mr-2">
              Dr. {mockDoctor.name}
            </Text>
            {mockDoctor.isVerified && <Text className="text-xl">✓</Text>}
          </View>
          <Text className="text-gray-600 text-base mb-3">
            {mockDoctor.specialization}
          </Text>
          
          <View className="flex-row items-center">
            <Text className="text-yellow-500 text-lg mr-2">⭐</Text>
            <Text className="text-gray-900 font-bold text-lg">
              {mockDoctor.rating}
            </Text>
            <Text className="text-gray-500 ml-1">
              ({mockDoctor.reviewCount} reviews)
            </Text>
          </View>
        </View>

        {/* Stats */}
        <View className="flex-row px-6 mb-6">
          <Card className="flex-1 mr-2 items-center">
            <Text className="text-3xl mb-2">💼</Text>
            <Text className="text-gray-900 font-bold text-lg">
              {mockDoctor.experience}+
            </Text>
            <Text className="text-gray-600 text-sm">Years</Text>
          </Card>
          <Card className="flex-1 mx-2 items-center">
            <Text className="text-3xl mb-2">⭐</Text>
            <Text className="text-gray-900 font-bold text-lg">
              {mockDoctor.rating}
            </Text>
            <Text className="text-gray-600 text-sm">Rating</Text>
          </Card>
          <Card className="flex-1 ml-2 items-center">
            <Text className="text-3xl mb-2">👥</Text>
            <Text className="text-gray-900 font-bold text-lg">
              {mockDoctor.reviewCount}
            </Text>
            <Text className="text-gray-600 text-sm">Reviews</Text>
          </Card>
        </View>

        {/* Tabs */}
        <View className="flex-row px-6 mb-4">
          <TouchableOpacity
            onPress={() => setActiveTab('about')}
            className={`flex-1 pb-3 mr-2 ${
              activeTab === 'about' ? 'border-b-2 border-primary-600' : ''
            }`}
          >
            <Text
              className={`text-center font-semibold ${
                activeTab === 'about' ? 'text-primary-600' : 'text-gray-600'
              }`}
            >
              About
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveTab('reviews')}
            className={`flex-1 pb-3 ml-2 ${
              activeTab === 'reviews' ? 'border-b-2 border-primary-600' : ''
            }`}
          >
            <Text
              className={`text-center font-semibold ${
                activeTab === 'reviews' ? 'text-primary-600' : 'text-gray-600'
              }`}
            >
              Reviews
            </Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <View className="px-6">
          {activeTab === 'about' ? (
            <>
              <Card className="mb-4">
                <Text className="text-gray-900 font-bold text-lg mb-3">
                  Clinic Information
                </Text>
                <View className="mb-3">
                  <Text className="text-gray-600 text-sm mb-1">Clinic Name</Text>
                  <Text className="text-gray-900 font-medium">
                    {mockDoctor.clinicName}
                  </Text>
                </View>
                <View>
                  <Text className="text-gray-600 text-sm mb-1">Address</Text>
                  <Text className="text-gray-900 font-medium">
                    {mockDoctor.address}
                  </Text>
                </View>
              </Card>

              <Card>
                <Text className="text-gray-900 font-bold text-lg mb-3">
                  Consultation Fees
                </Text>
                <View className="flex-row justify-between mb-3">
                  <Text className="text-gray-600">In-clinic Consultation</Text>
                  <Text className="text-primary-600 font-bold text-lg">
                    ₹{mockDoctor.consultationFees}
                  </Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-gray-600">Home Visit</Text>
                  <Text className="text-primary-600 font-bold text-lg">
                    ₹{mockDoctor.visitingFees}
                  </Text>
                </View>
              </Card>
            </>
          ) : (
            <>
              {mockReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </>
          )}
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View className="px-6 py-4 border-t border-gray-200 bg-white">
        <View className="flex-row">
          <Button
            title="Chat"
            variant="outline"
            onPress={() =>
              navigation.navigate('ChatScreen', {
                chatId: 'chat1',
                doctorId,
              })
            }
            className="flex-1 mr-2"
            icon={<Text className="text-primary-600 text-xl mr-2">💬</Text>}
          />
          <Button
            title="Book Visit"
            onPress={() =>
              navigation.navigate('BookingScreen', {
                doctorId,
                type: 'home_visit',
              })
            }
            className="flex-1 ml-2"
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default DoctorDetailsScreen;