import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStackParamList, Message } from '../../types';
import { ChatBubble } from '../../components/chat/ChatBubble';
import * as ImagePicker from 'expo-image-picker';

type ChatNavigationProp = StackNavigationProp<HomeStackParamList, 'ChatScreen'>;
type ChatRouteProp = RouteProp<HomeStackParamList, 'ChatScreen'>;

const mockMessages: Message[] = [
  {
    id: '1',
    chatId: 'chat1',
    senderId: 'd1',
    receiverId: 'u1',
    type: 'text',
    content: 'Hello! How can I help you today?',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    isRead: true,
  },
  {
    id: '2',
    chatId: 'chat1',
    senderId: 'u1',
    receiverId: 'd1',
    type: 'text',
    content: 'My dog has been limping for the past two days',
    timestamp: new Date(Date.now() - 3000000).toISOString(),
    isRead: true,
  },
  {
    id: '3',
    chatId: 'chat1',
    senderId: 'd1',
    receiverId: 'u1',
    type: 'text',
    content: 'I see. Can you tell me which leg and if there was any incident?',
    timestamp: new Date(Date.now() - 2400000).toISOString(),
    isRead: true,
  },
];

const ChatScreen: React.FC = () => {
  const navigation = useNavigation<ChatNavigationProp>();
  const route = useRoute<ChatRouteProp>();
  const { chatId, doctorId } = route.params;
  
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [inputText, setInputText] = useState('');
  const [currentUserId] = useState('u1'); // Mock current user ID
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    // Scroll to bottom when messages change
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages]);

  const handleSend = () => {
    if (inputText.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        chatId,
        senderId: currentUserId,
        receiverId: doctorId,
        type: 'text',
        content: inputText.trim(),
        timestamp: new Date().toISOString(),
        isRead: false,
      };

      setMessages([...messages, newMessage]);
      setInputText('');
    }
  };

  const handleImagePick = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      const newMessage: Message = {
        id: Date.now().toString(),
        chatId,
        senderId: currentUserId,
        receiverId: doctorId,
        type: 'image',
        content: result.assets[0].uri,
        timestamp: new Date().toISOString(),
        isRead: false,
      };

      setMessages([...messages, newMessage]);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-6 py-4 border-b border-gray-200 flex-row items-center">
        <TouchableOpacity onPress={() => navigation.goBack()} className="mr-4">
          <Text className="text-primary-600 text-3xl">←</Text>
        </TouchableOpacity>
        <Image
          source={{ uri: 'https://via.placeholder.com/40' }}
          className="w-10 h-10 rounded-full mr-3"
        />
        <View className="flex-1">
          <Text className="text-gray-900 font-bold text-base">
            Dr. Sarah Johnson
          </Text>
          <Text className="text-green-600 text-xs">Online</Text>
        </View>
        <TouchableOpacity>
          <Text className="text-2xl">📞</Text>
        </TouchableOpacity>
      </View>

      {/* Messages List */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ChatBubble
              message={item}
              isOwn={item.senderId === currentUserId}
            />
          )}
          contentContainerStyle={{ padding: 16 }}
          onContentSizeChange={() =>
            flatListRef.current?.scrollToEnd({ animated: true })
          }
        />

        {/* Input Section */}
        <View className="bg-white px-4 py-3 border-t border-gray-200">
          <View className="flex-row items-center">
            <TouchableOpacity onPress={handleImagePick} className="mr-3">
              <Text className="text-2xl">📎</Text>
            </TouchableOpacity>

            <View className="flex-1 bg-gray-100 rounded-full px-4 py-2 flex-row items-center">
              <TextInput
                className="flex-1 text-gray-900 text-base"
                placeholder="Type a message..."
                placeholderTextColor="#9ca3af"
                value={inputText}
                onChangeText={setInputText}
                multiline
                maxLength={500}
              />
            </View>

            <TouchableOpacity
              onPress={handleSend}
              className={`ml-3 w-10 h-10 rounded-full items-center justify-center ${
                inputText.trim() ? 'bg-primary-600' : 'bg-gray-300'
              }`}
              disabled={!inputText.trim()}
            >
              <Text className="text-white text-xl">➤</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ChatScreen;