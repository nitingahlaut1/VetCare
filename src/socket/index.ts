import { io, Socket } from 'socket.io-client';
import { SOCKET_URL } from '../constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants';

class SocketService {
  private socket: Socket | null = null;
  private listeners: Map<string, Function[]> = new Map();

  async connect() {
    const token = await AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    
    if (!token) {
      console.log('No token found, cannot connect to socket');
      return;
    }

    this.socket = io(SOCKET_URL, {
      auth: {
        token,
      },
      transports: ['websocket'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5,
    });

    this.socket.on('connect', () => {
      console.log('Socket connected:', this.socket?.id);
    });

    this.socket.on('disconnect', () => {
      console.log('Socket disconnected');
    });

    this.socket.on('error', (error) => {
      console.error('Socket error:', error);
    });

    // Restore event listeners
    this.listeners.forEach((callbacks, event) => {
      callbacks.forEach((callback) => {
        this.socket?.on(event, callback as any);
      });
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  on(event: string, callback: Function) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event)?.push(callback);

    if (this.socket) {
      this.socket.on(event, callback as any);
    }
  }

  off(event: string, callback?: Function) {
    if (callback) {
      const callbacks = this.listeners.get(event);
      if (callbacks) {
        const index = callbacks.indexOf(callback);
        if (index > -1) {
          callbacks.splice(index, 1);
        }
      }
      this.socket?.off(event, callback as any);
    } else {
      this.listeners.delete(event);
      this.socket?.off(event);
    }
  }

  emit(event: string, data?: any) {
    if (this.socket) {
      this.socket.emit(event, data);
    } else {
      console.warn('Socket not connected');
    }
  }

  // Chat events
  joinChat(chatId: string) {
    this.emit('join_chat', { chatId });
  }

  leaveChat(chatId: string) {
    this.emit('leave_chat', { chatId });
  }

  sendMessage(chatId: string, message: any) {
    this.emit('send_message', { chatId, message });
  }

  // Location tracking events
  startLocationTracking(bookingId: string) {
    this.emit('start_tracking', { bookingId });
  }

  stopLocationTracking(bookingId: string) {
    this.emit('stop_tracking', { bookingId });
  }

  updateLocation(bookingId: string, location: { latitude: number; longitude: number }) {
    this.emit('update_location', { bookingId, location });
  }

  // Typing indicator
  startTyping(chatId: string) {
    this.emit('typing_start', { chatId });
  }

  stopTyping(chatId: string) {
    this.emit('typing_stop', { chatId });
  }
}

export default new SocketService();