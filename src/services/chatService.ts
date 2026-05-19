import apiClient from './api';
import { ApiResponse, Chat, Message } from '../types';

export const chatService = {
  // Get all chats for current user
  getChats: async () => {
    const response = await apiClient.get<ApiResponse<Chat[]>>('/chats');
    return response.data;
  },

  // Get or create chat
  getOrCreateChat: async (participantId: string) => {
    const response = await apiClient.post<ApiResponse<Chat>>(
      '/chats',
      { participantId }
    );
    return response.data;
  },

  // Get messages for a chat
  getMessages: async (chatId: string, page = 1, limit = 50) => {
    const response = await apiClient.get<ApiResponse<Message[]>>(
      `/chats/${chatId}/messages`,
      {
        params: { page, limit },
      }
    );
    return response.data;
  },

  // Send message
  sendMessage: async (
    chatId: string,
    type: 'text' | 'image' | 'audio' | 'video',
    content: string
  ) => {
    const response = await apiClient.post<ApiResponse<Message>>(
      `/chats/${chatId}/messages`,
      { type, content }
    );
    return response.data;
  },

  // Upload chat media
  uploadChatMedia: async (formData: FormData) => {
    const response = await apiClient.post<ApiResponse<{ mediaUrl: string }>>(
      '/chats/upload-media',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data;
  },

  // Mark messages as read
  markAsRead: async (chatId: string) => {
    const response = await apiClient.post<ApiResponse<{ success: boolean }>>(
      `/chats/${chatId}/read`
    );
    return response.data;
  },
};