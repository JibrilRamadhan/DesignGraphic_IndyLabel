import { useEffect, useState, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuthStore } from '../store/useAuthStore';
import { useNotificationStore } from '../store/useNotificationStore';

const SOCKET_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export const useSocket = () => {
  const { user } = useAuthStore();
  const { addNotificationFromSocket } = useNotificationStore();
  
  const socketRef = useRef<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [messages, setMessages] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;

    const socketInstance = io(SOCKET_URL, {
      transports: ['websocket'], 
      autoConnect: true,
    });

    socketRef.current = socketInstance;

    socketInstance.on('connect', () => {
      console.log('✅ Socket connected:', socketInstance.id);
      setIsConnected(true);
      
      socketInstance.emit('join_room', `user_${user.id}`);
      
      if (user.role === 'admin') {
        socketInstance.emit('join_admin');
      }
    });

    socketInstance.on('disconnect', () => {
      console.log('❌ Socket disconnected');
      setIsConnected(false);
    });

    socketInstance.on('new_notification', (data) => {
      console.log("🔔 Notifikasi diterima:", data);
      addNotificationFromSocket(data);
    });

    socketInstance.on('receive_message', (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socketInstance.disconnect();
      socketRef.current = null;
    };
  }, [user, addNotificationFromSocket]);

  const sendMessage = (message: string) => {
    if (socketRef.current && user) {
      socketRef.current.emit('send_message', { userId: user.id, message });
      
      setMessages((prev) => [
        ...prev, 
        { sender: 'user', message, created_at: new Date().toISOString() }
      ]);
    }
  };

  return { socket: socketRef.current, isConnected, messages, sendMessage };
};