import apiClient from './api';
import { ApiResponse, User } from '../types';

export interface LoginCredentials {
  mobile?: string;
  email?: string;
  otp?: string;
  password?: string;
  role: 'customer' | 'doctor';
}

export interface RegisterData {
  name: string;
  email: string;
  mobile: string;
  role: 'customer' | 'doctor';
  // Doctor specific fields
  experience?: number;
  specialization?: string;
  clinicName?: string;
  licenseNumber?: string;
  consultationFees?: number;
  visitingFees?: number;
  address?: string;
}

export const authService = {
  // Send OTP
  sendOTP: async (mobile: string) => {
    const response = await apiClient.post<ApiResponse<{ otpSent: boolean }>>(
      '/auth/send-otp',
      { mobile }
    );
    return response.data;
  },

  // Verify OTP and Login
  verifyOTP: async (mobile: string, otp: string, role: 'customer' | 'doctor') => {
    const response = await apiClient.post<
      ApiResponse<{ user: User; token: string }>
    >('/auth/verify-otp', { mobile, otp, role });
    return response.data;
  },

  // Email Login
  login: async (credentials: LoginCredentials) => {
    const response = await apiClient.post<
      ApiResponse<{ user: User; token: string }>
    >('/auth/login', credentials);
    return response.data;
  },

  // Register
  register: async (data: RegisterData) => {
    const response = await apiClient.post<
      ApiResponse<{ user: User; token: string }>
    >('/auth/register', data);
    return response.data;
  },

  // Get Current User
  getCurrentUser: async () => {
    const response = await apiClient.get<ApiResponse<User>>('/auth/me');
    return response.data;
  },

  // Update Profile
  updateProfile: async (data: Partial<User>) => {
    const response = await apiClient.put<ApiResponse<User>>(
      '/auth/profile',
      data
    );
    return response.data;
  },

  // Upload Documents (for doctors)
  uploadDocuments: async (formData: FormData) => {
    const response = await apiClient.post<
      ApiResponse<{ documents: Record<string, string> }>
    >('/auth/upload-documents', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};