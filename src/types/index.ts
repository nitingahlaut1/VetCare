// User and Auth Types
export interface User {
  id: string;
  role: 'customer' | 'doctor';
  email: string;
  mobile: string;
  name: string;
  profileImage?: string;
  createdAt: string;
}

export interface Customer extends User {
  role: 'customer';
  address?: string;
}

export interface Doctor extends User {
  role: 'doctor';
  experience: number;
  specialization: string;
  clinicName: string;
  licenseNumber: string;
  consultationFees: number;
  visitingFees: number;
  address: string;
  documents: {
    degree?: string;
    governmentId?: string;
    license?: string;
  };
  rating: number;
  reviewCount: number;
  isVerified: boolean;
  isBlocked: boolean;
  availability: boolean;
  latitude?: number;
  longitude?: number;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// Animal Types
export interface Animal {
  id: string;
  userId: string;
  name: string;
  image?: string;
  category: string;
  breed: string;
  age: number;
  weight: number;
  gender: 'male' | 'female';
  medicalHistory?: string;
  createdAt: string;
}

// Chat Types
export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  receiverId: string;
  type: 'text' | 'image' | 'audio' | 'video';
  content: string;
  timestamp: string;
  isRead: boolean;
}

export interface Chat {
  id: string;
  participants: string[];
  lastMessage?: Message;
  unreadCount: number;
  createdAt: string;
}

// Booking Types
export interface Booking {
  id: string;
  customerId: string;
  doctorId: string;
  animalId: string;
  type: 'consultation' | 'home_visit';
  status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
  problemDescription: string;
  media?: string[];
  location?: {
    latitude: number;
    longitude: number;
    address: string;
  };
  scheduledAt?: string;
  completedAt?: string;
  amount: number;
  createdAt: string;
}

// Review Types
export interface Review {
  id: string;
  doctorId: string;
  customerId: string;
  bookingId: string;
  rating: number;
  comment: string;
  createdAt: string;
  customerName: string;
  customerImage?: string;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: 'booking' | 'chat' | 'system';
  title: string;
  message: string;
  data?: any;
  isRead: boolean;
  createdAt: string;
}

// Navigation Types
export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  RoleSelection: undefined;
  Login: { role: 'customer' | 'doctor' };
  OTPVerification: { mobile: string; role: 'customer' | 'doctor' };
  DoctorRegistration: undefined;
  CustomerRegistration: undefined;
  MainTabs: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Bookings: undefined;
  Chat: undefined;
  Profile: undefined;
};

export type HomeStackParamList = {
  HomeScreen: undefined;
  DoctorDetails: { doctorId: string };
  ChatScreen: { chatId: string; doctorId: string };
  BookingScreen: { doctorId: string; type: 'consultation' | 'home_visit' };
  LiveTracking: { bookingId: string };
  FeedbackScreen: { bookingId: string; doctorId: string };
};

export type ProfileStackParamList = {
  ProfileScreen: undefined;
  MyAnimals: undefined;
  AddAnimal: { animalId?: string };
  Settings: undefined;
  Notifications: undefined;
};

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface ApiError {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
}

// Filter Types
export interface DoctorFilters {
  search?: string;
  specialization?: string;
  category?: string;
  minRating?: number;
  maxDistance?: number;
  sortBy?: 'distance' | 'rating' | 'fees';
}