import React, { useState } from 'react';
import { View, Text, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Card } from '../../components/common/Card';
import { EmptyState } from '../../components/common/EmptyState';

const mockNotifications = [
  {
    id: '1',
    type: 'booking',
    title: 'Booking Confirmed',
    message: 'Your home visit with Dr. Sarah Johnson has been confirmed',
    createdAt: new Date().toISOString(),
    isRead: false,
  },
  {
    id: '2',
    type: 'chat',
    title: 'New Message',
    message: 'Dr. Michael Chen sent you a message',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    isRead: true,
  },
];

const NotificationsScreen: React.FC = () => {
  const navigation = useNavigation();
  const [notifications] = useState(mockNotifications);

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / 3600000);
    
    if (hours < 1) {
      return 'Just now';
    } else if (hours < 24) {
      return `${hours}h ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-6 pt-6 pb-4 border-b border-gray-200 flex-row items-center justify-between">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text className="text-primary-600 text-3xl">←</Text>
        </TouchableOpacity>
        <Text className="text-gray-900 text-xl font-bold">Notifications</Text>
        <TouchableOpacity>
          <Text className="text-primary-600 font-medium">Clear All</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1">
        {notifications.length > 0 ? (
          notifications.map((notification) => (
            <TouchableOpacity key={notification.id} activeOpacity={0.7}>
              <View className={`px-6 py-4 border-b border-gray-100 ${!notification.isRead ? 'bg-primary-50' : ''}`}>
                <View className="flex-row items-start justify-between mb-1">
                  <Text className="text-gray-900 font-bold text-base flex-1">
                    {notification.title}
                  </Text>
                  <Text className="text-gray-500 text-xs">
                    {formatTimestamp(notification.createdAt)}
                  </Text>
                </View>
                <Text className="text-gray-700 text-sm">{notification.message}</Text>
                {!notification.isRead && (
                  <View className="w-2 h-2 bg-primary-600 rounded-full absolute right-6 top-6" />
                )}
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <EmptyState
            icon={<Text className="text-6xl">🔔</Text>}
            title="No notifications"
            message="You're all caught up!"
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default NotificationsScreen;