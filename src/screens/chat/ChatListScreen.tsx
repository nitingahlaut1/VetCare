import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStackParamList } from '../../types';
import { Card } from '../../components/common/Card';
import { EmptyState } from '../../components/common/EmptyState';

type ChatListNavigationProp = StackNavigationProp<HomeStackParamList>;

// Mock chats data
const mockChats = [
  {
    id: '1',
    doctorId: 'd1',
    doctorName: 'Dr. Sarah Johnson',
    doctorImage: 'https://via.placeholder.com/60',
    lastMessage: 'Your pet is doing great!',
    timestamp: new Date().toISOString(),
    unreadCount: 2,
  },
  {
    id: '2',
    doctorId: 'd2',
    doctorName: 'Dr. Michael Chen',
    doctorImage: 'https://via.placeholder.com/60',
    lastMessage: 'Thanks for the update',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    unreadCount: 0,
  },
];

const ChatListScreen: React.FC = () => {
  const navigation = useNavigation<ChatListNavigationProp>();
  const [chats] = useState(mockChats);

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / 3600000);
    
    if (hours < 1) {
      const minutes = Math.floor(diff / 60000);
      return `${minutes}m ago`;
    } else if (hours < 24) {
      return `${hours}h ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-6 pt-6 pb-4 border-b border-gray-200">
        <Text className="text-gray-900 text-2xl font-bold">Messages</Text>
      </View>

      <ScrollView className="flex-1">
        {chats.length > 0 ? (
          chats.map((chat) => (
            <TouchableOpacity
              key={chat.id}
              onPress={() =>
                navigation.navigate('ChatScreen', {
                  chatId: chat.id,
                  doctorId: chat.doctorId,
                })
              }
              activeOpacity={0.7}
            >
              <View className="px-6 py-4 border-b border-gray-100">
                <View className="flex-row items-center">
                  <Image
                    source={{ uri: chat.doctorImage }}
                    className="w-14 h-14 rounded-full"
                  />
                  <View className="flex-1 ml-4">
                    <View className="flex-row items-center justify-between mb-1">
                      <Text className="text-gray-900 font-bold text-base">
                        {chat.doctorName}
                      </Text>
                      <Text className="text-gray-500 text-xs">
                        {formatTimestamp(chat.timestamp)}
                      </Text>
                    </View>
                    <View className="flex-row items-center justify-between">
                      <Text
                        className={`text-sm flex-1 ${
                          chat.unreadCount > 0
                            ? 'text-gray-900 font-medium'
                            : 'text-gray-600'
                        }`}
                        numberOfLines={1}
                      >
                        {chat.lastMessage}
                      </Text>
                      {chat.unreadCount > 0 && (
                        <View className="bg-primary-600 rounded-full w-5 h-5 items-center justify-center ml-2">
                          <Text className="text-white text-xs font-bold">
                            {chat.unreadCount}
                          </Text>
                        </View>
                      )}
                    </View>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <EmptyState
            icon={<Text className="text-6xl">💬</Text>}
            title="No conversations yet"
            message="Start a chat with a veterinarian"
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default ChatListScreen;