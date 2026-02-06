import { create } from 'zustand';
import api from '@/lib/axios';

export interface UserData {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin' | 'moderator';
  status: 'active' | 'blocked';
  created_at: string;
}

interface UserManagementState {
  users: UserData[];
  isLoading: boolean;

  // Actions
  fetchUsers: () => Promise<void>;
  updateUserStatus: (id: string, status: 'active' | 'blocked') => Promise<void>;
  updateUserRole: (id: string, role: 'user' | 'admin' | 'moderator') => Promise<void>;
}

export const useUserManagementStore = create<UserManagementState>((set, get) => ({
  users: [],
  isLoading: false,

  fetchUsers: async () => {
    set({ isLoading: true });
    try {
      // Sesuai route backend: router.get("/users", adminController.getAllUsers);
      const res = await api.get('/admin/users');
      set({ users: res.data.data, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      console.error("Gagal load users:", error);
    }
  },

  updateUserStatus: async (id, status) => {
    try {
      await api.patch(`/admin/users/${id}/status`, { status });
      
      // Optimistic Update: Update list lokal langsung
      set((state) => ({
        users: state.users.map((u) => 
          u.id === id ? { ...u, status } : u
        )
      }));
    } catch (error: any) {
      throw error.response?.data?.message || 'Gagal update status';
    }
  },

  updateUserRole: async (id, role) => {
    try {
      await api.patch(`/admin/users/${id}/role`, { role });
      
      // Optimistic Update
      set((state) => ({
        users: state.users.map((u) => 
          u.id === id ? { ...u, role } : u
        )
      }));
    } catch (error: any) {
      throw error.response?.data?.message || 'Gagal update role';
    }
  }
}));