import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Doctor } from '../../types';
import { Card } from '../common/Card';

interface DoctorCardProps {
  doctor: Doctor;
  onPress?: () => void;
  showDistance?: boolean;
  distance?: number;
}

export const DoctorCard: React.FC<DoctorCardProps> = ({
  doctor,
  onPress,
  showDistance,
  distance,
}) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card className="mb-4">
        <View className="flex-row">
          <Image
            source={{
              uri: doctor.profileImage || 'https://via.placeholder.com/80',
            }}
            className="w-20 h-20 rounded-full"
          />
          <View className="flex-1 ml-4">
            <View className="flex-row items-center justify-between mb-1">
              <Text className="text-gray-900 text-lg font-bold flex-1">
                Dr. {doctor.name}
              </Text>
              {doctor.isVerified && (
                <View className="bg-green-100 px-2 py-1 rounded">
                  <Text className="text-green-700 text-xs font-medium">
                    Verified
                  </Text>
                </View>
              )}
            </View>
            
            <Text className="text-gray-600 text-sm mb-2">
              {doctor.specialization}
            </Text>
            
            <View className="flex-row items-center mb-2">
              <View className="flex-row items-center mr-4">
                <Text className="text-yellow-500 mr-1">⭐</Text>
                <Text className="text-gray-700 font-medium">
                  {doctor.rating.toFixed(1)}
                </Text>
                <Text className="text-gray-500 text-sm ml-1">
                  ({doctor.reviewCount})
                </Text>
              </View>
              
              <View className="flex-row items-center">
                <Text className="text-gray-700 font-medium">
                  {doctor.experience}+ years
                </Text>
              </View>
            </View>

            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-gray-500 text-xs">Consultation</Text>
                <Text className="text-primary-600 font-bold">
                  ₹{doctor.consultationFees}
                </Text>
              </View>
              
              <View>
                <Text className="text-gray-500 text-xs">Home Visit</Text>
                <Text className="text-primary-600 font-bold">
                  ₹{doctor.visitingFees}
                </Text>
              </View>

              {showDistance && distance !== undefined && (
                <View>
                  <Text className="text-gray-500 text-xs">Distance</Text>
                  <Text className="text-gray-700 font-medium">
                    {distance.toFixed(1)} km
                  </Text>
                </View>
              )}
            </View>

            {doctor.availability && (
              <View className="mt-3">
                <View className="bg-green-50 px-3 py-1 rounded-full self-start">
                  <Text className="text-green-700 text-xs font-medium">
                    Available Now
                  </Text>
                </View>
              </View>
            )}
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
};