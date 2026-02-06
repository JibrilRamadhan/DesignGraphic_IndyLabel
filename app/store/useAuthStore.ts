import { create } from 'zustand';
import Cookies from 'js-cookie';
import api from '@/lib/axios';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
  phone?: string;   
  address?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  updateProfile: (data: FormData) => Promise<void>;
  changePassword: (data: any) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  fetchUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: Cookies.get('token') || null,
  isLoading: false,

  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const res = await api.post('/auth/login', { email, password });
      const { token, user } = res.data.data;
      
      Cookies.set('token', token, { expires: 7 });
      set({ token, user, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false });
      throw error.response?.data?.message || 'Login failed';
    }
  },

  logout: () => {
    Cookies.remove('token');
    set({ user: null, token: null });
    window.location.href = '/login';
  },

  fetchUser: async () => {
    const token = Cookies.get('token');
    if (!token) return;
    
    try {
      const res = await api.get('/users/me');
      set({ user: res.data.data });
    } catch (error) {
      Cookies.remove('token');
      set({ user: null, token: null });
    }
  },
  updateProfile: async (data) => {
    set({ isLoading: true });
    try {
      // Header 'multipart/form-data' otomatis dihandle oleh axios jika data adalah FormData
      const res = await api.put('/users/me', data); 
      // Update state user lokal dengan data baru dari response
      set({ user: res.data.data, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false });
      throw error.response?.data?.message || 'Gagal update profile';
    }
  },

  changePassword: async (data) => {
    set({ isLoading: true });
    try {
      await api.put('/users/me/password', data);
      set({ isLoading: false });
    } catch (error: any) {
      set({ isLoading: false });
      throw error.response?.data?.message || 'Gagal ganti password';
    }
  },
}));