import apiClient from './api';
import { ApiResponse, Animal } from '../types';

export interface AnimalData {
  name: string;
  category: string;
  breed: string;
  age: number;
  weight: number;
  gender: 'male' | 'female';
  medicalHistory?: string;
  image?: string;
}

export const animalService = {
  // Get all animals for current user
  getMyAnimals: async () => {
    const response = await apiClient.get<ApiResponse<Animal[]>>(
      '/animals'
    );
    return response.data;
  },

  // Get animal by ID
  getAnimalById: async (id: string) => {
    const response = await apiClient.get<ApiResponse<Animal>>(
      `/animals/${id}`
    );
    return response.data;
  },

  // Create animal
  createAnimal: async (data: AnimalData) => {
    const response = await apiClient.post<ApiResponse<Animal>>(
      '/animals',
      data
    );
    return response.data;
  },

  // Update animal
  updateAnimal: async (id: string, data: Partial<AnimalData>) => {
    const response = await apiClient.put<ApiResponse<Animal>>(
      `/animals/${id}`,
      data
    );
    return response.data;
  },

  // Delete animal
  deleteAnimal: async (id: string) => {
    const response = await apiClient.delete<ApiResponse<{ deleted: boolean }>>(
      `/animals/${id}`
    );
    return response.data;
  },

  // Upload animal image
  uploadAnimalImage: async (formData: FormData) => {
    const response = await apiClient.post<ApiResponse<{ imageUrl: string }>>(
      '/animals/upload-image',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data;
  },
};