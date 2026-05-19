import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import animalReducer from './slices/animalSlice';
import chatReducer from './slices/chatSlice';
import bookingReducer from './slices/bookingSlice';
import notificationReducer from './slices/notificationSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    animals: animalReducer,
    chats: chatReducer,
    bookings: bookingReducer,
    notifications: notificationReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;