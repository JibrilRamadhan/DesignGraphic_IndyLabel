import { create } from 'zustand';
import api from '@/lib/axios';

export interface Testimonial {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  text: string;
  href: string;
  status: 'visible' | 'hidden' | 'pending';
  created_at: string;
}

interface TestimonialState {
  publicTestimonials: Testimonial[]; // Yang status 'visible'
  adminTestimonials: Testimonial[];  // Semua status (untuk admin)
  isLoading: boolean;

  fetchPublic: () => Promise<void>;
  fetchAllAdmin: (status?: string) => Promise<void>;
  
  createTestimonial: (data: { text: string; name?: string; handle?: string; href?: string; avatar?: string }) => Promise<void>;
  moderateTestimonial: (id: string, status: 'visible' | 'hidden' | 'pending') => Promise<void>;
  deleteTestimonial: (id: string) => Promise<void>;
}

export const useTestimonialStore = create<TestimonialState>((set, get) => ({
  publicTestimonials: [],
  adminTestimonials: [],
  isLoading: false,

  fetchPublic: async () => {
    try {
      const res = await api.get('/testimonials');
      set({ publicTestimonials: res.data.data });
    } catch (error) {
      console.error("Gagal ambil testimoni:", error);
    }
  },

  fetchAllAdmin: async (status) => {
    set({ isLoading: true });
    try {
      const params = status ? { status } : {};
      const res = await api.get('/testimonials/admin/all', { params });
      set({ adminTestimonials: res.data.data, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      console.error("Gagal ambil data admin:", error);
    }
  },

  createTestimonial: async (data) => {
    set({ isLoading: true });
    try {
      await api.post('/testimonials', data);
      set({ isLoading: false });
    } catch (error: any) {
      set({ isLoading: false });
      throw error.response?.data?.message || 'Gagal kirim testimoni';
    }
  },

  moderateTestimonial: async (id, status) => {
    try {
      await api.patch(`/testimonials/${id}/moderate`, { status });
      // Update state lokal admin agar langsung berubah
      set((state) => ({
        adminTestimonials: state.adminTestimonials.map((t) => 
          t.id === id ? { ...t, status } : t
        )
      }));
    } catch (error: any) {
      throw error.response?.data?.message || 'Gagal moderasi';
    }
  },

  deleteTestimonial: async (id) => {
    set({ isLoading: true });
    try {
      await api.delete(`/testimonials/${id}`);
      set((state) => ({
        adminTestimonials: state.adminTestimonials.filter((t) => t.id !== id),
        isLoading: false
      }));
    } catch (error: any) {
      set({ isLoading: false });
      throw error.response?.data?.message || 'Gagal hapus';
    }
  }
}));