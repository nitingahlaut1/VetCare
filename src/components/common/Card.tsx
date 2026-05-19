import React from 'react';
import { View, ViewProps } from 'react-native';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  variant?: 'elevated' | 'outlined' | 'filled';
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'elevated',
  className = '',
  ...props
}) => {
  const getVariantClasses = () => {
    switch (variant) {
      case 'elevated':
        return 'bg-white shadow-lg';
      case 'outlined':
        return 'bg-white border border-gray-200';
      case 'filled':
        return 'bg-gray-50';
      default:
        return 'bg-white shadow-lg';
    }
  };

  return (
    <View
      className={`rounded-2xl p-4 ${getVariantClasses()} ${className}`}
      {...props}
    >
      {children}
    </View>
  );
};