import { z } from 'zod';

// Login schemas
export const mobileLoginSchema = z.object({
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Invalid mobile number'),
});

export const emailLoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const otpSchema = z.object({
  otp: z.string().length(6, 'OTP must be 6 digits'),
});

// Registration schemas
export const customerRegistrationSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Invalid mobile number'),
  address: z.string().optional(),
});

export const doctorRegistrationSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Invalid mobile number'),
  experience: z.number().min(0, 'Experience must be positive'),
  specialization: z.string().min(2, 'Specialization is required'),
  clinicName: z.string().min(2, 'Clinic name is required'),
  licenseNumber: z.string().min(2, 'License number is required'),
  consultationFees: z.number().min(0, 'Fees must be positive'),
  visitingFees: z.number().min(0, 'Fees must be positive'),
  address: z.string().min(5, 'Address is required'),
});

// Animal schema
export const animalSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  category: z.string().min(2, 'Category is required'),
  breed: z.string().min(2, 'Breed is required'),
  age: z.number().min(0, 'Age must be positive').max(50, 'Age seems too high'),
  weight: z.number().min(0.1, 'Weight must be positive'),
  gender: z.enum(['male', 'female'], {
    errorMap: () => ({ message: 'Gender must be male or female' }),
  }),
  medicalHistory: z.string().optional(),
});

// Booking schema
export const bookingSchema = z.object({
  animalId: z.string().min(1, 'Please select an animal'),
  problemDescription: z.string().min(10, 'Please describe the problem in detail'),
  scheduledAt: z.string().optional(),
});

// Review schema
export const reviewSchema = z.object({
  rating: z.number().min(1, 'Rating is required').max(5, 'Rating must be between 1-5'),
  comment: z.string().min(10, 'Please provide detailed feedback'),
});

export type MobileLoginInput = z.infer<typeof mobileLoginSchema>;
export type EmailLoginInput = z.infer<typeof emailLoginSchema>;
export type OTPInput = z.infer<typeof otpSchema>;
export type CustomerRegistrationInput = z.infer<typeof customerRegistrationSchema>;
export type DoctorRegistrationInput = z.infer<typeof doctorRegistrationSchema>;
export type AnimalInput = z.infer<typeof animalSchema>;
export type BookingInput = z.infer<typeof bookingSchema>;
export type ReviewInput = z.infer<typeof reviewSchema>;