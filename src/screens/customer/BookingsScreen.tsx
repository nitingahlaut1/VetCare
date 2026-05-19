import React, { useState } from 'react';
import { View, Text, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { BookingCard } from '../../components/booking/BookingCard';
import { EmptyState } from '../../components/common/EmptyState';
import { Booking } from '../../types';

// Mock bookings data
const mockBookings: Booking[] = [
  {
    id: '1',
    customerId: 'c1',
    doctorId: 'd1',
    animalId: 'a1',
    type: 'home_visit',
    status: 'confirmed',
    problemDescription: 'My dog has been limping for the past two days',
    amount: 800,
    scheduledAt: new Date().toISOString(),
    location: {
      latitude: 28.6139,
      longitude: 77.2090,
      address: '123 Main Street, New Delhi, India',
    },
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    customerId: 'c1',
    doctorId: 'd2',
    animalId: 'a2',
    type: 'consultation',
    status: 'completed',
    problemDescription: 'Regular checkup for my cat',
    amount: 500,
    scheduledAt: new Date(Date.now() - 86400000).toISOString(),
    completedAt: new Date(Date.now() - 82800000).toISOString(),
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

const BookingsScreen: React.FC = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState<'upcoming' | 'completed'>('upcoming');
  const [bookings] = useState(mockBookings);

  const upcomingBookings = bookings.filter(
    (b) => b.status === 'pending' || b.status === 'confirmed' || b.status === 'in_progress'
  );
  const completedBookings = bookings.filter(
    (b) => b.status === 'completed' || b.status === 'cancelled'
  );

  const displayBookings = activeTab === 'upcoming' ? upcomingBookings : completedBookings;

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-6 pt-6 pb-4 border-b border-gray-200">
        <Text className="text-gray-900 text-2xl font-bold mb-4">My Bookings</Text>

        {/* Tabs */}
        <View className="flex-row bg-gray-100 rounded-xl p-1">
          <TouchableOpacity
            onPress={() => setActiveTab('upcoming')}
            className={`flex-1 py-3 rounded-lg ${activeTab === 'upcoming' ? 'bg-white shadow' : ''
              }`}
          >
            <Text
              className={`text-center font-semibold ${activeTab === 'upcoming' ? 'text-primary-600' : 'text-gray-600'
                }`}
            >
              Upcoming
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveTab('completed')}
            className={`flex-1 py-3 rounded-lg ${activeTab === 'completed' ? 'bg-white shadow' : ''
              }`}
          >
            <Text
              className={`text-center font-semibold ${activeTab === 'completed' ? 'text-primary-600' : 'text-gray-600'
                }`}
            >
              Completed
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1 px-6 pt-4">
        {displayBookings.length > 0 ? (
          displayBookings.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              onPress={() => {
                // Navigate to booking details
              }}
            />
          ))
        ) : (
          <EmptyState
            icon={<Text className="text-6xl">📅</Text>}
            title={`No ${activeTab} bookings`}
            message={`You don't have any ${activeTab} bookings at the moment`}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default BookingsScreen;