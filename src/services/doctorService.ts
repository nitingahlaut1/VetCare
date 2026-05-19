import apiClient from './api';
import { ApiResponse, Doctor, Review, DoctorFilters } from '../types';

export const doctorService = {
  // Get nearby doctors
  getNearbyDoctors: async (
    latitude: number,
    longitude: number,
    filters?: DoctorFilters
  ) => {
    const response = await apiClient.get<ApiResponse<Doctor[]>>(
      '/doctors/nearby',
      {
        params: {
          latitude,
          longitude,
          ...filters,
        },
      }
    );
    return response.data;
  },

  // Get doctor by ID
  getDoctorById: async (id: string) => {
    const response = await apiClient.get<ApiResponse<Doctor>>(
      `/doctors/${id}`
    );
    return response.data;
  },

  // Search doctors
  searchDoctors: async (query: string, filters?: DoctorFilters) => {
    const response = await apiClient.get<ApiResponse<Doctor[]>>(
      '/doctors/search',
      {
        params: {
          q: query,
          ...filters,
        },
      }
    );
    return response.data;
  },

  // Get doctor reviews
  getDoctorReviews: async (doctorId: string, page = 1, limit = 10) => {
    const response = await apiClient.get<
      ApiResponse<{ reviews: Review[]; total: number }>
    >(`/doctors/${doctorId}/reviews`, {
      params: { page, limit },
    });
    return response.data;
  },

  // Submit review
  submitReview: async (
    doctorId: string,
    bookingId: string,
    rating: number,
    comment: string
  ) => {
    const response = await apiClient.post<ApiResponse<Review>>(
      `/doctors/${doctorId}/reviews`,
      {
        bookingId,
        rating,
        comment,
      }
    );
    return response.data;
  },

  // Update doctor availability
  updateAvailability: async (available: boolean) => {
    const response = await apiClient.patch<ApiResponse<Doctor>>(
      '/doctors/availability',
      { available }
    );
    return response.data;
  },
};