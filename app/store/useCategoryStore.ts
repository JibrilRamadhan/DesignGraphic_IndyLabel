import { create } from 'zustand';
import api from '@/lib/axios';

export interface Category {
  id: string;
  name: string;
  created_at?: string;
}

interface CategoryState {
  categories: Category[];
  isLoading: boolean;

  fetchCategories: () => Promise<void>;
  createCategory: (name: string) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
}

export const useCategoryStore = create<CategoryState>((set) => ({
  categories: [],
  isLoading: false,

  fetchCategories: async () => {
    try {
      const res = await api.get('/categories');
      set({ categories: res.data.data });
    } catch (error) {
      console.error("Gagal load kategori:", error);
    }
  },

  createCategory: async (name) => {
    set({ isLoading: true });
    try {
      await api.post('/categories', { name });
      await useCategoryStore.getState().fetchCategories();
      set({ isLoading: false });
    } catch (error: any) {
      set({ isLoading: false });
      throw error.response?.data?.message || 'Gagal buat kategori';
    }
  },

  deleteCategory: async (id) => {
    set({ isLoading: true });
    try {
      await api.delete(`/categories/${id}`);
      set((state) => ({
        categories: state.categories.filter((c) => c.id !== id),
        isLoading: false
      }));
    } catch (error: any) {
      set({ isLoading: false });
      throw error.response?.data?.message || 'Gagal hapus kategori';
    }
  }
}));