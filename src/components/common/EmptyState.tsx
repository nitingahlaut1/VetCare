import React from 'react';
import { View, Text } from 'react-native';
import { Button } from './Button';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  message,
  actionLabel,
  onAction,
}) => {
  return (
    <View className="flex-1 items-center justify-center px-6 py-12">
      {icon && <View className="mb-6">{icon}</View>}
      <Text className="text-gray-900 text-xl font-bold text-center mb-2">
        {title}
      </Text>
      {message && (
        <Text className="text-gray-600 text-base text-center mb-6">
          {message}
        </Text>
      )}
      {actionLabel && onAction && (
        <Button title={actionLabel} onPress={onAction} />
      )}
    </View>
  );
};