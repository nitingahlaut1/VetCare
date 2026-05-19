import React from 'react';
import { View, Text, Image } from 'react-native';
import { Review } from '../../types';
import { Card } from '../common/Card';

interface ReviewCardProps {
  review: Review;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  const renderStars = (rating: number) => {
    return (
      <View className="flex-row">
        {[1, 2, 3, 4, 5].map((star) => (
          <Text key={star} className="text-lg mr-1">
            {star <= rating ? '⭐' : '☆'}
          </Text>
        ))}
      </View>
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <Card variant="outlined" className="mb-3">
      <View className="flex-row items-start">
        <Image
          source={{
            uri: review.customerImage || 'https://via.placeholder.com/50',
          }}
          className="w-12 h-12 rounded-full"
        />
        <View className="flex-1 ml-3">
          <View className="flex-row items-center justify-between mb-2">
            <Text className="text-gray-900 font-semibold">
              {review.customerName}
            </Text>
            <Text className="text-gray-500 text-xs">
              {formatDate(review.createdAt)}
            </Text>
          </View>
          
          <View className="mb-2">{renderStars(review.rating)}</View>
          
          <Text className="text-gray-700 text-sm leading-5">
            {review.comment}
          </Text>
        </View>
      </View>
    </Card>
  );
};