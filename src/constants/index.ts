export const COLORS = {
  primary: '#0ea5e9',
  secondary: '#a855f7',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  white: '#ffffff',
  black: '#000000',
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },
};

export const SPECIALIZATIONS = [
  'General Veterinarian',
  'Surgery',
  'Cardiology',
  'Dermatology',
  'Dentistry',
  'Ophthalmology',
  'Oncology',
  'Orthopedics',
  'Neurology',
  'Emergency Care',
];

export const ANIMAL_CATEGORIES = [
  'Dog',
  'Cat',
  'Bird',
  'Rabbit',
  'Hamster',
  'Fish',
  'Reptile',
  'Horse',
  'Cattle',
  'Other',
];

export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000/api';
export const SOCKET_URL = process.env.EXPO_PUBLIC_SOCKET_URL || 'http://localhost:3000';

export const STORAGE_KEYS = {
  AUTH_TOKEN: '@vetcare_auth_token',
  USER_DATA: '@vetcare_user_data',
  THEME: '@vetcare_theme',
};

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'Session expired. Please login again.',
  GENERAL_ERROR: 'Something went wrong. Please try again.',
};

export const GENDER_OPTIONS = [
  { label: 'Male', value: 'male' },
  { label: 'Female', value: 'female' },
];

export const BOOKING_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};