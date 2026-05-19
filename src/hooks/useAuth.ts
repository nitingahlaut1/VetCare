import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAppDispatch, useAppSelector } from './useRedux';
import { setCredentials, logout, setLoading } from '../store/slices/authSlice';
import { authService } from '../services/authService';
import { STORAGE_KEYS } from '../constants';
import socketService from '../socket';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, token, isAuthenticated, isLoading, error } = useAppSelector(
    (state) => state.auth
  );
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      dispatch(setLoading(true));
      const storedToken = await AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
      const storedUser = await AsyncStorage.getItem(STORAGE_KEYS.USER_DATA);

      if (storedToken && storedUser) {
        const user = JSON.parse(storedUser);
        dispatch(setCredentials({ user, token: storedToken }));
        
        // Connect socket
        await socketService.connect();
      }
    } catch (error) {
      console.error('Auth initialization error:', error);
    } finally {
      dispatch(setLoading(false));
      setIsInitialized(true);
    }
  };

  const login = async (credentials: any) => {
    try {
      dispatch(setLoading(true));
      const response = await authService.login(credentials);
      
      await AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, response.data.token);
      await AsyncStorage.setItem(
        STORAGE_KEYS.USER_DATA,
        JSON.stringify(response.data.user)
      );

      dispatch(setCredentials(response.data));
      
      // Connect socket
      await socketService.connect();

      return response;
    } catch (error: any) {
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  };

  const register = async (data: any) => {
    try {
      dispatch(setLoading(true));
      const response = await authService.register(data);
      
      await AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, response.data.token);
      await AsyncStorage.setItem(
        STORAGE_KEYS.USER_DATA,
        JSON.stringify(response.data.user)
      );

      dispatch(setCredentials(response.data));
      
      // Connect socket
      await socketService.connect();

      return response;
    } catch (error: any) {
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  };

  const signOut = async () => {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.AUTH_TOKEN,
        STORAGE_KEYS.USER_DATA,
      ]);
      
      // Disconnect socket
      socketService.disconnect();
      
      dispatch(logout());
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    isInitialized,
    login,
    register,
    logout: signOut,
  };
};