import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Message } from '../../types';

interface ChatBubbleProps {
  message: Message;
  isOwn: boolean;
  onMediaPress?: () => void;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({
  message,
  isOwn,
  onMediaPress,
}) => {
  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderMessageContent = () => {
    switch (message.type) {
      case 'text':
        return (
          <Text className={`text-base ${isOwn ? 'text-white' : 'text-gray-900'}`}>
            {message.content}
          </Text>
        );
      
      case 'image':
        return (
          <TouchableOpacity onPress={onMediaPress}>
            <Image
              source={{ uri: message.content }}
              className="w-64 h-64 rounded-lg"
              resizeMode="cover"
            />
          </TouchableOpacity>
        );
      
      case 'audio':
        return (
          <View className="flex-row items-center">
            <TouchableOpacity
              onPress={onMediaPress}
              className="w-10 h-10 bg-white/20 rounded-full items-center justify-center mr-3"
            >
              <Text className="text-xl">▶️</Text>
            </TouchableOpacity>
            <Text className={`${isOwn ? 'text-white' : 'text-gray-900'}`}>
              Voice message
            </Text>
          </View>
        );
      
      case 'video':
        return (
          <TouchableOpacity onPress={onMediaPress}>
            <View className="w-64 h-40 bg-black/10 rounded-lg items-center justify-center">
              <Text className="text-4xl">▶️</Text>
              <Text className={`mt-2 ${isOwn ? 'text-white' : 'text-gray-900'}`}>
                Video message
              </Text>
            </View>
          </TouchableOpacity>
        );
      
      default:
        return null;
    }
  };

  return (
    <View
      className={`mb-3 ${isOwn ? 'items-end' : 'items-start'}`}
    >
      <View
        className={`max-w-[80%] rounded-2xl px-4 py-2 ${
          isOwn
            ? 'bg-primary-600 rounded-tr-sm'
            : 'bg-gray-200 rounded-tl-sm'
        }`}
      >
        {renderMessageContent()}
        
        <View className="flex-row items-center justify-end mt-1">
          <Text
            className={`text-xs ${
              isOwn ? 'text-white/70' : 'text-gray-500'
            }`}
          >
            {formatTime(message.timestamp)}
          </Text>
          {isOwn && (
            <Text className="text-white/70 text-xs ml-1">
              {message.isRead ? '✓✓' : '✓'}
            </Text>
          )}
        </View>
      </View>
    </View>
  );
};