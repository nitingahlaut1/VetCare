# VetCare - Modern Veterinary App

A comprehensive React Native application built with Expo for connecting pet owners with veterinarians.

## 🚀 Features

### Authentication
- ✅ Role-based authentication (Customer/Doctor)
- ✅ Mobile OTP & Email login
- ✅ JWT token authentication
- ✅ Persistent login with AsyncStorage
- ✅ Beautiful onboarding screens

### Doctor Features
- ✅ Comprehensive registration with document upload
- ✅ Profile management
- ✅ Verification status tracking
- ✅ Availability management

### Customer Features
- ✅ Multi-animal management
- ✅ Find nearby veterinarians
- ✅ Advanced search and filtering
- ✅ Book consultations
- ✅ Book home visits
- ✅ Real-time chat with doctors
- ✅ Live tracking for home visits
- ✅ Rating and review system

### Core Functionality
- ✅ Real-time chat (Socket.IO)
- ✅ Live location tracking
- ✅ Push notifications
- ✅ Booking management
- ✅ Review and rating system
- ✅ Modern, responsive UI

## 🛠️ Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Styling**: NativeWind (Tailwind CSS)
- **Navigation**: React Navigation
- **State Management**: Redux Toolkit
- **API Calls**: Axios with React Query
- **Forms**: React Hook Form with Zod validation
- **Real-time**: Socket.IO Client
- **Maps**: React Native Maps
- **Location**: Expo Location
- **Image Picking**: Expo Image Picker
- **Storage**: AsyncStorage

## 📁 Project Structure

```
VetCare/
├── src/
│   ├── components/
│   │   ├── common/          # Reusable components
│   │   ├── auth/            # Auth components
│   │   ├── doctor/          # Doctor components
│   │   ├── customer/        # Customer components
│   │   ├── chat/            # Chat components
│   │   └── booking/         # Booking components
│   ├── screens/
│   │   ├── auth/            # Authentication screens
│   │   ├── customer/        # Customer screens
│   │   ├── doctor/          # Doctor screens
│   │   ├── chat/            # Chat screens
│   │   ├── booking/         # Booking screens
│   │   └── common/          # Common screens
│   ├── navigation/          # Navigation configuration
│   ├── services/            # API services
│   ├── store/               # Redux store & slices
│   ├── hooks/               # Custom hooks
│   ├── utils/               # Utility functions
│   ├── constants/           # App constants
│   ├── types/               # TypeScript types
│   ├── socket/              # Socket.IO configuration
│   └── assets/              # Images, icons, fonts
├── App.tsx                  # Main app component
├── tailwind.config.js       # Tailwind configuration
└── babel.config.js          # Babel configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn
- Expo CLI installed globally: `npm install -g expo-cli`
- Expo Go app on your mobile device

### Installation

1. **Clone the repository**
```bash
cd VetCare
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
cp .env.example .env
# Edit .env with your API endpoints
```

4. **Start the development server**
```bash
npm start
# or
expo start
```

5. **Run on your device**
- Scan the QR code with Expo Go app (Android)
- Scan the QR code with Camera app (iOS)

## 📱 Running on Emulator/Simulator

### iOS Simulator
```bash
npm run ios
```

### Android Emulator
```bash
npm run android
```

## 🔧 Available Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android emulator
- `npm run ios` - Run on iOS simulator
- `npm run web` - Run on web browser

## 🎨 Design System

### Colors
- **Primary**: #0ea5e9 (Sky Blue)
- **Secondary**: #a855f7 (Purple)
- **Success**: #10b981 (Green)
- **Warning**: #f59e0b (Orange)
- **Error**: #ef4444 (Red)

### Typography
- Uses system fonts for optimal performance
- Consistent sizing with Tailwind classes

## 📦 Key Dependencies

```json
{
  "expo": "~51.0.0",
  "react": "18.2.0",
  "react-native": "0.74.0",
  "nativewind": "^2.0.11",
  "@react-navigation/native": "^6.1.9",
  "@reduxjs/toolkit": "^2.0.1",
  "@tanstack/react-query": "^5.17.0",
  "axios": "^1.6.5",
  "socket.io-client": "^4.6.1",
  "react-hook-form": "^7.49.3",
  "zod": "^3.22.4"
}
```

## 🔌 API Integration

The app is structured to easily integrate with a backend API. All API services are in `src/services/`:

- `authService.ts` - Authentication endpoints
- `doctorService.ts` - Doctor-related endpoints
- `animalService.ts` - Animal management endpoints
- `bookingService.ts` - Booking endpoints
- `chatService.ts` - Chat endpoints

## 🔐 Authentication Flow

1. User selects role (Customer/Doctor)
2. Login with mobile OTP or email
3. JWT token stored in AsyncStorage
4. Token attached to all API requests
5. Automatic logout on 401 responses

## 💬 Real-time Chat

Socket.IO integration for real-time features:
- Message delivery
- Typing indicators
- Read receipts
- Live location tracking

## 📍 Location Services

- GPS-based location detection
- Nearby doctor search
- Live tracking for home visits
- Address geocoding

## 🎯 Features to Implement (Backend Required)

- [ ] Payment gateway integration
- [ ] Video consultation
- [ ] Medical records storage
- [ ] Prescription management
- [ ] Appointment reminders
- [ ] Email notifications
- [ ] SMS notifications
- [ ] Analytics dashboard

## 🤝 Contributing

This is a complete frontend implementation. To make it fully functional:

1. Set up backend API endpoints
2. Configure Socket.IO server
3. Update API_BASE_URL in `.env`
4. Test all flows end-to-end

## 📄 License

This project is created as a demonstration of modern React Native development practices.

## 👨‍💻 Developer Notes

- All components use functional components with hooks
- TypeScript for type safety
- Clean architecture with separation of concerns
- Reusable components in `src/components/common`
- Redux Toolkit for state management
- React Query for server state
- NativeWind for styling (Tailwind CSS)

## 🐛 Known Issues

- Backend API integration pending
- Some features require real backend implementation
- Maps require Google Maps API key for production

## 📞 Support

For issues and questions, please refer to the project documentation or create an issue in the repository.

---

Built with ❤️ using React Native & Expo