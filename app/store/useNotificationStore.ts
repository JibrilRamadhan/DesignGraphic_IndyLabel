import { create } from 'zustand';
import api from '@/lib/axios';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  is_read: boolean;
  link?: string;
  created_at: string;
}

interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  isOpen: boolean;

  fetchNotifications: () => Promise<void>;
  markAsRead: (id: string) => Promise<void>;
  markAllRead: () => Promise<void>;
  
  addNotificationFromSocket: (notif: Notification) => void;
  toggleDropdown: () => void;
  setOpen: (isOpen: boolean) => void;
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: [],
  unreadCount: 0,
  isOpen: false,

  fetchNotifications: async () => {
    try {
      const res = await api.get('/notifications');
      set({ 
        notifications: res.data.data.list,
        unreadCount: parseInt(res.data.data.unreadCount)
      });
    } catch (error) {
      console.error("Gagal load notif:", error);
    }
  },

  markAsRead: async (id) => {
    set((state) => {
      const target = state.notifications.find(n => n.id === id);
      if (target && target.is_read) return state; 

      const updatedList = state.notifications.map(n => n.id === id ? { ...n, is_read: true } : n);
      return {
        notifications: updatedList,
        unreadCount: Math.max(0, state.unreadCount - 1)
      };
    });

    try {
      await api.patch(`/notifications/${id}/read`);
    } catch (error) {
      console.error("Gagal sync read status");
    }
  },

  markAllRead: async () => {
    set((state) => ({
      notifications: state.notifications.map(n => ({ ...n, is_read: true })),
      unreadCount: 0
    }));
    try {
      await api.patch('/notifications/read-all');
    } catch (error) {
      console.error("Gagal sync mark all");
    }
  },

  addNotificationFromSocket: (notif) => {
    set((state) => ({
      notifications: [notif, ...state.notifications],
      unreadCount: state.unreadCount + 1
    }));
    // Optional: Bunyi notifikasi
    // new Audio('/sounds/notification.mp3').play().catch(() => {});
  },

  toggleDropdown: () => set((state) => ({ isOpen: !state.isOpen })),
  setOpen: (isOpen) => set({ isOpen })
}));