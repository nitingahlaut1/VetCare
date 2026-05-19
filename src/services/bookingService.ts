import apiClient from './api';
import { ApiResponse, Booking } from '../types';

export interface BookingData {
  doctorId: string;
  animalId: string;
  type: 'consultation' | 'home_visit';
  problemDescription: string;
  media?: string[];
  location?: {
    latitude: number;
    longitude: number;
    address: string;
  };
  scheduledAt?: string;
}

export const bookingService = {
  // Create booking
  createBooking: async (data: BookingData) => {
    const response = await apiClient.post<ApiResponse<Booking>>(
      '/bookings',
      data
    );
    return response.data;
  },

  // Get all bookings for current user
  getMyBookings: async (status?: string) => {
    const response = await apiClient.get<ApiResponse<Booking[]>>(
      '/bookings',
      {
        params: { status },
      }
    );
    return response.data;
  },

  // Get booking by ID
  getBookingById: async (id: string) => {
    const response = await apiClient.get<ApiResponse<Booking>>(
      `/bookings/${id}`
    );
    return response.data;
  },

  // Update booking status
  updateBookingStatus: async (
    id: string,
    status: 'confirmed' | 'in_progress' | 'completed' | 'cancelled'
  ) => {
    const response = await apiClient.patch<ApiResponse<Booking>>(
      `/bookings/${id}/status`,
      { status }
    );
    return response.data;
  },

  // Cancel booking
  cancelBooking: async (id: string, reason?: string) => {
    const response = await apiClient.post<ApiResponse<Booking>>(
      `/bookings/${id}/cancel`,
      { reason }
    );
    return response.data;
  },

  // Upload booking media
  uploadMedia: async (formData: FormData) => {
    const response = await apiClient.post<ApiResponse<{ mediaUrls: string[] }>>(
      '/bookings/upload-media',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data;
  },

  // Get doctor location (for live tracking)
  getDoctorLocation: async (bookingId: string) => {
    const response = await apiClient.get<
      ApiResponse<{ latitude: number; longitude: number }>
    >(`/bookings/${bookingId}/doctor-location`);
    return response.data;
  },
};