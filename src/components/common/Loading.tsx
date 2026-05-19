import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';

interface LoadingProps {
  size?: 'small' | 'large';
  message?: string;
  fullScreen?: boolean;
}

export const Loading: React.FC<LoadingProps> = ({
  size = 'large',
  message,
  fullScreen = false,
}) => {
  const content = (
    <View className="items-center justify-center">
      <ActivityIndicator size={size} color="#0ea5e9" />
      {message && (
        <Text className="text-gray-600 mt-4 text-base">{message}</Text>
      )}
    </View>
  );

  if (fullScreen) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        {content}
      </View>
    );
  }

  return content;
};

// Skeleton loader for cards
export const SkeletonCard: React.FC = () => {
  return (
    <View className="bg-white rounded-2xl p-4 shadow-lg mb-4">
      <View className="flex-row items-center">
        <View className="w-16 h-16 bg-gray-200 rounded-full" />
        <View className="flex-1 ml-4">
          <View className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
          <View className="h-3 bg-gray-200 rounded w-1/2" />
        </View>
      </View>
      <View className="mt-4">
        <View className="h-3 bg-gray-200 rounded w-full mb-2" />
        <View className="h-3 bg-gray-200 rounded w-5/6" />
      </View>
    </View>
  );
};