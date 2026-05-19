import React, { useState } from 'react';
import { View, Text, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStackParamList } from '../../types';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';

type FeedbackNavigationProp = StackNavigationProp<HomeStackParamList, 'FeedbackScreen'>;
type FeedbackRouteProp = RouteProp<HomeStackParamList, 'FeedbackScreen'>;

const FeedbackScreen: React.FC = () => {
  const navigation = useNavigation<FeedbackNavigationProp>();
  const route = useRoute<FeedbackRouteProp>();
  const { bookingId, doctorId } = route.params;

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (rating === 0) {
      alert('Please select a rating');
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      alert('Thank you for your feedback!');
      navigation.goBack();
    }, 1500);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-6 pt-6 pb-4 border-b border-gray-200 flex-row items-center">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text className="text-primary-600 text-3xl mr-4">←</Text>
        </TouchableOpacity>
        <Text className="text-gray-900 text-xl font-bold">Rate Your Experience</Text>
      </View>

      <ScrollView className="flex-1 px-6 pt-8">
        <View className="items-center mb-8">
          <Text className="text-gray-900 text-2xl font-bold mb-2">
            How was your visit?
          </Text>
          <Text className="text-gray-600 text-center mb-8">
            Your feedback helps us improve our service
          </Text>

          {/* Star Rating */}
          <View className="flex-row mb-8">
            {[1, 2, 3, 4, 5].map((star) => (
              <TouchableOpacity
                key={star}
                onPress={() => setRating(star)}
                className="mx-2"
              >
                <Text className="text-5xl">
                  {star <= rating ? '⭐' : '☆'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {rating > 0 && (
            <Text className="text-gray-700 text-lg font-medium mb-6">
              {rating === 5 && 'Excellent!'}
              {rating === 4 && 'Very Good!'}
              {rating === 3 && 'Good'}
              {rating === 2 && 'Could be better'}
              {rating === 1 && 'Poor'}
            </Text>
          )}
        </View>

        <Input
          label="Share your experience (Optional)"
          placeholder="Tell us more about your experience..."
          multiline
          numberOfLines={6}
          value={comment}
          onChangeText={setComment}
          containerClassName="mb-6"
        />

        <Button
          title="Submit Feedback"
          onPress={handleSubmit}
          loading={loading}
          size="lg"
          disabled={rating === 0}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default FeedbackScreen;