import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Booking } from '../../types';
import { Card } from '../common/Card';

interface BookingCardProps {
  booking: Booking;
  onPress?: () => void;
  userRole?: 'customer' | 'doctor';
}

export const BookingCard: React.FC<BookingCardProps> = ({
  booking,
  onPress,
  userRole = 'customer',
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'confirmed':
        return 'bg-blue-100 text-blue-700';
      case 'in_progress':
        return 'bg-purple-100 text-purple-700';
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card className="mb-4">
        <View className="flex-row items-center justify-between mb-3">
          <View className={`px-3 py-1 rounded-full ${getStatusColor(booking.status)}`}>
            <Text className={`text-xs font-semibold capitalize`}>
              {booking.status.replace('_', ' ')}
            </Text>
          </View>
          
          <View className="bg-primary-50 px-3 py-1 rounded-full">
            <Text className="text-primary-700 text-xs font-medium capitalize">
              {booking.type.replace('_', ' ')}
            </Text>
          </View>
        </View>

        <Text className="text-gray-900 font-bold text-base mb-2">
          Booking #{booking.id.slice(0, 8)}
        </Text>

        <Text className="text-gray-700 text-sm mb-2" numberOfLines={2}>
          {booking.problemDescription}
        </Text>

        <View className="flex-row items-center justify-between pt-3 border-t border-gray-200">
          <View>
            <Text className="text-gray-500 text-xs mb-1">Scheduled</Text>
            <Text className="text-gray-700 text-sm font-medium">
              {booking.scheduledAt ? formatDate(booking.scheduledAt) : 'Not scheduled'}
            </Text>
          </View>
          
          <View className="items-end">
            <Text className="text-gray-500 text-xs mb-1">Amount</Text>
            <Text className="text-primary-600 text-base font-bold">
              ₹{booking.amount}
            </Text>
          </View>
        </View>

        {booking.location && booking.type === 'home_visit' && (
          <View className="mt-3 pt-3 border-t border-gray-200">
            <View className="flex-row items-start">
              <Text className="text-lg mr-2">📍</Text>
              <Text className="text-gray-600 text-sm flex-1" numberOfLines={2}>
                {booking.location.address}
              </Text>
            </View>
          </View>
        )}
      </Card>
    </TouchableOpacity>
  );
};